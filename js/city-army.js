/* =============================================================
   ARMY BASE AND AIRCRAFT CARRIER (loaded before js/city.js, which
   calls cityArmy(K)). East of the jail: a military base behind a fence
   with barracks, a flag that is raised, a marching squad, a tank that
   fires at a target, a shooting range, a jeep and an army helicopter.
   Down in the sea below it: an aircraft carrier whose fighter jets are
   launched off the deck and come back to land. Further west a pirate
   ship sails up and down; tap it and a giant octopus pulls it under
   the water (a new one sails in a little later).
============================================================= */
function cityArmy(K){
const {rr,circ,ell,poly,ln,star,shade,sign,win,flatB,kid,SKIN,HAIR,ent,ANIMALS,S,hit,fx,act,later,puff,textP,
  PARTS,LIGHTS,SND,swp,sm,li,ST,TAP,VIEW,TAU,g,wheel}=K;
const at=(id,b)=>{K.ENT[id].at=b;};
const inV=(x0,y0,x1,y1)=>x1>VIEW[0]&&x0<VIEW[2]&&y1>VIEW[1]&&y0<VIEW[3];
const flip=(x,y,f,fn)=>{g.save();g.translate(x,y);g.scale(f,1);fn();g.restore();};
const TT=()=>ST.T,L3=a=>a[li()];
const AX0=4750,AX1=5345,AY0=890,AY1=1660,GA0=5040,GA1=5110;   // the base fence and its gate
const OLIVE='#5B6B3A',OLIVE2='#6F8048',KHAKI='#C9BF93';

/* ---------- words ---------- */
ent('armybase','🪖',['der Militärstützpunkt','the military base','la base militar','militærbasen'],['Der Militärstützpunkt! Hier üben die Soldaten.','The military base! Soldiers train here.','¡La base militar! Aquí entrenan los soldados.','Militærbasen! Her trener soldatene.'],{find:1});
ent('barracks','🏠',['die Kaserne','the barracks','el cuartel','brakka'],['Die Kaserne! Hier schlafen die Soldaten. Aufstehen!','The barracks! The soldiers sleep here. Wake up!','¡El cuartel! Aquí duermen los soldados. ¡Arriba!','Brakka! Her sover soldatene. Opp og hopp!'],{find:1});
ent('soldier','🪖',['der Soldat','the soldier','el soldado','soldaten'],['Die Soldaten marschieren! Links, zwei, drei, vier!','The soldiers are marching! Left, right, left, right!','¡Los soldados desfilan! ¡Un, dos, un, dos!','Soldatene marsjerer! Venstre, høyre, venstre, høyre!'],{find:1});
ent('tank','💥',['der Panzer','the tank','el tanque','stridsvognen'],['Der Panzer! Er schießt: BUMM!','The tank! It fires: BOOM!','¡El tanque! Dispara: ¡BUM!','Stridsvognen! Den skyter: BOM!'],{find:1});
ent('shootingrange','🎯',['der Schießstand','the shooting range','el campo de tiro','skytebanen'],['Der Schießstand! Die Soldaten zielen auf die Zielscheiben. Peng, peng!','The shooting range! The soldiers aim at the targets. Bang, bang!','¡El campo de tiro! Los soldados apuntan a las dianas. ¡Pum, pum!','Skytebanen! Soldatene sikter på skyteskivene. Pang, pang!'],{find:1});
ent('target','🎯',['die Zielscheibe','the target','la diana','skyteskiva'],['Die Zielscheibe! Treffer in die Mitte!','The target! Right in the middle!','¡La diana! ¡Justo en el centro!','Skyteskiva! Midt i blinken!'],{find:1});
ent('armyheli','🚁',['der Militärhubschrauber','the army helicopter','el helicóptero militar','militærhelikopteret'],['Der Militärhubschrauber! Er hebt ab. Wapp, wapp, wapp!','The army helicopter! It is taking off. Chop, chop, chop!','¡El helicóptero militar! Despega. ¡Tac, tac, tac!','Militærhelikopteret! Det letter. Dunk, dunk, dunk!'],{find:1});
ent('armytent','⛺',['das Zelt','the tent','la tienda de campaña','teltet'],['Das Zelt! Hier hat ein Soldat geschlafen. Guten Morgen!','The tent! A soldier was sleeping in here. Good morning!','¡La tienda de campaña! Aquí dormía un soldado. ¡Buenos días!','Teltet! Her har en soldat sovet. God morgen!'],{find:1});
ent('jeep','🚙',['der Jeep','the jeep','el jeep','jeepen'],['Der Jeep! Er fährt über Stock und Stein.','The jeep! It drives over rocks and bumps.','¡El jeep! Va por cualquier camino.','Jeepen! Den kjører over stokk og stein.'],{find:1});
ent('armyflag','🚩',['die Fahne','the flag','la bandera','flagget'],['Die Fahne geht hoch! Alle Soldaten grüßen.','The flag goes up! All the soldiers salute.','¡Se iza la bandera! Todos los soldados saludan.','Flagget heises! Alle soldatene hilser.'],{find:1});
ent('general','🎖️',['der General','the general','el general','generalen'],['Der General! Er ist der Chef von allen Soldaten. Achtung, stillgestanden!','The general! He is the boss of all the soldiers. Attention!','¡El general! Es el jefe de todos los soldados. ¡Firmes!','Generalen! Han er sjefen for alle soldatene. Givakt!']);
ent('pilot','👩‍✈️',['die Pilotin','the pilot','la piloto','piloten'],['Die Pilotin! Sie fliegt den Kampfjet. Daumen hoch!','The pilot! She flies the fighter jet. Thumbs up!','¡La piloto! Ella pilota el avión de combate. ¡Pulgar arriba!','Piloten! Hun flyr jagerflyet. Tommel opp!']);
ent('carrier','🚢',['der Flugzeugträger','the aircraft carrier','el portaaviones','hangarskipet'],['Der Flugzeugträger! Er ist so groß, dass Kampfjets darauf starten und landen.','The aircraft carrier! It is so big that fighter jets take off and land on it.','¡El portaaviones! Es tan grande que los aviones de combate despegan y aterrizan en él.','Hangarskipet! Det er så stort at jagerfly tar av og lander på det.'],{find:1});
ent('jet','✈️',['der Kampfjet','the fighter jet','el avión de combate','jagerflyet'],['Der Kampfjet! Er ist superschnell. Wuuusch!','The fighter jet! It is super fast. Whoosh!','¡El avión de combate! Es superrápido. ¡Fiuuu!','Jagerflyet! Det er superraskt. Sjuuuu!'],{find:1});

/* ---------- sounds ---------- */
const S6={
  boom:()=>{noise(1.1,0.45);swp(140,30,0.9,'sawtooth',0.16);swp(90,25,1.2,'sine',0.25);},
  shot:()=>{noise(0.07,0.3);swp(900,120,0.12,'square',0.05);},
  bugle:()=>{[[392,0,0.2],[523,0.22,0.2],[659,0.44,0.2],[784,0.66,0.5],[659,1.2,0.2],[784,1.42,0.7]].forEach(([f,t,d])=>{beep(f,t,d,'sawtooth',0.05);beep(f*2,t,d,'triangle',0.03);});},
  drum:()=>{for(let i=0;i<8;i++){setTimeout(()=>noise(0.06,0.22),i*250);beep(110,i*0.25,0.08,'sine',0.15);}},
  jet:()=>{swp(220,1400,1.6,'sawtooth',0.05);noise(2.2,0.12);},
  land:()=>{swp(900,200,1.2,'sawtooth',0.05);noise(0.8,0.1);beep(300,1,0.3,'square',0.05);},
  heli:()=>SND.chop(),
  honk:()=>{beep(330,0,0.18,'square',0.07);beep(330,0.25,0.18,'square',0.07);},
  engine:()=>{for(let i=0;i<12;i++)beep(55+(i%2)*6,i*0.08,0.08,'sawtooth',0.07);}};

/* ---------- people and machines ---------- */
function helmet(x,y,s){g.fillStyle=OLIVE;g.beginPath();g.arc(x,y,5.6*s,Math.PI,TAU);g.fill();rr(x-6.4*s,y-0.6*s,12.8*s,1.8*s,1,shade(OLIVE,-0.2));}
/* a soldier: pose 'stand', 'march', 'salute', 'prone' (lying down, aiming to the right) */
function soldier(x,y,s,pose,T,i){s=s||1;const sk=SKIN[i%4];
  if(pose==='prone'){g.save();g.translate(x,y);ell(-4*s,-3*s,14*s,4*s,OLIVE);ell(-18*s,-2.5*s,5*s,3*s,shade(OLIVE,-0.2));circ(10*s,-6*s,4.4*s,sk);helmet(10*s,-7*s,0.85*s);
    ln('#2B2D3A',2.2*s,8*s,-3*s,30*s,-4*s);rr(2*s,-4*s,10*s,3*s,1,'#5A3A2A');g.restore();return;}
  const b=pose==='march'?Math.abs(Math.sin(T*6+i))*2*s:0;g.save();g.translate(x,y-b);
  const k=pose==='march'?Math.sin(T*6+i)*2*s:0;rr(-3.6*s+k,-2*s,3*s,3*s,1,'#2B2D3A');rr(0.6*s-k,-2*s,3*s,3*s,1,'#2B2D3A');
  rr(-4*s,-11*s,8*s,10*s,3*s,OLIVE);rr(-4*s,-5*s,8*s,1.6*s,0,'#3A2A20');circ(0,-15*s,4.6*s,sk);helmet(0,-16*s,0.9*s);
  circ(-1.6*s,-14.6*s,0.8*s,'#2B2233');circ(1.6*s,-14.6*s,0.8*s,'#2B2233');
  if(pose==='salute'){ln(sk,1.8*s,3.5*s,-9*s,5*s,-14*s);ln(sk,1.8*s,5*s,-14*s,2*s,-17*s);}
  else ln('#2B2D3A',1.8*s,-3*s,-4*s,-7*s,-19*s);          // rifle on the shoulder
  g.restore();}
/* the tank, side view, facing right; rec = barrel recoil 0..1 */
function tankFig(x,y,rec,T,moving){g.save();g.translate(x,y);ell(0,1,46,5,'rgba(0,0,0,.2)');
  rr(-44,-14,88,14,7,'#3A3F2E');for(let k=0;k<6;k++){const wx=-36+k*14.4;circ(wx,-7,5,'#5A5F4A');circ(wx,-7,2,'#2B2D3A');}
  g.fillStyle='#2B2D3A';const off=moving?(T*30)%8:0;for(let k=-44;k<44;k+=8)g.fillRect(k+off,-14.5,3,2);
  poly(OLIVE,-42,-14,42,-14,48,-24,-38,-26);ell(-16,-20,8,3,'#4A5A30');ell(18,-19,6,2.4,'#7A8A52');
  rr(-20,-38,36,14,[8,8,2,2],OLIVE2);ell(-8,-33,6,2.6,'#4A5A30');ell(8,-30,4,2,'#3E4A28');
  const bx=16-rec*8;rr(bx,-34,48,5,2,'#4A5A30');rr(bx+42,-36,9,9,2,'#3E4A28');
  star(-2,-31,4,'#FFD23F');
  rr(-14,-44,12,6,3,'#4A5A30');circ(-8,-48,4,SKIN[1]);helmet(-8,-49,0.8);   // the commander looks out of the hatch
  g.restore();}
function jeepFig(x,y,f,T){flip(x,y,f,()=>{ell(0,1,24,4,'rgba(0,0,0,.2)');rr(-24,-16,48,12,4,OLIVE2);rr(-6,-26,4,12,1,'#3A3F2E');rr(-6,-27,26,3,1,'#3A3F2E');
  rr(10,-22,3,8,1,'#8ED2F4');rr(-28,-16,6,8,2,'#3A3F2E');kid(4,-12,OLIVE,SKIN[3],HAIR[1],0.9);helmet(4,-13.5,0.8);
  wheel(-14,-4,6,x/6);wheel(14,-4,6,x/6);star(-12,-10,3,'#FFD23F');});}
/* a fighter jet seen from above, nose to the right; s = size, burn = afterburner */
function jetFig(x,y,s,burn,T,a){g.save();g.translate(x,y);g.rotate(a||0);g.scale(s,s);
  if(burn){const fl=8+Math.random()*6;poly('#FF9A2A',-26,-3,-26-fl,0,-26,3);poly('#FFE14D',-26,-2,-26-fl*0.5,0,-26,2);LIGHTS.push(x-26*s,y,30,'#FF9A2A');}
  poly('#7E889C',-6,-4,10,-4,-10,-22,-16,-22);poly('#7E889C',-6,4,10,4,-10,22,-16,22);           // wings
  poly('#6E7890',-26,-3,-18,-3,-24,-10,-28,-10);poly('#6E7890',-26,3,-18,3,-24,10,-28,10);      // tail
  ell(0,0,26,4.4,'#9AA4B8');poly('#9AA4B8',22,-3,34,0,22,3);ell(12,0,6,2.4,'#3E5A80');circ(13,-0.6,1,'rgba(255,255,255,.7)');
  circ(-8,-14,2,'#FFFFFF');circ(-8,-14,1,'#E8443A');circ(-8,14,2,'#FFFFFF');circ(-8,14,1,'#E8443A');
  g.restore();}
function heliFig(x,y,T,spin){g.save();g.translate(x,y);
  ell(0,-12,24,11,OLIVE);ell(10,-14,9,7,'#8ED2F4');rr(-46,-16,30,5,2,OLIVE);rr(-50,-26,6,14,2,OLIVE2);
  const r=spin?Math.abs(Math.sin(T*30)):0.9;ln('#2B2D3A',2.5,-36*r,-26,36*r,-26);rr(-2,-26,4,4,1,'#2B2D3A');
  const tr=spin?Math.sin(T*40)*6:4;ln('#2B2D3A',1.6,-47,-19-tr,-47,-19+tr);
  ln('#3A3F2E',2,-12,0,14,0);ln('#3A3F2E',1.6,-6,-3,-6,0);ln('#3A3F2E',1.6,8,-3,8,0);star(-6,-12,3.4,'#FFD23F');g.restore();}

/* =============================================================
   GROUND
============================================================= */
const RANGE=[4775,1430,5330,1640],TANKY=1350;
K.GROUND0.push(()=>{if(!inV(AX0-10,820,AX1+10,1700))return;
  rr(AX0-6,AY0-44,AX1-AX0+12,AY1-AY0+44,8,KHAKI);
  g.fillStyle='rgba(120,100,60,.12)';for(let k=0;k<60;k++){const x=AX0+((k*97)%(AX1-AX0)),y=AY0+((k*61)%(AY1-AY0));g.fillRect(x,y,6,2);}
  rr(GA0,814,GA1-GA0,AY0-814,0,'#646B7F');rr(GA0,AY0-44,GA1-GA0,180,0,'#8A8F9A');                     // road in through the gate
  rr(4770,1068,560,26,6,'#A89A72');                                                                     // the jeep track
  rr(4790,1112,300,128,8,'#B9BEC8');g.strokeStyle='#FFFFFF';g.lineWidth=2;g.strokeRect(4798,1120,284,112);   // parade ground
  circ(5235,1000,52,'#8A8F9A');circ(5235,1000,44,'#9AA0AA');g.strokeStyle='#FFD23F';g.lineWidth=3;g.beginPath();g.arc(5235,1000,40,0,TAU);g.stroke();   // helipad
  g.fillStyle='#FFFFFF';g.font='800 40px "Baloo 2",system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('H',5235,1003);
  rr(4775,TANKY-60,555,92,8,'#B89C6A');ell(5296,TANKY-4,40,14,'#9A7E50');                              // the tank range and its earth wall
  rr(RANGE[0],RANGE[1],RANGE[2]-RANGE[0],RANGE[3]-RANGE[1],8,'#A6C07A');
  for(let k=0;k<5;k++)rr(RANGE[0]+10,RANGE[1]+12+k*42,RANGE[2]-RANGE[0]-20,2,1,'rgba(255,255,255,.7)');
  rr(RANGE[0]+6,RANGE[1]+8,64,RANGE[3]-RANGE[1]-16,6,'#C9B98A');                                       // firing line
  for(const fx0 of [AX0,AX1]){rr(fx0-3,AY0-40,6,AY1-AY0,2,'#7E889C');for(let y=AY0-30;y<AY1-30;y+=30)circ(fx0,y,3.4,'#5A6074');}
});
/* fence: posts, wire mesh with green slats, barbed wire on top */
function fence(x0,x1,y){rr(x0,y-34,x1-x0,34,0,'rgba(90,100,70,.35)');g.strokeStyle='rgba(70,80,60,.55)';g.lineWidth=1;g.beginPath();
  for(let x=x0;x<x1;x+=8){g.moveTo(x,y-34);g.lineTo(x+8,y);g.moveTo(x+8,y-34);g.lineTo(x,y);}g.stroke();
  for(let x=x0;x<=x1;x+=30)rr(x-2,y-40,4,40,1,'#5A6074');ln('#5A6074',1.2,x0,y-38,x1,y-38);
  g.strokeStyle='#7E889C';g.lineWidth=1;for(let x=x0;x<x1;x+=8){g.beginPath();g.arc(x,y-42,3.5,0,TAU);g.stroke();}}
S(AY0,[AX0-10,AY0-130,AX1+10,AY0+4],()=>{const T=TT(),up=fx('jeep')<5||Math.abs(JEEP.y-AY0)<60;fence(AX0,GA0,AY0);fence(GA1,AX1,AY0);
  rr(GA0-4,AY0-20,8,20,2,'#5A6074');g.save();g.translate(GA0,AY0-16);g.rotate(up?-1.2:0);for(let k=0;k<7;k++)rr(k*10,-2,10,4,0,k%2?'#FFFFFF':'#E8443A');g.restore();
  rr(GA1+8,AY0-46,38,46,3,OLIVE2);rr(GA1+14,AY0-38,26,12,2,'#8ED2F4');rr(GA1+6,AY0-50,42,6,2,OLIVE);
  soldier(GA1+60,AY0+2,1.5,fx('soldier')<3?'salute':'stand',T,1);hit('soldier',GA1+50,AY0-34,GA1+72,AY0+4,{small:1});
  sign(4900,AY0-56,170,18,L3(['MILITÄRSTÜTZPUNKT','MILITARY BASE','BASE MILITAR','MILITÆRBASE']),OLIVE,'#FFFFFF');rr(4896,AY0-46,6,10,1,'#5A6074');
  hit('armybase',AX0,AY0-66,AX1,AY0);});
S(AY1,[AX0-10,AY1-50,AX1+10,AY1+4],()=>{fence(AX0,AX1,AY1);});

/* =============================================================
   BARRACKS, FLAG, HELICOPTER
============================================================= */
S(1050,[4780,900,5000,1054],()=>{const T=TT(),t=fx('barracks'),x=4790,y=990,w=200,d=60,h=72,Ye=flatB(x,y,w,d,h,OLIVE2,'#8A9A62','#4A5A30'),base=y+d;
  for(let k=0;k<5;k++)if(k!==2)win(x+12+k*38,Ye+18,26,20,'#4A5A30');rr(x+w/2-14,base-34,28,34,[3,3,0,0],'#4A5A30');
  sign(x+w/2,Ye+8,110,13,L3(['KASERNE','BARRACKS','CUARTEL','BRAKKE']),'#FFFFFF','#3E4A28');
  if(t<4)for(let k=0;k<3;k++){const u=Math.min(1,Math.max(0,(t-0.4-k*0.5)/1.2));if(u>0&&u<1)soldier(x+w/2+u*(60+k*20),base+u*28,1.4,'march',T,k);}
  hit('barracks',x-4,y-h,x+w+4,base);});
const FLAG={raise:-99};
S(1062,[4990,920,5080,1064],()=>{const T=TT(),px=5010,top=950,bot=1060,t=T-FLAG.raise,u=t<4?sm(t/4):1,fy=t<4?bot-34-(bot-34-top)*u:top;
  ln('#9AA4B8',3,px,bot,px,top-6);circ(px,top-7,3,'#FFD23F');
  const w=Math.sin(T*4)*3;poly('#3E5A2A',px+1,fy,px+44,fy+w,px+44,fy+26+w,px+1,fy+26);star(px+22,fy+13+w/2,6,'#FFD23F');
  hit('armyflag',px-8,top-10,px+48,bot);});
/* the general stands by the flag; tap him and every soldier salutes */
const GEN={t:-99};
S(1070,[5020,1010,5070,1072],()=>{const T=TT(),t=T-GEN.t,x=5045,y=1068,s=1.7,sal=t<4;
  g.save();g.translate(x,y);rr(-3.6*s,-2*s,3*s,3*s,1,'#2B2D3A');rr(0.6*s,-2*s,3*s,3*s,1,'#2B2D3A');rr(-4.6*s,-12*s,9.2*s,11*s,3*s,'#3E4A28');
  rr(-4.6*s,-6*s,9.2*s,1.6*s,0,'#2B2233');for(let k=0;k<3;k++)rr(-3.4*s+k*2*s,-10.5*s,1.5*s,2*s,0,['#FFD23F','#E8443A','#3CC8F5'][k]);
  rr(-6*s,-12*s,2.5*s,2*s,1,'#FFD23F');rr(3.5*s,-12*s,2.5*s,2*s,1,'#FFD23F');circ(0,-16*s,4.8*s,SKIN[3]);rr(-2.6*s,-14.6*s,5.2*s,1.2*s,0.6*s,'#8A8A8A');   // moustache
  rr(-5.6*s,-21.6*s,11.2*s,3.6*s,2*s,'#3E4A28');rr(-6.4*s,-18.4*s,12.8*s,1.6*s,1,'#2B2D3A');rr(-2*s,-21*s,4*s,2*s,1,'#FFD23F');circ(-1.6*s,-15.8*s,0.8*s,'#2B2233');circ(1.6*s,-15.8*s,0.8*s,'#2B2233');
  if(sal){ln(SKIN[3],1.8*s,3.5*s,-10*s,5*s,-15*s);ln(SKIN[3],1.8*s,5*s,-15*s,2*s,-18.5*s);}
  g.restore();if(sal&&t<1.5&&Math.random()<0.06)textP(x,y-50,L3(['Achtung!','Attention!','¡Firmes!','Givakt!']),'#FFFFFF',13);
  hit('general',x-12,y-44,x+12,y+2,{small:1});});
const HELI={t:-1},HP=[5235,1006];
const heliPos=()=>{const t=HELI.t;if(t<0)return {x:HP[0],y:HP[1],alt:0,spin:fx('armyheli')<6};
  if(t<2)return {x:HP[0],y:HP[1],alt:sm(t/2)*90,spin:1};
  if(t<12){const a=(t-2)/10*TAU;return {x:HP[0]-320*Math.sin(a),y:HP[1]+300*(1-Math.cos(a)),alt:90+Math.sin((t-2)/10*Math.PI)*120,spin:1,f:Math.cos(a)>0?-1:1};}
  if(t<14)return {x:HP[0],y:HP[1],alt:(1-sm((t-12)/2))*90,spin:1};return {x:HP[0],y:HP[1],alt:0,spin:1};};
K.UPDATE.push(dt=>{if(HELI.t>=0){HELI.t+=dt;if(HELI.t>14.5)HELI.t=-1;}else if(Math.random()<dt/70)HELI.t=0;});
S(HP[1]+2,[HP[0]-60,HP[1]-50,HP[0]+60,HP[1]+6],()=>{if(HELI.t>=0)return;const T=TT(),p=heliPos();heliFig(p.x+8,p.y,T,p.spin);hit('armyheli',p.x-44,p.y-30,p.x+40,p.y+2,{small:1});});
K.TOP.push(()=>{if(HELI.t<0)return;const T=TT(),p=heliPos();if(!inV(p.x-80,p.y-p.alt-60,p.x+80,p.y+20))return;
  ell(p.x,p.y,26,6,'rgba(0,0,0,.18)');flip(p.x,p.y-p.alt,p.f||1,()=>{g.scale(1.4,1.4);heliFig(0,0,T,1);});
  hit('armyheli',p.x-44,p.y-p.alt-30,p.x+44,p.y-p.alt+2,{moving:1,small:1});});

/* army tents: tap one and a sleepy soldier crawls out */
const TENTS=[[5160,1180],[5270,1180],[5215,1250]];
TENTS.forEach(([x,y],k)=>S(y,[x-48,y-60,x+48,y+4],()=>{const T=TT(),t=fx('atent'+k);ell(x,y,48,6,'rgba(0,0,0,.15)');
  poly(OLIVE2,x-44,y,x,y-52,x+44,y);poly(OLIVE,x,y-52,x+44,y,x+30,y);poly('#3E4A28',x-12,y,x,y-30,x+12,y);ell(x-20,y-18,8,4,'#4A5A30');ell(x+16,y-30,6,3,'#7A8A52');
  ln('#5A6074',1.4,x-44,y,x-56,y+2);ln('#5A6074',1.4,x+44,y,x+56,y+2);
  if(t<5){const u=Math.min(1,t/1.2);soldier(x,y+u*14,1.4,t>1.6&&t<4?'salute':'stand',T,k+2);if(t<1.5&&Math.random()<0.05)textP(x+10,y-40,L3(['Gääähn!','Yaaawn!','¡Aaay, qué sueño!','Gjeeesp!']),'#FFFFFF',11);}
  hit('armytent',x-44,y-52,x+44,y,{small:1,ref:k});}));
/* =============================================================
   MARCHING SQUAD ON THE PARADE GROUND
============================================================= */
K.DYN.push(L=>{if(!inV(4790,1100,5090,1240))return;const T=TT(),t=fx('soldier'),fl=T-FLAG.raise,sal=(fl>0.5&&fl<5)||(t>4.5&&t<6.5)||T-GEN.t<4.5,fast=t<4.5;
  const ph=(T*(fast?0.09:0.05))%1,u=ph<0.5?sm(ph*2):sm((1-ph)*2),dir=ph<0.5?1:-1,x0=4840+u*150;
  for(let r=0;r<2;r++){const y=1170+r*40;L.push({y,f:()=>{for(let c=0;c<3;c++){const x=x0+c*28*dir+(r?-6:0);soldier(x,y,1.5,sal?'salute':'march',T,c+r*3);}
    hit('soldier',x0-70,y-36,x0+70,y+2,{moving:1,small:1});}});}
  {const sx=x0+(dir>0?100:-100);L.push({y:1150,f:()=>{soldier(sx,1150,1.6,sal?'salute':'stand',T,2);if(fast&&Math.sin(T*6)>0.9)textP(sx,1100,L3(['Links!','Left!','¡Un!','Venstre!']),'#FFFFFF',12);}});}});

/* =============================================================
   THE JEEP drives along its track and out of the gate
============================================================= */
const JEEP={x:4800,y:1081,d:1,u:0};
K.UPDATE.push(dt=>{const v=fx('jeep')<4?160:55;JEEP.u+=JEEP.d*v*dt;const L1=5300-4800,L2=1081-860;   // along the track, then up to the gate and back
  if(JEEP.u>L1+L2){JEEP.u=L1+L2;JEEP.d=-1;}if(JEEP.u<0){JEEP.u=0;JEEP.d=1;}
  if(JEEP.u<=L1-225){JEEP.x=4800+JEEP.u;JEEP.y=1081;}else if(JEEP.u<=L1-225+L2){JEEP.x=5075;JEEP.y=1081-(JEEP.u-(L1-225));}else{JEEP.x=5075;JEEP.y=860;}});
K.DYN.push(L=>{const x=JEEP.x,y=JEEP.y;if(!inV(x-40,y-40,x+40,y+10))return;L.push({y,f:()=>{const T=TT(),vert=x===5075&&y<1080;
  if(vert){g.save();g.translate(x,y);ell(0,1,14,4,'rgba(0,0,0,.2)');rr(-12,-22,24,20,4,OLIVE2);rr(-9,JEEP.d>0?-20:-10,18,7,2,'#8ED2F4');circ(0,-13,4,SKIN[3]);helmet(0,-14,0.8);rr(-13,-6,4,6,1,'#2B2D3A');rr(9,-6,4,6,1,'#2B2D3A');g.restore();}
  else jeepFig(x,y,JEEP.d,T);hit('jeep',x-26,y-30,x+26,y+2,{moving:1,small:1});}});});

/* =============================================================
   THE TANK fires at the target on the earth wall
============================================================= */
const TANK={x:4850,hitT:-99},TGT=[5296,TANKY-14];
K.UPDATE.push(dt=>{if(fx('tank')>2.5)TANK.x=4850+Math.sin(TT()*0.25)*40;});
S(TANKY+6,[4780,TANKY-80,5340,TANKY+10],()=>{const T=TT(),t=fx('tank'),rec=t<0.35?1-t/0.35:0,down=T-TANK.hitT<3.5;
  // the target board on the earth wall
  g.save();g.translate(TGT[0],TGT[1]+10);if(down)g.scale(1,0.25+0.75*Math.max(0,(T-TANK.hitT-3)/0.5));rr(-3,-36,6,36,1,'#7A4E33');
  circ(0,-40,18,'#FFFFFF');circ(0,-40,13,'#E8443A');circ(0,-40,8,'#FFFFFF');circ(0,-40,3.5,'#E8443A');g.restore();
  for(let k=0;k<3;k++)rr(5010+k*22,TANKY-56,18,14,2,'#7A6A40');    // ammunition crates
  tankFig(TANK.x,TANKY,rec,T,t>2.5);
  if(t<0.12){const mx=TANK.x+16+56;star(mx,TANKY-32,14,'#FFE14D');circ(mx,TANKY-32,6,'#FFFFFF');LIGHTS.push(mx,TANKY-32,90,'#FFB040');}
  if(t>0.05&&t<0.5){const u=(t-0.05)/0.45,sx=TANK.x+72+(TGT[0]-TANK.x-72)*u,sy=TANKY-32+(TGT[1]-40-(TANKY-32))*u-Math.sin(u*Math.PI)*14;circ(sx,sy,3.5,'#FFE14D');ln('rgba(255,220,120,.6)',2,sx-24,sy,sx,sy);}
  hit('tank',TANK.x-46,TANKY-52,TANK.x+66,TANKY+2);hit('target',TGT[0]-22,TGT[1]-62,TGT[0]+22,TGT[1]+10,{small:1});});
function boom(x,y,big){S6.boom();K.shake=big?7:4;textP(x,y-60,L3(['BUMM!','BOOM!','¡BUM!','BOM!']),'#FFE14D',big?22:18);
  for(let i=0;i<(big?26:18);i++){const a=rnd(0,TAU),v=rnd(20,110);PARTS.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-50,life:0,max:rnd(0.6,1.6),k:'smoke',r:rnd(5,10),c:['#FF9A2A','#FFE14D','#7E7468','#5A544C'][i%4]});}
  for(let i=0;i<10;i++)PARTS.push({x,y,vx:rnd(-90,90),vy:rnd(-160,-60),life:0,max:1.2,k:'drop',r:rnd(3,5),c:'#7A5A3A',gr:260});
  LIGHTS.push(x,y,160,'#FF9A2A');}
