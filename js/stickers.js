/* =============================================================
   STICKER BOOK: every animal and character hidden in the town, grouped by area.
   Found ones are bright stickers (tap: hear the name, fly there);
   missing ones are dark silhouettes with a hint where to look.
   New stickers carry a "neu" badge until the book has been opened.
============================================================= */
const STK_AREAS=[
  ['town','🏙️',{es:'La ciudad',en:'The town',de:'Die Stadt',nb:"Byen"},[600,800],['cat','duck','frog']],
  ['forest','🌲',{es:'El bosque',en:'The forest',de:'Der Wald',nb:"Skogen"},[1250,400],['bear','fox','owl','deer','squirrel','hedgehog','wolf','boar','badger','woodpecker','stag','beaver','snail','butterfly']],
  ['farm','🚜',{es:'La granja',en:'The farm',de:'Der Bauernhof',nb:"Gården"},[1040,1050],['rabbit','cow','pig','sheep','chicken']],
  ['mountains','🏔️',{es:'Las montañas',en:'The mountains',de:'Die Berge',nb:"Fjellene"},[800,-400],['ibex','marmot','eagle','chamois','yeti']],
  ['dino','🦕',{es:'El valle de los dinosaurios',en:'Dinosaur valley',de:'Das Dino-Tal',nb:"Dinosaurdalen"},[2200,200],['brachio','trex','trike','stego','ptera','babydino','anky','spino','para','explorer']],
  ['jungle','🌴',{es:'La selva',en:'The jungle',de:'Der Dschungel',nb:"Jungelen"},[2240,680],['gorilla','monkey','panther','bigsnake','toucan','chameleon','adventurer']],
  ['castle','🏰',{es:'El castillo',en:'The castle',de:'Die Burg',nb:"Slottet"},[2000,1480],['dragon','horse','knight']],
  ['sea','🏖️',{es:'La playa y el mar',en:'Beach and sea',de:'Strand und Meer',nb:"Strand og hav"},[1200,2000],['crab','gull','starfish','seal','octopus','turtle','dolphin','whale','shark','parrot','kraken','castaway']],
  ['north','🎅',{es:'El Polo Norte',en:'The North Pole',de:'Der Nordpol',nb:"Nordpolen"},[-700,250],['reindeer','polarbear','arcticfox','snowyowl','penguin','santa','elf']],
  ['spooky','🎃',{es:'El rincón del miedo',en:'The spooky corner',de:'Die Gruselecke',nb:"Det skumle hjørnet"},[-700,1250],['bat','raven','spider','blackcat','vampire','witch','ghost','skeleton']],
  ['west','🤠',{es:'El Lejano Oeste',en:'The Wild West',de:'Der Wilde Westen',nb:"Det ville vesten"},[3400,1200],['bison','coyote','snake','roadrunner','vulture','lizard','sheriff','cowboy']],
  ['deep','🤿',{es:'Las profundidades del mar',en:'The deep sea',de:'Die Tiefsee',nb:"Dyphavet"},[2000,3400],['manta','spermwhale','jellyfish','squid','anglerfish']],
  ['egypt','🏺',{es:'Egipto',en:'Egypt',de:'Ägypten',nb:"Egypt"},[3450,630],['camel','pharaoh','mummy']],
  ['space','🚀',{es:'El centro espacial',en:'The space centre',de:'Das Raumfahrtzentrum',nb:"Romfartssenteret"},[3500,100],['alien','astronaut']],
  ['industry','🏭',{es:'La zona industrial',en:'The industrial area',de:'Das Industriegebiet',nb:"Industriområdet"},[4700,400],['rat','elephant']],
  ['jail','🚔',{es:'La cárcel',en:'The jail',de:'Das Gefängnis',nb:"Fengselet"},[4420,1250],['robber','guard','policedog']],
  ['army','🪖',{es:'La base militar y el portaaviones',en:'The army base and the aircraft carrier',de:'Militärstützpunkt und Flugzeugträger',nb:"Militærbasen og hangarskipet"},[5000,1600],['general','soldier','pilot']]];
