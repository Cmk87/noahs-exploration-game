/* =============================================================
   THE JUNGLE (loaded after js/city-valley.js; js/city.js calls
   cityJungle(K) right after cityValley). A strip of dark, dense
   jungle between the forest and Egypt, just below the dino valley:
   an old stepped temple with a golden idol and a rolling stone ball,
   an adventurer with hat and whip, a giant snake on a branch, a
   gorilla, a monkey swinging on vines, a black panther whose eyes
   glow in the bushes, a toucan, a chameleon, a giant stinking
   flower, and a rope bridge over a jungle stream.
============================================================= */
function cityJungle(K){
const {rr,circ,ell,poly,ln,shade,ent,ANIMALS,S,hit,fx,act,later,puff,burst,textP,PARTS,LIGHTS,SND,swp,li,ST,TAP,VIEW,TAU,g}=K;
const ANI=(id,ic,n,l)=>{ANIMALS.push([id,ic,n,l]);ent(id,ic,n,l,{animal:1});};
const L3=a=>a[li()];
const inV=(x0,y0,x1,y1)=>x1>VIEW[0]&&x0<VIEW[2]&&y1>VIEW[1]&&y0<VIEW[3];
const flip=(x,y,f,fn)=>{g.save();g.translate(x,y);g.scale(f,1);fn();g.restore();};
const ease=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
const lerp=(a,b,u)=>a+(b-a)*u;
const JX0=1712,JX1=2775,JY0=590,JY1=766;

/* ---------- words ---------- */
ent('jungle','🌴',['der Dschungel','the jungle','la selva','jungelen'],['Der Dschungel! Hier ist es warm und feucht, und überall raschelt es. Pssst!','The jungle! It is warm and damp here, and something is rustling everywhere. Shh!','¡La selva! Aquí hace calor y humedad, y todo cruje. ¡Chis!','Jungelen! Her er det varmt og fuktig, og det rasler overalt. Hysj!'],{find:1});
ent('temple','🛕',['der alte Tempel','the old temple','el templo antiguo','det gamle tempelet'],['Der alte Tempel! Drinnen liegt ein goldener Schatz... aber Vorsicht vor der Steinkugel!','The old temple! There is golden treasure inside... but watch out for the stone ball!','¡El templo antiguo! Dentro hay un tesoro de oro... ¡pero cuidado con la bola de piedra!','Det gamle tempelet! Inni ligger en gullskatt... men pass deg for steinkula!'],{find:1});
ent('ropebridge','🌉',['die Hängebrücke','the rope bridge','el puente colgante','hengebrua'],['Die Hängebrücke wackelt! Nicht nach unten schauen!','The rope bridge is wobbling! Do not look down!','¡El puente colgante se tambalea! ¡No mires abajo!','Hengebrua gynger! Ikke se ned!'],{find:1});
ent('rafflesia','🌺',['die Riesenblume','the giant flower','la flor gigante','kjempeblomsten'],['Die Riesenblume! Sie ist riesig... und sie stinkt! Puh!','The giant flower! It is huge... and it stinks! Phew!','¡La flor gigante! Es enorme... ¡y apesta! ¡Puaj!','Kjempeblomsten! Den er kjempestor... og den stinker! Æsj!'],{find:1});
ANI('adventurer','🧭',['der Abenteurer','the adventurer','el aventurero','eventyreren'],['Der Abenteurer! Mit Hut und Peitsche sucht er alte Schätze. Knall!','The adventurer! With his hat and whip he looks for old treasure. Crack!','¡El aventurero! Con su sombrero y su látigo busca tesoros antiguos. ¡Chas!','Eventyreren! Med hatt og pisk leter han etter gamle skatter. Smell!']);
ANI('bigsnake','🐍',['die Riesenschlange','the giant snake','la serpiente gigante','kjempeslangen'],['Die Riesenschlange! Sie hängt am Ast und zischt: Sssss!','The giant snake! It hangs from a branch and hisses: Ssssss!','¡La serpiente gigante! Cuelga de una rama y sisea: ¡Sssss!','Kjempeslangen! Den henger i en grein og freser: Sssss!']);
ANI('gorilla','🦍',['der Gorilla','the gorilla','el gorila','gorillaen'],['Der Gorilla! Er trommelt sich auf die Brust. Bumm, bumm, bumm!','The gorilla! It drums on its chest. Boom, boom, boom!','¡El gorila! Se golpea el pecho. ¡Bum, bum, bum!','Gorillaen! Den trommer på brystet. Bom, bom, bom!']);
ANI('monkey','🐒',['der Affe','the monkey','el mono','apen'],['Der Affe! Er schwingt sich von Liane zu Liane. Uh, uh, ah, ah!','The monkey! It swings from vine to vine. Ooh, ooh, ah, ah!','¡El mono! Se balancea de liana en liana. ¡Uh, uh, ah, ah!','Apen! Den svinger seg fra lian til lian. Uh, uh, ah, ah!']);
ANI('panther','🐆',['der schwarze Panther','the black panther','la pantera negra','den svarte panteren'],['Der schwarze Panther! Man sieht nur seine gelben Augen im Gebüsch. Grrr!','The black panther! You can only see its yellow eyes in the bushes. Grrr!','¡La pantera negra! Solo se ven sus ojos amarillos entre los arbustos. ¡Grrr!','Den svarte panteren! Man ser bare de gule øynene i buskene. Grrr!']);
ANI('toucan','🐦',['der Tukan','the toucan','el tucán','tukanen'],['Der Tukan! Er hat einen riesigen bunten Schnabel.','The toucan! It has a huge colourful beak.','¡El tucán! Tiene un pico enorme de colores.','Tukanen! Den har et kjempestort, fargerikt nebb.']);
ANI('chameleon','🦎',['das Chamäleon','the chameleon','el camaleón','kameleonen'],['Das Chamäleon! Es kann seine Farbe wechseln. Schwupp, die Zunge!','The chameleon! It can change its colour. Zap, out comes its tongue!','¡El camaleón! Puede cambiar de color. ¡Zas, saca la lengua!','Kameleonen! Den kan skifte farge. Svupp, der kommer tunga!']);
const SAY={hiss:['Sssss!','Ssssss!','¡Sssss!','Sssss!'],boom:['Bumm, bumm!','Boom, boom!','¡Bum, bum!','Bom, bom!'],ooh:['Uh, uh, ah, ah!','Ooh, ooh, ah, ah!','¡Uh, uh, ah, ah!','Uh, uh, ah, ah!'],
  grr:['Grrr!','Grrr!','¡Grrr!','Grrr!'],krah:['Krah!','Squawk!','¡Cra!','Krah!'],made:['Geschafft!','Made it!','¡Lo logré!','Klarte det!'],crack:['Knall!','Crack!','¡Chas!','Smell!'],
  stink:['Puh, das stinkt!','Phew, that stinks!','¡Puaj, qué peste!','Æsj, det stinker!'],run:['Lauf!','Run!','¡Corre!','Løp!'],splash:['Platsch!','Splash!','¡Chof!','Plask!']};
const TEMPLE_SAY=['Der Abenteurer holt den goldenen Schatz aus dem Tempel... oh nein, die Steinkugel rollt! Lauf!','The adventurer takes the golden treasure from the temple... oh no, the stone ball is rolling! Run!','El aventurero saca el tesoro de oro del templo... ¡oh, no, rueda la bola de piedra! ¡Corre!','Eventyreren henter gullskatten fra tempelet... å nei, steinkula ruller! Løp!'];

/* ---------- sounds ---------- */
const S7={
  hiss:()=>{noise(1.2,0.09);swp(5000,3000,1,'sawtooth',0.012);},
  chest:()=>{for(let i=0;i<6;i++)swp(110,60,0.12,'sine',0.25,i*0.16);},
  monkey:()=>{[0,0.18,0.4,0.62].forEach((t,i)=>swp(i<2?500:700,i<2?650:1100,0.14,'square',0.05,t));},
  growl:()=>{swp(110,70,1.2,'sawtooth',0.1);noise(1,0.06);},
  toucan:()=>{[0,0.25].forEach(t=>swp(900,600,0.18,'square',0.05,t));},
  zap:()=>{swp(300,1600,0.12,'square',0.05);},
  rumble:()=>{noise(2.2,0.2);swp(70,40,2.2,'sawtooth',0.12);},
  whip:()=>{noise(0.06,0.4);swp(3000,600,0.08,'square',0.08);},
  creak:()=>{for(let i=0;i<4;i++)swp(180+i*20,120,0.25,'sawtooth',0.04,i*0.3);},
  buzz:()=>{swp(220,260,1.2,'sawtooth',0.03);},
  drums:()=>{[0,0.3,0.45,0.75,1.05,1.2].forEach((t,i)=>swp(i%3?140:90,60,0.15,'sine',0.18,t));},
  fanfare:()=>{[523,659,784,1047].forEach((f,i)=>beep(f,i*0.12,0.3,'triangle',0.1));}};

/* ---------- ground: dark jungle floor, a muddy path and a stream ---------- */
const STX=2610;   // the stream runs from the dino valley down to the road; the path crosses it on the rope bridge
const GTX=2240;   // the dino park gate (js/city-valley.js) and its trail
const PATCH=[];for(let i=0;i<26;i++)PATCH.push([JX0+20+((i*137)%1020),JY0+14+((i*71)%150),18+(i*13)%30]);
K.GROUND0.push(()=>{if(!inV(JX0,JY0,JX1,JY1))return;const T=ST.T;
  rr(JX0,JY0,JX1-JX0,JY1-JY0,16,'#3D8A43');for(const [x,y,r] of PATCH)ell(x,y,r*1.6,r*0.6,'#357A3B');
  {const gr=g.createLinearGradient(0,JY0-26,0,JY0+18);gr.addColorStop(0,'rgba(61,138,67,0)');gr.addColorStop(1,'#3D8A43');g.fillStyle=gr;g.fillRect(JX0+8,JY0-26,JX1-JX0-16,44);}   // the valley grass fades into the jungle
  // the jeep trail goes on from the dino park gate south through the jungle to the jungle path
  g.save();g.lineCap='round';[[30,'#9A7A4A'],[24,'#B8925A']].forEach(([lw,c])=>{g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(GTX,JY0-10);g.bezierCurveTo(GTX+10,JY0+40,GTX+100,JY0+50,GTX+100,JY0+100);g.quadraticCurveTo(GTX+100,JY0+140,GTX+90,752);g.stroke();});   // round the east side of the temple
  g.fillStyle='rgba(90,60,30,.3)';for(let y=JY0+70;y<748;y+=22){const x=GTX+98-(y-JY0-70)*0.08;g.fillRect(x-8,y,3,9);g.fillRect(x+5,y+8,3,9);}g.restore();
  g.strokeStyle='#8A6A45';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(JX0+30,752);g.quadraticCurveTo(2000,740,2180,754);g.lineTo(2760,754);g.stroke();g.lineCap='butt';
  rr(STX-20,JY0,40,JY1-JY0,8,'#4A9CC0');g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=1.5;
  for(let k=0;k<6;k++){const y=JY0+((T*40+k*30)%(JY1-JY0));g.beginPath();g.moveTo(STX-8,y);g.lineTo(STX-2,y+8);g.stroke();}});

/* ---------- jungle trees, palms, ferns and hanging vines ---------- */
function jtree(x,y,s,c){ell(x+4,y+1,18*s,5*s,'rgba(0,30,0,.25)');rr(x-5*s,y-70*s,10*s,70*s,4,'#6E4A2E');ln('#5A3A22',2,x-3*s,y-50*s,x+2*s,y-30*s);
  circ(x,y-82*s,26*s,c);circ(x-20*s,y-70*s,18*s,shade(c,0.08));circ(x+20*s,y-72*s,18*s,shade(c,-0.06));circ(x+4*s,y-96*s,14*s,shade(c,0.12));}
function jpalm(x,y,s){const sw=Math.sin(ST.T*0.9+x)*0.05;g.strokeStyle='#8A6A3A';g.lineWidth=5*s;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+8*s,y-30*s,x+2*s,y-60*s);g.stroke();
  for(let k=0;k<6;k++){g.save();g.translate(x+2*s,y-60*s);g.rotate(-Math.PI+k/5*Math.PI+sw);ell(16*s,0,18*s,4.5*s,k%2?'#2E8B3E':'#3FA34F');g.restore();}}