function fireTank(){if(fx('tank')<1.2)return;act('tank');S6.shot();later(0.5,()=>{boom(TGT[0],TGT[1]-30,1);TANK.hitT=TT();});}

/* =============================================================
   SHOOTING RANGE: soldiers lying at the firing line, round targets at the far end
============================================================= */
const LANES=[0,1,2,3].map(k=>({y:RANGE[1]+40+k*42,shot:-99,hit:-99}));
S(RANGE[3]+2,[RANGE[0]-6,RANGE[1]-20,RANGE[2]+6,RANGE[3]+4],()=>{const T=TT(),t=fx('shootingrange');
  LANES.forEach((ln0,k)=>{const y=ln0.y,tx=RANGE[2]-30,hitNow=T-ln0.hit<0.4;
    g.save();g.translate(tx,y);if(hitNow)g.translate(Math.sin(T*60)*2,0);rr(-2,-30,4,30,1,'#7A4E33');circ(0,-34,13,'#FFFFFF');circ(0,-34,9,'#2B2233');circ(0,-34,5,'#FFFFFF');circ(0,-34,2,'#E8443A');g.restore();
    soldier(RANGE[0]+30,y,1.5,'prone',T,k);
    if(T-ln0.shot<0.1){const mx=RANGE[0]+30+45;star(mx,y-6,7,'#FFE14D');LIGHTS.push(mx,y-6,40,'#FFE680');ln('rgba(255,236,140,.85)',1.5,mx,y-6,tx,y-34);}
    hit('target',tx-14,y-48,tx+14,y,{small:1});});
  for(let k=0;k<6;k++)rr(RANGE[0]+70,RANGE[1]+14+k*36,14,10,4,'#B8A878');       // sandbags behind the firing line
  hit('soldier',RANGE[0]+6,RANGE[1]+10,RANGE[0]+76,RANGE[3]-10,{small:1});hit('shootingrange',RANGE[0],RANGE[1],RANGE[2],RANGE[3]);});