const STK_FALLBACK={jellyfish:'🎐',policedog:'🐩',beaver:'🦫',ptera:'🦅',raven:'🐦',blackcat:'🐈',polarbear:'🐻'};
let STK_SEEN=new Set();try{STK_SEEN=new Set(JSON.parse(localStorage.getItem('sl_stkseen')||'[]'));}catch(e){}
/* the town empties the book by itself once it is full (js/city.js bookFull) */
function stkReset(){STK_SEEN=new Set();try{localStorage.setItem('sl_stkseen','[]');}catch(e){}if(activeTab==='stickers')showStickers();}
const stickersNew=()=>window.CITY?[...CITY.FOUND].filter(id=>CITY.ENT[id]&&CITY.ENT[id].animal&&!STK_SEEN.has(id)).length:0;
let stkOK={};
function stkIcon(id){const e=CITY.ENT[id];if(stkOK[e.ic]===undefined)stkOK[e.ic]=typeof emojiOK!=='function'||emojiOK(e.ic);
  return stkOK[e.ic]?e.ic:(STK_FALLBACK[id]||'🐾');}
const STK_ILLUSTRATED=new Set(['babydino','ibex','marmot','woodpecker','stag','dragon','gull','alien',
  'bison','coyote','roadrunner','vulture','lizard','raven','blackcat','rat','spermwhale','squid','anglerfish','chamois']);
const STK_PHOTO_IDS={boar:'wild-boar',polarbear:'polar-bear',arcticfox:'arctic-fox',
  snowyowl:'snowy-owl',panther:'black-panther',bigsnake:'snake',spider:'garden-spider',policedog:'dog',manta:'manta-ray'};
