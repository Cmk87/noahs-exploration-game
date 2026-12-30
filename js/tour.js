/* ---- First-run quick guide ----
   The very first time the app is started on a device, a short tour points at the main parts:
   the daily adventure, the learning games, the Dino Show, the town and sticker book, the photo books,
   the lightning points and prizes, the flags, the house button and the parent gear (hold 4 seconds,
   or a tap once an unlock pattern is set). It shows once, can be skipped, and can be
   opened again from the parent section.
   The "seen" flag is stored per device, under a key without the sl_ prefix, so family sync
   does not copy it. A device that already has saved progress when this file first loads
   counts as seen: the tour is for new families, not for a child who already plays. */
const TOUR_KEY='nx_tour_seen';
const TOUR_OLD_DEVICE=(()=>{try{return Object.keys(localStorage).some(k=>k.startsWith('sl_'));}catch(e){return true;}})();
const TOUR_STEPS=[
  {ic:'👋',
   t:{es:'¡Bienvenidos!',en:'Welcome!',de:'Willkommen!',nb:'Velkommen!'},
   b:{es:'Un recorrido rápido por la app: solo un minuto.',en:'A quick tour of the app – it only takes a minute.',de:'Eine kurze Tour durch die App – dauert nur eine Minute.',nb:'En kort omvisning i appen – det tar bare et minutt.'}},
  {ic:'🗺️',el:'#homeGrid [data-id="adv"]',
   t:{es:'La aventura',en:'The adventure',de:'Das Abenteuer',nb:'Eventyret'},
   b:{es:'Cada día una aventura nueva con tareas cortas. ¡Tócala y a jugar!',en:'A new adventure with short tasks every day. Just tap it and go!',de:'Jeden Tag ein neues Abenteuer mit kurzen Aufgaben. Einfach antippen und los!',nb:'Hver dag et nytt eventyr med korte oppgaver. Bare trykk og sett i gang!'}},
  {ic:'✍️',el:'#homeGrid .home-learn',
   t:{es:'Aprender y jugar',en:'Learn & play',de:'Lernen & Spielen',nb:'Lær og lek'},
   b:{es:'Escribir letras, leer, palabras, escuchar, números y la hora: cada juego se adapta y se vuelve más difícil poco a poco.',en:'Writing letters, reading, words, listening, numbers and the clock – each game adapts and slowly gets harder.',de:'Buchstaben schreiben, lesen, Wörter, Hören, Zahlen und die Uhr – jedes Spiel passt sich an und wird langsam schwerer.',nb:'Skrive bokstaver, lese, ord, lytte, tall og klokka – hvert spill tilpasser seg og blir litt etter litt vanskeligere.'}},
  {ic:'🦖',el:'#homeGrid [data-id="act"]',
   t:{es:'El show del dino',en:'The Dino Show',de:'Die Dino-Show',nb:'Dinoshowet'},
   b:{es:'Un dino representa las palabras. Hay juego libre, un loro que repite lo que dices y cuentos para escuchar.',en:'A dino acts out the words. There is free play, a parrot that repeats what you say, and stories to listen to.',de:'Ein Dino spielt die Wörter vor. Dazu gibt es freies Spielen, einen Papagei, der nachspricht, was du sagst, und Geschichten zum Zuhören.',nb:'En dino spiller ordene. Det finnes fri lek, en papegøye som gjentar det du sier, og historier å lytte til.'}},
  {ic:'🏙️',el:'#homeGrid [data-id="city"]',
   t:{es:'Ciudad y álbum',en:'Town & sticker book',de:'Stadt & Stickerbuch',nb:'Byen og klistremerkeboka'},
   b:{es:'En la ciudad, toca todo: encuentra animales y personajes y colecciónalos en el álbum. De día y de noche, y a veces llueve, nieva o hay tormenta.',en:'Tap everything in the town – find animals and characters and collect them in the sticker book. Day and night, and now and then rain, snow or a storm.',de:'In der Stadt alles antippen – Tiere und Figuren finden und im Stickerbuch sammeln. Tag und Nacht, und manchmal Regen, Schnee oder Gewitter.',nb:'Trykk på alt i byen – finn dyr og figurer og samle dem i klistremerkeboka. Dag og natt, og av og til regn, snø eller tordenvær.'}},
  {ic:'🌍',el:'#homeGrid .home-explore',
   t:{es:'Explorar y coleccionar',en:'Explore & collect',de:'Entdecken & Sammeln',nb:'Utforsk og samle'},
   b:{es:'El mapa del mundo con banderas, el espacio, y libros de fotos con animales, dinosaurios, vehículos, cosas, gente y el cuerpo.',en:'The world map with flags, outer space, and photo books with animals, dinosaurs, vehicles, things, people and the body.',de:'Die Weltkarte mit Flaggen, der Weltraum und Fotobücher mit Tieren, Dinosauriern, Fahrzeugen, Dingen, Menschen und dem Körper.',nb:'Verdenskartet med flagg, verdensrommet og fotobøker med dyr, dinosaurer, kjøretøy, ting, mennesker og kroppen.'}},
  {ic:'⚡',el:'#power',
   t:{es:'Puntos de rayo',en:'Lightning points',de:'Blitz-Punkte',nb:'Lynpoeng'},
   b:{es:'Cada respuesta correcta da rayos. Con suficientes, te espera una sorpresa en «Premios».',en:'Every right answer earns lightning points. Collect enough and a surprise waits under “Prizes”.',de:'Für jede richtige Antwort gibt es Blitze. Mit genug Blitzen wartet bei „Preise“ eine Überraschung.',nb:'Hvert riktige svar gir lynpoeng. Med nok poeng venter en overraskelse under «Premier».'}},
  {ic:'🎁',el:'#homeGrid [data-id="dig"]',
   t:{es:'Premios',en:'Prizes',de:'Preise',nb:'Premier'},
   b:{es:'Aquí se cambian los rayos: excava dinosaurios para tu propio museo.',en:'This is where the lightning points are spent: dig up dinosaurs for your very own museum.',de:'Hier werden die Blitze eingelöst: Grab Dinosaurier für dein eigenes Museum aus.',nb:'Her brukes lynpoengene: grav fram dinosaurer til ditt eget museum.'}},
  {ic:'🌍',el:'header .lang',
   t:{es:'Idioma',en:'Language',de:'Sprache',nb:'Språk'},
   b:{es:'Toca una bandera para cambiar de idioma. Los padres eligen qué idiomas aparecen.',en:'Tap a flag to switch language. Parents choose which languages show up.',de:'Mit den Flaggen wechselst du die Sprache. Welche Sprachen erscheinen, stellen die Eltern ein.',nb:'Trykk på et flagg for å bytte språk. Foreldrene velger hvilke språk som vises.'}},
  {ic:'🏠',el:'#homeBtn',
   t:{es:'Volver al inicio',en:'Back home',de:'Zurück nach Hause',nb:'Hjem igjen'},
   b:{es:'La casita te lleva siempre a la pantalla de inicio.',en:'The house always takes you back to the start screen.',de:'Das Haus bringt dich jederzeit zurück zum Startbildschirm.',nb:'Huset tar deg alltid tilbake til startskjermen.'}},
  {ic:'⚙️',el:'#gearBtn',hold:1,
   t:{es:'Solo para padres',en:'Parents only',de:'Nur für Eltern',nb:'Bare for foreldre'},
   b:{es:'Mantén pulsada la rueda 4 segundos hasta que el anillo se llene. Dentro: nombre, idiomas, límite de tiempo, bloqueo, sincronización… y esta guía otra vez. Con un patrón de desbloqueo, basta con tocarla.',en:'Press and hold the gear for 4 seconds until the ring is full. Inside: name, languages, time limit, lock, device sync – and this tour again. With an unlock pattern set, a tap is enough.',de:'Das Zahnrad 4 Sekunden gedrückt halten, bis der Ring voll ist. Dort: Name, Sprachen, Zeitlimit, Sperre, Geräte-Sync – und diese Tour noch einmal. Mit einem Entsperrmuster reicht ein Tippen.',nb:'Hold inne tannhjulet i 4 sekunder til ringen er full. Der finner du navn, språk, tidsgrense, lås, synkronisering – og denne omvisningen igjen. Med et opplåsingsmønster holder det med et trykk.'}},
  // only when no name is saved yet: the app greets the child by name and offers it for tracing
  {ic:'✏️',name:1,
   t:{es:'¿Cómo se llama tu peque?',en:'What is your child’s name?',de:'Wie heißt dein Kind?',nb:'Hva heter barnet ditt?'},
   b:{es:'Opcional: así la app le saluda por su nombre y puede practicar cómo se escribe. Se queda en este aparato.',en:'Optional: the app then says hello by name and offers it for tracing practice. It stays on this device.',de:'Freiwillig: Dann begrüßt die App dein Kind mit Namen und bietet ihn zum Nachspuren an. Er bleibt auf diesem Gerät.',nb:'Valgfritt: Da hilser appen med navn og tilbyr det til skriveøving. Det blir på denne enheten.'}}
];
const TOUR_UI={next:{es:'Siguiente',en:'Next',de:'Weiter',nb:'Neste'},
  skip:{es:'Saltar',en:'Skip',de:'Überspringen',nb:'Hopp over'},
  done:{es:'¡Vamos!',en:'Let’s go!',de:'Los geht’s!',nb:'Sett i gang!'}};
