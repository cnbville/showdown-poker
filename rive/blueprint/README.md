# Blueprint of the poker table

The first prompt says what to build. This folder decides where everything sits, how big it is and from which angle you see it. The layout is finished. Do not plan it again, build it.

| File | What it is |
|---|---|
| `guide.png` | The finished layout, 2000 × 1100. One pixel is one unit. |
| `1-table.png`, `2-opponent.png`, `3-moves.png` | The same with measures. |
| `blueprint.svg` | Every part of the resting picture as a named path, from the back to the front. |
| `poses.svg` | The opponent in 14 poses. Every pose is a group, every part of the body a named path. |
| `lines.svg` | Only the outlines, to lay over your screen. |
| `layout.json` | All numbers. |
| `felt.html` | A small working page: HTML cards that lie on the felt at the right angle. Press G for the outlines. |

The outlines of the body use only M, L, C and Z with absolute coordinates, so a small script can turn them into Rive shapes. Left and right are always as seen on the screen.

**The guide gives size, place and angle, nothing else.** Its flat colours and thin outlines are not the look. The look is the dark back room of the first prompt: drawn people, light from one lamp, most of the picture in shadow.

## 1. The stage

- The stage is 2000 × 1100 units. Scale it with `k = Math.min(innerWidth / 2000, innerHeight / 1100)` and centre it. Never stretch it.
- Paint the room and the table further than the stage: from x -300 to 2300 and from y -100 to 1200. Then no edge shows in any window.
- In Rive: one artboard of 2600 × 1300 with one group at 300, 100. Inside this group all numbers of this folder count.
- Size the canvas in real pixels (`devicePixelRatio`). Do not enlarge it with CSS.

## 2. One camera for everything

The eye is 60 cm above the felt and 150 cm away from the middle of the table. It looks straight ahead, so everything upright stays upright. Every edge that runs away from you points at 1000, 180. This is also the height of the horizon.

With x = cm right of the middle, z = cm away from you behind the middle, h = cm above the felt:

```
X = 1000 + 1500 * x / (150 + z)
Y = 180 + 1500 * (60 - h) / (150 + z)
1 cm = 1500 / (150 + z) units        (10 in the middle of the table, 7 at the opponent's face)
```

HTML cards lie on the felt with this CSS. It was tested in Chromium in both windows and lands within one unit:

```css
.stage { width: 2000px; height: 1100px; perspective: 1500px; perspective-origin: 1000px 180px; }
.felt  { position: absolute; left: 1000px; top: 780px; width: 0; height: 0; transform-style: preserve-3d; transform: rotateX(90deg); }
.felt > * { position: absolute; }    /* left = 10 * x, top = -10 * z, 10 px are 1 cm */
```

Put no `overflow`, `opacity` or `filter` on `.stage` or `.felt`. They flatten the plane.

## 3. Layers, from the back to the front

1. Room: brick wall, neon sign, bottles, two empty chairs. Nearly black below y 560.
2. The opponent's chair, then the body: neck, torso, collar, head, face, hair.
3. The table: leather rail, wood, felt, gold line. It covers the body below y 594.
4. Everything the hands touch: the opponent's two face-down cards, all chips, the deck.
5. The opponent's arms: upper arm, hand, fingers, forearm with the cuff. They lie over the rail and over the cards.
6. The light of the lamp, then the lamp.
7. HTML above the canvas: everything with a number or a letter.

So the opponent is in two pieces with the table between them. That is what makes the arms lie on the table. Nothing the opponent does reaches below y 750, because the shared cards are HTML and lie above the canvas.

## 4. The table

- Two straight sides of 84 cm and two half circles. Radius: felt 47 cm, wood 50, top of the rail 54, outside 58, gold line 28. The rail is 3.5 cm high.
- On the screen: the rail begins at y 594, the felt at 637, the middle is at 780, the felt ends at 1054.
- The felt goes from x 19 to 1981. The rail is cut off by the left and right edge of the screen.
- The lamp: rim at 1000, 78, half width 272, half height 20. The shade goes out of the picture at the top.

## 5. The opponent

One head is 178 units, from the chin to the top of the skull. The whole figure is 3 heads wide and 3 heads high: x 730 to 1270, y 155 to 697.

