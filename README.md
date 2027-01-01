# The Little Explorer

A multilingual learning app for a four-year-old. For the static version, open `index.html` in Chrome (Android/desktop) or
Safari (iOS). On a phone, use **Add to Home Screen** so it runs full-screen.

## Narration

The web app automatically uses recordings from Thorsten for German, LJ Speech for English, and
Talesyntese for Norwegian. It downloads audio as the child plays and keeps previously downloaded
recordings for offline use. The device's matching-language voice reads Spanish and any lines
without a recording, such as a custom sentence assembled in Dino Show.

The recordings use [Thorsten CC0](https://huggingface.co/Thorsten-Voice/Piper-Thorsten-CC0),
[LJ Speech](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ljspeech/high/MODEL_CARD),
and [Talesyntese](https://huggingface.co/rhasspy/piper-voices/blob/main/no/no_NO/talesyntese/medium/MODEL_CARD).

**Changed a text? Nothing to do.** After every push to `main`, `.github/workflows/recordings.yml` looks for lines
without a recording, records them, checks new English words with a speech recogniser, commits the clips and
publishes the site again. Until then the device's voice reads the new lines.

To regenerate recordings by hand, install `piper-tts==1.8.0` and
`lameenc==1.9.0`. Run `npm ci` and `npx playwright install chromium` before building the pack.

```sh
python tools/fetch-voices.py ./local-voice-models
node tools/voice-lines.cjs > voice-lines.json
python tools/build-voice-pack.py --models ./local-voice-models --lines voice-lines.json --cache ./local-voice-models/clips
```

`voice-lines.cjs` collects every line of the game in the three narrated languages. Long Dino Show sentences
are recorded in pieces that `js/audio.js` plays back to back. The build keeps the recordings of unchanged
lines, so devices only download new ones; `--fresh` renders everything again. After changing any text,
`node tools/voice-lines.cjs --missing` lists what still needs a recording.

`node tests/voice-coverage.js [seconds per section] [languages]` plays every section, prize game and town
picture and lists each spoken line that has no recording.

`python tools/check-short-clips.py` plays every one-word clip to a speech recogniser and re-records the ones
it cannot understand (Piper swallows very short English texts); run it before the build after adding words.

`python tools/serve-voices.py --models ./local-voice-models` still offers live synthesis for
testing at **http://127.0.0.1:4173/**.

## Tabs

The tabs are big icons that all fit on one row; tapping one also says its name.

| Tab | What it does |
| --- | --- |
| 🗺️ Adventure | Daily guided path of 4–8 stops through the learning tabs, chest and bonus at the end (the app opens here) |
| ✍️ Write | A menu of short words (cat, Hund, sol…), lowercase, capitals or digits, then trace them with stroke order and arrows |
| 🖼️ Words | "Where is the …?" picture quiz, 15 categories, ~370 words, 8 difficulty levels |
| 👂 Listen | Hear a word, tap the picture, 6 levels up to sound-alike distractors |
| 🔢 Numbers & time | Five tabs, each with its own slow ladder (a step up only after about three first-try right answers in a row, a step back after a miss; the newest kind of question comes most often, older kinds stay mixed in). 🔢 Numbers (8 steps): count to 5, to 7 and more/fewer, to 10 and tap the number, plus up to 3, plus up to 5, take away from 5, plus up to 10, take away from 9. 🕐 Clock (4): times of day, the clock at 12/3/6/9, every full hour, half past. 📅 Week (4): once a day “today is …, tomorrow is …”, then find the day, which day is today, tomorrow/yesterday, the day after/before. 🗓️ Year (4): once a day the month and the year, then seasons, find the month and which month it is, the month after and the season of a month, the month before and which year it is / comes next. ✍️ opens number tracing. The next question always waits until the voice has finished.
| 🦖 Dino Show | Verbs and adjectives acted out by an animated dino (43 verbs, 22 adjectives); "how many dinos…?" (plural verbs) and "who is NOT…?" (negation) rounds; answers echoed as full sentences; 🎮 free-play sentence builder; act-it-out breaks |
| 🪐 Space | Orrery of the solar system, plus a planets grid and famous space pictures, with a quiz |
| 🌍 World | Starts with familiar countries and frames the country and its neighbors. The map can still be zoomed and explored, and the continent, flag, and ocean quizzes have their own buttons. Antarctica is a tappable ice cap |
| 🎁 Prizes | Spend 40 ⚡ on a prize game: dig, pairs, balloons, fireworks, digger, aquarium, feed, caterpillar, Superman sling, or draw a road |
| ⚙ (top bar, hold 1 s) | Parent panel: weekly report, play-time limit, adventure length, voice, backup/restore, levels, most-missed words, prize points |

## Home screen and City

The country and flag quizzes begin with Canada, the US, Germany, France, Spain, Portugal, and Mexico.
Answer each one correctly on the first try at least once to open the next group. Previously learned
countries come back for review. Each question frames the country's main landmass so small countries
are easy to tap and distant islands do not make the view too wide.

The app opens on the original activity grid with icons and small illustrations for Town and Sticker Book. 🏠 in the
header always comes back to it. **Tierbabys** lives inside **Tiere**.

**Quick guide.** The very first time the app is started on a device, a short tour (7 steps, skippable, in the current
language and spoken) points at the adventure, the ⚡ points, Town and the sticker book, the flags, 🏠 and the parent gear
(hold 4 seconds), and ends by asking for the child's name (optional, only if none is saved). A device that already has saved progress skips it. Parents can show it again under ⚙ → 🧭 Quick guide
(`js/tour.js`).

Vehicles and Things introduce each picture with its name and one short fact in the current language.
Vehicle sounds are available from the speaker button on the selected card.
🏙️ **Stadt / Town** (`js/city.js`) is an explorable little town: pinch and drag the map, tap anything to
hear its name (with article) and watch it react — fire engine, police car and ambulance drive out with
sirens, the helicopter takes off, the train comes in, the power station lights every window. 14 animals
hide around town (+2 ⚡ each the first time); 🔎 asks "Wo ist …?" (points like the quizzes) and 🌙 switches
to night.

Around the town lies a whole world to scroll into (`js/city-wild.js`, 🧭 toggles town ↔ whole world):
mountains with a waterfall, cable car, hut, snowman, ibex, marmot and eagle; a volcano that erupts above
a dinosaur valley (Brachiosaurus, T. rex, Triceratops, Stegosaurus, Ankylosaurus, Spinosaurus,
Parasaurolophus, a pterosaur and an egg that hatches);
a deep forest with a beaver pond, tree house, wolf, boar, badger, woodpecker, stag, snail and butterflies;
a campsite with a campfire; an airport whose plane takes off and flies around the world; a castle with a
fire-breathing dragon, horses and sunflowers; and the beach and sea (crab, gull, starfish, seal, octopus,
turtle, dolphins, whale, shark, an island with treasure, a pirate ship and a submarine).

Further east (`js/city-far.js`): a space centre whose space shuttle and rocket count down and launch, and
a Wild West town (saloon, sheriff, store, hotel, cowboy with lasso, stagecoach, water tower, gold mine,
mesas, cacti, bison, coyote, rattlesnake, roadrunner, vulture, lizard). The steam train shuttles between
the town station and the Wild West station; tapping a station while the train waits there means "all
aboard" and the camera rides along.

West of the town (`js/city-west.js`): Santa's snowy village (Santa, his house, a toy factory with an open
front where elves wrap presents on a conveyor belt, reindeer, a sleigh that flies around the world
dropping presents, a giant Christmas tree, an ice rink, penguins, polar bear, arctic fox, snowy owl) and a
spooky corner (vampire castle under a full moon with bats, a graveyard whose ghosts rise, a skeleton, a
witch on a broom, a bubbling cauldron, a pumpkin patch, a raven, a spider and a black cat). Boats sail
slowly across the whole sea: a ferry, a fishing boat, a container ship, a cruise ship, sailing boats, a
speedboat and a red submarine.

Far east (`js/city-industry.js`): an industrial area (a see-through car factory with welding robots, an
old brick factory, a waste incinerator with a grab crane over the fire, recycling containers for glass,
paper, plastic, metal and food waste, a warehouse with a forklift, a container crane, a garbage truck)
and a jail you can look into (robbers in eight cells, a guard with keys, a high wall with razor wire, six
watchtowers with armed guards and searchlights, a basketball yard, a vegetable patch, a weights corner, a dog
kennel, a police van that brings a new robber). Tap a robber and he tries to escape: the alarm goes off, the
searchlights find him, the guards shoot, and the guard and the dog bring him back.

Next to the jail (`js/city-army.js`): a military base with barracks, a flag that is raised, a general, a
marching squad, a tank that fires at a target, a shooting range, army tents, a jeep and an army helicopter.
In the sea below it, an aircraft carrier launches fighter jets that later come back to land. Between the
treasure island and the carrier a pirate ship sails up and down; tap it and a giant octopus pulls it under
the water, and a new ship sails in a little later.

A little church stands on the meadow above the town (tap it: the bells ring and a bride and groom come
out under confetti), and a red-and-white lighthouse stands on the rocks at the beach below the Wild West,
with a keeper's cottage. Its lamp turns all the way round, and at night the beam sweeps over the sea and
the shore.

Adventures in the dino valley and at the campsite (`js/city-valley.js`). Tap the T. rex: it roars and
chases the Triceratops, which lowers its horns, and the T. rex runs off. When the volcano erupts, lava
bombs land in the valley and leave smoking craters. The dinosaurs run for cover, the Brachiosaurus ducks,
the Spinosaurus sinks into the swamp, the pterosaur flies away, and they all come back afterwards. Tap the
explorer jeep and the T. rex chases it while an explorer takes flash photos; another explorer photographs
the dinosaurs with a "Klick!". There are three new dinosaur stickers: an Ankylosaurus that swings its
club tail, a Spinosaurus that fishes in the swamp, and a Parasaurolophus that honks through its crest. Tap
a footprint and a fossil comes out of the ground: a bone, a skull, an ammonite, a tooth or a claw.

At the campsite, a bear peeks out of a bush; tap it (or the picnic table) and it steals the picnic basket
until the campers bang pots and throw a honey jar into the forest. Each tent hides a surprise: a sleepy
camper, a dog, a raccoon with a cookie, loud snoring or a ghost. A kid plays guitar by the campfire, and
at night the campfire tells a ghost story with a ghost rising out of a tent. There is also a lake with a
canoe that tips over, a kid who catches a boot, a big fish or a little one, and a hammock that throws its
sleeper out. Tap the caravan and a family pitches a tent step by step, until the wind blows it away.

Below the dino valley lies the jungle (`js/city-jungle.js`). There is an old stepped temple with torches
and a golden idol: tap it and the adventurer, with his hat and whip, runs in, grabs the idol and runs out
with a stone ball rolling after him. He makes it over the rope bridge, and the ball splashes into the
stream. Also in the jungle: a giant snake hanging from a branch that hisses, a gorilla that drums on its
chest, a monkey swinging on a vine and throwing a banana, a black panther whose eyes glow in a dark bush
until it steps out, a toucan that flies a loop, a chameleon that changes colour and catches a fly, a giant
flower that stinks, a wobbly rope bridge, mist, drums now and then, and fireflies at night. The gorilla,
monkey, panther, snake, toucan, chameleon and adventurer are stickers in a new Jungle section.

Some stickers only come out when something else is tapped: the yeti (ice cave), the knight (castle), the
mummy (big pyramid), the elephant (a warehouse gate), the giant octopus (pirate ship) and the baby dinosaur
(nest). When the sticker book sends you looking for one of these, the warm/cold hints, the camera and the
golden ring point at the thing to tap, and after a few misses the voice says what to tap. Everything you
tap keeps working during a search. The yeti and the knight also come out by themselves now and then.

## Draw a road

✏️ Straße / Road / Camino is a prize game (`js/play.js`), unlocked the same way as the others. A finger paints a track. Letting go sends the vehicle he picked — the same pictures as 🚗 Vehicles — along that line, with its noise and a cheer at the end. The background follows the vehicle: a town for cars, countryside and rails for the train, sky for the plane and helicopter, water for the boat, and fields for the tractor. A very long scribble stops growing once the road is full, and the start of the line stays. Drawing the line is the fine-motor practice.

A small rocket still appears under the picture when a word is finished in Writing → Words. It is an optional extra cheer before the next word, not its own game.

## Sticker book

**Visitors (bonus page).** The town follows the calendar (`js/city-events.js`): snow in winter, leaves in autumn,
petals in spring. One or two special guests float around the town square and can be collected as bonus stickers
on a ✨ Visitors page, which does not count towards the 100: a different rare visitor every week (unicorn, dragon,
flamingo, kangaroo, peacock, sloth), the penguin in winter, the Easter bunny around Easter, the pumpkin ghost at
Halloween, and a cake on the child's birthday (⚙ → name → 🎂), when balloons and confetti fill the town and the
start screen plays a birthday tune. Missing hidden stickers (yeti, knight, …) say what to tap to make them appear.

📒 on the home screen (`js/stickers.js`): all town animals and characters (robber, guard, general,
soldier, pilot, Santa, witch, knight, astronaut, …) grouped by area (town, forest, farm,
mountains, dino valley, castle, beach and sea, North Pole, spooky corner, Wild West, space centre,
industrial area). Finding an animal reveals its picture in Town and in the book (tap: hear the name and sentence, or fly to it
in the town); missing ones are grey silhouettes that say which area to search and can fly there. New
stickers carry a "neu" badge until the book is opened; complete areas get a 🏆. When the last sticker is found, the book
celebrates and a few seconds later empties itself for the next round (gold stickers this time).
Parents can empty the book or the dinosaur museum in the parent section; it then starts again at round 1. The
number of resets is stored in the thousands of the round (`2003` = round 3 after 2 resets), so family sync,
which keeps the higher round, does not refill it.

## Unlock pattern and full download

`js/lock.js`. When the daily time is up, more time needs a pattern drawn across nine dots; without a pattern it
needs a multiplication. Once set, the pattern is also asked after holding the gear. Four wrong tries pause it for
30 seconds, and a forgotten pattern can be replaced after a longer sum. The pattern (`sl_lock`) stays on
the device: it is neither synced nor part of the backup.

By default every device stores all recordings of the chosen languages (about 90 MB per language) by itself, a few
seconds after start, and fetches new recordings after an update the same way (`offAuto` in `js/lock.js`), so nothing is
fetched while playing. In the parent section (Languages) a parent can switch a device to "only load while playing"
(`nx_stream`, per device), which deletes the stored big files; "Download everything" there still fetches at once. They come as about a hundred big files
(`tools/build-voice-bundles.py`, `voice-pack/all/`), and `sw.js` takes single clips out of them. In Chrome on Android the
download goes on with the app closed or the phone locked; on an iPhone the app has to stay open, and a stopped
download continues where it was. The big files are a snapshot: up to 500 newer lines per language stay single files.

A new version is fetched in the background. If it is ready while the start screen still shows, the app switches at
once; later on, the parent section offers a button for it. The recordings of the next question and of the answers are
loaded while the child is still looking (`warmVoice` and `aheadSet` in `js/audio.js`).

`js/preload.js` reads all pictures into memory from the start screen on, so sections open without a delay.

## Children

Several children can share one device (⚙ → 👧👦 Children, `js/profiles.js`). Each child has their own stickers,
points, levels, adventure, name, birthday and family code. The active child's data is in the normal `sl_` keys;
the others are parked in `nx_prof_<id>`. Switching reloads the app straight to the home screen. With two or more
children, the home screen shows a small picker. The unlock pattern and voice choices stay with the device.

## Sync devices

A family code is short, like `TIGER-K7P2` (a word and four characters; older long codes still work). The device that
made it shows the code and a QR code. On the other device a parent types the code (small letters and no dash are fine)
or scans the QR code with the camera: it opens the app with `#join=CODE`, which asks once and joins. On an iPhone with
the app on the home screen, type the code inside the app, because the camera opens Safari, which keeps separate data.
QR codes are made with `js/vendor/qrcode.js` (qrcode-generator, MIT).
"📷 Scan code" reads the QR code with the device's own camera (BarcodeDetector where available, otherwise
`js/vendor/jsqr.js`, jsQR, Apache 2.0, loaded only when scanning). This also works inside an iPhone home-screen app.
A family still on an old long code can press "✂️ Make a shorter code": everything is copied to the new code and
the old place keeps a forwarding note (`nx_moved`), so the other devices switch over by themselves on their next sync.

