let wordsLang='';   // the language the Words question was asked in (set in showTab/setLang)
/* =============================================================
   9. TABS / LANGUAGE / PARENT
============================================================= */
const TABS=[
  {id:'adv',   icon:'🗺️', es:'Aventura',en:'Adventure',de:'Abenteuer',nb:"Eventyr"},
  {id:'trace', icon:'✍️', es:'Escribir',en:'Write',   de:'Schreiben',nb:"Skrive"},
  {id:'read',  icon:'📚', es:'Leer',    en:'Reading', de:'Lesen',nb:"Lese"},
  {id:'words', icon:'🖼️', es:'Palabras',en:'Words',   de:'Wörter',nb:"Ord"},
  {id:'ear',   icon:'👂', es:'Escucha', en:'Listen',  de:'Hören',nb:"Lytte"},
  {id:'nums',  icon:'🔢', es:'Números y tiempo', en:'Numbers & time', de:'Zahlen & Zeit',nb:"Tall og tid"},
  {id:'act',   icon:'🦖', es:'Dino Show',en:'Dino Show',de:'Dino-Show',nb:"Dinoshow"},
  {id:'jobs',  icon:'👷', es:'Oficios', en:'Jobs',    de:'Berufe',nb:"Jobber"},
  {id:'space', icon:'🪐', es:'Espacio', en:'Space',   de:'Weltall',nb:"Verdensrommet"},
  {id:'city',  icon:'🏙️', es:'Ciudad',  en:'Town',    de:'Stadt',nb:"By"},
  {id:'geo',   icon:'🌍', es:'Mundo',   en:'World',   de:'Welt',nb:"Verden"},
  {id:'stickers',icon:'📒',es:'Álbum',  en:'Stickers',de:'Stickerbuch',nb:"Klistremerker"},
  {id:'king',  icon:'🦁', es:'Animales',en:'Animals', de:'Tiere',nb:"Dyr"},
  {id:'dinos', icon:'🦕', es:'Dinosaurios',en:'Dinosaurs',de:'Dinosaurier',nb:"Dinosaurer"},
  {id:'folk',  icon:'👥', es:'Gente',   en:'People',  de:'Menschen',nb:"Folk"},
  {id:'ride',  icon:'🚗', es:'Vehículos',en:'Vehicles',de:'Fahrzeuge',nb:"Kjøretøy"},
  {id:'things',icon:'🧰', es:'Cosas',  en:'Things',  de:'Dinge',nb:"Ting"},
  {id:'body',  icon:'🧒', es:'Mi cuerpo',en:'My body', de:'Mein Körper',nb:"Kroppen min"},
  {id:'dig',   icon:'🎁', es:'Premios', en:'Prizes',  de:'Preise',nb:"Premier"}
];
const ALLVIEWS=['home','adv','trace','read','jobs','words','ear','nums','act','city','space','geo','stickers','king','dinos','folk','ride','things','baby','body','dig','parent'];
activeTab='home';                  // declared in core.js; the app always starts on the home screen
/* The home screen: one big card per section. 🏠 in the header always comes back here. */
const CARD_COL={adv:['#FFB938','#FF8A3D'],nums:['#5ED3A0','#1E9E6E'],trace:['#FF7A7A','#E8445A'],read:['#FFD54F','#F29A16'],jobs:['#8FA8D6','#4A6AA8'],words:['#4FC3F7','#2F7FE0'],ear:['#B58CFF','#7A5AE0'],
  act:['#6FD86A','#2EA84F'],city:['#3DD6C0','#1C9E9A'],stickers:['#FFB347','#E07B1A'],geo:['#4FD1F5','#2A8BD0'],space:['#7A7FF0','#4A3FB8'],
  king:['#8FD46A','#2E8B57'],dinos:['#8FBF6A','#3E7A45'],folk:['#F0B07A','#C46B3A'],ride:['#5EB0FF','#2A6FD0'],things:['#F0C36A','#C4842A'],baby:['#F7A8C8','#E06A9A'],body:['#F7A8B8','#E2557A'],dig:['#FF8FC8','#E0559A']};
const HOME_ICONS={
  adv:'art/home/adv.webp',dig:'art/home/dig.webp',
  trace:'art/home/trace.webp',read:'art/home/read.webp',words:'art/home/words.webp',
  ear:'art/home/ear.webp',act:'art/home/act.webp',jobs:'art/home/jobs.webp',
  city:'art/town.webp',stickers:'art/book.webp',geo:'art/home/geo.webp',space:'art/home/space.webp',
  king:'art/home/king.webp',dinos:'art/home/dinos.webp',ride:'art/home/ride.webp',
  things:'art/home/things.webp',folk:'art/home/folk.webp',body:'art/home/body.webp'
};
const HOME_FRAMED=new Set(['city','stickers']);
const HOME_ZONES=[
  {key:'hero',ids:['adv','dig']},
  {key:'learn',label:{es:'Aprender y jugar',en:'Learn & Play',de:'Lernen & Spielen',nb:'Lær og lek'},
   ids:['trace','read','words','ear','nums','act','jobs']},
  {key:'explore',label:{es:'Explorar y coleccionar',en:'Explore & Collect',de:'Entdecken & Sammeln',nb:'Utforsk og samle'},
   ids:['city','stickers','geo','space','king','dinos','ride','things','folk','body']}
];
function buildHome(){
  const box=$('homeGrid');box.innerHTML='';
  homeProfiles();
  if(typeof birthdayToday==='function'&&birthdayToday()){$('homeHello').textContent={es:'¡Feliz cumpleaños',en:'Happy birthday',de:'Alles Gute zum Geburtstag',nb:'Gratulerer med dagen'}[lang]+(kidName?', '+kidName:'')+'! 🎂';}
  else $('homeHello').textContent=kidName?{es:'¡Hola, ',en:'Hi, ',de:'Hallo, ',nb:'Hei, '}[lang]+kidName+'!':{es:'¿Qué jugamos?',en:'What shall we play?',de:'Was spielen wir?',nb:'Hva skal vi leke?'}[lang];
  const byId=Object.fromEntries(TABS.map(t=>[t.id,t]));
  HOME_ZONES.forEach(z=>{
    const sec=document.createElement('section');
    sec.className='home-zone home-'+z.key;
    if(z.label){
      const h=document.createElement('div');
      h.className='home-sec-title';
      h.textContent=z.label[lang];
      sec.appendChild(h);
    }
    const row=document.createElement('div');
    row.className='home-row home-row-'+z.key;
    z.ids.forEach(id=>{
      const t=byId[id];if(!t)return;
      const b=document.createElement('button'),c=CARD_COL[t.id];
      const illustration=HOME_ICONS[t.id];
      b.className='hcard'+(t.id==='adv'?' wide':'')+(t.id==='dig'?' last':'')+(t.id==='act'?' featured':'')+(t.id==='dig'&&power>=DIG_COST?' ready':'');b.dataset.id=t.id;
      b.style.setProperty('--card-color',c[0]);b.style.setProperty('--edge',c[1]);
      let extra='',bar='';
      if(t.id==='adv'&&ADV)extra=ADV.done?'✅':`${ADV.idx+1} / ${ADV.plan.length}`;
      if(t.id==='dig'){
        const pct=Math.min(100,Math.round(power/DIG_COST*100));
        extra=power>=DIG_COST?'🎁 !':`${power} / ${DIG_COST} ${uiIcon('bolt')}`;
        bar=`<span class="dig-bar" aria-hidden="true"><span class="dig-fill" style="width:${pct}%"></span></span>`;
      }
      if(t.id==='city'&&window.CITY)extra='🐾 '+CITY.foundN()+' / '+CITY.total();
      if(t.id==='stickers'&&window.CITY){const nw=stickersNew();extra=nw?`✨ ${nw} ${{es:'nuevos',en:'new',de:'neu',nb:'nye'}[lang]}`:CITY.foundN()+' / '+CITY.total();}
      b.classList.toggle('has-count',!!extra);
      const cls=HOME_FRAMED.has(t.id)?'framed':'clay-cut';
      const visual=`<span class="hi home-icon ${cls}" aria-hidden="true">${illustration?`<img src="${illustration}" alt="">`:t.icon}</span>`;
      b.innerHTML=`${visual}<span class="hcard-copy"><span class="hl">${t[lang]}</span>${extra?`<span class="hx">${extra}</span>`:''}${bar}</span>`;
      b.setAttribute('aria-label',t[lang]);
      b.onclick=()=>{
        ac();const cue=voiceCue;
        showTab(t.id);
        if(voiceCue===cue)say(t[lang]);
      };
      row.appendChild(b);
    });
    sec.appendChild(row);
    box.appendChild(sec);
  });
}
$('homeBtn').onclick=()=>{ac();if(activeTab!=='home')showTab('home');};
function showTab(id, opt){
  if(activeTab!==id){bridgeStop();stopVoice();}
  if(activeTab==='space'&&id!=='space'&&typeof spaceLeave==='function')spaceLeave();
  if(activeTab==='act'&&id!=='act'&&typeof stopRec==='function'){stopRec(true);unCall();}   // no microphone left open behind another screen
  if(activeTab==='dig'&&id!=='dig'&&typeof playHide==='function') playHide();
  if((activeTab==='king'||activeTab==='dinos'||activeTab==='folk'||activeTab==='ride'||activeTab==='things'||activeTab==='baby'||activeTab==='body')&&id!==activeTab&&typeof photoStop==='function')photoStop();
  activeTab=id;$('homeBtn').classList.toggle('on',id==='home');if(id==='home')buildHome();window.scrollTo(0,0);if(typeof renderAdvBar==='function')renderAdvBar();
  const vEl=document.getElementById('v-'+id);if(vEl)vEl.scrollTop=0;
  ALLVIEWS.forEach(v=>document.getElementById('v-'+v).classList.toggle('on',v===id));
  if(id==='adv'){renderAdv();}
  if(id==='dig'&&pane==='roadPlay'&&typeof playKick==='function')playKick();
  if(id==='trace'){traceFrom=opt&&opt.from||null;if(opt&&opt.traceMode)enterTrace(opt.traceMode);else showTrace(true);}
  if(id==='read'){showRead();}
  if(id==='jobs'){showJobs();}
  if(id==='words'){buildChips();if(!target||wordsLang!==lang)newRound();else sayPrompt();wordsLang=lang;}
  if(id==='ear'){newEarRound();}
  if(id==='nums'){showNums();}
  if(id==='home'&&newVersion)setTimeout(versionAtSafeMoment,700);   // a new version waiting: now is a good moment
  if(id==='act'){showAct();}
  if(id==='space'){if(typeof spaceHome==='function')spaceHome();spaceQuiz=false;selectPlanet(selected);if(typeof skyKick==='function')skyKick();}
  if(id==='geo'){showGeo(true);}
  if(id==='city'){CITY.show();}
  if(id==='stickers'){showStickers();}
  if(id==='king'){showKing();}
  if(id==='dinos'){showDinos();}
  if(id==='folk'){showFolk();}
  if(id==='ride'){showRide();}
  if(id==='things'){showThings();}
  if(id==='baby'){showBaby();}
  if(id==='body'){showBody();}
  if(id==='dig'){if(pane==='digLock')showDigLock();else resumeGame();}
  if(id==='parent'){renderParent();lookForNewVersion();}
  if(typeof mascotKick==='function')mascotKick();
}
function setLang(code,btn){
  bridgeStop();stopVoice();
  if(typeof holdT!=='undefined'&&holdT){holdT?.cancel();holdT=null;const pr=$('praise');if(pr)pr.style.display='none';}   // praise pause of the old language
  lang=code;
  document.documentElement.lang=code;
  try{localStorage.setItem('sl_current_lang',code);}catch(e){}
  document.querySelectorAll('.lang button').forEach(b=>{
    b.classList.toggle('on',b===btn);b.setAttribute('aria-pressed',String(b===btn));
  });ac();
  if(activeTab==='home')buildHome();gateText();
  if(mode==='abc')playlist=ALPHA[lang];
  else if(mode==='ABC')playlist=CAPS[lang];
  else if(mode==='words'&&writeCur){nameIdx=0;playlist=[...writeCur[lang]];cur=playlist[0];}
  if(!playlist.includes(cur))cur=playlist[0];
  resetTrace();buildBar();
  if(activeTab==='trace'){
    if(traceScreen==='menu') renderTraceMenu();
    else if(mode==='words'){renderWordHead();say(writeCur[lang]);}
    else sayCurrent();
  }
  else if(activeTab==='words'){buildChips();newRound();wordsLang=lang;}
  else if(activeTab==='ear')newEarRound();
  else if(activeTab==='nums')showNums();
  else if(activeTab==='read')readRound();
  else if(activeTab==='jobs')jobOnLang();
  else if(activeTab==='act')showAct(true);
  else if(activeTab==='space'){if(typeof spaceRelang==='function'&&SPACEBOOK)spaceRelang();else{spaceQuiz=false;selectPlanet(selected);}}
  else if(activeTab==='geo'){if(GEO.mode!=='explore')setGeoMode(GEO.mode);else showGeo();}
  else if(activeTab==='city')CITY.onLang();
  else if(activeTab==='stickers')showStickers();
  else if(activeTab==='king'||activeTab==='dinos'||activeTab==='folk'||activeTab==='ride'||activeTab==='things'||activeTab==='baby'||activeTab==='body')photoRelang();
  else if(activeTab==='dig'&&pane==='roadPlay'&&typeof trackLabels==='function'){trackLabels();const rp=$('roadPrompt');if(rp)rp.textContent=TRACK_SAY[lang];}
  else if(activeTab==='home'){}
  else if(activeTab==='dig'){if(pane==='digLock')showDigLock();else if(pane==='supPlay'&&typeof slingText==='function')slingText();}
  else if(activeTab==='adv')renderAdv();
  else renderParent();
}
ALL_LANGS.forEach(c=>document.getElementById(c).onclick=e=>setLang(c,e.currentTarget));
/* Parents choose which languages the child may switch to. Switched-off flags
   disappear from the header; with only one language left the switch is hidden. */
