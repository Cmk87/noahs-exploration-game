/* =============================================================
   FAR EAST: INDUSTRIAL AREA AND JAIL (loaded before js/city.js,
   which calls cityIndustry(K)). A see-through car factory with robot
   arms, a waste incinerator with a grab crane over the fire, recycling
   containers, a warehouse with a forklift, a container crane and a
   garbage truck; south of the road a jail you can look into, with
   robbers in their cells, a guard, watchtowers, an exercise yard and a
   police van that brings in a new robber.
============================================================= */
function cityIndustry(K){
const {rr,circ,ell,poly,ln,star,shade,FONT,sign,win,gableB,flatB,kid,SKIN,HAIR,ent,ANIMALS,S,hit,fx,act,later,puff,burst,textP,
  PARTS,LIGHTS,SND,swp,sr,sm,li,ST,TAP,VIEW,TAU,g,wheel}=K;
const ANI=(id,ic,n,l)=>{ANIMALS.push([id,ic,n,l]);ent(id,ic,n,l,{animal:1});};
const at=(id,b)=>{K.ENT[id].at=b;};
const inV=(x0,y0,x1,y1)=>x1>VIEW[0]&&x0<VIEW[2]&&y1>VIEW[1]&&y0<VIEW[3];
const flip=(x,y,f,fn)=>{g.save();g.translate(x,y);g.scale(f,1);fn();g.restore();};
const TT=()=>ST.T,L3=a=>a[li()];
const IX0=4046,IX1=5376;

/* ---------- words ---------- */
ent('industry','🏭',['das Industriegebiet','the industrial area','la zona industrial','industriområdet'],['Das Industriegebiet! Hier wird gearbeitet.','The industrial area! People work hard here.','¡La zona industrial! Aquí se trabaja mucho.','Industriområdet! Her jobber folk hardt.'],{find:1});
ent('works','🏭',['die Fabrik','the factory','la fábrica','fabrikken'],['Die Fabrik! Tuuut, Feierabend!','The factory! Toot, home time!','¡La fábrica! ¡Tuuut, hora de irse a casa!','Fabrikken! Tuuut, nå skal alle hjem!'],{find:1});
ent('carfactory','🚗',['die Autofabrik','the car factory','la fábrica de coches','bilfabrikken'],['Die Autofabrik! Die Roboter bauen Autos.','The car factory! Robots are building cars.','¡La fábrica de coches! Los robots construyen coches.','Bilfabrikken! Robotene bygger biler.'],{find:1});
ent('robot','🤖',['der Roboter','the robot','el robot','roboten'],['Der Roboter! Er schweißt. Zisch!','The robot! It is welding. Zzzt!','¡El robot! Está soldando. ¡Zzzz!','Roboten! Den sveiser. Zzzt!'],{find:1});
ent('incinerator','🔥',['die Müllverbrennung','the waste incinerator','la incineradora','forbrenningsanlegget'],['Die Müllverbrennung! Hier wird Müll verbrannt, und daraus wird Strom.','The incinerator! Rubbish is burned here to make electricity.','¡La incineradora! Aquí se quema la basura y se hace electricidad.','Forbrenningsanlegget! Her blir søppel brent, og det blir til strøm.'],{find:1});
ent('trash','🗑️',['der Müll','the rubbish','la basura','søppelet'],null,{find:1});
ent('garbagetruck','🚛',['das Müllauto','the garbage truck','el camión de la basura','søppelbilen'],['Das Müllauto! Es holt den Müll ab.','The garbage truck! It collects the rubbish.','¡El camión de la basura! Recoge la basura.','Søppelbilen! Den henter søppelet.'],{find:1});
ent('recycling','♻️',['der Wertstoffhof','the recycling centre','el punto limpio','gjenvinningsstasjonen'],['Der Wertstoffhof! Hier wird Müll sortiert.','The recycling centre! Rubbish gets sorted here.','¡El punto limpio! Aquí se separa la basura.','Gjenvinningsstasjonen! Her blir søppelet sortert.'],{find:1});
ent('glass','🍾',['das Altglas','the glass','el vidrio','glasscontaineren'],['Altglas! Hier kommen Flaschen und Gläser rein. Klirr!','Glass! Bottles and jars go in here. Clink!','¡Vidrio! Aquí van las botellas y los tarros. ¡Clinc!','Glass! Her skal flasker og syltetøyglass. Klirr!'],{find:1});
ent('paper','📦',['das Altpapier','the paper','el papel','papiret'],['Altpapier! Zeitungen und Kartons.','Paper! Newspapers and boxes.','¡Papel! Periódicos y cajas.','Papir! Aviser og esker.'],{find:1});
ent('plastic','🥤',['der Plastikmüll','the plastic','el plástico','plasten'],['Plastik! Joghurtbecher und Plastikflaschen.','Plastic! Yoghurt pots and plastic bottles.','¡Plástico! Vasos de yogur y botellas de plástico.','Plast! Yoghurtbegre og plastflasker.'],{find:1});
ent('metal','🥫',['das Metall','the metal','el metal','metallet'],['Metall! Dosen und Deckel.','Metal! Cans and lids.','¡Metal! Latas y tapas.','Metall! Bokser og lokk.'],{find:1});
ent('biowaste','🍌',['der Biomüll','the food waste','la basura orgánica','matavfallet'],['Biomüll! Bananenschalen und Apfelreste.','Food waste! Banana peels and apple cores.','¡Orgánico! Cáscaras de plátano y restos de manzana.','Matavfall! Bananskall og epleskrotter.'],{find:1});
ent('warehouse','🏬',['die Lagerhalle','the warehouse','el almacén','lageret'],null,{find:1});
ent('forklift','🛻',['der Gabelstapler','the forklift','la carretilla elevadora','gaffeltrucken'],['Der Gabelstapler! Er hebt schwere Paletten.','The forklift! It lifts heavy pallets.','¡La carretilla elevadora! Levanta palés pesados.','Gaffeltrucken! Den løfter tunge paller.'],{find:1});
ent('portcrane','🏗️',['der Containerkran','the container crane','la grúa de contenedores','containerkranen'],['Der Containerkran! Er hebt riesige Kisten.','The container crane! It lifts giant boxes.','¡La grúa de contenedores! Levanta cajas gigantes.','Containerkranen! Den løfter kjempestore kasser.'],{find:1});
ent('jail','🚔',['das Gefängnis','the jail','la cárcel','fengselet'],['Das Gefängnis! Hier müssen die Räuber bleiben.','The jail! The robbers have to stay here.','¡La cárcel! Aquí se quedan los ladrones.','Fengselet! Her må tyvene bli.'],{find:1});
ent('robber','🦹',['der Räuber','the robber','el ladrón','tyven'],['Der Räuber! Er hat Bonbons geklaut. Jetzt muss er hierbleiben.','The robber! He stole some sweets. Now he has to stay here.','¡El ladrón! Robó caramelos. Ahora tiene que quedarse aquí.','Tyven! Han har stjålet godteri. Nå må han bli her.'],{find:1});
ent('cell','🔒',['die Zelle','the cell','la celda','cella'],null,{find:1});
ent('guard','👮',['der Wärter','the guard','el guardia','vakta'],['Der Wärter! Er hat alle Schlüssel.','The guard! He has all the keys.','¡El guardia! Tiene todas las llaves.','Vakta! Han har alle nøklene.'],{find:1});
ent('watchtower','🗼',['der Wachturm','the watchtower','la torre de vigilancia','vakttårnet'],['Der Wachturm! Der Wächter mit dem Gewehr passt auf, dass kein Räuber abhaut.','The watchtower! The guard with the rifle makes sure no robber runs away.','¡La torre de vigilancia! El guardia del fusil vigila que ningún ladrón se escape.','Vakttårnet! Vakta med geværet passer på at ingen tyver rømmer.'],{find:1});
ent('weights','🏋️',['die Hantel','the barbell','las pesas','vektstanga'],['Die Räuber machen Sport. Hau ruck, ganz schön schwer!','The robbers are working out. Heave-ho, that is heavy!','Los ladrones hacen ejercicio. ¡Aúpa, cuánto pesa!','Tyvene trener. Hiv og hoi, så tungt!'],{find:1});
ent('kennel','🏠',['die Hundehütte','the kennel','la caseta del perro','hundehuset'],['Die Hundehütte! Hier wohnt der Wachhund. Er fängt jeden Räuber.','The kennel! The guard dog lives here. He catches every robber.','¡La caseta del perro! Aquí vive el perro guardián. Atrapa a todos los ladrones.','Hundehuset! Her bor vakthunden. Han fanger alle tyvene.'],{find:1});
ent('policevan','🚐',['der Polizeibus','the police van','el furgón policial','politibussen'],['Der Polizeibus! Er bringt einen neuen Räuber.','The police van! It brings a new robber.','¡El furgón policial! Trae a un nuevo ladrón.','Politibussen! Den kommer med en ny tyv.'],{find:1});
ent('jailyard','🏀',['der Gefängnishof','the jail yard','el patio de la cárcel','fengselsgården'],['Der Gefängnishof! Hier spielen die Räuber Basketball.','The jail yard! The robbers play basketball here.','¡El patio de la cárcel! Aquí los ladrones juegan al baloncesto.','Fengselsgården! Her spiller tyvene basketball.'],{find:1});
ANI('elephant','🐘',['der Elefant','the elephant','el elefante','elefanten'],['Der Elefant! Törööö! Eigentlich wohnt er im Zirkus.','The elephant! Toot toot! He really lives at the circus.','¡El elefante! ¡Tuuut! En realidad vive en el circo.','Elefanten! Tuuut! Egentlig bor han i sirkuset.']);
K.ENT.elephant.at=[4780,-300,5080,-60];K.ENT.elephant.nofind=1;   // lives behind the warehouse gates; only there when a gate is open
ent('gate','🚪',['das Tor','the gate','la puerta','porten'],null);
ANI('rat','🐀',['die Ratte','the rat','la rata','rotta'],['Die Ratte! Sie sucht Essensreste im Müll.','The rat! It looks for food in the rubbish.','¡La rata! Busca comida en la basura.','Rotta! Den leter etter mat i søppelet.']);
ANI('policedog','🐕‍🦺',['der Polizeihund','the police dog','el perro policía','politihunden'],['Der Polizeihund! Wuff, wuff!','The police dog! Woof, woof!','¡El perro policía! ¡Guau, guau!','Politihunden! Voff, voff!']);
const PCOL=['#FF5A5F','#3CC8F5','#FFC928','#7ED957','#B78CFF'];

/* ---------- sounds ---------- */
const S5={
  horn:()=>{beep(196,0,1.1,'sawtooth',0.08);beep(247,0,1.1,'sawtooth',0.06);},
  weld:()=>{for(let i=0;i<10;i++)setTimeout(()=>noise(0.05,0.15),i*60);swp(2000,3000,0.5,'square',0.03);},
  fire:()=>{noise(1.2,0.2);swp(200,60,1,'sawtooth',0.07);},
  clink:()=>{[2600,3100,2800].forEach((f,i)=>beep(f,i*0.12,0.25,'sine',0.08));},
  rustle:()=>noise(0.4,0.12),
  crunch:()=>{for(let i=0;i<5;i++)setTimeout(()=>noise(0.07,0.18),i*80);},
  clang:()=>{beep(520,0,0.5,'square',0.06);beep(780,0,0.5,'triangle',0.06);},
  splat:()=>{noise(0.2,0.2);swp(300,100,0.2,'sine',0.1);},
  beep:()=>{for(let i=0;i<4;i++)beep(1000,i*0.3,0.15,'square',0.07);},
  keys:()=>{for(let i=0;i<8;i++)beep(3000+Math.random()*1500,i*0.06,0.05,'triangle',0.05);},
  harmonica:()=>{[392,440,494,440,392,330,392].forEach((f,i)=>{beep(f,i*0.22,0.22,'sawtooth',0.04);beep(f*2,i*0.22,0.22,'triangle',0.03);});},
  bounce:()=>{[0,0.3,0.6].forEach(t=>beep(140,t,0.08,'sine',0.15));},
  woof:()=>{[0,0.3].forEach(t=>swp(500,250,0.14,'sawtooth',0.09,t));},
  squeak:()=>{for(let i=0;i<3;i++)beep(3200,i*0.1,0.05,'sine',0.07);},
  alarm:()=>{for(let i=0;i<6;i++){beep(700,i*0.35,0.17,'square',0.05);beep(900,i*0.35+0.17,0.17,'square',0.05);}}};

/* =============================================================
   GROUND
============================================================= */
K.GROUND0.push(()=>{
  if(inV(IX0,-300,IX1,790)){
    rr(IX0,-290,IX1-IX0,1070,26,'#CDD1D8');
    if(ST.zoom>=0.4){g.fillStyle='#BCC1CA';for(let x=IX0+20;x<IX1;x+=60)for(let y=-270;y<770;y+=60)g.fillRect(x,y,58,1.2);}
    rr(4680,-120,44,900,4,'#646B7F');rr(4060,410,1300,44,4,'#646B7F');
    g.fillStyle='rgba(255,255,255,.8)';for(let y=-110;y<770;y+=28)g.fillRect(4700,y,3,14);for(let x=4070;x<5350;x+=28)g.fillRect(x,431,14,3);
    rr(4560,290,104,110,6,'#B9BEC8');g.fillStyle='#FFFFFF';for(let k=0;k<4;k++)g.fillRect(4562,300+k*26,100,2);}
  if(inV(IX0,820,IX1,1710)){
    rr(IX0,830,IX1-IX0,880,26,'#A8D88A');rr(JX0-4,JY0-WH,JX1-JX0+8,JY1-JY0+WH,6,'#C9C3B8');rr(GATE0,JY0-WH,GATE1-GATE0,200,0,'#B5AEA2');
    const [cx,cy,cw,ch]=CT;rr(cx,cy,cw,ch,8,'#D98A5A');g.strokeStyle='#FFFFFF';g.lineWidth=3;g.strokeRect(cx+10,cy+10,cw-20,ch-20);g.beginPath();g.moveTo(cx+cw/2,cy+10);g.lineTo(cx+cw/2,cy+ch-10);g.stroke();
    g.beginPath();g.arc(cx+cw/2,cy+ch/2,30,0,TAU);g.stroke();
    rr(4510,1190,180,120,8,'#7A5A3A');for(let r=0;r<4;r++)for(let c=0;c<6;c++){ell(4528+c*28,1206+r*28,8,4,'#5DB04A');}
    rr(4508,1378,184,96,8,'#4F5568');rr(4570,1530,120,90,8,'#B9D89A');
    rr(GATE0,814,GATE1-GATE0,JY0-WH-814,0,'#646B7F');
    for(const wx of [JX0,JX1]){rr(wx-8,JY0-WH-4,16,JY1-JY0,3,'#9A958C');rr(wx-5,JY0-WH-4,10,JY1-JY0,2,'#BDB7AC');g.strokeStyle='#9AA4B8';g.lineWidth=1.3;
      if(ST.zoom>=0.4)for(let y=JY0-WH;y<JY1-WH;y+=10){g.beginPath();g.arc(wx,y,5.5,0,TAU);g.stroke();}}}
});

/* =============================================================
   INDUSTRY
============================================================= */
/* old brick factory with a sawtooth roof and three chimneys */
S(-130,[4080,-330,4420,-128],()=>{const T=TT(),x=4090,y=-200,w=320,d=70,h=96,base=y+d;
  [[4130],[4210],[4290]].forEach(([cx],k)=>{rr(cx,y-h-110,24,120,[3,3,0,0],'#A8503A');rr(cx-3,y-h-116,30,8,2,'#7A3A2A');for(let j=0;j<4;j++)rr(cx,y-h-90+j*26,24,3,0,'#8A402E');
    if(Math.random()<(fx('works')<5?0.5:0.12))puff(cx+12,y-h-118,{c:'#B9BEC8',r:7,vy:-20,max:3});});
  rr(x+6,base-5,w+6,10,5,'rgba(0,0,0,.15)');rr(x,y-h,w,d,2,'#9AA4B8');
  for(let k=0;k<8;k++){const sx=x+k*40;poly('#B9C1CC',sx,y-h+d,sx,y-h+10,sx+40,y-h+d);poly('#8ED2F4',sx,y-h+10,sx+6,y-h+20,sx+6,y-h+d,sx,y-h+d);}
  rr(x,base-h,w,h,[0,0,3,3],'#B85A3E');g.strokeStyle='rgba(0,0,0,.08)';g.lineWidth=1;g.beginPath();for(let yy=base-h+6;yy<base;yy+=7){g.moveTo(x,yy);g.lineTo(x+w,yy);}g.stroke();
  for(let k=0;k<6;k++)win(x+14+k*50,base-h+30,32,26,'#7A3A2A');sign(x+w/2,base-h+14,110,16,L3(['FABRIK','FACTORY','FÁBRICA','FABRIKK']),'#2B2233','#FFFFFF');
  rr(x+w/2-24,base-30,48,30,[3,3,0,0],'#5A6074');hit('works',x-4,y-h-120,x+w+4,base);});
/* warehouse with a forklift in front */
/* warehouse with three roller gates: tap one and it rolls up, and something unexpected is inside */
const GATES=[0,1,2].map(()=>({t0:-99,kind:''}));let gateN=0,gateBag=[];
const GATE_KINDS=['balloons','dino','teddies','disco','elephant'];
const GATE_SAY={elephant:['Huch! Ein Elefant aus dem Zirkus! Tipp ihn an!','Whoa! An elephant from the circus! Tap it!','¡Anda! ¡Un elefante del circo! ¡Tócalo!','Oi! En elefant fra sirkuset! Trykk på den!'],
  balloons:['Ganz viele Luftballons!','Lots and lots of balloons!','¡Un montón de globos!','Så mange ballonger!'],
  dino:['Hilfe, ein Dinosaurier! Der ist aus dem Dino-Tal ausgebüxt.','Help, a dinosaur! It ran away from Dino Valley.','¡Socorro, un dinosaurio! Se escapó del valle de los dinosaurios.','Hjelp, en dinosaur! Den har rømt fra Dinosaurdalen.'],
  teddies:['Lauter Teddybären! Die kommen in die Spielzeugläden.','Teddy bears! They are going to the toy shops.','¡Ositos de peluche! Van a las jugueterías.','Masse teddybjørner! De skal til lekebutikkene.'],
  disco:['Eine Disko im Lager! Alle tanzen!','A disco in the warehouse! Everybody dance!','¡Una discoteca en el almacén! ¡Todos a bailar!','Disko på lageret! Alle danser!']};
function elephant(x,y,f,trunkUp,step){g.save();g.translate(x,y);g.scale(f,1);const c='#9AA4B8',d='#7E889C';
  [[-14,0],[-6,1],[8,0],[15,1]].forEach(([lx,o],i)=>rr(lx-3.5,-12+((i+step)%2?-1.5:0)*o,7,12,2,i%2?d:c));
  ell(0,-20,22,13,c);circ(-20,-26,11,c);ell(-12,-26,8,10,d);
  g.strokeStyle=c;g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(-28,-24);
  if(trunkUp)g.quadraticCurveTo(-40,-30,-38,-44);else g.quadraticCurveTo(-36,-16,-32,-6);g.stroke();g.lineCap='butt';
  circ(-23,-29,1.6,'#222');poly('#FFFFFF',-26,-20,-31,-19,-27,-17);ln(d,1.6,20,-22,25,-14);g.restore();}
S(-110,[4770,-300,5090,-60],()=>{const T=TT(),x=4780,y=-190,w=300,d=80,h=80,Fy=flatB(x,y,w,d,h,'#7EA0C8','#B9C1CC','#5A7FB0'),base=y+d;
  for(let k=0;k<3;k++){const dx=x+20+k*96,G=GATES[k],tt=T-G.t0,o=tt<0||tt>8?0:tt<1?sm(tt):tt<7?1:1-sm(tt-7),cx=dx+38,dh=h-20;
    if(o>0){rr(dx,Fy+20,76,dh,[3,3,0,0],G.kind==='disco'?'#1A1030':'#2B2F3E');
      g.save();g.beginPath();g.rect(dx,Fy+20,76,dh);g.clip();
      if(G.kind==='disco'){for(let j=0;j<4;j++){const a=T*3+j*1.6,c=['#FF5A8A','#3CC8F5','#FFD23F','#7ED957'][j];g.globalAlpha=0.55;
          poly(c,cx,Fy+26,cx+Math.cos(a)*60-6,base,cx+Math.cos(a)*60+10,base);g.globalAlpha=1;}
        circ(cx,Fy+28,6,'#D9DEE8');LIGHTS.push(cx,Fy+40,50,['#FF5A8A','#3CC8F5','#FFD23F'][Math.floor(T*4)%3]);
        for(let j=0;j<3;j++){const bx=dx+16+j*22,hop=Math.abs(Math.sin(T*8+j))*6;kid(bx,base-2-hop,['#FF5A5F','#3CC8F5','#7ED957'][j],SKIN[j],HAIR[j],1.2);}}
      if(G.kind==='teddies')for(let j=0;j<6;j++){g.font=FONT(18);g.textAlign='center';g.textBaseline='bottom';g.fillText('🧸',dx+12+(j%3)*26,base-(j>2?20:2));}
      if(G.kind==='balloons'&&tt<1.2)for(let j=0;j<5;j++){g.font=FONT(18);g.textAlign='center';g.textBaseline='bottom';g.fillText('🎈',dx+10+j*14,base-4-(j%2)*16);}
      g.restore();}
    if(G.kind==='dino'&&o>0.3){const pk=Math.min(1,(tt-0.6)*1.5)*(tt<6.6?1:Math.max(0,(7-tt)*2.5)),sw=Math.sin(T*3)*3;   // a T-rex head pokes out
      if(pk>0){const hx=cx-6+sw,hy=Fy+20+dh*0.5;g.save();g.translate(hx,hy);g.scale(pk,pk);
        rr(-14,-14,38,24,10,'#5BC06A');rr(-14,4,30,10,4,'#4AA85A');circ(6,-6,4,'#FFFFFF');circ(7,-6,2,'#222');
        for(let j=0;j<5;j++)poly('#FFFFFF',-6+j*6,4,-3+j*6,8,0+j*6,4);g.restore();}}
    rr(dx,Fy+20,76,dh*(1-o),[3,3,0,0],'#E9ECF2');for(let j=0;j<6;j++){const ly=Fy+24+j*9;if(ly<Fy+20+dh*(1-o)-2)rr(dx,ly,76,2,0,'#C9D0DB');}
    if(o>0)rr(dx-2,Fy+18,80,6,2,'#9AA4B8');                                              // the rolled-up shutter
    if(G.kind==='elephant'&&tt>0.8&&tt<7.6){const u=tt<2.6?sm((tt-0.8)/1.8):tt<6?1:1-sm((tt-6)/1.6),ey=base-6+u*46,up=tt>3&&tt<4.6;
      elephant(cx+u*8,ey,1,up,Math.floor(T*4));hit('elephant',cx-36,ey-46,cx+30,ey+2,{moving:1,small:1});
      if(up&&Math.random()<0.5)PARTS.push({x:cx-30,y:ey-48,vx:-20+Math.random()*-40,vy:-60+Math.random()*-40,life:0,max:1.2,k:'drop',r:2.5,c:'#BFE9FF',gr:160});}
    hit('gate',dx,Fy+20,dx+76,base,{small:1,ref:k});}
  sign(x+w/2,Fy+10,110,13,L3(['LAGER','WAREHOUSE','ALMACÉN','LAGER']),'#FFFFFF','#2B3A6B');hit('warehouse',x-4,y-h,x+w+4,base);});
const PALS=[[4820,40],[4860,40],[4820,0]];
S(60,[4800,-20,5200,64],()=>{PALS.forEach(([px,py],k)=>{rr(px-14,py-4,28,4,1,'#B07A4E');rr(px-12,py-22,24,18,2,PCOL[k+1]);});
  rr(5100,0,90,40,4,'#E9ECF2');rr(5180,8,24,32,4,'#E8443A');rr(5186,12,14,10,2,'#8ED2F4');circ(5120,42,7,'#2B2D3A');circ(5190,42,7,'#2B2D3A');});
K.DYN.push(L=>{if(!inV(4780,-40,5200,80))return;const T=TT(),t=fx('forklift'),ph=(T*0.12)%1,go=ph<0.5,u=go?sm(ph*2):sm((1-ph)*2),x=4880+u*180,y=56,lift=t<3?Math.sin(t/3*Math.PI)*22:(go?6:0);
  L.push({y,f:()=>{flip(x,y,go?1:-1,()=>{rr(-16,-20,30,16,4,'#FFC928');rr(-12,-36,18,16,[4,4,0,0],'rgba(0,0,0,0)');ln('#2B2233',2,-12,-20,-12,-38);ln('#2B2233',2,6,-20,6,-38);ln('#2B2233',2,-12,-38,6,-38);
      kid(-3,-18,'#FF8A3D',SKIN[1],HAIR[0],0.9);rr(14,-40,4,36,1,'#5A6074');rr(14,-8-lift,22,3,1,'#5A6074');if(go||t<3)rr(18,-26-lift,20,18,2,PCOL[2]);
      circ(-10,-4,6,'#2B2D3A');circ(8,-4,5,'#2B2D3A');circ(-12,-30,0,'#000');});
    if(Math.sin(T*6)>0)LIGHTS.push(x-6,y-40,20,'#FF9A2A');hit('forklift',x-22,y-46,x+40,y+2,{moving:1,small:1});}});});
/* car factory: open front, robots weld car bodies on the line, finished cars roll into the car park */
const CARC=['#FF5A5F','#3CC8F5','#7ED957','#FFC928','#B78CFF'];
function carShell(x,y,stage,c){const L=34,H=16;
  if(stage===0){rr(x-L/2,y-H*0.5,L,H*0.35,2,'#9AA4B8');ln('#7E889C',2,x-L*0.3,y-H*0.5,x-L*0.15,y-H);ln('#7E889C',2,x+L*0.2,y-H*0.5,x+L*0.1,y-H);ln('#7E889C',2,x-L*0.15,y-H,x+L*0.1,y-H);return;}
  const col=stage===1?'#C9CED8':c;rr(x-L/2,y-H*0.62,L,H*0.5,[5,7,4,4],col);rr(x-L*0.28,y-H,L*0.52,H*0.45,[6,6,0,0],col);
  if(stage>=2){rr(x-L*0.22,y-H*0.92,L*0.18,H*0.32,2,'#BFE6FA');rr(x,y-H*0.92,L*0.18,H*0.32,2,'#BFE6FA');wheel(x-L*0.3,y-H*0.13,H*0.2,0);wheel(x+L*0.3,y-H*0.13,H*0.2,0);}}
function robotArm(x,y,a,ph){g.lineCap='round';rr(x-10,y-8,20,8,2,'#5A6074');const s1=-1.9+Math.sin(ph)*0.35,s2=0.9+Math.cos(ph*1.3)*0.4;
  const ex=x+Math.cos(s1)*26,ey=y-8+Math.sin(s1)*26,hx=ex+Math.cos(s1+s2)*22,hy=ey+Math.sin(s1+s2)*22;
  ln('#F2862A',8,x,y-8,ex,ey);ln('#F2862A',6,ex,ey,hx,hy);circ(x,y-8,5,'#3A3F52');circ(ex,ey,4,'#3A3F52');circ(hx,hy,3,'#3A3F52');g.lineCap='butt';return [hx,hy];}
const LOT=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)LOT.push([4580+c*34,322+r*26,CARC[(r*3+c)%5]]);let lotN=5;
S(272,[4080,90,4560,274],()=>{const T=TT(),t=fx('carfactory'),spd=t<5?50:18,x=4090,y=180,w=440,d=90,h=140,Ye=y+d-h,base=y+d;
  rr(x+6,base-5,w+8,10,5,'rgba(0,0,0,.15)');rr(x,y-h,w,d,4,'#B9C1CC');for(let k=0;k<5;k++)rr(x+30+k*80,y-h+20,50,30,3,'#8ED2F4');
  rr(x,Ye,w,h,[0,0,4,4],'#E9ECF2');rr(x,Ye,w,8,0,'#3B7DE2');sign(x+w/2,Ye+22,160,18,L3(['AUTOFABRIK','CAR FACTORY','FÁBRICA DE COCHES','BILFABRIKK']),'#3B7DE2','#FFFFFF');
  const ix=x+16,iy=Ye+38,iw=w-32,ih=h-46;rr(ix-4,iy-4,iw+8,ih+8,8,'#7E889C');rr(ix,iy,iw,ih,6,'#F4F0E6');
  g.save();g.beginPath();g.rect(ix,iy,iw,ih);g.clip();
  for(let k=0;k<5;k++)rr(ix+10+k*84,iy+6,60,18,3,'#E3DFD3');for(let k=0;k<4;k++)circ(ix+50+k*96,iy+12,5,'#FFE680');
  const by=iy+ih-14;rr(ix,by,iw,10,3,'#4F5568');for(let k=0;k<iw;k+=16)circ(ix+8+((k+T*spd)%iw),by+5,2,'#7E889C');
  for(let k=0;k<6;k++){const px=ix+((k*72+T*spd)%(iw+60))-30,stage=px<ix+iw*0.3?0:px<ix+iw*0.6?1:px<ix+iw*0.8?2:3;carShell(px,by,stage,CARC[k%5]);}
  [[ix+iw*0.3],[ix+iw*0.55],[ix+iw*0.78]].forEach(([rx],k)=>{const [hx,hy]=robotArm(rx,iy+34,0,T*(t<5?6:3)+k*2);
    if(Math.sin(T*(t<5?6:3)+k*2)>0.3){for(let s=0;s<2;s++)PARTS.push({x:hx,y:hy,vx:rnd(-40,40),vy:rnd(-40,10),life:0,max:0.4,k:'drop',r:2.6,c:'#FFE14D',gr:150});LIGHTS.push(hx,hy,24,'#FFE680');}});
  kid(ix+iw*0.15,by-1,'#3B7DE2',SKIN[0],HAIR[1],1.4);rr(ix+iw*0.15-5,by-26,10,4,2,'#FFC928');kid(ix+iw*0.92,by-1,'#3B7DE2',SKIN[2],HAIR[0],1.4);rr(ix+iw*0.92-5,by-26,10,4,2,'#FFC928');
  g.restore();rr(x+w-2,base-34,20,34,2,'#5A6074');
  hit('carfactory',x-4,y-h,x+w+4,base);hit('robot',ix+iw*0.2,iy,ix+iw*0.9,iy+60,{small:1});});
