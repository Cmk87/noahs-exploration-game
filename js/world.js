/* =============================================================
   WORLD — a real, zoomable map.
   Pinch with two fingers (or ➕ ➖) to zoom, drag to move, double-tap
   to zoom in. Tap a continent to fly into it; zoomed in, every country
   shows its flag and name, and tapping one says it. Quizzes: continents,
   "Wo ist Spanien?", flags, and the five oceans. A wrong tap teaches the
   name of what was tapped ("Das ist Frankreich").
   Projection: Miller cylindrical — shapes stay recognisable when zoomed.
============================================================= */
const CONTINENTS=[
 {k:'AF',col:'#F2A93B',lab:[20,6],view:[-20,-36,52,38],
  es:['África','Aquí viven los leones y los elefantes.'],en:['Africa','Lions and elephants live here.'],de:['Afrika','Hier leben Löwen und Elefanten.'],nb:['Afrika','Her lever løver og elefanter.']},
 {k:'EU',col:'#6FD08C',lab:[15,53],view:[-25,35,45,71],
  es:['Europa','Aquí están España y Alemania.'],en:['Europe','Spain and Germany are here.'],de:['Europa','Hier sind Spanien und Deutschland.'],nb:['Europa','Her er Spania og Tyskland.']},
 {k:'AS',col:'#F07B7B',lab:[90,45],view:[25,-11,150,62],
  es:['Asia','Es el continente más grande de todos.'],en:['Asia','It is the biggest continent of all.'],de:['Asien','Es ist der größte Kontinent von allen.'],nb:['Asia','Det er det største kontinentet av alle.']},
 {k:'NA',col:'#64B8F0',lab:[-100,47],view:[-170,7,-52,83],
  es:['América del Norte','Aquí están Canadá y Estados Unidos.'],en:['North America','Canada and the United States are here.'],de:['Nordamerika','Hier sind Kanada und die USA.'],nb:['Nord-Amerika','Her er Canada og USA.']},
 {k:'SA',col:'#C890F0',lab:[-60,-15],view:[-84,-56,-33,13],
  es:['América del Sur','Aquí está la selva del Amazonas.'],en:['South America','The Amazon rainforest is here.'],de:['Südamerika','Hier ist der Amazonas-Regenwald.'],nb:['Sør-Amerika','Her er Amazonas-regnskogen.']},
 {k:'OC',col:'#F0D85A',lab:[134,-25],view:[110,-48,180,-5],
  es:['Oceanía','Aquí están Australia y los canguros.'],en:['Oceania','Here is Australia, where the kangaroos live.'],de:['Ozeanien','Hier sind Australien und die Kängurus.'],nb:['Oseania','Her er Australia og kenguruene.']},
 {k:'AN',col:'#E4F0F6',lab:[0,-75],view:[-180,-85,180,-60],
  es:['la Antártida','Es el lugar más frío, lleno de pingüinos.'],en:['Antarctica','It is the coldest place, full of penguins.'],de:['die Antarktis','Der kälteste Ort, voller Pinguine.'],nb:['Antarktis','Det er det kaldeste stedet, fullt av pingviner.']}
];
const OCEANS=[
 {k:'atl',lab:[[-37,28],[-14,-30]],de:['der Atlantik','Atlantik'],nb:['Atlanterhavet','Atlanteren'],en:['the Atlantic Ocean','Atlantic'],es:['el océano Atlántico','Atlántico']},
 {k:'pac',lab:[[-140,8],[168,18]],de:['der Pazifik','Pazifik'],nb:['Stillehavet','Stillehavet'],en:['the Pacific Ocean','Pacific'],es:['el océano Pacífico','Pacífico']},
 {k:'ind',lab:[[78,-22]],de:['der Indische Ozean','Indischer Ozean'],nb:['Det indiske hav','Indiske hav'],en:['the Indian Ocean','Indian Ocean'],es:['el océano Índico','Índico']},
 {k:'arc',lab:[[-10,79]],de:['das Nordpolarmeer','Nordpolarmeer'],nb:['Nordishavet','Nordishavet'],en:['the Arctic Ocean','Arctic Ocean'],es:['el océano Ártico','Ártico']},
 {k:'sou',lab:[[40,-62]],de:['das Südpolarmeer','Südpolarmeer'],nb:['Sørishavet','Sørishavet'],en:['the Southern Ocean','Southern Ocean'],es:['el océano Antártico','Antártico']}
];
/* Introduce familiar countries in this order before widening the search. */
const TIERS=[
 ['CA','US','DE','FR','ES','PT','MX'],
 ['EG','RU','CN','JP','GB','IT','BR','AU','IN'],
 ['CH','BE','AT','NL','NO','SE','FI','DK','IE','GR','PL','TR','AR','CO','ZA','MA','NZ','KR','TH'],
 ['CL','PE','IS','GL','CU','VE','ID','PH','VN','MY','SA','AE','IL','JO','IR','IQ','PK','UA','RO','HU','CZ','HR','BG','RS',
  'KE','NG','ET','TZ','DZ','TN','GH','KZ','MN','UY','PY','BO','EC','JM','MG','CD','AO','SD','LY','NP','LK']];
/* fact questions: always say that the answer is a continent */
const GEO_Q=[
 {a:'OC',es:'¿En qué continente viven los canguros?',en:'On which continent do kangaroos live?',de:'Auf welchem Kontinent leben Kängurus?',nb:"På hvilket kontinent lever kenguruer?"},
 {a:'SA',es:'¿En qué continente está la selva del Amazonas?',en:'On which continent is the Amazon rainforest?',de:'Auf welchem Kontinent ist der Amazonas-Regenwald?',nb:"På hvilket kontinent er Amazonas-regnskogen?"},
 {a:'AS',es:'¿En qué continente viven los pandas?',en:'On which continent do pandas live?',de:'Auf welchem Kontinent leben Pandas?',nb:"På hvilket kontinent lever pandaer?"},
 {a:'AF',es:'¿En qué continente viven las cebras?',en:'On which continent do zebras live?',de:'Auf welchem Kontinent leben Zebras?',nb:"På hvilket kontinent lever sebraer?"},
 {a:'AF',es:'¿En qué continente están las pirámides de Egipto?',en:'On which continent are the pyramids of Egypt?',de:'Auf welchem Kontinent sind die Pyramiden von Ägypten?',nb:"På hvilket kontinent er pyramidene i Egypt?"},
 {a:'AN',es:'¿Qué continente es el más frío, con hielo y pingüinos?',en:'Which continent is the coldest, with ice and penguins?',de:'Welcher Kontinent ist ganz kalt, mit Eis und Pinguinen?',nb:"Hvilket kontinent er kaldest, med is og pingviner?"},
 {a:'AS',es:'¿Cuál es el continente más grande?',en:'Which is the biggest continent?',de:'Welcher ist der größte Kontinent?',nb:"Hvilket er det største kontinentet?"},
 {a:'EU',es:'¿En qué continente vivimos nosotros?',en:'Which continent do we live on?',de:'Auf welchem Kontinent wohnen wir?',nb:"Hvilket kontinent bor vi på?"},
 {a:'NA',es:'¿En qué continente viven los bisontes?',en:'On which continent do bison live?',de:'Auf welchem Kontinent leben Bisons?',nb:"På hvilket kontinent lever bisoner?"}
];

