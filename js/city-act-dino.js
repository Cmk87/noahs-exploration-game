/* 🚨 town emergency (dino) — see "More emergencies" in js/city-events.js.
   THE T. REX GETS OUT: the lamps flash and the park siren wails, the T. rex (the valley's own one: js/city-valley.js
   hides its T. rex while this runs) pushes the grand gate open and stomps down the jeep trail into the jungle, curious,
   not angry. The park rangers race after it in their jeep and throw giant steaks along the trail back to the gate;
   the T. rex follows the food home, the gate slams shut behind it, it munches, burps, and the rangers cheer.
   Noah taps the T. rex, the ground next to it or the ranger jeep to throw more steaks (it also goes home by itself). */
(window.CITY_ACTS=window.CITY_ACTS||[]).push(function(K){
const {rr,circ,ell,poly,ln,ent,hit,later,puff,burst,textP,PARTS,LIGHTS,SND,swp,li,ST,TAP,VIEW,TAU,g,wheel}=K;
const V=K.VALLEY;if(!V)return;   // the valley exports drawTrex, trexHome, PARK, calm
const NAME='dino';
const MT={
  start:['Alarm! Alarm! Der T-Rex will aus dem Dino-Park!','Alarm! Alarm! The T. rex wants to get out of the dino park!','¡Alarma! ¡Alarma! ¡El tiranosaurio quiere salir del parque de dinosaurios!','Alarm! Alarm! T. rex vil ut av dinoparken!'],
  out:['Das Tor ist auf! Der T-Rex stapft in den Dschungel.','The gate is open! The T. rex stomps into the jungle.','¡La puerta está abierta! El tiranosaurio entra en la selva.','Porten er åpen! T. rex tramper inn i jungelen.'],
  rangers:['Die Ranger kommen mit dem Jeep! Sie haben riesige Steaks dabei.','The rangers are coming in their jeep! They have giant steaks with them.','¡Vienen los guardas en su jeep! Traen unos filetes enormes.','Parkvokterne kommer i jeepen! De har med seg kjempestore biffer.'],
  help:['Tippe auf den T-Rex oder den Jeep! Dann fliegt ein Steak, und der T-Rex läuft hinterher.','Tap the T. rex or the jeep! Then a steak flies, and the T. rex follows it.','¡Toca el tiranosaurio o el jeep! Así vuela un filete, y el tiranosaurio va detrás.','Trykk på T. rex eller jeepen! Da flyr en biff, og T. rex går etter den.'],
  home:['Geschafft! Der T-Rex ist wieder im Park, und das Tor ist zu!','Hooray! The T. rex is back in the park, and the gate is shut!','¡Lo logramos! El tiranosaurio está otra vez en el parque, ¡y la puerta está cerrada!','Hurra! T. rex er tilbake i parken, og porten er stengt!'],
  burp:['Rülps! Danke für das leckere Essen!','Burp! Thank you for the yummy food!','¡Buarp! ¡Gracias por la comida tan rica!','Rap! Takk for den gode maten!'],
  // the narrator: one short sentence for each step you can see (skipped when its step is already over)
  nGate:['Die Warnlampen blinken. Der T-Rex läuft zum Tor.','The warning lamps are flashing. The T. rex walks to the gate.','Las luces de alarma parpadean. El tiranosaurio camina hacia la puerta.','Varsellampene blinker. T. rex går mot porten.'],
  nPush:['Er drückt mit dem Kopf gegen das Tor!','It pushes the gate with its head!','¡Empuja la puerta con la cabeza!','Den dytter porten med hodet!'],
  nSniff:['Er schnüffelt. Was riecht da so gut?','It sniffs. What smells so good?','Olfatea. ¿Qué huele tan bien?','Den snuser. Hva er det som lukter så godt?'],
  nLook:['Er ist nicht böse, nur neugierig. Er schaut sich um.','It is not angry, just curious. It looks around.','No está enfadado, solo tiene curiosidad. Mira a su alrededor.','Den er ikke sint, bare nysgjerrig. Den ser seg rundt.'],
  nThrow:['Die Ranger werfen ein großes Steak.','The rangers throw a big steak.','Los guardas lanzan un filete grande.','Parkvokterne kaster en stor biff.'],
  nEat:['Der T-Rex frisst das Steak. Lecker!','The T. rex eats the steak. Yummy!','El tiranosaurio se come el filete. ¡Qué rico!','T. rex spiser biffen. Nam!'],
  nFollow:['Er läuft dem Essen nach, zurück zum Park.','It follows the food, back to the park.','Sigue la comida, de vuelta al parque.','Den følger maten, tilbake til parken.'],
  nJeep:['Der Jeep fährt schnell durch das Tor.','The jeep drives quickly through the gate.','El jeep pasa rápido por la puerta.','Jeepen kjører fort gjennom porten.'],
  nDrum:['Zur Belohnung bekommt er eine Riesenkeule.','As a reward, it gets a giant drumstick.','De premio, recibe un muslo gigante.','Som belønning får den et kjempelår.'],
  nHome:['Der T-Rex stapft zufrieden nach Hause.','The T. rex stomps happily back home.','El tiranosaurio vuelve feliz a su sitio.','T. rex tramper fornøyd hjem.']};
const W={slam:['RUMMS!','SLAM!','¡PUM!','SMELL!'],sniff:['Schnüff, schnüff!','Sniff, sniff!','¡Snif, snif!','Snus, snus!'],yum:['Mampf!','Chomp!','¡Ñam!','Nam!'],
  burp:['RÜLPS!','BURP!','¡BUARP!','RAP!'],yay:['Hurra!','Hooray!','¡Hurra!','Hurra!'],roar:['ROAR!','ROAR!','¡GROAR!','ROAR!']};
ent('rangerjeep','🚙',['der Ranger-Jeep','the ranger jeep','el jeep de los guardas','parkvokterjeepen'],null);
const on=()=>K.missionKind()===NAME;
const tsayAt=(d,k,phs)=>{const T=ST.T,at=Math.max(T,d.sayAt||0),txt=MT[k][li()];d.sayAt=at+1.2+txt.length*0.075;   // never cut a sentence off
  later(at-T,()=>{if(on()&&MS().d===d&&(!phs||phs.includes(d.ph))&&typeof say==='function')say(MT[k][li()]);});};
/* a narrator line: dropped when the voice is still busy for a while, or when its step is over by the time it would be said */
const narr=(d,k,phs)=>{if((d.sayAt||0)-ST.T>4)return;tsayAt(d,k,phs);};
const MS=()=>K.MS;
const inV=(x0,y0,x1,y1)=>x1>VIEW[0]&&x0<VIEW[2]&&y1>VIEW[1]&&y0<VIEW[3];
const ease=u=>u<=0?0:u>=1?1:u*u*(3-2*u);

/* the way out: the valley's jeep trail from inside the park down to the gate (K.VALLEY: PGX 2240, PGY 450), then the
   jungle trail (K.JTRAIL from js/city-jungle.js) round the east side of the temple down to the jungle path at y≈752 */
const GX=V.PGX||2240,GY=V.PGY||450,TRY=V.TRY||300;
const P=[[GX+60,GY-180],[GX+36,GY-102],[GX,GY-24]];
(K.JTRAIL||[[GX,GY+30],[GX+100,GY+120],[GX+110,GY+220],[GX+90,752]]).forEach(p=>{if(p[1]>GY-10)P.push([p[0],p[1]]);});
const CL=[0];for(let i=1;i<P.length;i++)CL.push(CL[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
const PL=CL[CL.length-1];
const AT={x:0,y:0,dx:0,dy:0};
function pathAt(s){s=Math.max(0,Math.min(PL,s));let i=1;while(i<P.length-1&&CL[i]<s)i++;const l=CL[i]-CL[i-1],u=l?(s-CL[i-1])/l:0;
  AT.dx=P[i][0]-P[i-1][0];AT.dy=P[i][1]-P[i-1][1];AT.x=P[i-1][0]+AT.dx*u;AT.y=P[i-1][1]+AT.dy*u;return AT;}
const HOME_S=24,GATE_S=160,END_S=PL-4,STEP=52,OUTL=END_S-GATE_S;
const SNIFF_S=GATE_S+OUTL*0.69,SIDE_GO=GATE_S+OUTL*0.86,OUTV=25*Math.max(1,OUTL/245);   // the walk out takes about as long as it always did
const SIDE_OUT=[GX-100,GY+80],SIDE_IN=[GX-78,GY-72],JEEP0=[GX,GY+32];   // where the rangers wait in the jungle, inside the park, and park
K.dinoPath={P,PL,HOME_S,GATE_S,END_S};   // for the test

/* ---------- sounds ---------- */
const S={roar:()=>{if(typeof roar==='function')roar(true);else{swp(160,60,1.2,'sawtooth',0.14);}},
  step:()=>{swp(90,38,0.22,'sine',0.16);},
  boom:()=>{if(typeof noise==='function')noise(0.5,0.25);swp(110,40,0.45,'sine',0.22);},
  chomp:()=>{[0,0.16].forEach(t=>swp(260,120,0.09,'square',0.05,t));},
  burp:()=>{swp(130,62,0.7,'sawtooth',0.12);swp(90,50,0.7,'sine',0.1);},
  toss:()=>{swp(500,1200,0.25,'sine',0.06);},
  beep:()=>{swp(700,700,0.12,'square',0.04);swp(900,900,0.12,'square',0.04,0.16);}};

/* ---------- the action ---------- */
function start(d){const T=ST.T;V.calm();
  Object.assign(d,{t0:T,ph:'alarm',pt:T,x:V.trexHome(T),y:TRY,f:-1,s:0,walk:0,roarO:0,step:0,lastStep:0,prints:[],steaks:[],munch:0,eaten:0,
    jx:JEEP0[0],jy:JEEP0[1],jf:1,jph:'park',jpt:T,js:0,jgo:0,jThrow:-9,nextAuto:0,opened:0,sayAt:0,taps:0,lastNear:-9});
  V.PARK.alarmOn=1;SND.wail&&SND.wail();S.roar();tsayAt(d,'start');}
function setPh(d,ph){d.ph=ph;d.pt=ST.T;}
function moveTo(d,kx,ky,tx,ty,v,dt){const dx=tx-d[kx],dy=ty-d[ky],l=Math.hypot(dx,dy);if(l<=v*dt){d[kx]=tx;d[ky]=ty;return true;}d[kx]+=dx/l*v*dt;d[ky]+=dy/l*v*dt;return false;}
function trexOnPath(d){const p=pathAt(d.s);d.x=p.x;d.y=p.y;}
function throwSteak(d,byNoah){if(d.ph!=='lure')return false;const T=ST.T;
  let s=d.s;for(const k of d.steaks)s=Math.min(s,k.s);s=Math.max(HOME_S,s-STEP);
  if(d.steaks.length>=5||(s<=HOME_S&&d.steaks.some(k=>k.s<=HOME_S+1)))return false;
  const p=pathAt(s);d.steaks.push({s,x:p.x+(Math.random()-0.5)*10,y:p.y+3,fx:d.jx-d.jf*14,fy:d.jy-62,t0:T,rot:Math.random()*TAU});
  d.jThrow=T;d.nextAuto=T+2.4;S.toss();if(byNoah){d.taps++;textP(d.jx,d.jy-90,'🥩','#FFFFFF',20);}return true;}
const landed=(k,T)=>T-k.t0>=0.6;

function update(dt,d,T){const pu=T-d.pt;d.walk=0;d.roarO=0;
  // keep the gate doors open while the T. rex is out (the valley closes them 9 s after PARK.open)
  if(d.opened&&!d.shut&&T-d.opened>2)V.PARK.open=T-2;
  switch(d.ph){
  case 'alarm':d.roarO=pu<1.6?Math.min(1,pu*3)*(pu>1.2?(1.6-pu)*2.5:1):0;d.f=-1;if(pu>2.4){setPh(d,'toGate');narr(d,'nGate',['toGate','push']);}break;
  case 'toGate':{d.walk=1;if(!d.onP){const p=pathAt(0);d.f=p.x<d.x?-1:1;if(moveTo(d,'x','y',p.x,p.y,62,dt))d.onP=1;}
    else{d.s+=58*dt;trexOnPath(d);d.f=-1;if(d.s>=GATE_S){d.s=GATE_S;setPh(d,'push');narr(d,'nPush',['push']);}}break;}
  case 'push':{trexOnPath(d);d.f=-1;const n=Math.sin(pu*9)*3*(pu<1.6?1:0);d.y+=n>0?n:0;
    if(pu>0.8&&!d.opened){d.opened=T;V.PARK.open=T;S.boom();K.shake=Math.max(K.shake||0,6);textP(GX,GY-180,W.slam[li()],'#FFE14D',26);
      for(let i=0;i<8;i++)puff(GX-50+i*14,GY-5,{c:'#C9B48A',r:7,max:1.2,vy:-12});burst(GX,GY-20,'star',10,'#FFB13B');}
    if(pu>2.2){setPh(d,'out');S.roar();d.roarT=T;SND.wail&&SND.wail();tsayAt(d,'out');}break;}
  case 'out':case 'out2':{d.walk=1;d.s+=OUTV*dt;trexOnPath(d);d.f=AT.dx<-2?-1:1;
    if(T-(d.roarT||0)<1.2)d.roarO=Math.min(1,(T-d.roarT)*4);
    if(d.ph==='out'&&d.s>=SNIFF_S){setPh(d,'sniff');narr(d,'nSniff',['sniff','out2']);textP(d.x+d.f*70,d.y-120,W.sniff[li()],'#FFFFFF',17);}
    if(d.s>=END_S){d.s=END_S;setPh(d,'look');narr(d,'nLook',['look']);d.roarT=T;S.roar();textP(d.x+d.f*60,d.y-130,W.roar[li()],'#FFFFFF',20);}break;}
  case 'sniff':{trexOnPath(d);d.f=pu<1.1?1:-1;if(Math.random()<dt*6)puff(d.x+d.f*80,d.y-78,{c:'#FFFFFF',r:3,max:0.7,vx:-d.f*20,vy:-6});
    if(pu>1.2&&!d.q){d.q=1;textP(d.x,d.y-140,'?','#FFE14D',26);}if(pu>2.4)setPh(d,'out2');break;}
  case 'look':{trexOnPath(d);d.roarO=pu<1.4?Math.min(1,pu*4)*(pu>1?(1.4-pu)*2.5:1):0;d.f=pu>2?-1:1;
    if(d.jph==='follow'&&pu>2){setPh(d,'lure');narr(d,'nThrow',['lure']);tsayAt(d,'help');d.nextAuto=T+0.8;}break;}
  case 'lure':{
    if(T<d.munch){d.roarO=0.3+Math.sin(T*16)*0.3;break;}
    const k=d.steaks[0];
    if(k&&landed(k,T)){const v=Math.min(78,32+18*(d.steaks.length-1))*OUTV/25,dir=Math.sign(k.s-d.s);d.walk=1;
      d.s+=dir*Math.min(Math.abs(k.s-d.s),v*dt);trexOnPath(d);d.f=(dir<0?-AT.dx:AT.dx)<-2?-1:1;
      if(Math.abs(k.s-d.s)<1){d.steaks.shift();d.eaten++;if(d.eaten===1)narr(d,'nEat',['lure']);if(d.eaten===3)narr(d,'nFollow',['lure']);d.munch=T+(d.steaks.length?0.45:0.8);S.chomp();textP(d.x+d.f*60,d.y-100,W.yum[li()],'#FFFFFF',16);
        PARTS.push({x:d.x+d.f*60,y:d.y-80,vx:0,vy:-30,life:0,max:1.4,k:'emoji',t:'❤️',r:16});}}
    else trexOnPath(d);
    if(!d.steaks.length&&T>=d.munch&&d.s<=HOME_S+1){setPh(d,'home');break;}
    if(!d.steaks.length&&T>d.nextAuto)throwSteak(d,false);
    break;}
  case 'home':{trexOnPath(d);d.f=-1;d.roarO=pu<3?0.3+Math.sin(T*14)*0.3:0;   // munching the giant drumstick
    if(pu>0.2&&!d.drum){d.drum=1;narr(d,'nDrum',['home']);PARTS.push({x:d.x-60,y:d.y-90,vx:0,vy:-24,life:0,max:2,k:'emoji',t:'🍗',r:26});}
    if(d.jph==='home'&&!d.shut){d.shut=T;V.PARK.open=T-9;V.PARK.alarmOn=0;S.boom();K.shake=Math.max(K.shake||0,4);
      textP(GX,GY-180,W.slam[li()],'#FFE14D',24);tsayAt(d,'home');SND.yay&&SND.yay();burst(GX,GY-60,'star',22,'#FFD23F');}
    if(d.shut&&T-d.shut>3.4&&!d.burped){d.burped=T;S.burp();textP(d.x-50,d.y-130,W.burp[li()],'#FFE14D',26);
      for(let i=0;i<5;i++)puff(d.x-70-i*6,d.y-86,{c:'#E8F0E0',r:6+i,max:1.4,vx:-20,vy:-10});tsayAt(d,'burp');}
    if(d.burped&&T-d.burped>2.6&&d.sayAt-T<1.5){setPh(d,'back');narr(d,'nHome',['back']);}break;}
  case 'back':{d.walk=1;const tx=V.trexHome(T);d.f=tx<d.x?-1:1;
    if((moveTo(d,'x','y',tx,TRY,40,dt)&&T>=d.sayAt)||pu>14){   // the last sentence is said before it ends
      V.PARK.alarmOn=0;K.missionEnd();return;}break;}}
  // footsteps: the ground shakes a little and footprints stay behind
  if(d.walk){const st=Math.floor(T*2.4);if(st!==d.lastStep){d.lastStep=st;d.step^=1;K.shake=Math.max(K.shake||0,1.3);if(d.ph!=='back'||Math.random()<0.5)S.step();
    if(d.y>GY-110){const p=d.prints.length>=40?d.prints.shift():{};p.x=d.x+(d.step?-9:9);p.y=d.y+2;p.f=d.f;d.prints.push(p);}
    if(Math.random()<0.4)puff(d.x-d.f*30,d.y+2,{c:'#D8C8A0',r:3.5,max:0.6,vy:-6});}}
  updateJeep(dt,d,T);}

function updateJeep(dt,d,T){const pu=T-d.jpt;d.jgo=0;const jp=(ph)=>{d.jph=ph;d.jpt=T;};
  switch(d.jph){
  case 'park':if(T-d.t0>1.2){jp('aside');S.beep();}break;
  case 'aside':d.jgo=1;d.jf=-1;if(moveTo(d,'jx','jy',SIDE_OUT[0],SIDE_OUT[1],70,dt))jp('wait');break;
  case 'wait':d.jf=1;if(d.s>=SIDE_GO&&d.ph!=='push'){jp('chase');SND.siren&&SND.siren();tsayAt(d,'rangers');}break;
  case 'chase':{d.jgo=1;const s=Math.max(GATE_S+30,d.s-110),p=pathAt(s);d.jf=p.x<d.jx?-1:1;if(moveTo(d,'jx','jy',p.x,p.y,110,dt)){d.js=s;jp('follow');}break;}
  case 'follow':{if(d.ph==='lure'){jp('back');break;}const t=Math.max(GATE_S+30,d.s-110);if(t>d.js){d.jgo=1;d.js=Math.min(t,d.js+60*dt);}const p=pathAt(d.js);d.jx=p.x;d.jy=p.y;d.jf=AT.dx<-2?-1:1;break;}
  case 'back':{let t=d.s-100;for(const k of d.steaks)t=Math.min(t,k.s-45);   // reverse up the trail ahead of the T. rex, through the gate
    if(t<d.js){const ns=Math.max(t,d.js-95*dt);d.jgo=1;d.js=ns;const p=pathAt(d.js);d.jx=p.x;d.jy=p.y;d.jf=AT.dx>2?-1:1;}
    if(d.js<=GATE_S-14){jp('in');narr(d,'nJeep',['lure']);}break;}
  case 'in':d.jgo=1;d.jf=-1;if(moveTo(d,'jx','jy',SIDE_IN[0],SIDE_IN[1],80,dt))jp('side');break;
  case 'side':d.jf=1;if(d.ph==='home'&&T-d.pt>1.2)jp('out');break;
  case 'out':{d.jgo=1;const tgt=d.jy<GY-40?[GX,GY-32]:JEEP0;d.jf=tgt[0]<d.jx-1?-1:1;if(moveTo(d,'jx','jy',tgt[0],tgt[1],85,dt)&&tgt===JEEP0){d.jf=1;jp('home');}break;}
  case 'home':break;}}

function cam(d){if(!d||!d.ph)return null;const tx=d.x,ty=d.y-50;
  const dj=Math.hypot(d.jx-d.x,d.jy-d.y),near=d.jph!=='park'&&d.jph!=='wait'&&d.jph!=='side'&&dj<380;
  if(d.ph==='home'){const x=(d.x+d.jx)/2,y=(d.y+d.jy)/2-40;return {x,y,w:Math.max(500,dj+280)};}
  if(near)return {x:(tx+d.jx)/2,y:(ty+d.jy-30)/2,w:Math.min(720,Math.max(480,dj+300))};
  return {x:tx,y:ty,w:d.ph==='alarm'||d.ph==='toGate'?560:480};}

K.ACTIONS[NAME]={view:[2080,GY-300,2600,760],start,update,cam};

/* ---------- drawing ---------- */
function steak(x,y,s,rot){g.save();g.translate(x,y);g.rotate(rot||0);g.scale(s,s);
  rr(6,-2.5,14,5,2.5,'#F4EEDC');circ(20,-3.5,3.4,'#F4EEDC');circ(20,3.5,3.4,'#F4EEDC');   // the bone
  ell(-3,0,13,9.5,'#8A2E1F');ell(-3,-0.6,11,7.8,'#C2503A');g.strokeStyle='#F2D0C0';g.lineWidth=1.4;g.beginPath();g.moveTo(-10,-2);g.quadraticCurveTo(-3,3,5,-3);g.stroke();
  g.restore();}
function ranger(x,y,s,armL,armR,hop){y-=hop||0;const sk='#E8B98F',kh='#A8925A';
  rr(x-3.5*s,y-12*s,3*s,12*s,1,'#6E5A34');rr(x+0.5*s,y-12*s,3*s,12*s,1,'#6E5A34');rr(x-5*s,y-24*s,10*s,13*s,3*s,kh);
  ln(sk,2.2*s,x-4*s,y-22*s,x-8*s,y-12*s-armL*16*s);ln(sk,2.2*s,x+4*s,y-22*s,x+8*s,y-12*s-armR*16*s);
  circ(x,y-29*s,5*s,sk);ell(x,y-33*s,9*s,2.4*s,'#7A6234');rr(x-4.5*s,y-38*s,9*s,5*s,2*s,'#8A7040');circ(x-1.7*s,y-29*s,0.8*s,'#2B2233');circ(x+1.7*s,y-29*s,0.8*s,'#2B2233');}
function rangerJeep(d,T){const x=d.jx,y=d.jy,f=d.jf,go=d.jgo,s=1.3,b=go?Math.sin(T*22)*1:0,cheer=d.jph==='home'&&d.shut,thr=T-d.jThrow<0.45;
  ell(x,y+1,52,7,'rgba(20,50,20,.28)');
  g.save();g.translate(x,y+b);g.scale(f*s,s);
  circ(-41,-21,7,'#2B2D3A');circ(-41,-21,3,'#8C93A3');   // spare wheel
  rr(-38,-27,76,19,5,'#B89B5E');rr(16,-33,22,8,3,'#B89B5E');rr(-38,-19,76,3,0,'#4E7A3A');
  [[-6,-14],[-1,-16],[4,-14]].forEach(([dx,dy])=>circ(dx,dy,1.6,'#5E4A2A'));ell(-1,-11,3.4,2.6,'#5E4A2A');   // a dino footprint on the door
  ln('#4A4A4A',2.4,-30,-27,-30,-48);ln('#4A4A4A',2.4,-30,-48,-4,-48);ln('#4A4A4A',2.4,-4,-48,-4,-27);ln('#4A4A4A',2,16,-33,12,-47);ln('#7EA6D8',3,15,-35,12.5,-45);
  const lo=Math.sin(T*14)>0&&d.jph!=='home'&&d.jph!=='park';rr(-26,-52,9,4,1.5,lo?'#FFB020':'#9A6A20');rr(-15,-52,9,4,1.5,!lo?'#FFB020':'#9A6A20');
  circ(37,-20,2.6,'#FFF3B0');
  // the coiled net strapped on the back
  g.strokeStyle='#E8DCB0';g.lineWidth=1;for(let k=0;k<3;k++){g.beginPath();g.arc(-34,-32,6-k*1.8,0,TAU);g.stroke();}
  g.restore();
  // the rangers: the driver in front, one standing in the back with the steak on a pole (they jump for joy at the end)
  const hop=cheer?Math.abs(Math.sin(T*7))*7:0,dx=x+f*6*s,bx=x-f*20*s;
  ranger(dx,y-24*s+b,1.1,cheer?1:0.25,cheer?1:0.35,cheer?Math.abs(Math.sin(T*7+1))*5:0);
  ranger(bx,y-18*s+b,1.25,cheer?1:0.4,cheer?1:(thr?0.2:0.9),hop);
  if(!cheer){const tf=d.x<x?-1:1,hx=bx+8*1.25*f,hy=y-18*s+b-12*1.25-(thr?0.2:0.9)*16*1.25-hop,px=hx+tf*(thr?38:-6),py=hy-(thr?6:36);
    ln('#6E4A2E',2.6,hx,hy,px,py);if(!thr)steak(px,py+6,0.9,Math.sin(T*3)*0.2);}
  wheel(x-24*f*s,y-7,9*s,T*(go?12:0));wheel(x+26*f*s,y-7,9*s,T*(go?12:0));
  if(go&&Math.random()<0.4)puff(x-f*52,y-4,{c:'#D8C49A',r:6,max:0.9,vy:-6});
  hit('rangerjeep',x-58,y-80,x+58,y+2,{moving:1});}
function footprint(x,y,f){g.fillStyle='rgba(90,60,30,.45)';g.beginPath();g.ellipse(x,y,8,5,0,0,TAU);g.fill();
  [[-7,-8],[0,-10],[7,-8]].forEach(([dx,dy])=>{g.beginPath();g.ellipse(x+dx*f,y+dy*0.6+2,2.4,4.4,dx*0.06*f,0,TAU);g.fill();});}

K.GROUND1.push(()=>{if(!on())return;const d=MS().d;if(!d||!d.prints)return;const T=ST.T;
  for(const p of d.prints)if(p.x>VIEW[0]-10&&p.x<VIEW[2]+10&&p.y>VIEW[1]-10&&p.y<VIEW[3]+10)footprint(p.x,p.y,p.f);
  for(const k of d.steaks)if(landed(k,T)&&inV(k.x-30,k.y-20,k.x+30,k.y+20)){ell(k.x,k.y+3,16,4,'rgba(0,0,0,.18)');steak(k.x,k.y-2,1.1,k.rot);}});
K.DYN.push(L=>{if(!on())return;const d=MS().d;if(!d||!d.ph)return;const T=ST.T;
  if(inV(d.x-110,d.y-140,d.x+110,d.y+12))L.push({y:d.y,f:()=>{const step=d.walk?Math.sin(T*15.1):0,tilt=d.ph==='sniff'?Math.sin(T*5)*0.05:0;
    g.save();g.translate(d.x,d.y);g.rotate(tilt);g.scale(1.15,1.15);V.drawTrex(0,0,d.f,d.roarO,step,false);g.restore();
    hit('trex',d.x-50,d.y-112,d.x+52,d.y+2,{small:1,moving:1});
    hit('trex',d.x-170,d.y-180,d.x+170,d.y+70,{ref:'near',moving:1});}});   // "anywhere near the T. rex"
  {const jy=d.jy;if(inV(d.jx-80,jy-100,d.jx+80,jy+10))L.push({y:jy,f:()=>rangerJeep(d,T)});}
  if(V.PARK.alarmOn&&inV(GX-100,GY-200,GX+100,GY-140))L.push({y:GY+3,f:()=>{   // flashing alarm lamps on top of the gate towers
    [-1,1].forEach(sd=>{const x=GX+sd*72,y=GY-172,lit=Math.sin(T*10+sd*1.6)>0;rr(x-5,y-2,10,6,1.5,'#4A3E30');
      g.fillStyle=lit?'#FF3B30':'#8A2A2A';g.beginPath();g.arc(x,y-2,8,Math.PI,TAU);g.fill();
      if(lit){g.globalAlpha=0.35;circ(x,y-4,18,'#FF3B30');g.globalAlpha=1;LIGHTS.push(x,y-4,80,'#FF3B30');}});}});});
K.TOP.push(()=>{if(!on())return;const d=MS().d;if(!d||!d.steaks)return;const T=ST.T;
  for(const k of d.steaks){const u=(T-k.t0)/0.6;if(u>=1)continue;const x=k.fx+(k.x-k.fx)*u,y=k.fy+(k.y-k.fy)*u-Math.sin(u*Math.PI)*70;steak(x,y,1.1,k.rot+u*8);}
  if(d.ph!=='home'&&d.ph!=='back'&&V.PARK.alarmOn){const fl=Math.sin(T*10)>0;if(fl)LIGHTS.push(d.x,d.y-60,120,'rgba(255,60,48,.6)');}});

/* ---------- taps ---------- */
function tapThrow(){const d=MS().d;if(!d)return true;
  if(d.ph==='lure'){throwSteak(d,true);return true;}
  if(T0()-d.lastNear>2.5){d.lastNear=T0();S.roar();textP(d.x,d.y-140,W.roar[li()],'#FFFFFF',18);}return true;}
const T0=()=>ST.T;
const oldTrex=TAP.trex,oldRJ=TAP.rangerjeep;
TAP.trex=(ref,...a)=>{if(on())return tapThrow();return ref==='near'?true:oldTrex?oldTrex(ref,...a):undefined;};
TAP.rangerjeep=(...a)=>{if(on()){const d=MS().d;if(d&&d.ph!=='lure')S.beep();return tapThrow();}return oldRJ?oldRJ(...a):true;};
});
