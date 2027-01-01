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
    set:'Crear patrón',change:'Cambiar patrón',off:'Quitar',on:'Activo en este aparato. Basta tocar el ⚙ para que se pida el patrón; también se pide para tener más tiempo.',none:'Sin patrón, basta mantener pulsado el ⚙ 4 segundos para entrar aquí y cambiar el límite. Al acabar el tiempo se pide una multiplicación.',tip:'Que no te vea dibujarlo: los niños copian un patrón enseguida.',more:'¿Cuánto tiempo más?',min:n=>`+${n} minutos`,gear:'⚙ Sección para padres'},
  en:{btn:'🔒 Parents: more time',t:'🔒 Unlock pattern',ask:'Draw your pattern',first:'Draw a new pattern',firstSub:'Join at least 5 dots without lifting your finger.',again:'Draw it once more',short:'Too short: at least 5 dots.',diff:'That was different. Start again.',wrong:'Wrong pattern',wait:s=>`Too many tries. Wait ${s} s.`,forgot:'Forgot the pattern?',no:'Cancel',saved:'✅ Pattern saved.',
    set:'Set a pattern',change:'Change pattern',off:'Remove',on:'Active on this device. A tap on the ⚙ asks for the pattern; it is also needed for more time.',none:'Without a pattern, holding the ⚙ for 4 seconds is enough to get in here and change the limit. When time is up, a times-table question appears.',tip:'Do not let your child watch you draw it: children copy a pattern quickly.',more:'How much more time?',min:n=>`+${n} minutes`,gear:'⚙ Parent section'},
  de:{btn:'🔒 Eltern: mehr Zeit',t:'🔒 Entsperrmuster',ask:'Zeichne dein Muster',first:'Neues Muster zeichnen',firstSub:'Mindestens 5 Punkte verbinden, ohne den Finger abzusetzen.',again:'Noch einmal zeichnen',short:'Zu kurz: mindestens 5 Punkte.',diff:'Das war anders. Bitte von vorn.',wrong:'Falsches Muster',wait:s=>`Zu viele Versuche. Noch ${s} s warten.`,forgot:'Muster vergessen?',no:'Abbrechen',saved:'✅ Muster gespeichert.',
    set:'Muster festlegen',change:'Muster ändern',off:'Entfernen',on:'Auf diesem Gerät aktiv. Ein Tippen auf ⚙ fragt nach dem Muster; es wird auch für mehr Zeit gebraucht.',none:'Ohne Muster reicht es, das ⚙ 4 Sekunden zu halten, um hierher zu kommen und das Limit zu ändern. Wenn die Zeit um ist, wird eine Malaufgabe gestellt.',tip:'Nicht beim Zeichnen zuschauen lassen: Kinder merken sich ein Muster schnell.',more:'Wie viel mehr Zeit?',min:n=>`+${n} Minuten`,gear:'⚙ Elternbereich'},
  nb:{btn:'🔒 Foreldre: mer tid',t:'🔒 Opplåsingsmønster',ask:'Tegn mønsteret ditt',first:'Tegn et nytt mønster',firstSub:'Bind sammen minst 5 prikker uten å løfte fingeren.',again:'Tegn det en gang til',short:'For kort: minst 5 prikker.',diff:'Det var ikke likt. Begynn på nytt.',wrong:'Feil mønster',wait:s=>`For mange forsøk. Vent ${s} s.`,forgot:'Glemt mønsteret?',no:'Avbryt',saved:'✅ Mønsteret er lagret.',
    set:'Lag et mønster',change:'Endre mønster',off:'Fjern',on:'Aktivt på denne enheten. Et trykk på ⚙ ber om mønsteret; det trengs også for mer tid.',none:'Uten mønster er det nok å holde ⚙ i 4 sekunder for å komme inn hit og endre grensen. Når tiden er ute, stilles et gangestykke.',tip:'Ikke la barnet se på når du tegner: barn lærer seg et mønster fort.',more:'Hvor mye mer tid?',min:n=>`+${n} minutter`,gear:'⚙ Foreldredelen'}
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
  const rows=()=>{$('stkRowA').textContent=T[1](CITY.foundN(),CITY.total());$('stkRowB').textContent=T[2](dinoHave(),DINOS.length);};
  rows();
  const wire=(id,ask,go)=>{$(id).textContent='↺ '+T[3];$(id).onclick=()=>{ac();askYes(ask,()=>{go();rows();$('stkMsg').textContent=T[6];});};};
  wire('stkResetBtn',T[4],()=>{CITY.resetBook();stkReset();});
  wire('dinoResetBtn',T[5],resetMuseum);
}