S(400,[4560,300,4670,404],()=>{LOT.forEach(([cx,cy,c],k)=>{if(k>=lotN)return;g.save();g.translate(cx,cy+12);ell(0,1,16,3,'rgba(0,0,0,.2)');
  rr(-17,-10,34,8,[5,7,4,4],c);rr(-9,-16,18,7,[6,6,0,0],c);rr(-7,-15,6,5,2,'#BFE6FA');rr(1,-15,6,5,2,'#BFE6FA');circ(-10,-2,3,'#2B2D3A');circ(10,-2,3,'#2B2D3A');g.restore();});
  hit('carfactory',4560,300,4670,404);});
/* waste incinerator: grab crane over the bunker, fire, tall chimney */
S(352,[4770,10,5200,354],()=>{const T=TT(),t=fx('incinerator'),hot=t<4?1:0,x=4780,y=260,w=300,d=90,h=124,Ye=y+d-h,base=y+d;
  const cx=5150;rr(cx-14,base-330,28,330,[3,3,0,0],'#C9CED8');for(let k=0;k<3;k++)rr(cx-14,base-320+k*16,28,8,0,k%2?'#C9CED8':'#E8443A');
  if(Math.random()<(hot?0.6:0.2))puff(cx,base-336,{c:'#E9ECF2',r:8,vy:-22,max:3.4});
  rr(x+6,base-5,w+6,10,5,'rgba(0,0,0,.15)');rr(x,y-h,w,d,4,'#9AA4B8');rr(x,Ye,w,h,[0,0,4,4],'#5F7A6A');
  sign(x+w/2,Ye+16,180,17,L3(['MÜLLVERBRENNUNG','INCINERATOR','INCINERADORA','FORBRENNING']),'#FFFFFF','#2E5A40');
  const ix=x+14,iy=Ye+34,iw=w-28,ih=h-42;rr(ix-4,iy-4,iw+8,ih+8,8,'#3A4A40');rr(ix,iy,iw,ih,6,'#E9E2D0');
  g.save();g.beginPath();g.rect(ix,iy,iw,ih);g.clip();
  rr(ix,iy+ih-34,iw*0.62,34,0,'#8A7A6A');const TR=['#7ED957','#FF5A5F','#3CC8F5','#FFC928','#9A6440','#B78CFF'];for(let k=0;k<26;k++)ell(ix+8+(k*37)%(iw*0.6),iy+ih-26+((k*13)%22),7,5,TR[k%6],k);
  const fx0=ix+iw*0.68;rr(fx0,iy+ih-40,iw*0.32,40,0,'#3A2A2A');for(let k=0;k<6;k++){const fl=Math.sin(T*14+k)*5,hh=(18+(k%3)*8)*(hot?1.6:1);
    poly(['#FF5A2A','#FF9A2A','#FFE14D'][k%3],fx0+6+k*13,iy+ih,fx0+12+k*13+fl,iy+ih-hh,fx0+18+k*13,iy+ih);}LIGHTS.push(fx0+40,iy+ih-20,hot?140:80,'#FF7A2A');
  const cy0=iy+8,ph=(T*(hot?0.5:0.2))%1,cxp=ix+iw*(ph<0.5?0.15+ph*1.2:0.75-(ph-0.5)*1.2),drop=Math.abs(Math.sin(ph*TAU))*24;
  rr(ix,cy0-4,iw,6,1,'#5A6074');rr(cxp-10,cy0,20,8,2,'#FFC928');ln('#3A3F52',1.4,cxp,cy0+8,cxp,cy0+20+drop);
  const open=ph<0.5?(ph>0.4?1:0):(ph>0.9?1:0);poly('#7E889C',cxp-12,cy0+20+drop,cxp-2,cy0+18+drop,cxp-2,cy0+32+drop+open*4,cxp-14+open*-6,cy0+30+drop);poly('#7E889C',cxp+12,cy0+20+drop,cxp+2,cy0+18+drop,cxp+2,cy0+32+drop+open*4,cxp+14+open*6,cy0+30+drop);
  if(ph<0.5){ell(cxp,cy0+28+drop,7,5,'#7ED957');}
  g.restore();rr(x+20,base-28,60,28,[3,3,0,0],'#3A4A40');
  hit('incinerator',x-4,y-h-10,cx+16,base);hit('trash',ix,iy+ih-40,ix+iw*0.62,iy+ih,{small:1});});
