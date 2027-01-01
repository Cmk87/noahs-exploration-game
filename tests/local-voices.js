// Start tools/serve-voices.py first. These checks use the real local models.
const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright');

(async () => {
  const engine=process.env.EXPLORER_TEST_BROWSER==='webkit'?webkit:chromium;
  const browser = await engine.launch();
  try {
    const page = await browser.newPage({viewport:{width:390,height:700},isMobile:true,hasTouch:true});
    if(engine===webkit)await page.addInitScript(() => {
      window.testMediaPlayed=[];
      const play=HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play=function(){
        const result=play.call(this);
        result.then(()=>window.testMediaPlayed.push(this.currentSrc),()=>{});
        return result;
      };
    });
    const errors = [];
    page.on('pageerror',error => errors.push(error.message));
    const base=process.env.EXPLORER_VOICE_URL || 'http://127.0.0.1:4173/';
    await page.goto(base);
    await page.waitForFunction(() => ['de','en','nb'].every(language => localVoiceNames[language]));
    await page.locator('#gate').tap();
    await page.waitForFunction(() => performance.now() >= gateEat);
    assert.equal(await page.locator('#homeGrid .hcard').count(),18);
    assert.equal(await page.locator('#homeGrid [data-id="baby"]').count(),0);
    const requested = (language, match) => page.waitForResponse(response => {
      const url=new URL(response.url());
      if (!response.ok() || !['/_voice/say','/_voice/play'].includes(url.pathname)) return false;
      const request=url.pathname.endsWith('/say')?response.request().postDataJSON():Object.fromEntries(url.searchParams);
      return request.language === language && match.test(request.text);
    });
    const checkSpeech = async (language,match,action) => {
      if(engine===webkit){
        await page.evaluate(()=>{window.testMediaPlayed.length=0;});
        await action();
        await page.waitForFunction(({language,pattern})=>window.testMediaPlayed.some(src=>{
          const url=new URL(src);
          return url.pathname==='/_voice/play'&&url.searchParams.get('language')===language&&
            new RegExp(pattern).test(url.searchParams.get('text'));
        }),{language,pattern:match.source});
        return;
      }
      const pending = requested(language,match);
      await action();
      const response = await pending;
      assert.equal(response.headers()['content-type'],'audio/mpeg');
      if(response.request().method()==='POST'){
        const bytes=await response.body();
        assert.ok(bytes.length>512&&bytes[0]===0xff&&(bytes[1]&0xe0)===0xe0);
      }
      await page.waitForFunction(() => !!localVoice?.source || !!localVoice?.player && !localVoice.player.paused);
    };
    const home = () => page.locator('#homeBtn').tap();
    await checkSpeech('de',/Willkommen in der Stadt/,() => page.locator('#homeGrid [data-id="city"]').tap());
    await checkSpeech('de',/Fuchs/,() => page.evaluate(() => CITY.trigger('fox',[635,700,675,741],645,720)));
    await home();
    await page.locator('#homeGrid [data-id="stickers"]').tap();
    assert.equal(await page.locator('#stkBook .stk.got img').getAttribute('src'),'animals/fox.webp');
    await checkSpeech('de',/Fuchs/,() => page.locator('#stkBook .stk.got').tap());

    await home();
    assert.equal(await page.locator('#homeGrid .home-icon').count(),18);
    assert.equal(await page.locator('#homeGrid .home-icon img').count(),18);
    await page.locator('#homeGrid [data-id="ride"]').tap();
    await page.evaluate(()=>{PH.screen='pick';renderPhoto();});   // no overview button for vehicles any more
    await page.locator('#v-ride [data-id="road"]').tap();
    await checkSpeech('de',/^das Auto\. Es bringt uns ans Ziel\.$/,
      () => page.locator('#v-ride .phAn[data-id="car"]').tap());
    assert.equal(await page.locator('#v-ride .phQuick').textContent(),'Es bringt uns ans Ziel.');
    assert.equal(await page.locator('#v-ride [data-act="vehicleSound"]').count(),1);
    await home();
    await page.locator('#homeGrid [data-id="things"]').tap();
    await page.locator('#v-things [data-act="gallery"]').tap();
    await page.locator('#v-things [data-id="building"]').tap();
    await checkSpeech('de',/^der Werkzeugkasten\. Darin bewahrst du Werkzeuge auf\.$/,
      () => page.locator('#v-things .phAn[data-id="toolbox"]').tap());
    assert.equal(await page.locator('#v-things .phQuick').textContent(),'Darin bewahrst du Werkzeuge auf.');
    await home();
    await page.locator('#en').tap();
    await checkSpeech('en',/Where/,() => page.locator('#homeGrid [data-id="words"]').tap());
    assert.ok(await page.locator('#grid button.card').count());
    await home();
    await page.locator('#nb').tap();
    await checkSpeech('nb',/Skyv|Hvilken/,() => page.locator('#homeGrid [data-id="read"]').tap());
    await page.evaluate(() => showTab('parent'));
    assert.equal(await page.locator('#voiceSel').textContent(),'Talesyntese');
    assert.equal(await page.locator('#voiceSel').isDisabled(),true);
    await home();
    await page.locator('#homeGrid [data-id="king"]').tap();
    assert.equal(await page.locator('#v-king [data-act="babies"]').count(),0);   // no separate baby section any more
    await page.locator('#v-king [data-act="gallery"]').tap();await page.locator('#v-king [data-act="hab"][data-id="farm"]').tap();
    assert.equal(await page.locator('#v-king .phAn[data-id="baby-cow"]').count(),1);
    assert.deepEqual(errors,[]);
    console.log('Three local voices, quick Vehicle and Thing cards, home icons, sticker art, and baby animals among the animals passed.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