/* ---------- projection + data ---------- */
const DEG=Math.PI/180;
const projY=lat=>-1.25*Math.log(Math.tan(Math.PI/4+0.4*Math.max(-85,Math.min(85,lat))*DEG))/DEG;
const unprojY=y=>(Math.atan(Math.exp(-y*DEG/1.25))-Math.PI/4)/0.4/DEG;
const mapFlags=new Map();
function mapFlag(code){
  if(!mapFlags.has(code)){
    const img=new Image();
    img.onload=redraw;
    img.src=flagPath(code);
    mapFlags.set(code,img);
  }
  return mapFlags.get(code);
}
const COUNTRIES=WORLD_COUNTRIES.map(([a2,cont,enc])=>{
  let bx0=1e9,by0=1e9,bx1=-1e9,by1=-1e9,best=null,bestA=-1,mainBox=null;
  const rings=enc.split(';').map(r=>{
    const v=r.split(',').map(Number),pts=new Float32Array(v.length);
    let x=0,y=0,x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
    for(let i=0;i<v.length;i+=2){x+=v[i];y+=v[i+1];const px=x/WORLD_Q,py=projY(y/WORLD_Q);pts[i]=px;pts[i+1]=py;
      x0=Math.min(x0,px);x1=Math.max(x1,px);y0=Math.min(y0,py);y1=Math.max(y1,py);}
    bx0=Math.min(bx0,x0);bx1=Math.max(bx1,x1);by0=Math.min(by0,y0);by1=Math.max(by1,y1);
    let A=0,cx=0,cy=0;for(let i=0;i<pts.length;i+=2){const j=(i+2)%pts.length,c=pts[i]*pts[j+1]-pts[j]*pts[i+1];A+=c;cx+=(pts[i]+pts[j])*c;cy+=(pts[i+1]+pts[j+1])*c;}
    if(Math.abs(A)>bestA){bestA=Math.abs(A);best=A?[cx/(3*A),cy/(3*A)]:[pts[0],pts[1]];mainBox=[x0,y0,x1,y1];}
    return pts;
  });
  const path=new Path2D();rings.forEach(p=>{path.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)path.lineTo(p[i],p[i+1]);path.closePath();});
  let h=0;for(const ch of a2)h=h*31+ch.charCodeAt(0);
  return {a2,cont,rings,path,mainBox,box:[bx0,by0,bx1,by1],lab:best,area:bestA/2,shade:(h%7)/7};
});
const C_BY={};for(const c of COUNTRIES)if(!C_BY[c.a2]||c.area>C_BY[c.a2].area)C_BY[c.a2]=c;   // Australia also has a tiny reef entry
/* the generated names (i18n-iso-countries) in a few places read like a list entry, not like speech */
const NAME_FIX={en:{FK:'Falkland Islands',VI:'US Virgin Islands',AX:'Åland Islands',GM:'Gambia'},
  es:{PG:'Papúa Nueva Guinea',SR:'Surinam',BJ:'Benín',BW:'Botsuana',BH:'Baréin',FJ:'Fiyi',GW:'Guinea-Bisáu'}};
const cName=c=>(NAME_FIX[lang]&&NAME_FIX[lang][c.a2])||(WORLD_NAMES[lang]&&WORLD_NAMES[lang][c.a2])||c.a2;
/* countries that take an article (and sometimes a plural verb) in a sentence */
const C_ART={
 de:{NL:['die',1],US:['die',1],AE:['die',1],PH:['die',1],BS:['die',1],SB:['die',1],CH:['die'],TR:['die'],UA:['die'],MN:['die'],SK:['die'],
     DO:['die'],CG:['die'],GM:['die'],CF:['die'],CI:['die'],EH:['die'],AQ:['die'],IR:['der'],IQ:['der'],SD:['der'],SS:['der'],TD:['der'],LB:['der'],YE:['der'],CD:['der'],VA:['der'],NE:['der']},
 en:{NL:['the',1],CF:['the'],US:['the'],GB:['the'],PH:['the',1],BS:['the',1],SB:['the',1],FO:['the',1],KY:['the',1],MH:['the',1],TC:['the',1],GM:['the'],AE:['the'],DO:['the'],VA:['the'],CD:['the'],CG:['the']},
 es:{NL:['los',1],GB:['el'],AE:['los',1],AQ:['la'],CF:['la'],DO:['la'],CD:['la'],FO:['las',1],FK:['las',1],KY:['las',1],SB:['las',1],MH:['las',1],BM:['las',1],BS:['las',1],KM:['las',1],SC:['las',1],TC:['las',1]},
 nb:{}};