/* ---- every recording on the device: after this nothing is fetched while playing ----
   The app itself and all pictures are stored at installation (sw.js); only the voices come one by one. */
/* By default every voice is kept on the device and new ones are fetched by themselves at start; a parent can switch
   that off (nx_stream, per device) so voices only come while playing and the stored ones are deleted. */
const OFF_M={
  es:{auto:'Todo se guarda solo en este aparato, también las voces nuevas.',stream:'Ahora las voces se cargan solo al jugar (hace falta internet).',
      toStream:'🌐 Cargar solo al jugar (ahorra espacio)',toAuto:'📥 Guardar todo otra vez',ask:mb=>`¿Borrar las voces guardadas (unos ${mb} MB) y cargarlas solo al jugar? Entonces hace falta internet.`},
  en:{auto:'Everything is stored on this device by itself, new voices too.',stream:'Voices now only load while playing (needs internet).',
      toStream:'🌐 Only load while playing (saves space)',toAuto:'📥 Store everything again',ask:mb=>`Delete the stored voices (about ${mb} MB) and only load them while playing? Then it needs internet.`},
  de:{auto:'Alles wird von selbst auf diesem Gerät gespeichert, auch neue Stimmen.',stream:'Die Stimmen werden jetzt nur beim Spielen geladen (braucht Internet).',
      toStream:'🌐 Nur beim Spielen laden (spart Platz)',toAuto:'📥 Wieder alles speichern',ask:mb=>`Die gespeicherten Stimmen (etwa ${mb} MB) löschen und nur noch beim Spielen laden? Dann braucht es Internet.`},
  nb:{auto:'Alt lagres av seg selv på denne enheten, også nye stemmer.',stream:'Stemmene lastes nå bare mens man spiller (trenger internett).',
      toStream:'🌐 Last bare mens man spiller (sparer plass)',toAuto:'📥 Lagre alt igjen',ask:mb=>`Slette de lagrede stemmene (omtrent ${mb} MB) og bare laste dem mens man spiller? Da trengs internett.`}
};
const offStreamOn=()=>{try{return localStorage.getItem('nx_stream')==='1';}catch(e){return false;}};
const OFF_T={
  es:{t:'📥 Descargar todo',need:(mb,l)=>`La app y las imágenes ya están en el aparato. Las voces (${l}) se descargan al jugar. Aquí se guardan todas de una vez: faltan unos ${mb} MB. Mejor con wifi.`,all:l=>`✅ Todas las voces (${l}) están en este aparato. Funciona sin internet.`,go:'Descargar',stop:'Pausar',run:(a,b)=>`${a} de ${b} MB.`,close:'Puedes cerrar la app o bloquear el móvil: la descarga sigue.',open:'Deja la app abierta; si la cierras, sigue después donde estaba.',bad:'No se pudo descargar todo (sin internet o sin espacio). Se puede continuar más tarde.',none:'La voz de este idioma viene del propio aparato: no hay nada que descargar.'},
  en:{t:'📥 Download everything',need:(mb,l)=>`The app and its pictures are already on this device. The voices (${l}) are fetched while playing. This stores all of them at once: about ${mb} MB to go. Best on Wi-Fi.`,all:l=>`✅ All voices (${l}) are on this device. It works without internet.`,go:'Download',stop:'Pause',run:(a,b)=>`${a} of ${b} MB.`,close:'You can close the app or lock the phone: the download goes on.',open:'Keep the app open; if you close it, it continues later where it stopped.',bad:'Not everything could be downloaded (no internet or no space). You can continue later.',none:'This language uses the voice of the device: there is nothing to download.'},
  de:{t:'📥 Alles herunterladen',need:(mb,l)=>`Die App und ihre Bilder sind schon auf dem Gerät. Die Stimmen (${l}) werden beim Spielen geladen. Hier werden alle auf einmal gespeichert: noch etwa ${mb} MB. Am besten im WLAN.`,all:l=>`✅ Alle Stimmen (${l}) sind auf diesem Gerät. Es geht jetzt ohne Internet.`,go:'Herunterladen',stop:'Pause',run:(a,b)=>`${a} von ${b} MB.`,close:'Du kannst die App schließen oder das Handy sperren: Es lädt weiter.',open:'Bitte die App offen lassen. Nach dem Schließen geht es später an derselben Stelle weiter.',bad:'Nicht alles konnte geladen werden (kein Internet oder kein Platz). Es geht später an derselben Stelle weiter.',none:'Diese Sprache nutzt die Stimme des Geräts: Es gibt nichts herunterzuladen.'},
  nb:{t:'📥 Last ned alt',need:(mb,l)=>`Appen og bildene er allerede på enheten. Stemmene (${l}) hentes mens man spiller. Her lagres alle på én gang: omtrent ${mb} MB gjenstår. Helst på wifi.`,all:l=>`✅ Alle stemmene (${l}) er på denne enheten. Det virker uten internett.`,go:'Last ned',stop:'Pause',run:(a,b)=>`${a} av ${b} MB.`,close:'Du kan lukke appen eller låse telefonen: Nedlastingen fortsetter.',open:'La appen være åpen. Lukker du den, fortsetter det senere der det stoppet.',bad:'Alt kunne ikke lastes ned (ikke internett eller ikke plass). Det kan fortsette senere.',none:'Dette språket bruker stemmen på enheten: det er ingenting å laste ned.'}
};
/* The clips come as about a hundred big files (tools/build-voice-bundles.py) plus the newest lines one by one; sw.js finds
   a clip in either. Android Chrome downloads in the background, also with the app closed or the phone locked. Elsewhere
   (iPhone) the app has to stay open: the screen is kept on, and what has arrived is never fetched again. */