/* container crane over a stack of boxes */
S(740,[4760,470,5360,744],()=>{const T=TT(),t=fx('portcrane'),x0=4800,x1=5320;
  for(let r=0;r<3;r++)for(let c=0;c<6;c++){if((r+c)%5===4)continue;const cx=x0+40+c*72,cy=700-r*24;rr(cx,cy-22,66,22,2,PCOL[(r+c*2)%5]);g.fillStyle='rgba(0,0,0,.15)';for(let k=1;k<6;k++)g.fillRect(cx+k*11,cy-22,1.5,22);}
  const ph=(T*(t<5?0.3:0.1))%1,u=ph<0.5?ph*2:2-ph*2,tx=x0+60+u*360,lift=Math.abs(Math.sin(ph*TAU*2))*40;
  [[x0],[x1-20]].forEach(([lx])=>{rr(lx,520,14,224,2,'#FFC928');ln('#E0A21A',2,lx,560,lx+14,600);ln('#E0A21A',2,lx+14,560,lx,600);});
  rr(x0,510,x1-x0,16,2,'#FFC928');rr(tx-14,504,28,24,2,'#E0A21A');ln('#3A3F52',1.4,tx-6,528,tx-6,580+lift*0);ln('#3A3F52',1.4,tx+6,528,tx+6,580);
  rr(tx-34,580-lift,68,22,2,PCOL[Math.floor(T*0.1)%5]);rr(tx-34,576-lift,68,5,1,'#5A6074');
  hit('portcrane',x0,500,x1,744);});
