/* =============================================================
   PARENT TOOLS that need a grown-up: the unlock pattern, emptying the
   sticker book and the museum, and downloading every recording at once.

   Unlock pattern: one line across nine dots, as on many phones. It is asked for
   when the daily time is up and, once set, after holding the gear.
   Without a pattern the end of the day asks for a sum instead. It stays on this device:
   not in family sync, not in the backup file.
============================================================= */
const lockGet=()=>{try{const p=localStorage.getItem('sl_lock')||'';return /^[0-8]{5,9}$/.test(p)?p:'';}catch(e){return '';}};
const LOCK_MIN=5,LOCK_TRIES=4,LOCK_WAIT=30;
let lockWrong=0,lockUntil=0;
const LOCK_T={
  es:{btn:'🔒 Padres: más tiempo',t:'🔒 Patrón de desbloqueo',ask:'Dibuja tu patrón',first:'Dibuja un patrón nuevo',firstSub:'Une al menos 5 puntos sin levantar el dedo.',again:'Dibújalo otra vez',short:'Demasiado corto: al menos 5 puntos.',diff:'No coincide. Empieza de nuevo.',wrong:'Patrón incorrecto',wait:s=>`Demasiados intentos. Espera ${s} s.`,forgot:'¿Olvidaste el patrón?',no:'Cancelar',saved:'✅ Patrón guardado.',
    set:'Crear patrón',change:'Cambiar patrón',off:'Quitar',on:'Activo en este aparato. Se pide para tener más tiempo y para abrir esta sección.',none:'Sin patrón, basta mantener pulsado el ⚙ 4 segundos para entrar aquí y cambiar el límite. Al acabar el tiempo se pide una multiplicación.',tip:'Que no te vea dibujarlo: los niños copian un patrón enseguida.',more:'¿Cuánto tiempo más?',min:n=>`+${n} minutos`,gear:'⚙ Sección para padres'},
  en:{btn:'🔒 Parents: more time',t:'🔒 Unlock pattern',ask:'Draw your pattern',first:'Draw a new pattern',firstSub:'Join at least 5 dots without lifting your finger.',again:'Draw it once more',short:'Too short: at least 5 dots.',diff:'That was different. Start again.',wrong:'Wrong pattern',wait:s=>`Too many tries. Wait ${s} s.`,forgot:'Forgot the pattern?',no:'Cancel',saved:'✅ Pattern saved.',
    set:'Set a pattern',change:'Change pattern',off:'Remove',on:'Active on this device. It is needed for more time and to open this section.',none:'Without a pattern, holding the ⚙ for 4 seconds is enough to get in here and change the limit. When time is up, a multiplication is asked.',tip:'Do not let your child watch you draw it: children copy a pattern quickly.',more:'How much more time?',min:n=>`+${n} minutes`,gear:'⚙ Parent section'},
  de:{btn:'🔒 Eltern: mehr Zeit',t:'🔒 Entsperrmuster',ask:'Zeichne dein Muster',first:'Neues Muster zeichnen',firstSub:'Mindestens 5 Punkte verbinden, ohne den Finger abzusetzen.',again:'Noch einmal zeichnen',short:'Zu kurz: mindestens 5 Punkte.',diff:'Das war anders. Bitte von vorn.',wrong:'Falsches Muster',wait:s=>`Zu viele Versuche. Noch ${s} s warten.`,forgot:'Muster vergessen?',no:'Abbrechen',saved:'✅ Muster gespeichert.',
    set:'Muster festlegen',change:'Muster ändern',off:'Entfernen',on:'Auf diesem Gerät aktiv. Es wird für mehr Zeit und zum Öffnen dieses Bereichs gebraucht.',none:'Ohne Muster reicht es, das ⚙ 4 Sekunden zu halten, um hierher zu kommen und das Limit zu ändern. Wenn die Zeit um ist, wird eine Malaufgabe gestellt.',tip:'Nicht beim Zeichnen zuschauen lassen: Kinder merken sich ein Muster schnell.',more:'Wie viel mehr Zeit?',min:n=>`+${n} Minuten`,gear:'⚙ Elternbereich'},
  nb:{btn:'🔒 Foreldre: mer tid',t:'🔒 Opplåsingsmønster',ask:'Tegn mønsteret ditt',first:'Tegn et nytt mønster',firstSub:'Bind sammen minst 5 prikker uten å løfte fingeren.',again:'Tegn det en gang til',short:'For kort: minst 5 prikker.',diff:'Det var ikke likt. Begynn på nytt.',wrong:'Feil mønster',wait:s=>`For mange forsøk. Vent ${s} s.`,forgot:'Glemt mønsteret?',no:'Avbryt',saved:'✅ Mønsteret er lagret.',
    set:'Lag et mønster',change:'Endre mønster',off:'Fjern',on:'Aktivt på denne enheten. Det trengs for mer tid og for å åpne denne delen.',none:'Uten mønster er det nok å holde ⚙ i 4 sekunder for å komme inn hit og endre grensen. Når tiden er ute, stilles et gangestykke.',tip:'Ikke la barnet se på når du tegner: barn lærer seg et mønster fort.',more:'Hvor mye mer tid?',min:n=>`+${n} minutter`,gear:'⚙ Foreldredelen'}
};
const lockT=()=>LOCK_T[lang]||LOCK_T.en;
let lockTick=0;
function lockClose(){clearInterval(lockTick);const b=$('lock');b.classList.remove('on');b.innerHTML='';}

