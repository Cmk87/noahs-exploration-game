/* 🚨 town emergency (launch) — see "More emergencies" in js/city-events.js.
   'army':   a big army exercise and air show (kind, nobody fights): the siren sounds, the soldiers run to the jeeps,
             the flag goes up, three jets are shot off the aircraft carrier and fly over the town with red, yellow and
             blue smoke and draw a heart, the tank fires confetti at its target, everybody salutes and cheers.
             Noah taps a jet (a loop) or the tank (confetti).
   'rocket': a rocket launch with a countdown from ten to zero, spoken one number at a time (counting backwards).
             The camera follows the rocket up into space, the boosters fall off, a satellite pops out, the astronaut
             waves, and the visitors on the stand cheer. Noah presses the big red START button (or it starts by
             itself) and taps the rocket for extra boost. The rocket on the pad (js/city-far.js) hides meanwhile. */
(window.CITY_ACTS=window.CITY_ACTS||[]).push(function(K){
const {rr,circ,ell,poly,ln,star,shade,kid,SKIN,HAIR,hit,act,later,puff,burst,textP,PARTS,LIGHTS,SND,swp,sm,li,ST,TAP,VIEW,TAU,g,wheel}=K;
const MT={
  armyStart:['Großes Manöver! Alle Soldaten zur Flugshow!','Big army exercise! All soldiers to the air show!','¡Gran ejercicio militar! ¡Todos los soldados al espectáculo aéreo!','Stor militærøvelse! Alle soldater til flyshowet!'],
  nRun:['Die Soldaten laufen aus der Kaserne.','The soldiers run out of the barracks.','Los soldados salen corriendo del cuartel.','Soldatene løper ut av brakka.'],
  nJeeps:['Sie springen in die Jeeps.','They jump into the jeeps.','Saltan a los jeeps.','De hopper inn i jeepene.'],
  nFlag:['Die Fahne geht hoch.','The flag goes up.','Se iza la bandera.','Flagget går til topps.'],
  nGeneral:['Der General grüßt.','The general salutes.','El general saluda.','Generalen hilser.'],
  armyJets:['Die Flugzeuge starten vom Flugzeugträger.','The planes take off from the aircraft carrier.','Los aviones despegan del portaaviones.','Flyene tar av fra hangarskipet.'],
  nSmoke:['Sie fliegen über die Stadt und machen bunten Rauch.','They fly over the town and make coloured smoke.','Vuelan sobre la ciudad y hacen humo de colores.','De flyr over byen og lager fargerik røyk.'],
  armyTapJet:['Tipp auf einen Jet! Dann macht er einen Looping.','Tap a jet! Then it does a loop.','¡Toca un avión! Así hace una voltereta.','Trykk på et jagerfly! Da tar det en loop.'],
  armyHeart:['Sie malen ein Herz in den Himmel!','They paint a heart in the sky!','¡Pintan un corazón en el cielo!','De maler et hjerte på himmelen!'],
  nHome:['Die Flugzeuge fliegen zurück.','The planes fly back.','Los aviones vuelven.','Flyene flyr tilbake.'],
  armyTank:['Der Panzer schießt Konfetti! Tipp auf den Panzer!','The tank fires confetti! Tap the tank!','¡El tanque dispara confeti! ¡Toca el tanque!','Stridsvognen skyter konfetti! Trykk på stridsvognen!'],
  nOut:['Die Soldaten springen aus den Jeeps.','The soldiers jump out of the jeeps.','Los soldados saltan de los jeeps.','Soldatene hopper ut av jeepene.'],
  armyEnd:['Super Flugshow! Alle Soldaten grüßen. Hurra!','A super air show! All the soldiers salute. Hooray!','¡Un espectáculo aéreo genial! Todos los soldados saludan. ¡Hurra!','Et supert flyshow! Alle soldatene hilser. Hurra!'],
  loop:['Looping!','Loop!','¡Voltereta!','Loop!'],
  bull:['Volltreffer!','Bullseye!','¡En el centro!','Midt i blinken!'],
  nPad:['Die Rakete steht auf der Startrampe.','The rocket stands on the launch pad.','El cohete está en la plataforma de lanzamiento.','Raketten står på utskytningsrampen.'],
  rkStart:['Ein Raketenstart! Drück auf den roten Startknopf!','A rocket launch! Press the red start button!','¡Un despegue! ¡Pulsa el botón rojo!','En rakettoppskyting! Trykk på den røde startknappen!'],
  rkCount:['Achtung, Countdown!','Attention, countdown!','¡Atención, cuenta atrás!','Obs, nedtelling!'],
  rkGo:['Start!','Liftoff!','¡Despegue!','Avgang!'],
  rkWait:['Gleich geht es los!','Nearly time!','¡Ya casi!','Snart er det tid!'],
  nFire:['Die Triebwerke zünden! Viel Feuer und Rauch!','The engines fire! Lots of fire and smoke!','¡Los motores se encienden! ¡Mucho fuego y humo!','Motorene tennes! Masse ild og røyk!'],
  nUp:['Die Rakete fliegt hoch in den Himmel.','The rocket flies up into the sky.','El cohete sube al cielo.','Raketten flyr opp i himmelen.'],
  rkBoost:['Tipp auf die Rakete! Dann fliegt sie schneller.','Tap the rocket! Then it flies faster.','¡Toca el cohete! Así vuela más rápido.','Trykk på raketten! Da flyr den fortere.'],
  rkBoosters:['Die Booster fallen ab!','The boosters fall off!','¡Los propulsores se sueltan!','Boosterne faller av!'],
  rkSpace:['Jetzt ist die Rakete im Weltall.','Now the rocket is in space.','Ahora el cohete está en el espacio.','Nå er raketten i verdensrommet.'],
  nSat:['Der Satellit klappt seine Solarflügel auf.','The satellite opens its solar panels.','El satélite abre sus paneles solares.','Satellitten folder ut solcellepanelene.'],
  nWave:['Die Astronautin winkt aus dem Fenster.','The astronaut waves from the window.','La astronauta saluda desde la ventana.','Astronauten vinker fra vinduet.'],
  rkEnd:['Geschafft! Alle jubeln. Hurra!','We did it! Everybody cheers. Hooray!','¡Lo logramos! Todos aplauden. ¡Hurra!','Vi klarte det! Alle jubler. Hurra!']};
/* counting backwards, one number a second (the countdown doubles as practice) */
const NUMS=[['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn'],
  ['zero','one','two','three','four','five','six','seven','eight','nine','ten'],
  ['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez'],
  ['null','en','to','tre','fire','fem','seks','sju','åtte','ni','ti']];
const L3=a=>a[li()],TT=()=>ST.T,rnd=(a,b)=>a+Math.random()*(b-a);
const inV=(x0,y0,x1,y1)=>x1>VIEW[0]&&x0<VIEW[2]&&y1>VIEW[1]&&y0<VIEW[3];
const on=k=>K.missionKind()===k;
/* the narrator: one short line per step, never over another line. A line whose step has already passed is
   skipped (stale), the must lines (start, success) never are. d.hold stops it during the countdown. */
const sayNow=(d,text)=>{if(typeof say==='function')say(text);d.nb=1;const run=d.run;
  const free=()=>{if(K.MS.d&&K.MS.d.run===run)d.nb=0;};if(typeof afterVoice==='function')afterVoice(free,700,9000);else setTimeout(free,700);};
const narr=(d,k,stale,must)=>{(d.q=d.q||[]).push({k,stale,must});narrStep(d);};
function narrStep(d){if(d.nb||d.hold||!d.q||!d.q.length)return;
  while(d.q.length){const it=d.q.shift();if(!it.must&&it.stale&&it.stale())continue;sayNow(d,L3(MT[it.k]));return;}}
const idle=d=>!d.nb&&!(d.q&&d.q.length);
let RUN=0;
const partsOK=()=>PARTS.length<420;
const confetti=(x,y,n)=>{for(let i=0;i<n&&partsOK();i++)PARTS.push({x,y,vx:rnd(-130,130),vy:rnd(-220,-80),life:0,max:rnd(1.4,2.4),k:'drop',r:rnd(6,10),c:['#FF5A7A','#FFD23F','#4FC3F7','#6FD86A','#B58CFF','#FF9A2A'][i%6],gr:200});};

/* =============================================================
   ARMY EXERCISE AND AIR SHOW (js/city-army.js: base 4750..5345 × 890..1660, carrier deck y 2070..2194)
============================================================= */
const OLIVE='#5B6B3A',OLIVE2='#6F8048';
const DOOR=[4890,1054],JEEPS=[[5160,1090],[5268,1090]],RUNY=1070;
const SEAT=i=>JEEPS[i<3?0:1][0]+[-12,2,16][i%3];
const TANKY=1350,TGT=[5296,TANKY-44];
function helmet(x,y,s){g.fillStyle=OLIVE;g.beginPath();g.arc(x,y,5.6*s,Math.PI,TAU);g.fill();rr(x-6.4*s,y-0.6*s,12.8*s,1.8*s,1,shade(OLIVE,-0.2));}
/* a big soldier: pose 'run', 'salute', 'cheer', 'stand' */
function soldier(x,y,s,pose,T,i){const sk=SKIN[i%4],r=pose==='run',b=r?Math.abs(Math.sin(T*12+i))*2.4*s:pose==='cheer'?Math.abs(Math.sin(T*7+i))*6*s:0;
  g.save();g.translate(x,y-b);ell(0,b+0.5,6*s,1.6*s,'rgba(0,0,0,.15)');const k=r?Math.sin(T*12+i)*3*s:0;
  rr(-3.6*s+k,-3*s,3*s,4*s,1,'#2B2D3A');rr(0.6*s-k,-3*s,3*s,4*s,1,'#2B2D3A');
  rr(-4*s,-12*s,8*s,10*s,3*s,OLIVE2);rr(-4*s,-6*s,8*s,1.6*s,0,'#3A2A20');circ(0,-16*s,4.6*s,sk);helmet(0,-17*s,0.9*s);
  circ(-1.6*s,-15.6*s,0.8*s,'#2B2233');circ(1.6*s,-15.6*s,0.8*s,'#2B2233');
  if(pose==='salute'){ln(sk,1.8*s,3.5*s,-10*s,5*s,-15*s);ln(sk,1.8*s,5*s,-15*s,2*s,-18*s);}
  else if(pose==='cheer'){ln(sk,1.8*s,-3.5*s,-10*s,-7*s,-20*s);ln(sk,1.8*s,3.5*s,-10*s,7*s,-20*s);}
  else if(r){ln(sk,1.8*s,-3*s,-10*s,-6*s+k,-5*s);ln(sk,1.8*s,3*s,-10*s,6*s-k,-5*s);}
  g.restore();}
function jeep(x,y,T,bump){const s=1.35;g.save();g.translate(x,y-bump);g.scale(s,s);ell(0,1+bump/s,24,4,'rgba(0,0,0,.2)');
  rr(-24,-16,48,12,4,OLIVE2);rr(-6,-26,4,12,1,'#3A3F2E');rr(-6,-27,26,3,1,'#3A3F2E');rr(10,-22,3,8,1,'#8ED2F4');rr(-28,-16,6,8,2,'#3A3F2E');
  wheel(-14,-4,6,T*4);wheel(14,-4,6,T*4);star(-12,-10,3,'#FFD23F');g.restore();}
/* an air-show jet seen from above, nose along a (radians); col = the colour of its stripes and smoke */
function jet(x,y,s,a,col,roll){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s*roll);
  const fl=9+Math.random()*6;poly('#FF9A2A',-26,-3,-26-fl,0,-26,3);poly('#FFE14D',-26,-2,-26-fl*0.5,0,-26,2);
  poly('#8A94A8',-6,-4,10,-4,-10,-22,-16,-22);poly('#8A94A8',-6,4,10,4,-10,22,-16,22);
  poly(col,-11,-17,-15,-17,-16,-22,-10,-22);poly(col,-11,17,-15,17,-16,22,-10,22);
  poly('#6E7890',-26,-3,-18,-3,-24,-10,-28,-10);poly('#6E7890',-26,3,-18,3,-24,10,-28,10);
  ell(0,0,26,4.6,'#C9D0DB');rr(-20,-1.4,36,2.8,1,col);poly('#C9D0DB',22,-3,34,0,22,3);ell(12,0,6,2.6,'#3E5A80');circ(13,-0.6,1,'rgba(255,255,255,.8)');
  g.restore();LIGHTS.push(x-Math.cos(a)*26*s,y-Math.sin(a)*26*s,34,'#FF9A2A');}

/* the jets' flight paths: off the deck, up past the base, west over the town, a heart (red the right half, yellow
   the left half, blue a loop next to it), then back east low over the base. Built once. */
function cr(P,n){const out=[];for(let i=0;i<P.length-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];
  for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;out.push([0.5*(2*p1[0]+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),
    0.5*(2*p1[1]+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)]);}}
  out.push(P[P.length-1]);return out;}
