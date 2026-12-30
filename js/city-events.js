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
   FIRE: the bakery's oven got too hot. Flames on the roof, smoke; the fire engine races out (tap the fire station to
   send it at once), parks next to the bakery, a firefighter sprays, and every tap on a flame puts it out.
   POLICE: a robber runs off from the post office with a parcel, round the block; the police car chases him.
   Tap the robber and the police have him (or they catch him by themselves after a while). Nobody gets hurt. ---- */
const MT={fireStart:['Oh nein! In der Bäckerei brennt es! Ruft die Feuerwehr!','Oh no! The bakery is on fire! Call the fire engine!','¡Oh, no! ¡Hay fuego en la panadería! ¡Llamad a los bomberos!','Å nei! Det brenner i bakeriet! Ring brannvesenet!'],
  fireGo:['Tatütata! Die Feuerwehr kommt!','Nee-naw! The fire engine is coming!','¡Ninooo! ¡Ya vienen los bomberos!','Bæbu! Brannbilen kommer!'],
  fireHelp:['Hilf mit! Tippe auf die Flammen, dann spritzt das Wasser!','Help them! Tap the flames to spray the water!','¡Ayuda! ¡Toca las llamas para echar agua!','Hjelp til! Trykk på flammene, så spruter vannet!'],
  fireWait:['Heiß! Das Feuerwehrauto ist unterwegs.','Hot! The fire engine is on its way.','¡Quema! El camión de bomberos ya viene.','Varmt! Brannbilen er på vei.'],
  fireOut:['Das Feuer ist aus! Danke, Feuerwehr! Und danke für deine Hilfe!','The fire is out! Thank you, firefighters, and thank you for helping!','¡El fuego se apagó! ¡Gracias, bomberos, y gracias por ayudar!','Brannen er slukket! Takk, brannfolk, og takk for hjelpen!'],
  polStart:['Haltet den Räuber! Er hat ein Paket von der Post geklaut!','Stop that robber! He stole a parcel from the post office!','¡Detened al ladrón! ¡Ha robado un paquete de correos!','Stopp tyven! Han har stjålet en pakke fra postkontoret!'],
  polGo:['Tatütata! Die Polizei kommt!','Nee-naw! Here come the police!','¡Ninooo! ¡Ya viene la policía!','Bæbu! Politiet kommer!'],
  polHelp:['Schnell, tippe auf den Räuber, dann hat die Polizei ihn!','Quick, tap the robber and the police will catch him!','¡Rápido, toca al ladrón y la policía lo atrapa!','Fort, trykk på tyven, så tar politiet ham!'],
  polCaught:['Geschnappt! Das Paket kommt zurück zur Post. Danke, Polizei!','Got him! The parcel goes back to the post office. Thank you, police!','¡Atrapado! El paquete vuelve a correos. ¡Gracias, policía!','Tatt! Pakken går tilbake til postkontoret. Takk, politiet!']};
ent('fireflame','🔥',['das Feuer','the fire','el fuego','brannen'],null);
ent('thief','🦹',['der Räuber','the robber','el ladrón','tyven'],null);
const {vehicle,VKIND,kid,SKIN,HAIR,puff,LIGHTS,flyTo,viewOf,rr,circ}=K;
const MS={kind:null,ph:'',t0:0,next:0,last:'police',flames:[],truck:0,sent:0,arrived:0,u:0,lag:0,caught:0};
const tsay=k=>{if(typeof say==='function')say(MT[k][li()]);};
const lerpPath=(P,d)=>{for(let i=1;i<P.length;i++){const [ax,ay]=P[i-1],[bx,by]=P[i],l=Math.hypot(bx-ax,by-ay);if(d<=l){const u=d/l;return {x:ax+(bx-ax)*u,y:ay+(by-ay)*u,dir:Math.abs(bx-ax)>Math.abs(by-ay)?(bx>ax?'E':'W'):(by>ay?'S':'N')};}d-=l;}
  const [x,y]=P[P.length-1],[px,py]=P[P.length-2];return {x,y,dir:Math.abs(x-px)>Math.abs(y-py)?(x>px?'E':'W'):(y>py?'S':'N'),end:1};};
