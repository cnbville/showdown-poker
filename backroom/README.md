# The back room

One 3D room, one lamp, one other person: a try at how the school could look as a game. You sit across from Vera and play Texas hold'em until one of you has all the chips. It is a page of its own. Nothing in `site/` knows about it, and the Mac app does not have it.

The rules, the players, the coach and the style sheet come from the school. `build.py` copies them, so the room always plays with the newest ones.

```
python3 backroom/build.py                      puts the page together in out/backroom/
python3 -m http.server -d out/backroom 8080    then open http://localhost:8080
```

## In `page/`

| File | What it does |
| --- | --- |
| `index.html`, `look.css` | The words and buttons over the picture |
| `main.js` | Loads everything, the settings, the loop that draws one picture after the other |
| `stage.js` | Light, glow, film colors, and how many dots the picture has: it starts with what this computer can draw in time |
| `room.js`, `air.js`, `skins.js` | Walls, table, lamp, light in the air; what cloth, skin, leather and metal look like |
| `vera.js`, `act.js`, `pack.js` | Vera: her body and face, her moods, looks and hands |
| `cards.js`, `chips.js`, `play.js` | Cards and chips, and everything that happens with them on the table |
| `game.js` | One evening: turns what the rules say into things that happen in the room |
| `hud.js`, `cam.js`, `move.js` | Numbers, buttons and keys; the camera; time and movement |
| `sound.js`, `voice.js`, `lines.js` | Sounds and music; Vera's voice and mouth; what she says |
| `brain.js`, `rules/brain.js`, `rules/answers.js` | The thinking happens in a worker, so that the picture never waits for it |
| `rules/duel.js` | Vera's habits before the flop with two at the table |

## Two at the table

The players of the school are made for up to six. With two at the table they throw away every second hand. Measured over 3,500 hands against somebody who follows the coach, 50 big blinds each: a player who thinks (`mind.js`) folds 37 of 100 hands on the button and 49 of 100 to a raise, and only 20 of 100 hands reach the flop. With the habits in `duel.js` before the flop and the thinking after it, it is 12, 32 and 39. An evening then takes about 35 hands, and somebody who follows the coach wins about 60 to 70 of 100. `node backroom/make/duel.js` measures it again.

What Vera says and how long she thinks never depends on cards that are still closed.

## Where things come from

- Vera's body and face start from the MakeHuman base mesh and its face shapes (CC0, through the package `anny`). Shape, hair, clothes, skin and movements are made for this room.
- Sounds of cards and chips: Kenney, Casino Audio (CC0). The others are made by code.
- The music is written for this room and played with the instruments of FluidR3 GM (MIT).
- The room, the table, the lamp, the light and all patterns are made for this room in Blender and by code.
- three.js (MIT, `page/lib/`), the typeface Archivo (SIL Open Font License, see `mac/fonts/OFL.txt`).