function volley(loud){LANES.forEach((l,k)=>{for(let j=0;j<3;j++)later(k*0.18+j*0.55+Math.random()*0.1,()=>{l.shot=TT();if(loud)S6.shot();later(0.08,()=>{l.hit=TT();});
  if(loud&&j===1&&k%2===0)textP(RANGE[0]+90,l.y-20,L3(['PENG!','BANG!','¡PUM!','PANG!']),'#FFE14D',13);});});}
K.UPDATE.push(dt=>{if(Math.random()<dt/9){const l=LANES[Math.random()*4|0];l.shot=TT();later(0.08,()=>{l.hit=TT();});}});   // now and then a quiet practice shot

/* =============================================================
   AIRCRAFT CARRIER in the sea below the base
============================================================= */
const CY=2240,HH=46,DD=124,D0=CY-HH-DD,D1=CY-HH,CXL=4280,CXB=5130,CXT=5300,RWY=D1-30;   // waterline, hull, deck edges, runway line
const SLOTS=[4400,4505,4610,4715].map(x=>({x,y:D0+34,on:true}));
const AJ={mode:'',t:0,slot:-1,next:20,air:0};                       // the jet that is moving right now
const CAT0=4440,BOW=5260;
function jetState(){const t=AJ.t,s=SLOTS[AJ.slot]||SLOTS[0];
  switch(AJ.mode){
    case 'out':{const u=sm(t/1.6);return {x:s.x+(CAT0-s.x)*u,y:s.y+(RWY-s.y)*u,alt:0,a:0,burn:0};}
    case 'launch':{if(t<2){const u=t/2;return {x:CAT0+(BOW-CAT0)*u*u,y:RWY,alt:0,a:0,burn:1};}
      const d=t-2;return {x:BOW+d*560,y:RWY+d*30,alt:Math.min(400,d*d*60+d*60),a:0,burn:1,air:1};}
    case 'in':{if(t<4){const u=t/4;return {x:3400+(CAT0-60-3400)*u,y:RWY-60*(1-u),alt:260*(1-u)*(1-u*0.3),a:0,burn:0,air:1};}
      if(t<4.8){const u=(t-4)/0.8;return {x:CAT0-60+(4760-CAT0+60)*(1-(1-u)*(1-u)),y:RWY,alt:0,a:0,burn:0};}
      const u=sm(Math.min(1,(t-4.8)/2));return {x:4760+(s.x-4760)*u,y:RWY+(s.y-RWY)*u,alt:0,a:0,burn:0};}}
  return null;}