function cNP(c){const a=(C_ART[lang]||{})[c.a2];return {np:(a?a[0]+' ':'')+cName(c),pl:!!(a&&a[1])};}
const deDel=t=>t.replace(/\bde el\b/g,'del');
const contOf=k=>CONTINENTS.find(c=>c.k===k);
const WX0=-180,WX1=180,WY0=projY(84),WY1=projY(-85);   // world frame, down over the ice
function antEdge(lon){return -62+Math.sin(lon*DEG*2)*2.4+Math.sin(lon*DEG*5)*1.1;}
const ANT_PTS=[];
for(let lon=-180;lon<=180;lon+=12)ANT_PTS.push([lon,antEdge(lon)]);
ANT_PTS.push([180,-85],[-180,-85]);
function polyHas(pts,x,y){
  let inside=false;
  for(let i=0,j=pts.length-1;i<pts.length;j=i++){
    const yi=pts[i][1],yj=pts[j][1];
    if((yi>y)!==(yj>y)&&x<(pts[j][0]-pts[i][0])*(y-yi)/(yj-yi||0.00001)+pts[i][0])inside=!inside;
  }
  return inside;
}
/* Antarctica is ice, not a country outline. A tap on that ice is the continent. */
function iceAt(lon,lat){return lat<-55&&polyHas(ANT_PTS,lon,lat)?'AN':null;}
const ANT_PATH=new Path2D();
ANT_PTS.forEach((p,i)=>{const x=p[0],y=projY(p[1]);i?ANT_PATH.lineTo(x,y):ANT_PATH.moveTo(x,y);});
ANT_PATH.closePath();
function geoOnMap(lon,lat){const y=projY(lat);return lon>=WX0&&lon<=WX1&&y>=WY0&&y<=WY1;}
/* every quiz answer has a point that is on the map and that a tap would count */
function geoQuizGaps(){
  const bad=[];
  CONTINENTS.forEach(ct=>{
    if(ct.k==='AN'){if(iceAt(0,-75)!=='AN'||!geoOnMap(0,-75))bad.push('AN');return;}
    const c=COUNTRIES.filter(x=>x.cont===ct.k).sort((a,b)=>b.area-a.area)[0];
    if(!c){bad.push(ct.k);return;}
    const lon=c.lab[0],lat=unprojY(c.lab[1]);
    if(contAt(c,lon)!==ct.k||!geoOnMap(lon,lat))bad.push(ct.k);
  });
  OCEANS.forEach(o=>{const [lo,la]=o.lab[0];if(oceanAt(lo,la)!==o.k||!geoOnMap(lo,la))bad.push(o.k);});
  GEO_Q.forEach(q=>{if(!CONTINENTS.some(c=>c.k===q.a))bad.push('q '+q.a);if(q.a==='AN'&&iceAt(0,-75)!=='AN')bad.push('q tap AN');});
  countryPool(5).forEach(a=>{const c=C_BY[a];if(!c||!geoOnMap(c.lab[0],unprojY(c.lab[1])))bad.push(a);});
  return bad;
}
function pointIn(c,x,y){
  if(x<c.box[0]||x>c.box[2]||y<c.box[1]||y>c.box[3])return false;
  let inside=false;
  for(const p of c.rings){for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
    const yi=p[i+1],yj=p[j+1];if((yi>y)!==(yj>y)&&x<(p[j]-p[i])*(y-yi)/(yj-yi)+p[i])inside=!inside;}}
  return inside;
}
const flagSlots=new WeakMap();
function flagSlot(c){
  if(flagSlots.has(c))return flagSlots.get(c);
  let best=null;
  function consider(x,y){
    if(!pointIn(c,x,y))return null;
    let nearest=Infinity;
    // Scale X by 3/4 so a 4:3 flag is square. Its half-size is
    // limited by the nearest border, measured along the square's axes.
    for(const ring of c.rings){
      for(let j=ring.length-2,i=0;i<ring.length;j=i,i+=2){
        const ax=(ring[j]-x)*.75,ay=ring[j+1]-y;
        const bx=(ring[i]-x)*.75,by=ring[i+1]-y;
        if(Math.min(ax,bx)>nearest||Math.max(ax,bx)<-nearest||Math.min(ay,by)>nearest||Math.max(ay,by)<-nearest)continue;
        const dx=bx-ax,dy=by-ay;
        nearest=Math.min(nearest,Math.max(Math.abs(ax),Math.abs(ay)),Math.max(Math.abs(bx),Math.abs(by)));
        // The closest point is an endpoint or where |X| and |Y| become equal.
        const same=(ay-ax)/(dx-dy),opposite=(-ay-ax)/(dx+dy);
        if(same>0&&same<1)nearest=Math.min(nearest,Math.abs(ax+same*dx));
        if(opposite>0&&opposite<1)nearest=Math.min(nearest,Math.abs(ax+opposite*dx));
      }
    }
    const slot={x,y,halfHeight:nearest};
    if(!best||slot.halfHeight>best.halfHeight)best=slot;
    return slot;
  }
  const center=consider(...c.lab);
  const [x0,y0,x1,y1]=c.mainBox;
  for(let row=0;row<6;row++)for(let col=0;col<6;col++){
    consider(x0+(col+.5)*(x1-x0)/6,y0+(row+.5)*(y1-y0)/6);
  }
  if(center&&center.halfHeight>=best.halfHeight*.90)best=center;
  flagSlots.set(c,best);return best;
}
const countryAt=(x,y)=>{let hit=null;for(const c of COUNTRIES)if(pointIn(c,x,y)&&(!hit||c.area<hit.area))hit=c;return hit;};
/* the five oceans as lon/lat boxes, matching oceanAt() below; drawn in their own colours in the ocean game */
const OCEAN_BOX={pac:[[-180,85,180,-85]],atl:[[-100,66,42,20],[-89,20,40,15],[-83.5,15,40,10],[-84,10,20,9.2],[-77,9.2,20,8.5],[-62,8.5,20,0],[-68,0,20,-58]],ind:[[20,30,100,-58],[100,-10,147,-58]],arc:[[-180,85,180,66]],sou:[[-180,-58,180,-85]]};
const OCEAN_COL={pac:'#2F7FD1',atl:'#22A7B8',ind:'#5C6FD6',arc:'#8FD0EE',sou:'#5FB2E2'};
function drawOceans(now){const pulse=0.5+0.5*Math.sin(now/180);
  for(const k of ['pac','atl','ind','arc','sou']){mx.fillStyle=GEO.hint===k?`rgba(255,212,0,${0.5+0.4*pulse})`:OCEAN_COL[k];
    for(const [l0,a0,l1,a1] of OCEAN_BOX[k]){const y0=projY(a0),y1=projY(a1);mx.fillRect(l0,y0,l1-l0,y1-y0);}}
  mx.strokeStyle='rgba(255,255,255,.75)';mx.lineWidth=1.6/CAM.k;mx.setLineDash([6/CAM.k,5/CAM.k]);mx.beginPath();
  const L=(l0,a0,l1,a1)=>{mx.moveTo(l0,projY(a0));mx.lineTo(l1,projY(a1));};
  L(-180,66,180,66);L(-180,-58,180,-58);[[-100,66],[-100,20],[-89,20],[-89,15],[-83.5,15],[-83.5,10],[-84,10],[-84,9.2],[-77,9.2],[-77,8.5],[-62,8.5],[-62,0]].reduce((a,b)=>(L(a[0],a[1],b[0],b[1]),b));L(40,66,40,30);L(20,30,20,-58);L(100,30,100,-10);L(147,-10,147,-58);L(-68,0,-68,-58);
  mx.stroke();mx.setLineDash([]);}