/* recycling containers */
const BINS=[['glass','#3E9A45','🍾',['GLAS','GLASS','VIDRIO','GLASS']],['paper','#3B7DE2','📦',['PAPIER','PAPER','PAPEL','PAPIR']],['plastic','#FFC928','🥤',['PLASTIK','PLASTIC','PLÁSTICO','PLAST']],
  ['metal','#9AA4B8','🥫',['METALL','METAL','METAL','METALL']],['biowaste','#8A5A3B','🍌',['BIO','FOOD','ORGÁNICO','MATAVFALL']]];
BINS.forEach(([id,c,ic,lab],k)=>{const x=4110+k*104,y=700;S(y,[x-6,y-110,x+96,y+4],()=>{const T=TT(),t=fx(id),lid=t<1.5?Math.sin(t/1.5*Math.PI)*0.9:0;
  rr(x+4,y-4,92,8,4,'rgba(0,0,0,.15)');rr(x,y-70,90,70,[4,4,6,6],c);rr(x,y-70,90,6,2,shade(c,-0.2));
  g.save();g.translate(x,y-70);g.rotate(-lid);rr(-2,-8,94,10,4,shade(c,-0.25));g.restore();
  circ(x+45,y-40,17,'#FFFFFF');g.font='22px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ic,x+45,y-39);
  sign(x+45,y-12,74,13,L3(lab),'#FFFFFF','#2B2233');
  if(t<1.5&&Math.random()<0.3)PARTS.push({x:x+45,y:y-90,vx:rnd(-10,10),vy:rnd(20,40),life:0,max:0.8,k:'emoji',t:ic,r:14,gr:120});
  hit(id,x,y-80,x+90,y);});});
S(704,[4108,470,4640,706],()=>{sign(4370,500,220,22,L3(['WERTSTOFFHOF','RECYCLING CENTRE','PUNTO LIMPIO','GJENVINNING']),'#3E9A45','#FFFFFF');rr(4366,510,6,24,1,'#5A6074');hit('recycling',4100,480,4640,540);});
/* a rat by the bins */
S(720,[4620,690,4660,722],()=>{const T=TT(),t=fx('rat'),out=t<4||(T%6)<3.5,x=4640;
  if(out){const dx=t<4?Math.sin(t*3)*14:0;g.save();g.translate(x+dx,716);ell(0,-4,8,5,'#8E8A9E');circ(7,-7,4,'#8E8A9E');circ(6,-11,2.2,'#C9A6B6');circ(9,-8,0.9,'#222');circ(11,-6,0.8,'#E89AA8');
    g.strokeStyle='#C9A6B6';g.lineWidth=1.2;g.beginPath();g.moveTo(-8,-3);g.quadraticCurveTo(-16,-10,-20,-2);g.stroke();g.restore();}
  hit('rat',x-24,700,x+24,722,{small:1});});