function launch(){if(AJ.mode)return false;const k=SLOTS.findIndex(s=>s.on);if(k<0)return land();Object.assign(AJ,{mode:'out',t:0,slot:k});SLOTS[k].on=false;return true;}
function land(){if(AJ.mode||!AJ.air)return false;const k=SLOTS.findIndex(s=>!s.on);if(k<0)return false;Object.assign(AJ,{mode:'in',t:0,slot:k});return true;}
K.UPDATE.push(dt=>{const T=TT();
  if(AJ.mode){AJ.t+=dt;
    if(AJ.mode==='out'&&AJ.t>1.6){AJ.mode='launch';AJ.t=0;if(inV(CXL-200,D0-200,CXT+200,CY+100)){S6.jet();textP(CAT0+40,D0-30,'3, 2, 1 …','#FFFFFF',15);}
      for(let i=0;i<10;i++)puff(CAT0+rnd(-10,30),RWY+rnd(-6,6),{c:'#F2F4F8',r:7,vy:-10,max:1.6});}
    else if(AJ.mode==='launch'&&AJ.t>5.5){AJ.mode='';AJ.air++;AJ.next=T+10+Math.random()*10;}
    else if(AJ.mode==='in'&&Math.abs(AJ.t-4)<dt){if(inV(CXL-200,D0-200,CXT+200,CY+100))S6.land();textP(CAT0+80,RWY-40,L3(['Gelandet!','Landed!','¡Aterrizó!','Landet!']),'#FFFFFF',14);}
    else if(AJ.mode==='in'&&AJ.t>6.8){SLOTS[AJ.slot].on=true;AJ.mode='';AJ.air--;AJ.next=T+8+Math.random()*10;}}
  else if(T>AJ.next){if(AJ.air&&(Math.random()<0.55||!SLOTS.some(s=>s.on)))land();else launch();AJ.next=T+12;}});