let LANGS_ON=LEARN_LANGS.slice();
try{const v=(localStorage.getItem('sl_langs')||'').split(',').filter(c=>ALL_LANGS.includes(c));if(v.length)LANGS_ON=v;}catch(e){}
/* Word bridge is its own list. A brand-new install starts from the learning
   languages plus the phone's language. A phone that already has saved
   progress, but no bridge choice yet, starts with all three on. */
function deviceLang(){const t=((navigator.language||'')+'').toLowerCase();
  if(t.startsWith('de'))return 'de';
  if(t.startsWith('es'))return 'es';
  if(t.startsWith('en'))return 'en';
  if(t.startsWith('nb')||t.startsWith('no')||t.startsWith('nn'))return 'nb';
  return '';}
function loadBridge(){
  const all=ALL_LANGS;
  try{
    const raw=localStorage.getItem('sl_bridge');
    if(raw!==null){BRIDGE=raw.split(',').filter(c=>all.includes(c));return;}
    let existing=false;
    for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('sl_')){existing=true;break;}}
    if(existing)BRIDGE=all.slice();
    else{const s=new Set(LANGS_ON);const b=deviceLang();if(b)s.add(b);if(all.includes(lang))s.add(lang);BRIDGE=all.filter(c=>s.has(c));}
    localStorage.setItem('sl_bridge',BRIDGE.join(','));
  }catch(e){BRIDGE=all.slice();}
}
loadBridge();
function applyLangs(){
  ALL_LANGS.forEach(c=>{$(c).style.display=LANGS_ON.includes(c)?'':'none';});
  document.querySelector('header .lang').style.display=LANGS_ON.length>1?'':'none';
  if(!LANGS_ON.includes(lang)){const c=LANGS_ON.includes('de')?'de':LANGS_ON[0];setLang(c,$(c));}
  document.documentElement.lang=lang;
  ALL_LANGS.forEach(c=>{$(c).classList.toggle('on',c===lang);$(c).setAttribute('aria-pressed',String(c===lang));});
}