function oceanAt(lon,lat){
  if(lon>46&&lon<55.5&&lat>36&&lat<47.5)return null;     // the Caspian Sea is a lake, not an ocean
  if(lat>66)return 'arc';if(lat<-58)return 'sou';
  if(lon>=20&&lon<=100&&lat<=30)return 'ind';
  if(lon>100&&lon<=147&&lat<-10)return 'ind';
  if(OCEAN_BOX.atl.some(([l0,a0,l1,a1])=>lon>=l0&&lon<=l1&&lat<=a0&&lat>=a1))return 'atl';
  return 'pac';
}

/* ---------- camera ---------- */
const mapC=$('map'),mx=mapC.getContext('2d');
let MW=360,MH=360,CAM={x:0,y:0,k:1},camAnim=null,mapDirty=false;
const kWorld=()=>Math.min(MW/(WX1-WX0),MH/(WY1-WY0));
function viewOf(x0,y0,x1,y1,pad){const k=Math.min(MW/(x1-x0),MH/(y1-y0))*(pad||0.92);return {x:(x0+x1)/2-MW/2/k,y:(y0+y1)/2-MH/2/k,k};}
/* Fit the main landmass with room for its neighbours. Overseas territories
   and distant islands should not force a continent-sized quiz view. */
function countryView(c,fill=.44){
  const [x0,y0,x1,y1]=c.mainBox;
  const view=viewOf(x0,y0,x1,y1,fill);
  const regionalZoom=kWorld()*1.28;
  if(view.k>=regionalZoom)return view;
  return {x:(x0+x1)/2-MW/(2*regionalZoom),y:(y0+y1)/2-MH/(2*regionalZoom),k:regionalZoom};
}
/* Country-guessing view: show surrounding neighbours and sea/region context
   so island nations (like Japan) and smaller countries are not zoomed in too tightly. */
function countryGuessView(c){
  const [x0,y0,x1,y1]=c.mainBox;
  const view=countryView(c,.24);
  const maxZoom=kWorld()*12;
  if(view.k<=maxZoom)return view;
  return {x:(x0+x1)/2-MW/(2*maxZoom),y:(y0+y1)/2-MH/(2*maxZoom),k:maxZoom};
}
const viewLL=(l0,a0,l1,a1)=>viewOf(l0,projY(a1),l1,projY(a0));
const worldView=()=>viewOf(WX0,WY0,WX1,WY1,1);
function clampCam(c){
  const kmin=kWorld()*0.9;c.k=Math.max(kmin,Math.min(kWorld()*60,c.k));
  const vw=MW/c.k,vh=MH/c.k;
  c.x=Math.max(WX0-vw*0.4,Math.min(WX1-vw*0.6,c.x));c.y=Math.max(WY0-vh*0.4,Math.min(projY(-85)-vh*0.6,c.y));return c;
}
function flyTo(v,ms){const from={...CAM},to=clampCam({...v}),t0=performance.now(),d=ms||650;
  camAnim={from,to,t0,d};redraw();}
const toWorld=(sx,sy)=>[CAM.x+sx/CAM.k,CAM.y+sy/CAM.k];
function zoomAt(sx,sy,f){const [wx,wy]=toWorld(sx,sy);CAM.k*=f;CAM.x=wx-sx/CAM.k;CAM.y=wy-sy/CAM.k;clampCam(CAM);redraw();}
function fitMap(){
  const r=mapC.getBoundingClientRect();if(!r.width)return;
  const dpr=DPRX(2.5),w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);
  const first=!MW||MW===360&&MH===360;MW=r.width;MH=r.height;
  if(mapC.width!==w||mapC.height!==h){mapC.width=w;mapC.height=h;}
  if(first||CAM.k<kWorld()*0.5)Object.assign(CAM,worldView());clampCam(CAM);redraw();
}
new ResizeObserver(fitMap).observe(mapC);

