/* =============================================================
   CHILDREN — several children on one device, each with their own stickers,
   points, levels, adventure, name, birthday and family-sync code.
   The active child's progress lives in the normal sl_ keys, so the rest of the
   app does not need to know about profiles. The others are parked as one JSON
   blob each (nx_prof_<id>). Switching parks the current child, unparks the
   other and reloads the page. Device settings (unlock pattern, voices) stay.
   Keys without the sl_ prefix are never synced, so the list is per device.
============================================================= */
const PROF_KEY='nx_profiles';
const PROF_DEVICE=k=>/^sl_(lock|voice_|updated|sync_dev|resume)/.test(k);   // belong to the device, not to a child
const PROF_COPY=['sl_langs','sl_current_lang','sl_bridge','sl_limit','sl_advsize'];   // a new child starts with the same settings
const PROF_ICONS=['🦁','🐼','🦊','🐸','🐯','🐨','🐙','🦄','🐲','🐵'];
const rawSet=(k,v)=>Storage.prototype.setItem.call(localStorage,k,v);    // straight to storage: family sync must not see a switch as new progress
const rawDel=k=>Storage.prototype.removeItem.call(localStorage,k);
function profState(){
  let p=null;try{p=JSON.parse(localStorage.getItem(PROF_KEY)||'null');}catch(e){}
  if(!p||!Array.isArray(p.list)||!p.list.length){
    let n='';try{n=localStorage.getItem('sl_name')||'';}catch(e){}
    p={cur:'p1',list:[{id:'p1',name:n,ic:PROF_ICONS[0]}]};
  }
  return p;
}
function profSave(p){try{rawSet(PROF_KEY,JSON.stringify(p));}catch(e){}}
function profCur(){const p=profState();return p.list.find(x=>x.id===p.cur)||p.list[0];}
function profChildKeys(){const out=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.indexOf('sl_')===0&&!PROF_DEVICE(k))out.push(k);}return out;}
/* park the active child, bring in another (or an empty start), then reload */
function profSwitch(id,fresh){
  const p=profState();if(id===p.cur&&!fresh)return;
  window.profSwitching=true;if(typeof syncTimer!=='undefined')clearTimeout(syncTimer);
  const park={};profChildKeys().forEach(k=>{park[k]=localStorage.getItem(k);});
  const keep={};PROF_COPY.forEach(k=>{if(park[k]!=null)keep[k]=park[k];});
  try{rawSet('nx_prof_'+p.cur,JSON.stringify(park));}catch(e){window.profSwitching=false;alert('⚠️ Not enough space on this device.');return;}
  const cur=p.list.find(x=>x.id===p.cur);if(cur&&park.sl_name!=null)cur.name=park.sl_name;
  Object.keys(park).forEach(rawDel);
  let next={};
  if(fresh)next=Object.assign({},keep,fresh);
  else{try{next=JSON.parse(localStorage.getItem('nx_prof_'+id)||'{}')||{};}catch(e){next={};}}
  Object.keys(next).forEach(k=>{if(next[k]!=null)rawSet(k,next[k]);});
  rawDel('nx_prof_'+id);
  p.cur=id;profSave(p);
  try{sessionStorage.setItem('sl_resume',String(Date.now()));}catch(e){}   // straight back home, no start screen
  location.reload();
}
function profAdd(name,ic){
  const p=profState();name=String(name||'').trim().slice(0,12);if(!name)return;
  // the first child gets its name stored in the list before it is parked
  const id='p'+Date.now().toString(36);
  p.list.push({id,name,ic:ic||PROF_ICONS[p.list.length%PROF_ICONS.length]});profSave(p);
  profSwitch(id,{sl_name:name});
}
function profRemove(id){
  const p=profState();if(id===p.cur||p.list.length<2)return;
  p.list=p.list.filter(x=>x.id!==id);rawDel('nx_prof_'+id);profSave(p);
}
function profKeepName(){   // the active child's name may change in the parent section or the first-run guide
  const p=profState(),c=p.list.find(x=>x.id===p.cur);if(!c)return;
  let n='';try{n=localStorage.getItem('sl_name')||'';}catch(e){}
  if(c.name!==n){c.name=n;profSave(p);}
}
const PROF_TXT={title:{es:'👧👦 Niños',en:'👧👦 Children',de:'👧👦 Kinder',nb:'👧👦 Barn'},
  info:{es:'Cada niño tiene sus propias pegatinas, puntos, niveles y su propio código familiar. Cambiar recarga la app.',en:'Each child has their own stickers, points, levels and family code. Switching reloads the app.',de:'Jedes Kind hat eigene Sticker, Punkte, Level und einen eigenen Familiencode. Wechseln lädt die App neu.',nb:'Hvert barn har egne klistremerker, poeng, nivåer og egen familiekode. Bytte laster appen på nytt.'},
  add:{es:'＋ Añadir niño',en:'＋ Add child',de:'＋ Kind hinzufügen',nb:'＋ Legg til barn'},
  name:{es:'Nombre',en:'Name',de:'Name',nb:'Navn'},
  now:{es:'jugando ahora',en:'playing now',de:'spielt gerade',nb:'spiller nå'},
  go:{es:'Cambiar',en:'Switch',de:'Wechseln',nb:'Bytt'},
  del:{es:'¿Borrar a {n} y todo su progreso de este aparato?',en:'Delete {n} and all of their progress from this device?',de:'{n} und den ganzen Fortschritt von diesem Gerät löschen?',nb:'Slette {n} og all fremgangen fra denne enheten?'},
  noname:{es:'Sin nombre',en:'No name',de:'Ohne Namen',nb:'Uten navn'},
  who:{es:'¿Quién juega?',en:'Who is playing?',de:'Wer spielt?',nb:'Hvem spiller?'},
  ask:{es:'¿Cambiar a {n}?',en:'Switch to {n}?',de:'Zu {n} wechseln?',nb:'Bytte til {n}?'}};
