# Notes for Claude

A multilingual (es/en/de/nb) learning web app for a young child. Static site, no build step: plain scripts loaded
in order from `index.html`, all sharing one global scope. See `README.md` for the full picture.

## First thing after "pull the latest": check the voice recordings

German, English and Norwegian lines are spoken with recorded clips in `voice-pack/` (Piper voices). Any line
without a clip is read by the device's own voice instead, which sounds different. Normally
`.github/workflows/recordings.yml` records new lines by itself after every push to `main` and commits them as
"Record new lines". A cloud session (e.g. from a phone) cannot record them by hand: huggingface.co, where the
voice models come from, is blocked there.

So, right after pulling, on a machine that can reach huggingface.co:

1. List what is still missing (the project's own Playwright may need `npx playwright install chromium` first):
   ```sh
   node tools/voice-lines.cjs --missing
   ```
2. If every language says 0 lines: nothing to do. Say so in one line and carry on with what was asked.
3. If lines are missing, tell the user how many per language and offer to record them, then follow
   "To regenerate recordings by hand" in `README.md`:
   ```sh
   pip install piper-tts==1.8.0 lameenc==1.9.0
   npm ci && npx playwright install chromium
   python tools/fetch-voices.py ./local-voice-models
   node tools/voice-lines.cjs > voice-lines.json
   python tools/check-short-clips.py      # only if new short English words were added
   python tools/build-voice-pack.py --models ./local-voice-models --lines voice-lines.json --cache ./local-voice-models/clips
   ```
   Then check again with `node tools/voice-lines.cjs --missing`, run `node tests/recorded-voices.js` and
   `node tests/offline-voices.js`, and commit the new clips on a branch with a pull request
   (`local-voice-models/` and `voice-lines.json` are working files: do not commit them).
4. If the workflow on `main` is failing, look at its latest run (`gh run list --workflow recordings.yml`) and
   tell the user what broke.

`--missing` only knows the lines that `tools/voice-lines.cjs` collects. Plain texts are found by themselves; lines
put together while playing ("Tap the number {n}.") are not. A new section with such lines needs them added to
`extras()` there, and its tab added to `TABS` in `tests/voice-coverage.js`, which plays the app and lists real gaps.

## Working on this repo

- Tests: `npm test` runs every file in `tests/` with Playwright (Chromium; `speech-chain` needs WebKit).
- When a file the app loads changes, bump `CACHE` in `sw.js` and the version the tests expect
  (`tests/norwegian.js`, `tests/photos.js`), so installed apps pick up the update.
- The photo books come from the JSON files in `animals/`, `things/`, `people/`, `babies/`, `dinos/`,
  `vehicles/` and `body/`. Edit those and run `node tools/build-photo-pack.js`; never edit `js/photo-pack.js`.
- Every text exists in four languages; keep them in step, and run `node tests/language-check.js`.
- Keys starting with `sl_` are progress and are synced between family devices; `nx_` keys stay on the device.
