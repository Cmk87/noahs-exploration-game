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
const {ent,hit,later,burst,textP,SND,swp,li,ST,TAP,VIEW,TAU,g}=K;
VISITOR_LIST.forEach(v=>ent(v.id,v.ic,v.n,v.l,{visitor:1}));
const FOUND_SAY=['Ein neuer Besucher-Sticker!','A new visitor sticker!','¡Una pegatina de visitante nueva!','Et nytt besøksklistremerke!'];
const BYE=['Schon gesammelt!','Already in your book!','¡Ya la tienes!','Allerede i boka!'];
let TODAY=visitorsToday(),dayKey=new Date().toDateString(),pop={},PARTY=birthdayToday(),partyAt=0;
window.cityVisitors=ids=>{if(ids)TODAY=ids;return TODAY;};   // for tests: who is in town
/* Each visitor moves the way it would: the kangaroo and the bunny hop round the town square, the peacock, the unicorn
   and the penguin walk (the penguin waddles), the dragon and the pumpkin ghost fly, the flamingo stands in the river,
   the sloth hangs from a branch in the jungle, and the cake stays on the square. The second visitor of a day uses the
   other side of the square. */
const SPOTS=[[385,560,120,46],[560,760,100,40]];
const MOVE={v_sloth:'hang',v_flamingo:'wade',v_kangaroo:'hop',v_bunny:'hop',v_peacock:'walk',v_unicorn:'walk',v_penguin:'waddle',v_dragon:'fly',v_pumpkin:'fly',v_cake:'stand'};
const SLOTH_AT=[2598,604],FLAMINGO_AT=[817,600];   // a branch of the jungle tree over the stream; the river east of the post office
function vpos(i,T,id){const m=MOVE[id]||'walk';
  if(m==='hang')return {x:SLOTH_AT[0],y:SLOTH_AT[1]+40,bob:0,rot:Math.sin(T*0.6)*0.18,m};
  if(m==='wade')return {x:FLAMINGO_AT[0],y:FLAMINGO_AT[1],bob:Math.sin(T*0.8)>0.92?-3:0,rot:0,m};
  const [cx,cy,rx,ry]=SPOTS[i%SPOTS.length],sp=m==='waddle'?0.12:m==='hop'?0.3:0.18;
  if(m==='stand')return {x:cx,y:cy,bob:0,rot:0,m};
  const a=T*sp+i*Math.PI,x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry,flip=-Math.sin(a)>0?-1:1;   // facing the way it goes
  const bob=m==='fly'?-26+Math.sin(T*2.2+i)*7:m==='hop'?-Math.abs(Math.sin(T*5+i))*(id==='v_bunny'?9:16):0;
  return {x,y,bob,rot:m==='waddle'?Math.sin(T*6)*0.14:m==='walk'?Math.sin(T*7)*0.04:0,flip,m};}
K.UPDATE.push(()=>{const k=new Date().toDateString();if(k!==dayKey){dayKey=k;TODAY=visitorsToday();}
  if(ST.T-partyAt>2){partyAt=ST.T;const p=birthdayToday();if(p!==PARTY){PARTY=p;TODAY=visitorsToday();}}});   // the birthday may be set while the town is open