/* One drawing pad. done(pattern) is called when the finger lifts. While unlocking, only the newest piece of the
   line shows, so the whole pattern is never left on the screen for a child to look at. */
function lockPad(title,sub,setup,done){
  const T=lockT(),box=$('lock');clearInterval(lockTick);
  box.innerHTML=`<div class="lkBox"><div class="lkTitle display">${title}</div><div class="lkSub">${sub}</div>
    <svg class="lkPad" viewBox="0 0 300 300" aria-label="${title}"><polyline class="lkLine"/>${[...Array(9)].map((_,i)=>`<circle class="lkDot" cx="${50+i%3*100}" cy="${50+(i/3|0)*100}" r="15"/>`).join('')}</svg>
    ${setup?'':`<button type="button" class="lkForgot">${T.forgot}</button>`}<button type="button" class="btn lkNo">${T.no}</button></div>`;
  box.classList.add('on');
  const svg=box.querySelector('svg'),line=box.querySelector('.lkLine'),dots=[...box.querySelectorAll('.lkDot')];
  const at=i=>[50+i%3*100,50+(i/3|0)*100];
  let path=[],ptr=null,last=null;
  const pos=e=>{const r=svg.getBoundingClientRect();return [(e.clientX-r.left)/r.width*300,(e.clientY-r.top)/r.height*300];};
  const add=i=>{
    if(path.includes(i))return;
    if(path.length){   // a straight jump over a dot takes that dot along
      const a=path[path.length-1],mx=(a%3+i%3)/2,my=((a/3|0)+(i/3|0))/2,m=my*3+mx;
      if(Number.isInteger(mx)&&Number.isInteger(my)&&!path.includes(m))path.push(m);
    }
    path.push(i);if(navigator.vibrate)try{navigator.vibrate(12);}catch(e){}
  };
  const near=(x,y)=>{for(let i=0;i<9;i++){const [cx,cy]=at(i);if(Math.hypot(x-cx,y-cy)<36)return i;}return -1;};
  const draw=p=>{
    const shown=setup?path:path.slice(-1);
    line.setAttribute('points',shown.map(at).concat(p&&path.length?[p]:[]).map(q=>q.join(',')).join(' '));
    dots.forEach((d,i)=>d.classList.toggle('hit',shown.includes(i)));
  };
  const reach=p=>{   // a fast finger skips pixels: look along the way, not only at the end
    const from=last||p,n=Math.max(1,Math.ceil(Math.hypot(p[0]-from[0],p[1]-from[1])/12));
    for(let k=1;k<=n;k++){const i=near(from[0]+(p[0]-from[0])*k/n,from[1]+(p[1]-from[1])*k/n);if(i>=0)add(i);}
    last=p;draw(p);
  };
  svg.onpointerdown=e=>{e.preventDefault();if(ptr!==null||performance.now()<lockUntil&&!setup)return;ac();
    ptr=e.pointerId;try{svg.setPointerCapture(ptr);}catch(err){}path=[];last=null;box.querySelector('.lkSub').classList.remove('bad');reach(pos(e));};
  svg.onpointermove=e=>{if(e.pointerId===ptr)reach(pos(e));};
  const end=e=>{if(e.pointerId!==ptr)return;ptr=null;const p=path.join('');path=[];last=null;draw();if(e.type==='pointerup'&&p.length>1)done(p);};
  svg.onpointerup=end;svg.onpointercancel=end;
  box.querySelector('.lkNo').onclick=()=>{ac();lockClose();};
}
function lockNote(text,bad){const s=$('lock').querySelector('.lkSub');if(!s)return;s.textContent=text;s.classList.remove('bad');if(bad){void s.offsetWidth;s.classList.add('bad');}}
function lockWaiting(){   // after four wrong tries: thirty seconds of nothing
  clearInterval(lockTick);const pad=$('lock').querySelector('.lkPad');
  const step=()=>{const left=Math.ceil((lockUntil-performance.now())/1000);
    if(left>0){pad.classList.add('off');lockNote(lockT().wait(left));}
    else{pad.classList.remove('off');lockNote('');clearInterval(lockTick);}};
  step();lockTick=setInterval(step,500);
}
/* Ask a grown-up, then go on with ok() */
function lockAsk(ok){
  const pattern=lockGet();
  if(!pattern){grownAsk(ok);return;}
  lockPad(lockT().ask,'',false,p=>{
    if(p===pattern){lockWrong=0;lockClose();ok();return;}
    beep(180,0,0.2,'sine',0.12);
    if(++lockWrong>=LOCK_TRIES){lockWrong=0;lockUntil=performance.now()+LOCK_WAIT*1000;lockWaiting();}
    else lockNote(lockT().wrong,true);
  });
  $('lock').querySelector('.lkForgot').onclick=()=>{ac();lockClose();grownAsk(ok,true);};   // a long sum, not a way round for a child
  if(performance.now()<lockUntil)lockWaiting();
}
function lockParent(){if(lockGet())lockAsk(()=>showTab('parent'));else showTab('parent');}
function lockSetup(){
  const T=lockT();let first='';
  const start=note=>{first='';lockPad(T.first,note||T.firstSub,true,p=>{
    if(p.length<LOCK_MIN){lockNote(T.short,true);return;}
    first=p;lockPad(T.again,'',true,q=>{
      if(q!==first){start(T.diff);return;}
      try{localStorage.setItem('sl_lock',q);}catch(e){}
      lockClose();renderLock();$('lockInfo').textContent=T.saved+' '+T.tip;});});};
  start();
}
/* The time is up: a grown-up decides how much more there is today */
function lockMoreTime(){
  lockAsk(()=>{
    const T=lockT(),box=$('lock');
    box.innerHTML=`<div class="lkBox"><div class="lkTitle display">${T.more}</div>${[15,30].map(n=>`<button type="button" class="btn lkMin" data-n="${n}">${T.min(n)}</button>`).join('')}
      <button type="button" class="btn lkGear">${T.gear}</button><button type="button" class="btn lkNo">${T.no}</button></div>`;
    box.classList.add('on');
    box.querySelectorAll('.lkMin').forEach(b=>b.onclick=()=>{ac();const d=logDay();
      // counted from now: time played past the limit is not taken off the extra minutes
      d.extra=Math.max(d.extra||0,Math.ceil(d.sec/60)-timeLimit)+ +b.dataset.n;logSave();warned5=false;lockClose();$('sleep').classList.remove('on');});
    box.querySelector('.lkGear').onclick=()=>{ac();lockClose();$('sleep').classList.remove('on');showTab('parent');};
    box.querySelector('.lkNo').onclick=()=>{ac();lockClose();};
  });
}
function renderLock(){
  const T=lockT(),on=!!lockGet();
  $('pLockTitle').textContent=T.t;$('lockInfo').textContent=on?T.on:T.none;
  $('lockPanel').classList.toggle('warn',!on&&timeLimit>0);
  $('lockSet').textContent=on?T.change:T.set;$('lockOff').textContent=T.off;$('lockOff').style.display=on?'':'none';
  $('lockSet').onclick=()=>{ac();lockSetup();};
  $('lockOff').onclick=()=>{ac();try{localStorage.removeItem('sl_lock');}catch(e){}renderLock();};
}

