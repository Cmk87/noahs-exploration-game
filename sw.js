/* Offline support. The app opens from the copy stored on the device, so a launch is
   quick even on a slow connection or none at all (car, plane, flaky Wi-Fi). Each launch
   also fetches the newest files in the background, so an update shows up at the next
   launch. A new CACHE version downloads the whole new set at once. */
importScripts('./flags/catalog.js');
const CACHE='explorer-v110';
const TOWN_AUDIO='explorer-town-audio-1';
const VOICE_PACK='explorer-voice-pack-1';
const BUNDLES='explorer-voice-bundles-1';   // many recordings in one file, from "Download everything" (js/lock.js)
const FILES=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-180.png','./icons/maskable-icon-512.png','./css/app.css','./fonts/baloo-2-latin-700-normal.woff2','./fonts/baloo-2-latin-800-normal.woff2','./fonts/nunito-latin-600-normal.woff2','./fonts/nunito-latin-800-normal.woff2',
  './animals/animals.json','./people/people.json','./vehicles/vehicles.json','./babies/babies.json','./body/body.json','./things/things.json','./dinos/dinos.json',
  ...["./animals/ant.webp","./animals/anteater.webp","./animals/arctic-fox.webp","./animals/badger.webp","./animals/bat.webp","./animals/bear.webp","./animals/beaver.webp","./animals/bee.webp","./animals/bird-of-paradise.webp","./animals/black-panther.webp","./animals/butterfly.webp","./animals/camel.webp","./animals/cat.webp","./animals/chameleon.webp","./animals/cheetah.webp","./animals/chicken.webp","./animals/clownfish.webp","./animals/cow.webp","./animals/crab.webp","./animals/crocodile.webp","./animals/deer.webp","./animals/dog.webp","./animals/dolphin.webp","./animals/donkey.webp","./animals/dragonfly.webp","./animals/duck.webp","./animals/eagle.webp","./animals/elephant.webp","./animals/flamingo.webp","./animals/fox.webp","./animals/frog.webp","./animals/garden-spider.webp","./animals/giraffe.webp","./animals/goat.webp","./animals/goldfish.webp","./animals/goose.webp","./animals/gorilla.webp","./animals/guinea-pig.webp","./animals/hamster.webp","./animals/hedgehog.webp","./animals/hippo.webp","./animals/horse.webp","./animals/hummingbird.webp","./animals/jellyfish.webp","./animals/kangaroo.webp","./animals/koala.webp","./animals/ladybug.webp","./animals/leopard.webp","./animals/lion.webp","./animals/llama.webp","./animals/manta-ray.webp","./animals/meerkat.webp","./animals/monkey.webp","./animals/octopus.webp","./animals/orangutan.webp","./animals/ostrich.webp","./animals/owl.webp","./animals/panda.webp","./animals/parrot.webp","./animals/peacock.webp","./animals/pelican.webp","./animals/penguin.webp","./animals/pig.webp","./animals/platypus.webp","./animals/polar-bear.webp","./animals/puffin.webp","./animals/rabbit.webp","./animals/reindeer.webp","./animals/rhino-beetle.webp","./animals/rhino.webp","./animals/rooster.webp","./animals/seahorse.webp","./animals/seal.webp","./animals/shark.webp","./animals/sheep.webp","./animals/sloth.webp","./animals/snail.webp","./animals/snake.webp","./animals/snowy-owl.webp","./animals/squirrel.webp","./animals/starfish.webp","./animals/swan.webp","./animals/tapir.webp","./animals/tarantula.webp","./animals/tiger.webp","./animals/toucan.webp","./animals/turtle.webp","./animals/walrus.webp","./animals/warthog.webp","./animals/whale.webp","./animals/wild-boar.webp","./animals/wolf.webp","./animals/zebra.webp"],
  ...["./people/aboriginal.webp","./people/ashaninka.webp","./people/astronauts.webp","./people/aztecs.webp","./people/bavarian.webp","./people/bedouin.webp","./people/cowboys.webp","./people/dine.webp","./people/egyptians.webp","./people/flamenco.webp","./people/great-wall.webp","./people/greeks.webp","./people/haudenosaunee.webp","./people/holi.webp","./people/inca.webp","./people/inuit.webp","./people/japan-festival.webp","./people/knights.webp","./people/lakota.webp","./people/maasai.webp","./people/maori.webp","./people/maya.webp","./people/mongol-riders.webp","./people/mongolian-nomads.webp","./people/pirates.webp","./people/polynesian-voyagers.webp","./people/quechua.webp","./people/romans.webp","./people/sami.webp","./people/samurai.webp","./people/scottish-piper.webp","./people/stone-age.webp","./people/tuareg.webp","./people/vikings.webp"],
  ...["./vehicles/airplane.webp","./vehicles/airship.webp","./vehicles/ambulance.webp","./vehicles/bicycle.webp","./vehicles/bulldozer.webp","./vehicles/camper-van.webp","./vehicles/car.webp","./vehicles/cargo-ship.webp","./vehicles/cement-mixer.webp","./vehicles/cherry-picker.webp","./vehicles/city-bus.webp","./vehicles/crane.webp","./vehicles/cruise-ship.webp","./vehicles/drone.webp","./vehicles/dump-truck.webp","./vehicles/excavator.webp","./vehicles/ferry.webp","./vehicles/fire-truck.webp","./vehicles/fishing-boat.webp","./vehicles/forklift.webp","./vehicles/freight-train.webp","./vehicles/garbage-truck.webp","./vehicles/glider.webp","./vehicles/helicopter.webp","./vehicles/high-speed-train.webp","./vehicles/hot-air-balloon.webp","./vehicles/hovercraft.webp","./vehicles/ice-cream-van.webp","./vehicles/jet.webp","./vehicles/kayak.webp","./vehicles/metro.webp","./vehicles/motorcycle.webp","./vehicles/police-car.webp","./vehicles/quad-bike.webp","./vehicles/racing-car.webp","./vehicles/road-roller.webp","./vehicles/rocket.webp","./vehicles/sailboat.webp","./vehicles/school-bus.webp","./vehicles/scooter.webp","./vehicles/snowplow.webp","./vehicles/speedboat.webp","./vehicles/steam-train.webp","./vehicles/submarine.webp","./vehicles/taxi.webp","./vehicles/tow-truck.webp","./vehicles/tractor.webp","./vehicles/tram.webp"],
  ...["./babies/butterfly-adult.webp","./babies/butterfly-baby.webp","./babies/cat-adult.webp","./babies/cat-baby.webp","./babies/chicken-adult.webp","./babies/chicken-baby.webp","./babies/cow-adult.webp","./babies/cow-baby.webp","./babies/deer-adult.webp","./babies/deer-baby.webp","./babies/dog-adult.webp","./babies/dog-baby.webp","./babies/duck-adult.webp","./babies/duck-baby.webp","./babies/elephant-adult.webp","./babies/elephant-baby.webp","./babies/frog-adult.webp","./babies/frog-baby.webp","./babies/horse-adult.webp","./babies/horse-baby.webp","./babies/kangaroo-adult.webp","./babies/kangaroo-baby.webp","./babies/lion-adult.webp","./babies/lion-baby.webp","./babies/penguin-adult.webp","./babies/penguin-baby.webp","./babies/pig-adult.webp","./babies/pig-baby.webp","./babies/sheep-adult.webp","./babies/sheep-baby.webp","./babies/swan-adult.webp","./babies/swan-baby.webp"],
  ...["./body/arm.webp","./body/belly-button.webp","./body/biceps.webp","./body/blood-vessels.webp","./body/blood.webp","./body/brain.webp","./body/breath.webp","./body/breathing.webp","./body/calf.webp","./body/ear.webp","./body/elbow.webp","./body/eye.webp","./body/femur.webp","./body/fingernail.webp","./body/fingerprint.webp","./body/fingertips.webp","./body/foot.webp","./body/hair.webp","./body/hand.webp","./body/head.webp","./body/heart.webp","./body/heartbeat.webp","./body/intestines.webp","./body/knee.webp","./body/liver.webp","./body/lungs.webp","./body/mouth.webp","./body/muscles.webp","./body/nerves.webp","./body/neuron.webp","./body/nose.webp","./body/red-blood-cells.webp","./body/ribs.webp","./body/senses.webp","./body/shoulders.webp","./body/skeleton.webp","./body/skin.webp","./body/skull.webp","./body/sleep.webp","./body/smile.webp","./body/spinal-cord.webp","./body/spine.webp","./body/stomach.webp","./body/teeth.webp","./body/toes.webp","./body/tongue.webp","./body/tummy-muscles.webp","./body/tummy.webp","./body/windpipe.webp","./body/yawn.webp"],
  ...["./things/backpack.webp","./things/binoculars.webp","./things/bowl.webp","./things/bucket.webp","./things/clock.webp","./things/comb.webp","./things/compass.webp","./things/crayon.webp","./things/cup.webp","./things/drill.webp","./things/flowerpot.webp","./things/fork.webp","./things/garden-fork.webp","./things/garden-glove.webp","./things/glue-stick.webp","./things/hammer.webp","./things/hand-saw.webp","./things/hard-hat.webp","./things/hose.webp","./things/kettle.webp","./things/key.webp","./things/ladder.webp","./things/magnifying-glass.webp","./things/nail.webp","./things/oven-mitt.webp","./things/paint-roller.webp","./things/paintbrush.webp","./things/pencil.webp","./things/plate.webp","./things/pliers.webp","./things/rake.webp","./things/rolling-pin.webp","./things/safety-goggles.webp","./things/saucepan.webp","./things/scissors.webp","./things/screw.webp","./things/screwdriver.webp","./things/seeds.webp","./things/soap.webp","./things/spade.webp","./things/spatula.webp","./things/tape-measure.webp","./things/toolbox.webp","./things/toothbrush.webp","./things/torch.webp","./things/towel.webp","./things/traffic-cone.webp","./things/trowel.webp","./things/umbrella.webp","./things/watering-can.webp","./things/welly.webp","./things/wheelbarrow.webp","./things/whisk.webp","./things/wooden-spoon.webp","./things/wrench.webp"],
  ...["./dinos/anky.webp","./dinos/brachio.webp","./dinos/carno.webp","./dinos/dilo.webp","./dinos/diplo.webp","./dinos/iguano.webp","./dinos/pachy.webp","./dinos/para.webp","./dinos/ptera.webp","./dinos/raptor.webp","./dinos/spino.webp","./dinos/stego.webp","./dinos/styraco.webp","./dinos/theriz.webp","./dinos/trex.webp","./dinos/trike.webp"],
  ...["./space/sun.webp","./space/mercury.webp","./space/venus.webp","./space/earth.webp","./space/moon.webp","./space/mars.webp","./space/jupiter.webp","./space/saturn.webp","./space/uranus.webp","./space/neptune.webp","./space/andromeda.webp","./space/m87.webp","./space/pillars.webp","./space/milky.webp","./space/orion.webp","./space/rings.webp","./space/earthrise.webp","./space/crab.webp","./space/carina.webp","./space/deep.webp"],
  ...["./js/tour.js","./js/core.js","./js/shapes.js","./js/vocab.js","./js/audio.js","./js/write-words.js","./js/trace.js","./js/learn.js","./js/read.js","./js/jobs.js","./js/space.js","./js/space-books.js","./js/dinoshow.js","./js/prizes.js","./js/world-data.js","./js/world.js","./js/city-wild.js","./js/city-valley.js","./js/city-jungle.js","./js/city-far.js","./js/city-west.js","./js/city-industry.js","./js/city-army.js","./js/city-edge.js","./js/city-events.js","./js/city-act-rescue.js","./js/city-act-mountain.js","./js/city-act-launch.js","./js/city-act-dino.js","./js/city.js","./js/stickers.js","./js/photo-pack.js","./js/body-diagrams.js","./js/photo.js","./js/play.js","./js/numbers.js","./js/profiles.js","./js/vendor/jsqr.js","./js/lock.js","./js/app.js","./js/preload.js","./js/sync-config.js","./js/vendor/qrcode.js","./sync/merge.js","./js/sync.js"]];