Behind the parent gear (hold 4 seconds). One device creates a family code such as `TIGER-4821-K7QM9P2X`. The other types that code once. Stars, points, stickers, weak words and settings then merge, and progress does not go backwards. Points are kept as earned and spent per device (`sl_points`), so spent points stay spent. A new round of the sticker book or dinosaur museum starts empty on every device. The child's name is not sent. `js/sync-config.js` points at the Supabase project. The SQL is in `supabase/migrations/`.

## Automatic difficulty

Words, Listen and Dino Show share one engine: a weighted up-down staircase. A round solved on the first
try adds ⅓ of a level; any miss drops a full level. This settles where he gets about **3 in 4 right**.
The first 6 rounds of each mode move a whole level per answer, so it finds his level quickly. Levels
are saved per mode and per language. The parent panel shows each level and his first-try accuracy over
the last 20 rounds, and has a ↺ reset button.

| Level | Words (max 8) | Listen (max 6) | Dino Show (max 6) |
| --- | --- | --- | --- |
| 1 | 4 pictures, mixed categories | 3, mixed | verbs, 2 choices |
| 2–4 | 4–6 pictures, more from the same category | 4–6, same category | 3–4 verbs; adjectives; object pairs |
| 5–6 | 9 pictures, all one category | sound-alike words | verb + adjective ("the small dino that is jumping") |
| 7 | sound-alike words | | verb + 2 adjectives |
| 8 | find TWO things at once | | |