K.DYN.push(L=>{TODAY.forEach((id,i)=>{const T=ST.T,p=vpos(i,T,id),got=VISITORS_FOUND.has(id),e=K.ENT[id];
  L.push({y:p.y+30,f:()=>{const s=pop[id]&&T-pop[id]<0.6?1+Math.sin((T-pop[id])/0.6*Math.PI)*0.4:1,x=p.x,y=p.y+p.bob;
    g.save();
    // a soft glow that tells "something special"
    const gl=g.createRadialGradient(x,y-18,4,x,y-18,40);gl.addColorStop(0,got?'rgba(255,255,255,.35)':'rgba(255,230,120,.75)');gl.addColorStop(1,'rgba(255,230,120,0)');
    g.fillStyle=gl;g.beginPath();g.arc(x,y-18,40,0,TAU);g.fill();
    if(p.m==='hang'){const [bx,by]=SLOTH_AT;g.strokeStyle='#6E4A2E';g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(bx-48,by+4);g.quadraticCurveTo(bx,by-6,bx+30,by+2);g.stroke();
      g.fillStyle='#3E9A45';[[bx+30,by],[bx+20,by-6],[bx-10,by-8]].forEach(([lx,ly])=>{g.beginPath();g.ellipse(lx,ly,8,4,0.4,0,TAU);g.fill();});g.lineCap='butt';}
    else if(p.m==='wade'){g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1.6;for(let k=0;k<2;k++){const r=10+((T*8+k*9)%18);g.globalAlpha=1-r/28;g.beginPath();g.ellipse(p.x,p.y+12,r,r*0.3,0,0,TAU);g.stroke();}g.globalAlpha=1;}
    else{g.fillStyle='rgba(0,0,0,.18)';const sh=p.m==='fly'?0.6:1+p.bob/40;g.beginPath();g.ellipse(p.x,p.y+12,16*sh,5*sh,0,0,TAU);g.fill();}
    g.font=`${Math.round(36*s)}px system-ui,"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;g.textAlign='center';g.textBaseline='middle';
    g.fillStyle='#000';g.globalAlpha=1;
    if(p.m==='hang'){g.save();g.translate(SLOTH_AT[0],SLOTH_AT[1]);g.rotate(p.rot);g.fillText(e.ic,0,22);g.restore();}   // swings from the branch
    else{g.save();g.translate(x,y-18);if(p.flip)g.scale(p.flip,1);g.rotate(p.rot||0);g.fillText(e.ic,0,0);g.restore();}   // colour emoji take the alpha of fillStyle
    if(!got){for(let k=0;k<3;k++){const a=T*2+k*TAU/3,r=26;g.fillStyle='#FFF6B0';g.globalAlpha=0.5+0.5*Math.sin(T*5+k);
      g.font='12px system-ui,sans-serif';g.fillText('✦',x+Math.cos(a)*r,y-18+Math.sin(a)*r);}g.globalAlpha=1;}
    g.restore();
    if(p.m==='hang')hit(id,SLOTH_AT[0]-24,SLOTH_AT[1],SLOTH_AT[0]+24,SLOTH_AT[1]+44,{small:1});else hit(id,x-24,y-42,x+24,y+6,{moving:1,small:1});}});});});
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

/* ---- weather: now and then a shower (snow in winter), a summer thunderstorm or, rarely, a tornado; a rainbow after
   rain. The 🌦️ button picks it by hand: sun → rain → snow → storm → tornado. Nothing in town is harmed. ---- */
const WTXT={clear:['Die Sonne scheint!','The sun is shining!','¡Hace sol!','Sola skinner!'],
  rain:['Es regnet! Plitsch, platsch!','It is raining! Pitter-patter!','¡Está lloviendo! ¡Plic, plic!','Det regner! Plask, plask!'],
  snow:['Es schneit! Lauter Schneeflocken!','It is snowing! Look at all the snowflakes!','¡Está nevando! ¡Cuántos copos!','Det snør! Se på alle snøfnuggene!'],
  storm:['Ein Gewitter! Blitz und Donner. Rumms!','A thunderstorm! Lightning and thunder. Boom!','¡Una tormenta! Rayos y truenos. ¡Bum!','Tordenvær! Lyn og torden. Bom!'],
  tornado:['Ein Tornado! Der Wind dreht sich im Kreis.','A tornado! The wind spins round and round.','¡Un tornado! El viento da vueltas y vueltas.','En tornado! Vinden snurrer rundt og rundt.'],
  away:['Wuuusch! Der Tornado wirbelt davon.','Whoosh! The tornado whirls away.','¡Fiuuu! El tornado se va dando vueltas.','Sjuuu! Tornadoen virvler av gårde.']};
const WICON={clear:'☀️',rain:'🌧️',snow:'❄️',storm:'⛈️',tornado:'🌪️'},WORDER=['clear','rain','snow','storm','tornado'];
const WLEN={rain:45,snow:55,storm:40,tornado:26};
ent('tornado','🌪️',['der Tornado','the tornado','el tornado','tornadoen'],null);
const WX={kind:'clear',t0:0,until:0,I:0,next:0,flash:0,boltAt:0,bolt:null,rainbow:0,tx:0,away:0};
const weatherBtn=()=>{const b=document.getElementById('cWeather');if(b)b.textContent=WICON[WX.kind];};
function setWeather(kind,byHand){const T=ST.T;
  if((WX.kind==='rain'||WX.kind==='storm')&&kind!=='rain'&&kind!=='storm'&&WX.I>0.5)WX.rainbow=T+16;   // after the rain
  WX.kind=kind;WX.t0=T;WX.until=kind==='clear'?0:T+(byHand?WLEN[kind]*1.5:WLEN[kind]);WX.away=0;WX.boltAt=T+2.5;
  if(kind==='tornado'){WX.tx=0.12;}   // starts a little way in, so it is seen at once
  WX.next=T+150+Math.random()*210;weatherBtn();}
window.cityWeather=setWeather;   // tests
const wb=document.getElementById('cWeather');
if(wb)wb.onclick=()=>{if(typeof ac==='function')ac();const k=WORDER[(WORDER.indexOf(WX.kind)+1)%WORDER.length];setWeather(k,true);
  if(typeof say==='function')say(WTXT[k][li()]);};
weatherBtn();
K.UPDATE.push(dt=>{const T=ST.T;if(!WX.next)WX.next=T+120+Math.random()*180;
  if(WX.until&&T>WX.until)setWeather('clear');
  if(WX.kind==='clear'&&T>WX.next){const s=townSeason(),r=Math.random();   // the weather comes by itself now and then
    setWeather(s==='winter'?'snow':r<0.1?'tornado':s==='summer'&&r<0.45?'storm':'rain');}
  const want=WX.kind==='clear'?0:1;WX.I+=(want-WX.I)*Math.min(1,(dt||0.016)*0.8);
  if(WX.kind==='storm'&&T>WX.boltAt){WX.flash=1;WX.boltAt=T+4+Math.random()*5;WX.bolt=Math.random();
    swp(90,38,1.6,'sawtooth',0.06,0.5);swp(60,30,1.9,'triangle',0.1,0.55);}   // a soft rumble after the flash
  WX.flash=Math.max(0,WX.flash-(dt||0.016)*4);
  if(WX.kind==='tornado')WX.tx+=(dt||0.016)*(WX.away?0.16:0.035);
  if(WX.kind==='tornado'&&WX.tx>1.05)setWeather('clear');});
TAP.tornado=()=>{if(WX.away)return true;WX.away=1;swp(250,1300,0.7,'sawtooth',0.05);return WTXT.away[li()];};
K.TOP.push(()=>{const T=ST.T,x0=VIEW[0],y0=VIEW[1],w=VIEW[2]-VIEW[0],h=VIEW[3]-VIEW[1];if(w<=0||h<=0)return;
  const I=WX.I,k=WX.kind;
  if(WX.rainbow>T){const a=Math.min(1,(WX.rainbow-T)/4,(T-(WX.rainbow-16))/2)*0.55;if(a>0){const cx=x0+w*0.5,cy=y0+h*0.95,R=Math.min(w,h*1.6)*0.55;
    g.save();g.lineWidth=R*0.035;['#FF4B4B','#FF9F2E','#FFE14D','#5BD15B','#4FA8FF','#7A5CFF'].forEach((c,i)=>{g.globalAlpha=a;g.strokeStyle=c;g.beginPath();g.arc(cx,cy,R-i*g.lineWidth,Math.PI*1.05,Math.PI*1.95);g.stroke();});g.restore();}}
  if(I<0.02)return;
  g.save();
  if(k==='rain'||k==='storm'||(k==='clear'&&I>0)){g.fillStyle=`rgba(40,52,78,${(WX.kind==='storm'?0.3:0.16)*I})`;g.fillRect(x0,y0,w,h);}
  if(k==='rain'||k==='storm'){const n=Math.round((k==='storm'?200:140)*I),px=w/390;g.strokeStyle='rgba(215,232,255,.8)';g.lineWidth=1.6*px;g.lineCap='round';g.beginPath();   // px: one screen pixel in town units
    for(let i=0;i<n;i++){const a=seed(i+300),b=seed(i+700),sp=0.8+seed(i+11)*0.6,len=24*px;
      const y=y0+((b*h+T*h*0.9*sp)%h),x=x0+((a*w+(y-y0)*0.18)%w);g.moveTo(x,y);g.lineTo(x-len*0.18,y-len);}
    g.stroke();}
  if(k==='snow'){const n=Math.round(170*I);g.fillStyle='#fff';g.shadowColor='rgba(60,80,120,.5)';g.shadowBlur=3;
    for(let i=0;i<n;i++){const a=seed(i+500),b=seed(i+900),sp=0.5+seed(i+13)*0.7;
      const y=y0+((b*h+T*h*0.12*sp)%h),x=x0+((a*w+Math.sin(T*0.9*sp+i)*w*0.015)%w+w)%w;g.beginPath();g.arc(x,y,(w/390)*2.8*(0.7+seed(i+17)*0.8),0,TAU);g.fill();}}
  if(k==='storm'&&WX.flash>0){g.fillStyle=`rgba(255,255,240,${0.45*WX.flash})`;g.fillRect(x0,y0,w,h);
    if(WX.flash>0.6){let bx=x0+w*(0.2+WX.bolt*0.6),by=y0;g.strokeStyle='#FFF7B0';g.lineWidth=Math.max(2,w/260);g.beginPath();g.moveTo(bx,by);
      for(let i=1;i<=7;i++){bx+=(seed(i+WX.bolt*50)-0.5)*w*0.06;by=y0+h*0.45*i/7;g.lineTo(bx,by);}g.stroke();}}
  if(k==='tornado'){const s=Math.max(0.6,h/620),gx=x0-90*s+(w+180*s)*WX.tx,gy=y0+h*0.66,H=200*s,spin=T*(WX.away?18:7);
    g.globalAlpha=Math.min(1,I*1.4);
    for(let j=0;j<12;j++){const f=j/11,yy=gy-f*H,rx=(10+f*f*55)*s,sway=Math.sin(T*2+f*3)*12*s*f;
      g.fillStyle=`rgba(${205-f*45},${210-f*45},${222-f*40},${0.75+0.2*(1-f)})`;g.beginPath();g.ellipse(gx+sway,yy,rx,rx*0.32,0,0,TAU);g.fill();
      g.strokeStyle='rgba(80,92,115,.5)';g.lineWidth=1.5*s;g.stroke();
      g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2*s;g.beginPath();g.ellipse(gx+sway,yy,rx*0.8,rx*0.25,0,spin+f*4,spin+f*4+1.6);g.stroke();}
    for(let j=0;j<7;j++){const a=spin*0.8+j*0.9,f=(j%4)/4,rr=(25+f*45)*s;   // leaves whirling round
      g.fillStyle=['#7BC043','#E8B12A','#C97C3A'][j%3];g.beginPath();g.ellipse(gx+Math.cos(a)*rr,gy-f*H*0.8+Math.sin(a)*rr*0.3,4*s,2*s,a,0,TAU);g.fill();}
    g.globalAlpha=1;hit('tornado',gx-55*s,gy-H,gx+55*s,gy+10*s,{moving:1});}
  g.restore();});

/* ---- emergencies: the 🚨 button (and now and then the town by itself) starts one, fire and police in turn.
   FIRE: the bakery's oven got too hot. The fire spreads over the roof, the baker and the children run out calling
   for help, the fire engine races out of the station (tap the station to send it at once), parks next to the
   bakery, raises its ladder, and two firefighters spray lots of water. Every tap on a flame helps; once it flares up
   again. Then steam, cheering, and the engine drives home.
   POLICE: a robber runs out of the bank in the Wild West town with a bag of gold coins. The police car comes along
   the big road and chases him round the block; tap him (or the police catch him after a while), on go the
   handcuffs, and the police car drives him to the jail next door. The coins go back to the bank. Nobody is hurt. ---- */
const MT={fireStart:['Feuer! Feuer! Die Bäckerei brennt! Schnell, ruft die Feuerwehr!','Fire! Fire! The bakery is burning! Quick, call the fire brigade!','¡Fuego! ¡Fuego! ¡La panadería está ardiendo! ¡Rápido, llamad a los bomberos!','Brann! Brann! Bakeriet brenner! Fort, ring brannvesenet!'],
  fireGo:['Tatütata! Die Feuerwehr kommt!','Nee-naw! The fire engine is coming!','¡Ninooo! ¡Ya vienen los bomberos!','Bæbu! Brannbilen kommer!'],
  fireSpread:['Oh nein, das Feuer wird größer!','Oh no, the fire is getting bigger!','¡Oh, no, el fuego se hace más grande!','Å nei, brannen blir større!'],
  fireLadder:['Die Leiter fährt hoch! Wasser marsch! Tippe auf die Flammen und hilf mit!','Up goes the ladder! Water on! Tap the flames to help!','¡Sube la escalera! ¡Agua! ¡Toca las llamas para ayudar!','Stigen går opp! Vann på! Trykk på flammene og hjelp til!'],
  fireWait:['Heiß! Das Feuerwehrauto ist unterwegs.','Hot! The fire engine is on its way.','¡Quema! El camión de bomberos ya viene.','Varmt! Brannbilen er på vei.'],
  fireFlare:['Achtung, es flammt wieder auf! Mehr Wasser!','Look out, it is flaring up again! More water!','¡Cuidado, vuelve a arder! ¡Más agua!','Pass på, det blusser opp igjen! Mer vann!'],
  fireOut:['Das Feuer ist aus! Danke, Feuerwehr! Und danke für deine Hilfe!','The fire is out! Thank you, firefighters, and thank you for helping!','¡El fuego se apagó! ¡Gracias, bomberos, y gracias por ayudar!','Brannen er slukket! Takk, brannfolk, og takk for hjelpen!'],
  help:['Hilfe!','Help!','¡Socorro!','Hjelp!'],
  polStart:['Alarm in der Bank im Wilden Westen! Ein Räuber hat einen Sack Goldmünzen geklaut! Ruft die Polizei!','Alarm at the Wild West bank! A robber has stolen a bag of gold coins! Call the police!','¡Alarma en el banco del Lejano Oeste! ¡Un ladrón ha robado un saco de monedas de oro! ¡Llamad a la policía!','Alarm i banken i Det ville vesten! En raner har stjålet en sekk med gullmynter! Ring politiet!'],
  polGo:['Tatütata! Die Polizei kommt!','Nee-naw! Here come the police!','¡Ninooo! ¡Ya viene la policía!','Bæbu! Politiet kommer!'],
  polHelp:['Schnell, tippe auf den Räuber, dann hat die Polizei ihn!','Quick, tap the robber and the police will catch him!','¡Rápido, toca al ladrón y la policía lo atrapa!','Fort, trykk på raneren, så tar politiet ham!'],
  polCaught:['Geschnappt! Klick, die Handschellen! Und jetzt ab ins Gefängnis!','Got him! Click go the handcuffs! And now off to jail!','¡Atrapado! ¡Clic, las esposas! ¡Y ahora, a la cárcel!','Tatt! Klikk, håndjernene! Og nå rett i fengsel!'],
  polJail:['Der Räuber muss ins Gefängnis. Die Goldmünzen kommen zurück in die Bank. Danke, Polizei!','The robber goes to jail. The gold coins go back to the bank. Thank you, police!','El ladrón va a la cárcel. Las monedas de oro vuelven al banco. ¡Gracias, policía!','Raneren må i fengsel. Gullmyntene kommer tilbake til banken. Takk, politiet!']};
ent('fireflame','🔥',['das Feuer','the fire','el fuego','brannen'],null);
ent('thief','🦹',['der Bankräuber','the bank robber','el ladrón de bancos','bankraneren'],null);
const {vehicle,VKIND,kid,SKIN,HAIR,puff,LIGHTS,PARTS,flyTo,viewOf,rr,circ,act,FOLLOW}=K;
const MS={kind:null,ph:'',t0:0,next:0,last:'train',flames:[],truck:0,sent:0,arrived:0,auto:0,flared:0,water:[],caught:0,rs:0,cs:0,cin:0,jail:null,jd:0,jailAt:0};
window.cityMission=(k,h)=>missionStart(k,h);window.cityMissionEnd=()=>missionEnd();window.__MS=MS;   // tests
const tsay=k=>{if(typeof say==='function')say(MT[k][li()]);};
const lerpPath=(P,d)=>{d=Math.max(0,d);for(let i=1;i<P.length;i++){const [ax,ay]=P[i-1],[bx,by]=P[i],l=Math.hypot(bx-ax,by-ay);if(d<=l||i===P.length-1){const u=l?Math.min(1,d/l):1;return {x:ax+(bx-ax)*u,y:ay+(by-ay)*u,dir:Math.abs(bx-ax)>Math.abs(by-ay)?(bx>ax?'E':'W'):(by>ay?'S':'N'),seg:i-1,end:d>=l&&i===P.length-1};}d-=l;}};
const plen=P=>P.slice(1).reduce((s,q,i)=>s+Math.hypot(q[0]-P[i][0],q[1]-P[i][1]),0);
/* fire */
const TRUCK_PATH=[[650,789],[531,789],[531,470]];   // out of the station, west, then north to the bakery's side
const TP=plen(TRUCK_PATH),FLAME_AT=[[392,410],[344,418],[440,418],[318,436],[466,436]];
const PEOPLE=[['#FFFFFF',0,-40],['#FF5A5F',1,0],['#3CC8F5',2,40]];   // the baker and two children: shirt, skin, where they wait
function fireSend(){if(MS.sent)return;MS.sent=ST.T;act('fire');SND.siren();tsay('fireGo');}
const LADDER=up=>({bx:0,by:-44,a:-0.25-up*0.45,L:40+up*95});   // from the truck roof up and out over the bakery
const nozzles=()=>{const p=lerpPath(TRUCK_PATH,MS.truck),l=LADDER(ladderUp());return [[p.x+l.bx-Math.cos(l.a)*l.L,p.y+l.by+Math.sin(l.a)*l.L],[p.x-30,p.y-14]];};
const ladderUp=()=>MS.arrived?Math.min(1,(ST.T-MS.arrived)/2)*(MS.ph==='leave'?0:1):0;
/* police */
const LOOP=[[2990,838],[3720,838],[3720,1018],[2990,1018],[2990,838]],LP=plen(LOOP),BANK_S=730+180+180;   // round the Wild West block
const CAR_IN=[[2560,838],[2990,838]];
/* More emergencies live in js/city-act-*.js. Each pushes a function onto window.CITY_ACTS; js/city.js calls it with K,
   and it registers K.ACTIONS[name]={view:[x0,y0,x1,y1],start(d,byHand),update(dt,d,T),cam(d,T)}: view is where the
   camera flies first, cam() what it follows ({x,y,w}, or null to let go), d the action's own state. The action ends
   itself with K.missionEnd(). The 🚨 button (and now and then the town by itself) goes round ORDER. */
const ACTS={},ORDER=['fire','police','ship','avalanche','volcano','army','rocket','dino','train'];
const actOK=k=>k==='fire'||k==='police'||!!ACTS[k];
function nextKind(){const i=ORDER.indexOf(MS.last);for(let n=1;n<=ORDER.length;n++){const k=ORDER[(i+n)%ORDER.length];if(actOK(k))return k;}return 'fire';}
function missionStart(kind,byHand){if(MS.kind)return false;const T=ST.T;
  kind=kind||nextKind();if(!actOK(kind))return false;MS.last=kind;
  if(ACTS[kind]){const A=ACTS[kind];Object.assign(MS,{kind,byHand:!!byHand,ph:'start',t0:T,d:{}});
    if(A.view)flyTo(viewOf(...A.view,1),1500);
    if(FOLLOW)FOLLOW.fn=()=>MS.kind===kind&&A.cam?A.cam(MS.d,ST.T):null;
    A.start(MS.d,!!byHand);MS.next=T+300+Math.random()*240;return true;}
  Object.assign(MS,{kind,byHand:!!byHand,ph:'start',t0:T,sent:0,arrived:0,truck:0,auto:0,flared:0,water:[],caught:0,cin:0,jail:null,jd:0,jailAt:0,trail:[],coinT:0});
  if(FOLLOW)FOLLOW.fn=kind==='fire'?fireCam:polCam;   // the camera goes there and follows the action (a drag on the map takes it back)
  if(kind==='fire'){MS.flames=FLAME_AT.map(([x,y],i)=>({x,y,hp:i?0:1,on:i?0:1,s:0.3}));flyTo(viewOf(250,300,680,700,1),1400);tsay('fireStart');
    SND.bell&&SND.bell();later(7,()=>{if(MS.kind==='fire'&&!MS.sent)fireSend();});}
  else{MS.rs=BANK_S;MS.cs=-plen(CAR_IN);{const b=lerpPath(LOOP,BANK_S);flyTo(viewOf(b.x-300,b.y-300,b.x+300,b.y+300,1),1600);}tsay('polStart');SND.bell&&SND.bell();
    later(3,()=>{if(MS.kind==='police'&&!MS.sent){MS.sent=ST.T;SND.wail();tsay('polGo');later(4,()=>{if(MS.kind==='police'&&!MS.caught)tsay('polHelp');});}});}
  MS.next=T+300+Math.random()*240;return true;}
function missionEnd(){MS.kind=null;MS.ph='';MS.water=[];MS.d=null;}
window.__ACTS=ACTS;K.ACTIONS=ACTS;K.MS=MS;K.missionEnd=missionEnd;K.missionKind=()=>MS.kind;
/* what the camera follows: the robber, then robber and police car together, then the car on its way to jail */
function polCam(){if(MS.kind!=='police'||(MS.jailAt&&ST.T-MS.jailAt>3))return null;
  const car=()=>MS.jail?lerpPath(MS.jail,MS.jd):MS.cs<0?lerpPath(CAR_IN,MS.cs+plen(CAR_IN)):lerpPath(LOOP,((MS.cs%LP)+LP)%LP);
  if(MS.jail){const c=car();return {x:c.x,y:c.y-20,w:560};}
  const r=lerpPath(LOOP,MS.rs);if(!MS.sent||MS.caught)return {x:r.x,y:r.y-20,w:460};
  const c=car(),d=Math.hypot(c.x-r.x,c.y-r.y);if(d>620)return {x:r.x,y:r.y-20,w:500};
  return {x:(c.x+r.x)/2,y:(c.y+r.y)/2-20,w:Math.max(460,d+260)};}
function fireCam(){if(MS.kind!=='fire'||MS.ph==='leave')return null;
  if(MS.sent&&!MS.arrived){const p=lerpPath(TRUCK_PATH,MS.truck);return {x:(p.x+400)/2,y:(p.y+440)/2,w:560};}
  return {x:400,y:470,w:500};}
const mb=document.getElementById('cAlarm');
if(mb)mb.onclick=()=>{if(typeof ac==='function')ac();missionStart(null,true);};
const oldFire=TAP.fire,oldPolice=TAP.police;
TAP.fire=(...a)=>{if(MS.kind==='fire'){fireSend();return true;}return oldFire?oldFire(...a):undefined;};
TAP.police=(...a)=>{if(MS.kind==='police')return true;return oldPolice?oldPolice(...a):undefined;};
TAP.fireflame=ref=>{const f=MS.flames[ref];if(!f||!f.on)return true;
  if(!MS.arrived)return MT.fireWait[li()];
  f.hp-=0.55;SND.whoosh&&SND.whoosh();burst(f.x,f.y-14,'drop',18,'#7FD3FF',0.9);puff(f.x,f.y-20,{c:'#EEF3F8',r:7});flameCheck(f);return true;};
function flameCheck(f){if(f.hp>0)return;f.on=0;f.hp=0;for(let i=0;i<6;i++)puff(f.x+(i-2.5)*5,f.y-16,{c:'#EEF3F8',r:6,vy:-26});
  if(!MS.flared&&MS.flames.filter(q=>q.on).length<=2){const o=MS.flames.find(q=>!q.on&&q!==f);if(o){MS.flared=1;o.on=1;o.hp=0.8;o.s=0.5;tsay('fireFlare');burst(o.x,o.y-20,'star',10,'#FFA41F');return;}}
  if(MS.flames.every(q=>!q.on))fireDone();}
function fireDone(){if(MS.ph==='done')return;MS.ph='done';MS.t0=ST.T;MS.water=[];burst(392,380,'star',24,'#FFD23F');SND.yay&&SND.yay();
  for(let i=0;i<14;i++)puff(300+Math.random()*190,420,{c:'#F2F5F9',r:10,vy:-30,max:3});
  later(0.6,()=>tsay('fireOut'));later(7,()=>{if(MS.kind==='fire')MS.ph='leave';});}
TAP.thief=()=>{if(MS.kind!=='police'||MS.caught)return true;polCatch();return true;};
function polCatch(){if(MS.caught)return;MS.caught=ST.T;const p=lerpPath(LOOP,MS.rs);burst(p.x,p.y-20,'star',18,'#FFD23F');SND.yay&&SND.yay();tsay('polCaught');
  beep&&beep(1800,0.2,0.05,'square',0.08);beep&&beep(1800,0.32,0.05,'square',0.08);
}
function jailPath(){const c=lerpPath(LOOP,MS.cs),P=[[c.x,c.y]];
  if(c.seg===1||c.seg===2){P.push([3770,c.y],[3770,838]);}else if(c.seg===3)P.push([2990,838]);
  P.push([4200,838],[4200,912]);return P;}
K.UPDATE.push(dt=>{dt=dt||0.016;const T=ST.T;if(!MS.next)MS.next=T+200+Math.random()*200;
  if(!MS.kind){if(T>MS.next)missionStart();return;}
  if(ACTS[MS.kind]){ACTS[MS.kind].update(dt,MS.d,T);if(MS.kind&&T-MS.t0>120)missionEnd();return;}   // a safety net: no action runs longer than two minutes
  if(MS.kind==='fire'){
    if(MS.ph==='start'){const age=T-MS.t0;MS.flames.forEach((f,i)=>{if(!f.on&&!MS.arrived&&age>1.6*i&&i>0&&!f.was){f.on=1;f.was=1;f.hp=1;if(i===2)tsay('fireSpread');}});}
    MS.flames.forEach(f=>{if(f.on){f.s=Math.min(1,f.s+dt*0.3);if(Math.random()<dt*7)puff(f.x+(Math.random()-0.5)*18,f.y-30*f.s,{c:'#4E4E58',vy:-26,max:3.2,r:6});
      if(Math.random()<dt*3)PARTS.push({x:f.x+(Math.random()-0.5)*20,y:f.y-20,vx:(Math.random()-0.5)*20,vy:-40,life:0,max:1.2,k:'drop',r:3.4,c:'#FFB13B'});}});
    if(MS.sent&&!MS.arrived){MS.truck=Math.min(TP,(T-MS.sent)*150);if(MS.truck>=TP){MS.arrived=T;later(1.6,()=>{if(MS.kind==='fire')tsay('fireLadder');});}}
    if(MS.arrived&&MS.ph==='start'&&T-MS.arrived>2){   // the water: lots of drops in an arc from both hoses
      const lit=MS.flames.filter(f=>f.on);
      nozzles().forEach(([sx,sy],n)=>{const tg=lit[(Math.floor(T/2.2)+n)%Math.max(1,lit.length)];if(!tg)return;
        for(let k=0;k<5;k++){const tt=0.75,tx=tg.x+(Math.random()-0.5)*22,ty=tg.y-10+(Math.random()-0.5)*12;
          MS.water.push({x:sx,y:sy,vx:(tx-sx)/tt,vy:(ty-sy)/tt-0.5*320*tt,life:0,max:tt,tg});}});
      if(!MS.auto)MS.auto=1;}
    for(let i=MS.water.length-1;i>=0;i--){const w=MS.water[i];if(!w)continue;w.life+=dt;w.vy+=320*dt;w.x+=w.vx*dt;w.y+=w.vy*dt;
      if(w.life>=w.max){MS.water.splice(i,1);const f=w.tg;if(f&&f.on){f.hp-=0.0016;if(Math.random()<0.08)puff(w.x,w.y-6,{c:'#EEF3F8',r:5,vy:-20,max:1.4});flameCheck(f);}}}
    if(MS.ph==='leave'){MS.truck-=dt*150;if(MS.truck<=0)missionEnd();}}
  else{
    if(!MS.caught){MS.rs=(MS.rs+dt*78)%LP;
      if(T>MS.coinT){MS.coinT=T+0.35+Math.random()*0.3;const r=lerpPath(LOOP,MS.rs);
        PARTS.push({x:r.x+14,y:r.y-34,vx:(Math.random()-0.5)*50,vy:-130,gr:560,life:0,max:0.5,k:'emoji',t:'🪙',r:15});
        MS.trail.push({x:r.x+14+(Math.random()-0.5)*12,y:r.y+2+(Math.random()-0.5)*6,t:T+0.5});if(MS.trail.length>40)MS.trail.shift();}
      if(MS.sent){MS.cs+=dt*230;const gap=((MS.rs-MS.cs)%LP+LP)%LP;if(MS.cs>0&&gap<46)polCatch();}}
    else if(!MS.jail){if(T-MS.caught>2.2){MS.cin=1;MS.jail=jailPath();MS.jd=0;}}
    else if(!MS.jailAt){MS.jd+=dt*170;if(MS.jd>=plen(MS.jail)){MS.jailAt=T;tsay('polJail');burst(4200,930,'star',22,'#FFD23F');SND.yay&&SND.yay();}}
    else if(T-MS.jailAt>3.2){MS.jd-=dt*200;if(T-MS.jailAt>8)missionEnd();}}});
function bigTruck(p,dir){const s=1.35,up=ladderUp(),on=Math.sin(ST.T*16)>0;
  g.save();g.translate(p.x,p.y);g.scale(s,s);vehicle(0,0,dir,VKIND.firetruck);g.restore();
  // blue lights on the roof, and the ladder: it rises and points over the roof of the bakery
  circ(p.x-10,p.y-40,4,on?'#3B7BFF':'#1E3A7A');circ(p.x+10,p.y-40,4,on?'#1E3A7A':'#3B7BFF');LIGHTS.push(p.x,p.y-40,56,'#4B8BFF');
  if(MS.arrived&&MS.ph!=='leave'||up>0){const l=LADDER(up);g.save();g.translate(p.x+l.bx,p.y+l.by);g.rotate(-l.a);
    rr(-l.L,-4,l.L,8,2,'#D5DAE2');for(let k=6;k<l.L;k+=9)rr(-k,-4,2.2,8,0,'#8A929E');g.restore();
    if(up>0.95){const [nx,ny]=nozzles()[0];kid(nx+8,ny+14,'#2B2233',SKIN[1],HAIR[0],1.4);rr(nx+2,ny-12,12,5,3,'#FFC928');}}}
K.DYN.push(L=>{if(!MS.kind)return;const T=ST.T;
  if(MS.kind==='fire'){
    // the people who ran out of the bakery: first they call for help, at the end they cheer
    const run=Math.min(1,(T-MS.t0)/2.2),cheer=MS.ph==='done'||MS.ph==='leave';
    PEOPLE.forEach(([shirt,k,dx],i)=>{const x=390+dx*run,y=520+70*run,hop=cheer?Math.abs(Math.sin(T*8+i))*8:0;
      L.push({y,f:()=>{kid(x,y-hop,shirt,SKIN[k],HAIR[k],1.5);if(i===0)rr(x-5,y-hop-33,10,6,3,'#FFFFFF');
        if(!cheer&&Math.sin(T*3+i*2)>0.6&&Math.random()<0.03)textP(x,y-40,MT.help[li()],'#FFFFFF',13);}});});
    if(MS.sent){const p=lerpPath(TRUCK_PATH,MS.truck),dir=MS.ph==='leave'?({N:'S',S:'N',E:'W',W:'E'})[p.dir]:p.dir;
      L.push({y:p.y,f:()=>{bigTruck(p,dir);
        if(MS.arrived&&MS.ph!=='leave'){const [gx,gy]=nozzles()[1];kid(gx-6,gy+2,'#2B2233',SKIN[2],HAIR[1],1.5);rr(gx-12,gy-27,12,5,3,'#FFC928');
          g.strokeStyle='#C0392B';g.lineWidth=3;g.beginPath();g.moveTo(p.x+20,p.y);g.quadraticCurveTo(p.x+30,gy+14,gx,gy);g.stroke();}}});}}
  if(MS.kind==='police'){
    const r=MS.jail?(MS.jailAt?{x:4200,y:912+Math.min(1,(T-MS.jailAt)/1.6)*50}:null):lerpPath(LOOP,MS.rs);
    for(const c of MS.trail||[])if(T>c.t&&T-c.t<9)L.push({y:c.y-1,f:()=>{g.globalAlpha=Math.min(1,(9-(T-c.t))/2);g.save();g.translate(c.x,c.y);g.scale(1,0.55);circ(0,0,6,'#E0A800');circ(0,0,4.4,'#FFD23F');g.restore();g.globalAlpha=1;}});
    if(r&&!(MS.cin&&!MS.jailAt)&&!(MS.jailAt&&T-MS.jailAt>1.8))L.push({y:r.y,f:()=>{const free=!MS.caught,hop=free?Math.abs(Math.sin(T*12))*4:0;
      g.save();g.translate(r.x,r.y);g.scale(1.3,1.3);g.translate(-r.x,-r.y);
      kid(r.x,r.y-hop,'#2B2233',SKIN[0],HAIR[1],1.6);g.fillStyle='#FFFFFF';for(let i=0;i<3;i++)g.fillRect(r.x-6.4,r.y-hop-15+i*4.8,12.8,1.7);
      rr(r.x-7.5,r.y-hop-27,15,3.6,1.5,'#111');
      if(free){const bx=r.x+13,by=r.y-hop-24;   // the big sack of gold over his shoulder, coins peeking out of the top
        circ(bx,by+2,11,'#B5803F');circ(bx,by+1,10,'#C9955A');rr(bx-4,by-12,8,4,2,'#8A6A3A');
        [[-4,-12],[1,-14],[5,-11]].forEach(([dx,dy])=>{circ(bx+dx,by+dy,3.4,'#E0A800');circ(bx+dx,by+dy,2.4,'#FFD23F');});
        g.fillStyle='#7A5222';g.font='bold 11px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('$',bx,by+3);}
      else{g.strokeStyle='#2B2233';g.lineWidth=2.4;g.beginPath();g.moveTo(r.x-5,r.y-15);g.lineTo(r.x-9,r.y-31);g.moveTo(r.x+5,r.y-15);g.lineTo(r.x+9,r.y-31);g.stroke();
        circ(r.x,r.y-12,2.2,'#AAB2BE');}                                                                                     // handcuffs
      g.restore();if(free)hit('thief',r.x-24,r.y-58,r.x+34,r.y+6,{moving:1});}});
    if(MS.sent){let c;
      if(MS.jail)c=lerpPath(MS.jail,MS.jd);else if(MS.cs<0)c=lerpPath(CAR_IN,MS.cs+plen(CAR_IN));else c=lerpPath(LOOP,((MS.cs%LP)+LP)%LP);
      const dir=MS.jailAt&&T-MS.jailAt>3.2?({N:'S',S:'N',E:'W',W:'E'})[c.dir]:c.dir;
      L.push({y:c.y,f:()=>vehicle(c.x,c.y,dir,VKIND.police,null,1)});}}});
K.TOP.push(()=>{if(MS.kind!=='fire')return;const T=ST.T;
  if(MS.arrived&&MS.ph==='start'&&T-MS.arrived>2){const lit=MS.flames.filter(f=>f.on);   // the jets: thick and wobbly
    nozzles().forEach(([sx,sy],n)=>{const tg=lit[(Math.floor(T/2.2)+n)%Math.max(1,lit.length)];if(!tg)return;const mx=(sx+tg.x)/2,my=Math.min(sy,tg.y)-55+Math.sin(T*9+n)*4;
      g.save();g.lineCap='round';[[9,'rgba(120,200,255,.45)'],[4,'rgba(230,246,255,.9)']].forEach(([lw,c])=>{g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo(mx,my,tg.x,tg.y-10);g.stroke();});g.restore();
      for(let k=0;k<3;k++)circ(tg.x+(Math.random()-0.5)*30,tg.y-8+(Math.random()-0.5)*16,3+Math.random()*3,'rgba(235,248,255,.85)');});}
  if(MS.water.length){g.fillStyle='rgba(140,210,255,.9)';for(const w of MS.water){g.beginPath();g.arc(w.x,w.y,3.2,0,TAU);g.fill();}}
  MS.flames.forEach((f,i)=>{if(!f.on)return;const s=(0.45+f.s*0.75)*(0.55+0.45*Math.max(0.2,f.hp)),fl=1+Math.sin(T*13+i*2)*0.14;
    [['#FF4A1F',22],['#FF9A1F',15],['#FFE45A',8]].forEach(([c,r])=>{g.fillStyle=c;g.beginPath();g.moveTo(f.x-r*s,f.y);g.quadraticCurveTo(f.x-r*s,f.y-r*1.4*s*fl,f.x,f.y-r*2.5*s*fl);g.quadraticCurveTo(f.x+r*s,f.y-r*1.4*s*fl,f.x+r*s,f.y);g.closePath();g.fill();});
    LIGHTS.push(f.x,f.y-14,70,'#FF8A2A');hit('fireflame',f.x-24,f.y-52,f.x+24,f.y+6,{ref:i});});});

/* ---- birthday: a bunch of balloons at the fountain ---- */
K.DYN.push(L=>{if(!PARTY)return;const T=ST.T;
  L.push({y:700,f:()=>{const bx=455,by=600;
    ['#FF5A7A','#FFD23F','#4FC3F7','#6FD86A','#B58CFF'].forEach((c,i)=>{const x=bx+(i-2)*16+Math.sin(T*1.3+i)*4,y=by-70-(i%2)*14+Math.sin(T*1.7+i)*3;
      g.strokeStyle='rgba(60,60,60,.6)';g.lineWidth=1;g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo((x+bx)/2,(y+by)/2+10,x,y+12);g.stroke();
      g.fillStyle=c;g.beginPath();g.ellipse(x,y,11,13,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(x-4,y-5,3,4,0,0,TAU);g.fill();});
  }});});
}
