/* Family sync. Offline the game is unchanged. When a parent has created
   or joined a code, changes are pushed a moment later and pulled on
   start and when the app comes back to the front. */
const SYNC_TEXT = {
  en: {
    title: '🔁 Sync devices',
    notSet: 'Not set up yet. Add the Supabase address and the anon key in js/sync-config.js, then publish the site again.',
    help: 'One device creates a code. On the other, type the code once or scan its QR code with the camera. Stars, points and stickers then stay together. No name is sent.',
    scan: 'On the other device: type this code under ⚙ → Sync devices, or scan the QR code with the camera.',
    iphone: 'iPhone with the app on the home screen: use “📷 Scan code” inside the app, or type the code (the normal camera opens Safari, which keeps its own copy).',
    joinAsk: 'Join the family code {c}? Stars, points and stickers are combined with the other devices.',
    joinSwitch: 'This device already syncs with {o}. Switch to {c}?',
    scanBtn: '📷 Scan code',
    scanHelp: 'Hold the QR code from the other device in the frame.',
    scanNo: 'The camera cannot be used here. Please type the code instead.',
    scanClose: 'Close',
    shorten: '✂️ Make a shorter code',
    shortenAsk: 'Make a new, shorter code for this family? The other devices switch over by themselves the next time they open the app.',
    shortened: 'New code ready. The other devices switch over by themselves.',
    shortenFail: 'That did not work. Please try again with a good internet connection. The old code still works.',
    moved: 'This family has a new, shorter code. Switched over.',
    create: 'Create family code',
    join: 'Join',
    placeholder: 'TIGER-K7P2',
    active: 'This device is syncing',
    stop: 'Stop syncing',
    stopAsk: 'Stop syncing this device? The other device keeps its copy.',
    bad: 'That code does not look right.',
    offline: 'Saved on this device. It will send when the internet is back.',
    ok: 'Synced.',
    working: 'Syncing…'
  },
  de: {
    title: '🔁 Geräte abgleichen',
    notSet: 'Noch nicht eingerichtet. Die Supabase-Adresse und den anon-Schlüssel in js/sync-config.js eintragen und die Seite neu veröffentlichen.',
    help: 'Ein Gerät macht einen Code. Auf dem anderen den Code einmal eintippen oder den QR-Code mit der Kamera scannen. Sterne, Punkte und Sticker bleiben dann zusammen. Es wird kein Name geschickt.',
    scan: 'Auf dem anderen Gerät: diesen Code unter ⚙ → Geräte abgleichen eintippen oder den QR-Code mit der Kamera scannen.',
    iphone: 'iPhone mit der App auf dem Home-Bildschirm: in der App „📷 Code scannen“ benutzen oder den Code eintippen (die normale Kamera öffnet Safari, das eine eigene Kopie hat).',
    joinAsk: 'Dem Familiencode {c} beitreten? Sterne, Punkte und Sticker werden mit den anderen Geräten zusammengelegt.',
    joinSwitch: 'Dieses Gerät gleicht schon mit {o} ab. Zu {c} wechseln?',
    scanBtn: '📷 Code scannen',
    scanHelp: 'Den QR-Code vom anderen Gerät in den Rahmen halten.',
    scanNo: 'Die Kamera geht hier nicht. Bitte den Code eintippen.',
    scanClose: 'Schließen',
    shorten: '✂️ Kürzeren Code machen',
    shortenAsk: 'Einen neuen, kürzeren Code für diese Familie machen? Die anderen Geräte wechseln von selbst, wenn sie die App das nächste Mal öffnen.',
    shortened: 'Neuer Code ist fertig. Die anderen Geräte wechseln von selbst.',
    shortenFail: 'Das hat nicht geklappt. Bitte mit guter Internetverbindung nochmal versuchen. Der alte Code gilt weiter.',
    moved: 'Diese Familie hat einen neuen, kürzeren Code. Gewechselt.',
    create: 'Familiencode erstellen',
    join: 'Beitreten',
    placeholder: 'TIGER-K7P2',
    active: 'Dieses Gerät gleicht ab',
    stop: 'Abgleich stoppen',
    stopAsk: 'Abgleich auf diesem Gerät stoppen? Das andere Gerät behält seine Kopie.',
    bad: 'Dieser Code sieht nicht richtig aus.',
    offline: 'Auf diesem Gerät gespeichert. Es wird gesendet, sobald das Internet wieder da ist.',
    ok: 'Abgeglichen.',
    working: 'Wird abgeglichen…'
  },
  es: {
    title: '🔁 Sincronizar',
    notSet: 'Aún no está preparado. Escribe la dirección de Supabase y la clave anon en js/sync-config.js y vuelve a publicar.',
    help: 'Un aparato crea un código. En el otro, escribe el código una vez o escanea su código QR con la cámara. Estrellas, puntos y pegatinas se quedan juntos. No se envía ningún nombre.',
    scan: 'En el otro aparato: escribe este código en ⚙ → Sincronizar, o escanea el código QR con la cámara.',
    iphone: 'iPhone con la app en la pantalla de inicio: usa «📷 Escanear código» dentro de la app o escribe el código (la cámara normal abre Safari, que guarda su propia copia).',
    joinAsk: '¿Unirse al código familiar {c}? Estrellas, puntos y pegatinas se juntan con los otros aparatos.',
    joinSwitch: 'Este aparato ya se sincroniza con {o}. ¿Cambiar a {c}?',
    scanBtn: '📷 Escanear código',
    scanHelp: 'Pon el código QR del otro aparato dentro del marco.',
    scanNo: 'Aquí no se puede usar la cámara. Escribe el código, por favor.',
    scanClose: 'Cerrar',
    shorten: '✂️ Hacer un código más corto',
    shortenAsk: '¿Hacer un código nuevo y más corto para esta familia? Los otros aparatos se cambian solos la próxima vez que abran la app.',
    shortened: 'El código nuevo está listo. Los otros aparatos se cambian solos.',
    shortenFail: 'No ha funcionado. Vuelve a intentarlo con buena conexión a internet. El código antiguo sigue valiendo.',
    moved: 'Esta familia tiene un código nuevo y más corto. Cambiado.',
    create: 'Crear código familiar',
    join: 'Unirse',
    placeholder: 'TIGER-K7P2',
    active: 'Este aparato se sincroniza',
    stop: 'Dejar de sincronizar',
    stopAsk: '¿Dejar de sincronizar este aparato? El otro conserva su copia.',
    bad: 'Ese código no parece correcto.',
    offline: 'Guardado en este aparato. Se enviará cuando vuelva internet.',
    ok: 'Sincronizado.',
    working: 'Sincronizando…'
  },
  nb: {
    title: '🔁 Synkroniser enheter',
    notSet: 'Ikke satt opp ennå. Skriv Supabase-adressen og anon-nøkkelen i js/sync-config.js, og publiser siden på nytt.',
    help: 'Én enhet lager en kode. På den andre skriver du koden én gang eller skanner QR-koden med kameraet. Stjerner, poeng og klistremerker blir da sammen. Ikke noe navn blir sendt.',
    scan: 'På den andre enheten: skriv denne koden under ⚙ → Synkroniser enheter, eller skann QR-koden med kameraet.',
    iphone: 'iPhone med appen på hjemskjermen: bruk «📷 Skann kode» inne i appen, eller skriv koden (det vanlige kameraet åpner Safari, som har sin egen kopi).',
    joinAsk: 'Bli med i familiekoden {c}? Stjerner, poeng og klistremerker slås sammen med de andre enhetene.',
    joinSwitch: 'Denne enheten synkroniserer allerede med {o}. Bytte til {c}?',
    scanBtn: '📷 Skann kode',
    scanHelp: 'Hold QR-koden fra den andre enheten inne i rammen.',
    scanNo: 'Kameraet kan ikke brukes her. Skriv inn koden i stedet.',
    scanClose: 'Lukk',
    shorten: '✂️ Lag en kortere kode',
    shortenAsk: 'Lage en ny, kortere kode for denne familien? De andre enhetene bytter selv neste gang de åpner appen.',
    shortened: 'Den nye koden er klar. De andre enhetene bytter selv.',
    shortenFail: 'Det gikk ikke. Prøv igjen med god internettforbindelse. Den gamle koden virker fortsatt.',
    moved: 'Denne familien har en ny, kortere kode. Byttet.',
    create: 'Lag familiekode',
    join: 'Bli med',
    placeholder: 'TIGER-K7P2',
    active: 'Denne enheten synkroniserer',
    stop: 'Stopp synkronisering',
    stopAsk: 'Stoppe synkronisering på denne enheten? Den andre enheten beholder sin kopi.',
    bad: 'Den koden ser ikke riktig ut.',
    offline: 'Lagret på denne enheten. Den sender når internett er tilbake.',
    ok: 'Synkronisert.',
    working: 'Synkroniserer…'
  }
};
function syncT() { return SYNC_TEXT[typeof lang === 'string' && SYNC_TEXT[lang] ? lang : 'en']; }
function syncConfigured() {
  return typeof SYNC_URL === 'string' && SYNC_URL.indexOf('https://') === 0 && typeof SYNC_ANON_KEY === 'string' && SYNC_ANON_KEY.length > 20;
}
function syncState() {
  try { return JSON.parse(localStorage.getItem('sl_sync') || 'null'); } catch (e) { return null; }
}
function syncSaveState(s) {
  if (window.profSwitching) return;   // a child switch is under way (js/profiles.js): nothing may land in the other child's storage
  try { syncRawSet('sl_sync', JSON.stringify(s)); } catch (e) {}
}
function syncTimes() {
  try { return JSON.parse(localStorage.getItem('sl_synctime') || '{}') || {}; } catch (e) { return {}; }
}
function syncSaveTimes(t) {
  try { syncRawSet('sl_synctime', JSON.stringify(t)); } catch (e) {}
}
let syncApplying = false, syncTimer = 0, syncMsg = '';
const syncRawSet = localStorage.setItem.bind(localStorage);
const syncRawRemove = localStorage.removeItem.bind(localStorage);
localStorage.setItem = function (k, v) {
  syncRawSet(k, v);
  if (!syncApplying && SyncMerge.syncIsProgress(k)) syncNote(k);
};
localStorage.removeItem = function (k) {
  syncRawRemove(k);
  if (!syncApplying && SyncMerge.syncIsProgress(k)) syncNote(k);
};
function syncNote(k) {
  const t = syncTimes();
  t[k] = Date.now();
  syncSaveTimes(t);
  if (syncState() && syncState().code) syncSchedule();
}
function syncSchedule() {
  clearTimeout(syncTimer);
  if (window.profSwitching) return;
  syncTimer = setTimeout(() => { syncPush().catch(() => {}); }, 1500);
}
function syncSnapshot() {
  const local = {}, times = syncTimes();
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (SyncMerge.syncIsProgress(k)) local[k] = localStorage.getItem(k);
    }
  } catch (e) {}
  Object.keys(times).forEach(k => {
    if (SyncMerge.syncIsProgress(k) && !Object.prototype.hasOwnProperty.call(local, k)) local[k] = null;
  });
  return { local, times };
}
function syncApply(adopt, keys) {
  if (window.profSwitching) return false;
  const times = syncTimes();
  let changed = false;
  syncApplying = true;
  try {
    Object.keys(adopt).forEach(k => {
      if (adopt[k] == null) { syncRawRemove(k); changed = true; }
      else if (localStorage.getItem(k) !== adopt[k]) { syncRawSet(k, adopt[k]); changed = true; }
      if (keys[k]) times[k] = keys[k].t || Date.now();
    });
    Object.keys(keys).forEach(k => { if (keys[k]) times[k] = keys[k].t || times[k] || Date.now(); });
    syncSaveTimes(times);
  } finally { syncApplying = false; }
  return changed;
}
async function syncHash(code) {
  const data = new TextEncoder().encode(SyncMerge.syncNormalizeCode(code));
  const buf = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
/* The server takes at most 400 000 bytes per family (supabase/migrations). A busy child's practice journal can grow past that,
   and then nothing synced at all. So the biggest nice-to-have keys stay on the device when the whole would not fit. */
const SYNC_MAX = 380000, SYNC_SHED = ['sl_journal', 'sl_log', 'sl_stats', 'sl_write'];
function syncFit(keys) {
  if (JSON.stringify(keys).length <= SYNC_MAX) return keys;
  const out = Object.assign({}, keys);
  for (const k of SYNC_SHED) { delete out[k]; if (JSON.stringify(out).length <= SYNC_MAX) break; }
  return out;
}
async function syncRpc(name, body) {
  if (name === 'sync_push' && body && body.p_keys) body = Object.assign({}, body, { p_keys: syncFit(body.p_keys) });
  // a request on a weak connection can hang for good; after 20 s it counts as failed, so nothing waits on it forever
  const stop = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = stop && setTimeout(() => stop.abort(), 20000);
  const res = await fetch(SYNC_URL.replace(/\/$/, '') + '/rest/v1/rpc/' + name, {
    method: 'POST', signal: stop ? stop.signal : undefined,
    headers: {
      apikey: SYNC_ANON_KEY,
      Authorization: 'Bearer ' + SYNC_ANON_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });
  const text = await res.text().finally(() => clearTimeout(timer));
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch (e) { data = null; }
  if (!res.ok) throw new Error((data && data.message) || ('HTTP ' + res.status));
  return data;
}
/* A family that changed to a shorter code leaves a note in the old place: nx_moved = the new code.
   A device still on the old code finds it on its next pull and moves over by itself (at most a few hops). */
let syncHops = 0;
function syncFollow(keys, code) {
  const m = keys && keys.nx_moved && keys.nx_moved.v;
  if (!m || syncHops >= 3) return false;
  const nu = SyncMerge.syncNormalizeCode(m);
  if (!SyncMerge.syncCodeOk(nu) || nu === code) return false;
  syncHops++;
  syncSaveState({ code: nu, rev: 0 });
  syncMsg = syncT().moved;
  return true;
}
const syncShort = c => /^[A-Z]+-[A-Z2-9]{4}$/.test(c || '');
let syncShortening = false;
async function syncShorten() {
  const st = syncState(), T = syncT();
  if (syncShortening || !st || !st.code || syncShort(st.code)) return;
  askYes(T.shortenAsk, () => syncShortenNow(st, T));
}
async function syncShortenNow(st, T) {
  if (syncShortening) return;
  syncShortening = true;
  const old = st.code, nu = SyncMerge.syncMakeCode();
  try {
    syncMsg = T.working; syncRender();
    // 1. up to date with the old place
    const remote = await syncRpc('sync_pull', { p_id: await syncHash(old) });
    if (syncFollow(remote && remote.keys, old)) { syncShortening = false; return syncPull(); }   // another device already made a short code: join that one
    let snap = syncSnapshot();
    const merged = SyncMerge.syncMergeDoc(snap.local, snap.times, (remote && remote.keys) || {}, Date.now());
    const changed = syncApply(merged.adopt, merged.keys);
    // 2. everything into the new place
    syncSaveState({ code: nu, rev: 0, from: old });   // "from": this device keeps the forwarding note in place (syncKeepNote)
    await syncPushKeys(merged.keys, 0);
    // 3. the note in the old place, so the other devices follow
    let rev = (remote && remote.rev) || 0, keys = Object.assign({}, (remote && remote.keys) || {}, merged.keys);
    for (let i = 0; i < 3; i++) {
      keys.nx_moved = { t: Date.now(), v: nu };
      const res = await syncRpc('sync_push', { p_id: await syncHash(old), p_rev: rev, p_keys: keys });
      if (res && !res.conflict) { rev = -1; break; }
      rev = (res && res.rev) || 0; keys = Object.assign({}, (res && res.keys) || {});
    }
    if (rev !== -1) throw new Error('note not written');
    syncShortening = false;
    syncMsg = T.shortened; syncRender();
    if (changed) syncReload();
  } catch (e) {
    syncShortening = false;
    syncSaveState(Object.assign({}, st));   // keep the old code if anything failed
    syncMsg = T.shortenFail; syncRender();
  }
}
/* A device still running an older version of the app does not know the forwarding note and can write the old
   place back without it. So the device that made the short code looks at the old place on each sync for a while
   and puts the note back if it went missing. */
async function syncKeepNote(st) {
  if (!st || !st.from || !st.code || window.profSwitching) return;
  if (st.fromUntil && Date.now() > st.fromUntil) { delete st.from; delete st.fromUntil; syncSaveState(st); return; }
  if (!st.fromUntil) { st.fromUntil = Date.now() + 90 * 864e5; syncSaveState(st); }
  try {
    const id = await syncHash(st.from), r = await syncRpc('sync_pull', { p_id: id });
    const k = (r && r.keys) || {};
    if (k.nx_moved && k.nx_moved.v === st.code) return;
    if (k.nx_moved && k.nx_moved.v !== st.code) { delete st.from; delete st.fromUntil; syncSaveState(st); return; }   // someone moved it elsewhere on purpose
    await syncRpc('sync_push', { p_id: id, p_rev: (r && r.rev) || 0, p_keys: Object.assign({}, k, { nx_moved: { t: Date.now(), v: st.code } }) });
  } catch (e) {}
}
/* ---- scanning a family code with this device's own camera (also works in an iPhone home-screen app) ---- */
let syncScanStream = null, syncScanTimer = 0;
function syncCodeFromText(t) {
  const m = /[#&]join=([^&\s]+)/.exec(String(t || ''));
  let c = m ? m[1] : String(t || '');
  try { c = decodeURIComponent(c); } catch (e) {}
  c = SyncMerge.syncNormalizeCode(c);
  return SyncMerge.syncCodeOk(c) ? c : null;
}
function syncLoadJsQR() {
  if (typeof jsQR === 'function') return Promise.resolve();
  return new Promise((ok, no) => { const sc = document.createElement('script'); sc.src = 'js/vendor/jsqr.js'; sc.onload = ok; sc.onerror = no; document.head.appendChild(sc); });
}
function syncScanClose() {
  clearTimeout(syncScanTimer);
  if (syncScanStream) { syncScanStream.getTracks().forEach(t => t.stop()); syncScanStream = null; }
  const o = document.getElementById('syncScan'); if (o) o.remove();
}
function syncScanFound(text) {
  const code = syncCodeFromText(text);
  if (!code) return false;
  syncScanClose();
  if (typeof beep === 'function') [880, 1320].forEach((f, i) => beep(f, i * 0.1, 0.15, 'triangle', 0.15));
  const st = syncState(), T = syncT();
  if (st && st.code === code) return true;
  const ask = (st && st.code ? T.joinSwitch.replace('{o}', st.code) : T.joinAsk).replace('{c}', code);
  askYes(ask, () => syncJoin(code));
  return true;
}
async function syncScanOpen() {
  const T = syncT();
  syncScanClose();
  const o = document.createElement('div'); o.id = 'syncScan';
  o.innerHTML = `<div class="syncScanBox"><video playsinline muted></video><div class="syncScanFrame"></div></div><p class="syncScanTip">${T.scanHelp}</p><button type="button" class="btn" id="syncScanX">${T.scanClose}</button>`;
  document.body.appendChild(o);
  document.getElementById('syncScanX').onclick = syncScanClose;
  const fail = () => { const p = o.querySelector('.syncScanTip'); if (p) p.textContent = T.scanNo; o.classList.add('fail'); };
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { fail(); return; }
  try {
    syncScanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
  } catch (e) { fail(); return; }
  if (!document.getElementById('syncScan')) { syncScanClose(); return; }   // closed while asking for the camera
  const v = o.querySelector('video'); v.srcObject = syncScanStream;
  try { await v.play(); } catch (e) {}
  let detector = null;
  try { if ('BarcodeDetector' in window && (await BarcodeDetector.getSupportedFormats()).includes('qr_code')) detector = new BarcodeDetector({ formats: ['qr_code'] }); } catch (e) {}
  if (!detector) { try { await syncLoadJsQR(); } catch (e) { fail(); return; } }
  const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
  const tick = async () => {
    if (!syncScanStream) return;
    try {
      if (v.videoWidth) {
        if (detector) { const r = await detector.detect(v); if (r && r.length && syncScanFound(r[0].rawValue)) return; }
        else {
          const k = Math.min(1, 640 / Math.max(v.videoWidth, v.videoHeight));
          cv.width = Math.round(v.videoWidth * k); cv.height = Math.round(v.videoHeight * k);
          cx.drawImage(v, 0, 0, cv.width, cv.height);
          const r = jsQR(cx.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height);
          if (r && syncScanFound(r.data)) return;
        }
      }
    } catch (e) {}
    syncScanTimer = setTimeout(tick, 180);
  };
  tick();
}
async function syncPull() {
  const st = syncState();
  if (!st || !st.code || !syncConfigured()) return;
  syncMsg = syncT().working;
  syncRender();
  let remote;
  try { remote = await syncRpc('sync_pull', { p_id: await syncHash(st.code) }); }
  catch (e) { syncMsg = syncT().offline; syncRender(); return; }
  if (syncFollow(remote && remote.keys, st.code)) return syncPull();
  const snap = syncSnapshot();
  const merged = SyncMerge.syncMergeDoc(snap.local, snap.times, remote.keys || {}, Date.now());
  const changed = syncApply(merged.adopt, merged.keys);
  const same = JSON.stringify(merged.keys) === JSON.stringify(remote.keys || {});
  if (!same) {
    try { await syncPushKeys(merged.keys, remote.rev || 0); syncMsg = syncT().ok; }
    catch (e) { syncMsg = syncT().offline; }
  } else syncMsg = syncT().ok;
  syncRender();
  syncKeepNote(syncState());
  if (changed) syncReload();
}
/* New progress from the other device needs a fresh start of the page. Before the start screen is
   tapped that is invisible. Once he is playing, the page is never pulled away from under him: it
   reloads quietly the next time the app goes into the background, and then skips the start screen. */
let syncReloadDue = false;
function syncReload() {
  if (typeof appStarted === 'undefined' || !appStarted) { location.reload(); return; }
  syncReloadDue = true;
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden && syncReloadDue) {
    try { sessionStorage.setItem('sl_resume', String(Date.now())); } catch (e) {}
    location.reload();
  }
});
async function syncPushKeys(keys, rev) {
  const st = syncState();
  if (!st || !st.code || !syncConfigured()) return;
  let base = rev != null ? rev : (st.rev || 0);
  for (let i = 0; i < 4; i++) {
    const res = await syncRpc('sync_push', { p_id: await syncHash(st.code), p_rev: base, p_keys: keys });
    if (res && res.conflict) {
      if (syncFollow(res.keys, st.code)) return syncPull();
      const snap = syncSnapshot();
      const merged = SyncMerge.syncMergeDoc(snap.local, snap.times, res.keys || {}, Date.now());
      syncApply(merged.adopt, merged.keys);
      keys = merged.keys;
      base = res.rev || 0;
      continue;
    }
    st.rev = res && res.rev || base;
    syncSaveState(st);
    return res;
  }
}
async function syncPush() {
  const st = syncState();
  if (!st || !st.code || !syncConfigured()) return;
  const snap = syncSnapshot();
  const merged = SyncMerge.syncMergeDoc(snap.local, snap.times, {}, Date.now());
  try {
    await syncPushKeys(merged.keys, st.rev || 0);
    syncMsg = syncT().ok;
  } catch (e) { syncMsg = syncT().offline; }
  syncRender();
}
/* The QR code holds a link to this app with the code after #join=. Scanned with a phone camera it opens the app,
   which asks once whether to join (syncJoinLink). */
function syncJoinUrl(code) { return location.href.split('#')[0].split('?')[0] + '#join=' + encodeURIComponent(code); }
function syncQr(code) {
  if (typeof qrcode !== 'function') return '';
  try { const q = qrcode(0, 'M'); q.addData(syncJoinUrl(code)); q.make(); return q.createSvgTag({ cellSize: 5, margin: 3, scalable: true }); }
  catch (e) { return ''; }
}
function syncJoin(code) {
  syncSaveState({ code, rev: 0 });
  syncMsg = '';
  syncRender();
  syncPull().catch(() => {});
}
function syncJoinLink() {
  const m = /[#&]join=([^&]+)/.exec(location.hash || '');
  if (!m) return;
  try { history.replaceState(null, '', location.href.split('#')[0]); } catch (e) {}
  const code = SyncMerge.syncNormalizeCode(decodeURIComponent(m[1]));
  if (!SyncMerge.syncCodeOk(code) || !syncConfigured()) return;
  const st = syncState(), T = syncT();
  if (st && st.code === code) return;
  const ask = (st && st.code ? T.joinSwitch.replace('{o}', st.code) : T.joinAsk).replace('{c}', code);
  askYes(ask, () => syncJoin(code));
}
function syncRender() {
  const box = document.getElementById('syncBody');
  const title = document.getElementById('syncTitle');
  if (!box) return;
  const T = syncT();
  if (title) title.textContent = T.title;
  const st = syncState();
  if (!syncConfigured()) {
    box.innerHTML = `<p class="syncNote">${T.notSet}</p>`;
    return;
  }
  if (st && st.code) {
    box.innerHTML = `<p class="syncNote">${T.active}</p><div class="syncCode">${st.code}</div><p class="syncNote">${T.scan}</p><div class="syncQr">${syncQr(st.code)}</div><p class="syncNote syncSmall">${T.iphone}</p><p class="syncNote">${syncMsg || ''}</p>${syncShort(st.code) ? '' : syncShortening ? `<p class="syncNote">⏳ ${T.working}</p>` : `<button type="button" class="btn" id="syncShorten">${T.shorten}</button>`}<button type="button" class="btn" id="syncStop">${T.stop}</button>`;
    const sh = document.getElementById('syncShorten');
    if (sh) sh.onclick = () => { if (syncShortening) return; syncShorten(); };
    const b = document.getElementById('syncStop');
    if (b) b.onclick = () => {
      askYes(T.stopAsk, () => {
        syncRawRemove('sl_sync');
        syncMsg = '';
        syncRender();
      });
    };
    return;
  }
  box.innerHTML = `<p class="syncNote">${T.help}</p><button type="button" class="btn" id="syncCreate">${T.create}</button><div class="syncJoin"><input id="syncCodeInput" maxlength="40" placeholder="${T.placeholder}" autocomplete="off" autocapitalize="characters"><button type="button" class="btn" id="syncJoin">${T.join}</button></div><button type="button" class="btn" id="syncScanBtn">${T.scanBtn}</button><p class="syncNote" id="syncMsg">${syncMsg || ''}</p>`;
  document.getElementById('syncCreate').onclick = () => {
    const code = SyncMerge.syncMakeCode();
    const times = syncTimes();
    const now = Date.now();
    const snap = syncSnapshot();
    Object.keys(snap.local).forEach(k => { if (snap.local[k] != null && !times[k]) times[k] = now; });
    syncSaveTimes(times);
    syncSaveState({ code, rev: 0 });
    syncMsg = '';
    syncRender();
    syncPush().catch(() => {});
  };
  document.getElementById('syncScanBtn').onclick = () => { syncScanOpen(); };
  document.getElementById('syncJoin').onclick = () => {
    const code = SyncMerge.syncNormalizeCode(document.getElementById('syncCodeInput').value);
    if (!SyncMerge.syncCodeOk(code)) { syncMsg = T.bad; syncRender(); return; }
    syncJoin(code);
  };
}
function syncBoot() {
  syncRender();
  syncJoinLink();
  window.addEventListener('hashchange', syncJoinLink);   // the app was already open when the link came in
  if (syncState() && syncState().code && syncConfigured()) syncPull().catch(() => {});
  window.addEventListener('focus', () => { if (syncState() && syncState().code) syncPull().catch(() => {}); });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && syncState() && syncState().code) syncPull().catch(() => {});
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', syncBoot);
else syncBoot();