function fernJ(x,y,s){for(let k=0;k<5;k++){g.save();g.translate(x,y);g.rotate(-Math.PI*0.85+k/4*Math.PI*0.7);ell(11*s,0,12*s,3*s,k%2?'#2F7F37':'#3E9A45');g.restore();}}
const BACK=[[1760,640,0.85,'#2F7A38'],[2030,630,0.8,'#2E7535'],[2420,636,0.85,'#2F7A38'],[2470,628,0.8,'#2E7535'],[2560,640,0.75,'#327E3A']];
BACK.forEach(([x,y,s,c])=>S(y,[x-40,y-120,x+40,y+4],()=>jtree(x,y,s,c)));
[[1790,700,0.8],[2050,705,0.7],[2460,700,0.75],[2675,705,0.8],[2760,690,0.7]].forEach(([x,y,s])=>S(y,[x-30,y-70,x+30,y+4],()=>jpalm(x,y,s)));
[[1730,760],[1880,740],[2000,762],[2330,762],[2440,735],[2545,760],[2700,742],[2765,760],[1940,700],[2300,690]].forEach(([x,y])=>S(y,[x-16,y-14,x+16,y+2],()=>fernJ(x,y,1)));
/* the canopy along the top edge, with vines hanging down */
const VINES=[[1770,60],[1850,90],[1990,70],[2110,50],[2200,0],[2350,0],[2420,0],[2520,80],[2680,60],[2740,90]];
S(JY0+16,[JX0,JY0-24,JX1,JY0+100],()=>{const T=ST.T;
  for(const [vx,len] of VINES)if(len){g.strokeStyle='#2F6E2A';g.lineWidth=2;g.beginPath();g.moveTo(vx,JY0);g.quadraticCurveTo(vx+Math.sin(T+vx)*6,JY0+len*0.6,vx+Math.sin(T*0.8+vx)*4,JY0+len);g.stroke();
    for(let k=1;k<4;k++)ell(vx+Math.sin(T*0.8+vx)*4*k/4,JY0+len*k/4,3.5,2,'#3E9A45');}
  for(let x=JX0+6;x<JX1;x+=34){if(Math.abs(x-GTX)<56||Math.abs(x+16-GTX)<44)continue;   // an opening for the trail
    const w=Math.sin(x*0.7)*6,edge=Math.abs(x-GTX)<110?0.7:1;circ(x,JY0+4+w*0.3,(22+w)*edge,'#2E7A36');circ(x+16,JY0+10,16*edge,'#3A8E40');}});