FILES.push('./css/polish.css','./town-audio/index.js','./voice-pack/index.js','./art/town.webp','./art/book.webp',
  ...['adv','dig','trace','read','words','ear','act','jobs','geo','space','king','dinos','ride','things','folk','body']
    .map(id=>'./art/home/'+id+'.webp'),
  ...['dig','mem','bal','fw','bag','aq','fed','rp','sup','road']
    .map(id=>'./art/prizes/'+id+'.webp'),
  ...['babydino','ibex','marmot','woodpecker','stag','dragon','gull','alien',
    'bison','coyote','roadrunner','vulture','lizard','raven','blackcat','rat','spermwhale','squid','anglerfish','chamois']
    .map(id=>'./art/stickers/'+id+'.webp'));
/* Pictures live in their own cache, which a version bump does NOT empty: each picture is downloaded
   once and then always comes from the device. Only pictures not yet stored are fetched, and a picture
   that fails to download never blocks an update. A picture is never re-fetched under the same name,
   so a changed picture needs a new file name (or bump IMG). */
const IMG='explorer-img-2';
const isImg=u=>/\.(webp|png|jpe?g|gif|svg)$/i.test(new URL(u,self.location).pathname);
async function cachePicture(cache,url){
  try{
    if(await cache.match(url))return;
    const response=await fetch(url);
    if(response.ok)await cache.put(url,response);
  }catch(e){}
}
async function cacheFlagPictures(cache){
  for(let i=0;i<FLAG_ASSETS.length;i+=12){
    await Promise.all(FLAG_ASSETS.slice(i,i+12).map(code=>cachePicture(cache,'./flags/'+code+'.png')));
  }
}
/* The app's own files, six at a time, always fresh from the server (not a copy the browser kept for a few
   minutes). The open app shows the progress on its loading screen while it waits for an update (js/app.js).
   Any file failing stops the install, as cache.addAll() did. */
