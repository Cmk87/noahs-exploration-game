/* Planets and famous pictures. The orrery stays the main view.
   These two screens are grids: the pictures stay put, and the one he
   taps grows above them and is spoken in the language he is learning. */
const SPACE_PLANETS=[
 {id:'sun',img:'space/sun.webp',hd:'space/hd/sun.webp',
  en:['the Sun','The Sun is a star. It is a huge ball of hot gas, and its light keeps Earth warm.'],
  de:['die Sonne','Die Sonne ist ein Stern. Sie ist eine riesige Kugel aus heißem Gas, und ihr Licht wärmt die Erde.'],nb:['Sola','Sola er en stjerne. Den er en diger ball av varm gass, og lyset fra den holder jorda varm.'],
  es:['el Sol','El Sol es una estrella. Es una bola enorme de gas caliente, y su luz calienta la Tierra.']},
 {id:'mercury',img:'space/mercury.webp',hd:'space/hd/mercury.webp',
  en:['Mercury','Mercury is the closest planet to the Sun. It is a small rocky world, burning hot in the day and freezing at night.'],
  de:['der Merkur','Merkur ist der Sonne am nächsten. Er ist eine kleine Felswelt, tagsüber sehr heiß und nachts eiskalt.'],nb:['Merkur','Merkur er planeten nærmest sola. Den er en liten steinverden, glovarm om dagen og iskald om natta.'],
  es:['Mercurio','Mercurio es el planeta más cercano al Sol. Es un mundo pequeño y rocoso, muy caliente de día y helado de noche.']},
 {id:'venus',img:'space/venus.webp',
  en:['Venus','Venus is wrapped in thick clouds. It is the hottest planet, even hotter than Mercury.'],
  de:['die Venus','Venus ist in dicke Wolken gehüllt. Sie ist der heißeste Planet, noch heißer als Merkur.'],nb:['Venus','Venus er pakket inn i tykke skyer. Den er den varmeste planeten, enda varmere enn Merkur.'],
  es:['Venus','Venus está envuelta en nubes espesas. Es el planeta más caliente, incluso más que Mercurio.']},
 {id:'earth',img:'space/earth.webp',hd:'space/hd/earth.webp',
  en:['Earth','Earth is our home. It has air, oceans, and life.'],
  de:['die Erde','Die Erde ist unser Zuhause. Sie hat Luft, Meere und Leben.'],nb:['Jorda','Jorda er hjemmet vårt. Den har luft, hav og liv.'],
  es:['la Tierra','La Tierra es nuestro hogar. Tiene aire, mares y vida.']},
 {id:'moon',img:'space/moon.webp',hd:'space/hd/moon.webp',
  en:['the Moon','The Moon goes around Earth. It is a rocky ball with no air, and we see it shine with sunlight.'],
  de:['der Mond','Der Mond kreist um die Erde. Er ist eine Felskugel ohne Luft, und wir sehen ihn im Sonnenlicht leuchten.'],nb:['Månen','Månen går rundt jorda. Den er en steinball uten luft, og vi ser den lyse i sollyset.'],
  es:['la Luna','La Luna da vueltas alrededor de la Tierra. Es una bola de roca sin aire, y la vemos brillar con la luz del Sol.']},
 {id:'mars',img:'space/mars.webp',hd:'space/hd/mars.webp',
  en:['Mars','Mars is a cold rocky planet. Its dust makes it look red.'],
  de:['der Mars','Der Mars ist ein kalter Felsplanet. Sein Staub lässt ihn rot aussehen.'],nb:['Mars','Mars er en kald steinplanet. Støvet gjør at den ser rød ut.'],
  es:['Marte','Marte es un planeta rocoso y frío. Su polvo hace que se vea rojo.']},
 {id:'jupiter',img:'space/jupiter.webp',hd:'space/hd/jupiter.webp',
  en:['Jupiter','Jupiter is the biggest planet. It is a giant ball of gas, with a storm bigger than Earth.'],
  de:['der Jupiter','Jupiter ist der größte Planet. Er ist eine riesige Gaskugel, mit einem Sturm, der größer ist als die Erde.'],nb:['Jupiter','Jupiter er den største planeten. Den er en diger ball av gass, med en storm som er større enn jorda.'],
  es:['Júpiter','Júpiter es el planeta más grande. Es una bola gigante de gas, con una tormenta más grande que la Tierra.']},
 {id:'saturn',img:'space/saturn.webp',hd:'space/hd/saturn.webp',
  en:['Saturn','Saturn is a gas giant. Its wide rings are made of pieces of ice.'],
  de:['der Saturn','Saturn ist ein Gasriese. Seine breiten Ringe bestehen aus Eisstücken.'],nb:['Saturn','Saturn er en gasskjempe. De brede ringene er laget av isbiter.'],
  es:['Saturno','Saturno es un gigante de gas. Sus anillos anchos están hechos de trozos de hielo.']},
 {id:'uranus',img:'space/uranus.webp',hd:'space/hd/uranus.webp',
  en:['Uranus','Uranus is an ice giant far from the Sun. It spins tipped over on its side.'],
  de:['der Uranus','Uranus ist ein Eisriese weit weg von der Sonne. Er dreht sich auf der Seite.'],nb:['Uranus','Uranus er en iskjempe langt fra sola. Den snurrer på siden.'],
  es:['Urano','Urano es un gigante de hielo lejos del Sol. Gira tumbado de lado.']},
 {id:'neptune',img:'space/neptune.webp',hd:'space/hd/neptune.webp',
  en:['Neptune','Neptune is the farthest planet from the Sun. It is cold, dark blue, and very windy.'],
  de:['der Neptun','Neptun ist am weitesten von der Sonne entfernt. Er ist kalt, dunkelblau und sehr windig.'],nb:['Neptun','Neptun er planeten lengst fra sola. Den er kald og mørkeblå, og det blåser veldig mye der.'],
  es:['Neptuno','Neptuno es el planeta más lejano al Sol. Es frío, azul oscuro y muy ventoso.']}
];
const SPACE_PICS=[
 {id:'andromeda',img:'space/andromeda.webp',hd:'space/hd/andromeda.webp',
  en:['Andromeda','Andromeda is another galaxy, a huge family of stars, like our Milky Way but very far away.'],
  de:['Andromeda','Andromeda ist eine andere Galaxie, eine riesige Familie von Sternen, wie unsere Milchstraße, aber sehr weit weg.'],nb:['Andromeda','Andromeda er en annen galakse, en diger familie av stjerner, som Melkeveien vår, men veldig langt borte.'],
  es:['Andrómeda','Andrómeda es otra galaxia, una familia enorme de estrellas, como nuestra Vía Láctea, pero muy lejos.']},
 {id:'m87',img:'space/m87.webp',hd:'space/hd/m87.webp',
  en:['a black hole','This is a real picture of a black hole. The bright ring is hot gas around a dark middle that light cannot leave.'],
  de:['ein schwarzes Loch','Das ist ein echtes Bild von einem schwarzen Loch. Der helle Ring ist heißes Gas um eine dunkle Mitte, aus der kein Licht herauskommt.'],nb:['et svart hull','Dette er et ekte bilde av et svart hull. Den lyse ringen er varm gass rundt en mørk midte som lyset ikke kan slippe ut av.'],
  es:['un agujero negro','Esta es una foto de verdad de un agujero negro. El anillo brillante es gas caliente alrededor de un centro oscuro del que no sale la luz.']},
 {id:'pillars',img:'space/pillars.webp',hd:'space/hd/pillars.webp',
  en:['the Pillars of Creation','These tall clouds are gas and dust. New stars are being born inside them.'],
  de:['die Säulen der Schöpfung','Diese hohen Wolken sind Gas und Staub. Darin werden neue Sterne geboren.'],nb:['Skapelsens søyler','Disse høye skyene er gass og støv. Inni dem blir nye stjerner født.'],
  es:['los Pilares de la Creación','Estas nubes altas son gas y polvo. Dentro nacen estrellas nuevas.']},
 {id:'milky',img:'space/milky.webp',hd:'space/hd/milky.webp',
  en:['the Milky Way','This is our own galaxy, seen from inside it. Earth goes around one of these stars.'],
  de:['die Milchstraße','Das ist unsere eigene Galaxie, von innen gesehen. Die Erde kreist um einen dieser Sterne.'],nb:['Melkeveien','Dette er galaksen vår, sett fra innsiden. Jorda går rundt en av disse stjernene.'],
  es:['la Vía Láctea','Esta es nuestra propia galaxia, vista desde dentro. La Tierra gira alrededor de una de estas estrellas.']},
 {id:'orion',img:'space/orion.webp',hd:'space/hd/orion.webp',
  en:['the Orion Nebula','The Orion Nebula is a bright cloud where baby stars are switching on.'],
  de:['der Orionnebel','Der Orionnebel ist eine helle Wolke, in der junge Sterne entstehen.'],nb:['Oriontåken','Oriontåken er en lys sky der babystjerner tennes.'],
  es:['la nebulosa de Orión','La nebulosa de Orión es una nube brillante donde se encienden estrellas bebés.']},
 {id:'rings',img:'space/rings.webp',hd:'space/hd/rings.webp',
  en:['Saturn\'s rings','A spacecraft called Cassini looked down on Saturn. The rings are billions of pieces of ice.'],
  de:['Saturns Ringe','Eine Sonde namens Cassini hat von oben auf den Saturn geschaut. Die Ringe sind Milliarden Eisstücke.'],nb:['Saturns ringer','Et romskip som heter Cassini så ned på Saturn. Ringene er milliarder av isbiter.'],
  es:['los anillos de Saturno','Una nave llamada Cassini miró Saturno desde arriba. Los anillos son miles de millones de trozos de hielo.']},
 {id:'earthrise',img:'space/earthrise.webp',hd:'space/hd/earthrise.webp',
  en:['Earthrise','Astronauts on Apollo 8 saw Earth rise over the Moon. Our whole world is that blue ball.'],
  de:['Erdaufgang','Astronauten von Apollo 8 sahen die Erde über dem Mond aufgehen. Unsere ganze Welt ist diese blaue Kugel.'],nb:['Jordoppgang','Astronauter på Apollo 8 så jorda stå opp over månen. Hele verden vår er den blå ballen.'],
  es:['el amanecer de la Tierra','Los astronautas del Apolo 8 vieron la Tierra salir sobre la Luna. Todo nuestro mundo es esa bola azul.']},
 {id:'crab',img:'space/crab.webp',hd:'space/hd/crab.webp',
  en:['the Crab Nebula','The Crab Nebula is the cloud left after a star exploded long ago.'],
  de:['der Krebsnebel','Der Krebsnebel ist die Wolke, die blieb, nachdem vor langer Zeit ein Stern explodiert ist.'],nb:['Krabbetåken','Krabbetåken er skyen som ble igjen etter at en stjerne eksploderte for lenge siden.'],
  es:['la nebulosa del Cangrejo','La nebulosa del Cangrejo es la nube que quedó cuando una estrella explotó hace mucho tiempo.']},
 {id:'carina',img:'space/carina.webp',hd:'space/hd/carina.webp',
  en:['the Carina Nebula','The James Webb telescope saw these cliffs of gas. Stars are being born along the edge.'],
  de:['der Carinanebel','Das James-Webb-Teleskop hat diese Klippen aus Gas gesehen. Am Rand werden Sterne geboren.'],nb:['Carinatåken','James Webb-teleskopet så disse klippene av gass. Langs kanten blir stjerner født.'],
  es:['la nebulosa de Carina','El telescopio James Webb vio estos acantilados de gas. En el borde nacen estrellas.']},
 {id:'deep',img:'space/deep.webp',hd:'space/hd/deep.webp',
  en:['the Hubble Deep Field','Hubble stared at a tiny dark patch of sky and found thousands of galaxies.'],
  de:['das Hubble Deep Field','Hubble hat lange auf ein winziges dunkles Fleckchen Himmel geschaut und Tausende Galaxien gefunden.'],nb:['Hubbles dype felt','Hubble stirret lenge på en bitte liten mørk flekk på himmelen og fant tusenvis av galakser.'],
  es:['el campo profundo del Hubble','Hubble miró mucho tiempo un trocito oscuro del cielo y encontró miles de galaxias.']}
];
const SPACE_BOOKS={
  planets:{icon:'🪐',en:'Planets',de:'Planeten',es:'Planetas',nb:'Planeter',items:SPACE_PLANETS},
  pics:{icon:'🌌',en:'Famous pictures',de:'Berühmte Bilder',es:'Fotos famosas',nb:'Kjente bilder',items:SPACE_PICS}
};
let SPACEBOOK=null, SPACEPICK=null, spaceHist=false, spaceSkipPop=false;
function spaceEsc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function spaceTabLabel(id){
  if(id==='sky')return {en:'Sky',de:'Himmel',es:'Cielo',nb:'Himmel'}[lang];
  return SPACE_BOOKS[id][lang];
}
function spaceTabs(){
  const box=$('spaceTabs');if(!box)return;
  box.querySelectorAll('[data-space]').forEach(b=>{
    const id=b.dataset.space;
    b.classList.toggle('on',(id==='sky'&&!SPACEBOOK)||id===SPACEBOOK);
    const lab=b.querySelector('span');if(lab)lab.textContent=spaceTabLabel(id);
    b.setAttribute('aria-label',spaceTabLabel(id));
  });
}
function spaceDropHistory(){
  if(!spaceHist)return;
  spaceHist=false;spaceSkipPop=true;history.back();
}
function spaceHome(){
  spaceDropHistory();
  SPACEBOOK=null;SPACEPICK=null;
  const sky=$('spaceSky'),book=$('spaceBook');
  if(sky)sky.hidden=false;
  if(book)book.hidden=true;
  const stage=$('spaceStage');if(stage)stage.hidden=true;
  spaceTabs();
  if(typeof fitSky==='function')fitSky();
  if(typeof skyKick==='function')skyKick();
}
function spaceOpen(kind){
  const book=SPACE_BOOKS[kind];if(!book)return;
  spaceDropHistory();
  SPACEBOOK=kind;SPACEPICK=null;
  $('spaceSky').hidden=true;$('spaceBook').hidden=false;
  spaceTabs();
  spaceRender();
  say(book[lang]);
}
function spaceRender(){
  const book=SPACE_BOOKS[SPACEBOOK];if(!book)return;
  const grid=$('spaceGrid');
  const top=grid.scrollTop;
  grid.innerHTML=book.items.map(it=>`<button type="button" class="phAn spaceThumb${SPACEPICK===it.id?' on':''}" data-space-id="${it.id}" aria-label="${spaceEsc(it[lang][0])}"><img src="${it.img}" alt="" draggable="false"><span class="spaceCap">${spaceEsc(it[lang][0])}</span></button>`).join('');
  grid.scrollTop=top;
  const stage=$('spaceStage'),now=$('spaceNow'),img=$('spaceImg');
  const i=book.items.findIndex(it=>it.id===SPACEPICK),item=book.items[i];
  if(!item){stage.hidden=true;now.innerHTML='';img.removeAttribute('src');delete img.dataset.id;spaceZoomReset(true);return;}
  stage.hidden=false;
  if(img.dataset.id!==item.id){
    /* the small picture shows at once (it is already on the device); the sharp one replaces it when it has loaded */
    img.dataset.id=item.id;img.src=item.img;spaceZoomReset(true);
    if(item.hd){const pre=new Image();pre.onload=()=>{if(img.dataset.id===item.id)img.src=item.hd;};pre.src=item.hd;}
  }
  img.alt=item[lang][0];
  now.innerHTML=`<div class="spaceCopy"><div class="spaceName">${spaceEsc(item[lang][0])}</div><p>${spaceEsc(item[lang][1])}</p></div><button type="button" class="spaceAgain" aria-label="again">🔊</button><span class="spaceCount">${i+1} / ${book.items.length}</span>`;
}
/* Next or previous picture in the open book, wrapping round, as one history step. */
function spaceStep(d){
  const book=SPACE_BOOKS[SPACEBOOK];if(!book||!SPACEPICK)return;
  const n=book.items.length,i=book.items.findIndex(it=>it.id===SPACEPICK);
  spacePick(book.items[(i+d+n)%n].id);
}