/* ---------- drawing ---------- */
let GEO={mode:'explore',sel:null,selCont:null,flash:null,target:null,q:'',miss:0,glow:null};
function redraw(){if(!mapDirty){mapDirty=true;requestAnimationFrame(drawMap);}}
function drawMap(now){
  mapDirty=false;if(typeof activeTab==='undefined'||activeTab!=='geo')return;
  now=now||performance.now();
  if(camAnim){const t=Math.min(1,(now-camAnim.t0)/camAnim.d),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,A=camAnim.from,B=camAnim.to;
    const lk=Math.log(A.k)+(Math.log(B.k)-Math.log(A.k))*e;CAM.k=Math.exp(lk);
    const cxA=A.x+MW/2/A.k,cyA=A.y+MH/2/A.k,cxB=B.x+MW/2/B.k,cyB=B.y+MH/2/B.k;
    CAM.x=cxA+(cxB-cxA)*e-MW/2/CAM.k;CAM.y=cyA+(cyB-cyA)*e-MH/2/CAM.k;if(t>=1)camAnim=null;}
  const g=mx,dpr=mapC.width/MW;
  g.setTransform(dpr,0,0,dpr,0,0);
  const sea=g.createLinearGradient(0,0,0,MH);sea.addColorStop(0,'#2C86D9');sea.addColorStop(1,'#165FAE');g.fillStyle=sea;g.fillRect(0,0,MW,MH);
  g.save();g.setTransform(dpr*CAM.k,0,0,dpr*CAM.k,-CAM.x*CAM.k*dpr,-CAM.y*CAM.k*dpr);
  if(GEO.mode==='oceans')drawOceans(now);
  else{
    const pulseIce=0.5+0.5*Math.sin(now/180);
    g.fillStyle=GEO.hint==='AN'&&GEO.mode==='continents'?`rgba(255,212,0,${0.55+0.45*pulseIce})`:(GEO.selCont==='AN'?'#D5E8F4':'#F4FBFF');
    g.fill(ANT_PATH);
    g.strokeStyle='rgba(90,140,180,.85)';g.lineWidth=1.4/CAM.k;g.stroke(ANT_PATH);
  }
  const vx0=CAM.x,vy0=CAM.y,vx1=CAM.x+MW/CAM.k,vy1=CAM.y+MH/CAM.k,zoomed=CAM.k>kWorld()*1.7;
  const pulse=0.5+0.5*Math.sin(now/180);
  for(const c of COUNTRIES){
    if(c.box[2]<vx0||c.box[0]>vx1||c.box[3]<vy0||c.box[1]>vy1)continue;
    const base=contOf(c.cont).col;
    let fill=zoomed?shadeCol(base,c.shade):base;
    if(GEO.selCont===c.cont&&!zoomed)fill=shadeCol(base,-0.6);
    if(GEO.hint&&GEO.mode==='continents'&&GEO.hint===c.cont)fill=`rgba(255,212,0,${0.55+0.45*pulse})`;
    if(GEO.glow===c.a2)fill=`rgba(255,212,0,${0.55+0.45*pulse})`;
    if(GEO.sel===c.a2)fill='#FFD400';
    if(GEO.flash&&GEO.flash.a2===c.a2&&now<GEO.flash.until)fill=GEO.flash.ok?'#2ED17A':'#FF6B5E';
    g.fillStyle=fill;g.fill(c.path);
  }
  g.lineJoin='round';g.strokeStyle='rgba(5,6,15,.55)';g.lineWidth=(zoomed?1:0.6)/CAM.k;
  for(const c of COUNTRIES){if(c.box[2]<vx0||c.box[0]>vx1||c.box[3]<vy0||c.box[1]>vy1)continue;g.stroke(c.path);}
  const hot=GEO.sel||GEO.glow;if(hot&&C_BY[hot]){g.strokeStyle='#05060F';g.lineWidth=3/CAM.k;g.stroke(C_BY[hot].path);}
  g.restore();
  /* labels in screen space */
  const S=(x,y)=>[(x-CAM.x)*CAM.k,(y-CAM.y)*CAM.k];
  g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
  const label=(t,x,y,size,col,italic)=>{g.font=`${italic?'italic ':''}bold ${size}px "Trebuchet MS",Verdana,sans-serif`;
    g.lineWidth=Math.max(3,size*0.28);g.strokeStyle='rgba(5,6,15,.85)';g.strokeText(t,x,y);g.fillStyle=col;g.fillText(t,x,y);};
  // Hide written answers during quizzes. Flags remain as visual clues.
  const asking=GEO.mode!=='explore'&&(GEO.target||GEO.glow);
  const flags=new Map();
  if(zoomed||((GEO.mode==='countries'||GEO.mode==='flags')&&CAM.k>kWorld()*1.25)){
    for(const c of COUNTRIES){
      const [x0,y0,x1,y1]=c.box;
      if(C_BY[c.a2]!==c||x1<vx0||x0>vx1||y1<vy0||y0>vy1||(x1-x0)*CAM.k<20||(y1-y0)*CAM.k<15)continue;
      const slot=flagSlot(c);
      if(!slot)continue;
      const fh=Math.min(28,2*(slot.halfHeight*CAM.k-1.25)),fw=fh*4/3;
      if(fw<17)continue;
      const [x,y]=S(slot.x,slot.y);
      if(x-fw/2<1||x+fw/2>MW-1||y-fh/2<1||y+fh/2>MH-1)continue;
      flags.set(c,{x,y,w:fw,h:fh});
      const flag=mapFlag(c.a2);
      if(flag.complete&&flag.naturalWidth){
        g.drawImage(flag,x-fw/2,y-fh/2,fw,fh);
        g.strokeStyle='rgba(16,26,52,.45)';g.lineWidth=.75;
        g.strokeRect(x-fw/2,y-fh/2,fw,fh);
      }
    }
  }
  if(!zoomed){
    if(!(asking&&GEO.mode==='oceans'))OCEANS.forEach(o=>o.lab.forEach(([lo,la])=>{const [x,y]=S(lo,projY(la));label(o[lang][1],x,y,Math.max(10,Math.min(15,MW/30)),'#BFE4FF',true);}));
    if(!(asking&&GEO.mode==='continents'))CONTINENTS.forEach(c=>{const [x,y]=S(c.lab[0],projY(c.lab[1]));label(c[lang][0].replace(/^(la|die|the)\s+/i,''),x,y,Math.max(12,Math.min(19,MW/22)),'#fff');});
  }else if(!asking){
    const placed=[...flags.values()].map(({x,y,w,h})=>[x-w/2,y-h/2,x+w/2,y+h/2]);
    const cand=COUNTRIES.map(c=>{const w=(c.box[2]-c.box[0])*CAM.k,h=(c.box[3]-c.box[1])*CAM.k;return {c,w,h};})
      .filter(o=>o.w>34&&o.h>16&&o.c.box[2]>vx0&&o.c.box[0]<vx1&&o.c.box[3]>vy0&&o.c.box[1]<vy1).sort((a,b)=>b.c.area-a.c.area);
    for(const {c,w} of cand){
      const ts=Math.max(10,Math.min(15,w*0.12)),flag=flags.get(c);
      const [x,y]=flag?[flag.x,flag.y+flag.h/2+ts*.72]:S(c.lab[0],c.lab[1]);
      const name=cName(c),tw=name.length*ts*.55,R=[x-tw/2,y-ts/2,x+tw/2,y+ts/2];
      if(placed.some(q=>R[0]<q[2]&&R[2]>q[0]&&R[1]<q[3]&&R[3]>q[1]))continue;placed.push(R);
      label(name,x,y,ts,c.a2===GEO.sel?'#FFD400':'#fff');
    }
  }
  if(GEO.mode==='oceans'&&!asking)OCEANS.forEach(o=>o.lab.forEach(([lo,la])=>{const [x,y]=S(lo,projY(la));label(o[lang][1],x,y,Math.max(11,Math.min(16,MW/28)),'#FFFFFF',true);}));
  if(camAnim||GEO.glow||GEO.hint||(GEO.flash&&now<GEO.flash.until))redraw();
}
function shadeCol(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16&255,g=n>>8&255,b=n&255;
  if(f<0){f=-f;r*=1-f*0.35;g*=1-f*0.35;b*=1-f*0.35;}else{const m=0.82+f*0.3;r=Math.min(255,r*m+20*f);g=Math.min(255,g*m+20*f);b=Math.min(255,b*m+20*f);}
  return `rgb(${r|0},${g|0},${b|0})`;}

