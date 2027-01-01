# The cards

The school plays with the Mercury deck: black stock with a silver rim, silver spades and clubs, hearts and diamonds like rubies, and one back.

`Mercury.js` is the deck as it came, and it stays unchanged. It draws every card as SVG, `MercuryDeck.svg("As")`, 1000 x 1400. A page of the school can show 60 cards, from 20 to 300 points wide, and some of them fly. So the school does not draw these SVGs. It takes the deck apart once, and `site/cards.css` puts it together again at every size:

| Part | Where it is | Made by |
| --- | --- | --- |
| Numbers and small suits | `site/cards/mercury.woff2`, a font of 2 KB with 18 signs, cut from the outlines in the deck | `cards/font.py` |
| The emblems in the middle | `site/cards/emblems-s.webp`, `-m`, `-l`: 8 in a row, in 3 sizes | `cards/make.js` |
| The back | `site/cards/back-s.webp`, `-m` | `cards/make.js` |
| Stock and rim | gradients in `site/cards.css`, with the colors of the deck | by hand |
| All cards on one sheet, for the room in 3D | `backroom/page/data/cards.webp` | `cards/make.js` |
| The icon of the app | `mac/icon.html` | `mac/icon.js` |

`tools/t/cards.js` draws every card in both ways and compares them.

## On a page

`UI.card("As")` in `site/js/ui.js` gives the card: `<span class="pc">` with the number and the suit at the head (`.pc-i`) and the same at the foot, turned around (`.pc-c`). They stay text, so they can be read aloud, tested and found. The suit comes from the classes `red`, `dia` and `clu`.

- **The width is `--w` on the card.** Everything inside counts in `cqw`, hundredths of the width of this card. Nothing inside may use `--w`: where a card fills its place, `--w` is `100%`, and in there that would be something else. `::before` and `::after` count in percent, because the Safari of macOS 13 takes the width of the window for `cqw` there.
- **3 cuts.** From 46 points on a card looks like the deck. Below that the number is twice as large, the emblem moves down and the foot stays empty. Below 28 points there is only the number and the suit below it. From 110 points on the metal shines in the numbers, too.
- **A faded card stays black.** Its metal goes dark instead (`.dim`). A black card that one can look through is gray, and red on gray cannot be read.
- **4 colors.** With `data-deck="4"` diamonds are blue and clubs are green. The deck does not have these, so `make.js` gives the same emblems another metal.
- **Without red.** On a few evenings all suits are silver (`.jo-black`), and so is a card that has not been won yet.
- **Red on something light** is `--red`, and not the bright red of the cards, `--pip`.

A card button without the emblem, such as the 52 small ones in the calculators, is `.dk`. A pair in a line is `.combo`. Both take the colors and the font from here.

## When the deck changes

```
python3 cards/font.py      needs fonttools and brotli
node cards/make.js         needs Playwright
node mac/icon.js
node tools/t/cards.js site
```

Then look at `site/cards.css`: the gradients at the top and the places of the parts are written there as numbers.