/* garbage truck going back and forth on the works road */
const GT={x:4200,d:1};
K.UPDATE.push(dt=>{const v=fx('garbagetruck')<4?120:45;GT.x+=GT.d*v*dt;if(GT.x>5280){GT.x=5280;GT.d=-1;}if(GT.x<4120){GT.x=4120;GT.d=1;}});
K.DYN.push(L=>{const x=GT.x,y=446;if(!inV(x-60,y-60,x+60,y+10))return;L.push({y,f:()=>{const T=TT(),t=fx('garbagetruck'),tip=t<3?Math.sin(t/3*Math.PI)*0.5:0;
  flip(x,y,GT.d,()=>{ell(0,1,34,4,'rgba(0,0,0,.2)');g.save();g.translate(-30,-10);g.rotate(-tip);rr(0,-28,46,28,4,'#E0661A');for(let k=0;k<3;k++)rr(4+k*14,-24,10,20,2,'#F2862A');g.restore();
    rr(16,-30,20,26,[3,8,3,3],'#E0661A');rr(22,-26,10,10,2,'#BFE6FA');rr(-30,-8,66,5,1,'#3A3F52');
    wheel(-20,-4,6,x/6);wheel(26,-4,6,x/6);circ(0,-34,3,Math.sin(T*8)>0?'#FFC928':'#B89A3A');rr(-32,-12,6,10,1,'#FFFFFF');kid(-34,-2,'#FF8A3D',SKIN[2],HAIR[1],0.9);});
  if(tip>0.2&&Math.random()<0.3)PARTS.push({x:x-GT.d*36,y:y-20,vx:-GT.d*rnd(10,40),vy:rnd(-30,0),life:0,max:0.8,k:'drop',r:5,c:PCOL[Math.random()*5|0],gr:200});
  hit('garbagetruck',x-36,y-42,x+38,y+2,{moving:1,small:1});}});});
S(780,[4060,760,5370,790],()=>{rr(4060,770,1310,6,2,'#9AA4B8');for(let x=4060;x<5370;x+=40)rr(x,756,3,22,1,'#9AA4B8');hit('industry',4060,-280,5370,770);});

/* =============================================================
   JAIL (the west half of the block south of the road; the army base
   next to it is in js/city-army.js). A high wall with razor wire,
   six watchtowers with armed guards and searchlights, a cell block you
   can look into, and a yard. Tap a robber and he tries to escape: the
   alarm goes off, the searchlights find him, the guards shoot, and the
   guard and the dog bring him back. The wall is much too high anyway.
============================================================= */
const JX0=4140,JX1=4710,JY0=890,JY1=1660,WH=46;   // the wall all round, and how high it is
const GATE0=4160,GATE1=4240,VX=4200;            // the gate in the north wall, where the police van drives in
function razor(x0,y0,x1){g.strokeStyle='#9AA4B8';g.lineWidth=1.3;for(let x=x0;x<x1;x+=10){g.beginPath();g.arc(x,y0,5.5,0,TAU);g.stroke();}ln('#5A6074',1,x0,y0,x1,y0);}
function wallFace(x0,x1,y){rr(x0,y-WH,x1-x0,WH,0,'#BDB7AC');g.fillStyle='rgba(0,0,0,.07)';for(let x=x0+40;x<x1;x+=40)g.fillRect(x,y-WH,2,WH);for(let yy=y-WH+12;yy<y;yy+=12)g.fillRect(x0,yy,x1-x0,1);
  rr(x0,y-WH-4,x1-x0,7,2,'#9A958C');razor(x0,y-WH-10,x1);}
/* the north wall with the gate, the guard booth and the sign */
S(JY0,[JX0-20,JY0-WH-50,JX1+20,JY0+4],()=>{wallFace(JX0,GATE0,JY0);wallFace(GATE1,JX1,JY0);
  const t=fx('policevan'),open=t<8?Math.min(1,t*2)*(t>7?(8-t):1):0;g.save();g.beginPath();g.rect(GATE0,JY0-WH-6,GATE1-GATE0,WH+6);g.clip();
  rr(GATE0+open*72,JY0-WH,80,WH,2,'#7E889C');g.strokeStyle='#5A6074';g.lineWidth=2.4;g.beginPath();for(let k=0;k<9;k++){g.moveTo(GATE0+4+open*72+k*9,JY0-WH);g.lineTo(GATE0+4+open*72+k*9,JY0);}g.stroke();g.restore();
  rr(GATE1+6,JY0-WH-30,42,30,3,'#E9ECF2');rr(GATE1+12,JY0-WH-24,30,12,2,'#8ED2F4');circ(GATE1+27,JY0-WH-18,4,SKIN[1]);rr(GATE1+6,JY0-WH-34,42,6,2,'#2F5FD0');
  sign(4470,JY0-WH-22,130,18,L3(['GEFÄNGNIS','JAIL','CÁRCEL','FENGSEL']),'#2F5FD0','#FFFFFF');rr(4466,JY0-WH-12,6,12,1,'#5A6074');
  hit('jail',JX0,JY0-WH-36,JX1,JY0);});
S(JY1,[JX0-20,JY1-WH-20,JX1+20,JY1+6],()=>{wallFace(JX0,JX1,JY1);});
/* ---------- the people: robbers, guards and the guard dog ---------- */
function robber(x,y,pose,s,T,i){s=s||1;
  if(pose==='sleep'){g.save();g.translate(x,y);rr(-14*s,-6*s,28*s,6*s,2,'#F2EDE4');for(let k=0;k<4;k++)rr(-12*s+k*7*s,-6*s,3.5*s,6*s,0,'#2B2233');circ(16*s,-5*s,5*s,SKIN[(i+1)%4]);
    rr(12*s,-7*s,9*s,3*s,1,'#2B2233');g.restore();if(Math.random()<0.01)textP(x+20,y-14,'z','#FFFFFF',10);return;}
  const push=pose==='push'?Math.abs(Math.sin(T*4))*5:0,wave=pose==='wave',run=pose==='run',k=run?Math.sin(T*18):0,sk=SKIN[(i+1)%4];
  g.save();g.translate(x,y+push);
  if(run){ln(sk,2.4*s,-5*s,-13*s,-9*s-k*4*s,-6*s);ln(sk,2.4*s,5*s,-13*s,9*s+k*4*s,-6*s);}
  if(pose==='climb'){const a=Math.sin(T*9)*2*s;rr(-8*s,-36*s+a,3*s,14*s,1.5*s,sk);rr(5*s,-36*s-a,3*s,14*s,1.5*s,sk);}
  rr(-6*s,-16*s,12*s,15*s,3*s,'#F2EDE4');for(let j=0;j<4;j++)rr(-6*s,-15*s+j*4*s,12*s,2*s,0,'#2B2233');
  rr(-5*s+k*2*s,-2*s,4*s,4*s,1,'#2B2233');rr(1*s-k*2*s,-2*s,4*s,4*s,1,'#2B2233');circ(0,-22*s,6*s,sk);
  rr(-6.4*s,-25*s,12.8*s,4*s,2*s,'#2B2233');circ(-2.4*s,-23*s,1.1*s,'#FFFFFF');circ(2.4*s,-23*s,1.1*s,'#FFFFFF');circ(-2.4*s,-23*s,0.6*s,'#222');circ(2.4*s,-23*s,0.6*s,'#222');
  g.fillStyle=HAIR[i%4];g.beginPath();g.arc(0,-24*s,6*s,Math.PI,TAU);g.fill();
  if(pose==='harmonica'){rr(-4*s,-19*s,8*s,3*s,1,'#9AA4B8');if(Math.random()<0.03)textP(x+10,y-30,'♪','#FFFFFF',12);}
  if(wave){g.save();g.translate(5*s,-14*s);g.rotate(-2.2+Math.sin(T*10)*0.4);rr(-1.5*s,0,3*s,10*s,1.5*s,sk);g.restore();}
  if(pose==='read'){rr(-7*s,-14*s,14*s,9*s,1,'#FF8A3D');ln('#FFFFFF',1,0,-14*s,0,-5*s);}
  if(pose==='lift'){const up=fx('weights')<3?Math.abs(Math.sin(T*5)):(Math.sin(T*1.6)+1)/2,by=-30*s-up*10*s;   // a barbell over his head
    ln(sk,2.4*s,-5*s,-14*s,-11*s,by);ln(sk,2.4*s,5*s,-14*s,11*s,by);ln('#5A6074',2*s,-20*s,by,20*s,by);rr(-24*s,by-6*s,5*s,12*s,1,'#2B2D3A');rr(19*s,by-6*s,5*s,12*s,1,'#2B2D3A');}
  g.restore();}
function guardFig(x,y,s,run,T){const b=run?Math.abs(Math.sin(T*16))*3:0;g.save();g.translate(x,y-b);kid(0,0,'#2F5FD0',SKIN[2],'#2B2233',s);
  rr(-4.7*s,-17.3*s,9.4*s,2.7*s,1.3*s,'#1E3F8A');rr(-3.3*s,-20*s,6.6*s,3.3*s,1.3*s,'#1E3F8A');circ(4*s,-5.3*s,1.6*s,'#FFC928');
  if(run){const k=Math.sin(T*16)*2*s;rr(-3*s+k,-1*s,2.4*s,3*s,1,'#1E3F8A');rr(0.6*s-k,-1*s,2.4*s,3*s,1,'#1E3F8A');}g.restore();}
function dogFig(x,y,f,s,bark,T,run){g.save();g.translate(x,y-(run?Math.abs(Math.sin(T*16))*3:0));g.scale(f*s,s);ell(0,1,14,3,'rgba(0,0,0,.15)');
  [-8,-4,5,9].forEach((lx,j)=>rr(lx-1.4+(run?Math.sin(T*16+j*1.6)*2:0),-10,2.8,10,1,'#5A3A2A'));ell(0,-13,12,6,'#8A5A3B');ell(-4,-15,6,4,'#3A2A20');
  ln('#8A5A3B',2.4,-11,-14,-16,-20+Math.sin(T*8)*3);g.save();g.translate(11,-19);circ(0,0,6,'#8A5A3B');ell(6,2,5,3.4,'#8A5A3B');circ(10,1,1.4,'#222');circ(1,-1.6,1,'#222');
  poly('#3A2A20',-4,-3,-2,-11,2,-4);if(bark)ell(8,5,3,2,'#5A2A2A');g.restore();rr(-2,-18,10,3,1,'#2F5FD0');g.restore();}