const OFF_CACHE='explorer-voice-bundles-1',OFF_LOOSE='explorer-voice-pack-1',OFF_TOWN='explorer-town-audio-1';   // the same names as in sw.js
let offRun=null,OFF_STALL=45;   // seconds without progress before the phone's own downloader is given up on
const offUrl=f=>new URL(f,location.href).href;
const offLangs=()=>[...new Set([...LANGS_ON,...BRIDGE])].filter(l=>voicePack[l]);
/* What is still needed: [url, bytes, cache] */
async function offMissing(){
  const list=await (await fetch('voice-pack/bundles.json')).json();
  const keys=async c=>new Set((await (await caches.open(c)).keys()).map(r=>r.url));
  const [big,single,town]=[await keys(OFF_CACHE),await keys(OFF_LOOSE),await keys(OFF_TOWN)],need=[];
  offRun||(offMissing.list=list);
  const partOf=(name,l)=>parseInt(name.split('-').pop().slice(0,2),16)*list.parts[l]>>8;
  for(const l of [...offLangs(),...(offLangs().includes('de')?['town']:[])]){
    const loose=new Set(list.loose[l]),base=l==='town'?'town-audio/':'voice-pack/',have=l==='town'?town:single;
    const names=l==='town'?Object.values(CITY_DE_CLIPS).map(n=>n+'.mp3'):Object.values(voicePack[l]);
    const open=new Set(names.filter(n=>!loose.has(n)&&!have.has(offUrl(base+n))).map(n=>partOf(n,l)));   // parts not yet complete from playing
    for(const [file,bytes] of list.bundles[l]){const u=offUrl('voice-pack/all/'+file);if(!big.has(u)&&open.has(+file.split('-')[1]))need.push([u,bytes,OFF_CACHE]);}
    for(const n of loose)if(!have.has(offUrl(base+n)))need.push([offUrl(base+n),11000,l==='town'?OFF_TOWN:OFF_LOOSE]);
  }
  return need;
}
const offMB=need=>Math.max(1,Math.round(need.reduce((s,x)=>s+x[1],0)/1e6));
async function offBackground(){   // a background download that is under way, if any
  try{const reg=await navigator.serviceWorker.ready;if(!reg.backgroundFetch)return null;
    for(const id of await reg.backgroundFetch.getIds()){const f=await reg.backgroundFetch.get(id);if(f&&f.result==='')return f;}}catch(e){}
  return null;
}
async function renderOffline(ended){
  const T=OFF_T[lang]||OFF_T.en,box=$('offInfo'),go=$('offGo');
  $('pOffTitle').textContent=T.t;
  const can=/^https?:$/.test(location.protocol)&&'caches' in window&&'serviceWorker' in navigator;$('offPanel').style.display=can?'':'none';
  if(offRun||!can)return;
  $('offBar').style.display='none';
  if(!offLangs().length){box.textContent=T.none;go.style.display='none';return;}
  if(!ended&&navigator.serviceWorker.controller){const f=await offBackground();if(f&&!offRun){offFollow(f);return;}}
  const names=offLangs().map(l=>l==='nb'?'NO':l.toUpperCase()).join(', ');
  let need;try{need=await offMissing();}catch(e){box.textContent=T.bad;go.style.display='none';return;}
  if(offRun)return;
  box.textContent=need.length?T.need(offMB(need),names):T.all(names);
  go.style.display=need.length?'':'none';go.textContent='⬇ '+T.go;go.onclick=()=>{ac();offStart();};
  offModeRow();
}
function offModeRow(){
  const M=OFF_M[lang]||OFF_M.en,st=offStreamOn(),b=$('offStream');
  $('offMode').textContent=st?M.stream:M.auto;b.textContent=st?M.toAuto:M.toStream;
  b.onclick=()=>{ac();
    if(st){try{localStorage.removeItem('nx_stream');}catch(e){}renderOffline();offStart();return;}
    caches.open(OFF_CACHE).then(c=>c.keys()).then(k=>{const mb=Math.max(1,Math.round(k.length*3));   // the big files are about 3 MB each
      askYes(M.ask(mb),async()=>{try{localStorage.setItem('nx_stream','1');}catch(e){}
        if(offRun){offRun.stop=true;if(offRun.f)try{offRun.stopped=true;await offRun.f.abort();}catch(e){}}
        await caches.delete(OFF_CACHE);offRun=null;renderOffline(true);});}).catch(()=>{});};
}
/* At start (and when the internet comes back), whatever is missing is fetched by itself: all voices of the languages
   that are on, and new recordings after an update. Quietly: no screen kept on, fewer at a time. */