/* the weekly note: plain words for a parent, from the practice journal (learn.js) and the day log */
const PJ_ICON={count:'🔢',clock:'🕐',week:'📅',year:'🗓️',words:'🖼️',ear:'👂',art:'der/die/das',read:'📚',geoK:'🌍',geoF:'🏳️',geoC:'🗺️',geoO:'🌊',space:'🪐','jobs:need':'👷','jobs:thing':'👷','find:a':'🦁','find:p':'👥','find:v':'🚗','find:t':'🧰','find:d':'🦕','find:y':'🧒'};
function renderNote(recs){
  let box=$('repNote');if(!box){box=document.createElement('div');box.id='repNote';$('repWords').after(box);}
  const T={es:{title:'📝 Nota de la semana',none:'Todavía nada: la nota se llena mientras juega.',tricky:'🔁 Todavía le cuesta',trickyI:'falladas estos 7 días y aún no acertadas dos veces seguidas; vuelven a salir enseguida',
        learned:'🌟 Ya lo sabe',learnedI:'antes las fallaba, ahora las acierta a la primera',fresh:'🆕 Cosas nuevas',coll:'🐾 Pegatinas nuevas',dino:'🦴 Dinosaurios nuevos',
        acc:'acertadas a la primera',prev:'semana anterior',time:'min jugados'},
     en:{title:'📝 This week\'s note',none:'Nothing yet: the note fills up with play.',tricky:'🔁 Still tricky',trickyI:'missed in the last 7 days and not yet right twice in a row; they come back again soon',
        learned:'🌟 Got it now',learnedI:'missed before, now right on the first try',fresh:'🆕 New things met',coll:'🐾 New stickers',dino:'🦴 New dinosaurs',
        acc:'right on the first try',prev:'week before',time:'min played'},
     de:{title:'📝 Notiz der Woche',none:'Noch nichts: Die Notiz füllt sich beim Spielen.',tricky:'🔁 Fällt noch schwer',trickyI:'in den letzten 7 Tagen verfehlt und noch nicht zweimal hintereinander richtig; kommt bald wieder dran',
        learned:'🌟 Sitzt jetzt',learnedI:'vorher verfehlt, jetzt beim ersten Versuch richtig',fresh:'🆕 Neu kennengelernt',coll:'🐾 Neue Sticker',dino:'🦴 Neue Dinos',
        acc:'beim ersten Versuch richtig',prev:'Vorwoche',time:'Min. gespielt'},
     nb:{title:'📝 Notatet denne uka',none:'Ingenting ennå: notatet fylles etter hvert som barnet leker.',tricky:'🔁 Fortsatt vanskelig',trickyI:'bommet de siste 7 dagene og ikke riktig to ganger på rad ennå; de kommer snart igjen',
        learned:'🌟 Kan det nå',learnedI:'bommet før, nå riktig på første forsøk',fresh:'🆕 Nye ting',coll:'🐾 Nye klistremerker',dino:'🦴 Nye dinosaurer',
        acc:'riktig på første forsøk',prev:'uka før',time:'min lekt'}}[lang];
  const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const chip=(r,n)=>`<span class="nChip">${PJ_ICON[r.m]||''} ${languageFlag(r.l)} ${esc(r.t)}${n?` <b>${n}×</b>`:''}</span>`;
  const W=typeof pjWeek==='function'?pjWeek():{tricky:[],learned:[],fresh:[]};
  // this week and the one before, from the day log
  const key=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(),sum=(a,b)=>{let o={sec:0,ok:0,miss:0,stk:0,dino:0};
    for(let i=a;i<b;i++){const d=new Date();d.setDate(d.getDate()-i);const r=LOG[key(d)];if(r)for(const k in o)o[k]+=r[k]||0;}return o;};
  const now=sum(0,7),pre=sum(7,14),pct=o=>o.ok+o.miss?Math.round(o.ok/(o.ok+o.miss)*100):null;
  const head=[];   // minutes are in the bars just above
  if(pct(now)!=null)head.push(`✅ <b>${pct(now)}%</b> ${T.acc}${pct(pre)!=null?` <small>(${T.prev}: ${pct(pre)}%)</small>`:''}`);
  if(now.stk)head.push(`${T.coll}: <b>${now.stk}</b>`);
  if(now.dino)head.push(`${T.dino}: <b>${now.dino}</b>`);
  let h=`<h4>${T.title}</h4>`+(head.length?`<div class="nHead">${head.join('<br>')}</div>`:'');
  if(!W.tricky.length&&!W.learned.length&&!W.fresh.length)h+=`<div class="nNone">${T.none}</div>`;
  if(W.tricky.length)h+=`<div class="nSec"><b>${T.tricky}</b> <small>(${T.trickyI})</small><div>${W.tricky.slice(0,12).map(r=>chip(r,r.n)).join('')}</div></div>`;
  if(W.learned.length)h+=`<div class="nSec"><b>${T.learned}</b> <small>(${T.learnedI})</small><div>${W.learned.slice(0,12).map(r=>chip(r)).join('')}</div></div>`;
  if(W.fresh.length){const by={};W.fresh.forEach(r=>{const i=PJ_ICON[r.m]||'·';by[i]=(by[i]||0)+1;});
    h+=`<div class="nSec"><b>${T.fresh}: ${W.fresh.length}</b> <small>(${Object.entries(by).map(([i,n])=>i+' '+n).join(' · ')})</small></div>`;}
  h+=`<button type="button" class="btn" id="noteShare">${{es:'📤 Compartir la nota',en:'📤 Share the note',de:'📤 Notiz teilen',nb:'📤 Del notatet'}[lang]}</button><span id="noteShareMsg" class="nNone"></span>`;
  box.innerHTML=h;
  /* the note as plain text, e.g. for the other parent */
  $('noteShare').onclick=async()=>{ac();
    const mins=recs.reduce((a,r)=>a+r.sec/60,0),adv=recs.reduce((a,r)=>a+(r.adv||0),0),who=kidName||({es:'Explorador',en:'Explorer',de:'Entdecker',nb:'Utforsker'}[lang]);
    const lines=[`${T.title.replace('📝 ','')} · ${who}`,`⏱️ ${Math.round(mins)} ${T.time} · 🗺️ ${adv}`];
    if(pct(now)!=null)lines.push(`✅ ${pct(now)}% ${T.acc}`);
    if(now.stk)lines.push(`${T.coll}: ${now.stk}`);
    if(now.dino)lines.push(`${T.dino}: ${now.dino}`);
    if(W.learned.length)lines.push(`${T.learned}: ${W.learned.slice(0,12).map(r=>r.t).join(', ')}`);
    if(W.tricky.length)lines.push(`${T.tricky}: ${W.tricky.slice(0,12).map(r=>r.t).join(', ')}`);
    if(W.fresh.length)lines.push(`${T.fresh}: ${W.fresh.length}`);
    const text=lines.join('\n'),msg=$('noteShareMsg');
    try{if(navigator.share){await navigator.share({title:lines[0],text});return;}}catch(e){if(e&&e.name==='AbortError')return;}
    try{await navigator.clipboard.writeText(text);msg.textContent=' ✓ '+{es:'Copiada',en:'Copied',de:'Kopiert',nb:'Kopiert'}[lang];}
    catch(e){msg.textContent='';window.prompt('',text);}
  };
}
function renderParent(){
  renderNew();renderParts();
  const ui=lang;
  const L={es:['Nombre del niño/a','Niveles','Palabras que más falla','Borrar'],
           en:['Child’s name','Levels','Most-missed words','Reset'],
           de:['Name des Kindes','Level','Meist verfehlte Wörter','Zurücksetzen'],
           nb:['Barnets navn','Nivåer','Ord som ofte bommes','Nullstill']}[ui];
  document.getElementById('pNameTitle').textContent=L[0];
  renderProfiles();
  $('bdayLabel').textContent={es:'🎂 Cumpleaños (una pequeña sorpresa ese día)',en:'🎂 Birthday (a little surprise on the day)',de:'🎂 Geburtstag (eine kleine Überraschung an dem Tag)',nb:'🎂 Bursdag (en liten overraskelse den dagen)'}[ui];
  {let b='';try{b=localStorage.getItem('sl_bday')||'';}catch(e){}$('bdayInput').value=b?(b==='02-29'?2028:new Date().getFullYear())+'-'+b:'';$('bdayClear').style.display=b?'':'none';}
  renderVoices();
  /* ---- this week ---- */
  $('pReportTitle').textContent={es:'📊 Esta semana',en:'📊 This week',de:'📊 Diese Woche',nb:'📊 Denne uka'}[ui];
  const days=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);days.push(d);}
  const key=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
  const recs=days.map(d=>LOG[key(d)]||{sec:0,ok:0,miss:0,adv:0}),maxMin=Math.max(10,...recs.map(r=>r.sec/60));
  const loc={es:'es-ES',en:'en-GB',de:'de-DE',nb:'nb-NO'}[lang];
  $('repBars').innerHTML=recs.map((r,i)=>{const m=Math.round(r.sec/60);
    return `<div class="repDay${i===6?' today':''}"><span>${m?m+'′':''}</span><div class="repBar" style="height:${Math.round(m/maxMin*88)}px"></div></div>`;}).join('')+'';
  $('repBars').insertAdjacentHTML('afterend','');
  const labels=recs.map((r,i)=>{const t=r.ok+r.miss,acc=t?Math.round(r.ok/t*100)+'%':'–';
    return `<div>${days[i].toLocaleDateString(loc,{weekday:'short'})}<br><small>${acc}</small></div>`;}).join('');
  let lab=$('repLabels');if(!lab){lab=document.createElement('div');lab.id='repLabels';$('repBars').after(lab);}lab.innerHTML=labels;
  const wk=recs.reduce((a,r)=>({min:a.min+r.sec/60,adv:a.adv+(r.adv||0)}),{min:0,adv:0});
  const W={es:['seguras','aprendiendo','min en total','aventuras'],en:['known','learning','min in total','adventures'],de:['sicher','am Lernen','Min. insgesamt','Abenteuer'],nb:['kan','lærer','min totalt','eventyr']}[ui];
  $('repWords').innerHTML=`<b>${Math.round(wk.min)} ${W[2]} · 🗺️ ${wk.adv} ${W[3]}</b><br>`+
    ['de','en','es','nb'].map(c=>{const R=Object.values(SRS[c]||{});
      return `${languageFlag(c)} ${W[0]}: <b>${R.filter(r=>r.b>=4).length}</b> · ${W[1]}: <b>${R.filter(r=>r.b>0&&r.b<=2).length}</b>`;}).join('<br>')+
    `<br><small>${{es:'% = acertadas a la primera',en:'% = right on the first try',de:'% = beim ersten Versuch richtig',nb:'% = riktig på første forsøk'}[ui]}</small>`;
  renderNote(recs);
  $('pLangTitle').textContent={es:'🗣️ Idiomas disponibles',en:'🗣️ Languages to choose from',de:'🗣️ Sprachen zur Auswahl',nb:'🗣️ Språk å velge mellom'}[ui];
  const lgb=$('langBtns');lgb.innerHTML='';
  const languageNames=[
    ['de',{es:'Alemán',en:'German',de:'Deutsch',nb:'Tysk'}],
    ['en',{es:'Inglés',en:'English',de:'Englisch',nb:'Engelsk'}],
    ['nb',{es:'Noruego',en:'Norwegian',de:'Norwegisch',nb:'Norsk'}],
    ['es',{es:'Español',en:'Spanish',de:'Spanisch',nb:'Spansk'}]
  ];
  languageNames.forEach(([c,n])=>{
    const b=document.createElement('button'),on=LANGS_ON.includes(c);b.className='seg'+(on?' on':'');b.dataset.l=c;
    b.innerHTML=(on?'✅ ':'⛔ ')+languageFlag(c);b.append(' '+n[lang]);
    b.onclick=()=>{ac();if(on&&LANGS_ON.length===1){$('langInfo').textContent={es:'Al menos un idioma tiene que quedar activo.',en:'At least one language has to stay on.',de:'Mindestens eine Sprache muss an bleiben.',nb:'Minst ett språk må være på.'}[ui];return;}
      LANGS_ON=on?LANGS_ON.filter(x=>x!==c):ALL_LANGS.filter(x=>x===c||LANGS_ON.includes(x));
      try{localStorage.setItem('sl_langs',LANGS_ON.join(','));}catch(e){}applyLangs();renderParent();};
    lgb.appendChild(b);});
  $('langInfo').textContent={es:'Los idiomas apagados desaparecen de arriba.',en:'Languages switched off disappear from the top bar.',de:'Ausgeschaltete Sprachen verschwinden oben aus der Leiste.',nb:'Språk som slås av forsvinner fra linjen øverst.'}[ui];
  $('pBridgeTitle').textContent={es:'🌉 Banderitas: otros idiomas',en:'🌉 Little flags: other languages',de:'🌉 Fähnchen: andere Sprachen',nb:'🌉 Små flagg: andre språk'}[ui];
  const bgb=$('bridgeBtns');bgb.innerHTML='';
  languageNames.forEach(([c,n])=>{
    const b=document.createElement('button'),on=BRIDGE.includes(c);b.className='seg'+(on?' on':'');b.dataset.l=c;
    b.innerHTML=(on?'✅ ':'⛔ ')+languageFlag(c);b.append(' '+n[lang]);
    b.onclick=()=>{ac();
      if(on&&BRIDGE.length===1){$('bridgeInfo').textContent={es:'Al menos un idioma tiene que quedar en el puente.',en:'At least one language has to stay in the bridge.',de:'Mindestens eine Sprache muss in der Brücke bleiben.',nb:'Minst ett språk må være valgt her.'}[ui];return;}
      const next=on?BRIDGE.filter(x=>x!==c):ALL_LANGS.filter(x=>x===c||BRIDGE.includes(x));
      BRIDGE=next;try{localStorage.setItem('sl_bridge',BRIDGE.join(','));}catch(e){}renderParent();};
    bgb.appendChild(b);});
  $('bridgeInfo').textContent={es:'La voz habla en el idioma elegido arriba. En las fotos, las pegatinas y la ciudad, una banderita de cada idioma marcado aquí repite la palabra en ese idioma al tocarla. Es independiente de los idiomas de arriba.',en:'The voice speaks the language chosen at the top. On photos, stickers and in the town, a little flag for each language ticked here says the word in that language when tapped. This is separate from the languages above.',de:'Die Stimme spricht die oben gewählte Sprache. Bei Fotos, Stickern und in der Stadt sagt ein Fähnchen für jede hier angehakte Sprache das Wort in dieser Sprache beim Antippen. Unabhängig von den Sprachen oben.',nb:'Stemmen snakker språket som er valgt øverst. På bilder, klistremerker og i byen sier et lite flagg for hvert språk som er huket av her ordet på det språket når man trykker på det. Dette er uavhengig av språkene over.'}[ui];
  $('pLimitTitle').textContent={es:'⏰ Tiempo de juego al día',en:'⏰ Play time per day',de:'⏰ Spielzeit pro Tag',nb:'⏰ Spilletid per dag'}[ui];
  const lb=$('limitBtns');lb.innerHTML='';
  [0,15,20,30,45].forEach(m=>{const b=document.createElement('button');b.className='seg'+(timeLimit===m?' on':'');
    b.textContent=m?m+' min':{es:'Sin límite',en:'No limit',de:'Kein Limit',nb:'Ingen grense'}[ui];
    b.onclick=()=>{timeLimit=m;warned5=false;try{localStorage.setItem('sl_limit',String(m));}catch(e){}renderParent();};lb.appendChild(b);});
  $('limitInfo').textContent={es:'Hoy: ',en:'Today: ',de:'Heute: ',nb:'I dag: '}[ui]+Math.round(logDay().sec/60)+' min';
  renderLock();renderResets();renderOffline();
  $('pAdvTitle').textContent={es:'🗺️ Largo de la aventura diaria',en:'🗺️ Daily adventure length',de:'🗺️ Länge des täglichen Abenteuers',nb:'🗺️ Lengde på dagens eventyr'}[ui];
  const sz=$('advSizes');sz.innerHTML='';
  [['short',{es:'Corta (4)',en:'Short (4)',de:'Kurz (4)',nb:'Kort (4)'}],['normal',{es:'Normal (6)',en:'Normal (6)',de:'Normal (6)',nb:'Normal (6)'}],['long',{es:'Larga (8)',en:'Long (8)',de:'Lang (8)',nb:'Lang (8)'}]].forEach(([k,l])=>{
    const b=document.createElement('button');b.className='seg'+(advSize===k?' on':'');b.textContent=l[ui];
    b.onclick=()=>{advSize=k;try{localStorage.setItem('sl_advsize',k);}catch(e){}if(ADV&&!ADV.started)advEnsure(true);renderParent();};sz.appendChild(b);});
  $('pTourTitle').textContent={es:'🧭 Guía rápida',en:'🧭 Quick guide',de:'🧭 Kurzanleitung',nb:'🧭 Hurtigguide'}[ui];
  $('pTourText').textContent={es:'Un recorrido corto por la app, como la primera vez.',en:'A short tour of the app, like the very first time.',de:'Eine kurze Tour durch die App, wie beim allerersten Start.',nb:'En kort omvisning i appen, som første gang.'}[ui];
  $('tourAgain').textContent={es:'▶ Mostrar la guía',en:'▶ Show the guide',de:'▶ Tour zeigen',nb:'▶ Vis guiden'}[ui];
  $('pBackupTitle').textContent={es:'💾 Copia de seguridad',en:'💾 Backup',de:'💾 Sicherung',nb:'💾 Sikkerhetskopi'}[ui];
  $('pBackupText').textContent=typeof syncState==='function'&&(syncState()||{}).code?
   {es:'El progreso se comparte con el código familiar. Una copia aparte protege si se pierde el código o algo se borra por error.',
    en:'The progress is shared through the family code. A separate copy helps if the code is lost or something is deleted by mistake.',
    de:'Der Fortschritt wird über den Familien-Code geteilt. Eine eigene Kopie hilft, falls der Code verloren geht oder etwas aus Versehen gelöscht wird.',
    nb:'Fremgangen deles med familiekoden. En egen kopi hjelper hvis koden blir borte eller noe slettes ved en feil.'}[ui]:
   {es:'Todo el progreso vive solo en este móvil. Guarda una copia de vez en cuando (Archivos, Drive, WhatsApp…) y cárgala en un móvil nuevo.',
    en:'All progress lives only on this phone. Save a copy now and then (Files, Drive, WhatsApp…) and load it on a new phone.',
    de:'Der ganze Fortschritt liegt nur auf diesem Handy. Ab und zu eine Kopie speichern (Dateien, Drive, WhatsApp…) und auf einem neuen Handy laden.',
    nb:'All fremgang lagres på denne enheten. Lagre en kopi av og til (Filer, Drive, WhatsApp…) og last den inn på en ny enhet.'}[ui];
  $('pBackupText').textContent+=' '+(storageSafe?{es:'✅ Este móvil guarda el progreso de forma protegida.',en:'✅ This phone keeps the progress in protected storage.',de:'✅ Dieses Handy speichert den Fortschritt geschützt.',nb:'✅ Denne enheten lagrer fremgangen trygt.'}[ui]:'');
  $('backupSave').textContent={es:'💾 Guardar',en:'💾 Save',de:'💾 Speichern',nb:'💾 Lagre'}[ui];
  $('backupLoad').textContent={es:'📂 Cargar',en:'📂 Load',de:'📂 Laden',nb:'📂 Last inn'}[ui];
  $('pLevelTitle').textContent={es:'Niveles automáticos (aciertos a la primera, últimas 20)',en:'Automatic levels (first-try right, last 20)',de:'Automatische Level (beim ersten Versuch richtig, letzte 20)',nb:'Automatiske nivåer (riktig på første forsøk, siste 20)'}[ui];
  document.getElementById('pMissTitle').textContent=L[2];
  document.getElementById('resetStats').textContent=L[3];
  document.getElementById('backBtn').textContent={es:'← Volver al juego',en:'← Back to the game',de:'← Zurück zum Spiel',nb:'← Tilbake til spillet'}[ui];
  document.getElementById('nameInput').value=kidName;
  if (typeof syncRender === 'function') syncRender();
  $('pPowerTitle').textContent={es:'Puntos de premio (40 ⚡ = 1 premio)',en:'Prize points (40 ⚡ = 1 prize)',de:'Preispunkte (40 ⚡ = 1 Preis)',nb:'Premiepoeng (40 ⚡ = 1 premie)'}[ui];
  $('pPowerVal').textContent='⚡ '+power;
  const lr=document.getElementById('levelRows');lr.innerHTML='';
  const MN={read:'📚',words:'🖼️',ear:'👂',nums:'🔢',time:'🕐',act:'🦖',space:'🪐',geoK:'🌍',geoF:'🏳️',jobs:'👷',find:'👂📷'};
  ALL_LANGS.forEach(c=>{
    const cells=Object.keys(MN).map(m=>{const r=skillRec(m,c),acc=r.h.length?Math.round(r.h.reduce((a,b)=>a+b,0)/r.h.length*100)+'%':'–';
      const current=m==='geoK'||m==='geoF'?countryTier(m,c):level(m,SKILL_MAX[m],c);
      return `${MN[m]} ${current}/${SKILL_MAX[m]} <small>(${acc})</small>`;}).join(' &nbsp;');
    lr.insertAdjacentHTML('beforeend',`<div class="row"><span>${languageFlag(c)}</span><span>${cells}</span></div>`);
  });
  const rows=Object.entries(stats).sort((a,b)=>b[1]-a[1]).slice(0,12);
  const mr=document.getElementById('missRows');
  mr.innerHTML=rows.length?rows.map(([k,v])=>{
    const [lc,w]=k.split('|');
    return `<div class="row"><span>${languageFlag(lc)} ${w}</span><span>${v}×</span></div>`;
  }).join(''):'<div class="row"><span>—</span><span>0</span></div>';
}
document.getElementById('saveName').onclick=()=>{
  kidName=(document.getElementById('nameInput').value||'').trim();
  try{localStorage.setItem('sl_name',kidName);}catch(e){}
  if(typeof profKeepName==='function')profKeepName();
  beep(880,0,0.15,'square',0.2);
};
$('bdayInput').onchange=()=>{const v=$('bdayInput').value,m=/^\d{4}-(\d{2})-(\d{2})$/.exec(v);
  try{if(m)localStorage.setItem('sl_bday',m[1]+'-'+m[2]);else localStorage.removeItem('sl_bday');}catch(e){}renderParent();beep(880,0,0.15,'square',0.2);};
