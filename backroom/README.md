# The back room

One 3D room, one lamp, one other person: a try at how the school could look as a game. You sit across from Vera and play Texas hold'em until one of you has all the chips.

It is a page of its own with its own chips. In the Mac app it is one more table on the Play page, next to all the others: `site/js/backroom.js` has the card and the window it opens in, `mac/README.md` tells how its big files reach a Mac. There it works without internet. The school in a browser does not have it. The address `index.html?school` says that the room is inside the school: then the button for the whole screen asks the app, and there is a way back.

The rules, the players, the coach and the style sheet come from the school. `build.py` copies them, so the room always plays with the newest ones.

```
python3 backroom/build.py                      puts the page together in out/backroom/
python3 -m http.server -d out/backroom 8080    then open http://localhost:8080
```

The files `page/data/*.bin` hold plain numbers: points, light, colors. The finished page has them as text (`*.bin.json`), because claude.ai does not pass on a `.bin` to everybody.

## In `page/`

| File | What it does |
| --- | --- |
| `index.html`, `look.css` | The words and buttons over the picture |
| `main.js` | Loads everything, the settings, the loop that draws one picture after the other |
| `stage.js` | Light, glow, film colors, and how many dots the picture has: it starts with what this computer can draw in time |
| `room.js`, `air.js`, `skins.js` | Walls, table, lamp, light in the air; what cloth, skin, leather and metal look like |
| `vera.js`, `act.js`, `pack.js` | Vera: her body and face, her moods and looks, how she sits and moves, and what she does while you think: she looks around, leans back, plays with her chips, nods to the beat |
| `hand.js` | Her hands: how fingers find a card, a tower of chips or the felt, and where wrist and elbow go then |
| `cards.js`, `chips.js`, `play.js` | Cards and chips, and everything that happens with them on the table |
| `game.js` | One evening: turns what the rules say into things that happen in the room |
| `hud.js`, `cam.js`, `move.js` | Numbers, buttons and keys; the camera; time and movement |
| `sound.js`, `voice.js` | Sounds; Vera's voice and mouth |
| `talk.js`, `lines.js` | When Vera says what, and all her lines. She knows this evening and remembers the ones before (`backroom-vera` in the storage): how the last game ended, what you have answered, which stories you have heard |
| `radio.js` | The music: trap soul beats of about two minutes, one after the other, listed in `data/songs.json`. All of them play once, in a new order each time, before the first one comes back |
| `brain.js`, `rules/brain.js`, `rules/answers.js` | The thinking happens in a worker, so that the picture never waits for it |
| `rules/duel.js` | Vera's habits before the flop with two at the table |

## What makes it quick

- `Stage.prepare` builds all programs for the graphics chip side by side before the first picture, while a bar moves. Built one after the other, each when it is first needed, they took Safari on a real Mac 16 seconds.
- `Stage.measure` draws a few pictures before the first one is shown and starts with as many dots as this computer can draw in time. `Stage.pace` keeps an eye on it later.
- The shadows are drawn from a quarter of the triangles (`fewer` in `pack.js`), and the shadow of the second lamp only every other time or when Vera moves her head. One picture has about 300,000 triangles instead of 1,500,000.
- The setting "Save the battery" shows half the pictures with fewer dots.

## Two at the table

The players of the school are made for up to six. With two at the table they throw away every second hand. Measured over 3,500 hands against somebody who follows the coach, 50 big blinds each: a player who thinks (`mind.js`) folds 37 of 100 hands on the button and 49 of 100 to a raise, and only 20 of 100 hands reach the flop. With the habits in `duel.js` before the flop and the thinking after it, it is 12, 32 and 39. An evening then takes about 35 hands, and somebody who follows the coach wins about 60 to 70 of 100. `node backroom/make/duel.js` measures it again.

What Vera says and how long she thinks never depends on cards that are still closed.

## What Vera says

470 lines, among them 18 small stories in 3 or 4 pieces and 14 questions with 2 answers.

- Nothing comes twice in one evening, and the last 240 lines wait until the others have had their turn. Where all lines of a kind are used up she says nothing, except at moments when silence would be strange.
- She greets you by how the last game ended, how long it is ago, and the hour. A few days of the year and your 3rd, 10th, 25th and 50th evening have a line of their own.
- A story comes while she shuffles, one piece every 2 or 3 hands, at most 2 stories in a game. A question comes once or twice in a game. Nobody has to answer: with your next move the buttons are gone. What you have answered she comes back to on another evening.
- What she says about how you play is counted over the last 6 hands, from what both of you have seen.

After a change to `lines.js` her voice has to read it again, otherwise the line has no sound and `tools/test-vera.js` fails:

```
python3 -I backroom/make/art/voice.py model.onnx af_bella.bin:.6,af_sarah.bin:.4 .9
```

## In `make/`

| File | What it does |
| --- | --- |
| `evening.cjs` | Plays whole evenings without a picture and looks for errors and for chips that do not add up: `node backroom/make/evening.cjs 200 7` |
| `keys.cjs` | The keys, the settings, going on where you stopped |
| `scene.cjs` | A picture of any moment of an evening. `page/card.webp`, the picture on the card in the school, was made with it |
| `mac.cjs` | The page on a real Mac: pictures, speed, how long it takes to load, and what each part of a picture costs. The workflow Back room runs it, and starts by hand: GitHub has few Macs |
| `screen.py` | The page in the Safari of the Mac it runs on, for engines that are newer than Playwright's: how bright is the picture that the page has drawn, and does it reach the screen? GitHub's Macs with macOS 26 show no drawing at all on their screen, not even a red square, so there only the page itself can tell |
| `duel.js` | How Vera plays when only two sit at the table, in numbers |
| `art/` | How the room, Vera, the music and the sounds were made. The scripts belong to a workshop in `/tmp/s2`, with Blender as a Python package (`bpy`) and the packages `anny`, `scipy` and `soundfile`; `all_vera.sh` has the order for Vera |

The tests need Playwright with Chromium, and `python3 backroom/build.py` first. The door in the school has a test of its own, `tools/t/backroom.js`. What Vera says is tested by `tools/test-vera.js`, and on the page by `tools/t/vera.js`.

## Where things come from

- Vera's body and face start from the MakeHuman base mesh and its face shapes (CC0, through the package `anny`). Shape, hair, clothes, skin and movements are made for this room.
- The cards are the deck of the school, Mercury. `node cards/make.js` draws the sheet with all of them, `page/data/cards.webp`. Run it again when the deck changes (`../cards/README.md`).
- Sounds of cards and chips: Kenney, Casino Audio (CC0). The others are made by code.
- The beats come from an open music model, ACE-Step 1.5 XL turbo (MIT), which its makers trained on licensed, free and synthetic music. `make/art/songs.py` has the description of every beat, `songs_wav.py` turns the model's numbers into sound, `see_song.py` draws a take as a picture, `listen.py` compares the takes with what the music should sound like (CLAP 2 by LAION with two small heads, for style and for quality, CC BY 4.0) `steady.py` takes out a stumble when the model played half a beat too much, `finish.py` makes them equally loud, and `pulse.py` finds the beat that Vera nods to. The models themselves are not in this repository.
- Vera's voice is made with Kokoro-82M (Apache License 2.0), mixed from af_bella (.6) and af_sarah (.4), at .9 of its speed, by `make/art/voice.py`, with the pronunciation rules of `../voices/make.py`. The model itself is not in this repository.
- The room, the table, the lamp, the light and all patterns are made for this room in Blender and by code.
- three.js (MIT, `page/lib/`), the typeface Archivo (SIL Open Font License, see `mac/fonts/OFL.txt`).
