// Verify the published site can play the new voices from static files alone.
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');
const { chromium, webkit } = require('playwright');

const root = path.resolve(__dirname, '..');
const types = {'.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.mp3':'audio/mpeg'};
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const file = path.resolve(root, '.' + url.pathname + (url.pathname === '/' ? 'index.html' : ''));
  if (!file.startsWith(root + path.sep)) {
    res.writeHead(404).end();
    return;
  }
  try {
    const body = await fs.readFile(file);
    const contentType = types[path.extname(file)] || 'application/octet-stream';
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
    if (range && contentType === 'audio/mpeg') {
      const start = Number(range[1]);
      const end = range[2] ? Math.min(Number(range[2]), body.length - 1) : body.length - 1;
      res.writeHead(206, {'Content-Type':contentType, 'Accept-Ranges':'bytes',
        'Content-Range':`bytes ${start}-${end}/${body.length}`, 'Content-Length':end - start + 1})
        .end(body.subarray(start, end + 1));
    } else {
      res.writeHead(200, {'Content-Type':contentType, 'Content-Length':body.length}).end(body);
    }
  } catch {
    res.writeHead(404).end();
  }
});

(async () => {
  const live = process.env.EXPLORER_VOICE_URL;
  if (!live) await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const engine = process.env.EXPLORER_TEST_BROWSER === 'webkit' ? webkit : chromium;
  const browser = await engine.launch(engine === chromium && process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  try {
    const page = await browser.newPage({viewport:{width:390,height:700},isMobile:true,hasTouch:true});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => {
      window.recordedStarts = 0;
      window.deviceLines = [];
      if (typeof AudioBufferSourceNode !== 'undefined') {
        const start = AudioBufferSourceNode.prototype.start;
        AudioBufferSourceNode.prototype.start = function (...args) {
          start.apply(this, args);
          window.recordedStarts++;
        };
      }
      const play = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = async function (...args) {
        await play.apply(this, args);
        if (/\/(voice-pack|town-audio)\//.test(this.src)) window.recordedStarts++;
      };
      if (!window.speechSynthesis) window.speechSynthesis = {cancel(){}, resume(){}};
      speechSynthesis.getVoices = () => [
        {name:'Test Spanish', lang:'es-ES', voiceURI:'test-es'},
        {name:'Test German', lang:'de-DE', voiceURI:'test-de'}
      ];
      window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
      speechSynthesis.speak = utterance => { window.deviceLines.push(utterance.text); };
    });
    await page.goto(live || `http://127.0.0.1:${server.address().port}/`);
    const play = async (action, language, text) => {
      const urls = await page.evaluate(({language,text})=>recordedClips(text,language), {language,text});
      assert.ok(urls.length, `Missing ${language} recording for ${text}`);
      const before = await page.evaluate(()=>window.recordedStarts);
      await action();
      await page.waitForFunction(count=>window.recordedStarts>count, before, {polling:100});
      assert.equal(await page.evaluate(text=>window.deviceLines.includes(text), text), false);
    };
    await play(()=>page.locator('#gate').tap(), 'de', 'Hallo! Wollen wir das Abenteuer starten?');
    await page.waitForFunction(()=>performance.now()>=gateEat);
    await play(()=>page.locator('#homeGrid [data-id="city"]').tap(), 'de', 'Willkommen in der Stadt! Tippe auf alles.');
    await page.locator('#homeBtn').tap();
    await page.locator('#homeGrid [data-id="ride"]').tap();
    await page.evaluate(()=>{PH.screen='pick';renderPhoto();});   // no overview button for vehicles any more
    await page.locator('#v-ride [data-id="road"]').tap();
    await play(()=>page.locator('#v-ride .phAn[data-id="car"]').tap(), 'de', 'das Auto. Es bringt uns ans Ziel.');
    await page.locator('#homeBtn').tap();
    await page.locator('#en').tap();
    await play(()=>page.locator('#homeGrid [data-id="geo"]').tap(), 'en', 'Where is Canada?');
    await page.locator('#homeBtn').tap();
    await page.locator('#nb').tap();
    await play(()=>page.locator('#homeGrid [data-id="act"]').tap(), 'nb', 'Hvem hopper?');
    assert.match(await page.locator('#actPrompt').textContent(), /^Hvem .*\?$/);
    await page.locator('#homeBtn').tap();
    await play(()=>page.locator('#homeGrid [data-id="read"]').tap(), 'nb', 'Skyv bokstavene sammen!');
    assert.match(await page.locator('#readPrompt').textContent(), /Skyv|Hvilken/);
    await page.evaluate(()=>showTab('parent'));
    assert.equal(await page.locator('#voiceSel').textContent(),'Talesyntese');
    for (const [language, sample, minClips] of [
      ['de', 'Sehr gut! der Bär!', 2],
      ['de', 'Ja! das Feuerwehrauto! Es bringt die Feuerwehr zum Einsatz.', 2],
      ['de', 'Das ist der Feuerwehrmann. Oh nein, das Haus brennt! Wer hilft?', 2],
      ['de', 'Das ist Kanada. Welche Flagge hat Spanien?', 2],
      ['de', 'Ja! Rot! Super!', 1],
      ['en', 'three', 1],
      ['nb', 'fire', 1],
      ['nb', 'Du klarte det!', 1]
    ]) {
      const clips = await page.evaluate(({language, sample}) => recordedClips(sample, language), {language, sample});
      assert.ok(clips.length >= minClips, `Expected >=${minClips} recorded clips for [${language}]: ${sample}`);
    }
    await page.evaluate(()=>{stopVoice();utter('Hola',true,0.8,'es');});
    await page.waitForFunction(()=>window.deviceLines.includes('Hola'));
    await page.evaluate(()=>{stopVoice();utter('Diese Zeile ist absichtlich nicht im Paket.',true,0.8,'de');});
    await page.waitForFunction(()=>window.deviceLines.includes('Diese Zeile ist absichtlich nicht im Paket.'));
    if (engine === chromium) {
      await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
      const sample = 'Hallo! Wollen wir das Abenteuer starten?';
      const speak = ()=>page.evaluate(text=>{stopVoice();utter(text,true,0.8,'de');},sample);
      await play(speak, 'de', sample);
      await page.context().setOffline(true);
      await play(speak, 'de', sample);
    }
    assert.deepEqual(errors, []);
    console.log('Recorded voices passed in '+engine.name()+(live?' on the live site':' on a static server'));
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; }).finally(()=>{if(server.listening)server.close();});