/* ---- empty the sticker book or the dinosaur museum ---- */
const RESET_T={
  es:['📒 Álbum y museo',(a,b)=>`🐾 Pegatinas: ${a} de ${b}`,(a,b)=>`🦕 Dinosaurios: ${a} de ${b}`,'Vaciar','¿Vaciar el álbum de pegatinas? Todas las pegatinas y los trofeos desaparecen y se empieza en la ronda 1. No se puede deshacer.','¿Vaciar el museo de dinosaurios? Se empieza en la ronda 1. No se puede deshacer.','✅ Vaciado.'],
  en:['📒 Sticker book and museum',(a,b)=>`🐾 Stickers: ${a} of ${b}`,(a,b)=>`🦕 Dinosaurs: ${a} of ${b}`,'Empty','Empty the sticker book? All stickers and trophies disappear and it starts again at round 1. This cannot be undone.','Empty the dinosaur museum? It starts again at round 1. This cannot be undone.','✅ Emptied.'],
  de:['📒 Stickerbuch und Museum',(a,b)=>`🐾 Sticker: ${a} von ${b}`,(a,b)=>`🦕 Dinos: ${a} von ${b}`,'Leeren','Stickerbuch leeren? Alle Sticker und Pokale verschwinden, und es beginnt wieder bei Runde 1. Das lässt sich nicht rückgängig machen.','Dino-Museum leeren? Es beginnt wieder bei Runde 1. Das lässt sich nicht rückgängig machen.','✅ Geleert.'],
  nb:['📒 Klistremerker og museum',(a,b)=>`🐾 Klistremerker: ${a} av ${b}`,(a,b)=>`🦕 Dinosaurer: ${a} av ${b}`,'Tøm','Tømme klistremerkealbumet? Alle klistremerker og pokaler forsvinner, og det begynner på runde 1 igjen. Dette kan ikke angres.','Tømme dinosaurmuseet? Det begynner på runde 1 igjen. Dette kan ikke angres.','✅ Tømt.']
};
function renderResets(){
  const T=RESET_T[lang]||RESET_T.en;$('pStkTitle').textContent=T[0];$('stkMsg').textContent='';
  const rows=()=>{$('stkRowA').textContent=T[1](CITY.FOUND.size,CITY.total());$('stkRowB').textContent=T[2](dinoHave(),DINOS.length);};
  rows();
  const wire=(id,ask,go)=>{$(id).textContent='↺ '+T[3];$(id).onclick=()=>{ac();if(!confirm(ask))return;go();rows();$('stkMsg').textContent=T[6];};};
  wire('stkResetBtn',T[4],()=>{CITY.resetBook();stkReset();});
  wire('dinoResetBtn',T[5],resetMuseum);
}