- Shoulder to shoulder 1½ heads. Upper arm 1 head. Forearm ¾ head. Elbow to elbow 2.8 heads.
- Joints at rest: neck 1000, 318. Shoulders 869, 388 and 1131, 388. Elbows 754, 523 and 1246, 523. Wrists 844, 624 and 1156, 624.
- The face, from the top of the skull (0) to the chin (1): hairline 0.15, brows 0.34, eyes 0.45, end of the nose 0.67, mouth 0.78. With ears it is 0.7 heads wide. One eye is 0.15 wide, from pupil to pupil it is 0.27.
- A hand is about as long as the face from the chin to the hairline. Do not make hands small.
- Other people: change shoulders and arms by -8 % (slim) to +12 % (broad). The head stays the same size, give or take 4 %. The wrists stay where they are, so every move fits everybody.

## 6. The moves

The outlines of every pose are in `poses.svg`, the joints in `layout.json` under `opponent.poses`.

| Action | Poses, one after the other | Seconds |
|---|---|---|
| rest | `rest` | breathing: shoulders 3 units up and down in 4 s |
| look at cards | `look`, the thumbs lift the edge of the cards nearest to the opponent, `rest` | 0.30 + 0.15, 0.30 back |
| check | `check`, down, `check`, down | 0.12 + 0.08 + 0.10 + 0.08 |
| call | `call_take`, `call_set` | 0.25 + 0.30 |
| raise | `raise_take`, `raise_push` | 0.30 + 0.45 |
| fold | `fold_take`, `fold_push`, the cards slide on to `opponent_cards.folded` and fade | 0.20 + 0.30 |
| show | `show`, the cards turn on their edge and become HTML there | 0.20 + 0.30 |
| win | `win_reach`, `win_pull` | 0.35 + 0.45 |
| lose | `lose` | 0.50 |
| thinking (mood) | `think` | 0.40 |

- The upper arm keeps its length, so one bone is enough. The forearm does not: when it comes towards you it gets as short as 22 units. Draw forearm and hand as one piece per pose and change the piece while the arm moves fastest.
- The eyes go first, 0.10 s before the hands. The head follows, then the shoulders, then the hand.
- Start fast, slow down at the end. A new move starts from wherever the hands are.

## 7. HTML on top

| What | x | y | w | h |
|---|---|---|---|---|
| Your 2 cards, upright, turned by -4° and 4° | centres 932 and 1068 | centre 976 | 150 | 210 |
| 5 shared cards on the felt, 12 × 16.8 cm, one every 13.1 cm, z = -2 | 654 to 1346 | 755 to 824 | | |
| The opponent's cards when they are shown | centres 953 and 1047 | centre 616 | 86 | 120 |
| Your hand in words | centre 1000 | baseline 854 | | |
| Fold | 1290 | 986 | 190 | 72 |
| Call | 1496 | 986 | 200 | 72 |
| Raise | 1712 | 986 | 240 | 72 |
| Size of the raise | 1496 | 930 | 456 | 36 |
| Place and blinds | 48 | 984 | 360 | 76 |
| Your chips, as a number | 456 | 966 | 168 | 40 |
| Pot, as a number | 496 | 700 | 144 | 42 |
| The opponent's bet, as a number | 1212 | 698 | 84 | 38 |
| Name and chips of the opponent | 1124 | 262 | 256 | 76 |
| What the opponent says, its tip at 920, 298 | 556 | 196 | 312 | 108 |
| Menu | 1712 | 36 | 240 | 48 |

## 8. Light

- One lamp from above. Forehead, nose, cheekbones and shoulders are lit. Eye sockets, below the nose, below the lip and the neck are dark. About half of the face lies in shadow.
- The brightest things are the inside of the lamp, the cards and the backs of the hands. The felt is bright in the middle and nearly black at the edges.
- The neon sign gives hair, cheek and shoulder a thin red edge on the left, 4 to 6 units wide. The bottles give a weak amber edge on the right.
- The person is brighter than the wall behind. No bright shapes behind the head.

## 9. Check before you show it

1. Take a screenshot of your page at 2000 × 1100 and lay `lines.svg` over it.
2. The outlines of the table, the cards, the chips and the buttons match within 6 units, the opponent within 12.
3. Do the same for all 14 poses with `poses.svg`.
4. Then look at 1440 × 789 and 2048 × 1128. Nothing may be cut off or lie on something else.
5. Show the pictures with and without the lines.