S(CY+4,[CXL-20,D0-110,CXT+20,CY+20],()=>{const T=TT(),bob=Math.sin(T*0.8)*1.2,ym=(D0+D1)/2;g.save();g.translate(0,bob);
  // hull
  ell((CXL+CXT)/2,CY+4,(CXT-CXL)/2+20,10,'rgba(255,255,255,.35)');
  poly('#4F5568',CXL,D1,CXB,D1,CXT,ym,CXT-40,CY,CXL+16,CY);rr(CXL,CY-12,CXB-CXL,6,0,'#C0473A');
  g.fillStyle='#FFFFFF';g.font='800 26px "Baloo 2",system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('77',CXB-60,D1+22);
  for(let k=0;k<8;k++)circ(CXL+60+k*90,D1+14,3,'#2B2D3A');
  // flight deck
  poly('#6E7484',CXL,D0+10,CXL+40,D0-14,4780,D0-4,CXB,D0,CXT,ym,CXB,D1,CXL,D1);
  g.strokeStyle='#FFD23F';g.lineWidth=2;g.setLineDash([16,12]);ln('#FFFFFF',2,CXL+20,RWY,CXT-30,RWY);g.beginPath();g.moveTo(CXL+50,D0-4);g.lineTo(4800,D1-8);g.stroke();g.setLineDash([]);
  rr(CAT0-10,RWY-3,BOW-CAT0,6,2,'rgba(30,30,40,.25)');                                                       // the catapult track
  for(let k=0;k<4;k++)ln('#2B2D3A',1.5,4520+k*26,RWY-12,4520+k*26,RWY+12);                               // arresting wires
  g.fillStyle='rgba(255,255,255,.8)';g.font='800 22px "Baloo 2",system-ui,sans-serif';g.fillText('77',CXL+40,ym+6);
  // island (control tower) with a spinning radar
  rr(4900,D0+20,84,36,3,'#9AA4B8');rr(4900,D0-60,84,80,[4,4,0,0],'#8A94A6');for(let k=0;k<4;k++)rr(4908+k*19,D0-46,13,10,2,'#BFE6FA');
  rr(4936,D0-100,6,42,1,'#5A6074');const ra=Math.sin(T*2);rr(4939-14*ra,D0-104,28*Math.abs(ra)+2,5,2,'#C9CED8');circ(4939,D0-102,2.5,'#E8443A');
  if(Math.sin(T*3)>0)LIGHTS.push(4939,D0-102,20,'#FF5A5A');
  // parked jets and the deck crew
  SLOTS.forEach((s,k)=>{if(!s.on)return;jetFig(s.x,s.y,1.4,0,T,0);hit('jet',s.x-40,s.y-32,s.x+48,s.y+32,{small:1,ref:k});});
  const crew=AJ.mode==='out'||AJ.mode==='launch'&&AJ.t<2;kid(CAT0-20,RWY+34,'#FFD23F',SKIN[0],HAIR[0],1.4);
  if(crew){ln(SKIN[0],2,CAT0-16,RWY+24,CAT0-4,RWY+14);}kid(4800,D1-6,'#7ED957',SKIN[2],HAIR[1],1.4);
  {const px=4870,py=D0+66,up=fx('pilot')<3;rr(px-5.6,py-15,11.2,14,4,'#7A8A52');circ(px,py-21,6.4,SKIN[1]);g.fillStyle='#E9ECF2';g.beginPath();g.arc(px,py-22,7,Math.PI,TAU);g.fill();
    rr(px-5,py-24,10,3.4,1.5,'#3E5A80');rr(px-4,py-2,3,3,1,'#2B2D3A');rr(px+1,py-2,3,3,1,'#2B2D3A');
    if(up){ln(SKIN[1],2.2,px+5,py-12,px+9,py-24);circ(px+9,py-26,2.4,SKIN[1]);}hit('pilot',px-10,py-32,px+10,py+2,{small:1});}
  const j=jetState();if(j&&!j.air)jetFig(j.x,j.y,1.4,j.burn,T,0);
  g.restore();
  hit('carrier',CXL,D0-104,CXT,CY);});
