/* askYes(text, yes): an in-page "Yes / No" question instead of the browser's confirm(). Some in-app browsers and
   home-screen apps never show confirm() and answer "Cancel" at once, so the button seemed to do nothing. */
function askYes(text,yes){
  const L=(typeof lang==='string'&&lang)||'en',W={es:['Sí','No'],en:['Yes','No'],de:['Ja','Nein'],nb:['Ja','Nei']}[L]||['Yes','No'];
  const old=document.getElementById('askYes');if(old)old.remove();
  const box=document.createElement('div');box.id='askYes';box.setAttribute('role','dialog');
  box.style.cssText='position:fixed;inset:0;z-index:90;display:flex;align-items:center;justify-content:center;background:rgba(10,14,40,.72);padding:16px';
  box.innerHTML='<div style="background:#fff;color:#1d2340;border-radius:18px;padding:18px;max-width:360px;width:100%;box-shadow:0 10px 40px rgba(0,0,0,.35);font:600 16px/1.4 inherit"><p style="margin:0 0 14px"></p><div style="display:flex;gap:10px;justify-content:flex-end"><button type="button" class="btn" data-a="0"></button><button type="button" class="btn" data-a="1"></button></div></div>';
  box.querySelector('p').textContent=text;
  const [no,ok]=[box.querySelector('[data-a="0"]'),box.querySelector('[data-a="1"]')];no.textContent=W[1];ok.textContent='✓ '+W[0];
  no.onclick=()=>box.remove();ok.onclick=()=>{box.remove();yes();};
  box.onclick=e=>{if(e.target===box)box.remove();};
  document.body.appendChild(box);ok.focus();
}
/* Tiny helpers shared by every file. All scripts are classic (non-module)
   scripts loaded in order, so top-level names are shared between them. */
const $=id=>document.getElementById(id);
/* The ⚡ points as a ledger: [earned, spent] per device. Family sync can then add up what each
   device did. One plain number cannot say whether 60 is newer than 100 or 40 points were spent,
   so points he had spent used to come back from the other device. */
const Points={
  read(){try{const l=JSON.parse(localStorage.getItem('sl_points')||'null');if(l&&typeof l==='object')return l;}catch(e){}return null;},
  device(){let id=null;try{id=localStorage.getItem('sl_sync_dev');if(!id){id=Math.random().toString(36).slice(2,10);localStorage.setItem('sl_sync_dev',id);}}catch(e){}return id||'here';},
  total(l){return Object.values(l||{}).reduce((sum,[earned,spent])=>sum+(+earned||0)-(+spent||0),0);},
  load(){
    let l=this.read();
    if(!l){let had=0;try{had=Math.max(0,parseInt(localStorage.getItem('sl_power')||'0',10)||0);}catch(e){}
      l={start:[had,0]};this.write(l);}
    return this.known=Math.max(0,this.total(l));
  },
  /* the counter went from this.known to now: book the difference on this device */
  save(now){
    const l=this.read()||{start:[this.known||0,0]},id=this.device(),mine=l[id]||[0,0],change=now-(this.known||0);
    if(change>0)mine[0]+=change;else mine[1]-=change;
    l[id]=mine;
    const total=this.total(l);if(total<0)mine[0]-=total;   // both devices spent the same points while offline: call it even
    this.write(l);return this.known=Math.max(0,total);
  },
  write(l){try{localStorage.setItem('sl_points',JSON.stringify(l));localStorage.setItem('sl_power',String(Math.max(0,this.total(l))));}catch(e){}}
};
/* es is Noah's own language and stays off as a learning language until a parent turns it on.
   de, en and nb are the learning languages. */
const ALL_LANGS=['es','en','de','nb'];
const LEARN_LANGS=['de','en','nb'];
const LANG_FLAG_COUNTRY={es:'es',en:'gb',de:'de',nb:'no'};
function flagPath(code){return 'flags/'+code.toLowerCase()+'.png';}
function flagHTML(code){
  return typeof code==='string'&&/^[a-z]{2}$/i.test(code)?
    `<img class="flag-image" src="${flagPath(code)}" alt="" width="96" height="72" draggable="false">`:'';
}
function languageFlag(code){return flagHTML(LANG_FLAG_COUNTRY[code]);}
const rnd=(a,b)=>a+Math.random()*(b-a);
/* Norwegian: the photo names carry their article ("en hest"), and "Hvor er en hest?" is not
   how anyone asks. With an indefinite name the question becomes "Finn en hest!". */
const nbWhere=n=>/^(en|ei|et|litt|to|tre|fire) /.test(n)?`Finn ${n}!`:`Hvor er ${n}?`;
const clamp01=v=>v<0?0:v>1?1:v;
let activeTab='home';               // the visible tab; read by animation loops in every file
const UI_SVG={
  home:'<svg class="ui-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 11.2 12 4l8.5 7.2M6 10.5v8.5a1.5 1.5 0 0 0 1.5 1.5h3.2v-4.8a1.3 1.3 0 0 1 2.6 0v4.8h3.2A1.5 1.5 0 0 0 18 19v-8.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  gear:'<svg class="ui-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  back:'<svg class="ui-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m0 0 6-6m-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  speaker:'<svg class="ui-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5.5 6.5 9.2H3.8a1.3 1.3 0 0 0-1.3 1.3v3a1.3 1.3 0 0 0 1.3 1.3h2.7L11 18.5a.8.8 0 0 0 1.3-.62V6.12a.8.8 0 0 0-1.3-.62Z" fill="currentColor"/><path d="M15.8 8.8a4.8 4.8 0 0 1 0 6.4M18.6 6.2a8.4 8.4 0 0 1 0 11.6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  replay:'<svg class="ui-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 11.5a7.5 7.5 0 1 1 2.1 5.2M4.5 5.5v6h6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  next:'<svg class="ui-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m0 0-6-6m6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  lock:'<svg class="ui-ico ui-lock" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="3" fill="currentColor"/><path d="M8.5 10.5V7.8a3.5 3.5 0 1 1 7 0v2.7" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>',
  bolt:'<svg class="ui-ico ui-bolt" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2.5 5.8 13h5.4l-1 8.5L18.2 11h-5.4l.7-8.5Z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>'
};
function uiIcon(name){return UI_SVG[name]||'';}
/* canvas roundRect arrived in Chrome 99 / Safari 16; older tablets (iPads stuck on iOS 15) need this */
if(window.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect)
  CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){
    let a=Array.isArray(r)?r:[r];if(a.length===1)a=[a[0],a[0],a[0],a[0]];else if(a.length===2)a=[a[0],a[1],a[0],a[1]];else if(a.length===3)a=[a[0],a[1],a[2],a[1]];
    const m=Math.min(Math.abs(w),Math.abs(h))/2,[tl,tr,br,bl]=a.map(v=>Math.max(0,Math.min(+v||0,m)));
    this.moveTo(x+tl,y);this.lineTo(x+w-tr,y);this.arcTo(x+w,y,x+w,y+tr,tr);this.lineTo(x+w,y+h-br);this.arcTo(x+w,y+h,x+w-br,y+h,br);
    this.lineTo(x+bl,y+h);this.arcTo(x,y+h,x,y+h-bl,bl);this.lineTo(x,y+tl);this.arcTo(x,y,x+tl,y,tl);this.closePath();};
