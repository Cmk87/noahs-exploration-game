/* 🚨 town emergencies (rescue) — see "More emergencies" in js/city-events.js.
   SHIP: the cruise ship springs a leak out at sea. It stops, tilts and sinks a little, water splashes, the people on
   the top deck wave and call for help. The big red rescue helicopter flies in, hovers over the bow and lowers a
   basket on a rope; it winches four people up one by one (tap the people or the basket and it pulls faster). The
   orange lifeboat races out from the lifeguard tower on the beach and takes the other four. Then the pumps pump the
   water out, the ship floats upright again, helicopter and lifeboat bring everyone to the beach, and they all cheer.
   While it runs the real cruise ship (js/city-west.js) is hidden and this one is drawn where it was.
   TRAIN: the gold cart at the end of the railway by the gold mine rolls away on its own, faster and faster. A track
   switch with a lever blinks ahead: tap it (or the railway worker pulls it just in time) and the cart runs onto a
   short side track into a big haystack. Poof! A few gold coins fall out: tap them back into the cart. The passenger
   train goes back to the town station and waits there until it is over, so nothing meets on the track. */
(window.CITY_ACTS=window.CITY_ACTS||[]).push(function(K){
const {rr,circ,ell,poly,ln,kid,SKIN,HAIR,ent,hit,later,puff,burst,textP,PARTS,LIGHTS,SND,swp,li,ST,TAP,VIEW,TAU,g,sm,TRAIN}=K;
if(!K.ACTIONS)return;
const MT={
  shipStart:['Tuuut! Alarm! Das Kreuzfahrtschiff hat ein Loch, und Wasser läuft hinein!','Toot! Alarm! The cruise ship has a hole, and water is coming in!','¡Tuuut! ¡Alarma! ¡El crucero tiene un agujero y está entrando agua!','Tuuut! Alarm! Cruiseskipet har fått et hull, og det renner inn vann!'],
  shipGo:['Der Rettungshubschrauber und das Rettungsboot sind unterwegs!','The rescue helicopter and the lifeboat are on their way!','¡El helicóptero de rescate y la lancha salvavidas ya vienen!','Redningshelikopteret og redningsbåten er på vei!'],
  shipHelp:['Der Korb kommt runter. Tippe auf die Leute, dann geht es schneller nach oben!','The basket is coming down. Tap the people to pull them up faster!','Baja la cesta. ¡Toca a la gente y sube más rápido!','Kurven kommer ned. Trykk på folkene, så går det fortere opp!'],
  shipBoat:['Das Rettungsboot ist da! Hüpft hinein!','The lifeboat is here! Jump in!','¡Ya está aquí la lancha salvavidas! ¡Saltad dentro!','Redningsbåten er her! Hopp oppi!'],
  shipPump:['Alle sind gerettet! Jetzt pumpen die Pumpen das Wasser hinaus.','Everyone is rescued! Now the pumps are pumping the water out.','¡Todos están a salvo! Ahora las bombas sacan el agua.','Alle er reddet! Nå pumper pumpene ut vannet.'],
  shipDone:['Hurra! Alle sind sicher am Strand, und das Schiff schwimmt wieder. Danke, Retter! Und danke für deine Hilfe!','Hooray! Everyone is safe on the beach, and the ship is floating again. Thank you, rescuers, and thank you for helping!','¡Hurra! Todos están a salvo en la playa y el barco vuelve a flotar. ¡Gracias, rescatadores, y gracias por ayudar!','Hurra! Alle er trygge på stranda, og skipet flyter igjen. Takk, redningsfolk, og takk for hjelpen!'],
  help:['Hilfe!','Help!','¡Socorro!','Hjelp!'],
  up:['Hoch!','Up!','¡Arriba!','Opp!'],
  trStart:['Oh nein! Der Goldwagen von der Goldmine rollt ganz allein los!','Oh no! The gold cart from the gold mine is rolling away all by itself!','¡Oh, no! ¡El carro de oro de la mina se va rodando solo!','Å nei! Gullvogna fra gullgruva ruller av gårde helt alene!'],
  trHelp:['Er wird immer schneller! Schnell, tippe auf die Weiche! Dann fährt der Wagen auf das Abstellgleis.','It is going faster and faster! Quick, tap the switch! Then the cart goes onto the side track.','¡Va cada vez más rápido! ¡Rápido, toca el cambio de vía! Así el carro se va por la vía de al lado.','Den ruller fortere og fortere! Fort, trykk på sporvekselen! Da kjører vogna inn på sidesporet.'],
  trSwitch:['Klack! Super gemacht! Der Wagen fährt auf das Abstellgleis.','Clack! Well done! The cart goes onto the side track.','¡Clac! ¡Muy bien! El carro se va por la vía de al lado.','Klakk! Bra jobba! Vogna kjører inn på sidesporet.'],
  trAuto:['Klack! Der Bahnarbeiter hat die Weiche umgestellt!','Clack! The railway worker has changed the switch!','¡Clac! ¡El ferroviario ha cambiado la vía!','Klakk! Banearbeideren har lagt om sporvekselen!'],
  trHay:['Puff! Mitten in den Heuhaufen! Der Wagen steht still, und niemand ist verletzt.','Poof! Right into the haystack! The cart has stopped, and nobody is hurt.','¡Puf! ¡Justo en el montón de heno! El carro se ha parado y nadie se ha hecho daño.','Puff! Rett inn i høystakken! Vogna står stille, og ingen er skadet.'],
  trCoins:['Oh, ein paar Goldmünzen sind herausgefallen. Tippe sie an und sammle sie ein!','Oh, some gold coins fell out. Tap them to pick them up!','Oh, se han caído algunas monedas de oro. ¡Tócalas para recogerlas!','Å, noen gullmynter falt ut. Trykk på dem for å plukke dem opp!'],
  trDone:['Alles Gold ist wieder im Wagen. Hurra! Danke für deine Hilfe!','All the gold is back in the cart. Hooray! Thank you for helping!','Todo el oro está otra vez en el carro. ¡Hurra! ¡Gracias por ayudar!','Alt gullet er tilbake i vogna. Hurra! Takk for hjelpen!'],
  stop:['Halt!','Stop!','¡Para!','Stopp!'],
  /* narration: one short sentence for each step you can see */
  nTilt:['Das Schiff wird schief. Die Leute rufen um Hilfe.','The ship is leaning to one side. The people are calling for help.','El barco se inclina. La gente pide ayuda.','Skipet blir skjevt. Folkene roper om hjelp.'],
  nIn:['Ein Mensch steigt in den Korb.','A person climbs into the basket.','Una persona se sube a la cesta.','En person klatrer opp i kurven.'],
  nHeli:['Der Korb fährt nach oben, in den Hubschrauber.','The basket goes up, into the helicopter.','La cesta sube hasta el helicóptero.','Kurven går opp, inn i helikopteret.'],
  nMore:['Noch zwei Leute! Der Korb kommt wieder herunter.','Two more people! The basket comes down again.','¡Faltan dos personas! La cesta vuelve a bajar.','To personer til! Kurven kommer ned igjen.'],
  nBoat:['Die Leute springen ins Rettungsboot.','The people jump into the lifeboat.','La gente salta a la lancha salvavidas.','Folkene hopper ned i redningsbåten.'],
  nUpright:['Das Schiff ist wieder gerade. Es schwimmt!','The ship is upright again. It floats!','El barco está derecho otra vez. ¡Flota!','Skipet er rett igjen. Det flyter!'],
  nHome:['Der Hubschrauber fliegt zum Strand, und das Boot fährt hinterher.','The helicopter flies to the beach, and the boat follows.','El helicóptero vuela a la playa y la lancha va detrás.','Helikopteret flyr til stranda, og båten kjører etter.'],
  nTrain:['Der Personenzug fährt zurück in die Stadt und wartet dort.','The passenger train goes back to town and waits there.','El tren de pasajeros vuelve al pueblo y espera allí.','Passasjertoget kjører tilbake til byen og venter der.'],
  nStation:['Der Wagen saust am Bahnhof vorbei!','The cart whizzes past the station!','¡El carro pasa volando por la estación!','Vogna suser forbi stasjonen!'],
  nCoin:['Klirr! Die Münze fliegt zurück in den Wagen.','Clink! The coin flies back into the cart.','¡Clinc! La moneda vuelve al carro.','Klirr! Mynten flyr tilbake i vogna.'],
  nWorker:['Der Bahnarbeiter hilft beim Einsammeln.','The railway worker helps to pick them up.','El ferroviario ayuda a recogerlas.','Banearbeideren hjelper til med å plukke dem opp.'],
  nCheer:['Der Bergmann und der Bahnarbeiter freuen sich.','The miner and the railway worker are happy.','El minero y el ferroviario están contentos.','Gruvearbeideren og banearbeideren er glade.']};
ent('rescue','🛟',['die Rettung','the rescue','el rescate','redningen'],null);
ent('railswitch','🔀',['die Weiche','the track switch','el cambio de vía','sporvekselen'],null);
ent('goldcoin','🪙',['die Goldmünze','the gold coin','la moneda de oro','gullmynten'],null);
const run=k=>K.missionKind()===k;
/* speech waits for the line before to finish (it never cuts one off); stale lines are dropped */
const SQ=[];let sqQuiet=0;
/* tsay(k): say it soon; tsay(k,1): the success line, never dropped; tsay(k,{ok,age,front}): a narration line, dropped
   once its step is over (ok() false) or after age seconds; front puts it ahead of the waiting lines */
const tsay=(k,o)=>{const q={k,t:ST.T,keep:o===1||o===true,ok:o&&o.ok,age:(o&&o.age)||12};if(o&&o.front)SQ.unshift(q);else SQ.push(q);};
const busy=()=>typeof voiceBusy==='function'&&voiceBusy();
function speakTick(){if(!SQ.length){sqQuiet=busy()?0:sqQuiet+1;return;}
  if(busy()){sqQuiet=0;return;}if(++sqQuiet<3)return;
  while(SQ.length&&!SQ[0].keep&&(ST.T-SQ[0].t>SQ[0].age||SQ[0].ok&&!SQ[0].ok()))SQ.shift();
  const q=SQ.shift();if(q&&typeof say==='function')say(MT[q.k][li()]);sqQuiet=0;}
const talking=()=>SQ.length>0||busy();
const lerp=(a,b,u)=>a+(b-a)*u;
const CW=c=>{if(c&&innerWidth<innerHeight)c.w*=0.78;return c;};   // a phone held upright: come a little closer
const arms=(x,y,s,T,i,up)=>{const w=Math.sin(T*9+i*1.7)*3*s;g.lineCap='round';
  ln(SKIN[i%4],1.8*s,x-3.5*s,y-9*s,x-(up?7:6)*s,y-(up?17:5)*s+(up?w:0));ln(SKIN[i%4],1.8*s,x+3.5*s,y-9*s,x+(up?7:6)*s,y-(up?17:5)*s-(up?w:0));g.lineCap='butt';};
const SHIRT=['#FF5A5F','#3CC8F5','#FFC928','#7ED957','#B78CFF','#FF8A3D','#FFFFFF','#FF8FB1'];

/* =============================================================
   SHIP IN DISTRESS
============================================================= */
const SHIP_Y=2060,SPOTS=[56,40,24,8,-12,-28,-44,-60],BASKET_L=[80,-40],BOAT_START=[2215,1932],BOAT_BEACH=[2245,1930],HELI_LAND=[2385,1842],HS=2.3;
const cruiseX=()=>{const c=K.CRUISE;return c?c.x0+(c.x1-c.x0)*c.u:3100;};
const shipAt=()=>Math.max(2620,Math.min(3760,cruiseX()));
/* a point on the (tilted, sunk) ship, from its own coordinates */
function shipPt(d,lx,ly){const a=d.tilt,c=Math.cos(a),s=Math.sin(a);return {x:d.x+d.f*(lx*c-ly*s),y:SHIP_Y+d.sink+(lx*s+ly*c)};}
const seats=(B,i)=>({x:B.x-22+i*13,y:B.y-8});
function drawShip(d,T){
  g.save();g.translate(d.x,SHIP_Y+d.sink);g.scale(d.f,1);g.rotate(d.tilt+Math.sin(T*1.3)*0.01);
  poly('#FFFFFF',-115,-10,115,-10,104,6,-110,6);rr(-110,-26,214,16,3,'#FFFFFF');rr(-96,-40,180,14,3,'#FFFFFF');rr(-76,-52,130,12,3,'#FFFFFF');
  rr(-115,-2,230,4,0,'#2F5FD0');for(let r=0;r<3;r++)for(let k=0;k<14-r*3;k++)rr(-100+r*14+k*13,-22-r*13,7,5,1,'#5A7FB0');
  rr(-30,-72,16,22,3,'#2F5FD0');rr(-30,-72,16,5,2,'#2B2233');rr(0,-72,16,22,3,'#2F5FD0');rr(0,-72,16,5,2,'#2B2233');
  for(let k=0;k<6;k++)ell(-80+k*30,-27,8,3.4,'#FF8A3D');
  if(d.leak>0.05){g.fillStyle='#2B2233';g.beginPath();g.ellipse(70,-4,6,3.5,0,0,TAU);g.fill();}   // the hole near the bow
  rr(-110,-56,186,2,1,'#C9D0DB');for(let k=-108;k<76;k+=12)rr(k,-60,1.6,6,0,'#C9D0DB');         // deck railing
  // people waiting on the top deck: arms up and waving
  d.P.forEach((p,i)=>{if(p.st!=='deck')return;const hop=Math.abs(Math.sin(T*6+i))*2;kid(p.lx,-52-hop,p.shirt,SKIN[p.k],HAIR[p.k],1.35);arms(p.lx,-52-hop,1.35,T,i,1);});
  if(d.pump>0){const a=Math.min(1,d.pump);   // the pumps: two thick jets of water out of the side
    [[-60],[20]].forEach(([px],n)=>{g.save();g.lineCap='round';[[7,'rgba(120,200,255,.55)'],[3,'rgba(235,248,255,.95)']].forEach(([lw,c])=>{g.strokeStyle=c;g.lineWidth=lw*a;g.beginPath();
      g.moveTo(px,-14);g.quadraticCurveTo(px-30,-60-Math.sin(T*8+n)*4,px-62,8);g.stroke();});g.restore();});}
  g.restore();
  // the sea comes up over the bottom of the hull while it sinks a little
  g.fillStyle='rgba(69,168,226,.92)';g.beginPath();g.moveTo(d.x-128,SHIP_Y+4);
  for(let k=0;k<=16;k++){const x=d.x-128+k*16;g.lineTo(x,SHIP_Y+3+Math.sin(T*3+k)*1.6);}g.lineTo(d.x+128,SHIP_Y+16);g.lineTo(d.x-128,SHIP_Y+16);g.closePath();g.fill();
  ln('rgba(255,255,255,.75)',1.6,d.x-126,SHIP_Y+3,d.x+126,SHIP_Y+3);
  if(d.ph==='leak'||d.ph==='rescue')for(const p of d.P)if(p.st==='deck'){const q=shipPt(d,p.lx,-52);hit('rescue',q.x-14,q.y-40,q.x+14,q.y+4,{ref:'p'});}}
/* the big red and white rescue helicopter; the rope and basket hang from the winch under it */
function bigHeli(x,y,f,spin,fly){
  g.save();g.translate(x,y);g.scale(f*HS,HS);
  rr(-46,-12,32,6,3,'#FFFFFF');rr(-46,-10,32,2,0,'#E8443A');poly('#E8443A',-46,-12,-52,-26,-41,-12);
  const tr=6*Math.abs(Math.cos(spin*1.3));ln('#3A3F52',1.4,-48,-19-tr,-48,-19+tr);
  ell(0,-9,19,12,'#E8443A');rr(-17,-8,34,4,1,'#FFFFFF');ell(9,-12,8.5,6.5,'#BFE6FA');ell(11,-14,3,2,'rgba(255,255,255,.8)');
  rr(-7,-15,6,2,0,'#FFFFFF');rr(-5,-17,2,6,0,'#FFFFFF');   // the white cross
  ln('#555',1.6,-13,5,13,5);ln('#555',1.3,-8,5,-8,1);ln('#555',1.3,8,5,8,1);
  rr(-3,-24,6,4,1,'#555');ln('#555',1.2,-2,2,-2,6);
  const r=40*Math.abs(Math.cos(spin));ln('#3A3F52',2.2,-r,-24,r,-24);if(fly)ell(0,-24,40,2.4,'rgba(60,60,70,.22)');
  g.restore();
  if(fly&&Math.sin(ST.T*7)>0)LIGHTS.push(x,y-4,22,'#FF5050');}
const ropeTop=H=>({x:H.x-2*HS*H.f,y:H.y+6*HS});
function drawBasket(x,y,who){if(who){kid(x,y+6,who.shirt,SKIN[who.k],HAIR[who.k],1.35);arms(x,y+6,1.35,ST.T,who.k,1);}
  rr(x-13,y-2,26,14,3,'#FF8A3D');rr(x-13,y+2,26,3,0,'#FFFFFF');ln('#7E889C',1.4,x-13,y-2,x,y-16,x+13,y-2);}
function drawLifeboat(B,T){const x=B.x,y=B.y+Math.sin(T*3)*1.2,f=B.f;
  ell(x,y+3,44,6,'rgba(255,255,255,.4)');
  g.save();g.translate(x,y);g.scale(f,1);
  poly('#FF6A1F',-40,-10,42,-10,32,4,-36,4);rr(-40,-12,82,4,2,'#FFFFFF');rr(14,-30,20,18,3,'#FFFFFF');rr(17,-27,6,6,1,'#8ED2F4');rr(25,-27,6,6,1,'#8ED2F4');
  rr(21,-36,6,6,1,'#2F5FD0');kid(26,-12,'#FF6A1F',SKIN[1],HAIR[1],1.25);
  g.restore();
  B.seat.forEach((p,i)=>{const s=seats(B,i);kid(s.x,s.y+4,p.shirt,SKIN[p.k],HAIR[p.k],1.3);rr(s.x-5,s.y-8,10,6,2,'#FF8A3D');});
  if(B.go&&Math.random()<0.4&&PARTS.length<420)PARTS.push({x:x-f*40,y:y,vx:-f*(20+Math.random()*30),vy:-20-Math.random()*30,life:0,max:0.6,k:'drop',r:3.4,c:'#FFFFFF',gr:120});}
function shipStart(d){const T=ST.T;
  d.x=shipAt();d.f=K.CRUISE?K.CRUISE.d:1;d.tilt=0;d.sink=0;d.leak=0;d.pump=0;d.ph='leak';d.t0=T;d.helpT=T+2;
  if(K.CRUISE)K.CRUISE.hide=1;
  d.P=SPOTS.map((lx,i)=>({lx,shirt:SHIRT[i],k:i%4,st:'deck',i}));
  d.H={x:d.x-d.f*900,y:1640,f:d.f,ph:'wait',t0:T,len:0,n:0,cur:null,boost:0};
  d.B={x:BOAT_START[0],y:BOAT_START[1],f:1,ph:'wait',t0:T,seat:[],next:0,go:0};
  SND.ship&&SND.ship();later(1.4,()=>{if(run('ship'))SND.ship&&SND.ship();});SND.bell&&SND.bell();tsay('shipStart');
  later(2,()=>{if(run('ship'))tsay('nTilt',{ok:()=>d.H.ph==='wait'||d.H.ph==='in',age:5});});
  later(4,()=>{if(!run('ship'))return;SND.chop&&SND.chop();SND.wail&&SND.wail();tsay('shipGo');d.H.ph='in';d.H.t0=ST.T;d.H.sx=d.H.x;d.H.sy=d.H.y;d.B.ph='go';d.B.t0=ST.T;d.B.go=1;});}
function shipUpdate(dt,d,T){const H=d.H,B=d.B,age=T-d.t0;
  speakTick();
  if(d.ph==='leak'||d.ph==='rescue'){d.leak=Math.min(1,d.leak+dt*0.25);d.tilt=0.075*sm(d.leak);d.sink=8*sm(d.leak);
    const h=shipPt(d,70,-2);if(PARTS.length<420&&Math.random()<dt*14)PARTS.push({x:h.x+(Math.random()-0.5)*16,y:h.y,vx:(Math.random()-0.5)*50,vy:-60-Math.random()*60,life:0,max:0.8,k:'drop',r:3.6,c:'#E6F6FF',gr:240});
    if(T>d.helpT&&d.P.some(p=>p.st==='deck')){d.helpT=T+1.3+Math.random();const w=d.P.filter(p=>p.st==='deck'),p=w[(Math.random()*w.length)|0],q=shipPt(d,p.lx,-80);textP(q.x,q.y,MT.help[li()],'#FFFFFF',15);}}
  // the helicopter: flies in, lowers the basket, winches people up one by one
  const B0=shipPt(d,BASKET_L[0],BASKET_L[1]),hover={x:B0.x+2*HS*d.f,y:B0.y-170};
  if(H.ph==='in'){const u=Math.min(1,(T-H.t0)/5),e=sm(u);H.x=lerp(H.sx,hover.x,e);H.y=lerp(H.sy,hover.y,e)-Math.sin(u*Math.PI)*60;if(u>=1){H.ph='lower';d.ph='rescue';tsay('shipHelp');}}
  else if(H.ph!=='wait'&&H.ph!=='home'&&H.ph!=='land'&&H.ph!=='pumpwait'){H.x=hover.x;H.y=hover.y+Math.sin(T*1.6)*3;}
  const full=B0.y-12-ropeTop(H).y,fast=T<H.boost?3.2:1;
  if(H.ph==='lower'){H.len=Math.min(full,H.len+dt*120);if(H.len>=full){const p=d.P.slice(0,4).find(p=>p.st==='deck');
      if(p){if(!H.n)tsay('nIn',{ok:()=>H.n===0,age:9});H.ph='load';H.t0=T;H.cur=p;p.st='jump';p.t0=T;const q=shipPt(d,p.lx,-52);p.fx=q.x;p.fy=q.y;}else H.ph='up';}}
  else if(H.ph==='load'){if(T-H.t0>0.7/fast){H.cur.st='basket';H.ph='raise';}}
  else if(H.ph==='raise'){H.len=Math.max(0,H.len-dt*45*fast);if(H.len<=0){H.cur.st='heli';H.n++;H.cur=null;if(H.n===1)tsay('nHeli',{ok:()=>H.n<3,age:10});if(H.n===2)tsay('nMore',{ok:()=>H.n<4,age:9});SND.pop&&SND.pop();H.ph=H.n<4?'lower':'up';}}
  else if(H.ph==='up'){H.len=Math.max(0,H.len-dt*120);}
  // the lifeboat: out from the beach to the side of the ship, the others hop in
  const dock={x:d.x-d.f*40,y:SHIP_Y+30};
  if(B.ph==='go'){const dist=Math.hypot(dock.x-BOAT_START[0],dock.y-BOAT_START[1]),dur=Math.max(4.5,dist/250),u=Math.min(1,(T-B.t0)/dur),e=sm(u);
    B.x=lerp(BOAT_START[0],dock.x,e);B.y=lerp(BOAT_START[1],dock.y,e);B.f=dock.x>=BOAT_START[0]?1:-1;if(u>=1){B.ph='dock';B.go=0;B.next=T+1.2;tsay('shipBoat');}}
  else if(B.ph==='dock'){B.x=dock.x;B.y=dock.y;if(T>B.next){const p=d.P.slice(4).find(p=>p.st==='deck');
      if(p){p.st='hop';p.t0=T;const q=shipPt(d,p.lx,-52);p.fx=q.x;p.fy=q.y;p.seat=B.seat.length;if(!p.seat)tsay('nBoat',{ok:()=>d.P.slice(4).some(q=>q.st==='deck'||q.st==='hop'),age:10});B.seat.push(p);B.next=T+1.5;SND.hop&&SND.hop();}}}
  d.P.forEach(p=>{if(p.st==='hop'&&T-p.t0>0.8)p.st='boat';});
  // everyone off the ship: pump it dry, then helicopter and lifeboat go to the beach
  if(d.ph==='rescue'&&d.P.every(p=>p.st==='heli'||p.st==='boat')&&H.len<=0){d.ph='pump';d.t1=T;H.ph='pumpwait';B.ph='pumpwait';tsay('shipPump');SND.whoosh&&SND.whoosh();}
  if(d.ph==='pump'){const u=Math.min(1,(T-d.t1)/5);d.pump=Math.min(1,(T-d.t1)*2)*(u<0.9?1:(1-u)*10);d.leak=1-u;d.tilt=0.075*(1-sm(u));d.sink=8*(1-sm(u));
    if(u>=1){tsay('nUpright',{age:4});tsay('nHome',{ok:()=>d.ph==='home',age:8});d.ph='home';d.pump=0;H.ph='home';H.t0=T;H.sx=H.x;H.sy=H.y;B.ph='home';B.t0=T;B.sx=B.x;B.sy=B.y;B.go=1;SND.chop&&SND.chop();}}
  if(H.ph==='home'){const dist=Math.hypot(HELI_LAND[0]-H.sx,HELI_LAND[1]-H.sy),dur=Math.max(4.5,dist/280),u=Math.min(1,(T-H.t0)/dur);
    H.f=HELI_LAND[0]>=H.sx?1:-1;H.x=lerp(H.sx,HELI_LAND[0],sm(u));H.y=lerp(H.sy,HELI_LAND[1],sm(u))-Math.sin(u*Math.PI)*40;if(u>=1){H.ph='land';H.t0=T;}}
  if(B.ph==='home'){const dist=Math.hypot(BOAT_BEACH[0]-B.sx,BOAT_BEACH[1]-B.sy),dur=Math.max(4.5,dist/260),u=Math.min(1,(T-B.t0)/dur);
    B.f=BOAT_BEACH[0]>=B.sx?1:-1;B.x=lerp(B.sx,BOAT_BEACH[0],sm(u));B.y=lerp(B.sy,BOAT_BEACH[1],sm(u));if(u>=1){B.ph='beach';B.go=0;B.t0=T;}}
  if(d.ph==='home'&&H.ph==='land'&&B.ph==='beach'){d.ph='cheer';d.t1=T;SND.yay&&SND.yay();burst(2210,1830,'star',26,'#FFD23F');tsay('shipDone',1);
    d.P.forEach((p,i)=>{p.st='beach';p.bx=2112+i*27;p.by=1874+(i%2)*10;p.t0=T;p.ox=p.seat!=null?seats(B,p.seat).x:H.x;p.oy=p.seat!=null?B.y-6:H.y;});B.seat=[];
    if(K.CRUISE){const c=K.CRUISE;c.u=Math.max(0,Math.min(1,(d.x-c.x0)/(c.x1-c.x0)));c.hide=0;d.shown=1;}}
  if(d.ph==='cheer'){if(Math.random()<dt*3)burst(2110+Math.random()*220,1830,'star',4,['#FFD23F','#FF5A7A','#4FC3F7'][(Math.random()*3)|0]);
    if(T-d.t1>7&&(!talking()||T-d.t1>18))shipEnd(d);}
  if(age>110)shipEnd(d);}
function shipEnd(d){if(K.CRUISE&&!d.shown){const c=K.CRUISE;c.u=Math.max(0,Math.min(1,(d.x-c.x0)/(c.x1-c.x0)));}if(K.CRUISE)K.CRUISE.hide=0;SQ.length=0;K.missionEnd();}
function shipCam(d,T){if(!d||!d.H)return null;const H=d.H,B=d.B;
  if(d.ph==='cheer')return T-d.t1<6?{x:2260,y:1835,w:540}:null;
  if(d.ph==='home'){const x0=Math.min(H.x,B.x),x1=Math.max(H.x,B.x),y0=Math.min(H.y,B.y),y1=Math.max(H.y,B.y);return {x:(x0+x1)/2,y:(y0+y1)/2,w:Math.max(560,Math.min(1000,x1-x0+300))};}
  if(H.ph==='in'){const dx=Math.abs(H.x-d.x);if(dx<760)return {x:(H.x+d.x)/2,y:(H.y+SHIP_Y)/2+15,w:Math.max(580,dx+440)};}
  if(B.ph==='go'){const dx=Math.abs(B.x-d.x);if(dx<620)return {x:(B.x+d.x)/2,y:1975,w:Math.max(560,dx+320)};}
  return {x:d.x,y:1975,w:560};}
K.UPDATE.push(()=>{if(K.CRUISE&&K.CRUISE.hide&&!run('ship'))K.CRUISE.hide=0;if(SQ.length&&!run('ship')&&!run('train'))SQ.length=0;});   // however it ended, the real ship comes back
K.ACTIONS.ship={get view(){const x=shipAt();return [x-300,1830,x+300,2120];},start:shipStart,update:shipUpdate,cam:(d,T)=>CW(shipCam(d,T))};
K.DYN.push(L=>{if(!run('ship'))return;const d=K.MS.d;if(!d||!d.P)return;const T=ST.T,H=d.H,B=d.B;
  if(d.x+140>VIEW[0]&&d.x-140<VIEW[2])L.push({y:SHIP_Y,f:()=>drawShip(d,T)});
  if(B.ph!=='wait')L.push({y:B.y,f:()=>{drawLifeboat(B,T);if(B.ph==='dock'||B.ph==='go')hit('rescue',B.x-44,B.y-40,B.x+44,B.y+8,{ref:'b',moving:1});}});
  // people in the air: jumping into the basket or down into the boat, then out onto the beach
  d.P.forEach((p,i)=>{if(p.st==='jump'){const u=Math.min(1,(T-p.t0)/0.7),rt=ropeTop(H),to={x:rt.x,y:rt.y+H.len+6};
      L.push({y:SHIP_Y+1,f:()=>kid(lerp(p.fx,to.x,u),lerp(p.fy,to.y,u)-Math.sin(u*Math.PI)*16,p.shirt,SKIN[p.k],HAIR[p.k],1.35)});}
    else if(p.st==='hop'){const u=Math.min(1,(T-p.t0)/0.8),s=seats(B,p.seat);
      L.push({y:B.y+1,f:()=>kid(lerp(p.fx,s.x,u),lerp(p.fy,s.y+4,u)-Math.sin(u*Math.PI)*30,p.shirt,SKIN[p.k],HAIR[p.k],1.35)});}
    else if(p.st==='beach'){const u=Math.min(1,(T-p.t0)/1.6),x=lerp(p.ox,p.bx,sm(u)),y=lerp(p.oy,p.by,sm(u)),hop=u>=1?Math.abs(Math.sin(T*7+i))*8:Math.abs(Math.sin(u*Math.PI*3))*5;
      L.push({y,f:()=>{kid(x,y-hop,p.shirt,SKIN[p.k],HAIR[p.k],1.35);arms(x,y-hop,1.35,T,i,u>=1);}});}});
  if(H.ph!=='wait')L.push({y:H.ph==='land'?HELI_LAND[1]:99999,f:()=>{const fly=H.ph!=='land'||T-H.t0<2.5,rt=ropeTop(H);
    if(H.len>0){ln('#3A3F52',1.6,rt.x,rt.y,rt.x,rt.y+H.len-14);drawBasket(rt.x,rt.y+H.len,H.cur&&H.cur.st==='basket'?H.cur:null);
      hit('rescue',rt.x-22,rt.y+H.len-24,rt.x+22,rt.y+H.len+16,{ref:'k',moving:1});}
    bigHeli(H.x,H.y,H.f,fly?T*30:T*(H.ph==='land'?Math.max(0.3,30-(T-H.t0)*10):0.3),fly);
    // the people already up there look out of the open door
    for(let k=0;k<H.n&&H.ph!=='land';k++){const s=H.x-H.f*(4+k*7)*HS*0.5;circ(s,H.y-18,5,SKIN[d.P[k].k]);}}});});
TAP.rescue=ref=>{if(!run('ship'))return true;const d=K.MS.d,T=ST.T;if(!d||!d.H)return true;
  const H=d.H,B=d.B;H.boost=T+1.6;if(B.ph==='dock')B.next=Math.min(B.next,T+0.15);
  if(H.ph==='lower'||H.ph==='load'||H.ph==='raise'){const rt=ropeTop(H);textP(rt.x+20,rt.y+H.len-10,MT.up[li()],'#FFD23F',16);burst(rt.x,rt.y+H.len,'star',6,'#FFD23F');}
  swp(300,700,0.25,'sine',0.07);return true;};

/* =============================================================
   RUNAWAY GOLD CART
============================================================= */
const RY=1255,CART0=3772,XS=3290,SIDE=[[XS,RY],[3222,RY],[3172,1318]],HAY=[3150,1338],LEVER=[3266,1300],WORKER=[3298,1318],MINER=[3800,1262];
const bez=(u)=>{const [a,b,c]=SIDE,v=1-u;return {x:v*v*a[0]+2*v*u*b[0]+u*u*c[0],y:v*v*a[1]+2*v*u*b[1]+u*u*c[1],
  a:Math.atan2(2*v*(b[1]-a[1])+2*u*(c[1]-b[1]),2*v*(b[0]-a[0])+2*u*(c[0]-b[0]))+Math.PI};}
const SIDE_LEN=(()=>{let l=0,p=bez(0);for(let k=1;k<=20;k++){const q=bez(k/20);l+=Math.hypot(q.x-p.x,q.y-p.y);p=q;}return l;})();
const COIN_AT=[[3092,1352],[3112,1374],[3146,1384],[3176,1366],[3098,1328],[3204,1338],[3134,1360]];
function cartPos(d){if(d.on==='side'){const p=bez(Math.min(1,d.s/SIDE_LEN));return {x:p.x,y:p.y,a:p.a-Math.PI};}return {x:d.cx,y:RY,a:0};}
function drawCart(x,y,a,full,T,v){g.save();g.translate(x,y+5);g.rotate(a);g.scale(1.45,1.45);
  ell(0,0,20,3,'rgba(0,0,0,.2)');
  if(full)for(let k=0;k<7;k++){const cx=-12+k*4,cy=-23-(k%3===1?4:k%2*2);circ(cx,cy,4.2,'#E0A800');circ(cx,cy,3.2,'#FFD23F');}
  poly('#7E889C',-19,-22,19,-22,15,-6,-15,-6);rr(-20,-24,40,4,2,'#5F6B80');rr(-12,-17,24,3,1,'#9AA4B8');
  const sp=x/6;[[-9],[9]].forEach(([wx])=>{circ(wx,-4,5,'#3A3F52');circ(wx,-4,2,'#9AA4B8');ln('#9AA4B8',1,wx+Math.cos(sp)*4,-4+Math.sin(sp)*4,wx-Math.cos(sp)*4,-4-Math.sin(sp)*4);});
  g.restore();
  if(full&&Math.sin(T*5)>0.6)LIGHTS.push(x,y-30,26,'#FFE680');
  if(v>90&&Math.random()<0.5&&PARTS.length<420)PARTS.push({x:x+8,y:y+2,vx:30+Math.random()*40,vy:-30-Math.random()*40,life:0,max:0.4,k:'star',r:2.4,c:'#FFB13B',gr:200});}
function worker(x,y,T,cheer,pull){kid(x,y,'#FF8A1F',SKIN[2],HAIR[1],1.4);rr(x-6,y-14,12,3,1,'#FFF27A');rr(x-6.5,y-30,13,4,2,'#2F5FD0');rr(x-1,y-33,9,3,1,'#2F5FD0');
  if(cheer)arms(x,y-Math.abs(Math.sin(T*7))*6,1.4,T,2,1);else if(!pull)arms(x,y,1.4,T,2,Math.sin(T*2)>0);}
function miner(x,y,T,run2,cheer){const hop=run2||cheer?Math.abs(Math.sin(T*10))*4:0;kid(x,y-hop,'#8A5A3B',SKIN[0],HAIR[0],1.4);rr(x-7,y-hop-30,14,5,2,'#FFC928');circ(x,y-hop-30,2.4,'#FFF8C0');arms(x,y-hop,1.4,T,0,1);}
function trainStart(d){const T=ST.T;Object.assign(d,{cx:CART0,v:0,on:'main',s:0,sw:0,ph:'loose',t0:T,coins:[],got:0,hintT:0});
  // the passenger train goes back to the town station and waits there until it is all over
  const s=TRAIN;if(s){s.ride=false;if(s.leg!==1){s.leg=1;s.from=s.c;s.dir=-1;s.dur=Math.max(5,Math.abs(450-s.c)/210);s.t=0;s.dwell=false;SND.whistle&&SND.whistle();}}
  SND.bell&&SND.bell();tsay('trStart');
  later(1,()=>{if(run('train'))tsay('nTrain',{ok:()=>!d.sw,age:6});});
  later(1.2,()=>{if(run('train')){const q=MINER;textP(q[0],q[1]-48,MT.stop[li()],'#FFFFFF',16);}});
  later(2.4,()=>{if(run('train')&&d.ph==='loose'){d.ph='roll';tsay('trHelp',{ok:()=>!d.sw,front:1,age:9});swp(200,90,0.6,'sawtooth',0.05);}});}
function flipSwitch(d,auto){if(d.sw)return;d.sw=ST.T;d.auto=!!auto;SND.pop&&SND.pop();swp(900,300,0.12,'square',0.06);burst(LEVER[0],LEVER[1]-30,'star',10,'#FFD23F');tsay(auto?'trAuto':'trSwitch');}
function trainUpdate(dt,d,T){speakTick();
  const s=TRAIN;if(s&&s.leg===1&&s.dwell)s.t=0;   // hold the passenger train at the town station
  if(d.ph==='roll'){d.v=Math.min(175,d.v+dt*15);
    if(d.on==='main'){d.cx-=d.v*dt;
      if(s&&s.leg===1&&!s.dwell){const tail=s.c+139;if(d.cx<tail+60&&d.cx>s.c)d.cx=tail+60;}   // never catch up with the train
      if(!d.sw&&d.cx<XS+70)flipSwitch(d,1);
      if(!d.past&&d.cx<3560){d.past=1;tsay('nStation',{ok:()=>!d.sw,age:3});}
      if(d.cx<=XS){d.on='side';d.s=XS-d.cx;}}
    else{d.v=Math.max(70,d.v-dt*40);d.s+=d.v*dt;if(d.s>=SIDE_LEN){d.s=SIDE_LEN;d.ph='hay';d.t1=T;hayPoof(d);}}
    if(Math.random()<dt*6){const p=cartPos(d);puff(p.x+20,p.y-4,{c:'#E2C89A',r:4,vy:-10,max:1});}}
  if(d.ph==='hay'&&T-d.t1>2.6){d.ph='coins';d.t1=T;tsay('trCoins');}
  if(d.ph==='coins'){const ready=d.coins.filter(c=>!c.back);if(T-d.t1>9&&ready.length&&T>(d.autoT||0)){d.autoT=T+1.3;if(!d.helped){d.helped=1;tsay('nWorker',{ok:()=>d.ph==='coins',age:4});}coinBack(d,ready[0]);}
    if(d.coins.every(c=>c.back&&T-c.back>0.6)){d.ph='done';d.t1=T;SND.yay&&SND.yay();burst(HAY[0],HAY[1]-50,'star',26,'#FFD23F');tsay('trDone',1);tsay('nCheer',{age:12});}}
  if(d.ph==='done'&&T-d.t1>6&&(!talking()||T-d.t1>18)){SQ.length=0;K.missionEnd();}}
function hayPoof(d){K.shake=Math.max(K.shake||0,2.2);SND.splash&&SND.splash();SND.pop&&SND.pop();
  for(let i=0;i<26&&PARTS.length<460;i++){const a=Math.random()*TAU,v=60+Math.random()*120;PARTS.push({x:HAY[0]+(Math.random()-0.5)*30,y:HAY[1]-24,vx:Math.cos(a)*v,vy:Math.sin(a)*v-90,life:0,max:1.4,k:'leaf',r:4+Math.random()*3,c:Math.random()<0.5?'#F2D46B':'#E0B84A',gr:160});}
  for(let i=0;i<8;i++)puff(HAY[0]+(Math.random()-0.5)*50,HAY[1]-20,{c:'#F3E3B0',r:9,vy:-24,max:1.8});
  later(0.5,()=>{if(run('train'))tsay('trHay');});
  const p=cartPos(d);d.coins=COIN_AT.map(([x,y])=>({x,y,fx:p.x,fy:p.y-34,t0:ST.T,back:0}));}
function coinBack(d,c){if(c.back)return;c.back=ST.T;SND.ding&&SND.ding();d.got++;if(d.got===1&&!d.helped)tsay('nCoin',{ok:()=>d.ph==='coins',age:4});}
function trainCam(d,T){if(!d||d.cx==null)return null;
  if(d.ph==='loose'||d.ph==='roll'){const p=cartPos(d);if(d.on==='side')return {x:(p.x+HAY[0])/2+20,y:1290,w:520};
    const dx=Math.abs(p.x-XS);return {x:(p.x+XS)/2,y:1262,w:Math.max(500,Math.min(820,dx+300))};}
  if(d.ph==='done'&&T-d.t1>5)return null;
  return {x:HAY[0]+30,y:1320,w:460};}
K.ACTIONS.train={view:[3230,1100,3830,1420],start:trainStart,update:trainUpdate,cam:(d,T)=>CW(trainCam(d,T))};
/* the side track, the haystack and the switch are on the ground under everything else */
K.GROUND1.push(()=>{if(!run('train'))return;if(VIEW[2]<3080||VIEW[0]>3330)return;const d=K.MS.d;if(!d||d.cx==null)return;
  g.save();g.lineCap='round';
  for(let k=0;k<=18;k++){const p=bez(k/18),nx=Math.sin(p.a),ny=-Math.cos(p.a);ln('#7B5B45',4,p.x-nx*10,p.y-ny*10,p.x+nx*10,p.y+ny*10);}
  [-6,6].forEach(o=>{g.strokeStyle='#8F96A3';g.lineWidth=3;g.beginPath();for(let k=0;k<=18;k++){const p=bez(k/18),nx=Math.sin(p.a),ny=-Math.cos(p.a);k?g.lineTo(p.x+nx*o,p.y+ny*o):g.moveTo(p.x+nx*o,p.y+ny*o);}g.stroke();});
  // the moving switch blade: straight on, or bent over onto the side track
  const on=d.sw?Math.min(1,(ST.T-d.sw)/0.3):0,bx=XS+40,by0=RY+6,by1=RY;
  ln('#C9D0DB',3,bx,lerp(by0,by1+6,0),XS-6,lerp(by0,RY+6+on*5,1));
  g.restore();});
K.DYN.push(L=>{if(!run('train'))return;const d=K.MS.d;if(!d||d.cx==null)return;const T=ST.T,p=cartPos(d);
  if(VIEW[2]<3050||VIEW[0]>3900)return;
  // the haystack, with a buffer stop behind it
  L.push({y:HAY[1]+4,f:()=>{const squash=d.ph!=='loose'&&d.ph!=='roll'?Math.max(0,1-(T-d.t1)/0.6):0,[hx,hy]=HAY;
    rr(hx-34,hy-30,10,30,2,'#B8392A');rr(hx-38,hy-34,18,8,2,'#E8443A');
    ell(hx,hy-2,44,10,'#C9A040');ell(hx,hy-18-squash*4,40+squash*6,22-squash*6,'#E8C25A');ell(hx-8,hy-34,26,14,'#F2D46B');
    g.strokeStyle='#C9A040';g.lineWidth=1.2;g.beginPath();for(let k=0;k<9;k++){const sx=hx-30+k*7;g.moveTo(sx,hy-6);g.lineTo(sx+3,hy-26+(k%3)*4);}g.stroke();}});
  // the cart: rolling, or stuck in the hay (tilted, nose in)
  const inHay=d.ph!=='loose'&&d.ph!=='roll';
  L.push({y:inHay?HAY[1]+6:p.y+6,f:()=>{if(inHay){drawCart(HAY[0]+26,HAY[1]-4,-0.25,true,T,0);ell(HAY[0]+8,HAY[1]-10,22,12,'#F2D46B');}
    else{const wob=d.ph==='loose'?Math.sin(T*18)*0.04:0;drawCart(p.x,p.y,p.a+wob,true,T,d.v);
      if(d.v>60){g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;for(let k=0;k<3;k++){g.beginPath();g.moveTo(p.x+34,p.y-30+k*9);g.lineTo(p.x+34+d.v*0.25,p.y-30+k*9);g.stroke();}}}}});
  // the switch lever and its blinking lamp; the railway worker next to it
  L.push({y:LEVER[1],f:()=>{const [lx,ly]=LEVER,on=d.sw?Math.min(1,(T-d.sw)/0.3):0,a=-0.6+on*1.2,blink=!d.sw&&Math.sin(T*10)>0;
    rr(lx-12,ly-8,24,8,2,'#5A3A2A');g.save();g.translate(lx,ly-6);g.rotate(a);rr(-2.5,-34,5,34,2,'#C9D0DB');circ(0,-36,6,'#E8443A');g.restore();
    rr(lx+14,ly-40,4,40,1,'#3A3F52');circ(lx+16,ly-44,7,'#2B2233');circ(lx+16,ly-44,5,d.sw?'#3BD16F':blink?'#FF3B3B':'#7A2A2A');LIGHTS.push(lx+16,ly-44,d.sw||blink?30:0,d.sw?'#3BD16F':'#FF4040');
    if(!d.sw&&d.ph==='roll'){const pulse=1+Math.sin(T*8)*0.15;g.save();g.translate(lx,ly-70);g.scale(pulse,pulse);g.font='28px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('👇',0,0);g.restore();
      g.strokeStyle='rgba(255,210,63,'+(0.5+0.5*Math.sin(T*8))+')';g.lineWidth=3;g.beginPath();g.arc(lx,ly-24,30,0,TAU);g.stroke();}
    hit('railswitch',lx-36,ly-62,lx+36,ly+10,{});}});
  L.push({y:WORKER[1],f:()=>worker(WORKER[0],WORKER[1],T,d.ph==='done'||d.ph==='hay',false)});
  // the miner by the mine: calls after the cart, cheers at the end
  if(VIEW[2]>3700)L.push({y:MINER[1]+30,f:()=>miner(MINER[0],MINER[1]+30,T,d.ph==='roll',d.ph==='done')});
  // the spilled gold coins: they fly out of the cart, wait on the sand, and fly back in when tapped
  d.coins.forEach((c,i)=>{const u=Math.min(1,(T-c.t0)/0.7);let x=lerp(c.fx,c.x,u),y=lerp(c.fy,c.y,u)-Math.sin(u*Math.PI)*50;
    if(c.back){const v=Math.min(1,(T-c.back)/0.5);if(v>=1)return;const tx=HAY[0]+26,ty=HAY[1]-40;x=lerp(c.x,tx,v);y=lerp(c.y,ty,v)-Math.sin(v*Math.PI)*40;}
    L.push({y:c.y,f:()=>{const sp=Math.cos(T*4+i);g.save();g.translate(x,y-8);g.scale(Math.max(0.25,Math.abs(sp)),1);circ(0,0,9,'#C08A00');circ(0,0,7.2,'#FFD23F');rr(-1.5,-4,3,8,1,'#E0A800');g.restore();
      if(!c.back&&u>=1){if(Math.sin(T*6+i*2)>0.7)LIGHTS.push(x,y-8,18,'#FFE680');hit('goldcoin',x-18,y-28,x+18,y+8,{ref:i});}}});});});
TAP.railswitch=()=>{if(!run('train'))return undefined;const d=K.MS.d;if(d&&d.ph==='roll'&&d.on==='main')flipSwitch(d,0);else if(d&&!d.sw&&d.ph==='loose'){d.ph='roll';flipSwitch(d,0);}return true;};
TAP.goldcoin=ref=>{if(!run('train'))return true;const d=K.MS.d;if(!d||!d.coins)return true;const c=d.coins[ref];if(c&&!c.back){coinBack(d,c);burst(c.x,c.y-10,'star',8,'#FFD23F');}return true;};
});