/* palms and bushes frame the park gate, so the jungle grows up to it */
[[2132,606,0.75],[2350,608,0.8]].forEach(([x,y,s])=>S(y,[x-30,y-70,x+30,y+4],()=>jpalm(x,y,s)));
[[2160,612,1.3],[2322,614,1.3],[2110,600,1.1],[2378,602,1.1],[2200,628,0.9],[2395,700,0.9]].forEach(([x,y,s])=>S(y,[x-18,y-16,x+18,y+2],()=>{fernJ(x,y,s);}));
[[2098,596],[2392,598]].forEach(([x,y])=>S(y,[x-20,y-24,x+20,y+2],()=>{circ(x-8,y-8,10,'#2E7A36');circ(x+8,y-9,11,'#3A8E40');circ(x,y-16,9,'#45A04B');[[x-6,y-14],[x+7,y-12],[x+1,y-20]].forEach(([fx2,fy])=>circ(fx2,fy,2.2,'#FF7AA8'));}));

/* ---------- the giant stinking flower ---------- */
const RFX=1745,RFY=712;
S(RFY,[RFX-34,RFY-30,RFX+34,RFY+8],()=>{const t=fx('rafflesia'),T=ST.T,x=RFX,y=RFY,puffUp=t<0.4?1+Math.sin(t/0.4*Math.PI)*0.15:1;
  ell(x,y+2,30,8,'rgba(0,30,0,.25)');g.save();g.translate(x,y-8);g.scale(puffUp,puffUp);
  for(let k=0;k<5;k++){const a=k/5*TAU-Math.PI/2;g.save();g.rotate(a);ell(0,-15,12,16,'#C0392B');for(let d=0;d<4;d++)circ((d%2?4:-4),-10-d*4,1.6,'#F2D7C9');g.restore();}
  circ(0,0,10,'#7A1E1A');circ(0,0,6,'#4A1210');g.restore();
  if(t<4){for(let k=0;k<3;k++){const u=((t*0.6+k*0.33)%1),sx=x-10+k*10+Math.sin(T*3+k)*6;g.globalAlpha=1-u;g.strokeStyle='#8BC34A';g.lineWidth=2.4;g.beginPath();g.moveTo(sx,y-20-u*40);g.quadraticCurveTo(sx+6,y-30-u*40,sx,y-40-u*40);g.stroke();g.globalAlpha=1;}
    for(let k=0;k<3;k++){const a=T*6+k*2.1;circ(x+Math.cos(a)*24,y-30+Math.sin(a*1.3)*10,1.6,'#2B2233');}}
  hit('rafflesia',x-30,y-30,x+30,y+6,{small:1});});

