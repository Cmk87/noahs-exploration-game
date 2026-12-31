/* =============================================================
   NUMBERS & TIME — counting, more/fewer, finding a number, adding and taking
   away (🔢), and times of day, seasons, the week and the clock (🕐).
   ✍️ opens number tracing (js/trace.js, mode 123).
   Everything is answered by tapping a picture, a number or a clock, so it
   works before he can read. Levels adapt like the other games (sl_skill).
============================================================= */
SKILL_START.nums={es:1,en:1,de:1,nb:1};SKILL_MAX.nums=5;
SKILL_START.time={es:1,en:1,de:1,nb:1};SKILL_MAX.time=3;
const NUM_W={es:['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce'],
  en:['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'],
  de:['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf'],
  nb:['null','en','to','tre','fire','fem','seks','sju','åtte','ni','ti','elleve','tolv']};
const NUM_THINGS=['🍎','⭐','🐟','🦆','🚗','🎈','🐞','🌸','🦖','🍪','🐣','⚽'];
const NUM_TXT={
  count:{es:'¿Cuántos ves?',en:'How many can you see?',de:'Wie viele siehst du?',nb:'Hvor mange ser du?'},
  more:{es:'¿Dónde hay más?',en:'Which side has more?',de:'Wo sind mehr?',nb:'Hvor er det flest?'},
  less:{es:'¿Dónde hay menos?',en:'Which side has fewer?',de:'Wo sind weniger?',nb:'Hvor er det færrest?'},
  find:{es:'Toca el número {n}.',en:'Tap the number {n}.',de:'Tippe auf die Zahl {n}.',nb:'Trykk på tallet {n}.'},
  plus:{es:'{a} y {b}. ¿Cuántos son en total?',en:'{a} and {b}. How many altogether?',de:'{a} und {b}. Wie viele sind das zusammen?',nb:'{a} og {b}. Hvor mange blir det til sammen?'},
  minus:{es:'{a}. Se van {b}. ¿Cuántos quedan?',en:'{a}. {b} go away. How many are left?',de:'{a}. {b} gehen weg. Wie viele bleiben?',nb:'{a}. {b} går sin vei. Hvor mange er igjen?'},
  minus1:{es:'{a}. Se va uno. ¿Cuántos quedan?',en:'{a}. One goes away. How many are left?',de:'{a}. Einer geht weg. Wie viele bleiben?',nb:'{a}. En går sin vei. Hvor mange er igjen?'},
  right:{es:'¡Muy bien!',en:'Well done!',de:'Super!',nb:'Kjempebra!'},
  isMore:{es:'{a} es más que {b}.',en:'{a} is more than {b}.',de:'{a} ist mehr als {b}.',nb:'{a} er mer enn {b}.'},
  isLess:{es:'{b} es menos que {a}.',en:'{b} is less than {a}.',de:'{b} ist weniger als {a}.',nb:'{b} er mindre enn {a}.'},
  modes:{count:{es:'Contar',en:'Count',de:'Zählen',nb:'Telle'},time:{es:'Hora',en:'Time',de:'Zeit',nb:'Tid'},write:{es:'Escribir',en:'Write',de:'Schreiben',nb:'Skrive'}}
};
/* ---- time of day, seasons, clock ---- */
const DAYPARTS=[
  {k:'morning',ic:'🌅',n:{es:'La mañana',en:'Morning',de:'Morgen',nb:'Morgen'},
   q:[{es:'¿Cuándo desayunamos?',en:'When do we eat breakfast?',de:'Wann frühstücken wir?',nb:'Når spiser vi frokost?'},
      {es:'¿Cuándo sale el sol?',en:'When does the sun come up?',de:'Wann geht die Sonne auf?',nb:'Når står sola opp?'}]},
  {k:'noon',ic:'☀️',n:{es:'El mediodía',en:'Midday',de:'Mittag',nb:'Midt på dagen'},
   q:[{es:'¿Cuándo está el sol muy alto en el cielo?',en:'When is the sun high up in the sky?',de:'Wann steht die Sonne ganz hoch am Himmel?',nb:'Når står sola høyt på himmelen?'},
      {es:'¿Cuándo comemos?',en:'When do we eat lunch?',de:'Wann essen wir zu Mittag?',nb:'Når spiser vi lunsj?'}]},
  {k:'evening',ic:'🌇',n:{es:'La tarde',en:'Evening',de:'Abend',nb:'Kveld'},
   q:[{es:'¿Cuándo se pone el sol?',en:'When does the sun go down?',de:'Wann geht die Sonne unter?',nb:'Når går sola ned?'},
      {es:'¿Cuándo se pone el sol y el cielo está rojo?',en:'When does the sun go down and the sky turn red?',de:'Wann geht die Sonne unter und färbt den Himmel rot?',nb:'Når går sola ned og gjør himmelen rød?'}]},
  {k:'night',ic:'🌙',n:{es:'La noche',en:'Night',de:'Nacht',nb:'Natt'},
   q:[{es:'¿Cuándo dormimos y brillan las estrellas?',en:'When is it dark and starry, and we sleep?',de:'Wann schlafen wir, während die Sterne leuchten?',nb:'Når sover vi mens stjernene lyser?'},
      {es:'¿Cuándo está la luna en el cielo?',en:'When is the moon in the sky?',de:'Wann ist der Mond am Himmel?',nb:'Når er månen på himmelen?'}]}];