const HC=[4200,585],HS=13,DECK0=4900,BOW=5260,RWY=2164;
const heart=(t,side)=>[HC[0]+side*16*Math.pow(Math.sin(t),3)*HS,HC[1]-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*HS];
const COMMON=[[DECK0,RWY],[BOW,RWY],[5345,2020],[5350,1750],[5300,1400],[5200,1080],[5000,840],[4700,600],[4420,430],[4230,400]];
const EXIT=[[4400,900],[4800,1000],[5150,1020],[5520,1060]];
function buildPath(k){let P=cr(COMMON,14);
  if(k<2){const side=k?-1:1,cusp=heart(0,side);P=P.concat(cr([[4230,400],[4205,470],cusp],8).slice(1));
    for(let i=1;i<=40;i++)P.push(heart(i/40*Math.PI,side));
    P=P.concat(cr([P[P.length-1],[4230,870],...EXIT],14).slice(1));}
  else{const c=[3840,440],R=85;P=P.concat(cr([[4230,400],[4080,385],[c[0],c[1]-R]],8).slice(1));
    for(let i=1;i<=40;i++){const a=-Math.PI/2-i/40*TAU;P.push([c[0]+Math.cos(a)*R,c[1]+Math.sin(a)*R]);}
    P=P.concat(cr([[c[0],c[1]-R],[3770,540],[3950,800],[4250,880],...EXIT],12).slice(1));}
  const xy=new Float32Array(P.length*2),len=new Float32Array(P.length);
  for(let i=0;i<P.length;i++){xy[i*2]=P[i][0];xy[i*2+1]=P[i][1];if(i)len[i]=len[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);}
  return {xy,len,n:P.length,L:len[P.length-1]};}