/* ---------- the giant snake on a branch of the big tree ---------- */
const SNX=1840,SNY=760;
S(SNY,[SNX-60,SNY-170,SNX+90,SNY+6],()=>{const T=ST.T,t=fx('bigsnake'),x=SNX,y=SNY;
  jtree(x,y,1.25,'#2F8A3A');
  ln('#6E4A2E',8,x+2,y-70,x+78,y-84);ln('#6E4A2E',4,x+60,y-80,x+76,y-96);   // the branch
  // coils around the branch
  for(let k=0;k<4;k++){const cx=x+22+k*13;ell(cx,y-79-k*1.1,7,9,k%2?'#C9A23A':'#DDB848');circ(cx-2,y-83-k*1.1,2,'#7A5A22');}
  // the hanging part and the head: it drops lower and hisses when tapped
  const drop=t<3?Math.sin(Math.min(1,t/0.5)*Math.PI/2)*(t>2.4?(3-t)/0.6:1):0,sway=Math.sin(T*1.4)*8*(1-drop),hx=x+70+sway,hy=y-70+drop*46+Math.sin(T*2)*2;
  g.strokeStyle='#DDB848';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(x+66,y-80);g.quadraticCurveTo(x+76+sway*0.5,y-66,hx,hy);g.stroke();
  g.strokeStyle='#7A5A22';g.lineWidth=3;g.setLineDash([3,6]);g.stroke();g.setLineDash([]);g.lineCap='butt';
  ell(hx,hy+4,7,6,'#DDB848');circ(hx-3,hy+3,1.6,'#FFE14D');circ(hx+3,hy+3,1.6,'#FFE14D');circ(hx-3,hy+3,0.7,'#111');circ(hx+3,hy+3,0.7,'#111');
  if((T%2.2)<0.4||drop>0.2){ln('#D9302A',1.2,hx,hy+9,hx,hy+16);ln('#D9302A',1,hx,hy+16,hx-2,hy+19);ln('#D9302A',1,hx,hy+16,hx+2,hy+19);}
  hit('bigsnake',x+14,y-96,hx+12,Math.max(hy+20,y-60),{small:1});});

/* ---------- the gorilla: sits and chews, stands up and drums on its chest ---------- */
const GOX=1965,GOY=756;
S(GOY,[GOX-36,GOY-70,GOX+36,GOY+4],()=>{const T=ST.T,t=fx('gorilla'),x=GOX,y=GOY,up=t<3.2?Math.min(1,t/0.4)*(t>2.8?(3.2-t)/0.4:1):0,c='#3A3A42',cl='#5A5A66',face='#7A6A72';
  ell(x,y+1,26,6,'rgba(0,30,0,.25)');const by=y-18-up*12;
  rr(x-16,y-14,12,14,5,c);rr(x+4,y-14,12,14,5,c);
  ell(x,by,22,20,c);ell(x,by+4,13,12,cl);
  const beat=up>0.5?Math.abs(Math.sin(t*14)):0;
  [[-1],[1]].forEach(([sd])=>{const ax=x+sd*20,ay=by-8;if(up>0.5){ln(c,9,ax,ay,x+sd*8,by+2-beat*4);circ(x+sd*7,by+2-beat*4,6,c);}else{ln(c,9,ax,ay,ax+sd*4,y-4);circ(ax+sd*4,y-4,6,c);}});
  circ(x,by-24,13,c);ell(x,by-21,9,8,face);circ(x-4,by-26,1.8,'#111');circ(x+4,by-26,1.8,'#111');ell(x,by-18,4,2,'#3A2A30');rr(x-11,by-36,22,6,3,c);
  if(up<0.3){const ch=Math.sin(T*6)*1;ell(x+8,by+6+ch,5,3,'#F2C24A');}
  hit('gorilla',x-30,by-38,x+30,y,{small:1});});