async function cacheCore(){
  const cache=await caches.open(CACHE),list=FILES.filter(f=>!isImg(f));let done=0;
  const tell=()=>self.clients.matchAll({includeUncontrolled:true,type:'window'})
    .then(cl=>cl.forEach(c=>c.postMessage({type:'install-progress',done,total:list.length}))).catch(()=>{});
  for(let i=0;i<list.length;i+=6){
    await Promise.all(list.slice(i,i+6).map(async f=>{
      const res=await fetch(new Request(f,{cache:'no-cache'}));if(!res.ok)throw new Error('could not fetch '+f);
      await cache.put(f,res);done++;}));
    tell();
  }
}
self.addEventListener('install',e=>{e.waitUntil(Promise.all([
  cacheCore(),
  caches.open(IMG).then(async c=>{const all=FILES.filter(isImg);for(let i=0;i<all.length;i+=8)await Promise.all(all.slice(i,i+8).map(f=>cachePicture(c,f)));}),
  caches.open(IMG).then(cacheFlagPictures)
]));self.skipWaiting();});
// The browser forgets skipWaiting() if the old version is busy at that moment, so the page asks again (js/app.js).
self.addEventListener('message',e=>{if(e.data==='take-over')e.waitUntil(self.skipWaiting());});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>![CACHE,IMG,TOWN_AUDIO,VOICE_PACK,BUNDLES].includes(k)).map(k=>caches.delete(k)))));self.clients.claim();});