## Weather in the town

Now and then the town gets a shower (snow in winter), a summer thunderstorm with soft thunder or, rarely, a friendly
tornado that can be tapped away; a rainbow follows rain. The 🌦️ button next to 🌙 picks the weather by hand:
sun → rain → snow → storm → tornado (`js/city-events.js`). Nothing in town is harmed.

## Emergencies and the dino park

The 🚨 button in the town (and now and then the town by itself) starts an emergency, going round nine in turn:
fire, police, ship in distress, avalanche, volcano, army air show, rocket launch, escaped T. rex, runaway train
(`js/city-events.js`; the last seven live in `js/city-act-*.js` and register in `K.ACTIONS`, see the comment there). Fire: the bakery's roof catches fire and it spreads, the baker and two children run out
calling for help, the fire engine races out of the station (tapping the station sends it at once), raises its
ladder, and two firefighters spray thick jets of water; every tap on a flame helps, and once it flares up again.
Police: a robber runs out of the bank in the Wild West town with a bag of gold coins; the police car chases him
round the block, a tap catches him, and the police drive him to the jail next door. His big sack has a $ on it
and gold coins peeking out; coins fall out as he runs and leave a trail on the street. Whenever an emergency
starts, the camera flies there and follows the action (robber and car, then the car to the jail; `FOLLOW` in
`js/city.js`); dragging or pinching the map takes the camera back. Nobody is hurt.
The dino valley is a park (`js/city-valley.js`): an electric fence all round, a grand gate with torches in the
middle of the south side that opens with a welcome, the jeep trail winding through the valley, and warning lamps
and a siren on the gate when the T. rex chases the jeep.