const PATHS=[0,1,2].map(buildPath),HEART0=PATHS[0].len[cr(COMMON,14).length-1];
function along(p,s,j){let i=Math.max(0,Math.min(j.i||0,p.n-2));while(i<p.n-2&&p.len[i+1]<s)i++;while(i>0&&p.len[i]>s)i--;j.i=i;
  const seg=p.len[i+1]-p.len[i]||1,u=Math.max(0,Math.min(1,(s-p.len[i])/seg)),x0=p.xy[i*2],y0=p.xy[i*2+1],x1=p.xy[i*2+2],y1=p.xy[i*2+3];
  j.x=x0+(x1-x0)*u;j.y=y0+(y1-y0)*u;j.a=Math.atan2(y1-y0,x1-x0);}
const JCOL=['#FF4A4A','#FFD23F','#3C8CFF'],JV=360,DECKT=2*(BOW-DECK0)/JV,TRAIL=400;

function jetPos(j){if(j.loop>=0){const u=Math.min(1,(TT()-j.loop)/1.5),th=u*TAU,R=60;   // a loop: round and round, then on along the path
  return [j.x+Math.sin(th)*R*Math.cos(j.a),j.y-(1-Math.cos(th))*R+Math.sin(th)*R*Math.sin(j.a),j.a+th];}
  return [j.x,j.y,j.a];}

