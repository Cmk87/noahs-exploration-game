/* =============================================================
   TOWN EVENTS — the town follows the calendar.
   - Seasons: snow falls in winter, leaves in autumn, petals in spring.
   - Visitors: one special guest floats around the town square for a while and can be
     collected as a bonus sticker (the "✨ Visitors" page of the sticker book). They do not
     count towards the 100, so the book can still be finished.
       · every week another rare visitor (unicorn, dragon, flamingo, kangaroo, peacock, sloth)
       · winter: a penguin · around Easter: the Easter bunny · Halloween: a pumpkin
       · on the child's birthday (⚙ → name): a birthday cake, and balloons in the town
   Found visitors are saved in sl_visitors (merged by union in family sync).
============================================================= */
const VISITOR_LIST=[
  {id:'v_unicorn',ic:'🦄',when:'week',n:['das Einhorn','the unicorn','el unicornio','enhjørningen'],
   l:['Ein Einhorn! Es glitzert und funkelt. Es kommt nur ganz selten vorbei!','A unicorn! It sparkles and shines. It only visits very rarely!','¡Un unicornio! Brilla y centellea. ¡Viene muy pocas veces!','En enhjørning! Den glitrer og skinner. Den kommer bare innom veldig sjelden!']},
  {id:'v_dragon',ic:'🐉',when:'week',n:['der kleine Drache','the little dragon','el dragoncito','den lille dragen'],
   l:['Ein kleiner Drache! Er pustet Rauchringe in die Luft. Puff, puff!','A little dragon! It blows smoke rings into the air. Puff, puff!','¡Un dragoncito! Echa anillos de humo al aire. ¡Puf, puf!','En liten drage! Den blåser røykringer opp i lufta. Puff, puff!']},
  {id:'v_flamingo',ic:'🦩',when:'week',n:['der Flamingo','the flamingo','el flamenco','flamingoen'],
   l:['Ein Flamingo! Er steht auf einem Bein. Kannst du das auch?','A flamingo! It stands on one leg. Can you do that too?','¡Un flamenco! Se sostiene sobre una pata. ¿Tú también puedes?','En flamingo! Den står på ett bein. Klarer du det også?']},
  {id:'v_kangaroo',ic:'🦘',when:'week',n:['das Känguru','the kangaroo','el canguro','kenguruen'],
   l:['Ein Känguru! Es hüpft und hat ein Baby im Beutel. Hopp, hopp!','A kangaroo! It hops and has a baby in its pouch. Hop, hop!','¡Un canguro! Salta y lleva un bebé en la bolsa. ¡Hop, hop!','En kenguru! Den hopper og har en baby i pungen. Hopp, hopp!']},
  {id:'v_peacock',ic:'🦚',when:'week',n:['der Pfau','the peacock','el pavo real','påfuglen'],
   l:['Ein Pfau! Er schlägt ein Rad mit bunten Federn. Wie schön!','A peacock! It spreads its colourful feathers like a fan. How pretty!','¡Un pavo real! Abre su cola de plumas de colores. ¡Qué bonito!','En påfugl! Den slår ut de fargerike fjærene sine. Så fint!']},
  {id:'v_sloth',ic:'🦥',when:'week',n:['das Faultier','the sloth','el perezoso','dovendyret'],
   l:['Ein Faultier! Es ist ganz, ganz langsam... und gähnt. Aaah!','A sloth! It is very, very slow... and it yawns. Aaah!','¡Un perezoso! Es muy, muy lento... y bosteza. ¡Aaah!','Et dovendyr! Det beveger seg veldig, veldig sakte... og gjesper. Aaah!']},
  {id:'v_penguin',ic:'🐧',when:'winter',n:['der Winter-Pinguin','the winter penguin','el pingüino de invierno','vinterpingvinen'],
   l:['Ein Pinguin! Er kommt nur im Winter, wenn es schneit. Er watschelt so lustig!','A penguin! It only comes in winter when it snows. It waddles so funnily!','¡Un pingüino! Solo viene en invierno, cuando nieva. ¡Camina muy gracioso!','En pingvin! Den kommer bare om vinteren når det snør. Den vagger så morsomt!']},
  {id:'v_bunny',ic:'🐰',when:'easter',n:['der Osterhase','the Easter bunny','el conejo de Pascua','påskeharen'],
   l:['Der Osterhase! Er hat bunte Eier dabei. Er kommt nur zu Ostern!','The Easter bunny! It has colourful eggs with it. It only comes at Easter!','¡El conejo de Pascua! Trae huevos de colores. ¡Solo viene en Pascua!','Påskeharen! Den har med seg fargerike egg. Den kommer bare til påske!']},
  {id:'v_pumpkin',ic:'🎃',when:'halloween',n:['der Kürbisgeist','the pumpkin ghost','el fantasma calabaza','gresskarspøkelset'],
   l:['Der Kürbisgeist! Huhuu! Er kommt nur zu Halloween.','The pumpkin ghost! Boooo! It only comes at Halloween.','¡El fantasma calabaza! ¡Buuuh! Solo viene en Halloween.','Gresskarspøkelset! Bøøø! Det kommer bare til Halloween.']},
  {id:'v_cake',ic:'🎂',when:'birthday',n:['der Geburtstagskuchen','the birthday cake','la tarta de cumpleaños','bursdagskaken'],
   l:['Ein Geburtstagskuchen! Alles Gute zum Geburtstag!','A birthday cake! Happy birthday!','¡Una tarta de cumpleaños! ¡Feliz cumpleaños!','En bursdagskake! Gratulerer med dagen!']}
];
const VISITOR_HINT={week:{es:'Viene de visita alguna semana.',en:'Visits the town some weeks.',de:'Kommt manche Wochen zu Besuch.',nb:'Kommer på besøk noen uker.'},
  winter:{es:'Viene en invierno.',en:'Comes in winter.',de:'Kommt im Winter.',nb:'Kommer om vinteren.'},
  easter:{es:'Viene en Pascua.',en:'Comes at Easter.',de:'Kommt zu Ostern.',nb:'Kommer til påske.'},
  halloween:{es:'Viene en Halloween.',en:'Comes at Halloween.',de:'Kommt zu Halloween.',nb:'Kommer til Halloween.'},
  birthday:{es:'Viene en tu cumpleaños.',en:'Comes on your birthday.',de:'Kommt an deinem Geburtstag.',nb:'Kommer på bursdagen din.'}};