const gun=()=>{noise(0.07,0.32);swp(900,120,0.12,'square',0.05);};
/* ---------- the escape ---------- */
const BX=4260,BW=440,BY=1040,BD=92,BH=176,BYe=BY+BD-BH,BIX=BX+14,BIY=BYe+36,BIW=BW-28,BIH=BH-44,CW=BIW/4,FH=BIH/2;   // the cell block
const cellXY=i=>[BIX+(i%4)*CW+CW/2,BIY+(i>>2)*FH+FH-4];
const YARD=BY+BD+18,KEN=[4620,1600];             // where he lands when he jumps out of the block; the dog kennel
const ESC={t:-1,i:-1,sx:0,tx:0,said:0,shot:0};
const ESC_SAY=['Alarm! Der Räuber haut ab! Schnell, haltet ihn!','Alarm! The robber is escaping! Quick, stop him!','¡Alarma! ¡El ladrón se escapa! ¡Rápido, que no se vaya!','Alarm! Tyven rømmer! Fort, stopp ham!'];
const CAUGHT=['Erwischt! Die Mauer ist viel zu hoch. Zurück in die Zelle!','Caught! The wall is much too high. Back to your cell!','¡Atrapado! El muro es demasiado alto. ¡De vuelta a la celda!','Tatt! Muren er altfor høy. Tilbake i cella!'];
const STOP=['Halt! Stehen bleiben!','Stop! Stay right there!','¡Alto! ¡Quieto ahí!','Stopp! Stå stille!'];
const ESC_END=14.6;
function escPos(){const t=ESC.t,[cx,cy]=cellXY(ESC.i),wy=JY1-WH-6;
  if(t<0.6)return {x:cx,y:cy,p:'stand',hide:1};
  if(t<1.2){const u=(t-0.6)/0.6;return {x:cx,y:cy+(YARD-cy)*u-Math.sin(u*Math.PI)*26,p:'run'};}
  if(t<6.2){const u=(t-1.2)/5;return {x:ESC.sx+(ESC.tx-ESC.sx)*sm(u)+Math.sin(u*Math.PI*4)*46*(1-u),y:YARD+(wy-YARD)*u,p:'run'};}
  if(t<8.6)return {x:ESC.tx,y:wy-Math.abs(Math.sin((t-6.2)*2.6))*24,p:'climb'};
  if(t<9.2)return {x:ESC.tx,y:wy,p:'wave'};
  if(t<13.2){const u=sm((t-9.2)/4);return {x:ESC.tx+(ESC.sx-ESC.tx)*u,y:wy+(YARD-wy)*u,p:'run'};}
  if(t<13.8){const u=(t-13.2)/0.6;return {x:cx,y:YARD+(cy-YARD)*u-Math.sin(u*Math.PI)*26,p:'run'};}
  return {x:cx,y:cy,p:'stand',hide:1};}
function guardPos(){const t=ESC.t,wy=JY1-WH-6,gx0=VX+60,gy0=YARD-4;
  if(t<5.2||t>13.2)return null;
  if(t<8.4){const u=sm((t-5.2)/3.2);return {x:gx0+(ESC.tx-24-gx0)*u,y:gy0+(wy-gy0)*u,run:1};}
  if(t<9.2)return {x:ESC.tx-24,y:wy,run:0};
  const u=sm((t-9.2)/4);return {x:ESC.tx-24+(gx0-ESC.tx+24)*u,y:wy+(gy0-wy)*u,run:1};}
function dogPos(){const t=ESC.t,wy=JY1-WH-2;
  if(t<5.6||t>12.6)return null;
  if(t<8)  {const u=sm((t-5.6)/2.4);return {x:KEN[0]+(ESC.tx+26-KEN[0])*u,y:KEN[1]+(wy-KEN[1])*u,f:ESC.tx+26<KEN[0]?-1:1,run:1};}
  if(t<9.6)return {x:ESC.tx+26+Math.sin(t*6)*6,y:wy,f:-1,run:0,bark:1};
  const u=sm((t-9.6)/3);return {x:ESC.tx+26+(KEN[0]-ESC.tx-26)*u,y:wy+(KEN[1]-wy)*u,f:KEN[0]>ESC.tx?1:-1,run:1};}
function startEscape(i){if(ESC.t>=0||typeof i!=='number')return false;const [cx]=cellXY(i);
  Object.assign(ESC,{t:0,i,sx:cx,tx:JX0+60+Math.random()*(JX1-JX0-120),said:0,shot:0});S5.alarm();later(2.2,S5.alarm);return true;}
K.UPDATE.push(dt=>{if(ESC.t<0)return;ESC.t+=dt;const t=ESC.t;
  if(t>1.4&&t<8.6&&t>ESC.shot){ESC.shot=t+0.3+Math.random()*0.35;const p=escPos();let best=0,bd=1e9;
    TW.forEach((w,k)=>{const d=Math.hypot(w[0]-p.x,w[1]-p.y)+Math.random()*200;if(d<bd){bd=d;best=k;}});
    TWS[best]=TT();gun();const mx=p.x+(Math.random()<0.5?-1:1)*(16+Math.random()*24),my=p.y+rnd(-6,8);
    burst(mx,my,'drop',6,'#A89F90',0.45);if(Math.random()<0.45)textP(TW[best][0],TW[best][1]-190,'PENG!','#FFE14D',15);}
  if(t>8.6&&!ESC.said){ESC.said=1;textP(ESC.tx,JY1-120,L3(['Erwischt!','Caught!','¡Atrapado!','Tatt!']),'#FFFFFF',16);if(typeof say==='function')say(L3(CAUGHT));act('policedog');S5.woof();}
  if(t>ESC_END)ESC.t=-1;});
K.DYN.push(L=>{if(ESC.t<0||!inV(JX0,BYe-60,JX1,JY1+10))return;const T=TT(),p=escPos(),gp=guardPos(),dp=dogPos();
  if(!p.hide)L.push({y:p.y,f:()=>{robber(p.x,p.y,p.p,1.4,T,ESC.i);hit('robber',p.x-14,p.y-44,p.x+14,p.y+2,{moving:1,small:1,ref:'run'});}});
  if(gp)L.push({y:gp.y,f:()=>{guardFig(gp.x,gp.y,1.5,gp.run,T);hit('guard',gp.x-12,gp.y-34,gp.x+12,gp.y+2,{moving:1,small:1});}});
  if(dp)L.push({y:dp.y,f:()=>{dogFig(dp.x,dp.y,dp.f,1.2,dp.bark&&Math.sin(T*12)>0,T,dp.run);if(dp.bark&&Math.random()<0.012)textP(dp.x,dp.y-34,'Wuff!','#FFFFFF',12);
    hit('policedog',dp.x-20,dp.y-30,dp.x+20,dp.y+2,{moving:1,small:1});}});});
/* ---------- six watchtowers: a guard with a rifle and a searchlight in each ---------- */
const TW=[[JX0,JY0],[JX1,JY0],[JX0,(JY0+JY1)/2],[JX1,(JY0+JY1)/2],[JX0,JY1],[JX1,JY1]],TWS=TW.map(()=>-99);
TW.forEach(([wx,wy],i)=>S(wy+3,[wx-34,wy-190,wx+34,wy+4],()=>{const T=TT(),t=fx('watchtower'),esc=ESC.t>1&&ESC.t<9.2,p=esc?escPos():null,cy=wy-150;
  ln('#6E7890',5,wx-17,wy,wx-12,wy-118);ln('#6E7890',5,wx+17,wy,wx+12,wy-118);for(let k=0;k<3;k++){const y0=wy-k*38;ln('#6E7890',2,wx-16,y0-4,wx+14,y0-36);ln('#6E7890',2,wx+16,y0-4,wx-14,y0-36);}
  rr(wx-26,wy-122,52,6,2,'#5A6074');rr(wx-24,cy,48,30,3,'#E9ECF2');rr(wx-20,cy+5,40,13,2,'#8ED2F4');
  // the guard, and his rifle pointing at the runaway (or up in the air)
  const gx=wx+(p?(p.x>wx?5:-5):Math.sin(T*0.7+i)*6);circ(gx,cy+11,5,SKIN[(i+2)%4]);rr(gx-6,cy+4,12,5,2.5,'#2F4A2A');rr(gx-5,cy+16,10,6,2,'#2F5FD0');
  const shot=T-TWS[i]<0.12||(t<0.8&&Math.sin(t*20+i)>0.85),a=p?Math.atan2(p.y-20-(cy+14),p.x-gx):(t<3?-Math.PI/2+0.3*(i%2?1:-1):(i%2?-0.6:-2.55));
  const bx=gx+Math.cos(a)*26,by=cy+14+Math.sin(a)*26;ln('#2B2D3A',3,gx,cy+14,bx,by);
  if(shot){star(bx,by,7,'#FFE14D');circ(bx,by,3,'#FFFFFF');LIGHTS.push(bx,by,40,'#FFE680');if(p&&T-TWS[i]<0.06)ln('rgba(255,236,140,.8)',1.4,bx,by,bx+Math.cos(a)*120,by+Math.sin(a)*120);}
  rr(wx-24,cy+22,48,8,2,'#C9CED8');poly('#4F5568',wx-30,cy,wx,cy-20,wx+30,cy);
  // searchlight on the roof
  const sa=T*(t<4?2:0.6)+i*1.6,lx=wx+12,ly=cy-12;circ(lx,ly,5,'#FFF6C8');rr(lx-6,ly+2,12,4,1,'#5A6074');
  const tx=p?p.x:(JX0+JX1)/2+Math.cos(sa)*230,ty=p?p.y-10:1280+Math.sin(sa*0.8)*260;
  g.save();g.globalAlpha=0.06+0.4*ST.NIGHT+(t<4||p?0.16:0);g.fillStyle='#FFF6C8';g.beginPath();g.moveTo(lx,ly);g.lineTo(tx-34,ty);g.lineTo(tx+34,ty+14);g.closePath();g.fill();
  ell(tx,ty+7,38,14,'#FFF6C8');g.restore();
  LIGHTS.push(lx,ly,40,'#FFF6C8');if(p)LIGHTS.push(tx,ty,60,'#FFF6C8');hit('watchtower',wx-28,wy-172,wx+28,wy);}));