/* ---- zoom and pan inside the viewer ---- */
const SZ={s:1,x:0,y:0};
const SZMAX=5;
function spaceZoomApply(live){
  const img=$('spaceImg');if(!img)return;
  const v=$('spaceView').getBoundingClientRect();
  const mx=(SZ.s-1)*v.width/2,my=(SZ.s-1)*v.height/2;
  SZ.x=Math.max(-mx,Math.min(mx,SZ.x));SZ.y=Math.max(-my,Math.min(my,SZ.y));
  img.classList.toggle('live',!!live);
  img.style.transform=`translate(${SZ.x}px,${SZ.y}px) scale(${SZ.s})`;
  $('spaceStage').classList.toggle('zoomed',SZ.s>1.01);
}
function spaceZoomReset(instant){SZ.s=1;SZ.x=0;SZ.y=0;spaceZoomApply(instant);}
/* zoom to scale s keeping the point (px,py), relative to the viewer centre, under the finger */
function spaceZoomTo(s,px,py,live){
  s=Math.max(1,Math.min(SZMAX,s));
  const k=s/SZ.s;
  SZ.x=px-(px-SZ.x)*k;SZ.y=py-(py-SZ.y)*k;SZ.s=s;
  if(s===1){SZ.x=0;SZ.y=0;}
  spaceZoomApply(live);
}
(function(){
  const stage=$('spaceStage'),view=$('spaceView');
  document.body.appendChild(stage);   // above the header, whatever the view does
  const ptrs=new Map();
  let start=null,pinch=null,lastTap=0,moved=false;
  const rel=e=>{const r=view.getBoundingClientRect();return {x:e.clientX-r.left-r.width/2,y:e.clientY-r.top-r.height/2};};
  view.addEventListener('pointerdown',e=>{
    view.setPointerCapture&&view.setPointerCapture(e.pointerId);
    ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(ptrs.size===1){start={x:e.clientX,y:e.clientY,sx:SZ.x,sy:SZ.y,t:performance.now()};moved=false;pinch=null;}
    else if(ptrs.size===2){
      const [a,b]=[...ptrs.values()];
      pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,s:SZ.s};moved=true;
    }
  });
  view.addEventListener('pointermove',e=>{
    if(!ptrs.has(e.pointerId))return;
    ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pinch&&ptrs.size>=2){
      const [a,b]=[...ptrs.values()];
      const r=view.getBoundingClientRect();
      const mid={x:(a.x+b.x)/2-r.left-r.width/2,y:(a.y+b.y)/2-r.top-r.height/2};
      spaceZoomTo(pinch.s*Math.hypot(a.x-b.x,a.y-b.y)/pinch.d,mid.x,mid.y,true);
      return;
    }
    if(!start)return;
    const dx=e.clientX-start.x,dy=e.clientY-start.y;
    if(Math.hypot(dx,dy)>10)moved=true;
    if(SZ.s>1.01){SZ.x=start.sx+dx;SZ.y=start.sy+dy;spaceZoomApply(true);}
    else{$('spaceImg').classList.add('live');$('spaceImg').style.transform=`translateX(${dx*0.6}px)`;}
  });
  const end=e=>{
    if(!ptrs.has(e.pointerId))return;
    ptrs.delete(e.pointerId);
    if(ptrs.size>0){if(ptrs.size===1){const p=[...ptrs.values()][0];start={x:p.x,y:p.y,sx:SZ.x,sy:SZ.y,t:performance.now()};}pinch=null;return;}
    const s=start;start=null;
    if(SZ.s<=1.01&&!pinch){
      const dx=s?e.clientX-s.x:0,dy=s?e.clientY-s.y:0;
      if(moved&&Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.2){ac();spaceStep(dx<0?1:-1);return;}
    }
    pinch=null;
    if(!moved&&e.type==='pointerup'){
      const now=performance.now();
      if(now-lastTap<320){
        lastTap=0;const p=rel(e);
        if(SZ.s>1.01)spaceZoomReset();else spaceZoomTo(2.5,p.x,p.y);
        return;
      }
      lastTap=now;
    }
    spaceZoomApply(false);
  };
  ['pointerup','pointercancel'].forEach(t=>view.addEventListener(t,end));
  view.addEventListener('wheel',e=>{
    e.preventDefault();const p=rel(e);
    spaceZoomTo(SZ.s*(e.deltaY<0?1.2:1/1.2),p.x,p.y);
  },{passive:false});
  $('spaceZoomIn').onclick=()=>{ac();spaceZoomTo(SZ.s*1.6,0,0);};
  $('spaceZoomOut').onclick=()=>{ac();spaceZoomTo(SZ.s/1.6,0,0);};
  $('spacePrev').onclick=()=>{ac();spaceStep(-1);};
  $('spaceNext').onclick=()=>{ac();spaceStep(1);};
  window.addEventListener('resize',()=>{if(SPACEPICK)spaceZoomApply(true);});
  document.addEventListener('keydown',e=>{
    if(!SPACEPICK||stage.hidden)return;
    if(e.key==='Escape'){spaceDismiss();e.preventDefault();}
    else if(e.key==='ArrowRight'){spaceStep(1);e.preventDefault();}
    else if(e.key==='ArrowLeft'){spaceStep(-1);e.preventDefault();}
  });
})();
function spaceCloseDetail(){
  const grid=$('spaceGrid');
  const top=grid?grid.scrollTop:0;
  SPACEPICK=null;
  if(SPACEBOOK)spaceRender();
  if(grid)grid.scrollTop=top;
}
/* The picture is one history step. Android back, the browser back button
   and the in-app arrow all close it and stay on this tab. */
