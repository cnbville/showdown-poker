# The voices

In the Mac app you can hear Sol, the coach, and the people at the tables. What they always say in the same words has been read aloud once and lies here. A text with a name or a number in it is only written, because nobody can read it before it is known. In a browser there are no voices.

- **Sol** has a voice of their own and reads nearly everything in `site/tales/sol.js`.
- **The people at the tables** share 14 voices. Each voice has read every remark that can be made at a table (`site/js/talk.js`, `site/js/schemes.js`). Somebody with a name keeps one voice for good, a little higher or lower than recorded, so 2 people with the same voice still sound different. With it they have also read their own sentences: what they say when you come in, before a match and after it, and what they say at the table in words of their own (`site/js/words.js`). Who has which voice stands in `people.js`.

## What lies here

- `data/` holds the tapes, and 2 lists of what lies where: `sol.json` and `people.json`. A sentence is found by a fingerprint of its words (`mark` in `site/js/speak.js`). So a sentence that was changed is silent until it has been read again, and nobody ever says anything else than what is written.
- The tapes are `.mp3` files in which every piece has the same length. The page cuts a sentence out of the file without reading the rest of it.
- `build.py` puts all of it into the app, like the back room (`"rooms"` in `mac/school.json`). The app keeps the tapes on this Mac, so they work without internet.

## After a change to the texts, or when somebody new comes

```
node voices/lines.js check                       which sentences of Sol have no voice yet
node voices/people.js check                      the same for everybody else
node voices/lines.js > sol.json                  all that Sol has to read. For the others: people.js > people.json
python3 -I voices/make.py sol.json MODEL keep=voices/data     reads what is new, and puts it on one tape more
python3 -I voices/make.py sol.json MODEL         puts all tapes together again. What it has read before lies in its cache
python3 -I voices/hear.py sol.json WHISPER       listens to all of it and says where it heard something else
```

`MODEL` is a folder with `model.onnx`, `tokenizer.json` and the voices of Kokoro-82M (Apache License 2.0, on Hugging Face as `onnx-community/Kokoro-82M-v1.0-ONNX-timestamped`). `WHISPER` is a folder with `openai/whisper-base.en` (MIT). Neither is in this repository.

- The voice has learned to speak from the sounds that `misaki` 0.7.4 writes down (Apache License 2.0). Other rules make it swallow small words: with those of espeak a speech recognizer heard "Have tried" for "I have tried".
- `WORDS` in `make.py` holds what those rules get wrong, such as the names Ilse and Miramar, or "took a bow".
- Sol is no he and no she, and neither is the voice: it is mixed from 2 voices of the model (`am_michael` and `af_heart`) and lies between them, at about 147 Hz.
- A Mac fetches every file that has changed, once. So when somebody new comes, use `keep=voices/data`: the old tapes stay as they are, and only the new one has to be fetched. A sentence that nobody says any more stays on its tape, and that does no harm. Without `keep` nearly every tape changes, and everybody fetches 60 MB again.