/* cell block, open front: two floors of cells */
const POSES=['sleep','read','harmonica','push','wave','read','sleep','wave'];
const CELL={open:-1};
/* every prisoner has his own story (cell number → what he did), matching what he does in his cell */
const CRIMES=[
  ['Psst, er schläft! Er hat im Kaufhaus alle Kopfkissen geklaut.','Shh, he is asleep! He stole all the pillows from the shop.','¡Shh, está dormido! Robó todas las almohadas de la tienda.','Hysj, han sover! Han stjal alle putene fra butikken.'],
  ['Er hat alle Bücher aus der Bücherei mitgenommen und nie zurückgebracht. Jetzt liest er sie hier.','He took all the books from the library and never brought them back. Now he reads them here.','Se llevó todos los libros de la biblioteca y nunca los devolvió. Ahora los lee aquí.','Han tok alle bøkene fra biblioteket og leverte dem aldri tilbake. Nå leser han dem her.'],
  ['Er hat dem Straßenmusiker die Mundharmonika geklaut. Jetzt spielt er traurige Lieder.','He stole the street musician’s harmonica. Now he plays sad songs.','Le robó la armónica al músico de la calle. Ahora toca canciones tristes.','Han stjal munnspillet til gatemusikanten. Nå spiller han triste sanger.'],
  ['Er wollte ein Dino-Ei aus dem Dino-Tal stehlen! Jetzt macht er Liegestütze.','He tried to steal a dinosaur egg from Dino Valley! Now he does push-ups.','¡Quiso robar un huevo del valle de los dinosaurios! Ahora hace flexiones.','Han prøvde å stjele et dinoegg fra Dinosaurdalen! Nå tar han armhevinger.'],
  ['Er hat die Krone aus der Burg geklaut! Der König war sehr böse.','He stole the crown from the castle! The king was very cross.','¡Robó la corona del castillo! El rey se enfadó mucho.','Han stjal kronen fra slottet! Kongen ble veldig sint.'],
  ['Er hat ein Geschenk vom Schlitten des Weihnachtsmanns geklaut. Er sagt: Es tut mir leid!','He took a present from Santa’s sleigh. He says: I am sorry!','Robó un regalo del trineo de Papá Noel. Dice: ¡Lo siento!','Han tok en gave fra sleden til julenissen. Han sier: Unnskyld!'],
  ['Er schnarcht! Er hat nachts die Luft aus allen Fahrradreifen gelassen.','He is snoring! At night he let the air out of all the bike tyres.','¡Está roncando! Por la noche desinfló las ruedas de todas las bicis.','Han snorker! Om natta slapp han luften ut av alle sykkeldekkene.'],
  ['Er hat dem Bäcker alle Brezeln weggegessen. Jetzt winkt er dir zu!','He ate all the baker’s pretzels. Now he is waving at you!','Se comió todo el pan del panadero. ¡Ahora te saluda!','Han spiste opp alle kringlene til bakeren. Nå vinker han til deg!']];
const doorOpen=(i,ct)=>{if(ESC.i===i&&ESC.t>=0){const t=ESC.t;return t<0.6?sm(t/0.6):t<13.8?1:t<14.4?1-sm((t-13.8)/0.6):0;}
  return CELL.open===i&&ct<3?Math.sin(Math.min(1,ct)*Math.PI/2)*(ct>2.5?(3-ct)*2:1):0;};
S(BY+BD,[BX-4,BY-BH-30,BX+BW+4,BY+BD+2],()=>{const T=TT(),x=BX,y=BY,w=BW,d=BD,h=BH,Ye=BYe,base=y+d,ct=fx('cell'),esc=ESC.t>=0&&ESC.t<13;
  rr(x+6,base-5,w+8,10,5,'rgba(0,0,0,.15)');rr(x,y-h,w,d,4,'#B9B4AA');rr(x,Ye,w,h,[0,0,3,3],'#D3CDC2');rr(x,Ye,w,8,0,'#2F5FD0');
  sign(x+w/2,Ye+20,150,18,L3(['GEFÄNGNIS','JAIL','CÁRCEL','FENGSEL']),'#2F5FD0','#FFFFFF');
  // the alarm light on the roof
  const on=esc&&Math.sin(T*14)>0;rr(x+w/2-8,y-h+d/2-10,16,12,4,on?'#FF3B30':'#9A3A3A');if(esc){LIGHTS.push(x+w/2,y-h+d/2-4,on?120:60,'#FF3B30');if(on){g.save();g.globalAlpha=0.25;circ(x+w/2,y-h+d/2-4,40,'#FF3B30');g.restore();}}
  const ix=BIX,iy=BIY,iw=BIW,ih=BIH,cw=CW,fh=FH;rr(ix-4,iy-4,iw+8,ih+8,6,'#8E8A80');rr(ix,iy,iw,ih,4,'#EDE7DA');
  g.save();g.beginPath();g.rect(ix,iy,iw,ih);g.clip();
  for(let f=0;f<2;f++)for(let c=0;c<4;c++){const cx=ix+c*cw,cy=iy+f*fh,i=f*4+c;rr(cx+2,cy+2,cw-4,fh-4,2,i%2?'#E3DACB':'#DCD2C2');
    rr(cx+cw/2-8,cy+8,16,12,2,'#8ED2F4');for(let k=0;k<3;k++)ln('#5A6074',1.4,cx+cw/2-5+k*5,cy+8,cx+cw/2-5+k*5,cy+20);
    rr(cx+6,cy+fh-22,cw*0.45,6,2,'#9A6440');rr(cx+6,cy+fh-28,cw*0.45,6,2,'#3CC8F5');rr(cx+6,cy+fh-16,3,14,1,'#7A4E33');
    ell(cx+cw-16,cy+fh-10,7,4,'#FFFFFF');rr(cx+cw-20,cy+fh-12,8,10,2,'#FFFFFF');
    const gone=ESC.i===i&&ESC.t>=0.6&&ESC.t<13.8,pose=POSES[i];
    if(!gone){if(pose==='sleep'&&!(ESC.i===i&&ESC.t>=0))robber(cx+6+cw*0.22,cy+fh-28,'sleep',1.2,T,i);else robber(cx+cw*0.5,cy+fh-4,CELL.open===i&&ct<3?'wave':pose==='sleep'?'stand':pose,1.2,T,i);}
    const open=doorOpen(i,ct);
    g.strokeStyle='#4F5568';g.lineWidth=2.6;g.beginPath();for(let k=0;k<=12;k++){const bx=cx+3+k*(cw-6)/12;const slide=k>=7&&k<=11?open*(cw*0.35):0;g.moveTo(bx-slide,cy+2);g.lineTo(bx-slide,cy+fh-2);}g.stroke();
    rr(cx+2,cy+2,cw-4,4,1,'#4F5568');rr(cx+2,cy+fh/2,cw-4,3,1,'#4F5568');
    hit('robber',cx+cw*0.2,cy+10,cx+cw*0.8,cy+fh,{small:1,ref:i});}
  rr(ix,iy+fh-2,iw,5,1,'#8E8A80');
  const gx=ix+40+((T*24)%(iw-80)),gd=Math.floor(T*24/(iw-80))%2;const gxx=gd?ix+iw-40-((T*24)%(iw-80)):gx;
  g.restore();
  if(!(ESC.t>=5.2&&ESC.t<=13.2)){guardFig(gxx,iy+ih+2,1.5,0,T);if(fx('guard')<2)for(let k=0;k<3;k++)ln('#FFC928',1,gxx+6,iy+ih-6,gxx+9+k,iy+ih-1);
    hit('guard',gxx-12,iy+ih-34,gxx+12,iy+ih+4,{moving:1,small:1});}
  hit('jail',x-4,y-h,x+w+4,base);});
/* exercise yard: basketball, laundry line, vegetable patch, weights corner, the dog kennel */
const CT=[4170,1190,280,170];   // the basketball court
S(1372,[4160,1180,4490,1374],()=>{const T=TT(),t=fx('jailyard'),hx=CT[0]+CT[2]+16,hy=1300;
  rr(hx,hy-90,6,90,1,'#7E889C');rr(hx-30,hy-110,40,26,2,'#FFFFFF');ln('#E8443A',2,hx-20,hy-96,hx-2,hy-96);
  g.strokeStyle='#E8443A';g.lineWidth=2;g.beginPath();g.ellipse(hx-11,hy-84,10,3,0,0,TAU);g.stroke();for(let k=0;k<4;k++)ln('rgba(255,255,255,.8)',1,hx-19+k*5,hy-84,hx-17+k*4,hy-72);
  const ph=t<2?t/2:((T*0.5)%1),shot=t<2,sx=4380;
  [[sx,1336,0],[4300,1320,1],[4230,1340,2]].forEach(([px,py,i])=>{const j=Math.abs(Math.sin(T*3+i))*(shot?8:3);robber(px,py-j,i===0&&shot?'wave':'stand',1.4,T,i+3);});
  let bx,by;if(shot){bx=sx+(hx-11-sx)*ph;by=1306-Math.sin(ph*Math.PI)*110+(hy-84-1306)*ph;}else{bx=sx-40+Math.sin(T*2)*50;by=1336-Math.abs(Math.sin(T*6))*30;}
  circ(bx,by-10,6,'#F2862A');ln('#2B2233',0.8,bx-6,by-10,bx+6,by-10);
  hit('jailyard',CT[0],CT[1],CT[0]+CT[2]+30,CT[1]+CT[3]);});