const STK_DINOS=new Set(['brachio','trex','trike','stego','ptera','anky','spino','para']);
function stkPictureSrc(id){
  if(STK_ILLUSTRATED.has(id))return 'art/stickers/'+id+'.webp';
  if(STK_DINOS.has(id))return 'dinos/'+id+'.webp';
  const photo=(PHOTO_PACK.animals||[]).find(animal=>animal.id===(STK_PHOTO_IDS[id]||id));
  return photo?.image||'';
}
function stkPicture(id,size,found){
  const src=found?stkPictureSrc(id):'',cls=size+(found?'':' miss')+(src?' has-art':'');
  return src?`<span class="${cls}"><img src="${src}" alt="" loading="lazy" decoding="async"></span>`:
    `<span class="${cls}">${stkIcon(id)}</span>`;
}
function showStickers(){
  const F=CITY.FOUND,have=CITY.foundN(),tot=CITY.total(),L={de:0,en:1,es:2,nb:3}[lang];
  const round=CITY.round(),done=CITY.done(),left=tot-have;
  $('stkHead').innerHTML={es:`Mi álbum: ${have} de ${tot}`,en:`My stickers: ${have} of ${tot}`,de:`Mein Stickerbuch: ${have} von ${tot}`,nb:`Klistremerkene mine: ${have} av ${tot}`}[lang]
    +(round>1?`<div class="stkRound">${'🏆'.repeat(Math.min(done,5))}${done>5?'×'+done:''} ${{es:'Ronda',en:'Round',de:'Runde',nb:"Runde"}[lang]} ${round}</div>`:'');
  $('stkFill').style.width=(have/tot*100)+'%';
  const book=$('stkBook');book.innerHTML='';$('stkCard').classList.remove('on');
  if(left===0){   // the whole book: a big trophy, and the choice to start again from zero
    const top=document.createElement('div');top.className='stkFull';
    top.innerHTML=`<div class="stkFullCup">🏆</div><div class="stkFullT display">${{es:'¡Álbum completo!',en:'Sticker book complete!',de:'Stickerbuch voll!',nb:"Klistremerkealbumet er fullt!"}[lang]}</div>
      <button id="stkAgain" class="btn">🔄 ${{es:'¡Otra vez desde cero!',en:'Find them all again!',de:'Nochmal alle suchen!',nb:"Finn alle igjen!"}[lang]}</button>`;
    book.appendChild(top);
    top.querySelector('#stkAgain').onclick=()=>{ac();CITY.newRound();STK_SEEN=new Set();try{localStorage.setItem('sl_stkseen','[]');}catch(e){}
      if(typeof fanfare==='function')fanfare();if(typeof rainEmoji==='function')rainEmoji(['🐾','⭐','🦊','🐻','🦉'],26);
      showStickers();
      say({es:`¡Ronda ${CITY.round()}! El álbum está vacío otra vez. Esta vez las pegatinas son de oro. ¡A buscar!`,
           en:`Round ${CITY.round()}! The book is empty again. This time the stickers are gold. Off you go!`,
           de:`Runde ${CITY.round()}! Das Stickerbuch ist wieder leer. Diesmal gibt es goldene Sticker. Los geht's!`,
           nb:`Runde ${CITY.round()}! Albumet er tomt igjen. Nå er klistremerkene av gull. I vei!`}[lang]);};
  }
  else if(left<=10){   // close to the end: say how many, and show where they still hide
    const areas=STK_AREAS.filter(A=>A[4].some(id=>CITY.ENT[id]&&!F.has(id)));
    const tip=document.createElement('div');tip.className='stkLeft';
    tip.innerHTML=`<b>${left===1?{es:'¡Solo falta uno!',en:'Only one left!',de:'Nur noch einer fehlt!',nb:"Bare én igjen!"}[lang]:{es:`¡Solo faltan ${left}!`,en:`Only ${left} left!`,de:`Nur noch ${left} fehlen!`,nb:`Bare ${left} igjen!`}[lang]}</b> `
      +areas.map(A=>`<button class="stkJump">${A[1]}</button>`).join('');
    book.appendChild(tip);
    [...tip.querySelectorAll('.stkJump')].forEach((b,i)=>b.onclick=()=>{ac();const A=areas[i],sec=book.querySelector(`[data-area="${A[0]}"]`);if(sec)sec.scrollIntoView({behavior:'smooth',block:'center'});say(A[2][lang]);});
  }
  for(const [k,ic,name,center,ids] of STK_AREAS){
    const have=ids.filter(id=>F.has(id)).length,sec=document.createElement('div');sec.className='stkArea'+(have===ids.length?' full':'');sec.dataset.area=k;
    sec.innerHTML=`<div class="stkTitle"><span>${ic} ${name[lang]}</span><span class="stkCount">${have===ids.length?'🏆 ':''}${have}/${ids.length}</span></div>`;
    const grid=document.createElement('div');grid.className='stkGrid';
    for(const id of ids){const e=CITY.ENT[id];if(!e)continue;const got=F.has(id),fresh=got&&!STK_SEEN.has(id);
      const b=document.createElement('button');b.className='stk'+(got?' got':' miss')+(got&&round>1?' gold':'')+(fresh?' fresh':'');
      b.innerHTML=`${stkPicture(id,'stkPic',got)}<span class="stkName">${got?e.n[L]:'?'}</span>${fresh?`<span class="stkNew">${{es:'nuevo',en:'new',de:'neu',nb:"ny"}[lang]}</span>`:''}`;
      b.onclick=()=>{ac();stkOpen(id,center,ic,name);};grid.appendChild(b);}
    sec.appendChild(grid);book.appendChild(sec);}
  stkVisitors(book);
  stkMuseum(book);
  // what was new is now seen (the badges stay visible until the book is opened again)
  for(const id of F)STK_SEEN.add(id);try{localStorage.setItem('sl_stkseen',JSON.stringify([...STK_SEEN]));}catch(e){}
  const nw=stickersNew();
  say(left===0?{es:'¡Tu álbum está completo! ¿Quieres buscarlos todos otra vez?',en:'Your sticker book is complete! Do you want to find them all again?',de:'Dein Stickerbuch ist voll! Willst du alle nochmal suchen?',nb:"Klistremerkealbumet ditt er fullt! Vil du finne alle igjen?"}[lang]
    :have&&left<=10?{es:`¡Tienes ${have} pegatinas! Solo faltan ${left}.`,en:`You have ${have} stickers! Only ${left} left.`,de:`Du hast schon ${have} Sticker! Nur noch ${left} fehlen.`,nb:`Du har ${have} klistremerker! Bare ${left} igjen.`}[lang]
    :have?{es:`¡Tienes ${have} pegatinas!`,en:`You have ${have} stickers!`,de:`Du hast schon ${have} Sticker!`,nb:`Du har ${have} klistremerker!`}[lang]
    :{es:'Tu álbum está vacío. ¡Busca animales y personajes en la ciudad!',en:'Your book is empty. Look for animals and people in the town!',de:'Dein Stickerbuch ist noch leer. Suche Tiere und Leute in der Stadt!',nb:"Boka di er tom. Let etter dyr og folk i byen!"}[lang]);
}
/* one language at a time: the card speaks the app language; small flags say the same in another */
const stkLangs=()=>flagLangs();
function stkFlags(text){   // text: {de,en,es} → flag buttons that speak it
  return stkLangs().map(L=>{const b=document.createElement('button');b.type='button';b.className='stkFlag';b.dataset.l=L;b.innerHTML=languageFlag(L);b.setAttribute('aria-label',FLAG_NAME[L]);
    b.onclick=()=>{ac();speakFresh(text[L],L,0.8);};return b;});
}
/* a dinosaur or a treasure from the museum, on the same card as a sticker */
function stkShow(pic,name,text){
  const c=$('stkCard');
  c.innerHTML=`<div class="stkBig"></div><div class="stkBigName"></div><div class="stkLine"></div><div class="stkBtns"><button id="stkSay">🔊</button><button id="stkX">✕</button></div>`;
  const big=c.querySelector('.stkBig');if(typeof pic==='string')big.textContent=pic;else{big.classList.add('stkPicCv');big.appendChild(pic.el);}
  c.querySelector('.stkBigName').textContent=name[lang].charAt(0).toUpperCase()+name[lang].slice(1);c.querySelector('.stkLine').textContent=text[lang]===name[lang]?'':text[lang].replace(name[lang],'').replace(/^[.!\s]+/,'');
  const btns=c.querySelector('.stkBtns');stkFlags(text).forEach(f=>btns.insertBefore(f,$('stkX')));
  c.classList.add('on');if(pic.draw)requestAnimationFrame(pic.draw);
  say(text[lang]);
  $('stkSay').onclick=()=>{ac();say(text[lang]);};
  $('stkX').onclick=()=>{ac();c.classList.remove('on');};
}
function stkOpen(id,center,ic,area){
  const e=CITY.ENT[id],got=CITY.FOUND.has(id),L={de:0,en:1,es:2,nb:3}[lang],c=$('stkCard');
  const name=e.n[L].charAt(0).toUpperCase()+e.n[L].slice(1);
  c.innerHTML=got
    ?`${stkPicture(id,'stkBig',true)}<div class="stkBigName">${name}</div><div class="stkLine">${e.l?e.l[L]:''}</div>
      <div class="stkBtns"><button id="stkSay">🔊</button><button id="stkGo">🔍 ${{es:'Mostrar en la ciudad',en:'Show me in town',de:'In der Stadt zeigen',nb:"Vis meg i byen"}[lang]}</button><button id="stkX">✕</button></div>`
    :`${stkPicture(id,'stkBig',false)}<div class="stkBigName">?</div><div class="stkLine">${{es:'Todavía no lo has encontrado. Busca aquí: ',en:'Not found yet. Look here: ',de:'Noch nicht gefunden. Suche hier: ',nb:"Ikke funnet ennå. Se her: "}[lang]}${ic} ${area[lang]}${CITY.revealTip&&CITY.revealTip(id)?`<br><b>💡 ${CITY.revealTip(id)}</b>`:''}</div>
      <div class="stkBtns"><button id="stkGo">🔍 ${{es:'¡Vamos a buscar!',en:"Let's go and look!",de:'Los, suchen!',nb:"Kom, så leter vi!"}[lang]}</button><button id="stkX">✕</button></div>`;
  c.classList.add('on');
  const words={},IX={de:0,en:1,es:2,nb:3};['de','en','es','nb'].forEach(c=>{const i=IX[c];words[c]=e.l&&e.l[i]?e.l[i]:e.n[i].charAt(0).toUpperCase()+e.n[i].slice(1)+'!';});
  if(got){say(words[lang]);const btns=c.querySelector('.stkBtns');stkFlags(words).forEach(f=>btns.insertBefore(f,$('stkGo')));}
  else say({es:'Todavía no lo has encontrado. Búscalo en: ',en:'You have not found this one yet. Look in: ',de:'Den hast du noch nicht gefunden. Suche hier: ',nb:"Denne har du ikke funnet ennå. Se i: "}[lang]+area[lang]+(CITY.revealTip&&CITY.revealTip(id)?'. '+CITY.revealTip(id):''));
  const s=$('stkSay');if(s)s.onclick=()=>{ac();say(words[lang]);};
  $('stkX').onclick=()=>{ac();c.classList.remove('on');};
  $('stkGo').onclick=()=>{ac();c.classList.remove('on');CITY.showAt(id,center,(STK_AREAS.find(A=>A[4].includes(id))||[])[4]);showTab('city');};
}
/* bonus guests from the town calendar (js/city-events.js): not part of the 100 */
function stkVisitors(book){
  if(typeof VISITOR_LIST==='undefined')return;
  const L={de:0,en:1,es:2,nb:3}[lang],now=visitorsToday(),have=VISITOR_LIST.filter(v=>VISITORS_FOUND.has(v.id)).length;
  const sec=document.createElement('div');sec.className='stkArea stkVisit'+(have===VISITOR_LIST.length?' full':'');sec.dataset.area='visitors';
  sec.innerHTML=`<div class="stkTitle"><span>✨ ${{es:'Visitantes',en:'Visitors',de:'Besucher',nb:'Besøkende'}[lang]}</span><span class="stkCount">${have}/${VISITOR_LIST.length}</span></div>`;
  const grid=document.createElement('div');grid.className='stkGrid';
  const HERE={es:'¡en la ciudad!',en:'in town!',de:'in der Stadt!',nb:'i byen!'};
  VISITOR_LIST.forEach(v=>{const got=VISITORS_FOUND.has(v.id),here=now.includes(v.id),b=document.createElement('button');
    b.className='stk'+(got?' got':' miss')+(here&&!got?' here':'');
    b.innerHTML=`<span class="stkPic${got?'':' miss'}">${v.ic}</span><span class="stkName">${got?v.n[L]:'?'}</span>${here&&!got?`<span class="stkNew">${HERE[lang]}</span>`:''}`;
    b.onclick=()=>{ac();const c=$('stkCard'),name=v.n[L].charAt(0).toUpperCase()+v.n[L].slice(1);
      const hint=here?{es:'¡Ahora mismo está en la ciudad, cerca de la fuente!',en:'It is in town right now, near the fountain!',de:'Gerade ist er in der Stadt, beim Brunnen!',nb:'Akkurat nå er den i byen, ved fontenen!'}[lang]:VISITOR_HINT[v.when][lang];
      c.innerHTML=got?`<span class="stkBig">${v.ic}</span><div class="stkBigName">${name}</div><div class="stkLine">${v.l[L]}</div><div class="stkBtns"><button id="stkSay">🔊</button><button id="stkX">✕</button></div>`
        :`<span class="stkBig miss">${v.ic}</span><div class="stkBigName">?</div><div class="stkLine">${hint}</div><div class="stkBtns">${here?`<button id="stkGo">🔍 ${{es:'¡Vamos a buscar!',en:"Let's go and look!",de:'Los, suchen!',nb:'Kom, så leter vi!'}[lang]}</button>`:''}<button id="stkX">✕</button></div>`;
      c.classList.add('on');say(got?v.l[L]:hint);
      const s=$('stkSay');if(s)s.onclick=()=>{ac();say(v.l[L]);};
      $('stkX').onclick=()=>{ac();c.classList.remove('on');};
      const go=$('stkGo');if(go)go.onclick=()=>{ac();c.classList.remove('on');showTab('city');CITY.visitFocus();};};
    grid.appendChild(b);});
  sec.appendChild(grid);book.appendChild(sec);
}
/* dinosaurs dug up in the prize game, and the little treasures that came with them.
   Same saved lists as before (sl_dinos / sl_treasure); they just live with the other finds. */