const ARMY={view:[4760,900,5340,1400],
  start(d){d.run=++RUN;d.t0=TT();d.ph='base';SND.siren&&SND.siren();
    d.sol=[0,1,2,3,4,5].map(i=>({ts:1.2+i*0.5,x:DOOR[0],y:DOOR[1],st:'wait',seat:SEAT(i)}));
    d.jets=[0,1,2].map(k=>({k,go:-1,s:0,i:0,x:DECK0,y:RWY,a:0,loop:-1,done:0,ring:new Float32Array(TRAIL*3),ri:0,rn:0,emit:0,said:0}));
    d.q=[];d.flag=0;d.gen=0;d.tank=0;d.bull=0;d.end=0;
    narr(d,'armyStart',null,1);narr(d,'nRun',()=>d.sol.every(s=>s.st==='in'));narr(d,'nJeeps',()=>d.ph!=='base');},
  update(dt,d,T){const t=T-d.t0;narrStep(d);
    // soldiers run out of the barracks and jump into the jeeps
    for(const s of d.sol){if(s.st==='wait'&&t>s.ts)s.st='run';
      if(s.st==='run'){if(s.y<RUNY)s.y=Math.min(RUNY,s.y+dt*90);else s.x=Math.min(s.seat,s.x+dt*120);if(s.x>=s.seat){s.st='jump';s.jt=T;}}
      else if(s.st==='jump'&&T-s.jt>0.45){s.st='in';SND.pop&&SND.pop();}}
    if(!d.flag&&t>3.5){d.flag=1;TAP.armyflag&&TAP.armyflag();narr(d,'nFlag',()=>TT()-d.t0>11);}
    if(!d.gen&&t>5.5){d.gen=1;TAP.general&&TAP.general();narr(d,'nGeneral',()=>TT()-d.t0>13);}
    if(d.ph==='base'&&t>8.5&&d.sol.every(s=>s.st==='in')){d.ph='jets';d.jt0=T;beep(330,0,0.18,'square',0.07);beep(330,0.25,0.18,'square',0.07);narr(d,'armyJets',()=>d.jets[0].s>1600);narr(d,'nSmoke',()=>d.jets[0].s>HEART0-300);}
    if(d.ph==='base'&&t>14){d.sol.forEach(s=>{s.st='in';s.x=s.seat;s.y=RUNY;});}
    if(d.ph==='jets'||d.ph==='show'){
      d.jets.forEach((j,k)=>{if(j.go<0&&T-d.jt0>1.6+k*1.7){j.go=T;SND.whoosh&&SND.whoosh();swp(200,1300,1.4,'sawtooth',0.05);
          for(let i=0;i<10&&partsOK();i++)puff(DECK0+rnd(-10,30),RWY+rnd(-6,6),{c:'#F2F4F8',r:8,vy:-10,max:1.6});}
        if(j.go<0||j.done)return;const age=T-j.go;
        if(j.loop>=0){if(T-j.loop>1.5)j.loop=-1;else{if(Math.random()<dt*20&&partsOK()){const p=jetPos(j);puff(p[0],p[1],{c:JCOL[k],r:9,vy:0,max:2.4});}}}
        if(j.loop<0)j.s=age<DECKT?0.5*(JV/DECKT)*age*age:j.s+JV*dt*(j.s>HEART0-150&&j.s<HEART0+650?0.7:1);   // a little slower while drawing the heart
        if(j.s>=PATHS[k].L){j.done=1;return;}along(PATHS[k],j.s,j);
        j.emit-=dt;if(j.s>BOW-DECK0+60&&j.emit<=0){j.emit=0.05;const p=jetPos(j),r=j.ring,q=j.ri*3;r[q]=p[0];r[q+1]=p[1];r[q+2]=T;j.ri=(j.ri+1)%TRAIL;j.rn=Math.min(TRAIL,j.rn+1);}
        if(!j.said&&k===0&&j.s>HEART0-900){j.said=1;narr(d,'armyTapJet',()=>d.ph==='tank');}
        if(!d.heart&&k===1&&j.s>HEART0+330){d.heart=1;narr(d,'armyHeart',()=>d.ph==='end');narr(d,'nHome',()=>d.ph==='end');SND.yay&&SND.yay();}});
      if(d.jets[0].s>HEART0-600)d.ph='show';
      if(d.jets.every(j=>j.done||j.s>PATHS[j.k].L-700)&&d.ph==='show'){d.ph='tank';d.tt=T;}}
    if(d.ph==='tank'){const u=T-d.tt;
      d.jets.forEach((j,k)=>{if(j.go>=0&&!j.done){j.s+=JV*dt;if(j.s>=PATHS[k].L)j.done=1;else along(PATHS[k],j.s,j);}});
      if(!d.tank&&u>1.5){d.tank=1;narr(d,'armyTank',()=>d.ph==='end');}
      if(u>2.5&&!d.shot1){d.shot1=1;tankShot(d);}
      if(u>9&&!d.shot2){d.shot2=1;tankShot(d);}
      if(u>11){d.ph='end';d.te=T;d.sol.forEach((s,i)=>{s.st='out';s.x=5112+i*34;s.y=1112;});TAP.general&&TAP.general();SND.yay&&SND.yay();
        narr(d,'nOut',()=>TT()-d.te>3);narr(d,'armyEnd',null,1);confetti(5200,1060,30);}}
    if(d.ph==='end'){const u=T-d.te;if(Math.random()<dt*3)confetti(5100+rnd(0,220),1060,10);
      if(u>4&&idle(d)){d.quiet=d.quiet||T;if(T-d.quiet>1.2)K.missionEnd();}else d.quiet=0;}
    // the trails fade on their own; nothing else to step
  },
  cam(d,T){const t=T-d.t0;
    if(d.ph==='base')return t<6?{x:5000,y:1080,w:560}:{x:5120,y:1060,w:520};
    if(d.ph==='jets'||d.ph==='show'){let n=0,x=0,y=0,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
      for(const j of d.jets){if(j.go<0||j.done)continue;const p=jetPos(j);n++;x+=p[0];y+=p[1];x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1]);}
      if(!n)return {x:4960,y:2110,w:640};
      if(d.ph==='show'&&d.jets[0].s>HEART0-250&&!d.jets[2].done&&d.jets[2].s<PATHS[2].L-900)return {x:4080,y:640,w:820};   // the whole heart
      return {x:x/n,y:y/n,w:Math.min(900,Math.max(600,x1-x0+300,(y1-y0+260)/0.55))};}
    return {x:5060,y:1180,w:620};}};