K.TOP.push(()=>{const j=jetState();if(!j||!j.air)return;const T=TT();if(!inV(j.x-80,j.y-j.alt-60,j.x+80,j.y+30))return;
  const s=1.4+j.alt/500;ell(j.x,j.y,30,6,'rgba(0,0,0,.15)');jetFig(j.x,j.y-j.alt,s,j.burn,T,AJ.mode==='launch'?-0.12:0.08);
  hit('jet',j.x-32*s,j.y-j.alt-24*s,j.x+36*s,j.y-j.alt+24*s,{moving:1,small:1});});

/* =============================================================
   PIRATE SHIP AND THE GIANT OCTOPUS
============================================================= */
ANIMALS.push(['kraken','🐙',['der Riesenkrake','the giant octopus','el pulpo gigante','kjempeblekkspruten'],['Der Riesenkrake! Er hat acht riesige Arme und hat Hunger auf Piratenschiffe.','The giant octopus! It has eight huge arms and it is hungry for pirate ships.','¡El pulpo gigante! Tiene ocho brazos enormes y tiene hambre de barcos pirata.','Kjempeblekkspruten! Den har åtte kjempestore armer og er sulten på piratskip.']]);
ent('kraken','🐙',...ANIMALS[ANIMALS.length-1].slice(2),{animal:1});
const PY=2450,PX0=2700,PX1=4150,PS={x:3300,d:1,mode:'sail',t:0,fade:1};
const KRAKEN_SAY=['Oh nein! Ein Riesenkrake! Er zieht das Piratenschiff unter Wasser!','Oh no! A giant octopus! It is pulling the pirate ship under the water!','¡Oh, no! ¡Un pulpo gigante! ¡Está hundiendo el barco pirata!','Å nei! En kjempeblekksprut! Den drar piratskipet ned under vannet!'];
function pirateShip(rk){g.rotate(rk);ell(0,2,80,8,'rgba(255,255,255,.3)');
  poly('#7A4E33',-70,-24,70,-24,56,0,-58,0);rr(-70,-28,140,6,2,'#5A3A2A');for(let k=0;k<5;k++)circ(-44+k*22,-14,3,'#3A2A20');rr(46,-44,24,18,2,'#7A4E33');
  [[-30,-120,80],[16,-140,100]].forEach(([mx,top,h])=>{ln('#5A3A2A',3,mx,-28,mx,top);rr(mx-24,top+14,48,h*0.45,3,'#2B2233');rr(mx-20,top+20+h*0.45,40,h*0.3,3,'#2B2233');});
  circ(-30,-82,8,'#FFFFFF');circ(16,-96,10,'#FFFFFF');circ(-33,-83,2,'#2B2233');circ(-27,-83,2,'#2B2233');circ(12,-97,2.4,'#2B2233');circ(20,-97,2.4,'#2B2233');   // skulls on the sails
  ln('#5A3A2A',2,16,-140,16,-156);rr(16,-156,22,14,1,'#2B2233');circ(27,-150,3,'#FFFFFF');
  kid(-50,-28,'#E8443A',SKIN[1],'#2B2233',1.3);rr(-56,-52,12,3,1,'#2B2233');kid(36,-28,'#F2EDE4',SKIN[3],HAIR[3],1.3);}
