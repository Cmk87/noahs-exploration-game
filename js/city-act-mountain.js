/* 🚨 town emergencies in the mountains — see "More emergencies" in js/city-events.js.
   AVALANCHE: on the ski slope in the west (js/city-edge.js) it rumbles, the screen shakes, and a big wave of snow
   rolls down the mountain. A skier and two climbers get stuck in the snow up to their necks (they are fine, they
   wave and call for help). The mountain rescue helicopter flies in and lowers a rescuer with a St. Bernard; the dog
   sniffs out each snow pile and barks, and every tap on a pile helps dig (they also dig by themselves). Then warm
   blankets, hot cocoa, cheering, and the helicopter flies home.
   VOLCANO: the volcano (js/city-wild.js) rumbles, the ground wobbles a little, birds fly up and the dinosaurs run
   off. Glowing lava runs down a stone channel on the east side into a cooling pond, far from any house. A water
   bomber plane flies over and over and cools the lava with water until it is dark rock and steam; every tap on the
   glowing lava sends more water. Calm again, a rainbow and the sun, cheering, and the animals come back. */
(window.CITY_ACTS=window.CITY_ACTS||[]).push(function(K){
const {rr,circ,ell,poly,ln,kid,SKIN,HAIR,ent,hit,act,puff,burst,textP,PARTS,LIGHTS,SND,swp,li,ST,TAP,VIEW,TAU,g}=K;
const MT={
  avStart:['Achtung! Es rumpelt in den Bergen! Eine Lawine!','Look out! A rumble in the mountains! An avalanche!','¡Cuidado! ¡Algo retumba en las montañas! ¡Un alud!','Pass på! Det buldrer i fjellet! Et snøskred!'],
  avStuck:['Oh nein! Drei Leute stecken im Schnee fest. Zum Glück geht es ihnen gut!','Oh no! Three people are stuck in the snow. Luckily they are fine!','¡Oh, no! Tres personas se han quedado atrapadas en la nieve. ¡Por suerte están bien!','Å nei! Tre personer sitter fast i snøen. Heldigvis har de det bra!'],
  avHeli:['Die Bergwacht kommt mit dem Hubschrauber! Und mit dem Rettungshund!','The mountain rescue is coming by helicopter! With the rescue dog!','¡Llega el rescate de montaña en helicóptero! ¡Con el perro de rescate!','Fjellredningen kommer med helikopter! Og med redningshunden!'],
  avTap:['Der Hund schnüffelt und bellt. Tippe auf den Schnee und grab mit!','The dog sniffs and barks. Tap the snow and help dig!','El perro olfatea y ladra. ¡Toca la nieve y ayuda a cavar!','Hunden snuser og bjeffer. Trykk på snøen og grav med!'],
  avWait:['Gleich kommt Hilfe!','Help is on the way!','¡La ayuda ya viene!','Hjelpen er på vei!'],
  avGot:['Ausgegraben! Weiter so!','Dug out! Keep going!','¡Rescatado! ¡Sigue así!','Gravd fram! Fortsett!'],
  avDone:['Alle sind gerettet! Warme Decken und heißer Kakao für alle. Hurra!','Everyone is safe! Warm blankets and hot cocoa for everyone. Hooray!','¡Todos están a salvo! Mantas calentitas y chocolate caliente para todos. ¡Hurra!','Alle er reddet! Varme tepper og varm kakao til alle. Hurra!'],
  /* the narrator: one short sentence for each step you can see */
  nSnow:['Der Schnee rutscht den Berg hinunter!','The snow is sliding down the mountain!','¡La nieve baja deslizándose por la montaña!','Snøen raser ned fjellet!'],
  nBig:['Eine riesige Wolke aus Schnee!','A huge cloud of snow!','¡Una nube enorme de nieve!','En kjempestor sky av snø!'],
  nWave:['Sie winken und rufen um Hilfe.','They wave and call for help.','Saludan con la mano y piden ayuda.','De vinker og roper om hjelp.'],
  nFly:['Der Hubschrauber fliegt ganz nah heran.','The helicopter flies in close.','El helicóptero se acerca mucho.','Helikopteret flyr helt nær.'],
  nRope:['Der Retter und der Hund kommen am Seil herunter.','The rescuer and the dog come down on a rope.','El rescatador y el perro bajan por una cuerda.','Redderen og hunden kommer ned i et tau.'],
  nSniff:['Der Hund sucht mit seiner Nase.','The dog searches with its nose.','El perro busca con su nariz.','Hunden leter med nesen.'],
  nFound:['Er hat jemanden gefunden! Schnell, ausgraben!','It has found someone! Quick, dig!','¡Ha encontrado a alguien! ¡Rápido, a cavar!','Den har funnet noen! Fort, grav!'],
  nShovel:['Der Retter gräbt mit der Schaufel.','The rescuer digs with a shovel.','El rescatador cava con una pala.','Redderen graver med en spade.'],
  nLast:['Nur noch einer! Gleich sind alle frei.','Just one more! Soon everyone is free.','¡Solo queda uno! Enseguida todos estarán libres.','Bare én igjen! Snart er alle fri.'],
  nUp:['Der Retter und der Hund fliegen wieder hoch.','The rescuer and the dog go back up.','El rescatador y el perro vuelven a subir.','Redderen og hunden heises opp igjen.'],
  nBye:['Tschüss, Hubschrauber! Danke, Bergwacht!','Bye-bye, helicopter! Thank you, mountain rescue!','¡Adiós, helicóptero! ¡Gracias, rescate de montaña!','Ha det, helikopter! Takk, fjellredningen!'],
  nBirds:['Die Vögel fliegen schnell weg.','The birds fly away quickly.','Los pájaros se van volando rápido.','Fuglene flyr fort av gårde.'],
  nSmoke:['Der Vulkan raucht und glüht.','The volcano is smoking and glowing.','El volcán echa humo y brilla.','Vulkanen ryker og gløder.'],
  nDinos:['Die Dinosaurier laufen weg.','The dinosaurs run away.','Los dinosaurios salen corriendo.','Dinosaurene løper av gårde.'],
  nHot:['Die Lava ist ganz heiß und leuchtet orange.','The lava is very hot and glows orange.','La lava está muy caliente y brilla de color naranja.','Lavaen er veldig varm og lyser oransje.'],
  nPond:['Die Lava fließt in den Teich. Es zischt und dampft!','The lava flows into the pond. It hisses and steams!','La lava cae en el estanque. ¡Chisporrotea y echa vapor!','Lavaen renner ut i dammen. Det freser og damper!'],
  nDrop:['Platsch! Das Flugzeug lässt Wasser fallen.','Splash! The plane drops water.','¡Plaf! El avión suelta agua.','Plask! Flyet slipper vann.'],
  nTurn:['Das Flugzeug dreht um und kommt zurück.','The plane turns around and comes back.','El avión da la vuelta y regresa.','Flyet snur og kommer tilbake.'],
  nLeft:['Nur noch ein bisschen Lava!','Just a little lava left!','¡Solo queda un poquito de lava!','Bare litt lava igjen!'],
  nRain:['Schau, ein Regenbogen! Und die Sonne lacht.','Look, a rainbow! And the sun is smiling.','¡Mira, un arcoíris! Y el sol sonríe.','Se, en regnbue! Og sola smiler.'],
  nHike:['Die Wanderer kommen zurück und jubeln.','The hikers come back and cheer.','Los excursionistas vuelven y gritan de alegría.','Turgåerne kommer tilbake og jubler.'],
  help:['Hilfe!','Help!','¡Socorro!','Hjelp!'],
  woof:['Wuff!','Woof!','¡Guau!','Voff!'],
  thanks:['Danke!','Thank you!','¡Gracias!','Takk!'],
  vStart:['Hörst du das? Der Vulkan rumpelt! Die Erde wackelt ein bisschen.','Can you hear that? The volcano is rumbling! The ground is shaking a little.','¿Lo oyes? ¡El volcán retumba! La tierra tiembla un poquito.','Hører du det? Vulkanen buldrer! Bakken rister litt.'],
  vFlow:['Die Lava fließt in den Steinkanal, weit weg von den Häusern. Die Tiere laufen schnell in Sicherheit.','The lava flows into the stone channel, far away from the houses. The animals run to safety.','La lava baja por el canal de piedra, lejos de las casas. Los animales corren a ponerse a salvo.','Lavaen renner ned i steinkanalen, langt borte fra husene. Dyrene løper i sikkerhet.'],
  vPlane:['Das Löschflugzeug kommt! Es kühlt die Lava mit Wasser.','The water bomber plane is coming! It cools the lava with water.','¡Llega el avión apagafuegos! Enfría la lava con agua.','Slukkeflyet kommer! Det kjøler ned lavaen med vann.'],
  vTap:['Tippe auf die glühende Lava, dann gibt es noch mehr Wasser!','Tap the glowing lava for even more water!','¡Toca la lava brillante para echar más agua!','Trykk på den glødende lavaen, så kommer det enda mer vann!'],
  vWait:['Heiß! Warte, gleich kommt das Wasser.','Hot! Wait, the water is coming.','¡Quema! Espera, ya viene el agua.','Varmt! Vent, vannet kommer snart.'],
  vRock:['Zisch! Die Lava wird zu hartem Stein.','Hiss! The lava turns into hard rock.','¡Chss! La lava se convierte en roca dura.','Fsss! Lavaen blir til hard stein.'],
  vDone:['Geschafft! Die Lava ist abgekühlt, und der Vulkan ist wieder ruhig. Die Tiere kommen zurück. Hurra!','Done! The lava has cooled down and the volcano is calm again. The animals are coming back. Hooray!','¡Lo logramos! La lava se ha enfriado y el volcán vuelve a estar tranquilo. Los animales regresan. ¡Hurra!','Klart! Lavaen er avkjølt, og vulkanen er rolig igjen. Dyrene kommer tilbake. Hurra!']};
ent('avsnow','❄️',['der Schneehaufen','the snow pile','el montón de nieve','snøhaugen'],null);
ent('lava','🌋',['die Lava','the lava','la lava','lavaen'],null);
const L3=k=>MT[k][li()];
const inV=(x0,y0,x1,y1)=>x1>VIEW[0]&&x0<VIEW[2]&&y1>VIEW[1]&&y0<VIEW[3];
const PW=w=>innerHeight>innerWidth*1.2?w*0.72:w;   // on a phone held upright the follow camera comes a little closer
const rnd=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
/* speech waits until the voice has finished the last line, so one line never cuts off the one before;
   sayQ(k) always gets said; nar(k,ttl) is the narrator: dropped if its step is over (ttl seconds) or lines pile up */
const SQ={q:[],at:0};
const sayQ=k=>SQ.q.push({k,until:1e12});
const nar=(k,ttl)=>{if(SQ.q.length<2)SQ.q.push({k,until:ST.T+(ttl||6)});};
function sayTick(T){while(SQ.q.length&&SQ.q[0].until<T)SQ.q.shift();
  if(!SQ.q.length||T<SQ.at)return;if(typeof voiceBusy==='function'&&voiceBusy())return;
  const k=SQ.q.shift().k;SQ.at=T+0.8;if(typeof say==='function')say(L3(k));}
const quiet=()=>!SQ.q.length&&!(typeof voiceBusy==='function'&&voiceBusy());
const flip=(x,y,f,s,fn)=>{g.save();g.translate(x,y);g.scale(f*s,s);fn();g.restore();};
const rumble=()=>{swp(70,38,1.6,'sawtooth',0.08);swp(55,32,1.9,'triangle',0.1,0.2);typeof noise==='function'&&noise(1.4,0.07);};
const cheerSnd=()=>SND.yay&&SND.yay();

/* =================== AVALANCHE =================== */
const AV_PEAK=[-850,-900],AV_BASE=-300;                       // the ski mountain's peak (js/city-wild.js) and its foot
const HOV=[-700,-720],LAND=[-700,-580];                        // where the helicopter hovers and where the rescuers touch down
const MOUNDS=[[-880,-640,'#E8443A',0,HAIR[2],'ski'],[-790,-520,'#3B7DE2',1,HAIR[0],'climb'],[-680,-440,'#7ED957',2,HAIR[1],'climb']];
const avHalf=y=>cl((y-AV_PEAK[1])/(AV_BASE-AV_PEAK[1]),0,1);  // 0 at the peak, 1 at the foot
function heliDraw(x,y,f,T){flip(x,y,f,1.5,()=>{
  rr(-62,-8,48,8,4,'#C62828');poly('#C62828',-66,-8,-58,-30,-50,-8);circ(-62,-14,7,'rgba(60,60,70,.35)');ln('#2B2233',2,-62,-21,-62,-7);
  ell(0,0,32,18,'#E53935');ell(4,-4,26,12,'#EF5350');ell(16,-4,13,10,'#9ED8F5');ell(19,-7,6,4,'rgba(255,255,255,.6)');
  rr(-14,-6,14,4,1,'#FFFFFF');rr(-9,-11,4,14,1,'#FFFFFF');                                     // the white cross
  ln('#2B2233',2.4,-18,18,22,18);ln('#2B2233',2,-10,14,-12,18);ln('#2B2233',2,12,14,14,18);
  rr(-3,-24,6,6,2,'#2B2233');const w=Math.cos(T*40)*46;ln('#3A3F55',3,-w,-24,w,-24);g.globalAlpha=0.25;ell(0,-24,46,4,'#3A3F55');g.globalAlpha=1;});
  const on=Math.sin(T*10)>0;circ(x+f*10,y+26,3,on?'#FF3B3B':'#FFE14D');LIGHTS.push(x,y,60,'#FFE9A0');}
function dogDraw(x,y,f,T,bark,sniff){flip(x,y,f,1.7,()=>{const wag=Math.sin(T*14)*0.5,dn=sniff?4:0;
  [-9,-4,5,10].forEach((lx,i)=>rr(lx-1.6,-7,3.2,8,1.5,i%2?'#8A4B22':'#FFFFFF'));
  g.save();g.translate(-12,-12);g.rotate(-0.8+wag);rr(-2,-10,4,11,2,'#8A4B22');g.restore();
  ell(0,-11,14,7,'#FFFFFF');ell(-3,-13,9,5,'#A0522D');
  ell(13,-16+dn,7,6,'#A0522D');ell(18,-14+dn,4,3.4,'#FFFFFF');circ(21,-15+dn,1.4,'#222');circ(13,-18+dn,1.1,'#222');ell(10,-14+dn,2.6,5,'#6E3A1A');
  if(bark){g.strokeStyle='#222';g.lineWidth=0.8;g.beginPath();g.moveTo(17,-12+dn);g.lineTo(21,-11+dn);g.stroke();}
  rr(4,-8,8,6,2,'#B5803F');rr(4,-7,8,1.2,0,'#6E4A22');rr(4,-4,8,1.2,0,'#6E4A22');});}   // the little barrel
function rescuer(x,y,T,walk){const s=1.8,st=walk?Math.sin(T*10)*1.5:0;
  rr(x-3*s,y-6*s+st,2*s,6*s,1,'#2B2233');rr(x+1*s,y-6*s-st,2*s,6*s,1,'#2B2233');
  kid(x,y-4,'#E53935',SKIN[0],HAIR[3],s);rr(x-4*s,y-8*s,8*s,1.6*s,0,'#FFE14D');                   // red jacket with a reflective band
  ell(x,y-17*s,5.2*s,3.4*s,'#FF8A1F');rr(x-5.2*s,y-17*s,10.4*s,1.4*s,0,'#E06A00');}               // helmet
function stuckPerson(x,y,m,T,dig,out,i){const s=1.8,sh=m[2],sk=SKIN[m[3]],hr=m[4];
  if(out){const t=T-out,hop=t>0.6&&t<1.6?Math.abs(Math.sin(t*10))*6:0,cheer=m.cheer?Math.abs(Math.sin(T*7+i))*6:0,yy=y-hop-cheer;
    rr(x-3*s,yy-5*s,2*s,5*s,1,'#2B2233');rr(x+1*s,yy-5*s,2*s,5*s,1,'#2B2233');kid(x,yy-3,sh,sk,hr,s);
    if(m[5]==='ski'){rr(x-4.8*s,yy-22*s,9.6*s,3.6*s,1.8*s,'#FFC928');}else{ell(x,yy-20*s,5*s,3*s,'#FF8A3D');}
    if(m.warm){poly('#8E44AD',x-6*s,yy-12*s,x+6*s,yy-12*s,x+8*s,yy-2*s,x-8*s,yy-2*s);poly('#B36BD9',x-6*s,yy-12*s,x-1*s,yy-12*s,x-4*s,yy-2*s,x-8*s,yy-2*s);   // a warm blanket
      const cx=x+7*s,cy=yy-9*s;rr(cx-3,cy-5,7,8,2,'#FFFFFF');rr(cx-2,cy-4,5,2,1,'#7A4A2A');
      if(Math.random()<0.04)PARTS.push({x:cx,y:cy-6,vx:rnd(-3,3),vy:-14,life:0,max:1.4,k:'smoke',r:2,c:'rgba(255,255,255,.8)'});}   // hot cocoa
    return;}
  const h=1-dig*0.7,wv=Math.sin(T*6+i*2);
  ell(x,y+2,34,10,'rgba(120,150,190,.25)');
  // arms waving above the snow
  g.strokeStyle=sh;g.lineCap='round';g.lineWidth=3.4*s*0.7;g.beginPath();g.moveTo(x-6,y-14);g.lineTo(x-16-wv*4,y-34);g.moveTo(x+6,y-14);g.lineTo(x+16+wv*4,y-34);g.stroke();g.lineCap='butt';
  circ(x-16-wv*4,y-35,3.4,sk);circ(x+16+wv*4,y-35,3.4,sk);
  circ(x,y-18,4.6*s,sk);g.fillStyle=hr;g.beginPath();g.arc(x,y-19,4.8*s,Math.PI,TAU);g.fill();
  if(m[5]==='ski')rr(x-4.8*s,y-28,9.6*s,3.6*s,1.8*s,'#FFC928');else ell(x,y-25,5*s,3*s,'#FF8A3D');
  circ(x-3,y-19,1.4,'#2B2233');circ(x+3,y-19,1.4,'#2B2233');g.strokeStyle='#2B2233';g.lineWidth=1.4;g.beginPath();g.arc(x,y-16,3.4,0.25,Math.PI-0.25);g.stroke();
  // the snow pile in front, up to the neck; it gets smaller as they dig
  const H=26*h;ell(x,y-2,34,H*0.55+6,'#FFFFFF');ell(x-14,y-4-H*0.3,16,H*0.4+4,'#F4F8FC');ell(x+14,y-3-H*0.25,15,H*0.38+4,'#EEF4FA');ell(x,y-6-H*0.45,20,H*0.35+3,'#FFFFFF');
  if(m[5]==='ski'){g.save();g.translate(x+22,y-8-H*0.3);g.rotate(0.4);rr(-2,-24,4,30,2,'#E8443A');g.restore();g.save();g.translate(x+28,y-6-H*0.3);g.rotate(0.6);rr(-2,-24,4,30,2,'#E8443A');g.restore();}
  else{ln('#E8443A',2.4,x-30,y-4,x-20,y-H*0.4-4);}}

K.ACTIONS.avalanche={view:[-1060,-900,-480,-330],
  start(d){Object.assign(d,{t0:ST.T,ph:'rumble',wave:0,hx:-120,hy:-780,rope:0,rx:LAND[0],ry:LAND[1],dx:LAND[0]+20,dy:LAND[1],di:-1,dAt:0,shk:0,saidTap:0,saidGot:0,leaveAt:0,doneAt:0,
    m:MOUNDS.map(()=>({dig:0,out:0,buried:0,helpAt:0}))});
    MOUNDS.forEach(p=>{p.warm=0;p.cheer=0;});SQ.q.length=0;sayQ('avStart');SND.bell&&SND.bell();rumble();K.shake=5;},
  update(dt,d,T){const t=T-d.t0;sayTick(T);
    if(d.ph==='rumble'){if(T>d.shk){d.shk=T+0.45;K.shake=Math.max(K.shake,3.5);}if(t>2.2){d.ph='snow';rumble();nar('nSnow',4);}}
    if(d.ph==='snow'){d.wave=Math.min(1,d.wave+dt/3.6);const fy=AV_PEAK[1]+40+d.wave*520;if(T>d.shk){d.shk=T+0.6;K.shake=Math.max(K.shake,2.2);}
      if(PARTS.length<420)for(let k=0;k<3;k++){const hw=avHalf(fy)*460;PARTS.push({x:AV_PEAK[0]+rnd(-hw*0.9,hw*0.75),y:fy+rnd(-10,20),vx:rnd(-30,30),vy:rnd(-70,-20),life:0,max:1.4,k:'smoke',r:rnd(5,9),c:'#FFFFFF'});}
      MOUNDS.forEach((p,i)=>{if(!d.m[i].buried&&fy>p[1]){d.m[i].buried=T;}});if(d.wave>0.45&&!d.nBig){d.nBig=1;nar('nBig',3);}
      if(d.wave>=1){d.ph='stuck';d.stuckAt=T;sayQ('avStuck');nar('nWave',5);}}
    if(d.ph!=='rumble'&&d.ph!=='snow'&&d.ph!=='done')MOUNDS.forEach((p,i)=>{const m=d.m[i];if(!m.out&&T>m.helpAt){m.helpAt=T+2.4+Math.random()*1.6;textP(p[0],p[1]-62,L3('help'),'#FFFFFF',15);}});
    if(d.ph==='stuck'&&T-d.stuckAt>3){d.ph='heli';sayQ('avHeli');swp(120,90,2,'sawtooth',0.04);}
    if(d.ph==='heli'){const dx=HOV[0]-d.hx,dy=HOV[1]-d.hy,dd=Math.hypot(dx,dy),v=Math.min(dd,dt*260);if(dd>1){d.hx+=dx/dd*v;d.hy+=dy/dd*v;if(dd<300&&!d.nFly){d.nFly=1;nar('nFly',4);}}
      else{if(!d.nRope){d.nRope=1;nar('nRope',5);}d.rope=Math.min(1,d.rope+dt/2.4);if(d.rope>=1){d.ph='rescue';d.landAt=T;sayQ('avTap');}}}
    if(d.ph==='rescue'){
      if(d.di<0||d.m[d.di].out){let best=-1,bd=1e9;MOUNDS.forEach((p,i)=>{if(d.m[i].out)return;const q=Math.hypot(p[0]-d.dx,p[1]-d.dy);if(q<bd){bd=q;best=i;}});d.di=best;d.dAt=0;if(best>=0&&!d.nSniff){d.nSniff=1;nar('nSniff',5);}if(best>=0&&d.m.filter(m=>!m.out).length===1)nar('nLast',5);}
      if(d.di>=0){const p=MOUNDS[d.di],tx=p[0]+34,ty=p[1]+6,q=Math.hypot(tx-d.dx,ty-d.dy);
        if(q>2){const v=Math.min(q,dt*90);d.dx+=(tx-d.dx)/q*v;d.dy+=(ty-d.dy)/q*v;}else if(!d.dAt){d.dAt=T;d.bark=T;nar('nFound',4);}
        const rx=p[0]-34,ry=p[1]+8,rq=Math.hypot(rx-d.rx,ry-d.ry);if(rq>2){const v=Math.min(rq,dt*80);d.rx+=(rx-d.rx)/rq*v;d.ry+=(ry-d.ry)/rq*v;}
        if(d.dAt){if(T>d.bark){d.bark=T+1.1;textP(d.dx+16,d.dy-40,L3('woof'),'#FFE14D',15);typeof beep==='function'&&beep(330,0,0.08,'square',0.05);}
          if(T-d.dAt>1.2&&rq<=2){const m=d.m[d.di];m.dig+=dt*0.22;if(!d.nShovel&&T-d.dAt>3.5){d.nShovel=1;nar('nShovel',4);}if(Math.random()<dt*6)burst(p[0]-20,p[1]-14,'drop',3,'#FFFFFF',0.6);avDig(d,d.di,T);}}}
      if(d.m.every(m=>m.out)){d.ph='done';d.doneAt=T;}}
    if(d.ph==='done'){const u=T-d.doneAt;
      if(u>1.4&&!d.warm){d.warm=1;MOUNDS.forEach((p,i)=>{p.warm=1;p.cheer=1;burst(p[0],p[1]-30,'star',10,'#FFD23F');});cheerSnd();sayQ('avDone');}
      if(u>10){d.rope=Math.max(0,d.rope-dt/2);if(!d.nUp){d.nUp=1;nar('nUp',4);}}
      if(u>12.5){d.hx+=dt*320;d.hy-=dt*40;if(!d.nBye){d.nBye=1;sayQ('nBye');}}
      if(u>16&&(quiet()||u>26))K.missionEnd();}},
  cam(d,T){if(!d||!d.ph)return null;
    if(d.ph==='rumble'||d.ph==='snow')return {x:-790,y:-600,w:PW(640)};
    if(d.ph==='heli'){const q=Math.hypot(d.hx+780,d.hy+560);return {x:(d.hx-780)/2,y:(d.hy-560)/2,w:PW(Math.max(560,q+340))};}
    if(d.ph==='done'&&T-d.doneAt>12.5)return T-d.doneAt>15?null:{x:(d.hx-780)/2,y:-600,w:PW(640)};
    return {x:-780,y:-590,w:PW(620)};}};
function avDig(d,i,T){const m=d.m[i];if(m.out||m.dig<1)return;m.out=T;m.dig=1;const p=MOUNDS[i];
  burst(p[0],p[1]-20,'star',14,'#FFD23F');for(let k=0;k<8;k++)puff(p[0]+rnd(-24,24),p[1]-8,{c:'#FFFFFF',r:7,vy:-30});cheerSnd();
  textP(p[0],p[1]-70,L3('thanks'),'#FFFFFF',16);
  if(!d.saidGot&&d.m.some(q=>!q.out)){d.saidGot=1;sayQ('avGot');}}
TAP.avsnow=ref=>{if(K.missionKind()!=='avalanche')return true;const d=K.MS.d,m=d&&d.m[ref];if(!m||m.out)return true;
  if(d.ph!=='rescue')return L3('avWait');
  m.dig+=0.36;const p=MOUNDS[ref];for(let k=0;k<10;k++)PARTS.push({x:p[0]+rnd(-20,20),y:p[1]-14,vx:rnd(-90,90),vy:rnd(-150,-60),gr:300,life:0,max:0.9,k:'drop',r:5,c:'#FFFFFF'});
  typeof noise==='function'&&noise(0.15,0.12);avDig(d,ref,ST.T);return true;};
K.DYN.push(L=>{if(K.missionKind()!=='avalanche')return;const d=K.MS.d;if(!d||!inV(-1100,-950,-200,-280))return;const T=ST.T;
  MOUNDS.forEach((p,i)=>{const m=d.m[i];
    if(!m.buried&&d.ph==='rumble')L.push({y:p[1],f:()=>{const s=1.8,wv=Math.sin(T*3+i);   // before the snow comes they stand there
      rr(p[0]-3*s,p[1]-5*s,2*s,5*s,1,'#2B2233');rr(p[0]+1*s,p[1]-5*s,2*s,5*s,1,'#2B2233');kid(p[0],p[1]-3,p[2],SKIN[p[3]],p[4],s);
      if(p[5]==='ski')rr(p[0]-4.8*s,p[1]-22*s,9.6*s,3.6*s,1.8*s,'#FFC928');else ell(p[0],p[1]-20*s,5*s,3*s,'#FF8A3D');
      if(wv>0.9)textP(p[0],p[1]-50,'?!','#FFFFFF',14);}});
    else if(m.buried||m.out)L.push({y:p[1],f:()=>{stuckPerson(p[0],p[1],p,T,m.dig,m.out,i);
      if(!m.out)hit('avsnow',p[0]-38,p[1]-44,p[0]+38,p[1]+12,{ref:i,small:1});}});});
  if(d.ph==='rescue'||d.ph==='done'){
    const walkR=d.ph==='rescue'&&d.di>=0&&Math.hypot(MOUNDS[d.di][0]-34-d.rx,MOUNDS[d.di][1]+8-d.ry)>2;
    if(d.ph!=='done'||d.rope>0.05||T-d.doneAt<10){const up=d.ph==='done'&&T-d.doneAt>10?1-d.rope:0,ry=d.ph==='done'&&T-d.doneAt>10?LAND[1]-(LAND[1]-HOV[1]-30)*up:d.ry,rx=d.ph==='done'&&T-d.doneAt>10?LAND[0]:d.rx;
      if(d.ph==='done'&&T-d.doneAt<10){const dx=LAND[0]-d.rx,dy=LAND[1]-d.ry,q=Math.hypot(dx,dy);if(q>2){d.rx+=dx/q*Math.min(q,1.4);d.ry+=dy/q*Math.min(q,1.4);d.dx+=(LAND[0]+18-d.dx)*0.03;d.dy+=(LAND[1]-d.dy)*0.03;}}
      L.push({y:ry,f:()=>{if(up<0.95){dogDraw(d.ph==='done'&&T-d.doneAt>10?rx+16:d.dx,d.ph==='done'&&T-d.doneAt>10?ry:d.dy,d.ph==='rescue'&&d.di>=0&&MOUNDS[d.di][0]+34<d.dx?-1:1,T,d.dAt&&T-d.bark>0.7,!!d.dAt);rescuer(rx,ry,T,walkR);
        if(d.ph==='rescue'&&d.dAt){const p=MOUNDS[d.di],sw=Math.sin(T*8);g.save();g.translate(rx+10,ry-26);g.rotate(0.6+sw*0.4);rr(-1.5,0,3,26,1,'#8A5A3B');rr(-6,24,12,9,3,'#9AA4B8');g.restore();}}}});}}});
K.TOP.push(()=>{if(K.missionKind()!=='avalanche')return;const d=K.MS.d;if(!d||!inV(-1150,-1000,0,-280))return;const T=ST.T;
  // the wave of snow rolling down
  if(d.ph==='snow'||d.ph==='stuck'||d.ph==='heli'){const fy=AV_PEAK[1]+40+d.wave*520,fade=d.ph==='snow'?1:Math.max(0,1-(T-d.stuckAt)/2.5);
    if(fade>0){g.globalAlpha=0.55*fade;const hw=avHalf(fy)*460;poly('#FFFFFF',AV_PEAK[0],AV_PEAK[1]+30,AV_PEAK[0]-hw*0.95,fy,AV_PEAK[0]+hw*0.8,fy);g.globalAlpha=fade;
      for(let k=0;k<12;k++){const u=k/11,x=AV_PEAK[0]-hw*0.95+(hw*1.75)*u,y=fy+Math.sin(T*5+k*1.7)*6,r=26+(k%3)*8+Math.sin(T*3+k)*3;
        circ(x,y-r*0.3,r,'#F2F7FC');circ(x+r*0.4,y-r*0.6,r*0.7,'#FFFFFF');circ(x-r*0.3,y-r*0.1,r*0.5,'#E3ECF6');}
      g.globalAlpha=1;}}
  // the helicopter with its rope
  if(d.ph==='heli'||d.ph==='rescue'||d.ph==='done'){const bob=Math.sin(T*2)*4,hx=d.hx,hy=d.hy+bob;
    if(d.rope>0){const L0=hy+30,L1=L0+(LAND[1]-30-L0)*d.rope;ln('#3A3F55',2,hx,L0,hx,L1);
      if(d.ph==='heli'){rescuer(hx,L1+30,T,0);dogDraw(hx+16,L1+30,1,T,0,0);}}
    heliDraw(hx,hy,d.ph==='done'&&T-d.doneAt>12.5?1:-1,T);}});

/* =================== VOLCANO =================== */
const VX=2360,VTOP=-600;
const CH=[[2428,-592],[2490,-480],[2562,-360],[2630,-256],[2684,-196],[2718,-176]],POND=[2772,-172];   // the stone channel down the east side, into the cooling pond
const SEGL=[];let CHL=0;for(let i=1;i<CH.length;i++){const l=Math.hypot(CH[i][0]-CH[i-1][0],CH[i][1]-CH[i-1][1]);SEGL.push(CHL);CHL+=l;}SEGL.push(CHL);
const STONES=[];for(let i=1;i<CH.length;i++){const [ax,ay]=CH[i-1],[bx,by]=CH[i],l=Math.hypot(bx-ax,by-ay),nx=-(by-ay)/l,ny=(bx-ax)/l;
  for(let s=0;s<l;s+=20)for(const side of [-1,1])STONES.push([ax+(bx-ax)*s/l+nx*14*side,ay+(by-ay)*s/l+ny*14*side,5+((i*7+s)%5)]);}
for(let k=0;k<16;k++){const a=k/16*TAU;STONES.push([POND[0]+Math.cos(a)*60,POND[1]+Math.sin(a)*26,5+(k%3)]);}
const HIKERS=[[1990,-150,'#FF8A3D',0,HAIR[0]],[2020,-120,'#3CC8F5',1,HAIR[1]],[1965,-110,'#B78CFF',3,HAIR[2]]];
function planeDraw(x,y,f,T){flip(x,y,f,1.5,()=>{
  poly('#E53935',-44,-2,-56,-26,-44,-26,-34,-4);ell(0,0,44,10,'#FFC928');ell(0,4,40,5,'#E0A800');rr(-40,-3,80,4,2,'#E53935');
  ell(34,-2,10,7,'#FFC928');ell(36,-4,6,4,'#9ED8F5');for(let k=0;k<4;k++)circ(-18+k*10,-3,2.2,'#9ED8F5');
  rr(-14,-16,34,5,2,'#C9A200');ell(4,-11,6,5,'#8A929E');ell(8,-11,6,5,'#8A929E');
  const w=Math.cos(T*50)*10;ln('#3A3F55',2,14,-11-w,14,-11+w);rr(-8,8,16,5,2,'#C62828');});LIGHTS.push(x,y,50,'#FFE9A0');}
function chAt(dist){for(let i=1;i<CH.length;i++){if(dist<=SEGL[i]||i===CH.length-1){const u=cl((dist-SEGL[i-1])/(SEGL[i]-SEGL[i-1]),0,1);return [CH[i-1][0]+(CH[i][0]-CH[i-1][0])*u,CH[i-1][1]+(CH[i][1]-CH[i-1][1])*u];}}return CH[CH.length-1];}
const segMid=i=>[(CH[i][0]+CH[i+1][0])/2,(CH[i][1]+CH[i+1][1])/2];
K.ACTIONS.volcano={view:[1960,-720,2980,60],
  start(d){Object.assign(d,{t0:ST.T,ph:'rumble',lf:0,shk:0,run:0,seg:SEGL.slice(0,-1).map(()=>({cool:0,cooling:0})),drops:[],pass:-1,px:0,pd:1,pt:0,dropT:0,saidRock:0,doneAt:0});
    SQ.q.length=0;sayQ('vStart');rumble();K.shake=4;},
  update(dt,d,T){const t=T-d.t0;sayTick(T);
    if(d.ph==='rumble'||d.ph==='flow'){if(T>d.shk){d.shk=T+0.5+Math.random()*0.4;K.shake=Math.max(K.shake,d.ph==='rumble'?3.2:2);if(Math.random()<0.5)rumble();}
      if(Math.random()<dt*14)puff(VX+rnd(-40,40),VTOP-8,{c:'#5E5660',r:rnd(12,20),vy:rnd(-70,-40),vx:rnd(-12,12),max:3.6});}
    if(d.ph==='rumble'&&t>2&&!d.nSmoke){d.nSmoke=1;nar('nSmoke',4);}
    if(d.ph==='rumble'){if(t>0.8&&!d.birds){d.birds=1;nar('nBirds',4);for(let k=0;k<12;k++)PARTS.push({x:rnd(1820,2000),y:rnd(-260,-120),vx:rnd(-90,-30),vy:rnd(-80,-40),life:0,max:4,k:'bird',r:3,c:'#3A3F55'});
        for(let k=0;k<6;k++)PARTS.push({x:rnd(2500,2900),y:rnd(60,300),vx:rnd(20,80),vy:rnd(-90,-50),life:0,max:4,k:'bird',r:3,c:'#3A3F55'});}
      if(t>3.6){d.ph='flow';act('volcano');sayQ('vFlow');nar('nDinos',9);swp(90,40,1.2,'sawtooth',0.1);for(let k=0;k<20;k++)puff(VX+rnd(-40,40),VTOP,{c:'#4E4650',r:rnd(12,20),vy:rnd(-90,-40),vx:rnd(-24,24),max:4});}}
    if(d.ph!=='rumble'&&d.ph!=='done')d.run=Math.min(1,d.run+dt*0.8);
    if(d.ph==='done')d.run=Math.max(0,d.run-dt*0.35);
    if(d.ph==='flow'||d.ph==='plane'){d.lf=Math.min(CHL,d.lf+dt*75);if(d.lf>CHL*0.4&&!d.nHot){d.nHot=1;nar('nHot',4);}if(d.lf>=CHL&&!d.nPond){d.nPond=1;nar('nPond',5);}
      if(d.lf>=CHL&&Math.random()<dt*4&&d.seg[d.seg.length-1].cool<1)puff(CH[CH.length-1][0]+rnd(0,30),CH[CH.length-1][1]-4,{c:'#F2F5F9',r:7,vy:-30,max:2});}
    if(d.ph==='flow'&&t>9.5){d.ph='plane';d.pt=T;sayQ('vPlane');SND.whoosh&&SND.whoosh();nextPass(d);}
    if(d.ph==='plane'){d.px+=d.pd*dt*360;const tg=d.seg[d.tg];
      if(tg){const [mx]=segMid(d.tg);if(Math.abs(d.px-mx)<70&&!d.dropped){d.dropped=1;d.dropT=T+0.7;tg.cooling=1;SND.splash&&SND.splash();if(!d.nDrop){d.nDrop=1;nar('nDrop',4);}}}
      if(T<d.dropT&&d.tg>=0){const [mx]=segMid(d.tg);for(let k=0;k<3;k++){const x=d.px+rnd(-12,12);d.drops.push({x,y:planeY(d)+14,vx:(mx+rnd(-26,26)-x)/0.8,vy:rnd(-12,12),life:0.4});}}
      if((d.pd>0&&d.px>3260)||(d.pd<0&&d.px<1700))nextPass(d);
      if(T-d.pt>4&&!d.saidTap){d.saidTap=1;sayQ('vTap');}}
    for(let i=d.drops.length-1;i>=0;i--){const w=d.drops[i];w.life+=dt;w.vy+=420*dt;w.x+=w.vx*dt;w.y+=w.vy*dt;if(w.life>1.2||d.drops.length>160)d.drops.splice(i,1);}
    d.seg.forEach((s,i)=>{if(s.cooling&&s.cool<1){s.cool=Math.min(1,s.cool+dt*0.9);const [mx,my]=segMid(i);if(Math.random()<dt*12)puff(mx+rnd(-30,30),my+rnd(-14,14),{c:'#F2F5F9',r:rnd(6,10),vy:-34,max:2.2});
      if(s.cool>=1){burst(mx,my,'star',8,'#FFFFFF',0.6);typeof noise==='function'&&noise(0.4,0.08);if(!d.saidRock){d.saidRock=1;sayQ('vRock');}}}});
    if(d.ph==='plane'&&!d.nLeft&&d.lf>=CHL&&d.seg.filter(s=>!s.cooling).length===1){d.nLeft=1;nar('nLeft',5);}
    if(d.ph==='plane'&&d.lf>=CHL&&d.seg.every(s=>s.cool>=1)){d.ph='done';d.doneAt=T;}
    if(d.ph==='done'){const u=T-d.doneAt;if(u>0.8&&!d.cheered){d.cheered=1;cheerSnd();sayQ('vDone');sayQ('nRain');SQ.q.push({k:'nHike',until:ST.T+14});burst(2600,-300,'star',24,'#FFD23F');}
      if(d.pass>=0){d.px+=d.pd*dt*360;}
      if(u>14&&(quiet()||u>24))K.missionEnd();}},
  cam(d,T){if(!d||!d.ph)return null;
    if(d.ph==='rumble')return {x:2380,y:-330,w:PW(820)};
    if(d.ph==='flow'){const [fx,fy]=chAt(d.lf);return {x:(fx+2400)/2+60,y:(fy-560)/2+40,w:PW(760)};}
    if(d.ph==='done'&&T-d.doneAt>12)return null;
    if(d.ph==='done')return {x:2520,y:-370,w:PW(980)};
    return {x:2580,y:-370,w:PW(900)};}};
const planeY=d=>{const tg=d.tg>=0&&d.tg<d.seg.length?segMid(d.tg)[1]:-300;return tg-150+Math.sin(ST.T*2)*6;};
function nextPass(d){d.pass++;if(d.pass===1)nar('nTurn',3);d.pd=d.pass%2?-1:1;d.px=d.pd>0?1720:3240;d.dropped=0;
  // aim at the lowest stretch that is still glowing (the front of the flow first)
  let tg=-1;for(let i=d.seg.length-1;i>=0;i--){const s=d.seg[i];if(!s.cooling&&SEGL[i]<d.lf){tg=i;break;}}d.tg=tg;}
TAP.lava=ref=>{if(K.missionKind()!=='volcano')return true;const d=K.MS.d,s=d&&d.seg[ref];if(!s||s.cooling)return true;
  if(d.ph!=='plane')return L3('vWait');
  s.cooling=1;const [mx,my]=segMid(ref);for(let k=0;k<24;k++)d.drops.push({x:mx+rnd(-30,30),y:my-180+rnd(-20,20),vx:rnd(-10,10),vy:rnd(80,160),life:0.2});
  SND.splash&&SND.splash();burst(mx,my-10,'drop',14,'#7FD3FF',0.8);if(!d.nDrop){d.nDrop=1;nar('nDrop',4);}
  if(d.tg===ref){d.tg=-1;}return true;};
const oldVolcano=TAP.volcano;                       // during the emergency the volcano itself does not throw more lava bombs
TAP.volcano=(...a)=>{if(K.missionKind()==='volcano')return K.MS.d&&K.MS.d.ph==='plane'?L3('vTap'):true;return oldVolcano?oldVolcano(...a):undefined;};
K.GROUND1.push(()=>{if(K.missionKind()!=='volcano')return;const d=K.MS.d;if(!d||!inV(2380,-620,2860,-130))return;const T=ST.T;
  g.lineCap='round';g.lineJoin='round';
  // the cooling pond and the stone channel
  ell(POND[0],POND[1]+4,66,30,'#7E7872');ell(POND[0],POND[1],56,22,'#3F93CF');ell(POND[0]-4,POND[1]-3,44,14,'#5BB4E8');ell(POND[0]-18,POND[1]-8,14,3.5,'rgba(255,255,255,.5)');
  g.strokeStyle='#7E7872';g.lineWidth=30;g.beginPath();CH.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
  g.strokeStyle='#4E4642';g.lineWidth=20;g.stroke();
  for(const [x,y,r] of STONES){circ(x,y,r,'#9A948E');circ(x-r*0.3,y-r*0.3,r*0.45,'#B8B2AC');}
  // the lava: glowing, then dark rock
  const glow=0.75+0.25*Math.sin(T*4);
  for(let i=0;i<d.seg.length;i++){const a0=SEGL[i];if(d.lf<=a0)break;const s=d.seg[i],[ax,ay]=CH[i],[bx,by]=d.lf>=SEGL[i+1]?CH[i+1]:chAt(d.lf);
    g.strokeStyle='#3A3236';g.lineWidth=17;g.beginPath();g.moveTo(ax,ay);g.lineTo(bx,by);g.stroke();
    if(s.cool<1){g.globalAlpha=1-s.cool;g.strokeStyle='#C2441E';g.lineWidth=17;g.stroke();g.strokeStyle='#FF8A2A';g.lineWidth=11;g.setLineDash([16,10]);g.lineDashOffset=-T*40;g.stroke();
      g.strokeStyle=`rgba(255,${200+40*glow|0},90,.9)`;g.lineWidth=4;g.setLineDash([8,18]);g.lineDashOffset=-T*55;g.stroke();g.setLineDash([]);g.globalAlpha=1;
      LIGHTS.push((ax+bx)/2,(ay+by)/2,90*(1-s.cool),'#FF7A2A');
      if(!s.cooling)hit('lava',Math.min(ax,bx)-26,Math.min(ay,by)-26,Math.max(ax,bx)+26,Math.max(ay,by)+26,{ref:i,small:1});}
    else{g.strokeStyle='#5A5054';g.lineWidth=4;g.setLineDash([3,9]);g.lineDashOffset=i*5;g.stroke();g.setLineDash([]);}}
  if(d.lf>=CHL&&d.seg[d.seg.length-1].cool<1){ell(CH[CH.length-1][0]+18,CH[CH.length-1][1]+2,16,7,'#FF8A2A');}
  else if(d.lf>=CHL)ell(CH[CH.length-1][0]+18,CH[CH.length-1][1]+2,16,7,'#3A3236');
  g.lineCap='butt';g.lineJoin='miter';});
K.DYN.push(L=>{if(K.missionKind()!=='volcano')return;const d=K.MS.d;if(!d||!inV(1750,-260,2150,-60))return;const T=ST.T;
  HIKERS.forEach((h,i)=>{const x=h[0]-d.run*190,y=h[1]+d.run*10,run=d.run>0.02&&d.run<0.98,hop=run?Math.abs(Math.sin(T*12+i))*3:d.ph==='done'&&d.run<0.05?Math.abs(Math.sin(T*7+i))*7:0;
    L.push({y,f:()=>{const s=1.6;rr(x-3*s,y-5*s-hop,2*s,5*s,1,'#2B2233');rr(x+1*s,y-5*s-hop,2*s,5*s,1,'#2B2233');kid(x,y-3-hop,h[2],SKIN[h[3]],h[4],s);rr(x+3*s,y-14*s-hop,4*s,8*s,2,'#8A5A3B');}});});});
K.TOP.push(()=>{if(K.missionKind()!=='volcano')return;const d=K.MS.d;if(!d)return;const T=ST.T;
  if(d.drops.length&&inV(1700,-900,3300,0)){g.fillStyle='rgba(120,200,255,.9)';for(const w of d.drops){g.beginPath();g.arc(w.x,w.y,3.4,0,TAU);g.fill();}}
  if(d.ph==='plane'||(d.ph==='done'&&d.pass>=0)){const y=planeY(d);if(inV(d.px-110,y-60,d.px+110,y+60))planeDraw(d.px,y,d.pd,T);}
  if(d.ph==='done'){const u=T-d.doneAt,a=Math.min(1,u/2)*Math.min(1,(14-u)/2);
    if(a>0&&inV(1900,-820,2900,-60)){g.save();g.globalAlpha=a*0.6;g.lineWidth=16;['#FF4B4B','#FF9F2E','#FFE14D','#5BD15B','#4FA8FF','#7A5CFF'].forEach((c,i)=>{g.strokeStyle=c;g.beginPath();g.arc(2420,-60,420-i*16,Math.PI*1.06,Math.PI*1.94);g.stroke();});
      g.globalAlpha=a;const sx=2800,sy=-610;g.strokeStyle='#FFD23F';g.lineWidth=6;g.lineCap='round';for(let k=0;k<10;k++){const r=k/10*TAU+T*0.5;g.beginPath();g.moveTo(sx+Math.cos(r)*46,sy+Math.sin(r)*46);g.lineTo(sx+Math.cos(r)*64,sy+Math.sin(r)*64);g.stroke();}
      circ(sx,sy,38,'#FFE14D');circ(sx-12,sy-6,4,'#2B2233');circ(sx+12,sy-6,4,'#2B2233');g.strokeStyle='#2B2233';g.lineWidth=3;g.beginPath();g.arc(sx,sy+4,14,0.3,Math.PI-0.3);g.stroke();g.restore();}}});
});