let VISITORS_FOUND=new Set();
try{VISITORS_FOUND=new Set(JSON.parse(localStorage.getItem('sl_visitors')||'[]'));}catch(e){}
function visitorsSave(){try{localStorage.setItem('sl_visitors',JSON.stringify([...VISITORS_FOUND]));}catch(e){}}
/* the child's birthday, "MM-DD", set in the parent section */
function birthdayToday(d){d=d||new Date();let b='';try{b=localStorage.getItem('sl_bday')||'';}catch(e){}
  if(!b)return false;const y=d.getFullYear();
  if(b==='02-29'&&!(y%4===0&&(y%100!==0||y%400===0)))b='02-28';   // a leap-day birthday is celebrated on 28 February in other years
  return b===String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
/* Easter Sunday (Gregorian, anonymous algorithm) */
function easterDay(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),
  h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=(h+l-7*m+114)%31+1;
  return new Date(y,mo-1,da);}
const townSeason=d=>{const m=(d||new Date()).getMonth();return m<2||m===11?'winter':m<5?'spring':m<8?'summer':'autumn';};
function weekNo(d){const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const day=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-day);
  const y0=new Date(Date.UTC(t.getUTCFullYear(),0,1));return Math.ceil(((t-y0)/864e5+1)/7);}
/* who is in town today: the special ones first, otherwise this week's rare visitor */
function visitorsToday(d){
  d=d||new Date();const out=[];
  if(birthdayToday(d))out.push('v_cake');
  const e=easterDay(d.getFullYear()),de=Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate())-e)/864e5);
  if(de>=-14&&de<=7)out.push('v_bunny');
  if(d.getMonth()===9&&d.getDate()>=18||d.getMonth()===10&&d.getDate()<=2)out.push('v_pumpkin');
  if(townSeason(d)==='winter')out.push('v_penguin');
  const weekly=VISITOR_LIST.filter(v=>v.when==='week');
  out.push(weekly[weekNo(d)%weekly.length].id);
  return out.slice(0,2);
}
function cityEvents(K){
const {ent,hit,later,burst,textP,SND,li,ST,TAP,VIEW,TAU,g}=K;
VISITOR_LIST.forEach(v=>ent(v.id,v.ic,v.n,v.l,{visitor:1}));
const FOUND_SAY=['Ein neuer Besucher-Sticker!','A new visitor sticker!','¡Una pegatina de visitante nueva!','Et nytt besøksklistremerke!'];
const BYE=['Schon gesammelt!','Already in your book!','¡Ya la tienes!','Allerede i boka!'];
let TODAY=visitorsToday(),dayKey=new Date().toDateString(),pop={},PARTY=birthdayToday(),partyAt=0;
/* a visitor floats in a lazy loop around the town square; the second one on the other side */
const SPOTS=[[385,560,120,46],[560,760,100,40]];
const vpos=(i,T)=>{const [cx,cy,rx,ry]=SPOTS[i%SPOTS.length],a=T*0.25+i*Math.PI;return {x:cx+Math.cos(a)*rx,y:cy+Math.sin(a)*ry,bob:Math.sin(T*2.2+i)*5};};
K.UPDATE.push(()=>{const k=new Date().toDateString();if(k!==dayKey){dayKey=k;TODAY=visitorsToday();}
  if(ST.T-partyAt>2){partyAt=ST.T;const p=birthdayToday();if(p!==PARTY){PARTY=p;TODAY=visitorsToday();}}});   // the birthday may be set while the town is open
K.DYN.push(L=>{TODAY.forEach((id,i)=>{const T=ST.T,p=vpos(i,T),got=VISITORS_FOUND.has(id),e=K.ENT[id];
  L.push({y:p.y+30,f:()=>{const s=pop[id]&&T-pop[id]<0.6?1+Math.sin((T-pop[id])/0.6*Math.PI)*0.4:1,x=p.x,y=p.y+p.bob;
    g.save();
    // a soft glow that tells "something special"
    const gl=g.createRadialGradient(x,y-18,4,x,y-18,40);gl.addColorStop(0,got?'rgba(255,255,255,.35)':'rgba(255,230,120,.75)');gl.addColorStop(1,'rgba(255,230,120,0)');
    g.fillStyle=gl;g.beginPath();g.arc(x,y-18,40,0,TAU);g.fill();
    g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(p.x,p.y+12,16,5,0,0,TAU);g.fill();
    g.font=`${Math.round(36*s)}px system-ui,"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;g.textAlign='center';g.textBaseline='middle';
    g.fillStyle='#000';g.globalAlpha=1;g.fillText(e.ic,x,y-18);   // colour emoji take the alpha of fillStyle
    if(!got){for(let k=0;k<3;k++){const a=T*2+k*TAU/3,r=26;g.fillStyle='#FFF6B0';g.globalAlpha=0.5+0.5*Math.sin(T*5+k);
      g.font='12px system-ui,sans-serif';g.fillText('✦',x+Math.cos(a)*r,y-18+Math.sin(a)*r);}g.globalAlpha=1;}
    g.restore();
    hit(id,x-24,y-42,x+24,y+6,{moving:1,small:1});}});});});
VISITOR_LIST.forEach(v=>{TAP[v.id]=(ref,x,y)=>{
  pop[v.id]=ST.T;const L=li(),e=K.ENT[v.id];
  if(VISITORS_FOUND.has(v.id))return e.l[L]+' '+BYE[L];
  VISITORS_FOUND.add(v.id);visitorsSave();
  burst(x,y-20,'star',22,'#FFD23F',1.2);SND.yay();
  if(typeof addPower==='function')addPower(2);
  if(typeof logDay==='function'){const d=logDay();d.stk=(d.stk||0)+1;logSave();}
  return e.l[L]+' '+FOUND_SAY[L];};});

/* ---- falling snow, leaves or petals over whatever is on screen ---- */
const N=46,seed=i=>{const s=Math.sin(i*127.1)*43758.5453;return s-Math.floor(s);};
K.TOP.push(()=>{
  const season=townSeason(),party=PARTY;if(season==='summer'&&!party)return;
  const T=ST.T,x0=VIEW[0],y0=VIEW[1],w=VIEW[2]-VIEW[0],h=VIEW[3]-VIEW[1];if(w<=0||h<=0)return;
  g.save();
  for(let i=0;i<N;i++){const a=seed(i),b=seed(i+99),sp=0.5+seed(i+7)*0.8;
    const fy=(b*h+T*(season==='winter'?38:26)*sp)%h,fx=(a*w+Math.sin(T*0.8*sp+i)*18+(season==='winter'?0:T*12*sp))%w;
    const x=x0+(fx+w)%w,y=y0+fy;
    if(party&&(season==='summer'||i%3===0)){g.fillStyle=['#FF5A7A','#FFD23F','#4FC3F7','#6FD86A'][i%4];g.fillRect(x,y,5,8);continue;}   // confetti
    if(season==='winter'){g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(x,y,2+seed(i+3)*2.2,0,TAU);g.fill();}
    else if(season==='autumn'){g.save();g.translate(x,y);g.rotate(T*sp+i);g.fillStyle=['#E8742A','#C9452B','#E8B12A'][i%3];g.beginPath();g.ellipse(0,0,6,3,0,0,TAU);g.fill();g.restore();}
    else{g.save();g.translate(x,y);g.rotate(T*sp*0.7+i);g.fillStyle=['#FFC6DA','#FFFFFF','#FFB3C9'][i%3];g.beginPath();g.ellipse(0,0,4,2.4,0,0,TAU);g.fill();g.restore();}}
  g.restore();});

/* ---- birthday: a bunch of balloons at the fountain ---- */
K.DYN.push(L=>{if(!PARTY)return;const T=ST.T;
  L.push({y:700,f:()=>{const bx=455,by=600;
    ['#FF5A7A','#FFD23F','#4FC3F7','#6FD86A','#B58CFF'].forEach((c,i)=>{const x=bx+(i-2)*16+Math.sin(T*1.3+i)*4,y=by-70-(i%2)*14+Math.sin(T*1.7+i)*3;
      g.strokeStyle='rgba(60,60,60,.6)';g.lineWidth=1;g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo((x+bx)/2,(y+by)/2+10,x,y+12);g.stroke();
      g.fillStyle=c;g.beginPath();g.ellipse(x,y,11,13,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(x-4,y-5,3,4,0,0,TAU);g.fill();});
  }});});
}