/* One recording out of the big files. Their names start with language and part: de-17-….bin */
let bundleUrls=null;const bundleHeads=new Map();
async function fromBundle(url){
  const name=new URL(url).pathname.split('/').pop(),voice=/^(de|en|nb)-([a-f0-9]{2})/.exec(name);
  const cache=await caches.open(BUNDLES);
  if(!bundleUrls)bundleUrls=(await cache.keys()).map(r=>r.url);
  const at=voice?voice[1]+'-'+(parseInt(voice[2],16)*32>>8)+'-':'town-'+(parseInt(name.slice(0,2),16)*4>>8)+'-';
  for(const u of bundleUrls.filter(u=>u.includes('/all/'+at))){
    const file=await cache.match(u);if(!file){bundleUrls=null;continue;}
    const blob=await file.blob();let head=bundleHeads.get(u);
    if(!head){
      const size=new DataView(await blob.slice(0,4).arrayBuffer()).getUint32(0);
      head={start:4+size,clips:JSON.parse(await blob.slice(4,4+size).text())};bundleHeads.set(u,head);
    }
    const c=head.clips[name];
    if(c)return new Response(blob.slice(head.start+c[0],head.start+c[0]+c[1],'audio/mpeg'),{headers:{'Content-Type':'audio/mpeg','Content-Length':String(c[1])}});
  }
  return null;
}
/* "Download everything" on Android: the browser goes on downloading with the app closed or the phone locked,
   and wakes this file up at the end. What did arrive is kept even if the download was stopped. */