S(1600,[4160,1540,4440,1604],()=>{const T=TT();ln('#7E889C',2,4170,1600,4170,1560);ln('#7E889C',2,4410,1600,4410,1560);
  g.strokeStyle='#5A6074';g.lineWidth=1;g.beginPath();g.moveTo(4170,1562);g.quadraticCurveTo(4290,1574,4410,1562);g.stroke();
  for(let k=0;k<6;k++){const x=4190+k*36,sw=Math.sin(T*2+k)*2;rr(x+sw,1566,24,22,2,'#F2EDE4');for(let j=0;j<4;j++)rr(x+sw,1568+j*5,24,2.4,0,'#2B2233');}});
/* weights corner: one robber lifts a barbell, another does pull-ups */
S(1470,[4500,1360,4700,1474],()=>{const T=TT(),t=fx('weights');
  rr(4520,1442,50,8,2,'#5A6074');rr(4524,1450,4,14,1,'#3A3F52');rr(4562,1450,4,14,1,'#3A3F52');
  robber(4545,1452,'lift',1.4,T,2);if(t<3&&Math.random()<0.15)PARTS.push({x:4545+rnd(-8,8),y:1410,vx:rnd(-30,30),vy:rnd(-40,-10),life:0,max:0.7,k:'drop',r:3,c:'#8ED2F4',gr:200});
  ln('#7E889C',3,4610,1466,4610,1384);ln('#7E889C',3,4672,1466,4672,1384);ln('#5A6074',3,4606,1386,4676,1386);
  const pu=t<3?Math.abs(Math.sin(T*4)):(Math.sin(T*1.3)+1)/2,py=1430-pu*22;robber(4641,py,'climb',1.4,T,6);
  rr(4590,1440,10,6,2,'#2B2D3A');rr(4588,1438,4,10,1,'#3A3F52');rr(4598,1438,4,10,1,'#3A3F52');
  hit('weights',4505,1370,4695,1472);});
/* the dog kennel in the corner: the guard dog lies in front of it (and chases runaways) */
S(KEN[1]+4,[4570,1520,4680,1606],()=>{const T=TT(),[kx,ky]=KEN;
  rr(kx-30,ky-38,46,38,[0,0,2,2],'#B0603A');poly('#8A3A2A',kx-36,ky-36,kx-7,ky-58,kx+22,ky-36);g.fillStyle='#3A2A20';g.beginPath();g.arc(kx-7,ky-12,10,Math.PI,TAU);g.fill();rr(kx-17,ky-12,20,12,0,'#3A2A20');
  if(!(ESC.t>=5.6&&ESC.t<=12.6)){dogFig(kx+28,ky+2,-1,1.1,fx('policedog')<2&&Math.sin(T*12)>0,T,0);hit('policedog',kx+8,ky-30,kx+48,ky+4,{small:1});}
  hit('kennel',kx-36,ky-58,kx+22,ky);});
/* police van brings in a new robber now and then; the police dog waits by the gate */
const VAN={t:-1};
K.UPDATE.push(dt=>{if(VAN.t>=0){VAN.t+=dt;if(VAN.t>14)VAN.t=-1;}else if(Math.random()<dt/40){VAN.t=0;act('policevan');}});
K.DYN.push(L=>{if(VAN.t<0||!inV(VX-60,760,VX+60,1100))return;const t=VAN.t;let x=VX,y;
  if(t<3)y=760+sm(t/3)*250;else if(t<9)y=1010;else y=1010-sm((t-9)/3)*250;const dir=t<6?'S':'N';
  L.push({y,f:()=>{const T=TT();g.save();g.translate(x,y);ell(0,1,18,4,'rgba(0,0,0,.2)');rr(-13,-26,26,24,5,'#FFFFFF');rr(-13,-14,26,4,0,'#2F5FD0');
    rr(-10,dir==='S'?-23:-22,20,8,2,dir==='S'?'#BFE6FA':'#A9D8F2');const on=Math.sin(T*16)>0;rr(-7,-30,7,4,1,on?'#3B7BFF':'#1E3F8A');rr(0,-30,7,4,1,on?'#1E3F8A':'#3B7BFF');
    rr(-14,-4,4,6,1,'#2B2D3A');rr(10,-4,4,6,1,'#2B2D3A');g.restore();if(on)LIGHTS.push(x,y-28,30,'#3B7BFF');
    if(t>3.5&&t<6){const u=(t-3.5)/2.5;robber(x+20,y-u*40,'stand',1.3,T,5);}
    hit('policevan',x-16,y-34,x+16,y+2,{moving:1,small:1});}});});
/* the police dog sits on the grass in front of the jail, next to the guard booth */
S(822,[4300,770,4370,826],()=>{const T=TT(),t=fx('policedog'),x=4330,y=822,bark=t<2&&Math.sin(t*12)>0;
  dogFig(x,y,1,1.35,bark,T,0);if(bark&&Math.random()<0.2)textP(x+30,y-40,'Wuff!','#FFFFFF',12);hit('policedog',x-22,y-40,x+30,y+4,{small:1});});

/* =============================================================
   TAPS, ZONES
============================================================= */
Object.assign(TAP,{
  industry:()=>S5.horn(),works:()=>{act('works');S5.horn();},carfactory:()=>{act('carfactory');S5.weld();if(lotN<LOT.length)later(1.5,()=>{lotN++;SND.horn();});else lotN=3;},
  robot:()=>{act('carfactory');S5.weld();},incinerator:()=>{act('incinerator');S5.fire();},trash:()=>{act('incinerator');S5.crunch();},
  garbagetruck:()=>{act('garbagetruck');S5.crunch();},recycling:()=>S5.clink(),glass:()=>{act('glass');S5.clink();},paper:()=>{act('paper');S5.rustle();},
  plastic:()=>{act('plastic');S5.rustle();},metal:()=>{act('metal');S5.clang();},biowaste:()=>{act('biowaste');S5.splat();},
  warehouse:()=>S5.beep(),
  gate:k=>{if(typeof k!=='number')return;const G=GATES[k],T=TT();if(T-G.t0<8)return true;   // still open
    const found=K.FOUND&&K.FOUND().has('elephant');if(!gateBag.length)gateBag=shuffle(GATE_KINDS.slice());G.kind=!found&&gateN%2===0?'elephant':gateBag.pop();gateN++;G.t0=T;   // until he has the elephant sticker, every second gate brings the elephant
    noise(0.8,0.06);const dx=4800+k*96,cx=dx+38,base=-110;
    if(G.kind==='balloons')later(0.9,()=>{for(let j=0;j<12;j++)PARTS.push({x:cx+(Math.random()-0.5)*50,y:base-10,vx:(Math.random()-0.5)*30,vy:-40-Math.random()*40,life:0,max:5,k:'emoji',t:'🎈',r:16+Math.random()*6,gr:-4});SND.pop();});
    if(G.kind==='teddies')later(1,()=>{for(let j=0;j<8;j++)PARTS.push({x:cx+(Math.random()-0.5)*40,y:base-20,vx:(Math.random()-0.5)*90,vy:-70-Math.random()*40,life:0,max:1.4,k:'emoji',t:'🧸',r:16,gr:200});});
    if(G.kind==='dino')later(1.4,()=>{textP(cx+20,base-70,'ROAAAR!','#FFFFFF',14);swp(180,60,0.9,'sawtooth',0.12);});
    if(G.kind==='disco')later(0.8,()=>{SND.music();for(let j=0;j<6;j++)later(j*0.6,()=>textP(cx+(Math.random()-0.5)*50,base-60,'♪','#FFFFFF',13));});
    if(G.kind==='elephant')later(3,()=>{swp(420,900,0.45,'sawtooth',0.07);swp(380,820,0.5,'square',0.04);});
    return L3(GATE_SAY[G.kind]);},
  elephant:()=>{swp(420,900,0.45,'sawtooth',0.07);},forklift:()=>{act('forklift');S5.beep();},portcrane:()=>{act('portcrane');S5.beep();},
  jail:()=>{act('guard');S5.keys();},guard:()=>{act('guard');S5.keys();},
  watchtower:()=>{act('watchtower');S5.alarm();TW.forEach((w,k)=>later(0.3+k*0.25,()=>{TWS[k]=TT();gun();if(k%2)textP(w[0],w[1]-190,'PENG!','#FFE14D',14);}));},
  robber:(i)=>{if(i==='run'){SND.wail();return L3(STOP);}
    if(startEscape(i)){act('cell');S5.keys();return L3(ESC_SAY);}   // the cell door opens and he makes a run for it
    CELL.open=typeof i==='number'?i:-1;act('cell');POSES[i]==='harmonica'?S5.harmonica():S5.keys();return CRIMES[i]?L3(CRIMES[i]):undefined;},
  cell:()=>S5.keys(),jailyard:()=>{act('jailyard');S5.bounce();},
  weights:()=>{act('weights');swp(220,160,0.35,'sawtooth',0.07);later(0.5,()=>textP(4560,1380,L3(['Hau ruck!','Heave-ho!','¡Aúpa!','Hiv og hoi!']),'#FFFFFF',14));},
  kennel:()=>{act('policedog');S5.woof();},policevan:()=>{if(VAN.t<0){VAN.t=0;act('policevan');}SND.wail();},
  rat:()=>{act('rat');S5.squeak();},policedog:()=>{act('policedog');S5.woof();}});
K.ZONES.unshift((x,y)=>{if(x<IX0||y>1715)return null;if(y>-300&&y<790)return 'industry';if(y>=830)return x>JX0&&x<JX1&&y>JY0-60&&y<JY1?'jail':'meadow';return null;});
at('industry',[4100,-250,5300,760]);at('jail',[4150,860,4700,1140]);
}