## Updates and the loading screen

Opening the app shows a loading screen with a progress ring (index.html). Once the page is in, the app asks for a
new version: if there is one, the ring shows its download and the app switches to it before the child starts.
Offline, or if the download takes more than 30 seconds, the app opens as it is and switches at the next safe
moment: the start screen or the home screen, never in the middle of a game (it comes back to the home screen).
Coming back to an app left open in the background for over a minute asks again. ⚙ still offers "Use it now".
`BOOT_SCRIPTS` in index.html must equal the number of script files on the page (tests/update.js checks it).

## Install on a phone

The repo contains a web-app manifest and a service worker. Once the game is served over https (see
the hosting note in the session), open the URL in Chrome (Android) or Safari (iPhone) and choose
**Add to Home Screen**. It then opens full-screen from its own 🦖 icon, works offline, and updates
itself whenever you push to `main`. Opening `index.html` directly as a file still works, but without
offline caching.

## Points and prizes

Every correct answer earns **1 ⚡**: a `+1⚡` flies from his finger to the counter. Each time the counter
crosses a multiple of 40, a full-screen **"You won a prize!"** pop-up appears. The ⚡ counter and the
🎁 tab glow while a prize is available. Points are saved in the browser, so a reload loses nothing.

Prize games (40 ⚡ each, no way to fail):

