# The Mac app, and how it updates itself

The app is a window with the Mac's own web engine around the site, and an updater. It works without internet. The only thing it ever asks for on the network is whether there is a newer release here on GitHub; it sends nothing about the person who uses it.

| File | What it is |
| --- | --- |
| `school.json` | Everything that belongs to this school: name, id, address, repository, the menu "Go", the rooms. And the level of the app, see below |
| `main.m` | The app. The same for every school |
| `build.py` | Builds the app, the .dmg, the .zip, `school.pack` and `update.json` |
| `test.py` | Tries the finished app on a real Mac, with a small server in the place of GitHub |
| `arrive.py` | After every release (`.github/workflows/arrives.yml`): the release before it, installed on one of GitHub's Macs, has to bring itself up to date. So do the first app of all and the last one with an older `main.m` |
| `ahead.py` | The same before a release (`.github/workflows/ahead.yml`): the newest release, installed on one of GitHub's Macs, is offered what was just built, from a small server that is laid out like GitHub. Then the network goes away, and the school and its rooms have to work all the same |
| `icon.html`, `icon.js`, `icon.png` | The icon, with two cards of the deck in `cards/`. `node mac/icon.js` draws the page as the picture, and a small one for the school, `site/icon.png` |
| `DS_Store`, `dsstore.py` | How the window of the disk image looks |
| `fonts/` | Archivo, so that the school looks right without internet. SIL Open Font License, see `fonts/OFL.txt` |

## How an update travels

1. A push to `main` starts `.github/workflows/release.yml`. It tests the site, builds the app on a Mac, tries it there (`test.py`) and makes a release with four files whose names never change: `Showdown-School.dmg`, `Showdown-School.zip`, `school.pack` and `update.json`. The big files of the rooms go into a release of their own, see below.
2. The app reads `https://github.com/<repository>/releases/latest/download/update.json`. It holds the number of the newest version, and the size and SHA-256 of the files.
3. When that version is newer, the app fetches `school.pack`: the whole site in one compressed file of about a megabyte. It checks size and SHA-256, keeps it in `~/Library/Application Support/<id>/` and shows it, at once when nobody has touched the page, otherwise with the next page (`site/js/update.js`).
4. A version has 20 seconds to show its first page once it is in the window. If it does not, the app goes back to the last good one and leaves the bad one alone. When a page changes its address in the very moment of the switch, the web engine can forget the new version without a word. So the page waits until its address has been still for a moment, and the app asks again until the new version is there.
5. Changes to the app itself are rare. Whoever downloads the .dmg from then on has them. For the apps that are already installed, raise "level" in `school.json` by one, but only when they need the change: then the app fetches the .zip as well, checks its signature and puts it in its own place. The new app runs from the next start on. Where that is not possible, for example when it was started from the disk image, the You page offers the download. An app that could not be put in its place is not tried again. All this was only tried on GitHub's Macs, where System Integrity Protection is off. With it on, macOS may refuse to change an app that has no developer account behind it, and may show a notice about it.

## Rooms: pictures, sounds and 3D

A room is a page of its own with big files, such as the back room (`backroom/`). `"rooms"` in `school.json` names it and the script that puts it together. In the app it lies at `backroom/index.html`, in a browser it is not there. A room can also be nothing but files: `voices/` holds what Sol and the people at the tables say aloud, `air/` what can be heard at every place, and the tables play both.

- `build.py` puts the small files of a room into `school.pack` like every other page. A big one (over 64 KB, or over 256 KB when it is text) stays outside. The pack only has its path, its size and its SHA-256, under `big`.
- The file itself lies in `out/files/`, named by its SHA-256, and at GitHub in the release `files`. That one is marked as a prerelease, so it is never the newest one. A push adds what is not there yet and nothing else. `update.json` says where it is (`"files"`).
- The app fetches what it does not have, one file after the other, checks each one and keeps it in `~/Library/Application Support/<id>/files/`. What has come stays, so a break costs nothing. The .dmg has all of them inside: whoever installs the school from it can go on a flight right away.
- An app that has everything keeps everything. It takes a new version only together with the big files that are new in it. An app that is still missing some takes a new version at once, and the files follow.
- More than 5 MB are not fetched over a phone or where the Mac has to save data, unless somebody presses the button for it.
- A big file that no version on this Mac needs is deleted after two weeks.
- A page of the school has to run in an app that knows nothing of all this (level 1 and 2). So big files are only for rooms, and `site/js/backroom.js` asks how far the files are before it opens the door. `site/js/speak.js` and `site/js/air.js` do the same before anything of theirs is heard.

## What must never change

Progress belongs to the `id` and the `address` in `school.json`, so those two must never change. The web engine saves it, and the app keeps a second copy (`progress.json` in the folder above), because on macOS 15 the web engine can lose the last session when the app is quit and opened again right away.

The site must keep working in an older app: a school gets new pages within minutes, and the app around them perhaps only at the next start. So a page has to ask whether something in the app is there before it uses it.

There is no signing key. The apps trust what GitHub serves for this repository over https. A key would have to be kept in the same GitHub account, so it would add nothing. The app is signed "ad hoc", without an account at Apple, so the first start needs "Open Anyway".

## What the page and the app say to each other

| From the page | Meaning |
| --- | --- |
| `webkit.messageHandlers.update.postMessage("started")` | The first page is up, so this version works |
| `"look"`, `"use"`, `"download"` | Look for a new version, switch to the one that is ready, open the download in the browser |
| `"files"`, `"full"`, `"tap"` | Fetch the big files now, over any network; fill the screen or leave it again; a small tap in the trackpad while a finger lies on it (from level 3 on) |
| `"note …"` | A line for the log |
| `webkit.messageHandlers.keep.postMessage({ name, data })` | Save a file, with the data in base64. The app asks where, and answers `Paper.kept("kept")`, `"declined"` or `"no"` |

The app calls `Update.show({ version, date, ready, busy, looked, failed, skipped, app, updated, big })` whenever something changes. `big` is there from level 3 on: `need` and `have` in bytes, `busy`, `waits` (for another network), `failed`, and `coming` and `left` while a new version waits for its own big files. A page that needs any of this asks `Update.now`, or hears it with `Update.watch`.

The page may load its own files and nothing else: the app sends that rule with every file (`Content-Security-Policy` in `main.m`). From level 3 on it may also `fetch` them, play sounds, start workers and show its own pages in a frame.

## Look into a problem

`open -n --stderr /tmp/school.txt "/Applications/Showdown School.app"` writes down what the app does: which version it shows, what it finds on GitHub, and errors on the page.

`python3 mac/build.py && python3 mac/test.py` builds and tries everything on your own Mac (it needs Apple's command line tools). The test uses a copy with an id of its own and leaves your progress alone.

## The same for another school

1. Copy `mac/main.m`, `mac/build.py`, `mac/test.py`, `mac/arrive.py`, `mac/ahead.py`, `.github/workflows/`, `site/js/update.js` and `tools/t/update.js` as they are.
2. Write your own `mac/school.json`, `VERSION`, `mac/icon.png` (1024 x 1024), `mac/DS_Store` and `mac/fonts/`. An app that is already out there keeps its `id` and `address`.
3. `package.json` needs two scripts: `build` writes the lessons into `site/` without any packages, and `test` runs the quick tests.
4. In `site/index.html`, `js/update.js` is the first script. The You page calls `(window.Update || window.Desk).card($("#app-card"))`.
5. Push to `main`. The first release is `<VERSION>.0`.