async function keepBundles(e){
  const cache=await caches.open(BUNDLES),loose=await caches.open(VOICE_PACK);
  for(const rec of await e.registration.matchAll()){
    try{const r=await rec.responseReady;if(r&&r.ok)await (rec.request.url.endsWith('.bin')?cache:loose).put(rec.request.url,r);}catch(err){}
  }
  bundleUrls=null;
  for(const c of await self.clients.matchAll())c.postMessage('voices-stored');
}
self.addEventListener('backgroundfetchsuccess',e=>e.waitUntil(keepBundles(e).then(()=>e.updateUI&&e.updateUI({title:'✅ The Little Explorer'})).catch(()=>{})));
for(const t of ['backgroundfetchfail','backgroundfetchabort'])self.addEventListener(t,e=>e.waitUntil(keepBundles(e)));
self.addEventListener('backgroundfetchclick',e=>e.waitUntil(self.clients.openWindow('./')));
self.addEventListener('message',e=>{if(e.data==='voices-stored')bundleUrls=null;});

/* Safari may ask for only a few bytes before it starts a clip. The cache holds
   the full file so we can answer that request even with the network off. */
async function localAudio(req,key){
  const cache=await caches.open(key);
  let cached=await cache.match(req.url)||await fromBundle(req.url).catch(()=>null);
  if(!cached){
    cached=await fetch(req.url);
    if(!cached.ok)return cached;
    try{await cache.put(req.url,cached.clone());}catch(e){}
  }
  const range=/^bytes=(\d+)-(\d*)$/i.exec(req.headers.get('range')||'');
  if(!range)return cached;
  const bytes=await cached.arrayBuffer(),start=Number(range[1]);
  const end=range[2]?Math.min(Number(range[2]),bytes.byteLength-1):bytes.byteLength-1;
  if(start>=bytes.byteLength||end<start)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+bytes.byteLength}});
  return new Response(bytes.slice(start,end+1),{status:206,headers:{
    'Content-Type':'audio/mpeg','Content-Length':String(end-start+1),'Accept-Ranges':'bytes',
    'Content-Range':`bytes ${start}-${end}/${bytes.byteLength}`
  }});
}
self.addEventListener('fetch',e=>{
  const req=e.request;
  const url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==location.origin||url.pathname.startsWith('/_voice/'))return;
  const town=/\/town-audio\/[a-f0-9]+\.mp3$/.test(url.pathname);
  const voice=/\/voice-pack\/(de|en|nb)-[a-f0-9]+\.mp3$/.test(url.pathname);
  if(town||voice){
    e.respondWith(localAudio(req,town?TOWN_AUDIO:VOICE_PACK));
    return;
  }
  if(url.pathname.includes('/voice-pack/all/'))return;   // the page stores these itself
  if(url.pathname.endsWith('/voice-pack/bundles.json')){   // always the current list; the stored one only offline
    e.respondWith(fetch(req,{cache:'no-cache'}).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(req.url,copy)));}return res;}).catch(()=>caches.match(req.url)));
    return;
  }
  if(isImg(req.url)){   // pictures: from the device if stored, otherwise download once and keep
    e.respondWith(caches.open(IMG).then(c=>c.match(req).then(r=>r||fetch(req).then(res=>{if(res.ok)c.put(req,res.clone());return res;}))));
    return;}
  // The app's own files open straight from the device, so a launch never waits for the internet.
  // A fresh copy is fetched in the background at the same time and used at the next launch.
  // The fresh copy is read to its end by the store alone. A second copy that nobody reads would keep this event open
  // for minutes, and a new version cannot take over while an event of the old one is open.
  const stored=caches.open(CACHE).then(c=>c.match(req,{ignoreSearch:!!url.search}).then(r=>r||(req.mode==='navigate'?c.match('./index.html'):r))).catch(()=>undefined);
  const refresh=stored.then(have=>fetch(req,{cache:'no-cache'}).then(res=>{
    if(!res.ok)return res;
    const keep=copy=>caches.open(CACHE).then(c=>c.put(req,copy)).catch(()=>{});
    if(have)return keep(res);
    const copy=res.clone();e.waitUntil(keep(copy));return res;
  }));
  e.waitUntil(refresh.catch(()=>{}));
  e.respondWith(stored.then(have=>have||refresh));
});