/* ---------- touch: pinch, drag, tap, double-tap ---------- */
const mPtr=new Map();let gStart=null,lastTapT=0,lastTapXY=[0,0];
const mxy=e=>{const r=mapC.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];};
mapC.addEventListener('pointerdown',e=>{e.preventDefault();ac();try{mapC.setPointerCapture(e.pointerId);}catch(_){}
  mPtr.set(e.pointerId,mxy(e));camAnim=null;
  if(mPtr.size===1)gStart={t:performance.now(),p:mxy(e),moved:false,cam:{...CAM}};
  if(mPtr.size===2){const [a,b]=[...mPtr.values()];gStart={pinch:true,d:Math.hypot(a[0]-b[0],a[1]-b[1]),mid:[(a[0]+b[0])/2,(a[1]+b[1])/2],cam:{...CAM},moved:true};}
});
mapC.addEventListener('pointermove',e=>{
  if(!mPtr.has(e.pointerId)||!gStart)return;e.preventDefault();mPtr.set(e.pointerId,mxy(e));
  if(mPtr.size>=2&&gStart.pinch){const [a,b]=[...mPtr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),mid=[(a[0]+b[0])/2,(a[1]+b[1])/2],C0=gStart.cam;
    const wx=C0.x+gStart.mid[0]/C0.k,wy=C0.y+gStart.mid[1]/C0.k;CAM.k=C0.k*d/gStart.d;CAM.x=wx-mid[0]/CAM.k;CAM.y=wy-mid[1]/CAM.k;clampCam(CAM);redraw();return;}
  if(mPtr.size===1&&!gStart.pinch){const p=mxy(e),dx=p[0]-gStart.p[0],dy=p[1]-gStart.p[1];
    if(Math.hypot(dx,dy)>8)gStart.moved=true;
    if(gStart.moved){CAM.x=gStart.cam.x-dx/CAM.k;CAM.y=gStart.cam.y-dy/CAM.k;clampCam(CAM);redraw();}}
});
const mEnd=e=>{
  if(!mPtr.has(e.pointerId))return;const p=mPtr.get(e.pointerId);mPtr.delete(e.pointerId);
  if(gStart&&gStart.pinch){if(mPtr.size>=2){const [a,b]=[...mPtr.values()];gStart={pinch:true,d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,mid:[(a[0]+b[0])/2,(a[1]+b[1])/2],cam:{...CAM},moved:true};return;}
    if(mPtr.size===1){const q=[...mPtr.values()][0];gStart={t:0,p:q,moved:true,cam:{...CAM}};}else if(!mPtr.size)gStart=null;return;}
  if(e.type!=='pointercancel'&&gStart&&!gStart.moved&&performance.now()-gStart.t<500){
    const now=performance.now();
    if(now-lastTapT<320&&Math.hypot(p[0]-lastTapXY[0],p[1]-lastTapXY[1])<30){lastTapT=0;flyTo({...CAM,k:CAM.k*2,x:CAM.x+p[0]/CAM.k-p[0]/(CAM.k*2),y:CAM.y+p[1]/CAM.k-p[1]/(CAM.k*2)},300);}
    else{lastTapT=now;lastTapXY=p;geoTap(p[0],p[1]);}
  }
  if(!mPtr.size)gStart=null;
};
['pointerup','pointercancel'].forEach(ev=>mapC.addEventListener(ev,mEnd));
mapC.addEventListener('wheel',e=>{e.preventDefault();const p=mxy(e);zoomAt(p[0],p[1],e.deltaY<0?1.2:1/1.2);},{passive:false});
$('geoZin').onclick=()=>{ac();camAnim=null;zoomAt(MW/2,MH/2,1.6);};
$('geoZout').onclick=()=>{ac();camAnim=null;zoomAt(MW/2,MH/2,1/1.6);};
$('geoHome').onclick=()=>{ac();GEO.selCont=null;GEO.sel=null;flyTo(worldView());geoInfo(null);};

/* ---------- what a tap means ---------- */
const contAt=(c,lon)=>!c?null:c.cont==='AN'&&c.a2!=='AQ'?null:c.a2==='RU'&&lon<60?'EU':c.cont;
function geoTap(sx,sy){
  const [wx,wy]=toWorld(sx,sy),lon=wx,lat=unprojY(wy),c=countryAt(wx,wy),zoomed=CAM.k>kWorld()*1.7;
  const m=GEO.mode;
  if(m==='countries'&&GEO.target)return answerCountry(c);
  if(m==='continents'&&GEO.target)return answerContinent(c?contAt(c,lon):iceAt(lon,lat));
  if(m==='oceans'&&GEO.target)return answerOcean(c?null:oceanAt(lon,lat),c);
  if(m==='flags')return;
  if(!c){
    const ice=iceAt(lon,lat);
    if(ice){const ct=contOf(ice);GEO.selCont=ct.k;GEO.sel=null;if(!zoomed)flyTo(viewLL(...ct.view));geoInfo({cont:ct});say(ct[lang][0]+'. '+ct[lang][1]);beep(660,0,0.12,'square',0.14);return;}
    const o=OCEANS.find(o=>o.k===oceanAt(lon,lat));if(!o)return;geoInfo({ocean:o});say(o[lang][0]);return;
  }
  if(!zoomed&&!contAt(c,lon)){const o=OCEANS.find(o=>o.k===oceanAt(lon,lat));if(!o)return;geoInfo({ocean:o});say(o[lang][0]);return;}
  if(!zoomed){const ct=contOf(contAt(c,lon));GEO.selCont=ct.k;GEO.sel=null;flyTo(viewLL(...ct.view));geoInfo({cont:ct});say(ct[lang][0]+'. '+ct[lang][1]);beep(660,0,0.12,'square',0.14);return;}
  GEO.sel=c.a2;redraw();geoInfo({country:c});say(cName(c));beep(880,0,0.1,'triangle',0.14);
}
function geoInfo(o){
  const N=$('geoName'),T=$('geoText');
  if(!o&&GEO.mode==='oceans'){N.textContent='🌊';T.textContent={es:'Cada océano tiene su color. Toca el agua.',en:'Each ocean has its own colour. Tap the water.',de:'Jedes Meer hat seine eigene Farbe. Tippe aufs Wasser.',nb:'Hvert hav har sin egen farge. Trykk på vannet.'}[lang];return;}
  if(!o){N.textContent='🌍';T.textContent={es:'Toca un continente. Pellizca con dos dedos para el zoom.',en:'Tap a continent. Pinch with two fingers to zoom.',de:'Tippe auf einen Kontinent. Mit zwei Fingern zoomen.',nb:"Trykk på et kontinent. Klyp med to fingre for å zoome."}[lang];return;}
  if(o.cont){N.textContent=o.cont[lang][0];T.textContent=o.cont[lang][1];return;}
  if(o.ocean){N.textContent='🌊 '+o.ocean[lang][1];T.textContent=capFirst(o.ocean[lang][0]);return;}
  if(o.country){const c=o.country;N.innerHTML=flagHTML(c.a2)+' '+cName(c);T.textContent=contOf(c.cont)[lang][0].replace(/^(la|die|the)\s+/i,'');}
}