const SEASONS=[
  {k:'spring',ic:'🌷',n:{es:'La primavera',en:'Spring',de:'Frühling',nb:'Vår'},
   q:[{es:'¿Cuándo salen las primeras flores y los pájaros hacen nidos?',en:'When do the first flowers grow and birds build nests?',de:'Wann wachsen die ersten Blumen und bauen die Vögel Nester?',nb:'Når kommer de første blomstene, og når bygger fuglene reir?'}]},
  {k:'summer',ic:'🏖️',n:{es:'El verano',en:'Summer',de:'Sommer',nb:'Sommer'},
   q:[{es:'¿Cuándo hace mucho calor y vamos a bañarnos?',en:'When is it hot enough to go swimming?',de:'Wann ist es so heiß, dass wir baden gehen?',nb:'Når er det veldig varmt, så vi bader?'}]},
  {k:'autumn',ic:'🍂',n:{es:'El otoño',en:'Autumn',de:'Herbst',nb:'Høst'},
   q:[{es:'¿Cuándo se ponen las hojas de colores y se caen?',en:'When do the leaves turn colourful and fall down?',de:'Wann werden die Blätter bunt und fallen herunter?',nb:'Når blir bladene fargerike og faller ned?'}]},
  {k:'winter',ic:'⛄',n:{es:'El invierno',en:'Winter',de:'Winter',nb:'Vinter'},
   q:[{es:'¿Cuándo nieva y hacemos un muñeco de nieve?',en:'When does it snow so we can build a snowman?',de:'Wann schneit es, sodass wir einen Schneemann bauen können?',nb:'Når snør det, så vi kan lage snømann?'}]}];
const SEASON_NOW={es:'¿Qué estación es ahora?',en:'Which season is it now?',de:'Welche Jahreszeit haben wir jetzt?',nb:'Hvilken årstid er det nå?'};
const seasonNow=d=>{const m=(d||new Date()).getMonth();return m<2||m===11?'winter':m<5?'spring':m<8?'summer':'autumn';};   // northern half of the world
const CLOCK_Q={es:'¿Qué reloj marca {h}?',en:'Which clock says {h}?',de:'Welche Uhr zeigt {h}?',nb:'Finn {h}!'};
function hourWords(h,L){
  if(L==='es')return h===1?'la una':'las '+NUM_W.es[h];
  if(L==='en')return NUM_W.en[h]+' o’clock';
  if(L==='de')return (h===1?'ein':NUM_W.de[h])+' Uhr';
  return 'klokka '+(h===1?'ett':NUM_W.nb[h]);
}
const TODAY_TXT={es:'Hoy es {d}. Mañana es {m}.',en:'Today is {d}. Tomorrow is {m}.',de:'Heute ist {d}. Morgen ist {m}.',nb:'I dag er det {d}. I morgen er det {m}.'};
const TOMORROW_Q={es:'Hoy es {d}. ¿Qué día es mañana?',en:'Today is {d}. Which day is tomorrow?',de:'Heute ist {d}. Welcher Tag ist morgen?',nb:'I dag er det {d}. Hvilken dag er det i morgen?'};
const NLOC={es:'es-ES',en:'en-GB',de:'de-DE',nb:'nb-NO'};
const dayName=(d,L,len)=>d.toLocaleDateString(NLOC[L],{weekday:len||'long'});