/* ---------- the old temple, its golden idol, the stone ball and the adventurer ---------- */
const TPX=2180,TPY=760,TPW=230;
function hatMan(x,y,f,s,pose,T,idol){s=s||1;flip(x,y,f,()=>{const run=pose==='run',st=run?Math.sin(T*16)*5:0;
  rr(-4*s+st*0.4,-12*s,3.6*s,12*s,1,'#6E5A3A');rr(0.6*s-st*0.4,-12*s,3.6*s,12*s,1,'#6E5A3A');rr(-5*s+st*0.4,-2*s,5*s,2.6*s,1,'#3A2A20');rr(0.6*s-st*0.4,-2*s,5*s,2.6*s,1,'#3A2A20');
  rr(-6*s,-25*s,12*s,14*s,3*s,'#E8D9B0');rr(-6.5*s,-25*s,4*s,14*s,2*s,'#7A4E2E');rr(2.5*s,-25*s,4*s,14*s,2*s,'#7A4E2E');
  circ(0,-30*s,5*s,'#E8B98E');circ(2*s,-30.5*s,0.8*s,'#2B2233');ln('#5A3A22',1*s,-2*s,-27*s,3*s,-27*s);
  ell(0,-34*s,9*s,2.4*s,'#7A5232');g.fillStyle='#7A5232';g.beginPath();g.arc(0,-34*s,5.6*s,Math.PI,TAU);g.fill();rr(-5.6*s,-35.4*s,11.2*s,1.6*s,0,'#3A2A20');
  if(pose==='whip'){ln('#E8B98E',2*s,4*s,-22*s,10*s,-30*s);g.strokeStyle='#5A3A22';g.lineWidth=1.4*s;g.beginPath();g.moveTo(10*s,-30*s);g.quadraticCurveTo(26*s,-44*s,40*s,-20*s+Math.sin(T*30)*4);g.stroke();}
  else if(idol){ln('#E8B98E',2*s,4*s,-22*s,6*s,-38*s);circ(6*s,-42*s,4*s,'#FFD23F');rr(3*s,-40*s,6*s,7*s,2*s,'#E8B820');LIGHTS.push(x+6*s*f,y-42*s,30,'#FFE14D');}
  else{ln('#E8B98E',2*s,4*s,-22*s,8*s,-13*s+st*0.3);ln('#E8B98E',2*s,-4*s,-22*s,-8*s,-13*s-st*0.3);g.strokeStyle='#5A3A22';g.lineWidth=1.6*s;g.beginPath();g.arc(-8*s,-12*s,3*s,0,TAU);g.stroke();}});}
/* the adventurer's run: into the temple, out with the idol, the stone ball behind him, over the bridge */
function advState(){const u=fx('temple'),T=ST.T,home=2318;
  if(u>13)return {x:home,f:-1,pose:fx('adventurer')<1.2?'whip':'stand',vis:1,idol:0};
  if(u<1.4)return {x:lerp(home,TPX,ease(u/1.4)),f:-1,pose:'run',vis:1,idol:0};
  if(u<2.6)return {vis:0};
  if(u<5.6)return {x:lerp(TPX,2712,(u-2.6)/3),f:1,pose:'run',vis:1,idol:1};
  if(u<7.4)return {x:2712,f:-1,pose:'stand',vis:1,idol:1,cheer:1};
  return {x:lerp(2712,home,ease((u-7.4)/5.6)),f:-1,pose:'run',vis:1,idol:1};}