function renderProfiles(){
  const box=$('profBody');if(!box)return;profKeepName();
  const p=profState(),L=lang;$('profTitle').textContent=PROF_TXT.title[L];
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  box.innerHTML=`<p class="syncNote">${PROF_TXT.info[L]}</p>`+p.list.map(c=>`<div class="profRow${c.id===p.cur?' cur':''}"><span class="profIc">${c.ic}</span><b>${esc(c.name||PROF_TXT.noname[L])}</b>`+
    (c.id===p.cur?`<small>${PROF_TXT.now[L]}</small>`:`<button type="button" class="btn profGo" data-id="${c.id}">${PROF_TXT.go[L]}</button><button type="button" class="profDel" data-id="${c.id}" aria-label="✕">✕</button>`)+`</div>`).join('')+
    `<div class="profAdd"><select id="profIcon">${PROF_ICONS.map(i=>`<option>${i}</option>`).join('')}</select><input id="profName" maxlength="12" placeholder="${PROF_TXT.name[L]}" autocomplete="off"><button type="button" class="btn" id="profAddBtn">${PROF_TXT.add[L]}</button></div>`;
  $('profIcon').value=PROF_ICONS[p.list.length%PROF_ICONS.length];
  box.querySelectorAll('.profGo').forEach(b=>b.onclick=()=>{ac();profSwitch(b.dataset.id);});
  box.querySelectorAll('.profDel').forEach(b=>b.onclick=()=>{ac();const c=p.list.find(x=>x.id===b.dataset.id);
    if(c)askYes(PROF_TXT.del[L].replace('{n}',c.name||PROF_TXT.noname[L]),()=>{profRemove(c.id);renderProfiles();});});
  $('profAddBtn').onclick=()=>{ac();const n=$('profName').value.trim();if(!n){$('profName').focus();return;}profAdd(n,$('profIcon').value);};
}
/* on the home screen, only when there is more than one child */
function homeProfiles(){
  const box=$('homeKids');if(!box)return;profKeepName();const p=profState();
  if(p.list.length<2){box.innerHTML='';box.style.display='none';return;}
  box.style.display='';
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  box.innerHTML=p.list.map(c=>`<button type="button" class="kidChip${c.id===p.cur?' on':''}" data-id="${c.id}"><span>${c.ic}</span>${esc(c.name||'?')}</button>`).join('');
  box.querySelectorAll('.kidChip').forEach(b=>b.onclick=()=>{ac();if(b.classList.contains('on'))return;
    const c=p.list.find(x=>x.id===b.dataset.id);if(!c)return;
    // a grown-up confirms (unlock pattern, or a sum): siblings must not swap progress or dodge the time limit
    if(typeof lockAsk==='function')lockAsk(()=>profSwitch(c.id));else askYes(PROF_TXT.ask[lang].replace('{n}',c.name||'?'),()=>profSwitch(c.id));});
}