let numMode='count',NR=null,numT=0,numWeekSaid='';
const numSay=t=>say(t);
/* run fn once the voice has finished (and at least minMs have passed), so nothing gets cut off mid-sentence.
   Gives up waiting after 14 s in case a browser never reports the end. */
function numAfterVoice(fn,minMs){const t0=Date.now();
  const tick=()=>{const el=Date.now()-t0;if(el<(minMs||0)||(el<14000&&typeof voiceBusy==='function'&&voiceBusy())){numT=setTimeout(tick,200);return;}fn();};
  clearTimeout(numT);numT=setTimeout(tick,450);}
const numFill=(s,o)=>s.replace(/\{(\w)\}/g,(_,k)=>o[k]);
const numWord=n=>NUM_W[lang][n];

function buildNumModes(){
  const box=$('numModes');box.innerHTML='';
  [['count','🔢'],['time','🕐'],['write','✍️']].forEach(([k,ic])=>{
    const b=document.createElement('button');b.type='button';b.className='seg'+(numMode===k?' on':'');
    b.textContent=ic+' '+NUM_TXT.modes[k][lang];
    b.onclick=()=>{ac();if(k==='write'){showTab('trace',{traceMode:'123'});return;}numMode=k;buildNumModes();numRound();};
    box.appendChild(b);});
}
function showNums(){
  /* in the daily adventure it is always counting */
  if(typeof advCur==='function'){const st=advCur();if(st&&st.tab==='nums'&&ADV.started)numMode='count';}
  buildNumModes();numRound();
}
function numClear(){clearTimeout(numT);$('numStage').innerHTML='';$('numGrid').innerHTML='';$('numGrid').className='';}
function numRound(){
  numClear();
  if(numMode==='time')return numTimeRound();
  const L=level('nums',5);$('numLevel').textContent='🔢 '+L;
  const r=Math.random();
  if(L>=5&&r<0.3)return numMinusRound(L);
  if(L>=4&&r<0.35)return numPlusRound(L);
  if(L>=3&&r<0.25)return numFindRound(L);
  if(L>=2&&r<0.3)return numCompareRound(L);
  numCountRound(L);
}
/* objects in rows of five, so a group can be seen at a glance */
function numPile(n,thing,cls){
  const p=document.createElement('div');p.className='numPile'+(cls?' '+cls:'');
  for(let i=0;i<n;i++){const s=document.createElement('span');s.className='numObj';s.textContent=thing;s.style.animationDelay=(i*0.06)+'s';p.appendChild(s);
    if(i%5===4&&i<n-1)p.appendChild(document.createElement('br'));}
  return p;
}
function numOptions(answer,max,k){
  const set=new Set([answer]);let guard=0;
  while(set.size<k&&guard++<99){const d=Math.max(1,Math.min(max,answer+Math.round((Math.random()-0.5)*6)));set.add(d);}
  for(let x=1;set.size<k;x++)set.add(x);
  return shuffle([...set]);
}
function numDigits(opts,answer,onRight,speakLabel){
  const g=$('numGrid');g.className='numDigits n'+opts.length;
  opts.forEach((n,i)=>{const b=document.createElement('button');b.type='button';b.className='numDigit';b.textContent=n;b.style.animationDelay=(i*0.05)+'s';
    b.setAttribute('aria-label',numWord(n));b.dataset.ok=n===answer?'1':'';b.onclick=()=>numPick(n===answer,b,onRight,speakLabel);g.appendChild(b);});
}
function numAsk(text){text=text.charAt(0).toUpperCase()+text.slice(1);NR.q=text;$('numQ').textContent=text;numT=setTimeout(()=>{if(activeTab==='nums')numSay(text);},350);}
function numCountRound(L){
  const max=L===1?5:L===2?7:10,n=1+Math.floor(Math.random()*max),thing=pick(NUM_THINGS);
  NR={kind:'count',n,miss:0,done:false,key:'count'+n};
  $('numStage').appendChild(numPile(n,thing));
  numDigits(numOptions(n,max,L>=3?4:3),n,()=>countAloud(n),String(n));
  numAsk(NUM_TXT.count[lang]);
}
/* after the right answer: count them out loud, one at a time */
function countAloud(n){
  const objs=[...document.querySelectorAll('#numStage .numObj')].slice(0,n);
  say(Array.from({length:n},(_,i)=>numWord(i+1)).join(', ')+'!');
  objs.forEach((o,i)=>setTimeout(()=>o.classList.add('lit'),i*520+150));
  return n*520+900;
}
function numCompareRound(L){
  const big=L>=4?2+Math.floor(Math.random()*7):3+Math.floor(Math.random()*5),gap=L>=4?1+Math.floor(Math.random()*2):2+Math.floor(Math.random()*2);
  const small=Math.max(1,big-gap),askMore=L<4||Math.random()<0.6,leftBig=Math.random()<0.5,thing=pick(NUM_THINGS);
  NR={kind:'compare',miss:0,done:false,key:askMore?'more':'less'};
  const g=$('numGrid');g.className='numSides';
  [leftBig?big:small,leftBig?small:big].forEach(n=>{const b=document.createElement('button');b.type='button';b.className='numSide';b.appendChild(numPile(n,thing));
    const ok=askMore?n===big:n===small;b.setAttribute('aria-label',numWord(n));b.dataset.ok=ok?'1':'';
    b.onclick=()=>numPick(ok,b,()=>{const t=NUM_TXT[askMore?'isMore':'isLess'][lang].replace('{a}',numWord(big)).replace('{b}',numWord(small));say(t.charAt(0).toUpperCase()+t.slice(1));return 2200;},String(n));g.appendChild(b);});
  numAsk(NUM_TXT[askMore?'more':'less'][lang]);
}
function numFindRound(L){
  const n=1+Math.floor(Math.random()*10);
  NR={kind:'find',n,miss:0,done:false,key:'find'+n};
  $('numStage').innerHTML=`<div class="numBigQ">🔍</div>`;
  numDigits(numOptions(n,10,6),n,null,String(n));
  numAsk(numFill(NUM_TXT.find[lang],{n:numWord(n)}));
}
/* the sum written big above the objects: "5 − 2 = ?", and the answer fills in when it is right */
function numSum(a,op,b){const d=document.createElement('div');d.className='numSum';d.innerHTML=`<b>${a}</b><i>${op}</i><b class="numSumB">${b}</b><i>=</i><b class="numSumQ">?</b>`;return d;}
function numSumDone(n){const q=document.querySelector('#numStage .numSumQ');if(q){q.textContent=n;q.classList.add('ok');}}
function numPlusRound(L){
  const total=2+Math.floor(Math.random()*(L>=5?9:4)),a=1+Math.floor(Math.random()*(total-1)),b=total-a,thing=pick(NUM_THINGS);
  NR={kind:'plus',n:total,miss:0,done:false,key:a+'+'+b};
  const st=$('numStage');st.appendChild(numSum(a,'+',b));st.appendChild(numPile(a,thing));st.insertAdjacentHTML('beforeend','<span class="numSign">+</span>');st.appendChild(numPile(b,thing));
  numDigits(numOptions(total,10,L>=5?4:3),total,()=>{numSumDone(total);return countAloud(total);},a+' + '+b);
  numAsk(numFill(NUM_TXT.plus[lang],{a:numWord(a),b:numWord(b)}));
}
function numMinusRound(L){
  const a=3+Math.floor(Math.random()*7),b=1+Math.floor(Math.random()*Math.min(4,a-1)),left=a-b,thing=pick(NUM_THINGS);
  NR={kind:'minus',n:left,miss:0,done:false,key:a+'-'+b};
  const st=$('numStage');st.appendChild(numSum(a,'−',b));st.appendChild(numPile(a,thing,'minus'));
  numDigits(numOptions(left,10,4),left,()=>{numSumDone(left);return countAloud(left);},a+' − '+b);
  numAsk(numFill(NUM_TXT[b===1?'minus1':'minus'][lang],{a:numWord(a),b:numWord(b)}));
  /* the ones that go away get a red cross and slide off, one by one, while "… go away" is said;
     a faint ghost stays behind so it is clear where they were, and only the bright ones are counted */
  const objs=[...document.querySelectorAll('#numStage .numObj')].slice(a-b);
  objs.forEach(o=>{o.innerHTML=`<span class="e">${o.textContent}</span>`;o.classList.add('leaving');});
  setTimeout(()=>{const bb=document.querySelector('#numStage .numSumB');if(bb)bb.classList.add('hot');},1100);
  objs.forEach((o,k)=>setTimeout(()=>{if(NR&&NR.kind==='minus')o.classList.add('gone');},1700+k*450));
}
function numPick(ok,el,onRight,label){
  ac();if(!NR||NR.done)return;
  if(ok){
    NR.done=true;el.classList.add('right');bigWin();
    const mode=numMode==='time'?'time':'nums';
    award(NR.miss);practice(mode,NR.key,label,NR.miss===0);
    levelFx($('numLevel'),adapt(mode,SKILL_MAX[mode],NR.miss===0));
    let wait=1800;
    if(onRight)wait=Math.max(wait,onRight()||0);else say(NUM_TXT.right[lang]);
    numAfterVoice(()=>{numT=setTimeout(()=>{if(activeTab==='nums')numRound();},700);},wait);
  }else{
    NR.miss++;nope();el.classList.add('wrong');setTimeout(()=>el.classList.remove('wrong'),450);
    if(NR.kind==='count'||NR.kind==='plus'||NR.kind==='minus'){if(NR.miss>=2)countHint();}
    setTimeout(()=>{if(activeTab==='nums'&&NR&&!NR.done)numSay(NR.q);},500);
    if(NR.miss>=3)[...document.querySelectorAll('#numGrid button,.numWeek .numDay')].forEach(b=>{if(b.dataset.ok==='1')b.classList.add('hint');});
  }
}
/* a gentle hint: the objects light up one by one, silently, so they can be counted */
function countHint(){
  const objs=[...document.querySelectorAll('#numStage .numObj:not(.gone)')];
  objs.forEach((o,i)=>setTimeout(()=>{o.classList.add('lit');setTimeout(()=>o.classList.remove('lit'),500);},i*380));
}

