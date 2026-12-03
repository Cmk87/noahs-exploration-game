const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {});
  try {
    const page = await browser.newPage({viewport:{width:360,height:640},isMobile:true,hasTouch:true});
    const errors = [];
    page.on('pageerror',error => errors.push(error.message));
    await page.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);
    await page.locator('#gate').tap();
    const results = await page.evaluate(() => {
      // Old adaptive scores must not let a new learner skip familiar countries.
      SKILL['geoK|de']={s:5,n:60,h:[]};
      showTab('geo');
      const introductory=[];
      for(let i=0;i<COUNTRY_COURSE[0].length;i++){
        introductory.push(GEO.target);
        answerCountry(C_BY[GEO.target]);
        clearTimeout(geoT);geoAsk();
      }
      const next=GEO.target,tier=countryTier('geoK');
      setGeoMode('flags');
      const flagStart=GEO.target;
      setGeoMode('countries');
      const missTarget=GEO.target;
      answerCountry(null);
      answerCountry(C_BY[missTarget]);
      clearTimeout(geoT);

      const all=countryPool(5),outside=[];
      for(const id of all){
        const c=C_BY[id],view=clampCam(countryView(c)),[x0,y0,x1,y1]=c.mainBox;
        const x=(x0+x1)/2,y=(y0+y1)/2;
        if(x<view.x||x>view.x+MW/view.k||y<view.y||y>view.y+MH/view.k)outside.push(id);
      }
      const spans=['ES','CH','AE','BE'].map(id=>{
        const c=C_BY[id],view=clampCam(countryView(c)),[x0,y0,x1,y1]=c.mainBox;
        return {id,width:MW/view.k,share:Math.max((x1-x0)*view.k/MW,(y1-y0)*view.k/MH)};
      });
      const jpGuess=(()=>{
        const c=C_BY.JP,view=clampCam(countryGuessView(c)),[x0,y0,x1,y1]=c.mainBox;
        return {width:MW/view.k,share:Math.max((x1-x0)*view.k/MW,(y1-y0)*view.k/MH)};
      })();
      return {introductory,next,tier,flagStart,missCount:countryPractice('geoK',missTarget).ok1,all:all.length,outside,spans,jpGuess};
    });
    assert.deepEqual(results.introductory,['CA','US','DE','FR','ES','PT','MX']);
    assert.equal(results.next,'EG');
    assert.equal(results.tier,2);
    assert.equal(results.flagStart,'CA');
    assert.equal(results.missCount,0);
    assert.ok(results.all>=70);
    assert.deepEqual(results.outside,[]);
    for(const entry of results.spans){
      assert.ok(entry.width<(entry.id==='ES'?40:14),JSON.stringify(entry));
      assert.ok(entry.share>.38&&entry.share<.52,JSON.stringify(entry));
    }
    assert.ok(results.jpGuess.width>=40&&results.jpGuess.share<.30,JSON.stringify(results.jpGuess));
    await page.reload();
    assert.equal(await page.evaluate(()=>countryTier('geoK','de')),2);
    assert.deepEqual(errors,[]);
    console.log(`Geography passed: familiar countries first, saved progress, and close framing for ${results.all} quiz countries.`);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