/* ---------- quizzes ---------- */
const GEO_MODES=[['explore','🔍'],['continents','🌍'],['countries','📍'],['flags','🏳️'],['oceans','🌊']];
function buildGeoModes(){
  const box=$('geoModes');box.innerHTML='';
  GEO_MODES.forEach(([m,ic])=>{const b=document.createElement('button');b.className='seg modeBtn'+(GEO.mode===m?' on':'');b.textContent=ic;
    b.title={explore:{es:'Explorar',en:'Explore',de:'Entdecken',nb:'Utforsk'},continents:{es:'Continentes',en:'Continents',de:'Kontinente',nb:'Verdensdeler'},countries:{es:'Países',en:'Countries',de:'Länder',nb:'Land'},
      flags:{es:'Banderas',en:'Flags',de:'Flaggen',nb:'Flagg'},oceans:{es:'Océanos',en:'Oceans',de:'Ozeane',nb:'Verdenshav'}}[m][lang];
    b.setAttribute('aria-label',b.title);
    b.onclick=()=>{ac();setGeoMode(m);};box.appendChild(b);});
}
function setGeoMode(m){
  $('v-geo').classList.toggle('flagsOn',m==='flags');clearTimeout(geoT);GEO.hint=null;GEO.mode=m;GEO.target=null;GEO.sel=null;GEO.glow=null;GEO.selCont=null;buildGeoModes();$('geoFlags').innerHTML='';$('geoFlags').classList.remove('on');
  $('geoLevel').style.visibility=m==='explore'?'hidden':'visible';
  if(m==='explore'){$('geoQ').textContent='';$('geoQ').classList.remove('on');flyTo(worldView());geoInfo(null);
    say({es:'¡Explora el mundo!',en:'Explore the world!',de:'Entdecke die Welt!',nb:"Utforsk verden!"}[lang]);return;}
  fitMap();geoAsk();
}
function geoQSet(q){GEO.q=q;$('geoQ').textContent=q;$('geoQ').classList.add('on');say(q);}
const COUNTRY_COURSE=TIERS.map(tier=>tier.filter(id=>C_BY[id]));
const introducedCountries=new Set(COUNTRY_COURSE.flat());
COUNTRY_COURSE.push(Object.values(C_BY).filter(c=>c.area>4&&c.cont!=='AN'&&!introducedCountries.has(c.a2))
  .sort((a,b)=>b.area-a.area).map(c=>c.a2));
const countryPool=tier=>COUNTRY_COURSE.slice(0,tier).flat();
const countryPractice=(mode,id,language=lang)=>PJ[mode+'|'+language+'|'+id];
function countryTier(mode,language=lang){
  // Use saved per-country answers, so an old high difficulty score alone
  // cannot skip the introduction. Learning flags has its own progress.
  const firstUnfinished=COUNTRY_COURSE.findIndex(tier=>tier.some(id=>!countryPractice(mode,id,language)?.ok1));
  return firstUnfinished<0?COUNTRY_COURSE.length:firstUnfinished+1;
}
const lastCountry={};
function pickCountry(mode,tier){
  const session=mode+'|'+lang,last=lastCountry[session],pool=countryPool(tier);
  const due=comeBack(mode,id=>id!==last&&pool.includes(id));
  if(due)return lastCountry[session]=due;
  const stage=COUNTRY_COURSE[tier-1];
  const active=stage.filter(id=>id!==last);
  const review=tier>1&&stage.some(id=>countryPractice(mode,id)?.seen)&&skillRec(mode).n%4===3;
  const oldest=ids=>ids.sort((a,b)=>(countryPractice(mode,a)?.at||0)-(countryPractice(mode,b)?.at||0))[0];
  const earlier=review?countryPool(tier-1).filter(id=>id!==last):[];
  const upcoming=active.find(id=>!countryPractice(mode,id)?.seen);
  const unfinished=active.filter(id=>!countryPractice(mode,id)?.ok1);
  const next=oldest(earlier)||upcoming||oldest(unfinished)||oldest(active)||pool[0];
  return lastCountry[session]=next;
}
const GEO_KEY={continents:'geoC',countries:'geoK',flags:'geoF',oceans:'geoO'};
function geoAsk(){
  const key=GEO_KEY[GEO.mode]||'geoK';
  const L=key==='geoK'||key==='geoF'?countryTier(key):level(key,SKILL_MAX[key]);
  GEO.miss=0;GEO.sel=null;GEO.glow=null;GEO.hint=null;GEO.selCont=null;$('geoLevel').textContent='🎯 '+L;GEO.pj=null;
  const W=(n,de)=>lang==='es'?`¿Dónde está ${n}?`:lang==='de'?`Wo ist ${n}?`:lang==='nb'?`Hvor er ${n}?`:`Where is ${n}?`;
  if(GEO.mode==='continents'){
    if(L>=2&&Math.random()<0.5){const q=pick(GEO_Q.filter(q=>q.a!==GEO.target));GEO.target=q.a;flyTo(worldView());geoInfo(null);geoQSet(q[lang]);return;}
    const cb=comeBack('geoC',k=>CONTINENTS.some(c=>c.k===k)),ct=cb?CONTINENTS.find(c=>c.k===cb):pick(CONTINENTS.filter(c=>c.k!==GEO.target));GEO.target=ct.k;GEO.pj=[ct.k,ct[lang][0]];flyTo(worldView());geoInfo(null);geoQSet(W(ct[lang][0]));return;
  }
  if(GEO.mode==='oceans'){const cb=comeBack('geoO',k=>OCEANS.some(o=>o.k===k)),o=cb?OCEANS.find(o=>o.k===cb):pick(OCEANS.filter(o=>o.k!==GEO.target));GEO.target=o.k;GEO.pj=[o.k,o[lang][0]];flyTo(worldView());geoInfo(null);geoQSet(W(o[lang][0]));return;}
  const c=C_BY[pickCountry(key,L)];GEO.target=c.a2;GEO.pj=[c.a2,cNP(c).np];
  const ct=contOf(c.cont);flyTo(GEO.mode==='countries'?countryGuessView(c):countryView(c));
  if(GEO.mode==='countries'){geoInfo(null);$('geoName').innerHTML=L===1?flagHTML(c.a2):'📍';
    $('geoText').textContent=ct[lang][0].replace(/^(la|die|the)\s+/i,'');const n=cNP(c);
    geoQSet(n.pl?(lang==='es'?`¿Dónde están ${n.np}?`:lang==='de'?`Wo sind ${n.np}?`:lang==='nb'?`Hvor er ${n.np}?`:`Where are ${n.np}?`):W(n.np));return;}
  /* flags: the country glows on the map; pick its flag */
  GEO.glow=c.a2;redraw();geoInfo({country:c});$('geoName').innerHTML=cName(c);
  const n=L<=2?3:4,same=L>=4;
  let others=shuffle(countryPool(L).filter(a=>a!==c.a2&&(!same||C_BY[a].cont===c.cont)));if(others.length<n-1)others=shuffle(countryPool(L).filter(a=>a!==c.a2));
  const opts=shuffle([c.a2,...others.slice(0,n-1)]);
  const box=$('geoFlags');box.innerHTML='';box.classList.add('on');
  opts.forEach(a=>{
    const b=document.createElement('button');b.type='button';b.className='flagBtn';b.dataset.a=a;
    b.innerHTML=flagHTML(a);b.setAttribute('aria-label',cName(C_BY[a]));b.onclick=()=>answerFlag(a,b);box.appendChild(b);
  });
  const fn=cNP(c);
  geoQSet(lang==='es'?deDel(`¿Cuál es la bandera de ${fn.np}?`):lang==='de'?`Welche Flagge ${fn.pl?'haben':'hat'} ${fn.np}?`:lang==='nb'?`Hvilket flagg har ${fn.np}?`:`Which flag belongs to ${fn.np}?`);
}
const isNow=(lg,pl)=>pl?{es:'Estos son ',en:'These are ',de:'Das sind ',nb:"Disse er "}[lg]:{es:'Esto es ',en:'This is ',de:'Das ist ',nb:"Dette er "}[lg];
let geoT=null;
function geoRight(){const key=GEO_KEY[GEO.mode]||'geoK',m=GEO.mode,ok=GEO.miss===0,course=key==='geoK'||key==='geoF';
  const previous=course?countryTier(key):null;
  GEO.hint=null;bigWin();award(GEO.miss);if(GEO.pj)practice(key,GEO.pj[0],GEO.pj[1],ok);
  const tier=course?countryTier(key):null;
  const change=adapt(key,SKILL_MAX[key],ok,tier);
  levelFx($('geoLevel'),course?tier-previous:change);
  clearTimeout(geoT);geoT=setTimeout(()=>{if(activeTab==='geo'&&GEO.mode===m&&m!=='explore')geoAsk();},2600);}