/* ---------------- 🕐 time ---------------- */
function weekStrip(){
  const now=new Date(),mon=new Date(now);mon.setDate(now.getDate()-((now.getDay()+6)%7));
  const strip=document.createElement('div');strip.className='numWeek';
  for(let i=0;i<7;i++){const d=new Date(mon);d.setDate(mon.getDate()+i);const b=document.createElement('button');b.type='button';
    b.className='numDay d'+i+(d.toDateString()===now.toDateString()?' today':'');b.textContent=dayName(d,lang,'short');
    b.dataset.i=i;b.onclick=()=>{ac();if(NR&&NR.kind==='tomorrow'&&!NR.done){numPick(b.dataset.ok==='1',b,()=>{say(NR.line);return 2600;},dayName(d,lang));return;}
      say(dayName(d,lang));if(NR&&NR.kind==='week')numWeekNext();};strip.appendChild(b);}
  return strip;
}
function numTimeRound(){
  const L=level('time',3);$('numLevel').textContent='🕐 '+L;
  /* once a day per language: what day it is today and tomorrow */
  const now=new Date(),tm=new Date(now);tm.setDate(now.getDate()+1);
  const todayLine=numFill(TODAY_TXT[lang],{d:dayName(now,lang),m:dayName(tm,lang)});
  const tag=today()+lang;
  if(numWeekSaid!==tag){numWeekSaid=tag;$('numStage').appendChild(weekStrip());   // the week only goes with "today is …", not with the clock or season questions
    NR={kind:'week',done:true,q:todayLine};$('numQ').textContent=todayLine;numT=setTimeout(()=>{if(activeTab==='nums'){say(todayLine);numWeekNext();}},350);return;}
  const r=Math.random();
  if(r<0.15)return numTomorrowRound();
  if(L>=2&&r<0.35)return numClockRound();
  if(r<0.6||L===1&&r<0.7)return numPickRound(DAYPARTS,'daypart');
  if(L>=2&&r<0.72)return numSeasonNowRound();
  numPickRound(SEASONS,'season');
}
/* after "today is …": move on only once the voice is quiet and the days have not been tapped for a while */
function numWeekNext(){numAfterVoice(()=>{numT=setTimeout(()=>{if(activeTab==='nums'&&numMode==='time'&&NR&&NR.kind==='week')numRound();},2500);},1500);}
/* which day is tomorrow? today is marked with a star, he taps the next day */
function numTomorrowRound(){
  const now=new Date(),tm=new Date(now);tm.setDate(now.getDate()+1);
  const strip=weekStrip(),ti=(tm.getDay()+6)%7;strip.classList.add('big');$('numStage').appendChild(strip);
  strip.querySelectorAll('.numDay').forEach(b=>{b.dataset.ok=+b.dataset.i===ti?'1':'';if(b.classList.contains('today'))b.insertAdjacentHTML('afterbegin','<span class="numStar">⭐</span>');});
  NR={kind:'tomorrow',miss:0,done:false,key:'tomorrow',line:numFill(TODAY_TXT[lang],{d:dayName(now,lang),m:dayName(tm,lang)})};
  numAsk(numFill(TOMORROW_Q[lang],{d:dayName(now,lang)}));
}
function picCards(list,answerK,onLabel){
  const g=$('numGrid');g.className='numPics';
  list.forEach((it,i)=>{const b=document.createElement('button');b.type='button';b.className='numPic';b.style.animationDelay=(i*0.05)+'s';
    b.innerHTML=`<span class="numPicIc">${it.ic}</span><span class="numPicN">${it.n[lang]}</span>`;b.dataset.ok=it.k===answerK?'1':'';
    b.onclick=()=>numPick(it.k===answerK,b,()=>{say(it.n[lang]+'!');return 1400;},it.n[lang]);g.appendChild(b);});
}
function numPickRound(list,kind){
  const it=pick(list),q=pick(it.q);
  NR={kind,miss:0,done:false,key:kind+':'+it.k};
  picCards(list,it.k);
  numAsk(q[lang]);
}
function numSeasonNowRound(){
  const k=seasonNow();NR={kind:'season',miss:0,done:false,key:'season:now'};
  picCards(SEASONS,k);numAsk(SEASON_NOW[lang]);
}
function clockSVG(h){
  const a=h%12*30*Math.PI/180,hx=50+Math.sin(a)*22,hy=50-Math.cos(a)*22;
  let ticks='';for(let i=0;i<12;i++){const t=i*30*Math.PI/180;ticks+=`<line x1="${50+Math.sin(t)*38}" y1="${50-Math.cos(t)*38}" x2="${50+Math.sin(t)*43}" y2="${50-Math.cos(t)*43}" stroke="#05060F" stroke-width="${i%3?2:4}" stroke-linecap="round"/>`;}
  let nums='';[12,3,6,9].forEach(n=>{const t=n%12*30*Math.PI/180;nums+=`<text x="${50+Math.sin(t)*30}" y="${50-Math.cos(t)*30+5}" font-size="13" font-weight="800" text-anchor="middle" fill="#05060F">${n}</text>`;});
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#05060F" stroke-width="5"/>${ticks}${nums}
    <line x1="50" y1="50" x2="50" y2="14" stroke="#2F7FE0" stroke-width="4" stroke-linecap="round"/>
    <line x1="50" y1="50" x2="${hx}" y2="${hy}" stroke="#E8445A" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="50" r="4.5" fill="#05060F"/></svg>`;
}
function numClockRound(){
  const h=1+Math.floor(Math.random()*12),opts=new Set([h]);
  while(opts.size<3)opts.add(1+Math.floor(Math.random()*12));
  NR={kind:'clock',miss:0,done:false,key:'clock'+h};
  const g=$('numGrid');g.className='numClocks';
  shuffle([...opts]).forEach((x,i)=>{const b=document.createElement('button');b.type='button';b.className='numClock';b.style.animationDelay=(i*0.05)+'s';
    b.innerHTML=clockSVG(x);b.dataset.ok=x===h?'1':'';b.setAttribute('aria-label',hourWords(x,lang));
    b.onclick=()=>numPick(x===h,b,()=>{say(hourWords(h,lang)+'!');return 1400;},hourWords(h,lang));g.appendChild(b);});
  numAsk(numFill(CLOCK_Q[lang],{h:hourWords(h,lang)}));
}
$('numAgain').onclick=()=>{ac();if(NR&&NR.q)numSay(NR.q);else if(numMode==='time')numRound();};