const plen=P=>P.slice(1).reduce((s,q,i)=>s+Math.hypot(q[0]-P[i][0],q[1]-P[i][1]),0);
const TRUCK_PATH=[[650,789],[531,789],[531,470]];          // out of the fire station, west, then north to the bakery
const ROB_LOOP=[[498,402],[498,778],[272,778],[272,402],[498,402]],CAR_LOOP=[[509,391],[509,789],[261,789],[261,391],[509,391]];
const RL=plen(ROB_LOOP),CL=plen(CAR_LOOP);
function missionStart(kind,byHand){if(MS.kind)return false;const T=ST.T;
  kind=kind||(MS.last==='fire'?'police':'fire');MS.last=kind;Object.assign(MS,{kind,ph:'start',t0:T,sent:0,arrived:0,truck:0,caught:0,auto:0});
  if(kind==='fire'){MS.flames=[[340,404],[392,394],[444,404]].map(([x,y])=>({x,y,on:1,s:0.2}));if(byHand)flyTo(viewOf(230,330,700,840,1),900);tsay('fireStart');
    SND.bell&&SND.bell();later(5,()=>{if(MS.kind==='fire'&&!MS.sent)fireSend();});}
  else{MS.u=0.08;MS.lag=0.42;if(byHand)flyTo(viewOf(220,360,560,820,1),900);tsay('polStart');
    later(3.5,()=>{if(MS.kind==='police'&&!MS.sent){MS.sent=ST.T;SND.wail();tsay('polGo');later(3.2,()=>{if(MS.kind==='police'&&!MS.caught)tsay('polHelp');});}});}
  MS.next=T+300+Math.random()*240;return true;}
window.cityMission=missionStart;window.__MS=MS;   // tests
function fireSend(){if(MS.sent)return;MS.sent=ST.T;SND.siren();tsay('fireGo');}
function missionEnd(){MS.kind=null;MS.ph='';}
const mb=document.getElementById('cAlarm');
if(mb)mb.onclick=()=>{if(typeof ac==='function')ac();missionStart(null,true);};
const oldFire=TAP.fire,oldPolice=TAP.police;
TAP.fire=(...a)=>{if(MS.kind==='fire'){if(!MS.sent){fireSend();}return true;}return oldFire?oldFire(...a):undefined;};
TAP.police=(...a)=>{if(MS.kind==='police')return true;return oldPolice?oldPolice(...a):undefined;};
TAP.fireflame=(ref)=>{const f=MS.flames[ref];if(!f||!f.on)return true;
  if(!MS.arrived)return MT.fireWait[li()];
  f.on=0;SND.whoosh&&SND.whoosh();burst(f.x,f.y-10,'drop',14,'#7FD3FF',0.8);for(let i=0;i<4;i++)puff(f.x+(i-1.5)*6,f.y-14,{c:'#E8EEF5'});
  if(MS.flames.every(q=>!q.on))fireDone();return true;};
TAP.thief=()=>{if(MS.kind!=='police'||MS.caught)return true;polCatch();return true;};
function fireDone(){if(MS.ph==='done')return;MS.ph='done';MS.t0=ST.T;burst(392,380,'star',20,'#FFD23F');SND.yay&&SND.yay();
  later(0.6,()=>tsay('fireOut'));later(6,()=>{if(MS.kind==='fire')MS.ph='leave';});}
function polCatch(){MS.caught=ST.T;const p=lerpPath(ROB_LOOP,MS.u*RL);burst(p.x,p.y-20,'star',18,'#FFD23F');SND.yay&&SND.yay();tsay('polCaught');}
K.UPDATE.push(dt=>{dt=dt||0.016;const T=ST.T;if(!MS.next)MS.next=T+200+Math.random()*200;
  if(!MS.kind){if(T>MS.next)missionStart();return;}
  if(MS.kind==='fire'){
    MS.flames.forEach(f=>{if(f.on){f.s=Math.min(1,f.s+dt*0.25);if(Math.random()<dt*5)puff(f.x+(Math.random()-0.5)*16,f.y-26*f.s,{c:'#6A6A72',vy:-22,max:3});}});
    if(MS.sent&&!MS.arrived){MS.truck=(T-MS.sent)*120;if(MS.truck>=plen(TRUCK_PATH)){MS.arrived=T;tsay('fireHelp');}}
    if(MS.arrived&&MS.ph!=='done'&&MS.ph!=='leave'){const lit=MS.flames.filter(f=>f.on);   // the firefighters manage on their own, slowly
      if(!MS.auto)MS.auto=MS.arrived+14;if(lit.length&&T>MS.auto){MS.auto=T+5;TAP.fireflame(MS.flames.indexOf(lit[0]));}}
    if(MS.ph==='leave'){MS.truck-=dt*130;if(MS.truck<=0)missionEnd();}}
  else{
    if(!MS.caught){MS.u=(MS.u+dt*62/RL)%1;if(MS.sent){MS.lag=Math.max(0,MS.lag-dt*0.009);if(MS.lag<0.03)polCatch();}}
    else if(T-MS.caught>4){MS.lag-=dt*0.12;if(T-MS.caught>9)missionEnd();}}});