function tankShot(d){const T=TT();act('tank');beep(200,0,0.1,'square',0.08);noise(0.15,0.2);   // the tank's own recoil and muzzle flash (js/city-army.js)
  later(0.5,()=>{if(!on('army'))return;SND.pop&&SND.pop();confetti(TGT[0],TGT[1]-10,70);confetti(TGT[0]-30,TGT[1]-20,30);burst(TGT[0],TGT[1],'star',14,'#FFD23F');
    textP(TGT[0]-40,TGT[1]-50,L3(MT.bull),'#FFE14D',20);SND.yay&&SND.yay();K.shake=2;});d.lastShot=T;}

/* drawing: the siren, the running soldiers and the jeeps (in the depth order of the town), the jets and smoke on top */
K.DYN.push(L=>{if(!on('army'))return;const d=K.MS.d;if(!d||!d.sol||!inV(4760,900,5340,1200))return;const T=TT(),t=T-d.t0;
  L.push({y:930,f:()=>{if(t>9&&d.ph!=='base')return;const x=4890,y=918,c=Math.sin(T*10)>0;rr(x-8,y-6,16,8,2,'#5A6074');ell(x,y-10,9,8,c?'#FF3B30':'#3C8CFF');
    LIGHTS.push(x,y-10,110,c?'#FF3B30':'#3C8CFF');}});
  for(const s of d.sol){if(s.st==='run'||s.st==='jump'){const y=s.y;L.push({y,f:()=>{const u=s.st==='jump'?Math.min(1,(T-s.jt)/0.45):0;
    soldier(s.x,y-Math.sin(u*Math.PI)*22-u*6,1.7,'run',T,d.sol.indexOf(s));}});}}
  JEEPS.forEach(([x,y],k)=>L.push({y,f:()=>{const bump=d.ph==='base'?0:Math.abs(Math.sin(T*9+k))*1.5;
    d.sol.forEach((s,i)=>{if(s.st==='in'&&Math.abs(s.seat-x)<30){circ(s.seat,y-30-bump,6,SKIN[i%4]);helmet(s.seat,y-32-bump,1.1);}});
    jeep(x,y,T,bump);
    if(d.ph!=='base'&&Math.random()<0.05&&partsOK())puff(x-36,y-6,{c:'#D9DCE3',r:4,max:1});}}));
  if(d.ph==='end'){for(const s of d.sol){const y=s.y;L.push({y,f:()=>{const u=T-d.te;soldier(s.x,y,1.7,u<2.5||u>6?'salute':'cheer',T,d.sol.indexOf(s));}});}}});
K.TOP.push(()=>{if(!on('army'))return;const d=K.MS.d;if(!d||!d.jets)return;const T=TT();
  // coloured smoke: chunks of the trail, older is wider and fainter
  g.lineCap='round';g.lineJoin='round';
  for(const j of d.jets){if(!j.rn)continue;const r=j.ring,n=j.rn,st=(j.ri-n+TRAIL)%TRAIL;g.strokeStyle=JCOL[j.k];
    for(let c=0;c<n-1;c+=6){const q0=((st+c)%TRAIL)*3,age=T-r[q0+2];if(age>18)continue;const x=r[q0],y=r[q0+1];
      if(x<VIEW[0]-80||x>VIEW[2]+80||y<VIEW[1]-80||y>VIEW[3]+80)continue;
      g.globalAlpha=Math.max(0,0.85*(1-age/18));g.lineWidth=9+age*1.3;g.beginPath();g.moveTo(x,y);
      for(let m=1;m<=6&&c+m<n;m++){const q=((st+c+m)%TRAIL)*3;g.lineTo(r[q],r[q+1]);}g.stroke();}}
  g.globalAlpha=1;g.lineCap='butt';g.lineJoin='miter';
  for(const j of d.jets){if(j.go<0||j.done)continue;const p=jetPos(j),onDeck=j.s<BOW-DECK0;if(!inV(p[0]-70,p[1]-70,p[0]+70,p[1]+70))continue;
    const s=onDeck?1.5:1.5+Math.min(0.6,(j.s-(BOW-DECK0))/600),roll=j.loop>=0?Math.cos((T-j.loop)/1.5*TAU*2):1;
    if(!onDeck)ell(p[0]+30,p[1]+50,22*s,5*s,'rgba(0,0,0,.12)');
    jet(p[0],p[1],s,p[2],JCOL[j.k],Math.abs(roll)<0.15?0.15:roll);
    hit('jet',p[0]-34*s,p[1]-30*s,p[0]+34*s,p[1]+30*s,{moving:1,ref:'show'+j.k});}});

