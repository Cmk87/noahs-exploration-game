/* Pictures ready before they are needed: from the start screen on, every picture of the app is read into memory in
   the background (about 12 MB in all), the ones seen first at the front. The covers are also decoded, so
   a section opens with its pictures instead of filling in a moment later. */
const PRELOADED=new Map();
function preloadList(){
  const P=PHOTO_PACK,all=[P.animals,P.people,P.vehicles,P.things,P.body].map(x=>x||[]);
  const covers=[...P.habitats.map(h=>photoCover(h.id)),...vehicleGroups().map(g=>photoCoverV(g.id)),...thingGroups().map(g=>photoCoverT(g.id)),
    ...bodyGroups().map(g=>photoCoverY(g.id)),...P.groups.map(g=>photoCoverG(g.id)),...P.pairs.map(p=>p.baby.image)];
  const rest=[...P.pairs.map(p=>p.adult.image),...all.flat().map(x=>x.image),...DINOS.map(d=>dinoSrc(d.k)),
    ...(typeof STK_ILLUSTRATED!=='undefined'?[...STK_ILLUSTRATED].map(id=>'art/stickers/'+id+'.webp'):[])];
  const first=new Set(covers.filter(Boolean));
  return [...first].map(u=>[u,true]).concat([...new Set(rest.filter(u=>u&&!first.has(u)))].map(u=>[u,false]));
}
function preloadPictures(){
  if(PRELOADED.size)return;
  const list=preloadList();let next=0;
  const one=()=>{
    if(next>=list.length)return;
    const [url,cover]=list[next++],im=new Image();PRELOADED.set(url,im);im.decoding='async';
    const go=()=>setTimeout(one,0);
    im.onload=()=>{if(cover&&im.decode)im.decode().then(go,go);else go();};im.onerror=()=>{PRELOADED.delete(url);go();};
    im.src=url;
  };
  for(let i=0;i<4;i++)one();   // four at a time leaves room for the voice and the first tap
}
if(document.readyState==='complete')setTimeout(preloadPictures,300);
else addEventListener('load',()=>setTimeout(preloadPictures,300));