$('bdayClear').onclick=()=>{try{localStorage.removeItem('sl_bday');}catch(e){}renderParent();};
$('pPlus').onclick=()=>{power+=10;savePower();renderPower(true);renderParent();};
$('pZero').onclick=()=>{power=0;savePower();renderPower(true);renderParent();};
/* Voice check: which of the switched-on languages has a voice on this device?
   A web app cannot change the system speech engine, so it checks and shows the way. */
const VC_NAME={de:'Deutsch',nb:'Norsk',en:'English',es:'Español'};
const VC_SAMPLE={de:'Hallo! Ich spreche Deutsch.',nb:"Hei! Jeg snakker norsk.",en:'Hello! I speak English.',es:'¡Hola! Hablo español.'};
const IS_IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function voiceGaps(){return LANGS_ON.filter(L=>!voiceName(L)&&!langVoices(L).length);}
function markGear(){const m=voiceGaps();$('gearBtn').classList.toggle('warn',!!(m&&m.length));if(activeTab==='parent')renderParts();}
function renderVoiceCheck(){
  const ui=lang;
  const box=$('voiceCheck'),miss=voiceGaps(),T={
    title:{de:'🔊 Stimmen-Check',en:'🔊 Voice check',es:'🔊 Comprobar voces',nb:'🔊 Stemmesjekk'},
    ok:{de:'✓ bereit',en:'✓ ready',es:'✓ lista',nb:'✓ klar'},no:{de:'✗ fehlt',en:'✗ missing',es:'✗ falta',nb:'✗ mangler'},
    wait:{de:'Stimmen werden geladen …',en:'Loading voices …',es:'Cargando voces …',nb:'Laster stemmer …'},
    all:{de:'Alle Sprachen haben eine Stimme.',en:'Every language has a voice.',es:'Todos los idiomas tienen voz.',nb:'Alle språk har en stemme.'},
    andr:{de:'So geht’s: Einstellungen → nach „Text-in-Sprache“ suchen → Bevorzugtes Modul: „Sprachdienste von Google“ → Zahnrad daneben → „Sprachdaten installieren“ → die fehlende Sprache laden. Danach die App neu öffnen.',
      en:'How to: Settings → search “Text-to-speech” → Preferred engine: “Speech Services by Google” → the gear next to it → “Install voice data” → download the missing language. Then reopen the app.',
      es:'Así se hace: Ajustes → busca «Síntesis de voz» → Motor preferido: «Servicios de voz de Google» → la rueda de al lado → «Instalar datos de voz» → descarga el idioma que falta. Después vuelve a abrir la app.',
      nb:'Slik gjør du det: Innstillinger → søk etter «Tekst-til-tale» → Foretrukket motor: «Taletjenester fra Google» → tannhjulet ved siden av → «Installer taledata» → last ned språket som mangler. Åpne deretter appen på nytt.'},
    ios:{de:'So geht’s: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → die fehlende Sprache wählen und eine Stimme laden (am besten „Erweitert“ oder „Premium“).',
      en:'How to: Settings → Accessibility → Spoken Content → Voices → pick the missing language and download a voice (“Enhanced” or “Premium” sound best).',
      es:'Así se hace: Ajustes → Accesibilidad → Contenido leído → Voces → elige el idioma que falta y descarga una voz (las «Mejoradas» o «Premium» suenan mejor).',
      nb:'Slik gjør du det: Innstillinger → Tilgjengelighet → Opplest innhold → Stemmer → velg språket som mangler og last ned en stemme («Forbedret» eller «Premium» høres best ut).'},
    other:{de:'Die Stimmen kommen vom Gerät. In den Systemeinstellungen unter Sprache/Sprachausgabe die fehlende Sprache installieren.',
      en:'Voices come from the device. Install the missing language in the system settings under language / text-to-speech.',
      es:'Las voces vienen del dispositivo. Instala el idioma que falta en los ajustes del sistema, en idioma / síntesis de voz.',
      nb:'Stemmene kommer fra enheten. Installer språket som mangler i systeminnstillingene under språk / tekst-til-tale.'},
    store:{de:'Google-Sprachdienste im Play Store',en:'Google speech services in the Play Store',es:'Servicios de voz de Google en Play Store',nb:'Google taletjenester i Play Store'}};
  let h=`<h3>${T.title[ui]}</h3>`;
  h+=LANGS_ON.map(L=>{const bundled=voiceName(L),n=langVoices(L).length,ready=bundled||n;
    return `<div class="vcRow ${ready?'ok':'no'}"><span>${languageFlag(L)} ${VC_NAME[L]}</span><span class="vcState">${bundled?bundled+' · '+T.ok[ui]:n?T.ok[ui]+' ('+n+')':T.no[ui]}</span>${ready?`<button class="btn vcTest" data-l="${L}" aria-label="${VC_NAME[L]}">▶</button>`:''}</div>`;}).join('');
  if(!miss.length)h+=`<div class="vcNote">${T.all[ui]}</div>`;
  else h+=`<div class="vcHelp">${IS_ANDROID?T.andr[ui]:IS_IOS?T.ios[ui]:T.other[ui]}</div>`+
    (IS_ANDROID?`<a class="btn vcStore" href="https://play.google.com/store/apps/details?id=com.google.android.tts" target="_blank" rel="noopener">▶ ${T.store[ui]}</a>`:'');
  box.innerHTML=h;
  box.querySelectorAll('.vcTest').forEach(b=>b.onclick=()=>{ac();bridgeStop();stopVoice();utter(VC_SAMPLE[b.dataset.l],true,0.8,b.dataset.l);});
  markGear();
}
function renderVoices(){
  renderVoiceCheck();
  const sel=$('voiceSel'),list=langVoices(),cur=pickVoice();
  $('pVoiceTitle').textContent={es:'🔊 Voz (español)',en:'🔊 Voice (English)',de:'🔊 Stimme (Deutsch)',nb:"🔊 Stemme (norsk)"}[lang];
  const bundled=voiceName(lang);
  sel.disabled=!!bundled;
  if(bundled){
    sel.replaceChildren(new Option(bundled));
    $('voiceTip').textContent={es:'Esta voz se selecciona automáticamente.',de:'Diese Stimme wird automatisch verwendet.',en:'This voice is selected automatically.',nb:'Denne stemmen velges automatisk.'}[lang];
    return;
  }
  sel.innerHTML=list.length?list.map(v=>`<option value="${v.voiceURI.replace(/"/g,'&quot;')}">${v.name} (${v.lang})${v.localService?'':' ☁'}</option>`).join('')
    :'<option>—</option>';
  if(cur)sel.value=cur.voiceURI;
  $('voiceTip').textContent={
    es:'La voz es la del móvil. Para que suene natural, instala una voz de alta calidad. iPhone: Ajustes → Accesibilidad → Contenido leído → Voces → elige una voz "Premium" o "Mejorada". Android: Ajustes → Idiomas → Síntesis de voz → Google → Instalar datos de voz. Luego elígela aquí.',
    en:'The voice is the phone\'s own. To sound natural, install a high-quality voice. iPhone: Settings → Accessibility → Spoken Content → Voices → pick a "Premium" or "Enhanced" voice. Android: Settings → Languages → Text-to-speech → Google → Install voice data. Then choose it here.',
    de:'Die Stimme kommt vom Handy. Für eine natürliche Stimme eine hochwertige Stimme installieren. iPhone: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → eine „Premium“- oder „Erweitert“-Stimme laden. Android: Einstellungen → Sprachen → Sprachausgabe → Google → Sprachdaten installieren. Dann hier auswählen.',
    nb:'Stemmen kommer fra telefonen. For en naturlig stemme kan du installere en stemme av høy kvalitet. iPhone: Innstillinger → Tilgjengelighet → Opplest innhold → Stemmer → velg en «Premium»- eller «Forbedret»-stemme. Android: Innstillinger → Språk → Tekst til tale → Google → Installer taledata. Velg den så her.'}[lang];
}
$('voiceSel').onchange=e=>{try{localStorage.setItem('sl_voice_'+lang,e.target.value);}catch(err){}
  say(VC_SAMPLE[lang]);};