/* taps while the air show runs */
{const oldJet=TAP.jet,oldTank=TAP.tank,oldTarget=TAP.target;
  TAP.jet=(ref,...a)=>{if(on('army')){const d=K.MS.d,k=typeof ref==='string'&&ref.startsWith('show')?+ref.slice(4):-1,j=d&&d.jets&&d.jets[k];
      if(j&&j.go>=0&&!j.done&&j.loop<0&&j.s>BOW-DECK0+100){j.loop=TT();swp(400,1500,0.8,'sawtooth',0.05);SND.whoosh&&SND.whoosh();burst(j.x,j.y,'star',10,JCOL[k]);
        textP(j.x,j.y-50,L3(MT.loop),'#FFFFFF',18);return true;}
      if(j)return true;}
    return oldJet?oldJet(ref,...a):undefined;};
  const tankTap=old=>(...a)=>{if(on('army')){const d=K.MS.d;if(d&&TT()-(d.lastShot||-9)>1.3)tankShot(d);return true;}return old?old(...a):undefined;};
  TAP.tank=tankTap(oldTank);TAP.target=tankTap(oldTarget);}
K.ACTIONS.army=ARMY;

/* =============================================================
   ROCKET LAUNCH (js/city-far.js: pad at x 3830, ground y 294; the visitors' stand 2976..3244 × 330..452;
   the sky turns to space above y -2600, js/city-edge.js)
============================================================= */
const RX=3830,RB=294,BTN=[3660,328],NUMAT=[3712,140],SPACE_Y=-2900;
function rocket(cx,by,T,boost,d){const s=1.15;g.save();g.translate(cx,by);g.scale(s,s);
  if(!d.sep){[[-1],[1]].forEach(([o])=>{const bx=o*22;rr(bx-7,-130,14,112,[7,7,2,2],'#E9ECF2');poly('#E8443A',bx-7,-130,bx,-148,bx+7,-130);rr(bx-7,-60,14,6,0,'#3B7DE2');
    poly('#7E889C',bx-6,-18,bx+6,-18,bx+8,-8,bx-8,-8);});}
  rr(-14,-220,28,200,[4,4,3,3],'#F4F6FA');[[0],[70],[140]].forEach(([o])=>rr(-14,-200+o,28,10,0,'#2B2D3A'));
  if(!d.fair)poly('#E8443A',-14,-220,0,-262,14,-220);
  // the astronaut's window: she waves in space
  circ(0,-180,13,'#5A6074');circ(0,-180,11,'#8ED2F4');circ(0,-178,6.4,'#F4F7FB');ell(1,-178,4.4,3.6,'#F2B23A');ell(2.6,-179.6,1.4,1,'rgba(255,255,255,.8)');
  if(d.ph==='space'||d.ph==='back'){g.save();g.translate(6,-174);g.rotate(-2.3+Math.sin(T*9)*0.5);rr(-2,0,4,9,2,'#F4F7FB');circ(0,9,2.4,'#F4F7FB');g.restore();}
  poly('#E8443A',-14,-60,-30,-22,-14,-30);poly('#E8443A',14,-60,30,-22,14,-30);poly('#7E889C',-10,-20,10,-20,14,-8,-14,-8);
  g.restore();}
function flame(cx,by,w,big){const T=TT();for(let k=0;k<3;k++){const h=(34+k*18)*big*(1+Math.sin(T*30+k)*0.14);
  poly(['#FFE14D','#FF9A2A','#FF5A2A'][2-k],cx-w*(1-k*0.25),by,cx,by+h*(1.3-k*0.25),cx+w*(1-k*0.25),by);}LIGHTS.push(cx,by+30,170*big,'#FF9A2A');}
function satellite(x,y,a,open){g.save();g.translate(x,y);g.rotate(a);
  const w=34*open;if(w>2){rr(-14-w,-7,w,14,1,'#2E5AAC');rr(14,-7,w,14,1,'#2E5AAC');g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=1;
    for(let k=1;k<4;k++){g.beginPath();g.moveTo(-14-w*k/4,-7);g.lineTo(-14-w*k/4,7);g.moveTo(14+w*k/4,-7);g.lineTo(14+w*k/4,7);g.stroke();}}
  rr(-14,-14,28,28,4,'#FFD23F');rr(-10,-10,20,20,3,'#F2B23A');ln('#9AA4B8',2,0,-14,0,-26);circ(0,-27,3.4,'#E8443A');g.restore();}
const rockY=d=>RB-(d.dy||0);