function tentacle(bx,by,h,tip,T,k){if(h<=0)return;const N=18;for(let i=0;i<=N;i++){const u=i/N,x=bx+(tip-bx)*u*u+Math.sin(T*3+k+u*4)*8*u,y=by-h*Math.sin(u*Math.PI*0.6)/Math.sin(Math.PI*0.6);
  circ(x,y,11*(1-u)+3,'#9A4FB0');if(i%3===1&&u<0.8)circ(x+3,y,2.4*(1-u)+1,'#E8B4F0');}}
K.UPDATE.push(dt=>{PS.t+=dt;
  if(PS.mode==='sail'){PS.fade=Math.min(1,PS.fade+dt/2);PS.x+=PS.d*dt*(fx('piratesail')<3?70:24);if(PS.x>PX1){PS.x=PX1;PS.d=-1;}if(PS.x<PX0){PS.x=PX0;PS.d=1;}}
  else if(PS.mode==='kraken'&&PS.t>7.5){PS.mode='gone';PS.t=0;}
  else if(PS.mode==='gone'&&PS.t>22){PS.mode='sail';PS.t=0;PS.fade=0;PS.d=Math.random()<0.5?1:-1;PS.x=PS.d>0?PX0:PX1;}});
function kraken(){if(PS.mode!=='sail')return false;PS.mode='kraken';PS.t=0;SND.splash();swp(90,40,2,'sawtooth',0.12);
  later(2.6,()=>{noise(1.2,0.25);swp(300,60,1.4,'sine',0.12);});later(5.2,()=>{swp(120,70,0.5,'square',0.1);textP(PS.x,PY-120,L3(['Rülps!','Burp!','¡Eructo!','Rap!']),'#FFFFFF',16);});return true;}