$('voiceTest').onclick=()=>{ac();say(VC_SAMPLE[lang]);};
if('speechSynthesis' in window)speechSynthesis.addEventListener&&speechSynthesis.addEventListener('voiceschanged',()=>{markGear();if(activeTab==='parent')renderVoices();});
setTimeout(markGear,1500);   // some browsers fill the voice list without an event
/* ---- backup: every sl_* key in one JSON file ---- */
function backupData(){const d={app:'the-little-explorer',v:1,saved:new Date().toISOString(),data:{}};
  try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('sl_')&&k!=='sl_pgame'&&k!=='sl_sync_dev'&&k!=='sl_lock')d.data[k]=localStorage.getItem(k);}}catch(e){}
  return d;}
$('tourAgain').onclick=()=>{ac();showTab('home');setTimeout(tourStart,300);};
$('backupSave').onclick=async()=>{
  const d=backupData(),name='explorer-backup-'+d.saved.slice(0,10)+'.json';
  const blob=new Blob([JSON.stringify(d)],{type:'application/json'});
  const file=new File([blob],name,{type:'application/json'});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:name});
      $('backupMsg').textContent='✅';return;}}catch(e){if(e&&e.name==='AbortError')return;}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},2000);$('backupMsg').textContent='✅ '+name;
};
$('backupLoad').onclick=()=>$('backupFile').click();
$('backupFile').onchange=e=>{
  const f=e.target.files&&e.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||!['the-little-explorer','noahs-exploration-game'].includes(d.app)||!d.data)throw 0;
      askYes({es:'¿Reemplazar el progreso actual con esta copia?',en:'Replace the current progress with this backup?',de:'Aktuellen Fortschritt durch diese Sicherung ersetzen?',nb:'Erstatte nåværende fremgang med denne sikkerhetskopien?'}[lang],()=>{
      /* The unlock pattern and this device's family-sync settings stay. Clearing is not sent to family sync as
         deletions (that would wipe newer progress on the other devices); the restored values are. */
      const keep=k=>k==='sl_lock'||k.startsWith('sl_sync');
      Object.keys(localStorage).filter(k=>k.startsWith('sl_')&&!keep(k)).forEach(k=>Storage.prototype.removeItem.call(localStorage,k));
      Object.entries(d.data).forEach(([k,v])=>{if(k.startsWith('sl_')&&!keep(k))localStorage.setItem(k,v);});
      location.reload();});
    }catch(err){$('backupMsg').textContent={es:'❌ Ese archivo no es una copia válida',en:'❌ That file is not a valid backup',de:'❌ Das ist keine gültige Sicherung',nb:'❌ Den filen er ikke en gyldig sikkerhetskopi'}[lang];}};
  r.readAsText(f);e.target.value='';
};
$('resetLevels').onclick=()=>{SKILL={};try{localStorage.removeItem('sl_skill');}catch(e){}renderParent();};
document.getElementById('resetStats').onclick=()=>{
  stats={};PJ={};if(typeof writeTrackClear==='function')writeTrackClear();
  // removed, not emptied: family sync would fill an empty list again from the other device
  try{['sl_stats','sl_journal','sl_write'].forEach(k=>localStorage.removeItem(k));}catch(e){}
  renderParent();
};
try{kidName=localStorage.getItem('sl_name')||'';}catch(e){}

/* ---- buttons ---- */
document.getElementById('sayBtn').onclick=()=>{ac();sayCurrent();};
document.getElementById('againBtn').onclick=()=>{ac();if(mode==='words'&&!writeSit.done)writeTrackAdd('retry');resetTrace();if(mode==='words')say(letterSpoken(cur));else sayCurrent();};
document.getElementById('nextBtn').onclick=()=>{ac();if(mode==='words'&&traceScreen==='play'&&!writeSit.done)writeTrackAdd('skip');advance();};
document.getElementById('repeatBtn').onclick=()=>{ac();sayPrompt();};
document.getElementById('skipBtn').onclick=()=>{ac();newRound();};
/* 🔊 repeats the word; pressed again straight away, it says it slowly */
let earAgainT=0;
document.getElementById('earAgain').onclick=()=>{ac();const now=performance.now(),slow=now-earAgainT<4000;earAgainT=slow?0:now;earSay(slow?0.45:undefined);};
document.getElementById('earSkip').onclick=()=>{ac();newEarRound();};
/* after the hold: a two-digit sum, easy for an adult on a tablet, not for a four-year-old */
function grownAsk(then=()=>showTab('parent'),hard){
  const box=$('grown');if(box.classList.contains('on'))return;
  const a=12+Math.floor(Math.random()*6),b=(hard?13:3)+Math.floor(Math.random()*5),ans=a*b;
  let typed='';
  const L={es:['Solo para adultos',`¿Cuánto es ${a} × ${b}?`,'Cancelar'],
           en:['Grown-ups only',`What is ${a} × ${b}?`,'Cancel'],
           de:['Nur für Erwachsene',`Was ist ${a} × ${b}?`,'Abbrechen'],
           nb:['Bare for voksne',`Hva er ${a} × ${b}?`,'Avbryt']}[lang];
  box.innerHTML=`<div class="qsBox"><div class="qsTitle display">${L[0]}</div><div class="grownQ display">${L[1]}</div><div class="grownAns">?</div><div class="grownKeys"></div><button class="btn" id="grownNo">${L[2]}</button></div>`;
  const keys=box.querySelector('.grownKeys'),show=()=>{const el=box.querySelector('.grownAns');el.classList.remove('wrong');el.textContent=typed||'?';};
  [...'123456789⌫0✓'].forEach(k=>{
    const b=document.createElement('button');b.type='button';b.textContent=k;
    b.onclick=()=>{ac();
      if(k==='⌫')typed=typed.slice(0,-1);
      else if(k==='✓'){
        if(typed!==''&&+typed===ans){box.classList.remove('on');box.innerHTML='';then();}
        else{typed='';const el=box.querySelector('.grownAns');el.textContent='?';el.classList.remove('wrong');void el.offsetWidth;el.classList.add('wrong');nope();}
        return;}
      else if(typed.length<3)typed+=k;
      show();};
    keys.appendChild(b);});
  $('grownNo').onclick=()=>{ac();box.classList.remove('on');box.innerHTML='';};
  box.onclick=e=>{if(e.target===box)$('grownNo').click();};
  box.classList.add('on');
  keys.querySelector('button').focus();
}
(function(){
  const g=document.getElementById('gearBtn');
  // a parent HOLDS it for four seconds (the ring fills) to open the parent section; a shorter press just shows "hold".
  // With an unlock pattern set, the pattern itself guards the section: a tap is enough and opens it (js/lock.js).
  let timer=null,raf=null,t0=0,tapped=false;
  const hasPattern=()=>typeof lockGet==='function'&&!!lockGet();
  const fill=()=>{const p=Math.min(100,(performance.now()-t0)/40);g.style.setProperty('--hold',p+'%');if(p<100)raf=requestAnimationFrame(fill);};
  const start=()=>{t0=performance.now();fill();timer=setTimeout(()=>{stop();ac();lockParent();},4000);};
  const stop=()=>{clearTimeout(timer);cancelAnimationFrame(raf);
    if(performance.now()-t0<3900&&activeTab!=='parent'){const tip=$('gearTip');
      tip.textContent={es:'⚙ Mantén pulsado 4 segundos (padres)',en:'⚙ Press and hold for 4 seconds (parents)',de:'⚙ 4 Sekunden gedrückt halten (Eltern)',nb:'⚙ Hold inne i 4 sekunder (foreldre)'}[lang];
      tip.classList.add('on');clearTimeout(tip._t);tip._t=setTimeout(()=>tip.classList.remove('on'),1600);}
    g.style.setProperty('--hold','0%');};
  g.addEventListener('pointerdown',e=>{e.preventDefault();if(hasPattern()){tapped=true;return;}start();});
  g.addEventListener('pointerup',()=>{if(!tapped)return;tapped=false;if(activeTab!=='parent'){ac();lockAsk(()=>showTab('parent'));}});
  g.addEventListener('pointerleave',()=>{tapped=false;});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>g.addEventListener(ev,()=>{if(timer)stop();timer=null;}));
  g.addEventListener('click',e=>{if(e.detail===0&&activeTab!=='parent')lockAsk(()=>showTab('parent'));});
})();
document.getElementById('backBtn').onclick=()=>{ac();showTab('home');};
document.getElementById('zoomIn').onclick=()=>{ac();setZoom(zoom*1.45);};
document.getElementById('zoomOut').onclick=()=>{ac();setZoom(zoom/1.45);};
document.getElementById('zoomReset').onclick=()=>{ac();zoom=1;camX=0;camY=0;};
document.getElementById('pauseBtn').onclick=()=>{ac();paused=!paused;
  document.getElementById('pauseBtn').textContent=paused?'▶':'⏸';};