const ROCKET={view:[3560,10,3990,380],
  start(d,byHand){d.run=++RUN;d.t0=TT();d.ph='ready';d.dy=0;d.v=0;d.n=11;d.sep=0;d.fair=0;d.boost=0;d.bf=[];d.sat=null;
    K.padAway='rocket';                       // the rocket on the pad hides while this one flies (js/city-far.js)
    d.q=[];narr(d,'nPad',()=>d.ph!=='ready');narr(d,'rkStart',()=>d.ph!=='ready');d.autoAt=d.t0+16;},
  update(dt,d,T){narrStep(d);
    if(d.ph==='ready'){if(idle(d))d.autoAt=Math.min(d.autoAt,T+5);if(T>d.autoAt)countStart(d);}
    if(d.ph==='count'&&!d.tick&&idle(d)){d.tick=1;d.ready=1;d.tickT=-9;d.hold=1;}
    if(d.ph==='count'&&d.tick&&d.ready&&T-d.tickT>=1)countTick(d);
    if(d.ph==='lift'){const u=T-d.tl;if(partsOK()&&Math.random()<dt*60)puff(RX+rnd(-60,60),RB-4,{c:'#F4F4F6',r:rnd(12,22),vx:rnd(-110,110),vy:rnd(-30,-5),max:4});
      if(u>1.2){d.ph='climb';d.tc=T;narr(d,'nUp',()=>d.sep);narr(d,'rkBoost',()=>d.sep);}}
    if(d.ph==='climb'){const u=T-d.tc,b=d.boost>T?260:0;d.v=Math.min(420,60+u*110)+b;d.dy+=d.v*dt;K.shake=Math.max(K.shake,u<2?5:0);
      const y=rockY(d);if(partsOK()&&Math.random()<dt*(u<3?50:22))puff(RX+rnd(-12,12),y+40,{c:u<3?'#F4F4F6':'#E6E9F0',r:rnd(10,16),vx:rnd(-14,14),vy:rnd(0,12),max:u<3?4:2.6});
      if(u<3&&partsOK()&&Math.random()<dt*30)puff(RX+rnd(-80,80),RB-4,{c:'#F4F4F6',r:rnd(14,24),vx:rnd(-120,120),vy:rnd(-20,-4),max:4});
      if(!d.sep&&d.dy>1500){d.sep=1;d.bf=[-1,1].map(o=>({x:RX+o*25,y:y-80,vx:o*40,vy:-60,a:0,va:o*0.9,t:T}));SND.pop&&SND.pop();narr(d,'rkBoosters',()=>d.ph!=='climb');}
      if(y<SPACE_Y){d.ph='space';d.ts=T;d.fair=1;d.sat={x:RX,y:y-280,t:T};SND.yay&&SND.yay();burst(RX,y-280,'star',16,'#FFD23F');
        narr(d,'rkSpace',()=>d.ph==='back');narr(d,'nSat',()=>d.ph==='back');narr(d,'nWave',()=>d.ph==='back');}}
    if(d.ph==='space'){d.dy+=dt*30;if(T-d.ts>5&&idle(d)||T-d.ts>16){d.ph='back';d.tb=T;SND.yay&&SND.yay();narr(d,'rkEnd',null,1);}}
    if(d.ph==='back'){const u=T-d.tb;d.dy+=dt*30;if(Math.random()<dt*4)confetti(2990+rnd(0,240),340,8);
      if(Math.random()<dt*2&&partsOK())PARTS.push({x:2990+rnd(0,240),y:380,vx:rnd(-8,8),vy:-40,life:0,max:6,k:'balloon',r:9,c:['#FF5A7A','#FFD23F','#4FC3F7','#6FD86A'][Math.random()*4|0]});
      if(u>3&&Math.random()<dt*1.2)textP(2990+rnd(20,220),340,L3(['Hurra!','Hooray!','¡Hurra!','Hurra!']),'#FFFFFF',15);
      if(u>5&&idle(d)){d.quiet=d.quiet||T;if(T-d.quiet>1.2){K.padAway=null;K.missionEnd();}}else d.quiet=0;}
    for(const b of d.bf){b.vy+=dt*90;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.va*dt;}
    if(d.sat){const u=T-d.sat.t;d.sat.y-=dt*(40-Math.min(30,u*10));d.sat.x+=dt*25;}},
  cam(d,T){if(d.ph==='ready'||d.ph==='count')return {x:3770,y:190,w:640};
    if(d.ph==='lift')return {x:3790,y:170,w:640};
    if(d.ph==='climb'){const y=rockY(d)-120;return {x:RX,y:Math.min(170,y),w:y<170?540:640};}
    if(d.ph==='space')return {x:RX+20,y:rockY(d)-190,w:620};
    return {x:3110,y:400,w:560};}};
function countStart(d){if(d.ph!=='ready')return;d.ph='count';d.tick=0;SND.bell&&SND.bell();narr(d,'rkCount',null,1);   // the numbers start once it is said
  textP(BTN[0],BTN[1]-60,L3(MT.rkCount),'#FFE14D',16);}
function countTick(d){const T=TT();d.n--;d.tickT=T;d.ready=0;
  if(d.n<0){d.ph='lift';d.tl=T;d.tick=0;K.shake=6;d.hold=0;sayNow(d,L3(MT.rkGo));narr(d,'nFire',()=>d.ph==='climb'&&TT()-d.tc>3);
    noise(3.5,0.25);swp(70,30,4,'sawtooth',0.16);setTimeout(()=>noise(3,0.2),1500);return;}
  beep(d.n?880:1320,0,d.n?0.15:0.4,'square',0.08);if(typeof say==='function')say(NUMS[li()][d.n]);
  const run=d.run,go=()=>{if(on('rocket')&&K.MS.d&&K.MS.d.run===run)d.ready=1;};
  if(typeof afterVoice==='function')afterVoice(go,900,2600);else setTimeout(go,900);}