K.DYN.push(L=>{if(!inV(PX0-260,PY-260,PX1+260,PY+60))return;const T=TT(),x=PS.x,y=PY,t=PS.t;
  if(PS.mode==='sail')L.push({y,f:()=>{g.save();g.globalAlpha=PS.fade;g.translate(x,y+Math.sin(T*1.4)*2);g.scale(PS.d,1);pirateShip(Math.sin(T*1.2)*0.04);g.restore();
    hit('pirate',x-72,y-160,x+72,y+4,{moving:1,ref:'sail'});}});
  else if(PS.mode==='kraken')L.push({y,f:()=>{
    const rise=t<1.2?0:t<2.5?sm((t-1.2)/1.3):t<5.6?1:1-sm((t-5.6)/1.6),hx=x+6,hy=y+20-rise*90;   // the head comes up behind the ship
    if(rise>0){g.save();g.beginPath();g.rect(x-200,y-400,400,404);g.clip();ell(hx,hy-30,70,62,'#8A3FA0');ell(hx-20,hy-60,18,14,'rgba(255,255,255,.15)');
      const blink=t>5.2&&t<5.4;[[-26],[26]].forEach(([ex])=>{if(blink)ln('#2B2233',3,hx+ex-11,hy-34,hx+ex+11,hy-34);else{circ(hx+ex,hy-34,14,'#FFF6C8');circ(hx+ex+Math.sin(T*2)*3,hy-32,7,'#2B2233');circ(hx+ex+2,hy-36,2.4,'#FFFFFF');}});
      g.restore();hit('kraken',hx-70,hy-92,hx+70,y,{moving:1,small:1});}
    const sink=t<2.5?0:t<4.8?sm((t-2.5)/2.3):1;
    if(sink<1){g.save();g.beginPath();g.rect(x-220,y-420,440,424);g.clip();g.translate(x,y+sink*190+Math.sin(T*20)*(t>1.2&&t<4.8?2:0));g.scale(PS.d,1);pirateShip(Math.sin(T*1.2)*0.04+(t>2.5?sink*0.4:0));g.restore();}
    const up=t<1.2?sm(t/1.2):t<5.6?1:1-sm((t-5.6)/1.4),grab=t<1.2?0:t<2.5?sm((t-1.2)/1.3):1;   // eight arms: rise around the ship, then wrap round it
    if(up>0){g.save();g.beginPath();g.rect(x-260,y-420,520,424);g.clip();
      [-120,-90,-62,-34,34,62,92,122].forEach((dx,k)=>{const bx=x+dx,h=(110+(k%3)*30)*up*(1-sink*0.7),tip=bx+(x-bx)*0.9*grab;tentacle(bx,y+6,h,tip,T,k);});g.restore();}
    if(t>1&&t<5.5&&Math.random()<0.5)PARTS.push({x:x+rnd(-120,120),y:y,vx:rnd(-40,40),vy:rnd(-90,-40),life:0,max:0.9,k:'drop',r:4,c:'#FFFFFF',gr:200});
    ell(x,y+4,130*Math.min(1,t),14,'rgba(255,255,255,.35)');
    if(t>4.8){const u=Math.min(1,(t-4.8)/2.7);[[-1,0],[1,1],[0.3,2]].forEach(([d,k])=>{const px=x+d*(60+u*140),py=y+2+Math.sin(T*4+k)*2;circ(px,py-5,6,SKIN[k+1]);ell(px,py-10,7,2.6,'#E8443A');
      if(Math.sin(T*6+k)>0)ln(SKIN[k+1],2,px+5*d,py-2,px+10*d,py-8);});}}});});

/* =============================================================
   TAPS, ZONES
============================================================= */
Object.assign(TAP,{
  armybase:()=>{act('soldier');S6.drum();},
  general:()=>{GEN.t=TT();S6.bugle();},
  pilot:()=>{act('pilot');SND.yay();later(1.2,()=>{if(!launch())land();});},
  barracks:()=>{act('barracks');S6.bugle();},
  armyflag:()=>{if(TT()-FLAG.raise<5)return true;FLAG.raise=TT();S6.bugle();},
  soldier:()=>{act('soldier');S6.drum();},
  tank:()=>{fireTank();S6.engine();},
  target:()=>{fireTank();volley(1);},
  shootingrange:()=>{act('shootingrange');volley(1);},
  armyheli:()=>{if(HELI.t<0)HELI.t=0;S6.heli();},
  jeep:()=>{act('jeep');S6.honk();},
  armytent:k=>{if(typeof k==='number')act('atent'+k);SND.yawn();later(1.6,S6.bugle);},
  carrier:()=>{SND.ship();if(!launch())land();},
  jet:()=>{if(!launch())land();S6.jet();},
  kraken:()=>{swp(120,60,0.8,'sawtooth',0.1);}});
{const cannon=TAP.pirate;TAP.pirate=(r,x,y)=>{if(r==='sail'){act('piratesail');return kraken()?L3(KRAKEN_SAY):undefined;}return cannon&&cannon(r,x,y);};}
K.ZONES.unshift((x,y)=>{if(x>AX0-10&&x<AX1+10&&y>AY0-50&&y<AY1+4)return 'armybase';if(x>CXL&&x<CXT&&y>D0-60&&y<CY)return 'carrier';return null;});
at('armybase',[4760,860,5340,1660]);at('carrier',[CXL,D0-60,CXT,CY]);at('tank',[4800,TANKY-60,4960,TANKY+4]);at('jet',[4380,D0+8,4760,D0+60]);
at('soldier',[4800,1110,5080,1240]);at('kraken',[PX0,PY-200,PX1,PY+20]);at('general',[5030,1020,5060,1070]);at('jeep',[4780,1050,5320,1100]);at('armyheli',[5180,960,5290,1010]);
}