/* ---- every recording on the device: after this nothing is fetched while playing ----
   The app itself and all pictures are stored at installation (sw.js); only the voices come one by one. */
const OFF_T={
  es:{t:'📥 Descargar todo',need:(mb,l)=>`La app y las imágenes ya están en el aparato. Las voces (${l}) se descargan al jugar. Aquí se guardan todas de una vez: faltan unos ${mb} MB. Mejor con wifi.`,all:l=>`✅ Todas las voces (${l}) están en este aparato. Funciona sin internet.`,go:'Descargar',stop:'Pausar',run:(a,b)=>`${a} de ${b} grabaciones…`,bad:'No se pudo descargar todo (sin internet o sin espacio). Se puede continuar más tarde.',none:'La voz de este idioma viene del propio aparato: no hay nada que descargar.'},
  en:{t:'📥 Download everything',need:(mb,l)=>`The app and its pictures are already on this device. The voices (${l}) are fetched while playing. This stores all of them at once: about ${mb} MB to go. Best on Wi-Fi.`,all:l=>`✅ All voices (${l}) are on this device. It works without internet.`,go:'Download',stop:'Pause',run:(a,b)=>`${a} of ${b} recordings…`,bad:'Not everything could be downloaded (no internet or no space). You can continue later.',none:'This language uses the voice of the device: there is nothing to download.'},
  de:{t:'📥 Alles herunterladen',need:(mb,l)=>`Die App und ihre Bilder sind schon auf dem Gerät. Die Stimmen (${l}) werden beim Spielen geladen. Hier werden alle auf einmal gespeichert: noch etwa ${mb} MB. Am besten im WLAN.`,all:l=>`✅ Alle Stimmen (${l}) sind auf diesem Gerät. Es geht jetzt ohne Internet.`,go:'Herunterladen',stop:'Pause',run:(a,b)=>`${a} von ${b} Aufnahmen…`,bad:'Nicht alles konnte geladen werden (kein Internet oder kein Platz). Es geht später an derselben Stelle weiter.',none:'Diese Sprache nutzt die Stimme des Geräts: Es gibt nichts herunterzuladen.'},
  nb:{t:'📥 Last ned alt',need:(mb,l)=>`Appen og bildene er allerede på enheten. Stemmene (${l}) hentes mens man spiller. Her lagres alle på én gang: omtrent ${mb} MB gjenstår. Helst på wifi.`,all:l=>`✅ Alle stemmene (${l}) er på denne enheten. Det virker uten internett.`,go:'Last ned',stop:'Pause',run:(a,b)=>`${a} av ${b} opptak…`,bad:'Alt kunne ikke lastes ned (ikke internett eller ikke plass). Det kan fortsette senere.',none:'Dette språket bruker stemmen på enheten: det er ingenting å laste ned.'}
};
const OFF_CACHE={voice:'explorer-voice-pack-1',town:'explorer-town-audio-1'};   // the same names as in sw.js
const OFF_KB=11;     // average size of one recording
let offRun=null;
function offFiles(langs=[...new Set([...LANGS_ON,...BRIDGE])]){
  const out=new Map();
  langs.forEach(l=>{Object.values(voicePack[l]||{}).forEach(f=>out.set(new URL('voice-pack/'+f,location.href).href,'voice'));
    if(l==='de'&&voicePack.de&&typeof CITY_DE_CLIPS!=='undefined')Object.values(CITY_DE_CLIPS).forEach(f=>out.set(new URL('town-audio/'+f+'.mp3',location.href).href,'town'));});
  return out;
}
async function offMissing(){
  const have=new Set();
  for(const c of Object.values(OFF_CACHE))(await (await caches.open(c)).keys()).forEach(r=>have.add(r.url));
  return [...offFiles()].filter(([u])=>!have.has(u));
}
async function renderOffline(){
  const T=OFF_T[lang]||OFF_T.en,box=$('offInfo'),go=$('offGo');
  $('pOffTitle').textContent=T.t;$('offPanel').style.display=/^https?:$/.test(location.protocol)&&'caches' in window?'':'none';
  if(offRun||!('caches' in window))return;
  const total=offFiles().size;$('offBar').style.display='none';
  if(!total){box.textContent=T.none;go.style.display='none';return;}
  const names=[...new Set([...LANGS_ON,...BRIDGE])].filter(l=>voicePack[l]).map(l=>l==='nb'?'NO':l.toUpperCase()).join(', ');
  let miss;try{miss=await offMissing();}catch(e){$('offPanel').style.display='none';return;}
  if(offRun)return;
  box.textContent=miss.length?T.need(Math.max(1,Math.round(miss.length*OFF_KB/1024)),names):T.all(names);
  go.style.display=miss.length?'':'none';go.textContent='⬇ '+T.go;go.onclick=()=>{ac();offStart();};
}
async function offStart(){
  if(offRun)return;const run=offRun={stop:false},bar=$('offBar'),go=$('offGo');
  const T=()=>OFF_T[lang]||OFF_T.en;
  go.textContent='⏸ '+T().stop;go.onclick=()=>{ac();run.stop=true;};bar.style.display='block';
  let failed=false;
  try{
    if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});   // ask the browser not to clear it when space runs low
    const total=offFiles().size,miss=await offMissing();let done=total-miss.length,next=0,errors=0;
    const show=()=>{bar.firstElementChild.style.width=done/total*100+'%';$('offInfo').textContent=T().run(done,total);};show();
    const worker=async()=>{while(next<miss.length&&!run.stop&&errors<8){const [url,kind]=miss[next++];
      try{const r=await fetch(url);if(!r.ok)throw 0;
        const c=await caches.open(OFF_CACHE[kind]),copy=r.clone();await r.arrayBuffer();
        if(!await c.match(url))await c.put(url,copy);   // the service worker normally has stored it already
        done++;if(done%10===0)show();}
      catch(e){errors++;}}};
    await Promise.all(Array.from({length:8},worker));
    if(!run.stop&&!errors){   // recordings of older versions are of no use any more
      const wanted=offFiles(ALL_LANGS);
      for(const c of Object.values(OFF_CACHE)){const cache=await caches.open(c);for(const r of await cache.keys())if(!wanted.has(r.url))await cache.delete(r);}
    }
    failed=errors>0;
  }catch(e){failed=true;}
  offRun=null;await renderOffline();
  if(failed)$('offInfo').textContent=OFF_T[lang].bad;
}