K.DYN.push(L=>{if(!on('rocket'))return;const d=K.MS.d;if(!d||d.ph===undefined||!inV(3590,280,3740,390))return;const T=TT();
  // mission control: a desk with two controllers in headsets and the big red START button
  L.push({y:372,f:()=>{const [x,y]=BTN;kid(x-28,y+18,'#3B7DE2',SKIN[1],HAIR[1],1.4);kid(x+30,y+18,'#3B7DE2',SKIN[2],HAIR[2],1.4);
    ln('#2B2233',2,x-34,y-12,x-22,y-12);ln('#2B2233',2,x+24,y-12,x+36,y-12);
    rr(x-52,y+4,104,36,5,'#9AA4B8');rr(x-48,y+8,40,22,3,'#2B2D3A');for(let k=0;k<3;k++)rr(x-44,y+12+k*6,8+((Math.floor(T*3)+k)%3)*9,2,0,'#7ED957');
    for(let k=0;k<4;k++)circ(x+16+k*9,y+30,2.6,((k+Math.floor(T*4))%2)?'#FFE14D':'#FF5A5F');
    const press=d.ph!=='ready',pulse=d.ph==='ready'?1+Math.sin(T*6)*0.12:1;rr(x-17,y-2,34,10,3,'#5A6074');
    if(!press){g.strokeStyle='rgba(255,80,80,.7)';g.lineWidth=3;g.beginPath();g.arc(x,y-4,20+((T*30)%16),0,TAU);g.stroke();}
    ell(x,y-2+(press?2:0),15*pulse,9*pulse,'#A31F1F');ell(x,y-5+(press?3:0),14*pulse,8*pulse,'#E8443A');ell(x-4,y-8+(press?3:0),5,2.4,'rgba(255,255,255,.5)');
    g.fillStyle='#FFFFFF';g.font=`800 9px "Baloo 2",system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('START',x,y+16);
    hit('control',x-26,y-26,x+26,y+24,{ref:'start'});}});});
K.TOP.push(()=>{if(!on('rocket'))return;const d=K.MS.d;if(!d||d.ph===undefined)return;const T=TT(),y=rockY(d);
  // lights blink on the pad while waiting
  if(d.ph==='ready'||d.ph==='count'){const c=Math.sin(T*8)>0;[[3780,RB-6],[3880,RB-6]].forEach(([x,yy],k)=>{circ(x,yy,4,(c^k)?'#FF3B30':'#5A2020');if(c^k)LIGHTS.push(x,yy,40,'#FF3B30');});}
  for(const b of d.bf){const u=T-b.t;if(u>6||!inV(b.x-40,b.y-150,b.x+40,b.y+40))continue;g.save();g.globalAlpha=Math.max(0,1-u/6);g.translate(b.x,b.y);g.rotate(b.a);
    rr(-8,-64,16,128,[8,8,2,2],'#E9ECF2');poly('#E8443A',-8,-64,0,-84,8,-64);g.restore();g.globalAlpha=1;}
  if(inV(RX-80,y-320,RX+80,y+240)){
    if(d.ph==='lift'&&T-d.tl>0.3||d.ph==='climb')flame(RX,y-8,13,d.boost>T?2.1:1.5);
    if(d.ph==='climb'&&!d.sep){flame(RX-25,y-10,6,1);flame(RX+25,y-10,6,1);}
    rocket(RX,y,T,0,d);
    if(d.fair){const u=Math.min(1,(T-d.ts)*1.5);[[-1],[1]].forEach(([o])=>{g.save();g.translate(RX+o*(8+u*50),y-262-u*20);g.rotate(o*u*1.4);poly('#E8443A',-8,0,0,-48,8,0);g.restore();});}
    if(d.ph==='climb')hit('rocket',RX-46,y-310,RX+46,y+20,{moving:1});else if(d.ph!=='space'&&d.ph!=='back')hit('rocket',RX-46,y-310,RX+46,y);}
  if(d.sat&&inV(d.sat.x-90,d.sat.y-60,d.sat.x+90,d.sat.y+60)){const u=T-d.sat.t;satellite(d.sat.x,d.sat.y,Math.sin(T*0.8)*0.3,Math.min(1,Math.max(0,(u-0.8)/1.2)));
    if(Math.sin(T*5)>0)LIGHTS.push(d.sat.x,d.sat.y-27,30,'#FF5A5A');}
  // the big countdown number next to the rocket
  if(d.ph==='count'&&d.tick&&d.n<=10&&d.n>=0&&d.tickT>0){const u=T-d.tickT,sc=1+Math.max(0,0.35-u)*1.4,a=Math.max(0.25,1-u*0.5);
    g.save();g.globalAlpha=a;g.translate(NUMAT[0],NUMAT[1]);g.scale(sc,sc);g.font=`900 110px "Baloo 2",system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';
    g.lineWidth=10;g.strokeStyle='#2B2233';g.strokeText(String(d.n),0,0);g.fillStyle=d.n<=3?'#FF5A3A':'#FFE14D';g.fillText(String(d.n),0,0);g.restore();}});
{const oldCtl=TAP.control,oldRocket=TAP.rocket;
  TAP.control=(ref,...a)=>{if(on('rocket')){const d=K.MS.d;if(d&&d.ph==='ready'){beep(660,0,0.12,'square',0.08);countStart(d);return true;}
      if(ref==='start'){if(d&&d.ph!=='count')textP(BTN[0],BTN[1]-50,L3(MT.rkWait),'#FFFFFF',14);return true;}}
    return oldCtl?oldCtl(ref,...a):undefined;};
  TAP.rocket=(...a)=>{if(on('rocket')){const d=K.MS.d;if(!d)return true;
      if(d.ph==='ready'){countStart(d);return true;}
      if(d.ph==='climb'&&d.boost<TT()){d.boost=TT()+1.4;swp(120,500,0.9,'sawtooth',0.08);noise(0.6,0.15);burst(RX,rockY(d)+20,'star',12,'#FFD23F');textP(RX+60,rockY(d)-120,'Turbo!','#FFE14D',18);}
      return true;}
    return oldRocket?oldRocket(...a):undefined;};}
K.ACTIONS.rocket=ROCKET;
/* if the town lets go of an action early (the two-minute safety net), the pad gets its rocket back */
K.UPDATE.push(()=>{if(K.padAway&&!on('rocket'))K.padAway=null;});
});