const ballX=()=>{const u=fx('temple');return u<3||u>6.6?null:{x:u<5.4?lerp(TPX,STX,(u-3)/2.4):STX,sink:u<5.4?0:Math.min(1,(u-5.4)/0.8)};};
S(TPY,[TPX-TPW/2-10,TPY-150,TPX+TPW/2+10,TPY+6],()=>{const T=ST.T,u=fx('temple'),x=TPX,y=TPY,open=u<1?ease(u):u<10?1:u<11?1-ease(u-10):0;
  // four mossy steps
  for(let k=0;k<4;k++){const w=TPW-k*46,h=26,yy=y-k*h;rr(x-w/2,yy-h,w,h,2,k%2?'#9A9480':'#A8A28C');g.fillStyle='rgba(0,0,0,.08)';for(let b=0;b<w;b+=18)g.fillRect(x-w/2+b,yy-h,1.5,h);
    for(let m=0;m<4;m++)ell(x-w/2+10+m*(w-20)/3,yy-h+2,10,4,'#5E8F3E');}
  // the shrine on top with a stone face
  rr(x-26,y-136,52,32,3,'#8E8874');poly('#7A7462',x-32,y-136,x,y-152,x+32,y-136);circ(x-8,y-122,3,'#3A352C');circ(x+8,y-122,3,'#3A352C');rr(x-8,y-114,16,3,1,'#3A352C');
  // the door: dark inside, a golden idol on a stone, the door slides up when tapped
  rr(x-20,y-48,40,48,[20,20,0,0],'#1E1812');if(open>0){circ(x,y-20,6,'#FFD23F');rr(x-4,y-16,8,10,2,'#E8B820');rr(x-8,y-6,16,6,1,'#6E6858');
    if(u<2.6||u>13)LIGHTS.push(x,y-20,50*open,'#FFE14D');}
  rr(x-20,y-48-open*44,40,48*(1-open)+0.01,[20,20,0,0],'#7E7866');if(open<0.6){circ(x,y-30-open*44,5,'#6E6858');}
  // torches either side of the door
  [x-34,x+34].forEach(tx=>{rr(tx-2,y-40,4,16,1,'#5A3A22');const fl=Math.sin(T*14+tx)*2;poly('#FF7A2A',tx-4,y-40,tx+fl,y-54,tx+4,y-40);poly('#FFD05A',tx-2,y-40,tx+fl,y-48,tx+2,y-40);LIGHTS.push(tx,y-46,ST.NIGHT>0.3?60:20,'#FF9A3A');});
  // vines over the stones
  [[x-90,y-26,24],[x+70,y-52,30],[x-40,y-78,22]].forEach(([vx,vy,l])=>{ln('#2F7F37',2,vx,vy,vx+3,vy+l);ell(vx+2,vy+l*0.5,3,2,'#3E9A45');});
  if(u>1.4&&u<2.6){if(Math.random()<0.3)puff(x+rnd(-20,20),y-10,{c:'#9A9480',r:6,max:1});}
  hit('temple',x-TPW/2,y-150,x+TPW/2,y);});
/* the adventurer and the rolling stone ball move along the path */
K.DYN.push(L=>{if(!inV(2100,640,2780,770))return;const a=advState(),T=ST.T,b=ballX(),u=fx('temple');
  if(a.vis)L.push({y:TPY+2,f:()=>{hatMan(a.x,TPY+(a.x>STX-25&&a.x<STX+25?-6:0),a.f,1.25,a.pose,T,a.idol);if(a.cheer&&Math.random()<0.1)textP(a.x,TPY-70,'⭐','#FFD23F',14);
    hit('adventurer',a.x-12,TPY-48,a.x+12,TPY,{small:1,moving:u<13?1:0});}});
  if(b)L.push({y:TPY+3,f:()=>{const r=22,bx=b.x,by=TPY-r+b.sink*26;g.save();g.beginPath();g.rect(bx-40,TPY-80,80,80);if(b.sink>0){g.rect(bx-40,TPY-80,80,80-b.sink*2);}g.clip();
    circ(bx,by,r,'#8E8874');circ(bx-6,by-6,r*0.5,'#A8A28C');const rot=(bx-TPX)/r;ln('#6E6858',2,bx+Math.cos(rot)*r*0.8,by+Math.sin(rot)*r*0.8,bx-Math.cos(rot)*r*0.8,by-Math.sin(rot)*r*0.8);g.restore();
    if(b.sink===0&&Math.random()<0.4)puff(bx-r,TPY-4,{c:'#B89A6A',r:6,max:0.8,vy:-6});}});});
K.UPDATE.push(()=>{const u=fx('temple');
  if(u>1.4&&u<1.5&&!K._t1){K._t1=1;S7.rumble();K.shake=Math.max(K.shake||0,4);}
  if(u>3&&u<3.1&&!K._t2){K._t2=1;textP(TPX+60,TPY-80,L3(SAY.run),'#FFD23F',18);}
  if(u>5.45&&u<5.55&&!K._t3){K._t3=1;SND.splash();burst(STX,TPY-10,'drop',22,'#FFFFFF',1);textP(STX,TPY-60,L3(SAY.splash),'#FFFFFF',16);}
  if(u>5.7&&u<5.8&&!K._t4){K._t4=1;S7.fanfare();textP(2712,TPY-80,L3(SAY.made),'#FFD23F',18);}
  if(u>13)K._t1=K._t2=K._t3=K._t4=0;});

/* ---------- monkey swinging on the vines ---------- */
const MKP=[2385,JY0+4],MKL=96;
K.DYN.push(L=>{if(!inV(2280,JY0,2500,JY0+140))return;const T=ST.T,t=fx('monkey'),big=t<3?Math.sin(t/3*Math.PI):0,a=Math.sin(T*1.6)*(0.35+big*0.55),hx=MKP[0]+Math.sin(a)*MKL,hy=MKP[1]+Math.cos(a)*MKL;
  L.push({y:hy+20,f:()=>{g.strokeStyle='#2F6E2A';g.lineWidth=2.4;g.beginPath();g.moveTo(MKP[0],MKP[1]);g.lineTo(hx,hy);g.stroke();
    const c='#8A5A30',f=Math.cos(T*1.6)>0?1:-1;
    flip(hx,hy,f,()=>{ln(c,3,0,0,2,10);ell(4,16,8,9,c);ell(5,18,5,6,'#D9A97A');circ(9,6,6,c);ell(11,7,4,4,'#D9A97A');circ(10,5,1,'#111');circ(12.5,5,1,'#111');ln('#5A3A22',0.8,10,9,13,9);
      circ(3,4,2.4,'#D9A97A');g.strokeStyle=c;g.lineWidth=2.4;g.beginPath();g.moveTo(-2,20);g.quadraticCurveTo(-14,24,-10,10);g.stroke();ln(c,3,2,24,0,30);ln(c,3,7,24,9,30);});
    if(t<3&&t>0.6&&t<0.7)textP(hx,hy-14,L3(SAY.ooh),'#FFFFFF',14);
    if(t<2.2&&t>0.9){const u=(t-0.9)/1.3,bx=hx+u*60,by=hy+10+u*u*120-u*30;if(by<JY1){g.save();g.translate(bx,by);g.rotate(u*8);ell(0,0,7,2.6,'#FFE14D');g.restore();}}
    hit('monkey',hx-14,hy-10,hx+16,hy+32,{small:1,moving:1});}});});

