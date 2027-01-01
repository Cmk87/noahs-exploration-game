/* =============================================================
   ADVENTURES IN THE DINO VALLEY AND AT THE CAMPSITE (loaded after
   js/city-wild.js; js/city.js calls cityValley(K) right after it).
   Dino valley: the T. rex chases the Triceratops (who lowers its
   horns), lava bombs from the volcano rain into the valley and the
   dinosaurs run for cover, an explorer jeep is chased by the T. rex
   while the explorers take flash photos, an Ankylosaurus swings its
   club, a Spinosaurus fishes in the swamp, a Parasaurolophus honks,
   and dinosaur footprints hide fossils.
   Campsite: a bear steals the picnic basket and is chased off with
   pots and a honey jar, songs and a ghost story at the campfire,
   tents with surprises, a canoe, a fishing kid, a hammock, and a
   family whose new tent is blown away by the wind.
============================================================= */
function cityValley(K){
const {rr,circ,ell,poly,ln,shade,kid,SKIN,HAIR,ent,ANIMALS,S,hit,fx,act,later,puff,burst,textP,PARTS,LIGHTS,SND,swp,li,ST,TAP,VIEW,TAU,g,wheel}=K;
const ANI=(id,ic,n,l)=>{ANIMALS.push([id,ic,n,l]);ent(id,ic,n,l,{animal:1});};
const L3=a=>a[li()];
const inV=(x0,y0,x1,y1)=>x1>VIEW[0]&&x0<VIEW[2]&&y1>VIEW[1]&&y0<VIEW[3];
const flip=(x,y,f,fn)=>{g.save();g.translate(x,y);g.scale(f,1);fn();g.restore();};
const ease=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
const lerp=(a,b,u)=>a+(b-a)*u;
const SCARE=()=>K.SCARE?K.SCARE():0;
const OUT=()=>!!(K.missionKind&&K.missionKind()==='dino');   // the 🚨 dino action (js/city-act-dino.js) walks the T. rex itself: the valley's own T. rex and the jeep ride wait

/* ---------- words ---------- */
ANI('anky','🦕',['der Ankylosaurus','the Ankylosaurus','el anquilosaurio','ankylosauren'],['Der Ankylosaurus! Er hat einen Panzer und schwingt die Keule an seinem Schwanz. Bonk!','The Ankylosaurus! It has armour and swings the club on its tail. Bonk!','¡El anquilosaurio! Tiene coraza y mueve la maza de su cola. ¡Bonk!','Ankylosauren! Den har panser og svinger køllen på halen. Bonk!']);
ANI('spino','🦖',['der Spinosaurus','the Spinosaurus','el espinosaurio','spinosauren'],['Der Spinosaurus! Er hat ein Segel auf dem Rücken und fängt Fische im Sumpf.','The Spinosaurus! It has a sail on its back and catches fish in the swamp.','¡El espinosaurio! Tiene una vela en la espalda y pesca peces en el pantano.','Spinosauren! Den har et seil på ryggen og fanger fisk i sumpen.']);
ANI('para','🦕',['der Parasaurolophus','the Parasaurolophus','el parasaurolofo','parasaurolophusen'],['Der Parasaurolophus! Er trötet durch seinen langen Kamm. Tröööt!','The Parasaurolophus! It honks through its long crest. Toooot!','¡El parasaurolofo! Trompetea con su larga cresta. ¡Tuuuut!','Parasaurolophusen! Den tuter gjennom den lange kammen. Tuuuut!']);
ANI('explorer','📸',['die Forscherin','the explorer','la exploradora','forskeren'],['Die Forscherin fotografiert die Dinos. Klick! Blitz!','The explorer takes photos of the dinosaurs. Click! Flash!','La exploradora hace fotos de los dinosaurios. ¡Clic! ¡Flash!','Forskeren tar bilder av dinosaurene. Klikk! Blits!']);
ent('dinojeep','🚙',['der Forscher-Jeep','the explorer jeep','el jeep de exploradores','forskerjeepen'],['Der Forscher-Jeep! Schnell, Gas geben – der T-Rex kommt!','The explorer jeep! Quick, step on it – the T. rex is coming!','¡El jeep de exploradores! ¡Rápido, acelera, que viene el tiranosaurio!','Forskerjeepen! Fort, gi gass – T. rex kommer!'],{find:1});
ent('footprint','🐾',['die Dino-Spur','the dinosaur footprint','la huella de dinosaurio','dinosporet'],['Eine Dino-Spur! Wir graben... und finden ein Fossil!','A dinosaur footprint! We dig... and find a fossil!','¡Una huella de dinosaurio! Excavamos... ¡y encontramos un fósil!','Et dinospor! Vi graver... og finner et fossil!'],{find:1});
ent('fossil','🦴',['das Fossil','the fossil','el fósil','fossilet'],['Ein Fossil! Das ist Millionen Jahre alt.','A fossil! It is millions of years old.','¡Un fósil! Tiene millones de años.','Et fossil! Det er millioner av år gammelt.']);
ent('swamp','🐸',['der Sumpf','the swamp','el pantano','sumpen'],['Der Sumpf! Hier fischt der Spinosaurus.','The swamp! The Spinosaurus fishes here.','¡El pantano! Aquí pesca el espinosaurio.','Sumpen! Her fisker spinosauren.']);
ent('canoe','🛶',['das Kanu','the canoe','la canoa','kanoen'],['Das Kanu! Paddeln, paddeln... huch, platsch!','The canoe! Paddle, paddle... whoops, splash!','¡La canoa! Rema, rema... ¡uy, chof!','Kanoen! Padle, padle... oi, plask!'],{find:1});
ent('angler','🎣',['der Angler','the angler','el pescador','fiskeren'],['Der Angler wartet, bis ein Fisch anbeißt.','The angler waits for a fish to bite.','El pescador espera a que pique un pez.','Fiskeren venter på at en fisk skal bite.'],{find:1});
ent('hammock','🌴',['die Hängematte','the hammock','la hamaca','hengekøya'],['Die Hängematte! Schaukeln... und plumps, da fällt er raus!','The hammock! Swinging... and bump, he falls out!','¡La hamaca! Se balancea... ¡y pum, se cae!','Hengekøya! Huske... og dunk, han faller ut!'],{find:1});
ent('singalong','🎸',['das Lagerfeuerlied','the campfire song','la canción del campamento','bålsangen'],['Am Lagerfeuer singen wir und spielen Gitarre. La, la, la!','At the campfire we sing and play the guitar. La, la, la!','Junto a la hoguera cantamos y tocamos la guitarra. ¡La, la, la!','Ved bålet synger vi og spiller gitar. La, la, la!'],{find:1});

const SAY={
  chaseTrike:['Weg da!','Go away!','¡Largo!','Stikk!'],ouch:['Aua!','Ouch!','¡Ay!','Au!'],help:['Hilfe!','Help!','¡Socorro!','Hjelp!'],
  click:['Klick!','Click!','¡Clic!','Klikk!'],bonk:['Bonk!','Bonk!','¡Bonk!','Bonk!'],toot:['Tröööt!','Toooot!','¡Tuuuut!','Tuuuut!'],
  gulp:['Mampf!','Gulp!','¡Ñam!','Glefs!'],clang:['Klong!','Clang!','¡Clonc!','Klonk!'],honey:['Honig!','Honey!','¡Miel!','Honning!'],
  hey:['He, Bär!','Hey, bear!','¡Eh, oso!','Hei, bjørn!'],splash:['Platsch!','Splash!','¡Chof!','Plask!'],bump:['Plumps!','Bump!','¡Pum!','Dunk!'],
  done:['Fertig!','Done!','¡Listo!','Ferdig!'],stop:['Halt! Unser Zelt!','Stop! Our tent!','¡Para! ¡Nuestra tienda!','Stopp! Teltet vårt!'],
  boo:['Buuuh!','Boooo!','¡Buuu!','Bøøø!'],yawn:['Gähn!','Yawn!','¡Aaah!','Gjesp!'],woof:['Wuff!','Woof!','¡Guau!','Voff!'],
  snore:['Chrrr!','Zzzz!','¡Rrrr!','Khrrr!'],eek:['Iiih!','Eek!','¡Iiih!','Iiih!'],fish:['Ein Fisch!','A fish!','¡Un pez!','En fisk!']};
const FOSSILS=[
  ['Wir graben... ein riesiger Dino-Knochen!','We dig... a giant dinosaur bone!','Excavamos... ¡un hueso de dinosaurio gigante!','Vi graver... et kjempestort dinosaurbein!'],
  ['Wir graben... ein Dino-Schädel!','We dig... a dinosaur skull!','Excavamos... ¡un cráneo de dinosaurio!','Vi graver... en dinosaurhodeskalle!'],
  ['Wir graben... ein Ammonit! Eine uralte Schnecke aus Stein.','We dig... an ammonite! An ancient shell made of stone.','Excavamos... ¡un amonites! Una concha antigua de piedra.','Vi graver... en ammonitt! Et eldgammelt skall av stein.'],
  ['Wir graben... ein T-Rex-Zahn! So spitz!','We dig... a T. rex tooth! So sharp!','Excavamos... ¡un diente de tiranosaurio! ¡Qué afilado!','Vi graver... en T. rex-tann! Så spiss!'],
  ['Wir graben... eine Dino-Kralle!','We dig... a dinosaur claw!','Excavamos... ¡una garra de dinosaurio!','Vi graver... en dinoklo!']];
const TENT_SAY={
  sleepy:['Pssst! Hier schläft noch jemand. Gääähn!','Shh! Someone is still sleeping in here. Yaaawn!','¡Chis! Aquí alguien sigue durmiendo. ¡Aaaah!','Hysj! Her sover noen fortsatt. Gjeeesp!'],
  dog:['Ein Hund springt aus dem Zelt! Wuff, wuff!','A dog jumps out of the tent! Woof, woof!','¡Un perro sale de la tienda! ¡Guau, guau!','En hund hopper ut av teltet! Voff, voff!'],
  raccoon:['Ein Waschbär! Er hat einen Keks geklaut!','A raccoon! It stole a cookie!','¡Un mapache! ¡Ha robado una galleta!','En vaskebjørn! Den har stjålet en kjeks!'],
  snore:['Hör mal! Da schnarcht jemand ganz laut. Chrrr!','Listen! Someone is snoring very loudly. Zzzz!','¡Escucha! Alguien ronca muy fuerte. ¡Rrrr!','Hør! Noen snorker kjempehøyt. Khrrr!'],
  ghost:['Huch! Ein Gespenst im Zelt! Buuuh!','Oh! A ghost in the tent! Boooo!','¡Ay! ¡Un fantasma en la tienda! ¡Buuu!','Oi! Et spøkelse i teltet! Bøøø!']};
const CATCH=[
  ['Er hat etwas gefangen... einen alten Stiefel! Igitt!','He caught something... an old boot! Yuck!','Ha pescado algo... ¡una bota vieja! ¡Puaj!','Han fikk noe... en gammel støvel! Æsj!'],
  ['Ein riesiger Fisch! Was für ein Fang!','A giant fish! What a catch!','¡Un pez gigante! ¡Qué captura!','En kjempestor fisk! For en fangst!'],
  ['Ein kleiner Fisch! Den lassen wir wieder schwimmen.','A little fish! We will let it swim again.','¡Un pececito! Lo soltamos otra vez.','En liten fisk! Den slipper vi ut igjen.']];
const RAID=['Oh nein! Der Bär klaut den Picknickkorb! Schnell, macht Krach mit den Töpfen!','Oh no! The bear is stealing the picnic basket! Quick, bang the pots!','¡Oh, no! ¡El oso roba la cesta de pícnic! ¡Rápido, golpead las ollas!','Å nei! Bjørnen stjeler piknikkurven! Fort, slå på grytene!'];
const STORY=['Am Lagerfeuer erzählen wir eine Gruselgeschichte... Es war einmal ein Gespenst...','Around the campfire we tell a spooky story... Once upon a time there was a ghost...','Junto a la hoguera contamos una historia de miedo... Había una vez un fantasma...','Rundt bålet forteller vi en skummel historie... Det var en gang et spøkelse...'];
const PITCH=['Eine Familie kommt an und baut ihr Zelt auf: Stangen, Plane, Heringe... fertig!','A family arrives and puts up their tent: poles, cover, pegs... done!','Llega una familia y monta su tienda: palos, lona, piquetas... ¡listo!','En familie kommer og setter opp teltet: stenger, duk, plugger... ferdig!'];
const WIND=['Huiii! Der Wind weht das Zelt weg!','Whoosh! The wind blows the tent away!','¡Fiuuu! ¡El viento se lleva la tienda!','Svisj! Vinden blåser teltet bort!'];
const CHASE=['Der T-Rex jagt den Triceratops! Aber der senkt seine Hörner...','The T. rex chases the Triceratops! But it lowers its horns...','¡El tiranosaurio persigue al tricerátops! Pero este baja los cuernos...','T. rex jager triceratopsen! Men den senker hornene...'];

/* ---------- sounds ---------- */
const S3={
  roar:()=>{if(typeof roar==='function')roar(true);else{swp(160,60,1.2,'sawtooth',0.14);noise(1,0.1);}},
  toot:()=>{[0,0.55].forEach(t=>{swp(190,160,0.5,'sawtooth',0.08,t);swp(95,80,0.5,'square',0.05,t);});},
  thump:()=>{noise(0.25,0.3);swp(130,45,0.3,'sine',0.25);},
  flash:()=>{beep(3200,0,0.03,'square',0.08);swp(900,2600,0.35,'sine',0.04,0.05);},
  engine:()=>{swp(80,170,1.6,'sawtooth',0.06);beep(440,0,0.12,'square',0.05);beep(440,0.18,0.12,'square',0.05);},
  dig:()=>{[0,0.22,0.44].forEach(t=>setTimeout(()=>noise(0.08,0.18),t*1000));swp(600,1400,0.3,'triangle',0.08,0.6);},
  clang:()=>{for(let i=0;i<6;i++){beep(1250+(i%2)*380,i*0.28,0.18,'triangle',0.1);beep(2500+(i%2)*500,i*0.28,0.1,'square',0.03);}},
  song:()=>{[392,440,494,523,494,440,392,330,392].forEach((f,i)=>beep(f,i*0.24,0.3,'triangle',0.09));[196,262,196,262].forEach((f,i)=>beep(f,i*0.54,0.5,'sine',0.05));},
  snore:()=>{[0,1.1].forEach(t=>{swp(80,150,0.8,'sawtooth',0.07,t);swp(150,70,0.3,'sawtooth',0.03,t+0.8);});},
  bark:()=>{[0,0.28,0.56].forEach(t=>swp(620,330,0.12,'square',0.07,t));},
  boo:()=>{swp(330,160,1.3,'sine',0.13);swp(340,170,1.3,'triangle',0.05);},
  hammer:()=>{for(let i=0;i<4;i++)beep(760,i*0.3,0.05,'square',0.09);},
  gust:()=>{noise(1.8,0.14);swp(300,900,1.2,'sine',0.03);},
  boom:()=>{noise(0.5,0.25);swp(110,40,0.4,'sine',0.2);}};

/* ---------- people ---------- */
function adult(x,y,shirt,pants,skin,hair,s,armL,armR,walk){s=s||1;const st=walk?Math.sin(walk)*3*s:0;
  rr(x-3.5*s+st,y-12*s,3*s,12*s,1,pants);rr(x+0.5*s-st,y-12*s,3*s,12*s,1,pants);
  rr(x-5*s,y-24*s,10*s,13*s,3*s,shirt);
  const hl=[x-8*s,y-12*s-armL*16*s],hr=[x+8*s,y-12*s-armR*16*s];
  ln(skin,2*s,x-4*s,y-22*s,hl[0],hl[1]);ln(skin,2*s,x+4*s,y-22*s,hr[0],hr[1]);
  circ(x,y-29*s,5*s,skin);g.fillStyle=hair;g.beginPath();g.arc(x,y-30*s,5.2*s,Math.PI,TAU);g.fill();
  circ(x-1.7*s,y-29*s,0.8*s,'#2B2233');circ(x+1.7*s,y-29*s,0.8*s,'#2B2233');return [hl,hr];}
function helmet(x,y,s){ell(x,y,8*s,2.6*s,'#E8DCB0');g.fillStyle='#E8DCB0';g.beginPath();g.arc(x,y,5.6*s,Math.PI,TAU);g.fill();rr(x-5.6*s,y-1.6*s,11.2*s,1.4*s,0,'#8A6E3A');}
function cam(x,y,s,flash){rr(x-4*s,y-3*s,8*s,6*s,1.5*s,'#2B2233');circ(x+1*s,y,1.8*s,'#7EA6D8');rr(x-3*s,y-4.6*s,3*s,1.8*s,0.5,'#2B2233');
  if(flash>0){g.globalAlpha=flash;circ(x,y-3*s,16*s*flash+4,'#FFFFFF');g.globalAlpha=1;LIGHTS.push(x,y,120*flash,'#FFFFFF');}}
function ghostFig(x,y,s,a){g.globalAlpha=a;g.fillStyle='#FFFFFF';g.beginPath();g.arc(x,y-18*s,11*s,Math.PI,TAU);
  for(let k=0;k<=4;k++)g.lineTo(x+11*s-k*5.5*s,y+(k%2?-3:2)*s+Math.sin(ST.T*6+k)*1.5);g.closePath();g.fill();
  ell(x-4*s,y-19*s,2.2*s,3*s,'#2B2233');ell(x+4*s,y-19*s,2.2*s,3*s,'#2B2233');ell(x,y-11*s,3*s,3.6*s,'#2B2233');g.globalAlpha=1;LIGHTS.push(x,y-14*s,40,'#DDEBFF');}
function smallDog(x,y,f,s){flip(x,y,f,()=>{const T=ST.T,w=Math.sin(T*18)*0.5;ell(0,-7*s,9*s,5*s,'#C9894A');rr(-7*s,-5*s,3*s,6*s,1,'#A86E3A');rr(4*s,-5*s,3*s,6*s,1,'#A86E3A');
  circ(9*s,-11*s,4.6*s,'#C9894A');ell(13*s,-10*s,3*s,2.2*s,'#E2B27A');circ(15.4*s,-10.6*s,1.1*s,'#2B2233');circ(9.6*s,-12.6*s,0.9*s,'#2B2233');ell(6.6*s,-12*s,1.8*s,3.4*s,'#8A5A30');
  g.save();g.translate(-8*s,-9*s);g.rotate(-0.8+w);rr(-1*s,-7*s,2.4*s,8*s,1,'#C9894A');g.restore();});}

/* =============================================================
   DINO VALLEY
============================================================= */
/* the T. rex: at home it paces; it can chase the Triceratops or the jeep, and it flees from lava */
/* The park is a little more compact than it used to be (its south fence moved up from y 580 to 450), so that the
   jungle below it has room; TRY is the line the T. rex paces on, TKY the Triceratops' */
const TRY=300,TKY=346;
const TR={mode:null,t0:0,x0:0,y0:TRY};
const trexHome=T=>2410+Math.sin(T*0.25)*55;
const JEEP={x:2240,y:482,f:1};
/* the jeep trail runs from the gate in the south up through the valley to the north end, past the T. rex */
const TRAIL=[[2240,482],[2240,426],[2276,348],[2300,270],[2284,206],[2242,146],[2208,90]];
const TRL=TRAIL.slice(1).reduce((a,q,i)=>a+Math.hypot(q[0]-TRAIL[i][0],q[1]-TRAIL[i][1]),0);
function trailAt(d){d=Math.max(0,Math.min(TRL,d));for(let i=1;i<TRAIL.length;i++){const [ax,ay]=TRAIL[i-1],[bx,by]=TRAIL[i],l=Math.hypot(bx-ax,by-ay);if(d<=l||i===TRAIL.length-1){const u=Math.min(1,d/l);return {x:ax+(bx-ax)*u,y:ay+(by-ay)*u,dx:bx-ax};}d-=l;}}
/* The jeep ride (tap the jeep at the gate): the gate opens and the jeep drives in and up to the north end (photos!).
   Then the T. rex roars and chases it all the way back; the jeep shoots out through the gate, the gate slams shut,
   and the T. rex roars at the gate before it stomps home. u: seconds since the tap. */
const RIDE={inEnd:7,wait:8.5,outEnd:14};
const GATE_D=125;   // how far up the trail the T. rex stops to roar at the closed gate
function jeepD(u){if(u<1)return 0;if(u<RIDE.inEnd)return TRL*ease((u-1)/(RIDE.inEnd-1));if(u<RIDE.wait)return TRL;if(u<RIDE.outEnd)return TRL*(1-ease((u-RIDE.wait)/(RIDE.outEnd-RIDE.wait)));return 0;}
function trexState(){const T=ST.T,sc=SCARE();let x=trexHome(T),y=TRY,f=Math.cos(T*0.25)>0?1:-1,run=0,roarO=0;
  const tr=fx('trex');roarO=tr<2.5?Math.min(1,tr*4)*(tr>2?(2.5-tr)*2:1):0;
  if(TR.mode==='trike'){const u=T-TR.t0;
    if(u<1.2){x=TR.x0;f=-1;roarO=Math.min(1,u*4);}
    else if(u<3.4){const e=ease((u-1.2)/2.2);x=lerp(TR.x0,1945,e);y=lerp(TRY,TKY-8,e);f=-1;run=1;}
    else if(u<4.6){x=1945+(u>4.1?ease((u-4.1)/0.5)*30:0);y=TKY-8;f=-1;}
    else if(u<8){const e=ease((u-4.6)/3.4);x=lerp(1975,trexHome(T),e);y=lerp(TKY-8,TRY,e);f=1;run=1;}
    else TR.mode=null;}
  else if(TR.mode==='jeep'){const v=T-TR.t0,ju=T-(TR.jt0||-99),gate=trailAt(GATE_D);   // v = 0 at the roar, when the jeep turns back
    if(v<1){x=TR.x0;roarO=Math.min(1,v*4);f=-1;}
    else if(v<5.5){const p=trailAt(Math.max(GATE_D,jeepD(ju)+120)),e=ease((v-1)/1.4);x=lerp(TR.x0,p.x,e);y=lerp(TRY,p.y,e);f=p.x<x?-1:1;run=1;}
    else if(v<7.6){x=gate.x;y=gate.y;f=-1;roarO=v>5.8?Math.min(1,(v-5.8)*4)*(v>7.2?(7.6-v)*2.5:1):0;}   // ROAR at the closed gate
    else if(v<11.6){const e=ease((v-7.6)/4);x=lerp(gate.x,trexHome(T),e);y=lerp(gate.y,TRY,e);f=1;run=1;}
    else TR.mode=null;}
  else if(sc>0){x+=sc*230;f=1;run=sc<1?1:0;}
  return {x,y,f,run,roarO};}
function drawTrex(x,y,f,roarO,step,scared){const T=ST.T,c='#5DAE5A',cd=shade(c,-0.2);
  ell(x,y+1,34,6,'rgba(20,60,20,.2)');
  flip(x,y,f,()=>{
    poly(c,-14,-54,-74,-36+Math.sin(T*2)*3,-12,-36);
    g.save();g.translate(4,-36);g.rotate(-step*0.35);ell(0,8,9,14,cd);rr(-4,16,8,18,3,cd);rr(-6,32,18,5,2,cd);g.restore();
    ell(0,-48,30,21,c);ell(6,-40,20,11,shade(c,0.25));
    g.save();g.translate(-6,-36);g.rotate(step*0.35);ell(0,8,10,15,c);rr(-4,18,9,18,3,c);rr(-6,32,20,5,2,cd);g.restore();
    ln(cd,3,22,-48,30,-40);ln(cd,3,18,-46,24,-38);
    g.save();g.translate(22,-70);rr(0,-14,40,22,9,c);rr(28,-12,10,6,3,shade(c,0.1));circ(14,-6,3.2,'#FFF');circ(scared?13:15,-6,1.8,'#222');ln(cd,2,10,scared?-14:-12,18,scared?-13:-11);
    g.save();g.translate(4,6);g.rotate(roarO*0.6);rr(0,-2,34,9,5,c);for(let k=0;k<4;k++)poly('#FFFFFF',8+k*6,-2,11+k*6,-2,9.5+k*6,2);g.restore();
    for(let k=0;k<4;k++)poly('#FFFFFF',12+k*6,8,15+k*6,8,13.5+k*6,4);if(roarO>0.3)ell(30,10,8,6*roarO,'#8A2A2A');g.restore();});}
K.DYN.push(L=>{if(OUT())return;const s=trexState();if(!inV(s.x-90,s.y-110,s.x+90,s.y+10))return;
  L.push({y:s.y,f:()=>{const T=ST.T,step=s.roarO>0.2?0:Math.sin(T*(s.run?13:3));
    drawTrex(s.x,s.y,s.f,s.roarO,step,SCARE()>0&&!TR.mode);
    if(s.run&&Math.random()<0.25)puff(s.x-s.f*20,s.y-2,{c:'#C9B48A',r:5,max:0.8,vy:-8});
    if(s.run&&TR.mode==='jeep'&&Math.random()<0.06)K.shake=Math.max(K.shake||0,1.8);   // BOOM, BOOM: the ground shakes
    if(fx('trex')<1.6&&Math.random()<0.15)textP(s.x+s.f*50,s.y-110,'ROAR!','#FFFFFF',16);
    hit('trex',s.x-40,s.y-96,s.x+44,s.y,{small:1});}});});

/* ---------- the park: an electric fence all round the valley, a grand gate in the middle of the south side with
   torches, and warning lamps and a siren when the T. rex chases the jeep ---------- */
ent('parkgate','🚪',['das Tor zum Dino-Park','the Dino Park gate','la puerta del Parque Dino','porten til dinoparken'],null);
ent('dinofence','⚡',['der Elektrozaun','the electric fence','la valla eléctrica','strømgjerdet'],['Der Elektrozaun! Bssst! Er hält die großen Dinos im Tal.','The electric fence! Bzzzt! It keeps the big dinosaurs in the valley.','¡La valla eléctrica! ¡Bzzz! Mantiene a los dinosaurios grandes en el valle.','Strømgjerdet! Bzzzt! Det holder de store dinosaurene i dalen.']);
const PARK={open:-99,alarm:0,zap:-99,zx:0,zy:0};
const PGX=2240,PGY=450,FN=40,FS=450,FW=1715,FE=2785,GAP=86;   // the fence all round the valley, the gate in the middle of the south side
const PSIGN=['DINO-PARK','DINO PARK','PARQUE DINO','DINOPARKEN'];
TAP.parkgate=()=>{PARK.open=ST.T;[0,0.32,0.64,1.1].forEach(t=>swp(130,48,0.3,'sine',0.25,t));[-1,1].forEach(sd=>burst(PGX+sd*72,PGY-150,'star',8,'#FFB13B'));
  return L3(['Willkommen im Dino-Park! Bleib im Jeep, hier leben echte Dinosaurier!','Welcome to Dino Park! Stay in the jeep, real dinosaurs live here!','¡Bienvenidos al Parque Dino! Quédate en el jeep: aquí viven dinosaurios de verdad.','Velkommen til Dinoparken! Bli i jeepen, her bor ekte dinosaurer!']);};
TAP.dinofence=(ref,x,y)=>{PARK.zap=ST.T;PARK.zx=x;PARK.zy=y;swp(2400,300,0.35,'sawtooth',0.06);burst(x,y,'star',10,'#FFF27A',0.7);};
K.UPDATE.push(()=>{const chase=TR.mode==='jeep';if(chase&&!PARK.alarm){PARK.alarm=1;SND.wail&&SND.wail();}if(!TR.mode)PARK.alarm=0;
  const ju=K.jeepRide?K.jeepRide():99;if(ju===99)PARK.slam=0;
  else if(ju>RIDE.outEnd+0.3&&!PARK.slam){PARK.slam=1;S3.boom();K.shake=Math.max(K.shake||0,4);textP(PGX,PGY-190,L3(['RUMMS!','SLAM!','¡PUM!','SMELL!']),'#FFE14D',22);}});
const post=(x,y)=>{rr(x-2.5,y-34,5,34,1.5,'#6B5A44');rr(x-3.5,y-36,7,4,1,'#4A3E30');};
const wires=(x0,y0,x1,y1)=>{for(let k=0;k<3;k++)ln('rgba(150,160,175,.95)',1.2,x0,y0-10-k*9,x1,y1-10-k*9);};
const warn=(x,y)=>{rr(x-9,y-28,18,13,2,'#FFD23F');g.fillStyle='#2B2233';g.font='bold 10px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('⚡',x,y-21);};
function fenceH(y,x0,x1){for(let x=x0;x<=x1;x+=64){post(x,y);if((x-x0)/64%4===2)warn(x,y);const xe=Math.min(x+64,x1);if(xe>x)wires(x,y,xe,y);}
  for(let x=x0;x<x1;x+=64)hit('dinofence',x,y-30,Math.min(x+64,x1),y+4,{small:1});}
K.DYN.push(L=>{const T=ST.T;
  if(inV(FW-10,FN-40,FE+10,FN+10))L.push({y:FN,f:()=>fenceH(FN,FW,FE)});
  if(inV(FW-10,FS-40,PGX-GAP,FS+10))L.push({y:FS,f:()=>fenceH(FS,FW,PGX-GAP)});
  if(inV(PGX+GAP,FS-40,FE+10,FS+10))L.push({y:FS,f:()=>fenceH(FS,PGX+GAP,FE)});
  [FW,FE].forEach(x=>{if(!inV(x-10,FN-40,x+10,FS+10))return;for(let y=FN+64;y<FS;y+=64){const yy=y;L.push({y:yy,f:()=>{post(x,yy);wires(x,yy-64,x,yy);if(((yy-FN)/64)%4===2)warn(x,yy);hit('dinofence',x-8,yy-64,x+8,yy,{small:1});}});}});
  if(inV(FW,FN-40,FE,FS+10)){L.push({y:FS+1,f:()=>{   // a buzzing spark now and then, and the zap when the fence is tapped
    if(Math.random()<0.05){const side=Math.random()*4|0,u=Math.random();const [sx,sy]=side===0?[FW+u*(FE-FW),FN]:side===1?[FW+u*(FE-FW),FS]:side===2?[FW,FN+u*(FS-FN)]:[FE,FN+u*(FS-FN)];
      if(!(side===1&&Math.abs(sx-PGX)<GAP)){circ(sx,sy-10-9*(Math.random()*3|0),2.4,'#FFF27A');LIGHTS.push(sx,sy-18,20,'#FFF27A');}}
    if(T-PARK.zap<0.5){g.strokeStyle='#FFF27A';g.lineWidth=2;g.beginPath();g.moveTo(PARK.zx-20,PARK.zy);for(let k=1;k<6;k++)g.lineTo(PARK.zx-20+k*8,PARK.zy+(k%2?-6:6));g.stroke();LIGHTS.push(PARK.zx,PARK.zy,40,'#FFF27A');}}});}
  if(inV(PGX-120,PGY-190,PGX+120,PGY+10))L.push({y:PGY+2,f:()=>{const ju=K.jeepRide?K.jeepRide():99,jo=ju<3.4?ease(Math.min(1,ju/0.7))*(ju<2.6?1:1-(ju-2.6)/0.8):ju>RIDE.outEnd-1.6&&ju<RIDE.outEnd+0.35?ease(Math.min(1,(ju-RIDE.outEnd+1.6)/0.5))*(ju<RIDE.outEnd+0.1?1:1-(ju-RIDE.outEnd-0.1)/0.25):0,
      o=Math.max(jo,ease(Math.min(1,(T-PARK.open)/0.8))*(T-PARK.open<9?1:Math.max(0,1-(T-PARK.open-9)/0.8))),alarm=TR.mode==='jeep'||TR.mode==='trike'||(PARK.alarmOn&&OUT());
    // the grand gate: big doors that swing open, two tall log towers with roofs, four torches, warning lamps, the sign
    [-1,1].forEach(sd=>{const w=56*(1-o*0.85),x0=sd<0?PGX-58:PGX+58-w;rr(x0,PGY-80,w,80,3,'#8A5A3B');for(let k=1;k<5;k++)rr(x0,PGY-80+k*16,w,2.4,0,'#6E4630');
      if(w>20){ln('#5E3B26',3,x0+4,PGY-76,x0+w-4,PGY-4);ln('#5E3B26',3,x0+w-4,PGY-76,x0+4,PGY-4);}});
    [-1,1].forEach(sd=>{const x=PGX+sd*72;rr(x-14,PGY-140,28,140,4,'#7A4E33');for(let k=0;k<9;k++)rr(x-14,PGY-132+k*15,28,2.4,0,'#5E3B26');
      poly('#4E7A3A',x-24,PGY-140,x,PGY-172,x+24,PGY-140);poly('#5E8F45',x-18,PGY-140,x,PGY-164,x+18,PGY-140);   // a leafy roof
      const on=alarm&&Math.sin(T*10+sd*1.6)>0;circ(x,PGY-110,6,on?'#FF3B30':'#7A2A2A');if(on)LIGHTS.push(x,PGY-110,60,'#FF3B30');
      [x-sd*20,x+sd*20].forEach((tx,n)=>{const big=T-PARK.open<1.5?1.6:1,fl=1+Math.sin(T*15+sd+n*2)*0.15,ty=PGY-(n?60:150);   // torches
        rr(tx-2,ty,4,14,1,'#4A3E30');[['#FF5A1F',8],['#FFA41F',5.5],['#FFE45A',3]].forEach(([c,r])=>{g.fillStyle=c;g.beginPath();g.moveTo(tx-r,ty);g.quadraticCurveTo(tx-r,ty-r*1.5*fl*big,tx,ty-r*2.6*fl*big);g.quadraticCurveTo(tx+r,ty-r*1.5*fl*big,tx+r,ty);g.fill();});
        LIGHTS.push(tx,ty-8,70,'#FF9A3A');});});
    rr(PGX-92,PGY-132,184,34,6,'#5E3B26');rr(PGX-86,PGY-127,172,24,4,'#E8C27A');
    g.fillStyle='#4A2A16';g.font='bold 16px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(PSIGN[li()],PGX+10,PGY-114);
    [[-70,-120],[-64,-112],[-71,-109]].forEach(([dx,dy])=>circ(PGX+dx,PGY+dy,2.4,'#4A2A16'));ell(PGX-67,PGY-114,4.6,5.6,'#4A2A16');   // a footprint
    hit('parkgate',PGX-92,PGY-172,PGX+92,PGY);}});});
/* the Triceratops: lowers its horns when the T. rex comes, and runs from lava */
K.DYN.push(L=>{const T=ST.T,y=TKY;if(!inV(1640,y-62,1920,y+18))return;
  L.push({y,f:()=>{const t=fx('trike'),sc=SCARE(),u=TR.mode==='trike'?T-TR.t0:99;
    let dx=t<2?Math.sin(t/2*Math.PI)*36:0,tilt=0;
    if(u<5.2&&u>2.4){tilt=ease((u-2.4)/0.6)*(u>4.6?(5.2-u)/0.6:1)*0.22;if(u>3.7&&u<4.4)dx+=Math.sin((u-3.7)/0.7*Math.PI)*34;}
    dx-=sc*110;const x=1820+dx,c='#E8964A',cd=shade(c,-0.18),runL=sc>0&&sc<1?Math.sin(T*14):0;
    ell(x,y+1,34,5,'rgba(20,60,20,.2)');
    flip(x,y,sc>0.05&&sc<1&&fx('volcano')<3?-1:1,()=>{g.rotate(tilt);poly(c,-26,-28,-50,-16,-24,-18);[-20,-10,12,22].forEach((lx,i)=>rr(lx-4,-14+(i%2?runL:-runL)*2,9,14,3,i%2?c:cd));
      ell(0,-24,30,17,c);ell(2,-17,22,7,shade(c,0.25));
      circ(28,-32,19,'#D9783A');for(let k=0;k<7;k++){const a=-Math.PI*0.95+k/6*Math.PI*0.9;circ(28+Math.cos(a)*17,-32+Math.sin(a)*17,2.6,'#F2C24A');}
      ell(40,-22,14,10,c);poly('#FFF6E0',36,-30,58,-46,40,-26);poly('#FFF6E0',44,-28,62,-38,46,-23);poly('#FFF6E0',50,-20,56,-27,52,-18);
      poly(cd,52,-18,58,-15,51,-13);circ(41,-25,2,'#222');circ(41.6,-25.6,0.7,'#FFF');if(tilt>0.1)ln('#2B2233',1.6,37,-29,44,-27);});
    if((t<0.3||(u>2.6&&u<3.2))&&Math.random()<0.5)puff(x+60,y-12,{c:'#FFFFFF',r:3,max:0.8});
    if(u>3.7&&u<4.4&&Math.random()<0.4)puff(x+40,y-4,{c:'#C9B48A',r:6,max:0.8});
    hit('trike',x-48,y-52,x+62,y,{small:1});}});});

/* the volcano now throws lava bombs into the valley: craters smoke and the dinosaurs flee */
const VB=[],SCORCH=[],VX=2360,VTOP=-600,GV=420;
function valleyBombs(){for(let i=0;i<14;i++)later(0.3+i*0.22,()=>{const tx=1800+Math.random()*900,ty=60+Math.random()*(FS-80),ft=2+Math.random()*0.9,x=VX+rnd(-30,30);
  VB.push({x,y:VTOP,vx:(tx-x)/ft,vy:(ty-VTOP-0.5*GV*ft*ft)/ft,ty,life:0,r:rnd(6,10)});});}
K.UPDATE.push(dt=>{for(let i=VB.length-1;i>=0;i--){const b=VB[i];b.vy+=GV*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.life+=dt;
  if(b.vy>0&&b.y>=b.ty){VB.splice(i,1);SCORCH.push({x:b.x,y:b.ty,t0:ST.T});if(SCORCH.length>24)SCORCH.shift();K.shake=Math.max(K.shake||0,3);
    for(let k=0;k<5;k++)puff(b.x+rnd(-10,10),b.ty,{c:'#5E5660',r:rnd(6,10),vy:rnd(-40,-20),max:1.6});burst(b.x,b.ty,'drop',8,'#FF9A2A',0.8);
    if(Math.random()<0.4)S3.boom();}}});
K.TOP.push(()=>{for(const b of VB){if(!inV(b.x-12,b.y-12,b.x+12,b.y+12))continue;circ(b.x,b.y,b.r,'#FF7A2A');circ(b.x-b.r*0.3,b.y-b.r*0.3,b.r*0.45,'#FFD05A');LIGHTS.push(b.x,b.y,b.r*5,'#FF7A2A');
  if(Math.random()<0.3)puff(b.x,b.y,{c:'#6E6670',r:4,max:0.7,vy:0});}});
/* scared dinosaurs say so */
K.UPDATE.push(()=>{const t=fx('volcano');if(t>0.8&&t<1.0&&!K._scaredSaid){K._scaredSaid=1;textP(2200,300,'!!!','#FFD23F',22);}if(t>2)K._scaredSaid=0;});

/* explorer jeep: parked on the track; tap it and the T. rex chases it */
function jeepState(){const u=ST.T-(TR.jt0||-99);if(u>RIDE.outEnd+2)return {...trailAt(0),f:1,go:0,u:99};
  const p=trailAt(jeepD(u)),back=u>=RIDE.wait;return {x:p.x,y:p.y,f:back?-1:1,go:(u>1&&u<RIDE.inEnd)||(u>RIDE.wait&&u<RIDE.outEnd)?1:0,u};}
K.jeepRide=()=>{const u=ST.T-(TR.jt0||-99);return u<RIDE.outEnd+2?u:99;};   // for the gate
K.VALLEY={drawTrex,trexHome,PARK,PGX,PGY,TRY,TRAIL,calm:()=>{TR.mode=null;TR.jt0=-99;}};   // export for the 🚨 dino action (js/city-act-dino.js)
function drawJeep(x,y,f,go,flash){const T=ST.T,b=go?Math.sin(T*20)*1:0;
  ell(x,y+1,40,5,'rgba(20,50,20,.25)');
  flip(x,y+b,f,()=>{circ(-41,-20,7,'#2B2D3A');circ(-41,-20,3,'#8C93A3');
    rr(-38,-26,76,18,4,'#C9B27A');rr(18,-32,20,8,3,'#C9B27A');rr(-38,-19,76,3,0,'#3E7A3E');rr(-38,-14,76,2,0,'#3E7A3E');
    ln('#4A4A4A',2,16,-32,12,-46);ln('#7EA6D8',3,15,-34,12.5,-44);ln('#4A4A4A',2.4,-32,-26,-32,-46);ln('#4A4A4A',2.4,-32,-46,-6,-46);ln('#4A4A4A',2.4,-6,-46,-6,-26);
    circ(37,-20,2.6,'#FFF3B0');
    // the driver and the photographer (who looks back at the T. rex)
    circ(4,-33,5,SKIN[1]);helmet(4,-37,1);circ(6,-33,0.8,'#2B2233');
    circ(-20,-33,5,SKIN[0]);helmet(-20,-37,1);circ(-22,-33,0.8,'#2B2233');ln(SKIN[0],2,-16,-28,go?-28:-12,go?-40:-26);
    if(go)cam(-30,-42,1,0);});
  wheel(x-22*f,y-6,8,T*(go?12:0));wheel(x+24*f,y-6,8,T*(go?12:0));
  if(flash>0){const fx2=x+30*f;g.globalAlpha=flash;circ(fx2,y-46,20*flash+5,'#FFFFFF');g.globalAlpha=1;LIGHTS.push(fx2,y-46,140*flash,'#FFFFFF');}}
K.DYN.push(L=>{if(OUT())return;const s=jeepState();JEEP.x=s.x;JEEP.y=s.y;if(!inV(s.x-60,JEEP.y-60,s.x+60,JEEP.y+10))return;
  L.push({y:JEEP.y,f:()=>{const u=s.u,ph=u>RIDE.inEnd-0.5&&u<RIDE.wait+3?((u-RIDE.inEnd)%0.9+0.9)%0.9:9,fl=ph<0.25?1-ph/0.25:0;
    drawJeep(s.x,JEEP.y,s.f,s.go,fl);
    if(ph<0.02&&Math.random()<0.8){textP(s.x+30,JEEP.y-62,L3(SAY.click),'#FFFFFF',13);beep(3200,0,0.03,'square',0.06);}
    if(u>RIDE.wait+0.6&&u<RIDE.wait+2.5&&Math.random()<0.06)textP(s.x,JEEP.y-70,L3(SAY.help),'#FFD23F',16);
    if(s.go&&Math.random()<0.4)puff(s.x-s.f*40,JEEP.y-4,{c:'#D8C49A',r:5,max:0.9,vy:-6});
    hit('dinojeep',s.x-44,JEEP.y-50,s.x+44,JEEP.y,{small:1});}});});

/* the explorer with her camera: tap and the flash goes off */
const EXX=2302,EXY=212;
S(EXY,[EXX-30,EXY-70,EXX+30,EXY+4],()=>{const t=fx('explorer'),T=ST.T,auto=(T%11)<0.25,shoot=t<1.2||auto,fl=t<0.35?1-t/0.35:auto?1-(T%11)/0.25:0;
  ell(EXX,EXY+1,12,3,'rgba(20,60,20,.22)');
  rr(EXX-4,EXY-12,3.4,12,1,'#8A7A4A');rr(EXX+0.6,EXY-12,3.4,12,1,'#8A7A4A');rr(EXX-5,EXY-3,5,3,1,'#5A3A2A');rr(EXX+0.6,EXY-3,5,3,1,'#5A3A2A');
  rr(EXX-6,EXY-25,12,14,3,'#C9B27A');rr(EXX-1,EXY-25,2,14,0,'#A8915A');
  circ(EXX,EXY-30,5,SKIN[3]);g.fillStyle='#A0502C';g.beginPath();g.arc(EXX,EXY-30,5.2,Math.PI*0.9,TAU*1.02);g.fill();rr(EXX-6,EXY-31,3,8,1.5,'#A0502C');
  helmet(EXX,EXY-34,1.05);
  if(shoot){ln(SKIN[3],2,EXX-4,EXY-22,EXX-5,EXY-30);ln(SKIN[3],2,EXX+4,EXY-22,EXX+6,EXY-30);cam(EXX+2,EXY-31,1,fl);}
  else{circ(EXX+1.8,EXY-30,0.8,'#2B2233');circ(EXX-1.8,EXY-30,0.8,'#2B2233');ln(SKIN[3],2,EXX-4,EXY-22,EXX-7,EXY-13);ln(SKIN[3],2,EXX+4,EXY-22,EXX+7,EXY-14);cam(EXX+7,EXY-14,0.8,0);}
  if(t<3){const up=Math.min(1,t/0.8),px=EXX+14,py=EXY-40-up*30;g.save();g.translate(px,py);g.rotate(Math.sin(t*3)*0.2);rr(-9,-10,18,21,1,'#FFFFFF');rr(-7,-8,14,13,0,'#7CC25A');
    ell(0,-1,4,3,'#5DAE5A');ln('#5DAE5A',2,3,-2,6,-6);rr(-4,1,2,4,0,'#5DAE5A');g.restore();}
  hit('explorer',EXX-14,EXY-42,EXX+14,EXY,{small:1});});

/* Parasaurolophus: honks through its long crest */
const PAX=1872,PAY=236;
S(PAY,[PAX-80,PAY-110,PAX+70,PAY+4],()=>{const T=ST.T,t=fx('para'),sc=SCARE(),x=PAX-sc*120,y=PAY,c='#5BB5A8',cd=shade(c,-0.18),honk=t<2.4,run=sc>0&&sc<1?Math.sin(T*14):0;
  ell(x,y+1,30,5,'rgba(20,60,20,.2)');
  flip(x,y,sc>0.02&&sc<1&&fx('volcano')<3?-1:1,()=>{const lift=honk?Math.min(1,t*4)*(t>2?(2.4-t)*2.5:1):0;
    poly(c,-14,-44,-70,-34+Math.sin(T*1.6)*3,-14,-30);
    g.save();g.translate(-2,-28);g.rotate(-run*0.4);rr(-4,0,8,26,3,cd);rr(-5,23,13,4,2,cd);g.restore();
    ell(0,-40,26,16,c);ell(4,-33,18,8,shade(c,0.25));for(let k=0;k<5;k++)rr(-18+k*8,-56+Math.abs(k-2)*1.5,5,3,1,'#E8643A');
    g.save();g.translate(4,-28);g.rotate(run*0.4);rr(-4,0,9,26,3,c);rr(-5,23,14,4,2,cd);g.restore();
    ln(cd,3,16,-38,22,-26);
    g.save();g.translate(18,-48);g.rotate(-lift*0.5);ln(c,11,0,0,14,-22);
    g.translate(14,-26);ell(4,0,13,7,c);ell(15,3,7,4,shade(c,0.15));circ(2,-2,1.8,'#222');circ(2.5,-2.5,0.6,'#FFF');
    g.strokeStyle='#E8643A';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(0,-5);g.quadraticCurveTo(-14,-14,-30,-16);g.stroke();g.lineCap='butt';
    if(honk){g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2;for(let k=0;k<3;k++){const r=((t*40+k*14)%42)+4;g.globalAlpha=Math.max(0,1-r/46);g.beginPath();g.arc(-32,-16,r,Math.PI*0.75,Math.PI*1.35);g.stroke();}g.globalAlpha=1;}
    g.restore();});
  if(honk&&Math.random()<0.08)textP(x-40,y-100,'♪','#FFFFFF',16);
  hit('para',x-60,y-90,x+44,y,{small:1});});

/* Spinosaurus fishing in the swamp */
const SPX=2590,SPY=196;
S(SPY,[SPX-110,SPY-110,SPX+100,SPY+10],()=>{const T=ST.T,t=fx('spino'),sc=SCARE(),x=SPX,y=SPY,c='#C77A55',cd=shade(c,-0.18),sink=sc*34+Math.sin(T*1.3)*1.5;
  const dip=t<1.2?ease(t/0.8)*0.9:t<3.4?0.9-ease((t-1.2)/0.5)*1.1:t<4?-0.2+ease((t-3.4)/0.6)*0.2:0,hasFish=t>1.2&&t<3.4;
  g.save();g.beginPath();g.rect(x-130,y-160,260,152);g.clip();g.translate(0,sink);
  flip(x,y,-1,()=>{poly(c,-26,-36,-90,-24+Math.sin(T*1.4)*3,-24,-20);
    rr(-14,-30,10,30,3,cd);
    g.fillStyle='#E85A4A';g.beginPath();g.moveTo(-28,-40);g.quadraticCurveTo(-12,-86,6,-80);g.quadraticCurveTo(20,-76,26,-40);g.closePath();g.fill();
    g.strokeStyle='#B8403A';g.lineWidth=1.4;for(let k=0;k<6;k++){g.beginPath();g.moveTo(-22+k*9,-40);g.lineTo(-18+k*7.5,-72+Math.abs(k-3)*4);g.stroke();}
    ell(0,-32,32,15,c);ell(4,-25,22,7,shade(c,0.25));rr(8,-30,10,30,3,c);ln(cd,3,24,-32,30,-22);
    g.save();g.translate(28,-44);g.rotate(dip);ln(c,10,0,0,12,-6);rr(8,-12,38,10,5,c);rr(16,-6,30,5,2,shade(c,0.1));for(let k=0;k<5;k++)poly('#FFFFFF',20+k*5,-3,22+k*5,0,24+k*5,-3);
    circ(14,-9,2,'#222');circ(14.6,-9.6,0.7,'#FFF');
    if(hasFish){const w=Math.sin(T*16)*0.4;g.save();g.translate(44,-4);g.rotate(1.2+w);ell(0,0,9,4,'#7EA6D8');poly('#5E86B8',-8,0,-14,-5,-14,5);circ(5,-1,1,'#222');g.restore();}
    g.restore();});
  g.restore();
  // ripples at the waterline
  g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.4;g.beginPath();g.ellipse(x,y-8,40+Math.sin(T*2)*3,6,0,0,TAU);g.stroke();
  if(t>0.8&&t<1.3&&Math.random()<0.6)burst(x-54,y-10,'drop',4,'#FFFFFF',0.6);
  if(t>3.3&&t<3.4&&!K._gulp){K._gulp=1;textP(x-60,y-80,L3(SAY.gulp),'#FFFFFF',15);SND.pop();}if(t>3.6)K._gulp=0;
  hit('spino',x-80,y-90+sink,x+90,y-4,{small:1});hit('swamp',x-92,y-26,x+92,y+30);});

/* Ankylosaurus: swings its club tail; in a lava shower it just hides under its armour */
const AKX=2452,AKY=398;
S(AKY,[AKX-100,AKY-50,AKX+60,AKY+4],()=>{const T=ST.T,t=fx('anky'),sc=SCARE(),x=AKX,y=AKY,c='#A88A5A',cd=shade(c,-0.2),tuck=sc*6;
  const sw=t<2.2?Math.sin(t*9)*0.9*(1-t/2.2):Math.sin(T*1.2)*0.08;
  ell(x,y+1,40,5,'rgba(20,60,20,.2)');
  flip(x,y,1,()=>{g.save();g.translate(-30,-14);g.rotate(sw);poly(c,0,-5,-34,-2,0,5);ell(-38,-1,9,6,cd);poly('#E8DCB0',-46,-1,-52,-5,-47,-4);poly('#E8DCB0',-30,-1,-26,-6,-31,-4);g.restore();
    [-20,-8,12,22].forEach((lx,i)=>rr(lx-4,-12+tuck,9,12-tuck,3,i%2?c:cd));
    ell(0,-18+tuck,34,14,c);ell(0,-24+tuck,30,9,shade(c,0.12));
    for(let k=0;k<7;k++){const px=-24+k*8,py=-28+tuck+Math.abs(k-3)*1.5;poly('#E8DCB0',px-3,py+3,px,py-5,px+3,py+3);}
    for(let k=0;k<4;k++)poly('#E8DCB0',-20+k*13,-10+tuck,-17+k*13,-2+tuck,-14+k*13,-10+tuck);
    if(tuck<4){ell(36,-12+tuck*2,9,7,c);poly('#8A6E3A',42,-10+tuck*2,48,-8+tuck*2,42,-6+tuck*2);circ(37,-14+tuck*2,1.6,'#222');}});
  if(t>0.15&&t<0.3&&!K._bonk){K._bonk=1;textP(x-70,y-40,L3(SAY.bonk),'#FFD23F',16);}if(t>0.5)K._bonk=0;
  hit('anky',x-80,y-40,x+50,y,{small:1});});

/* footprints in the mud: each hides a fossil */
const FP=[[1790,112,0],[1838,94,1],[1886,112,2],[1934,94,3],[1982,112,4]];
function footprint(x,y){ell(x,y,7,5,'#5E8F3E');[[-6,-9,-0.5],[0,-11,0],[6,-9,0.5]].forEach(([dx,dy,a])=>{g.save();g.translate(x+dx,y+dy);g.rotate(a);ell(0,0,2.4,5,'#5E8F3E');g.restore();});}
function fossil(k,x,y){const B='#F2E9D2',D='#B8A98A';
  if(k===0){rr(x-14,y-3,28,6,3,B);circ(x-14,y-4,4,B);circ(x-14,y+3,4,B);circ(x+14,y-4,4,B);circ(x+14,y+3,4,B);}
  else if(k===1){ell(x,y,14,9,B);ell(x+12,y+3,8,5,B);circ(x-3,y-2,3,D);circ(x+7,y-1,2,D);for(let i=0;i<4;i++)poly(B,x+6+i*4,y+7,x+8+i*4,y+11,x+10+i*4,y+7);}
  else if(k===2){circ(x,y,11,'#D9B98A');g.strokeStyle='#9A7A4E';g.lineWidth=1.6;g.beginPath();for(let a=0;a<TAU*2.4;a+=0.2){const r=1+a*1.4;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);}g.stroke();}
  else if(k===3){poly(B,x-6,y+8,x,y-14,x+6,y+8);poly(D,x+1,y+8,x,y-14,x+6,y+8);}
  else{g.strokeStyle=B;g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(x+8,y+8,15,Math.PI,Math.PI*1.5);g.stroke();g.lineCap='butt';}}
FP.forEach(([x,y,k])=>S(y,[x-20,y-40,x+20,y+10],()=>{const t=fx('fp'+k),up=t<9?Math.min(1,t/0.6)*(t>8?9-t:1):0;
  if(up<=0){footprint(x,y);hit('footprint',x-12,y-18,x+12,y+8,{small:1,ref:k});return;}
  ell(x,y+2,16,5,'#8A6A3A');ell(x-10,y+1,6,4,'#9A7A4A');ell(x+11,y+2,6,4,'#9A7A4A');
  const fy=y-4-up*12,w=fx('fossil'+k)<1?Math.sin(fx('fossil'+k)*20)*0.3:0;g.save();g.translate(x,fy);g.rotate(w);fossil(k,0,0);g.restore();
  if(Math.random()<0.05)PARTS.push({x:x+rnd(-12,12),y:fy-8,vx:0,vy:-20,life:0,max:0.8,k:'star',r:2.6,c:'#FFE14D',gr:0});
  hit('fossil',x-16,fy-14,x+16,y+6,{small:1,ref:k});}));

/* ground: track for the jeep, swamp, scorched lava craters */
K.GROUND0.push(()=>{if(!inV(1700,-20,2800,600))return;const T=ST.T;
  if(inV(2140,60,2360,FS+50)){g.save();g.lineCap='round';g.lineJoin='round';   // the trail: from the gate in the south up to the north end
    [[30,'#B8925A'],[24,'#C9A56A']].forEach(([lw,c])=>{g.strokeStyle=c;g.lineWidth=lw;g.beginPath();TRAIL.forEach(([x,y],k)=>k?g.lineTo(x,y):g.moveTo(x,y));g.stroke();});
    g.fillStyle='rgba(120,90,50,.35)';for(let d=14;d<TRL;d+=24){const p=trailAt(d);g.fillRect(p.x-7,p.y,3,9);g.fillRect(p.x+5,p.y+6,3,9);}g.restore();}
  if(inV(SPX-100,SPY-48,SPX+100,SPY+42)){ell(SPX,SPY,96,32,'#4E8F6E');ell(SPX,SPY-2,90,27,'#5FA7A8');ell(SPX-20,SPY-8,40,8,'rgba(255,255,255,.18)');
    for(let k=0;k<9;k++){const rx=SPX-92+k*23,ry=SPY+(k%2?20:-22)+Math.sin(k)*6;ln('#3E7A3E',2,rx,ry,rx+Math.sin(T+k)*2,ry-14);ell(rx+Math.sin(T+k)*2,ry-15,2,4,'#8A5A3B');}
    [[SPX+40,SPY+12],[SPX-55,SPY+6]].forEach(([lx,ly])=>{ell(lx,ly,8,3,'#4CAF50');});}
  for(const s of SCORCH){const a=ST.T-s.t0;if(a>14||!inV(s.x-20,s.y-10,s.x+20,s.y+10))continue;const o=a<10?1:(14-a)/4;g.globalAlpha=o;
    ell(s.x,s.y,16,6,'#3A2E2A');ell(s.x,s.y,10,4,'#5A3A2A');if(a<4){const fl=Math.sin(T*16+s.x)*2;poly('#FF7A2A',s.x-5,s.y,s.x+fl,s.y-12,s.x+5,s.y);poly('#FFD05A',s.x-2.5,s.y,s.x+fl,s.y-6,s.x+2.5,s.y);LIGHTS.push(s.x,s.y-4,40,'#FF7A2A');}
    g.globalAlpha=1;}});

/* =============================================================
   CAMPSITE
============================================================= */
/* tents with surprises */
const TENTS=[[1330,930,'#FF8A3D'],[1470,898,'#3CC8F5'],[1700,940,'#7ED957']],TS=['sleepy','dog','raccoon'];
const SURP=['sleepy','dog','raccoon','snore','ghost'];let surpN=0;
TENTS.forEach(([x,y,c],k)=>S(y,[x-60,y-90,x+60,y+30],()=>{const t=fx('tent'+k),s=TS[k],on=t<4.5;
  let sy=1;if(on&&s==='snore')sy=1+Math.sin(t*5)*0.07;
  g.save();g.translate(x,y);g.scale(1,sy);g.translate(-x,-y);
  ell(x+4,y+1,34,6,'rgba(20,60,20,.2)');poly(shade(c,-0.18),x-32,y,x,y-38,x+4,y-38,x+36,y-4);poly(c,x-32,y,x,y-38,x+28,y);
  if(on&&s!=='snore'){poly('#1E1418',x-13,y,x,y-27,x+13,y);poly(shade(c,0.2),x,y-27,x+13,y,x+19,y-5);}
  else poly('#3A2A30',x-8,y,x,y-20,x+8,y);
  ln('#7E889C',1,x,y-38,x,y-44);poly('#FFC928',x,y-44,x+8,y-41,x,y-38);g.restore();
  if(on){const up=Math.min(1,t/0.5)*(t>4?(4.5-t)*2:1);
    if(s==='sleepy'){g.save();g.beginPath();g.rect(x-20,y-40,40,40);g.clip();const hy=y-4-up*8;circ(x,hy,6,SKIN[2]);poly('#3CC8F5',x-6,hy-3,x+6,hy-3,x+10,hy-14);circ(x+10,hy-14,2,'#FFFFFF');
      ln('#2B2233',1,x-3.4,hy,x-1,hy);ln('#2B2233',1,x+1,hy,x+3.4,hy);ell(x,hy+3,1.6,2*(0.5+0.5*Math.sin(t*3)),'#8A2A2A');g.restore();
      if(Math.random()<0.03)textP(x+14,y-40,'z','#FFFFFF',12);}
    else if(s==='dog'){const a=Math.max(0,t-0.3)*2.6,px=x+Math.sin(a)*46,py=y+14+Math.cos(a)*6-Math.abs(Math.sin(t*10))*3;smallDog(px,py,Math.cos(a)>0?1:-1,1);}
    else if(s==='raccoon'){const hy=y-2-up*6;g.save();g.beginPath();g.rect(x-20,y-40,40,40);g.clip();
      circ(x,hy,7,'#9AA0AA');poly('#9AA0AA',x-7,hy-3,x-6,hy-11,x-2,hy-6);poly('#9AA0AA',x+7,hy-3,x+6,hy-11,x+2,hy-6);rr(x-7,hy-3,14,4,2,'#2B2233');circ(x-3,hy-1.4,1.2,'#FFFFFF');circ(x+3,hy-1.4,1.2,'#FFFFFF');
      ell(x,hy+3,2.4,1.6,'#E8E2D6');circ(x,hy+2,1,'#2B2233');g.restore();circ(x+8,y-3,4,'#C98A4A');circ(x+7,y-4,0.8,'#5A3A2A');circ(x+9,y-2,0.8,'#5A3A2A');}
    else if(s==='snore'){if(Math.random()<0.05)textP(x+rnd(-10,10),y-44,'Z','#FFFFFF',14);}
    else if(s==='ghost')ghostFig(x,y-34-up*18,1.1,Math.min(1,up*1.2)*0.92);}
  hit('tent',x-34,y-44,x+36,y,{ref:k});}));

/* the lake with a canoe and a fishing kid */
const LKX=1335,LKY=1066;
K.GROUND0.push(()=>{if(!inV(LKX-70,LKY-40,LKX+70,LKY+40))return;ell(LKX,LKY+2,62,33,'#7FB86A');ell(LKX,LKY,58,30,'#5FB3D6');ell(LKX-14,LKY-10,26,6,'rgba(255,255,255,.25)');
  for(let k=0;k<6;k++){const rx=LKX-50+k*20,ry=LKY+(k%2?26:-25);if(rx>LKX-30&&rx<LKX+30&&ry<LKY)continue;ln('#3E7A3E',1.6,rx,ry,rx+1,ry-9);}});
const canoePos=()=>{const T=ST.T,t=fx('canoe'),a=T*0.4;return {x:LKX+Math.cos(a)*30,y:LKY+4+Math.sin(a)*12,f:-Math.sin(a)>=0?1:-1,t};};
K.DYN.push(L=>{const c=canoePos();if(!inV(c.x-30,c.y-30,c.x+30,c.y+10))return;
  L.push({y:c.y,f:()=>{const {x,y,f,t}=c,T=ST.T,tip=t<0.6?Math.sin(t/0.6*Math.PI/2)*Math.PI:t<3?Math.PI:t<3.6?Math.PI*(1-(t-3)/0.6):0;
    g.save();g.translate(x,y);g.rotate(Math.sin(T*2)*0.04);
    if(tip<0.4){kid(f*2,-2,'#FF5A5F',SKIN[0],HAIR[2],1);const pa=Math.sin(T*3);ln('#8A5A3B',2,-6*f+pa*4,-14,8*f-pa*4,4);ell(8*f-pa*4,5,2,4,'#8A5A3B');}
    g.scale(1,Math.cos(tip));g.fillStyle='#E8643A';g.beginPath();g.moveTo(-18,-4);g.quadraticCurveTo(0,8,18,-4);g.lineTo(14,-6);g.lineTo(-14,-6);g.closePath();g.fill();rr(-14,-7,28,2,1,'#B84A2A');g.restore();
    if(tip>=0.4&&t<3.4){const by=y+6-Math.abs(Math.sin(t*4))*3;circ(x+12,by,5,SKIN[0]);g.fillStyle=HAIR[2];g.beginPath();g.arc(x+12,by-1,5.2,Math.PI,TAU);g.fill();ln(SKIN[0],2,x+6,by+2,x+2,by-6+Math.sin(t*10)*2);}
    hit('canoe',x-20,y-24,x+20,y+6,{small:1,moving:1});}});});
const ANG=[1288,1038];let catchN=0;
S(ANG[1],[ANG[0]-14,ANG[1]-60,ANG[0]+60,ANG[1]+30],()=>{const T=ST.T,t=fx('angler'),[x,y]=ANG,k=(catchN+2)%3,pull=t<4;
  rr(x-10,y-3,20,5,2,'#8A5A3B');kid(x,y,'#7ED957',SKIN[1],HAIR[0],1.1);
  const tipX=x+(pull?16:30),tipY=y-(pull?40:26)-(pull&&t<0.6?Math.sin(t*20)*2:0);ln('#5A3A2A',1.8,x+3,y-8,tipX,tipY);
  if(!pull||t>3.6){const bx=LKX-6,by=LKY-4+Math.sin(T*3)*1;ln('rgba(255,255,255,.8)',0.6,tipX,tipY,bx,by);circ(bx,by,2.4,'#E8443A');rr(bx-2.4,by,4.8,1.6,0,'#FFFFFF');}
  else{const u=Math.min(1,t/0.7),cx=lerp(LKX-6,tipX+2,u),cy=lerp(LKY-4,tipY+18,u)-Math.sin(u*Math.PI)*24+Math.sin(t*5)*2;ln('rgba(255,255,255,.8)',0.6,tipX,tipY,cx,cy-8);
    g.save();g.translate(cx,cy);g.rotate(Math.sin(t*6)*0.3);
    if(k===0){rr(-4,-8,8,12,2,'#5A3A2A');rr(-4,2,13,5,2,'#5A3A2A');rr(-4,-9,8,2,1,'#3A2A20');}
    else if(k===1){ell(0,4,7,16,'#7EA6D8');poly('#5E86B8',0,18,-7,26,7,26);circ(-2,-6,1.6,'#222');ell(0,6,3,8,'#A8C8F0');}
    else{ell(0,0,3.5,7,'#F2A33A');poly('#E8843A',0,6,-3,10,3,10);circ(0,-3,0.8,'#222');}g.restore();
    if(t<0.8&&Math.random()<0.4)burst(LKX-6,LKY-4,'drop',3,'#FFFFFF',0.4);}
  hit('angler',x-12,y-40,x+16,y+4,{small:1});});
/* the hammock between two trees */
const HMX=1828,HMY=1018;
S(HMY+24,[HMX-60,HMY-70,HMX+60,HMY+30],()=>{const T=ST.T,t=fx('hammock'),out=t>1.3&&t<4.2,sw=t<1.3?Math.sin(t*9)*(4+t*8):Math.sin(T*1.2)*2;
  [[HMX-40],[HMX+40]].forEach(([tx])=>{ell(tx+3,HMY+24,12,4,'rgba(20,70,20,.2)');rr(tx-4,HMY-26,8,50,3,'#8A5A3B');circ(tx,HMY-38,18,'#3E9A45');circ(tx-10,HMY-30,12,'#4CAF50');circ(tx+10,HMY-30,12,'#4CAF50');});
  const my=HMY+10+(out?-3:0);
  g.strokeStyle='#E8643A';g.lineWidth=4;g.beginPath();g.moveTo(HMX-36,HMY-10);g.quadraticCurveTo(HMX+sw,my+12,HMX+36,HMY-10);g.stroke();
  g.strokeStyle='#FFC928';g.lineWidth=1.5;g.beginPath();g.moveTo(HMX-36,HMY-9);g.quadraticCurveTo(HMX+sw,my+14,HMX+36,HMY-9);g.stroke();
  if(!out){const px=HMX+sw*0.5,py=my+2;rr(px-14,py-4,24,7,3,'#B78CFF');circ(px+14,py-3,5,SKIN[0]);g.fillStyle=HAIR[0];g.beginPath();g.arc(px+14,py-4,5.2,Math.PI,TAU);g.fill();rr(px-22,py-2,9,3,1,'#3A5A9A');
    if(t>3)ln('#2B2233',1,px+12,py-3,px+14,py-3);else{ln('#2B2233',1,px+12,py-4,px+14,py-3);ln('#2B2233',1,px+15,py-4,px+17,py-3);}
    if(t>4.2&&t>6&&Math.random()<0.012)textP(px+20,py-16,'z','#FFFFFF',11);}
  else{const g2=Math.min(1,(t-1.3)/0.3),px=HMX+8,py=HMY+24-(1-g2)*16;
    if(t<3.6){rr(px-14,py-5,24,6,3,'#B78CFF');circ(px+14,py-3,5,SKIN[0]);rr(px-22,py-3,9,3,1,'#3A5A9A');ln('#2B2233',1,px+12,py-5,px+15,py-2);ln('#2B2233',1,px+15,py-5,px+12,py-2);
      if(t>1.6)for(let k=0;k<3;k++){const a=T*5+k*2.1;star&&circ(px+14+Math.cos(a)*9,py-12+Math.sin(a)*3,1.6,'#FFD23F');}}
    else kid(px,py,'#B78CFF',SKIN[0],HAIR[0],1.2);}
  hit('hammock',HMX-40,HMY-24,HMX+40,HMY+24,{small:1});});
const star=K.star;

/* guitar and songs at the campfire; at night the notes rise on their own */
const GX=1567,GY=1036;
S(GY,[GX-16,GY-36,GX+20,GY+4],()=>{const T=ST.T,t=fx('singalong'),play=t<5||ST.NIGHT>0.4,str=play?Math.sin(T*(t<5?14:6)):0;
  rr(GX-8,GY-3,18,5,2,'#7A4E33');kid(GX,GY,'#3DAA4A',SKIN[3],HAIR[1],1.15);
  g.save();g.translate(GX-2,GY-8);g.rotate(-0.5);ell(0,0,6,4.6,'#C98A4A');circ(0,0,1.6,'#5A3A20');rr(4,-1,13,2,1,'#7A4E33');g.restore();ln(SKIN[3],2,GX+3,GY-11,GX-1,GY-6+str*1.5);
  if(play&&Math.random()<(t<5?0.08:0.025))textP(GX+rnd(-14,14),GY-34,Math.random()<0.5?'♪':'♫','#FFFFFF',14);
  const st=fx('story');if(st<8){circ(GX-6,GY-12,2,'#FFE680');LIGHTS.push(GX-2,GY-18,30,'#FFE680');}
  hit('singalong',GX-14,GY-34,GX+18,GY+4,{small:1});});

/* bear raid: a bear peeks out of the bushes by the forest and steals the picnic basket */
const BUSH=[1262,880],BASKET=[1314,1152];
const RAID_P=[[1262,884],[1262,1125],[1294,1172]];
function bearState(){const u=fx('raid');
  if(u>11)return {x:BUSH[0]-6,y:BUSH[1],peek:1,f:1,walk:0,has:0};
  let x,y,f=1,walk=1,has=0;
  if(u<2.2){const e=u/2.2;x=RAID_P[0][0];y=lerp(RAID_P[0][1],RAID_P[1][1],e);}
  else if(u<3){const e=(u-2.2)/0.8;x=lerp(RAID_P[1][0],RAID_P[2][0],e);y=lerp(RAID_P[1][1],RAID_P[2][1],e);}
  else if(u<6){x=RAID_P[2][0];y=RAID_P[2][1];walk=0;has=u>3.4;}
  else if(u<6.8){const e=(u-6)/0.8;x=lerp(RAID_P[2][0],RAID_P[1][0],e);y=lerp(RAID_P[2][1],RAID_P[1][1],e);f=-1;}
  else if(u<9){const e=(u-6.8)/2.2;x=RAID_P[0][0];y=lerp(RAID_P[1][1],RAID_P[0][1]-30,e);f=-1;}
  else return {x:BUSH[0]-6,y:BUSH[1],peek:1,f:1,walk:0,has:0,gone:1};
  return {x,y,f,walk,has,peek:0};}
function bearFig(x,y,f,walk,has,happy){const T=ST.T,st=walk?Math.sin(T*12):0,c='#7A4E33',cd='#5E3A24';
  flip(x,y,f,()=>{ell(0,1,20,5,'rgba(20,60,20,.2)');rr(-14,-12+st*2,7,12,3,cd);rr(8,-12-st*2,7,12,3,cd);ell(0,-18,20,13,c);rr(-10,-12-st*2,7,12,3,c);rr(4,-12+st*2,7,12,3,c);
    circ(16,-28,10,c);circ(10,-37,4,c);circ(21,-37,4,c);circ(10,-37,2,cd);ell(23,-25,5,4,'#C99A6A');circ(27,-26,1.8,'#2B2233');circ(17,-31,1.3,'#2B2233');
    if(happy)ln('#2B2233',1,21,-22,25,-21);
    if(has){rr(18,-22,16,11,3,'#C98A4A');ln('#8A5A30',2,20,-22,26,-30);ln('#8A5A30',2,26,-30,32,-22);rr(18,-20,16,2,0,'#E8443A');}});}
const PAR=[[1806,1134],[1824,1140]];
function camperState(i){const u=fx('raid'),home=PAR[i],dest=[1420+i*22,1176+i*12];
  if(u>11)return null;
  if(u<4)return null;
  if(u<6){const e=ease((u-4)/2);return {x:lerp(home[0],dest[0],e),y:lerp(home[1],dest[1],e),walk:u*12,bang:u>5};}
  if(u<7.5)return {x:dest[0],y:dest[1],walk:0,bang:1,throwing:i===0&&u>6&&u<6.6};
  const e=ease((u-7.5)/3.5);return {x:lerp(dest[0],home[0],e),y:lerp(dest[1],home[1],e),walk:u*10,bang:0};}
K.DYN.push(L=>{if(!inV(1200,820,1860,1220))return;const b=bearState(),u=fx('raid');
  // bush with the bear peeking out
  L.push({y:BUSH[1]+8,f:()=>{if(b.peek&&!b.gone){const T=ST.T,bob=Math.sin(T*1.5)*2;circ(BUSH[0]-12,BUSH[1]-22+bob,9,'#7A4E33');circ(BUSH[0]-18,BUSH[1]-30+bob,3.5,'#7A4E33');circ(BUSH[0]-6,BUSH[1]-30+bob,3.5,'#7A4E33');
      ell(BUSH[0]-10,BUSH[1]-19+bob,4,3,'#C99A6A');circ(BUSH[0]-8,BUSH[1]-20+bob,1.4,'#2B2233');circ(BUSH[0]-14,BUSH[1]-24+bob,1.2,'#2B2233');circ(BUSH[0]-9,BUSH[1]-24+bob,1.2,'#2B2233');
      hit('bear',BUSH[0]-26,BUSH[1]-40,BUSH[0]+4,BUSH[1]-8,{small:1,ref:'camp'});}
    circ(BUSH[0],BUSH[1]-8,14,'#3E9A45');circ(BUSH[0]-14,BUSH[1]-4,11,'#4CAF50');circ(BUSH[0]+13,BUSH[1]-4,11,'#4CAF50');circ(BUSH[0]+2,BUSH[1]-16,8,'#69C45A');
    if(u>6.2&&u<9.5){const e=Math.min(1,(u-6.2)/1);if(u<9.2){const hx=lerp(1420,BUSH[0]+4,e),hy=lerp(1170,BUSH[1]-2,e)-Math.sin(e*Math.PI)*70;rr(hx-5,hy-7,10,10,3,'#F2A33A');rr(hx-5,hy-9,10,3,1,'#E8DCB0');}}}});
  if(!b.peek)L.push({y:b.y,f:()=>{bearFig(b.x,b.y,b.f,b.walk,b.has,u>8);hit('bear',b.x-22,b.y-44,b.x+30,b.y,{small:1,moving:1,ref:'raid'});}});
  // the picnic basket on the table (unless the bear has it)
  L.push({y:1182,f:()=>{if(b.has)return;const [x,y]=BASKET;rr(x-8,y-7,16,10,3,'#C98A4A');ln('#8A5A30',2,x-6,y-7,x,y-14);ln('#8A5A30',2,x,y-14,x+6,y-7);rr(x-8,y-5,16,2,0,'#E8443A');}});
  for(let i=0;i<2;i++){const c=camperState(i);if(!c)continue;L.push({y:c.y,f:()=>{const T=ST.T,bang=c.bang?Math.abs(Math.sin(T*9)):0;
    const [hl,hr]=adult(c.x,c.y,i?'#3CC8F5':'#FF8A3D','#3A5A9A',SKIN[i+1],HAIR[i],1,c.throwing?1:0.6+bang*0.4,0.6+bang*0.4,c.walk);
    if(!c.throwing){circ(hl[0],hl[1],5,'#9AA4B8');ell(hl[0],hl[1]-2,5,1.6,'#C9CED8');}rr(hr[0]-1,hr[1]-6,2,9,1,'#C9CED8');circ(hr[0],hr[1]-7,2.6,'#C9CED8');
    if(c.bang&&Math.random()<0.06)textP(c.x,c.y-44,L3(SAY.clang),'#FFFFFF',13);}});}});
K.UPDATE.push(()=>{const u=fx('raid');
  if(u>3.3&&u<3.4&&!K._r1){K._r1=1;textP(BASKET[0],BASKET[1]-30,'Hihi!','#FFFFFF',14);SND.squeak();}
  if(u>5&&u<5.1&&!K._r2){K._r2=1;S3.clang();textP(1440,1130,L3(SAY.hey),'#FFD23F',15);}
  if(u>6.1&&u<6.2&&!K._r3){K._r3=1;textP(1420,1130,L3(SAY.honey),'#FFD23F',15);SND.whoosh();}
  if(u>8.8&&u<8.9&&!K._r4){K._r4=1;textP(BUSH[0],BUSH[1]-50,'Mmmh!','#FFFFFF',15);SND.yawn();}
  if(u>11){K._r1=K._r2=K._r3=K._r4=0;}});

/* the family arrives in the caravan and pitches a tent... and the wind blows it away */
const PT=[1640,1190];
K.DYN.push(L=>{const u=fx('pitch');if(u>17||!inV(1560,1080,1960,1230))return;
  const door=[1806,1134],fam=(i)=>{const site=[PT[0]+(i?28:-30),PT[1]+(i?4:2)];
    if(u<1.6){const e=ease(u/1.6);return {x:lerp(door[0],site[0],e),y:lerp(door[1]+i*6,site[1],e),walk:u*10};}
    if(u<9.2)return {x:site[0],y:site[1],walk:0};
    if(u<11.5){const e=ease((u-9.2)/2.3);return {x:site[0]+e*90,y:site[1]-e*6,walk:u*14,chase:1};}
    if(u<16){const e=ease((u-11.5)/4.5);return {x:lerp(site[0]+90,door[0],e),y:lerp(site[1]-6,door[1]+i*6,e),walk:u*10};}
    return null;};
  // the tent: poles, cover, pegs, then gone with the wind
  L.push({y:PT[1],f:()=>{const [x,y]=PT;
    if(u>1.6&&u<3){const h=ease((u-1.6)/1.4)*30;ln('#7E889C',2,x-22,y,x,y-h);ln('#7E889C',2,x+22,y,x,y-h);}
    if(u>=3&&u<9.4){const e=ease((u-3)/2);if(u<5)ln('#7E889C',2,x,y,x,y-30);poly('#FFD23F',x-24,y,x,y-30*e,x+24,y);poly('#E8B820',x,y-30*e,x+24,y,x+28,y-3);poly('#3A2A30',x-6,y,x,y-14*e,x+6,y);
      if(u>5)for(const px of [x-28,x+30])rr(px-1,y-3,2,5,0,'#7E889C');}
    if(u>=9.4&&u<13){const a=u-9.4,tx=x+a*a*60+a*40,ty=y-a*70-Math.sin(a*3)*12;g.save();g.translate(tx,ty-15);g.rotate(a*1.8);poly('#FFD23F',-24,15,0,-15,24,15);poly('#3A2A30',-6,15,0,1,6,15);g.restore();}
    if(u>8.4&&u<10.5)for(let k=0;k<5;k++){const wx=x-120+((u-8.4)*260+k*60)%300,wy=y-50+k*12;ln('rgba(255,255,255,.8)',2,wx,wy,wx+30,wy-2);}}});
  for(let i=0;i<2;i++){const c=fam(i);if(!c)continue;L.push({y:c.y,f:()=>{const ham=u>5&&u<6.6&&i===1,cheer=u>6.6&&u<8.4,T=ST.T;
    const yy=ham?c.y+2:c.y,[hl,hr]=i?(()=>{kid(c.x,yy,'#FF5A5F',SKIN[0],HAIR[2],1.3);return [[c.x-6,yy-10],[c.x+6,yy-10+(ham?Math.abs(Math.sin(T*10))*-6:0)]];})()
      :adult(c.x,c.y,'#B78CFF','#3A3F52',SKIN[2],HAIR[1],1,cheer||c.chase?1:0.3,cheer||c.chase?1:0.3,c.walk);
    if(ham){ln('#8A5A3B',2,hr[0],hr[1],hr[0]+5,hr[1]+5);rr(hr[0]+3,hr[1]+3,6,3,1,'#7E889C');}
    if(!i&&u<1.6)rr(hr[0]-3,hr[1]-2,14,6,3,'#FFD23F');}});}});
K.UPDATE.push(()=>{const u=fx('pitch');
  if(u>5&&u<5.1&&!K._p1){K._p1=1;S3.hammer();}
  if(u>6.6&&u<6.7&&!K._p2){K._p2=1;textP(PT[0],PT[1]-50,L3(SAY.done),'#FFFFFF',16);SND.yay();}
  if(u>8.4&&u<8.5&&!K._p3){K._p3=1;S3.gust();say(L3(WIND));}
  if(u>9.6&&u<9.7&&!K._p4){K._p4=1;textP(PT[0]+40,PT[1]-60,L3(SAY.stop),'#FFD23F',15);}
  if(u>17)K._p1=K._p2=K._p3=K._p4=0;});

/* =============================================================
   TAPS
============================================================= */
const oldVolcano=TAP.volcano,oldBear=TAP.bear,oldCampfire=TAP.campfire;
Object.assign(TAP,{
  volcano:(...a)=>{const r=oldVolcano&&oldVolcano(...a);if(fx('valleyB')>6){act('valleyB');valleyBombs();}return r;},
  trex:()=>{act('trex');S3.roar();if(!TR.mode&&SCARE()===0){TR.mode='trike';TR.t0=ST.T;TR.x0=trexHome(ST.T);later(3.6,()=>{textP(1840,350,L3(SAY.chaseTrike),'#FFD23F',15);S3.thump();});
    later(4.2,()=>textP(1980,300,L3(SAY.ouch),'#FFFFFF',15));return CHASE[li()];}},
  dinovalley:()=>{act('trex');S3.roar();},
  dinojeep:()=>{if(OUT()||jeepState().u<99)return true;TR.jt0=ST.T;S3.engine();later(RIDE.wait,()=>{if(!TR.mode||TR.mode==='jeep'){TR.mode='jeep';TR.t0=ST.T;TR.x0=trexHome(ST.T);act('trex');S3.roar();}});},
  explorer:()=>{act('explorer');S3.flash();textP(EXX+10,EXY-60,L3(SAY.click),'#FFFFFF',14);},
  para:()=>{act('para');S3.toot();textP(PAX-30,PAY-100,L3(SAY.toot),'#FFFFFF',15);},
  spino:()=>{act('spino');SND.splash();later(1.2,()=>{SND.splash();textP(SPX-60,SPY-70,L3(SAY.fish),'#FFFFFF',14);});},
  swamp:(r,x,y)=>{SND.splash();burst(x,y,'drop',8,'#FFFFFF',0.5);},
  anky:()=>{act('anky');later(0.15,S3.thump);},
  footprint:k=>{if(fx('fp'+k)<9)return true;act('fp'+k);S3.dig();const [x,y]=FP[k];burst(x,y,'drop',10,'#8A6A3A',0.7);return FOSSILS[k][li()];},
  fossil:k=>{act('fossil'+k);SND.ding();},
  tent:k=>{if(fx('tent'+k)<4.5)return true;const s=SURP[surpN++%SURP.length];TS[k]=s;act('tent'+k);
    ({sleepy:SND.yawn,dog:S3.bark,raccoon:SND.squeak,snore:S3.snore,ghost:S3.boo})[s]();
    if(s==='ghost')act('boo');return TENT_SAY[s][li()];},
  campfire:(...a)=>{if(ST.NIGHT>0.4&&fx('story')>8){act('story');later(2.8,()=>{TS[1]='ghost';act('tent1');act('boo');S3.boo();textP(TENTS[1][0],TENTS[1][1]-70,L3(SAY.boo),'#FFFFFF',18);});return STORY[li()];}
    return oldCampfire&&oldCampfire(...a);},
  singalong:()=>{act('singalong');S3.song();},
  canoe:()=>{if(fx('canoe')<4)return true;act('canoe');later(0.5,()=>{SND.splash();const c=canoePos();burst(c.x,c.y,'drop',14,'#FFFFFF',0.8);textP(c.x,c.y-30,L3(SAY.splash),'#FFFFFF',15);});},
  angler:()=>{if(fx('angler')<4)return true;catchN++;act('angler');SND.splash();const k=(catchN+2)%3;if(k===1)later(0.7,SND.yay);return CATCH[k][li()];},
  hammock:()=>{if(fx('hammock')<4.6)return true;act('hammock');SND.whoosh();later(1.4,()=>{S3.thump();textP(HMX,HMY-30,L3(SAY.bump),'#FFFFFF',15);});},
  bear:(r,...a)=>{if(r==='camp'){if(fx('raid')<11)return true;act('raid');SND.yawn();return RAID[li()];}if(r==='raid')return true;return oldBear&&oldBear(r,...a);},
  picnic:()=>{if(fx('raid')<11)return;act('raid');return RAID[li()];},
  caravan:()=>{SND.horn();if(fx('pitch')<17)return;act('pitch');return PITCH[li()];}});
}