- **🦖 Dig.** 11 different skeletons: T-Rex, Velociraptor, Triceratops, Stegosaurus, Brachiosaurus,
  Diplodocus, Ankylosaurus, Parasaurolophus, Spinosaurus, Pachycephalosaurus and Pteranodon. Each dig
  lays the bones out differently: whole at a random angle, partly washed apart, or scattered. Each bone
  found is named aloud (head, ribs, tail…). There are also hidden treasures to find (ammonite, amber,
  crystal, shark tooth, trilobite, gold). Once everything is found, the bones fly together, the
  skeleton comes alive and roars, and it goes into the museum. Undiscovered dinosaurs appear as
  silhouettes.
- **🃏 Pairs.** Memory game with 6 pairs; every flip says the word.
- **🎈 Balloons.** Pop 20 balloons; each one says the picture painted on it. Gold balloons count ×3.
- **🎆 Fireworks.** Tap the night sky 20 times, then watch the finale.
- **🦸 Superman Launch.** Pull him back in a sling and let go. A dotted arc shows where he will fly. A full pull reaches every picture, including the highest ones, on a phone or an iPad. Two rounds of six pictures (twelve hits) from the writing words sit on blocks and clouds. Each hit says its word, with der/die/das for the German nouns. A small cheer starts the second round, and the big celebration waits until all twelve are hit. Pictures are not repeated in the same game. When he has been practising words, up to four of the twelve are ones he still misses, retries or skips in a learning language that is switched on (German and English count together; Spanish, often switched off because he already speaks it, does not choose pictures until it is on again). The rest stay random. A brand-new game, with no practice yet, is all random. The counts stay on the device.

Leaving an unfinished prize game takes two taps on 🏠, so a stray tap cannot waste 40 ⚡.

## Saved data (localStorage)

`sl_power` (⚡ points), `sl_skill` (difficulty levels), `sl_srs` (spaced repetition), `sl_adv`/`sl_advsize` (adventure), `sl_log` (daily minutes and accuracy), `sl_limit` (time limit), `sl_voice_*`, `sl_dinos` (museum), `sl_treasure` (treasure counts), `sl_name`, `sl_stats`, `sl_write` (writing-words misses, retries and successes, per language)
(missed words). `sl_visitors` (bonus visitors, merged by union), `sl_bday` (birthday, MM-DD). `nx_profiles` / `nx_prof_<id>` hold the children on this device. `nx_tour_seen` remembers the quick guide on this device; it has no `sl_` prefix, so it is not synced.
