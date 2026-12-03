/* Tiny helpers shared by every file. All scripts are classic (non-module)
   scripts loaded in order, so top-level names are shared between them. */
const $=id=>document.getElementById(id);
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
