# The sounds of the places

In the Mac app every place can be heard: the wind around the hut, the wood fire at the inn, the sea under the pier, a full pub. It is quiet enough to forget about it, steps back when somebody speaks, and holds its breath when everybody is all in. In a browser there is nothing of it, because the files only come with the app.

- What belongs to a place stands in `site/js/air.js`, one line for each: `"fire .8"` goes on all the time, `"owl 40-120 .5"` happens every 40 to 120 seconds, `~` comes through a wall or from far away, `?` is only there on some evenings. The numbers say how loud. The second visit to a place sounds like the first one, so only a new place needs a new line. `tools/t/air.js` says which one is missing.
- `data/` holds the sounds and `air.json`, the list of what lies where in them. All of them are equally loud.
- `build.py` puts them into the app, like the voices (`"rooms"` in `mac/school.json`). The app keeps them on this Mac, so they work without internet.

## Where they come from

All of them are real recordings in the public domain (Creative Commons Zero), from Freesound by way of the research collection FSD50K. `picks.py` names the recordings by their number on freesound.org and says which part of them is used. Take only recordings with that licence.

```
python3 -I air/make.py FOLDER [only=owl]     makes them. FOLDER holds the recordings as NUMBER.wav
node tools/t/air.js site                     has every place its sounds, and does everything go round without a seam?
```

- What goes on all the time is made to go round: its end flows into its beginning. A rhythm, such as a clock or a train, is cut where it comes back to itself.
- Left and right get different parts of the same recording, so it is around you and not in front of you.
- What happens now and then has a few different versions, and the same one never comes twice in a row.
- Nobody listened to 1,500 recordings: a program that knows what things sound like (CLAP) said which ones fit best, and the numbers of each recording said which ones are clean.