function stkMuseum(book){
  const have=DINOS.filter(d=>found.includes(d.k)).length;
  const sec=document.createElement('div');sec.className='stkArea'+(have===DINOS.length?' full':'');
  const title={es:'Museo de dinosaurios',en:'Dinosaur museum',de:'Dino-Museum',nb:"Dinosaurmuseet"}[lang];
  const rd=typeof dinoRound!=='undefined'?dinoRound:1;
  sec.innerHTML=`<div class="stkTitle"><span>🏛️ ${title}${rd>1?` · ${{es:'Ronda',en:'Round',de:'Runde',nb:"Runde"}[lang]} ${rd}`:''}</span><span class="stkCount">${have===DINOS.length?'🏆 ':''}${have}/${DINOS.length}</span></div>`
    +(have===DINOS.length?`<div class="stkLine2">${{es:'¡Museo completo! La próxima excavación empieza una nueva ronda.',en:'Museum complete! The next dig starts a new round.',de:'Museum voll! Beim nächsten Graben beginnt eine neue Runde.',nb:"Museet er fullt! Neste gang du graver, begynner en ny runde."}[lang]}</div>`
      :DINOS.length-have<=5&&have?`<div class="stkLine2">${{es:`¡Solo faltan ${DINOS.length-have} dinosaurios!`,en:`Only ${DINOS.length-have} dinosaurs left!`,de:`Nur noch ${DINOS.length-have} Dinos fehlen!`,nb:`Bare ${DINOS.length-have} dinosaurer igjen!`}[lang]}</div>`:'');
  const grid=document.createElement('div');grid.className='stkDinos';
  DINOS.forEach(d=>{
    const got=found.includes(d.k);
    const b=document.createElement('button');b.type='button';b.className='stkDino'+(got?' got':'')+(got&&rd>1?' gold':'');
    let cn=null;
    if(got){const im=document.createElement('img');im.src=dinoSrc(d.k);im.alt='';im.draggable=false;b.appendChild(im);}
    else{cn=document.createElement('canvas');b.appendChild(cn);}
    const lb=document.createElement('span');lb.className='stkName';
    lb.textContent=got?(d[lang]||d.en)[0].replace(/^(el|la|los|las|the|der|die|das|en|ei|et)\s+/i,''):'?';
    b.appendChild(lb);
    b.onclick=()=>{ac();
      if(got){const im=document.createElement('img');im.src=dinoSrc(d.k);im.alt='';im.className='stkLive';
        const dn=d.nb||d.en;stkShow({el:im},{de:d.de[0],en:d.en[0],es:d.es[0],nb:dn[0]},{de:d.de[0]+'. '+d.de[1],en:d.en[0]+'. '+d.en[1],es:d.es[0]+'. '+d.es[1],nb:dn[0]+'. '+dn[1]});}
      else say({es:'¿Quién será? ¡Sigue excavando!',en:'Who could it be? Keep digging!',de:'Wer das wohl ist? Grab weiter!',nb:"Hvem kan det være? Grav videre!"}[lang]);};
    grid.appendChild(b);
    if(cn)requestAnimationFrame(()=>drawThumb(cn,d,true));
  });
  sec.appendChild(grid);
  const tr=TREASURES.filter(t=>treasure[t.k]);
  if(tr.length){
    const line=document.createElement('div');line.className='stkTreasures';
    line.innerHTML=`<b>${{es:'Tesoros',en:'Treasures',de:'Schätze',nb:"Skatter"}[lang]}:</b> `;
    tr.forEach(t=>{const b=document.createElement('button');b.type='button';b.className='stkTre';
      b.textContent=t.ic+(treasure[t.k]>1?'×'+treasure[t.k]:'');
      b.onclick=()=>{ac();const n={de:t.de.replace(/[!¡]/g,''),en:t.en.replace(/[!¡]/g,''),es:t.es.replace(/[!¡]/g,''),nb:(t.nb||t.en).replace(/[!¡]/g,'')};stkShow(t.ic,n,{de:t.de,en:t.en,es:t.es,nb:t.nb||t.en});};line.appendChild(b);});
    sec.appendChild(line);
  }
  book.appendChild(sec);
}