async function offAuto(byTest){
  if(offRun||offStreamOn()||!navigator.onLine||(navigator.webdriver&&!byTest))return;   // under test it runs only when a test asks
  if(!(/^https?:$/.test(location.protocol)&&'caches' in window&&navigator.serviceWorker&&navigator.serviceWorker.controller))return;
  try{if(!offLangs().length||await offBackground())return;const need=await offMissing();if(need.length&&!offRun)offStart(false,true);}catch(e){}
}
window.addEventListener('load',()=>setTimeout(offAuto,8000));
window.addEventListener('online',()=>setTimeout(offAuto,3000));
function offShow(done,total,note){
  $('offBar').style.display='block';$('offBar').firstElementChild.style.width=Math.min(100,done/total*100)+'%';
  $('offInfo').textContent=(OFF_T[lang]||OFF_T.en).run(Math.round(done/1e6),Math.round(total/1e6))+' '+note;
}
function offButtonStop(stop){const go=$('offGo');go.style.display='';go.textContent='⏸ '+(OFF_T[lang]||OFF_T.en).stop;go.onclick=()=>{ac();stop();};}
function offFollow(f,total){   // the browser does the work; this only shows how far it is
  const run=offRun={f,quiet:offFollow.quiet};offFollow.quiet=false;offButtonStop(()=>{run.stopped=true;f.abort();});
  const note=()=>(OFF_T[lang]||OFF_T.en).close,show=()=>offShow(f.downloaded,total||(f.downloadTotal>2e6?(f.downloadTotal-2e6)/1.3:f.downloadTotal||1),note());show();
  f.addEventListener('progress',show);
  let seen=f.downloaded,still=0;
  const timer=setInterval(async()=>{
    if(f.result===''){show();
      if(f.downloaded>seen){seen=f.downloaded;still=0;}
      else if(++still>=OFF_STALL&&!run.stopped){   // the phone's own downloader has not moved for 45 s (paused, or left over from an earlier try):
        run.stopped=true;clearInterval(timer);try{await f.abort();}catch(e){}   // then fetch with the app open instead, where progress is visible
        offRun=null;offStart(true,run.quiet);}
      return;}
    clearInterval(timer);const bad=f.result!=='success'&&f.failureReason!=='aborted';
    $('offGo').style.display='none';
    if(!run.stored)await new Promise(done=>{run.done=done;setTimeout(done,120000);});   // sw.js is storing the files now and says when it is ready
    offEnd(bad);
  },1000);
}
async function offEnd(bad){
  offRun=null;
  try{if(navigator.serviceWorker.controller)navigator.serviceWorker.controller.postMessage('voices-stored');if(!(await offMissing()).length)await offTidy();}catch(e){}
  await renderOffline(true);if(bad)$('offInfo').textContent=(OFF_T[lang]||OFF_T.en).bad;
}
async function offTidy(){   // drop big files of an older version, and single clips that a big file already holds
  const list=offMissing.list,cache=await caches.open(OFF_CACHE),now=new Set(Object.values(list.bundles).flat().map(([f])=>offUrl('voice-pack/all/'+f)));
  const keys=(await cache.keys()).map(r=>r.url);
  for(const u of keys)if(!now.has(u))await cache.delete(u);
  if(![...now].every(u=>keys.includes(u)))return;
  for(const [name,base,ls] of [[OFF_LOOSE,'voice-pack/',['de','en','nb']],[OFF_TOWN,'town-audio/',['town']]]){
    const c=await caches.open(name),keep=[];
    for(const n of ls.flatMap(l=>list.loose[l]||[])){const r=await c.match(offUrl(base+n));if(r)keep.push([offUrl(base+n),r]);}
    if((await c.keys()).length===keep.length)continue;
    const kept=await Promise.all(keep.map(async([u,r])=>[u,new Response(await r.blob(),{headers:{'Content-Type':'audio/mpeg'}})]));
    await caches.delete(name);const fresh=await caches.open(name);for(const [u,r] of kept)await fresh.put(u,r);
  }
}
async function offStart(noBg,quiet){
  if(offRun)return;const run=offRun={stop:false},T=()=>OFF_T[lang]||OFF_T.en;
  let failed=false,wake=null;
  try{
    if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});   // ask the browser not to clear it when space runs low
    const need=await offMissing(),total=need.reduce((s,x)=>s+x[1],0);
    if(!need.length){offRun=null;return renderOffline();}
    try{
      const reg=navigator.serviceWorker.controller&&await navigator.serviceWorker.ready;
      if(reg&&reg.backgroundFetch&&!noBg){
        const f=await reg.backgroundFetch.fetch('voices-'+Date.now(),need.map(x=>x[0]),{title:T().t.replace('📥 ','')+' · The Little Explorer',icons:[{src:'icons/icon-192.png',sizes:'192x192',type:'image/png'}],downloadTotal:Math.round(total*1.3)+2e6});
        offFollow.quiet=quiet;return offFollow(f,total);
      }
    }catch(e){}   // not allowed or not possible here: then with the app open
    let done=0,next=0,errors=0;const note=T().open;
    const lockScreen=()=>{if(navigator.wakeLock&&!document.hidden)navigator.wakeLock.request('screen').then(w=>{wake=w;if(offRun!==run)w.release();},()=>{});};
    if(!quiet){lockScreen();document.addEventListener('visibilitychange',run.wake=lockScreen);}
    offButtonStop(()=>{run.stop=true;});offShow(0,total,note);
    const worker=async()=>{while(next<need.length&&!run.stop&&errors<8){const [url,bytes,cache]=need[next++];
      try{const r=await fetch(url);if(!r.ok)throw 0;await (await caches.open(cache)).put(url,r);done+=bytes;offShow(done,total,T().open);}
      catch(e){errors++;}}};
    await Promise.all(Array.from({length:quiet?2:5},worker));
    failed=errors>0;
  }catch(e){failed=true;}
  document.removeEventListener('visibilitychange',run.wake);if(wake)wake.release().catch(()=>{});
  await offEnd(failed);
}
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',e=>{
  if(e.data!=='voices-stored')return;
  if(offRun){offRun.stored=true;if(offRun.done)offRun.done();}else if(activeTab==='parent')renderOffline(true);});