/* ---------- the black panther: only its eyes glow in the bush, until it steps out ---------- */
const PNX=2490,PNY=742;
S(PNY,[PNX-50,PNY-50,PNX+80,PNY+20],()=>{const T=ST.T,t=fx('panther'),out=t<3.4?Math.min(1,t/0.5)*(t>2.8?(3.4-t)/0.6:1):0,x=PNX,y=PNY;
  if(out>0){const px=x+out*36,py=y+12;g.save();g.translate(px,py);
    ell(0,1,26,5,'rgba(0,0,0,.3)');rr(-20,-12,7,12,3,'#1A1A22');rr(12,-12,7,12,3,'#1A1A22');ell(0,-16,24,9,'#1E1E28');
    g.strokeStyle='#1E1E28';g.lineWidth=4;g.beginPath();g.moveTo(-22,-18);g.quadraticCurveTo(-40,-30,-34,-8+Math.sin(T*4)*3);g.stroke();
    circ(24,-22,10,'#1E1E28');poly('#1E1E28',18,-30,20,-38,24,-30);poly('#1E1E28',26,-30,30,-38,32,-28);ell(30,-19,5,4,'#2A2A36');
    circ(21,-24,2.2,'#FFE14D');circ(28,-24,2.2,'#FFE14D');circ(21,-24,0.8,'#111');circ(28,-24,0.8,'#111');if(t>0.5&&t<2.6){poly('#FFFFFF',28,-16,30,-12,32,-16);ell(31,-15,4,2,'#8A2A2A');}
    g.restore();}
  // the dark bush in front
  circ(x,y-14,20,'#1F5A28');circ(x-18,y-6,15,'#245F2C');circ(x+17,y-7,15,'#225C2A');circ(x+2,y-28,12,'#2A6A30');
  if(out<0.2){const bl=(T%5)<0.18;if(!bl){circ(x-5,y-14,2.6,'#FFE14D');circ(x+6,y-14,2.6,'#FFE14D');circ(x-5,y-14,1,'#111');circ(x+6,y-14,1,'#111');LIGHTS.push(x,y-14,26,'#FFE14D');}}
  hit('panther',x-24,y-40,x+24+out*50,y+10,{small:1});});

/* ---------- the rope bridge over the stream ---------- */
let plankFall=null;
S(TPY-1,[STX-40,TPY-40,STX+40,TPY+10],()=>{const T=ST.T,t=fx('ropebridge'),wob=t<3?Math.sin(t*12)*(3-t)*1.2:0,y=TPY-6,x0=STX-30,x1=STX+30;
  [[x0,0],[x1,0]].forEach(([px])=>{rr(px-2,y-24,4,26,1,'#6E4A2E');});
  g.strokeStyle='#C9A56A';g.lineWidth=1.6;g.beginPath();g.moveTo(x0,y-22);g.quadraticCurveTo(STX,y-14+wob,x1,y-22);g.stroke();
  for(let k=0;k<7;k++){if(plankFall&&plankFall.k===k&&t<4)continue;const px=x0+4+k*8.6,py=y+Math.sin(k/6*Math.PI)*4+wob*Math.sin(k/6*Math.PI);rr(px-3,py-2,7,4,1,'#9A6E44');}
  if(plankFall&&t<1.2){const u=t/1.2;rr(x0+4+plankFall.k*8.6-3,y+u*u*24,7,4,1,'#9A6E44');}
  hit('ropebridge',x0-6,y-26,x1+6,y+8,{small:1});});

/* ---------- the toucan on a branch; it flies a loop over the jungle ---------- */
const TCX=2705,TCY=668;
S(760,[2680,620,2760,762],()=>{jtree(2722,760,0.95,'#2F8A3A');ln('#6E4A2E',5,2720,690,TCX-14,TCY+4);});
function toucanFig(x,y,f,flap){flip(x,y,f,()=>{ell(0,0,8,10,'#1E1E28');ell(2,3,5,6,'#FFF3D6');circ(2,-9,5,'#1E1E28');ell(2,-6,3.2,2.6,'#FFF3D6');circ(3.5,-10,1.2,'#5AB0E0');circ(3.6,-10,0.6,'#111');
  poly('#F2A33A',6,-12,22,-8,6,-5);poly('#E8443A',18,-9,22,-8,18,-6);ln('#1E1E28',0.8,7,-8.6,20,-8);
  g.save();g.translate(-2,-2);g.rotate(-0.4-flap*0.8);ell(-6,0,9,4,'#2B2B36');g.restore();poly('#1E1E28',-4,8,-8,18,0,10);});}