function geoWrong(what,pl){GEO.miss++;nope();if(what)say(isNow(lang,pl)+what+'. '+GEO.q);else if(GEO.miss>=2)say(GEO.q);
  if(GEO.miss>=2&&(GEO.mode==='continents'||GEO.mode==='oceans')){GEO.hint=GEO.target;redraw();}}
function answerCountry(c){
  if(c&&c.a2===GEO.target){GEO.sel=c.a2;GEO.flash={a2:c.a2,ok:true,until:performance.now()+900};geoInfo({country:c});say(cName(c)+'!');
    flyTo(countryView(c,.48));GEO.target=null;geoRight();return;}
  if(c){GEO.flash={a2:c.a2,ok:false,until:performance.now()+900};redraw();const n=cNP(c);geoWrong(n.np,n.pl);}
  else geoWrong(null);
  const target=C_BY[GEO.target];
  if(GEO.miss===1&&target)flyTo(countryView(target,.40));
  if(GEO.miss>=2){GEO.glow=GEO.target;redraw();}
}
function answerContinent(k){
  if(!k)return geoWrong(null);
  const ct=contOf(k);
  if(k===GEO.target){GEO.selCont=k;GEO.target=null;geoInfo({cont:ct});say(ct[lang][0]+'. '+ct[lang][1]);redraw();geoRight();}
  else geoWrong(ct[lang][0]);
}
function answerOcean(k,c){
  if(c){const n=cNP(c);return geoWrong(n.np,n.pl);}
  if(!k)return geoWrong(null);
  const o=OCEANS.find(x=>x.k===k);
  if(k===GEO.target){GEO.target=null;geoInfo({ocean:o});say(capFirst(o[lang][0])+'!');geoRight();}
  else geoWrong(o[lang][0]);
}
function answerFlag(a,b){
  ac();if(!GEO.glow)return;
  if(a===GEO.glow){b.classList.add('right');GEO.sel=a;const c=C_BY[a];GEO.glow=null;say(cName(c)+'!');geoInfo({country:c});
    flyTo(countryView(c,.60));geoRight();}
  else{b.classList.remove('wrong');void b.offsetWidth;b.classList.add('wrong','gone');GEO.miss++;nope();
    const bs=[...$('geoFlags').children];
    if(GEO.miss===1){const other=bs.find(x=>x!==b&&!x.classList.contains('gone')&&x.dataset.a!==GEO.glow);if(other&&bs.filter(x=>!x.classList.contains('gone')).length>2)other.classList.add('gone');}
    if(GEO.miss>=2){const r=bs.find(x=>x.dataset.a===GEO.glow);if(r)r.classList.add('hint');}
    const wn=cNP(C_BY[a]);
    say(isNow(lang,wn.pl)+wn.np+'. '+GEO.q);}
}
$('geoSay').onclick=()=>{ac();if(GEO.mode!=='explore'&&GEO.q)say(GEO.q);else{const t=$('geoName').textContent+'. '+$('geoText').textContent;say(t);}};
function showGeo(quiz){clearTimeout(geoT);
  buildGeoModes();fitMap();
  if(quiz){setGeoMode('countries');return;}
  if(GEO.mode==='explore'){geoInfo(GEO.sel&&C_BY[GEO.sel]?{country:C_BY[GEO.sel]}:null);$('geoLevel').style.visibility='hidden';}
  else if(GEO.mode==='flags'?!GEO.glow:!GEO.target)geoAsk();   // answered just before leaving: next question
  else if(GEO.q)say(GEO.q);
  redraw();
}