document.getElementById('spaceQuizBtn').onclick=()=>{ac();spaceAsk();};
document.getElementById('spaceSayBtn').onclick=()=>{ac();
  if(spaceQuiz)say(spaceQText);
  else selectPlanet(selected);};

function gateText(){
  const T={es:['¡Toca para empezar!','Activa el sonido y la voz'],
           en:['Tap to start!','Turns on sound and voice'],
           de:['Tippe zum Starten!','Schaltet Ton und Stimme ein'],
           nb:['Trykk for å starte!','Slår på lyd og stemme']}[lang];
  document.getElementById('gateText').textContent=T[0];
  document.getElementById('gateSub').textContent=T[1];
}
const gate=document.getElementById('gate');
/* Give the start button its own activation and ignore accidental double taps. */
let gateEat=0;
document.addEventListener('click',e=>{if(performance.now()<gateEat){e.stopPropagation();e.preventDefault();}},true);
/* on the child's birthday (set in the parent section): confetti, a little tune and a wish, once a day */
function birthdayParty(){
  if(typeof birthdayToday!=='function'||!birthdayToday())return false;
  let done='';try{done=localStorage.getItem('nx_bday_party')||'';}catch(e){}
  const tag=today()+(typeof profState==='function'?'|'+(profState().cur||''):'');   // once a day for each child
  if(done===tag)return false;
  try{localStorage.setItem('nx_bday_party',tag);}catch(e){}
  setTimeout(()=>{rainEmoji(['🎂','🎈','🎉','🎁','✨'],36);
    // "Happy Birthday" (traditional tune)
    [[392,0,.2],[392,.25,.12],[440,.4,.35],[392,.8,.35],[523,1.2,.35],[494,1.6,.6]].forEach(([f,t,d])=>beep(f,t,d,'triangle',0.16));
    say({es:'¡Feliz cumpleaños',en:'Happy birthday',de:'Alles Gute zum Geburtstag',nb:'Gratulerer med dagen'}[lang]+(kidName?', '+kidName:'')+'! '+
      {es:'En la ciudad te espera una sorpresa.',en:'There is a surprise waiting for you in the town.',de:'In der Stadt wartet eine Überraschung auf dich.',nb:'Det venter en overraskelse på deg i byen.'}[lang]);},500);
  return true;
}
function unlock(e){
  e.preventDefault();ac();loadVoices();gateEat=performance.now()+700;appStarted=true;
  gate.style.display='none';
  advEnsure();showTab('home');
  if(timeLimit&&logDay().sec>=(timeLimit+(logDay().extra||0))*60){goToSleep();return;}
  const hello=ADV.done?{es:'¡Hola! Ya has hecho tu aventura de hoy.',en:'Hi! You\'ve already done today\'s adventure.',de:'Hallo! Dein Abenteuer heute hast du schon geschafft.',nb:'Hei! Du har allerede gjort dagens eventyr.'}[lang]
    :{es:'¡Hola! ¿Empezamos la aventura?',en:'Hi! Shall we start the adventure?',de:'Hallo! Wollen wir das Abenteuer starten?',nb:'Hei! Skal vi starte eventyret?'}[lang];
  const touring=tourMaybe();   // the very first start on this device: a short guide instead of the hello (js/tour.js)
  const party=!touring&&birthdayParty();
  if(!touring&&!party)say(hello);
  if(pgRefunded)setTimeout(()=>{flyBolt(DIG_COST,'+'+DIG_COST+'⚡');renderPower(true);say({es:'Tu juego se interrumpió. ¡Te devuelvo tus puntos!',en:'Your game was interrupted. Here are your points back!',de:'Dein Spiel wurde unterbrochen. Du bekommst deine Punkte zurück!',nb:'Spillet ditt ble avbrutt. Her får du poengene dine tilbake!'}[lang]);},2600);
  setTimeout(()=>{loadVoices();if(activeTab==='home'&&!speechReady&&!voiceBusy()){if(tourBox)tourShow(tourIdx);else if(!touring)say(hello);}},900);
  setTimeout(()=>{if(activeTab==='home'&&!speechReady&&!voiceBusy()&&!tourBox)showWarn();},3000);
  fit();fitSky();
}
/* Coming back to the app after an interruption:
   - a short break (under 5 minutes): exactly where he was, and the current question, letter or
     word is said again, so he knows what he was doing;
   - a longer break: the home screen. Everything learned and collected is saved either way;
     a game in progress keeps its state.
   If the system closed the app in the background, it starts fresh (start screen, then home). */
const AWAY_HOME=5*60*1000;
let hiddenAt=0,lastTouch=Date.now();
const canResume=()=>gate.style.display==='none'&&!$('sleep').classList.contains('on');
const RESUME_SAY={nums:'numAgain',trace:'sayBtn',read:'readHear',words:'repeatBtn',ear:'earAgain',geo:'geoSay',space:'spaceSayBtn'};
function resumeSay(){
  if(activeTab==='act'){const b={parrot:'parrotHear',story:'storyHear'}[actMode]||'actAgain';$(b).click();return;}
  if(activeTab==='city'){CITY.onLang();return;}
  if(activeTab==='king'||activeTab==='dinos'||activeTab==='folk'||activeTab==='ride'||activeTab==='things'||activeTab==='baby'||activeTab==='body'){const b=document.querySelector('.view.on .phReplay');if(b){b.click();return;}if(typeof photoAgain==='function'&&photoAgain())return;}
  const id=RESUME_SAY[activeTab];if(id&&$(id))$(id).click();
}
function cameBack(away){
  if(!canResume())return;lastTouch=Date.now();
  if(away>=AWAY_HOME){if(activeTab!=='home')showTab('home');}
  else if(away>3000&&activeTab!=='home')setTimeout(resumeSay,400);
}
document.addEventListener('pointerdown',()=>{lastTouch=Date.now();},true);
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden)wakeIfNewDay();
  if(document.hidden){hiddenAt=Date.now();bridgeStop();stopVoice();if(typeof stopRec==='function'){stopRec(true);unCall();}return;}
  cameBack(hiddenAt?Date.now()-hiddenAt:Date.now()-lastTouch);hiddenAt=0;
});
// iOS home-screen apps sometimes come back without a visibility event: a long idle time also counts as away
window.addEventListener('focus',()=>{if(!hiddenAt&&Date.now()-lastTouch>=AWAY_HOME)cameBack(Date.now()-lastTouch);});
window.addEventListener('pageshow',e=>{if(e.persisted)cameBack(Date.now()-lastTouch);});
gate.addEventListener('click',unlock,{once:true});

/* ---- ask the browser to keep our saved progress even when the phone is low on space ---- */
let storageSafe=false;
if(navigator.storage&&navigator.storage.persist)
  navigator.storage.persisted().then(p=>p||navigator.storage.persist()).then(p=>{storageSafe=!!p;}).catch(()=>{});

/* ---- the page itself must never scroll (only the tabs' content does) ---- */
window.addEventListener('scroll',()=>{if(window.scrollY||window.scrollX)window.scrollTo(0,0);});
document.body.addEventListener('scroll',()=>{if(document.body.scrollTop)document.body.scrollTop=0;});

/* =============================================================
   DAILY ADVENTURE — a guided path through the learning tabs, so a
   four-year-old doesn't have to choose (and doesn't only pick his
   favourite). Each stop has a small goal; the path ends in a chest.
   The first adventure of the day pays a bonus.
============================================================= */
const ADV_GOAL={trace:2,words:4,ear:3,act:4,read:3,jobs:3,nums:3};
const ADV_LEN={short:4,normal:6,long:8};
let ADV=null,advSize='normal';
try{ADV=JSON.parse(localStorage.getItem('sl_adv')||'null');advSize=localStorage.getItem('sl_advsize')||'normal';}catch(e){}
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
const advSave=()=>{try{localStorage.setItem('sl_adv',JSON.stringify(ADV));}catch(e){}};
function advPlan(){
  const n=ADV_LEN[advSize]||6,bag=['words','act','trace','ear','read','act','words','read','ear','trace','jobs','jobs','nums','nums'];
  let plan;do{plan=shuffle(bag).slice(0,n);}while(plan.some((t,i)=>i&&t===plan[i-1]));
  return plan.map(tab=>({tab,got:0}));
}
function advEnsure(fresh){
  if(fresh||!ADV||ADV.date!==today()||!ADV.plan)ADV={date:today(),plan:advPlan(),idx:0,started:false,done:false,bonus:ADV&&ADV.date===today()?ADV.bonus:false};
  advSave();
}
const advCur=()=>ADV&&!ADV.done?ADV.plan[ADV.idx]:null;
const TABICON=id=>(TABS.find(t=>t.id===id)||{}).icon||'⭐';
/* The map: a start flag, one stop per section, a chest at the end. Rexi stands
   at the start of the next stretch; the child drags Rexi along the dotted path
   to the glowing stop (or simply taps the stop) and that section opens. A
   ghost hand shows the swipe until the child starts. */
let ADVP=[],ADVDRAG=null,advHintT=0;
const advBez=(a,b,t)=>{const my=(a[1]+b[1])/2,u=1-t,P1=[a[0],my],P2=[b[0],my];
  return [0,1].map(j=>u*u*u*a[j]+3*u*u*t*P1[j]+3*u*t*t*P2[j]+t*t*t*b[j]);};