K.DYN.push(L=>{if(!MS.kind)return;const T=ST.T;
  if(MS.kind==='fire'&&MS.sent){const p=lerpPath(TRUCK_PATH,Math.max(0,MS.truck)),dir=MS.ph==='leave'?({N:'S',S:'N',E:'W',W:'E'})[p.dir]:p.dir;
    L.push({y:p.y,f:()=>{vehicle(p.x,p.y,dir,VKIND.firetruck,null,1);
      if(MS.arrived&&MS.ph!=='leave'){const fx0=p.x-24,fy0=p.y;kid(fx0,fy0,'#2B2233',SKIN[1],HAIR[0],1.3);rr(fx0-6,fy0-23,12,5,3,'#FFC928');
        const lit=MS.flames.filter(f=>f.on),tg=lit.length?lit[Math.floor(T/2)%lit.length]:null;
        if(tg){g.save();g.strokeStyle='rgba(127,211,255,.85)';g.lineWidth=3;g.setLineDash([6,4]);g.lineDashOffset=-T*60;g.beginPath();g.moveTo(fx0-4,fy0-12);
          g.quadraticCurveTo((fx0+tg.x)/2,Math.min(fy0,tg.y)-50,tg.x,tg.y-8);g.stroke();g.restore();}}}});}
  if(MS.kind==='police'){const r=lerpPath(ROB_LOOP,MS.u*RL);
    if(!(MS.caught&&T-MS.caught>4))L.push({y:r.y,f:()=>{const hop=MS.caught?0:Math.abs(Math.sin(T*12))*4;kid(r.x,r.y-hop,'#2B2233',SKIN[0],HAIR[1],1.5);
      g.fillStyle='#FFFFFF';for(let i=0;i<3;i++)g.fillRect(r.x-6,r.y-hop-14+i*4.5,12,1.6);   // striped shirt
      rr(r.x-7,r.y-hop-25,14,3.4,1.5,'#111');                                                   // mask
      if(MS.caught){g.strokeStyle='#2B2233';g.lineWidth=2.4;g.beginPath();g.moveTo(r.x-5,r.y-15);g.lineTo(r.x-9,r.y-30);g.moveTo(r.x+5,r.y-15);g.lineTo(r.x+9,r.y-30);g.stroke();}
      else rr(r.x+5,r.y-hop-22,12,10,2,'#C9955A');                                               // the parcel
      hit('thief',r.x-14,r.y-36,r.x+14,r.y+4,{moving:1});}});
    if(MS.sent){const c=lerpPath(CAR_LOOP,(((MS.u-MS.lag)%1+1)%1)*CL);L.push({y:c.y,f:()=>vehicle(c.x,c.y,c.dir,VKIND.police,null,1)});}}});
K.TOP.push(()=>{if(MS.kind!=='fire')return;const T=ST.T;
  MS.flames.forEach((f,i)=>{if(!f.on)return;const s=0.5+f.s*0.7,fl=1+Math.sin(T*13+i*2)*0.12;
    [['#FF5A1F',22],['#FFA41F',15],['#FFE45A',8]].forEach(([c,r])=>{g.fillStyle=c;g.beginPath();g.moveTo(f.x-r*s,f.y);g.quadraticCurveTo(f.x-r*s,f.y-r*1.4*s*fl,f.x,f.y-r*2.4*s*fl);g.quadraticCurveTo(f.x+r*s,f.y-r*1.4*s*fl,f.x+r*s,f.y);g.closePath();g.fill();});
    LIGHTS.push(f.x,f.y-14,60,'#FF8A2A');hit('fireflame',f.x-22,f.y-48,f.x+22,f.y+6,{ref:i});});});

/* ---- birthday: a bunch of balloons at the fountain ---- */
K.DYN.push(L=>{if(!PARTY)return;const T=ST.T;
  L.push({y:700,f:()=>{const bx=455,by=600;
    ['#FF5A7A','#FFD23F','#4FC3F7','#6FD86A','#B58CFF'].forEach((c,i)=>{const x=bx+(i-2)*16+Math.sin(T*1.3+i)*4,y=by-70-(i%2)*14+Math.sin(T*1.7+i)*3;
      g.strokeStyle='rgba(60,60,60,.6)';g.lineWidth=1;g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo((x+bx)/2,(y+by)/2+10,x,y+12);g.stroke();
      g.fillStyle=c;g.beginPath();g.ellipse(x,y,11,13,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(x-4,y-5,3,4,0,0,TAU);g.fill();});
  }});});
}