let tourIdx=-1,tourBox=null,tourList=TOUR_STEPS;
function tourSeen(){try{return !!localStorage.getItem(TOUR_KEY);}catch(e){return true;}}
function tourMark(){try{localStorage.setItem(TOUR_KEY,'1');}catch(e){}}
/* Called once the start screen is tapped. Automated test browsers skip it unless a test asks
   for it (window.TOUR_TEST), so the other tests can click straight through. */
function tourDue(){return !TOUR_OLD_DEVICE&&!tourSeen()&&(!navigator.webdriver||!!window.TOUR_TEST);}
function tourMaybe(){
  if(!tourDue())return false;
  setTimeout(()=>{if(activeTab==='home'&&!$('sleep').classList.contains('on'))tourStart();},450);
  return true;
}
function tourStart(){
  if(tourBox)return;
  if(activeTab!=='home')showTab('home');
  tourList=TOUR_STEPS.filter(s=>!s.name||!kidName);
  tourBox=document.createElement('div');tourBox.id='tour';
  tourBox.innerHTML='<div class="tour-hole"></div><div class="tour-card" role="dialog" aria-live="polite">'+
    '<div class="tour-ic"></div><div class="tour-t display"></div><div class="tour-b"></div>'+
    '<input class="tour-name" maxlength="12" autocomplete="off" autocapitalize="words" enterkeyhint="done">'+
    '<div class="tour-dots"></div><div class="tour-btns"><button type="button" class="tour-skip"></button><button type="button" class="tour-next"></button></div></div>';
  // the layer swallows every touch, so nothing behind it starts by accident
  tourBox.addEventListener('pointerdown',e=>{if(!e.target.closest('button,input'))e.preventDefault();});
  tourBox.querySelector('.tour-skip').onclick=()=>{ac();tourEnd();};
  tourBox.querySelector('.tour-next').onclick=()=>{ac();if(tourIdx>=tourList.length-1){tourSaveName();tourEnd();}else tourShow(tourIdx+1);};
  tourBox.querySelector('.tour-name').addEventListener('keydown',e=>{if(e.key==='Enter')tourBox.querySelector('.tour-next').click();});
  document.body.appendChild(tourBox);
  window.addEventListener('resize',tourPlace);
  tourShow(0);
}
function tourEnd(){
  tourMark();
  if(!tourBox)return;
  window.removeEventListener('resize',tourPlace);
  tourBox.remove();tourBox=null;tourIdx=-1;
  if(typeof stopVoice==='function')stopVoice();
}
function tourSaveName(){
  const inp=tourBox&&tourBox.querySelector('.tour-name');
  const v=inp&&tourList[tourIdx].name?inp.value.trim():'';
  if(!v)return;
  kidName=v;try{localStorage.setItem('sl_name',v);}catch(e){}
  if(activeTab==='home')buildHome();
  setTimeout(()=>say({es:'¡Hola, ',en:'Hi, ',de:'Hallo, ',nb:'Hei, '}[lang]+v+'!'),200);
}
function tourShow(i){
  tourIdx=i;const s=tourList[i],L=lang;
  const q=c=>tourBox.querySelector(c);
  q('.tour-ic').textContent=s.ic;q('.tour-t').textContent=s.t[L];q('.tour-b').textContent=s.b[L];
  q('.tour-dots').innerHTML=tourList.map((_,k)=>`<span class="${k===i?'on':''}"></span>`).join('');
  const last=i===tourList.length-1;
  q('.tour-next').textContent=last?TOUR_UI.done[L]:TOUR_UI.next[L]+' ▶';
  q('.tour-skip').textContent=TOUR_UI.skip[L];q('.tour-skip').style.visibility=last?'hidden':'';
  tourBox.classList.toggle('hold',!!s.hold);tourBox.classList.toggle('naming',!!s.name);
  const inp=q('.tour-name');inp.placeholder=kidName||{es:'Nombre',en:'Name',de:'Name',nb:'Navn'}[L];
  const el=s.el&&document.querySelector(s.el);
  if(el&&el.scrollIntoView)el.scrollIntoView({block:'center',inline:'nearest'});
  tourPlace();
  const c=q('.tour-card');c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop');
  say(s.name?s.t[L]:s.t[L]+'. '+s.b[L]);
}
/* The hole is a box over the target with a huge shadow that darkens everything else;
   the card sits below the target, or above it when there is no room. */
function tourPlace(){
  if(!tourBox||tourIdx<0)return;
  const s=tourList[tourIdx],hole=tourBox.querySelector('.tour-hole'),card=tourBox.querySelector('.tour-card');
  const el=s.el&&document.querySelector(s.el),r=el&&el.getBoundingClientRect();
  const W=window.innerWidth,H=window.innerHeight;
  if(!r||!r.width){hole.style.cssText='left:50%;top:40%;width:0;height:0';
    card.style.left=Math.max(10,(W-card.offsetWidth)/2)+'px';card.style.top=(s.name?Math.min(90,H*.12):Math.max(10,(H-card.offsetHeight)/2))+'px';return;}
  const pad=6;
  hole.style.cssText=`left:${r.left-pad}px;top:${r.top-pad}px;width:${r.width+pad*2}px;height:${r.height+pad*2}px`;
  const cw=card.offsetWidth,ch=card.offsetHeight;
  let top=r.bottom+pad+14;
  if(top+ch>H-10)top=Math.max(10,r.top-pad-14-ch);
  const left=Math.min(W-cw-10,Math.max(10,r.left+r.width/2-cw/2));
  card.style.left=left+'px';card.style.top=top+'px';
}