const advSegD=(a,b,t1)=>{let d=`M ${a[0]} ${a[1]}`;for(let k=1;k<=24;k++){const p=advBez(a,b,k/24*(t1===undefined?1:t1));d+=` L ${p[0]} ${p[1]}`;}return d;};
function renderAdv(){
  advEnsure();ADVDRAG=null;
  $('advTitle').textContent={es:'Tu aventura de hoy',en:"Today's adventure",de:'Dein Abenteuer heute',nb:'Dagens eventyr'}[lang];
  /* the path shrinks to the screen height (a tablet on its side), so the ▶ button stays in view */
  const vh=$('v-adv').clientHeight||0,room=vh?vh-170:0;
  const m=$('advMap'),n=ADV.plan.length,X=[28,72,34,70,30,68,36,70,50];
  const stepY=room?Math.round(Math.max(56,Math.min(96,(room-80)/(n+1.5)))):96,top=40+Math.round(stepY*1.55),H=top+40+n*stepY;
  m.style.height=H+'px';m.innerHTML='';
  ADVP=[[50,40]].concat(ADV.plan.map((p,i)=>[X[i],top+i*stepY])).concat([[50,top+n*stepY]]);
  const cur=ADV.done?ADVP.length-1:ADV.idx;                     // Rexi stands at ADVP[cur]; the next stretch is cur → cur+1
  let done='',todo='';for(let i=0;i<ADVP.length-1;i++){const d=advSegD(ADVP[i],ADVP[i+1]);if(i<cur)done+=d+' ';else todo+=d+' ';}
  m.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 100 ${H}" preserveAspectRatio="none">
    <path d="${todo}" fill="none" stroke="rgba(255,255,255,.55)" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" style="stroke-width:6px"/>
    <path d="${done}" fill="none" stroke="#FFD400" vector-effect="non-scaling-stroke" style="stroke-width:9px;stroke-linecap:round"/>
    <path id="advTrail" d="" fill="none" stroke="#FFD400" vector-effect="non-scaling-stroke" style="stroke-width:9px;stroke-linecap:round"/></svg>`);
  const flag=document.createElement('div');flag.className='advStop start';flag.textContent='🚩';flag.style.left='50%';flag.style.top='40px';m.appendChild(flag);
  ADVP.slice(1).forEach(([x,y],k)=>{const i=k;
    const el=document.createElement('div');el.style.left=x+'%';el.style.top=y+'px';
    if(i===n){el.className='advStop chest';el.textContent=ADV.done?'🏆':'🎁';}
    else{const st=ADV.plan[i];el.className='advStop'+(i<ADV.idx||ADV.done?' done':i===ADV.idx?' now':' later');el.textContent=TABICON(st.tab);
      if(i===ADV.idx&&!ADV.done)el.onclick=()=>{ac();advGo();};}
    m.appendChild(el);});
  const r=document.createElement('div');r.className='advRexi';r.id='advRexi';r.textContent='🦕';m.appendChild(r);advPlace(ADVP[cur]);
  if(!ADV.done){const h=document.createElement('div');h.className='advHand';h.id='advHand';h.textContent='👆';m.appendChild(h);
    r.addEventListener('pointerdown',advDown);}
  $('advGo').textContent=ADV.done?{es:'🏆 ¡Lo has conseguido!',en:'🏆 You did it!',de:'🏆 Geschafft!',nb:'🏆 Du klarte det!'}[lang]
    :ADV.idx?{es:'▶ ¡Seguimos!',en:'▶ Keep going!',de:'▶ Weiter!',nb:'▶ Fortsett!'}[lang]:{es:'▶ ¡Vamos!',en:"▶ Let's go!",de:"▶ Los geht's!",nb:'▶ Kom igjen!'}[lang];
  $('advAgain').style.display=ADV.done?'block':'none';
  $('advAgain').textContent={es:'🔁 Otra aventura',en:'🔁 Another adventure',de:'🔁 Noch ein Abenteuer',nb:'🔁 Et nytt eventyr'}[lang];
  requestAnimationFrame(()=>{const v=$('v-adv');v.scrollTop=Math.max(0,m.offsetTop+ADVP[cur][1]-v.clientHeight*0.3);});
  advHintT=performance.now();
  if(!ADV.done&&!ADV.started)setTimeout(()=>{if(activeTab==='adv'&&!ADVDRAG&&!ADV.started)
    say({es:'¡Lleva a Rexi con el dedo por el camino hasta la primera parada!',en:'Drag Rexi along the path to the first stop!',de:'Zieh Rexi mit dem Finger den Weg entlang zur ersten Station!',nb:'Dra Rexi langs stien til det første stoppet!'}[lang]);},1400);
}
function advPlace(p){const r=$('advRexi');if(r){r.style.left=p[0]+'%';r.style.top=p[1]+'px';}}
function advDown(e){
  e.preventDefault();e.stopPropagation();ac();const r=e.currentTarget;try{r.setPointerCapture(e.pointerId);}catch(_){}
  ADVDRAG={t:0,moved:false,last:0};r.classList.add('drag');
  const a=ADVP[ADV.idx],b=ADVP[ADV.idx+1],m=$('advMap');
  const move=ev=>{if(!ADVDRAG)return;const R=m.getBoundingClientRect(),fx=(ev.clientX-R.left)/R.width*100,fy=ev.clientY-R.top;
    let best=ADVDRAG.t,bd=1e9;for(let k=0;k<=40;k++){const t=k/40,p=advBez(a,b,t),d=Math.hypot((p[0]-fx)*R.width/100,p[1]-fy);if(d<bd){bd=d;best=t;}}
    if(bd>110)return;if(best>ADVDRAG.t+0.02||best<ADVDRAG.t-0.02)ADVDRAG.moved=true;
    ADVDRAG.t=Math.max(best,ADVDRAG.t-0.15);advPlace(advBez(a,b,ADVDRAG.t));$('advTrail').setAttribute('d',advSegD(a,b,ADVDRAG.t));
    if(ADVDRAG.t-ADVDRAG.last>0.12){ADVDRAG.last=ADVDRAG.t;beep(600+ADVDRAG.t*600,0,0.06,'triangle',0.08);}
    if(ADVDRAG.t>0.93)arrive();};
  const arrive=()=>{end();advPlace(b);$('advTrail').setAttribute('d',advSegD(a,b,1));rainEmoji(['⭐','✨'],8);
    [784,1047].forEach((f,i)=>beep(f,i*0.1,0.18,'triangle',0.14));setTimeout(advGo,450);};
  const end=()=>{r.removeEventListener('pointermove',move);r.removeEventListener('pointerup',up);r.removeEventListener('pointercancel',up);r.classList.remove('drag');};
  const up=()=>{const tapped=ADVDRAG&&!ADVDRAG.moved;end();ADVDRAG=null;advHintT=performance.now();if(tapped)advGo();};
  r.addEventListener('pointermove',move);r.addEventListener('pointerup',up);r.addEventListener('pointercancel',up);
}
/* the ghost hand: shows the swipe from Rexi to the next stop while nobody is touching */
setInterval(()=>{const h=$('advHand');if(!h||activeTab!=='adv'||!ADV||ADV.done)return;
  if(ADVDRAG||performance.now()-advHintT<1500){h.style.opacity=0;return;}
  const ph=((performance.now()-advHintT-1500)%2400)/2400,t=Math.min(1,ph/0.7),p=advBez(ADVP[ADV.idx],ADVP[ADV.idx+1],t*t*(3-2*t));
  h.style.left=p[0]+'%';h.style.top=p[1]+'px';h.style.opacity=ph<0.85?1:0;},40);
function advGo(){
  if(ADV.done){say({es:'¡Lo has conseguido! ¡Hasta mañana!',en:'You did it! See you tomorrow!',de:'Geschafft! Bis morgen!',nb:'Du klarte det! Vi ses i morgen!'}[lang]);return;}
  ADV.started=true;advSave();
  const st=advCur();if(st.tab==='act'&&typeof actMode!=='undefined'&&actMode!=='quiz')actMode='quiz';
  showTab(st.tab);
}
function renderAdvBar(){
  const st=advCur(),bar=$('advBar');
  const on=!!(st&&ADV.started&&activeTab===st.tab);bar.classList.toggle('on',on);
  if(!on)return;const goal=ADV_GOAL[st.tab];
  bar.innerHTML=`🗺️ ${ADV.idx+1}/${ADV.plan.length} <span class="stars">${'⭐'.repeat(Math.min(st.got,goal))}${'☆'.repeat(Math.max(0,goal-st.got))}</span>`;
}
function advTick(tab){
  const st=advCur();if(!st||!ADV.started||st.tab!==tab)return;
  st.got++;advSave();renderAdvBar();
  if(st.got<ADV_GOAL[tab])return;
  ADV.idx++;if(ADV.idx>=ADV.plan.length)ADV.done=true;advSave();
  afterVoice(()=>advArrive(tab),2700);       // let the answer's own celebration finish first, spoken to the end
}
function advArrive(tab){
  if(activeTab!==tab){if(ADV.done){if(!ADV.bonus){ADV.bonus=true;advSave();addPowerQuiet(10);}logDay().adv++;logSave();}return;}   // he has moved on: no yanking him back
  if(tab==='jobs'&&jobBusy()){setTimeout(()=>advArrive(tab),400);return;}   // don't pull him off a job he is still playing
  rainEmoji(['⭐','🗺️','✨'],16);[784,988,1175,1568].forEach((f,i)=>beep(f,i*0.09,0.2,'triangle',0.16));
  if(ADV.done){showTab('adv');setTimeout(advFinish,600);}
  else{say({es:'¡Parada conseguida! ¡Sigamos!',en:'That stop is done! On we go!',de:'Station geschafft! Weiter geht\'s!',nb:'Stoppet er fullført! Vi går videre!'}[lang]);showTab('adv');}
}
function advFinish(){
  fanfare();rainEmoji(['🏆','⭐','🦖','🎉','✨'],34);
  if(!ADV.bonus){ADV.bonus=true;advSave();flyBolt(10,'+10⚡');addPowerQuiet(10);}
  say({es:'¡Aventura completada! ¡Eres un campeón!',en:'Adventure complete! You are a champion!',de:'Abenteuer geschafft! Du bist ein Champion!',nb:"Eventyret er ferdig! Du er en mester!"}[lang]);
  logDay().adv++;logSave();
}
$('advGo').onclick=()=>{ac();advGo();};
$('advAgain').onclick=()=>{ac();advEnsure(true);renderAdv();say({es:'¡Una nueva aventura!',en:'A new adventure!',de:'Ein neues Abenteuer!',nb:"Et nytt eventyr!"}[lang]);};
$('advBar').onclick=()=>{ac();showTab('adv');};

/* =============================================================
   DAILY LOG + TIME LIMIT. Minutes played and first-try right/wrong per
   day (for the parent report). With a limit set, Rexi warns at 5 minutes
   left, then falls asleep and the app rests until tomorrow; a parent can
   add time after the unlock pattern, or a sum if no pattern is set (js/lock.js).
============================================================= */
let LOG={};try{LOG=JSON.parse(localStorage.getItem('sl_log')||'{}');}catch(e){}
const logDay=()=>LOG[today()]||(LOG[today()]={sec:0,ok:0,miss:0,adv:0,extra:0});
const logSave=()=>{try{const keys=Object.keys(LOG).sort();while(keys.length>60)delete LOG[keys.shift()];
  localStorage.setItem('sl_log',JSON.stringify(LOG));}catch(e){}};
let timeLimit=0;try{timeLimit=+localStorage.getItem('sl_limit')||0;}catch(e){}
let warned5=false,warnDay=today();
/* the sleep screen ends when a new day starts (the app may stay open overnight) */
function wakeIfNewDay(){
  if(warnDay!==today()){warnDay=today();warned5=false;}
  if($('sleep').classList.contains('on')&&(!timeLimit||logDay().sec<(timeLimit+(logDay().extra||0))*60)){$('sleep').classList.remove('on');showTab('home');}
}
setInterval(()=>{
  wakeIfNewDay();
  if(gameLive()&&gameProgress()>=0.5)pgClear();          // past half of a prize game: no refund if the app is closed now
  if(document.hidden||gate.style.display!=='none'||$('sleep').classList.contains('on')||activeTab==='parent')return;   // a parent reading the settings is not play time
  const d=logDay();d.sec+=5;logSave();
  if(!timeLimit)return;
  const left=(timeLimit+(d.extra||0))*60-d.sec;
  if(left<=300&&left>295-5&&!warned5){warned5=true;mascot('wave',2500);
    say({es:'¡Quedan cinco minutos!',en:'Five minutes left!',de:'Noch fünf Minuten!',nb:'Fem minutter igjen!'}[lang]);}
  if(left<=0)goToSleep();
},5000);
function goToSleep(){
  if($('sleep').classList.contains('on'))return;
  closeRewardIfOpen();$('sleep').classList.add('on');
  $('sleepTitle').textContent={es:'¡Buenas noches!',en:'Good night!',de:'Gute Nacht!',nb:'God natt!'}[lang];
  $('sleepSub').textContent={es:'Rexi está cansado. ¡Hasta mañana!',en:'Rexi is tired. See you tomorrow!',de:'Rexi ist müde. Bis morgen!',nb:'Rexi er trøtt. Vi ses i morgen!'}[lang];
  $('sleepMore').textContent=lockT().btn;
  say({es:'¡Buenas noches! Rexi está cansado. ¡Hasta mañana!',en:'Good night! Rexi is tired. See you tomorrow!',de:'Gute Nacht! Rexi ist müde. Bis morgen!',nb:"God natt! Rexi er trøtt. Vi ses i morgen!"}[lang]);
  [523,440,392,330].forEach((f,i)=>beep(f,i*0.45,0.6,'sine',0.12));
  const cn=$('sleepCv');(function loop(){if(!$('sleep').classList.contains('on'))return;
    const r=cn.getBoundingClientRect(),dpr=DPRX(2.5),w=Math.round(r.width*dpr);
    if(w&&cn.width!==w){cn.width=w;cn.height=w;}const g=cn.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
    drawDino(g,r.width,r.width,{verb:'sleep'},performance.now()/1000);requestAnimationFrame(loop);})();
}
function closeRewardIfOpen(){if(rewardOpen)closeReward(false);}
$('sleepMore').onclick=()=>{ac();lockMoreTime();};

/* ---- Rexi, the mascot: cheers on right answers, puzzles on misses, waves when tapped ---- */
const mascotCv=$('mascot'),mascotG=mascotCv.getContext('2d');
let mascotState='idle',mascotUntil=0,mascotRaf=0;
const MASCOT_TABS=[];               // Rexi is switched off for now (too busy on screen); list tabs here to bring him back
function mascotKick(){
  const show=MASCOT_TABS.includes(activeTab)&&gate.style.display==='none'&&!rewardOpen;
  mascotCv.classList.toggle('on',show);
  if(show&&!mascotRaf)mascotRaf=requestAnimationFrame(mascotLoop);
}
function mascot(state,ms){mascotState=state;mascotUntil=performance.now()+(ms||1700);mascotKick();}
function mascotLoop(){
  mascotRaf=0;
  const show=MASCOT_TABS.includes(activeTab)&&gate.style.display==='none'&&!rewardOpen;
  mascotCv.classList.toggle('on',show);
  if(!show)return;
  const dpr=DPRX(2.5),W=78,w=Math.round(W*dpr);
  if(mascotCv.width!==w){mascotCv.width=w;mascotCv.height=w;}
  const g=mascotG,now=performance.now(),t=now/1000;
  if(now>mascotUntil)mascotState='idle';
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,w);g.setTransform(dpr*W/100,0,0,dpr*W/100,0,0);
  g.save();g.translate(-8,-14);g.scale(1.16,1.16);
  const st={verb:{cheer:'jump',wave:'wave',hmm:'stand',idle:'stand'}[mascotState],noScene:1,seed:0,
            mood:mascotState==='hmm'?'surprised':mascotState==='cheer'?'happy':''};
  drawDino(g,100,100,st,t,true);g.restore();
  if(mascotState==='hmm')txt(g,'?',84,20,22,'#FFD400',0.15);
  mascotRaf=requestAnimationFrame(mascotLoop);
}
mascotCv.addEventListener('pointerdown',e=>{e.preventDefault();ac();mascot('wave',2200);
  say(pick({es:['¡Hola! Soy Rexi.','¡Tú puedes!','¡Sigue así!','¡Qué bien lo haces!'],
            en:['Hi! I am Rexi!','You can do it!','Keep going!','You are doing great!'],
            de:['Hallo! Ich bin Rexi!','Du schaffst das!','Weiter so!','Das machst du toll!'],nb:['Hei! Jeg er Rexi!','Du klarer det!','Fortsett sånn!','Så flink du er!']}[lang]));});

/* ---- installable app: offline cache + auto-update (only when served over http/https) ---- */
/* Always the newest version when the app opens. The loading screen (index.html) stays up while the app asks for
   a new version; if there is one, it shows its download and the app switches to it before the child starts.
   Offline, or when the download takes too long, the app opens as it is, and switches at the next safe moment:
   the start screen or the home screen, never in the middle of a game. Coming back to an app left open in the
   background asks again. The parent section still offers a button too. */
let newVersion=false,versionReg=null,versionOld=null,bootUpdating=false,versionHidden=0;
const canSW='serviceWorker' in navigator&&location.protocol.startsWith('http');
const justUpdated=()=>{let t=0;try{t=+sessionStorage.getItem('sl_updated')||0;}catch(e){}return Date.now()-t<60000;};
function bootDone(){bootUpdating=false;if(window.BOOT)BOOT.hide();}
async function bootCheck(){
  if(!canSW){bootDone();return;}
  const first=!navigator.serviceWorker.controller;
  if(first){bootDone();   // first visit: the app is loaded; the offline copy is made in the background, after the page
    window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').then(watchVersion).catch(()=>{}));return;}
  let reg;try{reg=await navigator.serviceWorker.register('sw.js');}catch(e){bootDone();return;}
  if(justUpdated()||!navigator.onLine){watchVersion(reg);bootDone();return;}
  if(window.BOOT)BOOT.set(null,'check');
  const pending=()=>reg.installing||reg.waiting;
  const found=pending()||await Promise.race([reg.update().then(pending,()=>null),new Promise(r=>setTimeout(()=>r(null),3500))]);
  if(found&&!appStarted){bootUpdating=true;if(window.BOOT)BOOT.set(0,'update');
    setTimeout(()=>{if(bootUpdating)bootDone();},30000);}   // too slow: open as it is, switch later
  else bootDone();
  watchVersion(reg);
}
if(canSW){
  navigator.serviceWorker.addEventListener('message',e=>{const d=e.data;
    if(bootUpdating&&d&&d.type==='install-progress'&&d.total)BOOT.set(d.done/d.total*0.95,'update');});
  navigator.serviceWorker.startMessages&&navigator.serviceWorker.startMessages();
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){versionHidden=Date.now();return;}
    if(versionHidden&&Date.now()-versionHidden>60000)lookForNewVersion();   // back after a while: anything new?
  });
}
function watchVersion(reg){
  versionReg=reg;versionOld=navigator.serviceWorker.controller;if(!versionOld)return;    // the very first visit
  const watch=w=>{if(!w)return;const look=()=>{if(w.state==='installed'||w.state==='activated')versionReady();};w.addEventListener('statechange',look);look();};
  reg.addEventListener('updatefound',()=>watch(reg.installing));watch(reg.installing);watch(reg.waiting);
  navigator.serviceWorker.addEventListener('controllerchange',versionReady);
}
function versionReady(){
  if(newVersion)return;newVersion=true;
  if(bootUpdating||(!appStarted&&gate.style.display!=='none'&&!justUpdated())){
    if(window.BOOT&&bootUpdating)BOOT.set(1,'update');useNewVersion(()=>bootUpdating||!appStarted);}
  else if(activeTab==='parent')renderNew();
  else versionAtSafeMoment();
}
/* On the home screen (now, or the next time he gets there) the app switches and comes back to the home screen */
function versionAtSafeMoment(){
  if(!newVersion||justUpdated())return;
  if(activeTab!=='home'||typeof tourIdx!=='undefined'&&tourIdx>=0||document.querySelector('#lock.on'))return;
  try{sessionStorage.setItem('sl_resume','1');}catch(e){}
  if(window.BOOT)BOOT.set(1,'update');useNewVersion();
}
/* ask the new version to take over (more than once, see sw.js), then load it */
function useNewVersion(still=()=>true){
  let left=20;
  const go=()=>{
    if(!still())return;                               // he has tapped the start screen in the meantime
    if(navigator.serviceWorker.controller===versionOld&&left-->0){if(versionReg.waiting)versionReg.waiting.postMessage('take-over');setTimeout(go,250);return;}
    try{sessionStorage.setItem('sl_updated',String(Date.now()));}catch(e){}location.reload();
  };
  go();
}
function lookForNewVersion(){if(versionReg&&versionOld)versionReg.update().catch(()=>{});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bootCheck);else bootCheck();   // once every script is in

/* ---- boot ---- */
applyLangs();          // at the end, once every section's code is loaded
gateText();renderPower(false);setMode('abc');fit();fitSky();traceKick();skyKick();
/* After a quiet reload for new synced progress (js/sync.js), the start screen is not shown again:
   he goes straight back home, and sound and voice wake up with his first touch. */
(()=>{let due=false;try{due=!!sessionStorage.getItem('sl_resume');sessionStorage.removeItem('sl_resume');}catch(e){}
  if(!due)return;
  gate.removeEventListener('click',unlock);gate.style.display='none';advEnsure();showTab('home');fit();fitSky();
  document.addEventListener('pointerdown',()=>{ac();loadVoices();appStarted=true;},{once:true,capture:true});})();