K.DYN.push(L=>{const t=fx('toucan'),T=ST.T;let x=TCX,y=TCY,f=-1,flap=0;
  if(t<5){const a=t/5*TAU;x=2440+Math.cos(a)*265;y=TCY-30-Math.sin(a)*40;f=-Math.sin(a)>0?1:-1;flap=Math.sin(T*18);}
  if(!inV(x-30,y-30,x+30,y+30))return;
  L.push({y:JY1+1,f:()=>{toucanFig(x,y,f,flap);hit('toucan',x-12,y-18,x+20,y+16,{small:1,moving:t<5?1:0});}});});

/* ---------- the chameleon on a big leaf: it changes colour and catches a fly ---------- */
const CMX=2752,CMY=728;
S(CMY,[CMX-30,CMY-30,CMX+30,CMY+8],()=>{const T=ST.T,t=fx('chameleon'),x=CMX,y=CMY;
  ell(x,y-2,26,8,'#3E9A45');ln('#2F7F37',1.4,x-24,y-2,x+24,y-2);ell(x+4,y-6,18,4,'#4CAF50');
  const cols=['#5DAE5A','#F2A33A','#E8443A','#B78CFF','#3CC8F5','#FFD23F'],c=t<3?cols[(Math.floor(t*4)%cols.length)]:'#54A84C',cd=shade(c,-0.2);
  g.strokeStyle=c;g.lineWidth=3;g.beginPath();g.arc(x-14,y-10,4,0,Math.PI*1.6);g.stroke();
  ell(x-2,y-10,11,6,c);for(let k=0;k<4;k++)circ(x-8+k*4,y-15,1.4,cd);ln(cd,2,x-6,y-6,x-8,y-2);ln(cd,2,x+3,y-6,x+5,y-2);
  ell(x+11,y-11,6,5,c);circ(x+12,y-12,2.4,cd);circ(x+12.5,y-12.2,1,'#111');
  if(t>0.8&&t<1.6){const u=t<1.2?(t-0.8)/0.4:(1.6-t)/0.4;ln('#E86A8A',1.6,x+16,y-10,x+16+u*30,y-18-u*6);circ(x+16+u*30,y-18-u*6,2.2,'#E86A8A');}
  else if(t>1.6){}else{const a=T*5;circ(x+34+Math.cos(a)*6,y-26+Math.sin(a*1.4)*4,1.4,'#2B2233');}
  hit('chameleon',x-20,y-20,x+20,y+2,{small:1});});

/* ---------- mist, fireflies at night, and the jungle's own drums now and then ---------- */
K.UPDATE.push(dt=>{if(!inV(JX0,JY0,JX1,JY1))return;
  if(Math.random()<dt*0.5)puff(JX0+Math.random()*(JX1-JX0),JY1-6,{c:'rgba(230,255,240,.35)',r:6,vy:-3,vx:rnd(2,6),max:3});
  if(ST.NIGHT>0.3&&Math.random()<dt*2)PARTS.push({x:JX0+Math.random()*(JX1-JX0),y:JY0+30+Math.random()*120,vx:rnd(-8,8),vy:rnd(-6,6),life:0,max:4,k:'firefly',r:2,c:'#FFF27A',gr:0});
  if(K._jdrum===undefined)K._jdrum=ST.T+20;if(ST.T>K._jdrum){K._jdrum=ST.T+35+Math.random()*30;S7.drums();}});

/* ---------- taps, zone ---------- */
Object.assign(TAP,{
  jungle:(r,x,y)=>{S7.drums();burst(x,y,'leaf',6,'#3E9A45',0.6);},
  temple:()=>{if(fx('temple')<13)return true;act('temple');return TEMPLE_SAY[li()];},
  adventurer:()=>{act('adventurer');S7.whip();textP(advState().x+30,TPY-70,L3(SAY.crack),'#FFFFFF',15);},
  bigsnake:()=>{act('bigsnake');S7.hiss();textP(SNX+80,SNY-60,L3(SAY.hiss),'#C6F07A',16);},
  gorilla:()=>{act('gorilla');S7.chest();later(0.3,()=>textP(GOX,GOY-80,L3(SAY.boom),'#FFFFFF',16));},
  monkey:()=>{act('monkey');S7.monkey();},
  panther:()=>{act('panther');S7.growl();later(0.5,()=>textP(PNX+40,PNY-50,L3(SAY.grr),'#FFE14D',16));},
  toucan:()=>{if(fx('toucan')>5)act('toucan');S7.toucan();textP(TCX,TCY-30,L3(SAY.krah),'#FFFFFF',14);},
  chameleon:()=>{act('chameleon');later(0.8,S7.zap);},
  ropebridge:()=>{act('ropebridge');S7.creak();plankFall={k:Math.floor(Math.random()*7)};later(0.9,()=>{SND.splash();burst(STX,TPY,'drop',8,'#FFFFFF',0.5);});},
  rafflesia:()=>{act('rafflesia');S7.buzz();textP(RFX,RFY-50,L3(SAY.stink),'#C6F07A',15);}});
K.ZONES.unshift((x,y)=>x>JX0&&x<JX1&&y>JY0&&y<JY1?'jungle':null);
ent('jungle','🌴',K.ENT.jungle.n,K.ENT.jungle.l,{find:1,at:[JX0,JY0,JX1,JY1]});
}