/* the notice at the top of the parent section when a new version is ready (see watchVersion in js/app.js) */
function renderNew(){
  $('pNew').style.display=newVersion?'':'none';
  $('pNewText').textContent={es:'✨ Hay una versión nueva.',en:'✨ A new version is ready.',de:'✨ Eine neue Version ist da.',nb:'✨ En ny versjon er klar.'}[lang];
  $('pNewGo').textContent={es:'Usarla ahora',en:'Use it now',de:'Jetzt benutzen',nb:'Bruk den nå'}[lang];
  $('pNewGo').onclick=()=>{ac();useNewVersion();};
}
/* The parent section in four parts. Every box in index.html says which one it belongs to (data-part). */
let parentPart='progress';
const PARTS_P=[['progress','📊',{es:'Progreso',en:'Progress',de:'Fortschritt',nb:'Fremgang'}],['time','⏰',{es:'Tiempo y bloqueo',en:'Time and lock',de:'Zeit und Sperre',nb:'Tid og lås'}],
  ['voice','🗣️',{es:'Idiomas',en:'Languages',de:'Sprachen',nb:'Språk'}],['data','💾',{es:'Datos',en:'Data',de:'Daten',nb:'Data'}]];
function renderParts(){
  const box=$('pParts'),gap=$('gearBtn').classList.contains('warn');box.innerHTML='';
  PARTS_P.forEach(([id,ic,name])=>{const b=document.createElement('button');b.type='button';b.dataset.part=id;b.className='pPart'+(id===parentPart?' on':'')+(id==='voice'&&gap?' warn':'');
    b.setAttribute('aria-pressed',String(id===parentPart));b.innerHTML=`<span>${ic}</span>`;b.append(name[lang]);b.onclick=()=>{ac();parentPart=id;renderParts();};box.appendChild(b);});
  document.querySelectorAll('#parent .panel[data-part]').forEach(p=>p.classList.toggle('pHide',p.dataset.part!==parentPart));
}