function spaceDismiss(){
  if(!SPACEPICK){spaceHome();return;}
  spaceCloseDetail();
  spaceDropHistory();
}
function spacePick(id){
  const book=SPACE_BOOKS[SPACEBOOK];if(!book)return;
  const item=book.items.find(it=>it.id===id);if(!item)return;
  if(SPACEPICK===id){spaceDismiss();return;}
  const grid=$('spaceGrid');
  const top=grid.scrollTop;
  const fresh=!spaceHist;
  SPACEPICK=id;spaceRender();
  grid.scrollTop=top;
  say(item[lang][0]+'. '+item[lang][1]);
  const state={spaceDetail:1,book:SPACEBOOK,id:id};
  if(fresh){history.pushState(state,'');spaceHist=true;}
  else history.replaceState(state,'');
}
function spaceLeave(){
  spaceDropHistory();
  if(SPACEPICK){SPACEPICK=null;if(SPACEBOOK)spaceRender();}
}
function spaceRelang(){
  spaceTabs();
  if(SPACEBOOK)spaceRender();
}
document.getElementById('spaceTabs').addEventListener('click',e=>{
  const b=e.target.closest('[data-space]');if(!b)return;
  ac();
  if(b.dataset.space==='sky'){spaceHome();if(!spaceQuiz)selectPlanet(selected);}
  else spaceOpen(b.dataset.space);
});
document.getElementById('spaceGrid').addEventListener('click',e=>{
  const b=e.target.closest('[data-space-id]');if(!b)return;
  ac();spacePick(b.dataset.spaceId);
});
document.getElementById('spaceBack').onclick=()=>{ac();spaceDismiss();};
document.getElementById('spaceNow').addEventListener('click',e=>{
  if(!e.target.closest('.spaceAgain'))return;
  ac();
  const book=SPACE_BOOKS[SPACEBOOK];if(!book)return;
  const item=book.items.find(it=>it.id===SPACEPICK);if(!item)return;
  say(item[lang][0]+'. '+item[lang][1]);
});
window.addEventListener('popstate',()=>{
  if(spaceSkipPop){spaceSkipPop=false;return;}
  if(!spaceHist&&!SPACEPICK)return;
  spaceHist=false;
  if(activeTab!=='space'||!SPACEBOOK){SPACEPICK=null;$('spaceStage').hidden=true;return;}
  spaceCloseDetail();
});
