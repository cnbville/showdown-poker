/* The four 10s: a night in the dining car with 4 people who write everything down, and with a man who asks them a very short question. What the parts mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "fourt", four: "T", name: "And you?", shape: "long", hints: 4, f: ["night", 18], lesson: "tc-next-card",
  line: "4 people who write everything down, and nowhere is there a single word about themselves.", skill: "Not every new card is a turn in the story",
  how: "Ambrose loves it when something happens. As soon as an ace or a king falls, or the 3rd card of a suit, he bets, and it looks as if the card had come just for him. On harmless cards he stays quiet. So go back a few pages before you believe him: what did he do before this card came? Whoever has only called until now seldom has exactly the ace. Then call him with a good pair. The card frightens him as much as it frightens you. The other 4 you know already. What you have found out about them is in your notebook, and tonight somebody besides you would like to read it.",
  who: ["cleo", "quentin", "kai", "yrsa", "ambrose"],
  people: {
    ambrose: { name: "Ambrose", he: "he", style: "tag", own: { bold: 1, glue: 1.05 }, ploys: { scare: .95 }, next: ["stab", "semi", "mirror"], temper: 0, who: "59, writes the lives of other people. He has written 143 of them, and his own name is not on any of the covers.",
      habit: "Ambrose loves a turn in the story. When an ace or a king falls, or the 3rd card of a suit, he bets as if it had come just for him.", beat: "Ask what he had before this card came. When he has only called until then, call him with a good pair.", first: "And how did it all begin? No, wait. I need a pen.", up: "I did not see that coming. Wonderful. May I use it?", down: "And then everything changed. It is always the same sentence, and it always works.", seen: "You read the last page first. That is not allowed.", ok: "I would write yours for nothing. But then you would have to stop.",
      face: { skin: "#dcae8c", hair: ["#7f7468", "curls"], top: ["#4b4238", "cardigan"], glasses: "round", beard: "goatee", age: 1, jaw: "long", brow: "up", mouth: "smile", back: "#2c2a36" } }
  },
  a: `10, 10, 10 and 10. “The highest cards without a face,” says the conductor. “It is always other people who are on the pictures.” She takes the key from the board and sets the long table. Then she has something to do in the last carriage.
They get on one after the other, and before they even say good evening, they write something down. Quentin needs his cuff for it. Kai looks at both of his watches first. Yrsa takes out her knife and looks for a door frame. Only Cleo does not write. She sits down where she can see everybody, and she looks at the ceiling for a moment, as if there had to be a camera.
At the end of the table sits a man with ink on his fingers. “Ambrose,” he says. “I write down people's lives. Who wants to begin?”`,
  b: `They get off one after the other, each of them with a folded sheet in their breast pocket. Kai stops under the first lamp and reads his. Then he reads it again. It is 10 past 6, and he has not thought of the water since midnight.
Ambrose gets off at a small station. He looks up at a window with a plant in it. “I live here,” he says. It sounds as if he was trying out the sentence.
Later the conductor wipes the long table. At the door she stops. There are lines in the frame, and the wood is still bright. “Who was that?”
“Yrsa,” you say. “One for everybody who was there.”
She counts them with one finger. 6. “Aha,” she says, quite lightly, and goes on wiping.
The next evening there are 7. The last one stands a little apart, and it is thinner, as if somebody had made it with a hairpin.`,
  gift: ["A book with your name on it", `It is bound in gray linen, and your name is on the back, in Ambrose's best handwriting.
On page 1 is a line from Quentin: “Says because.” On page 2 it says: “3:12, high water, somebody laughs.” That is Kai. On page 3 there is nothing, only a line, cut into the paper with a knife. On page 4 Cleo has drawn a table, seen from above, with 6 heads around it. An arrow points to one of them. YOU, it says there.
All the other pages are empty. “I can't help you with those,” Ambrose has written on the last one. “They are not over yet.”`],
  parts: [
    { t: "1 o'clock, it is all there", by: "ambrose", a: `“A whole life in one night,” says Ambrose. “For more than that the train is too fast.” His pen is open already.
“With me everything is written down,” says Quentin. “Every morning for 40 years, on page 4.” “With me, too,” says Kai. “Every hour for 31 years. That makes 271,000.” Yrsa has cut 1,840 lines into a door frame, one for every day without a morning. And Cleo has a wall full of screens at home, with every evening of the last 10 years on it.
They look at each other. None of them has ever met anybody else who does that.
“4 people, and it is all there!” says Ambrose. He is quite pale with joy. “I only have to copy it!” And while you play, he begins to read.`,
      must: { k: "net", n: -25, t: "Do not lose more than 25 chips in this hour." }, aim: { k: "each", of: ["cleo", "quentin", "kai", "yrsa"], need: 2, n: 5, t: "You know all 4 of them. Win at least 5 chips from 2 of them, each time in a hand that you win." },
      ev: [{ h: 5, who: "quentin", t: "“The farmer insists on a correction,” Ambrose reads out. “His bull is afraid of water.” He turns the page. “The mayor would like to have a mug.” He turns the page. “Those were 2 very busy weeks,” says Quentin." }, { h: 10, who: "kai", t: "“3 o'clock, falling,” Ambrose reads out. “4 o'clock, falling. 5 o'clock, low.” He turns 40 pages at once. “3 o'clock, falling.” “That was a completely different night,” says Kai." }, { h: 15, who: "cleo", t: "“And on this wall of yours?” Ambrose asks Cleo. “At table 4 there is a man with a hat who never folds,” says Cleo. “The woman next to him takes the sugar home with her.” “And where are you?” “Behind it,” says Cleo." }],
      w: `At 2 o'clock Ambrose lays down the last page. He looks from one pile to the next, like somebody who has counted his suitcases and is one short.
“The bull is in it,” he says. “The water is in it, and the man with the hat. It is all there.” Then he lifts his head. “And you?”
4 pencils stop.
“You play against every one of them in a different way,” he says to you after a while, because somebody has to say something. “So at least you have noticed that they are here.”`,
      l: `At 2 o'clock Ambrose lays down the last page. He looks from one pile to the next, like somebody who has counted his suitcases and is one short.
“The bull is in it,” he says. “The water is in it, and the man with the hat. It is all there.” Then he lifts his head. “And you?”
4 pencils stop.
“You have paid all of them,” he says to you after a while, because somebody has to say something. “So at least you have noticed that they are here.”` },
    { t: "2 o'clock, a page is missing", by: "kai", a: `They are looking for themselves. Kai has found the night in which he turned 50. “3:40, low water, light wind,” he reads. He turns the page around, in case there is something on the back.
“The day on which I arrived,” says Yrsa. It is a line, like all the others.
“Once I lost, and I printed it,” says Quentin. “Today by somebody who lost, it says there.” He puts his finger on it. “Somebody. That is me.” And Cleo once saw a woman from behind on one of her screens, and for 3 seconds she did not know who that was.
“A life in which somebody is missing,” says Ambrose. He puts the cap on his pen. It makes a very small noise. “I am sorry. I can't do anything with that.”
“Maybe we were not there,” says Kai.
In your pocket is your notebook.`,
      c: { t: "In it there is a page about each of them. You have found out everything at the table, one hand after the other. But as soon as somebody hears how they play, they stop doing it.", o: [
        { l: "Read out the page about Cleo", d: "For this hour Cleo plays without her tricks", mk: "tenscleo", rule: { play: { cleo: { style: "tag", mind: 1, own: { bold: 1.1 } } } }, r: "“Cleo has no weak spot that you could name,” you read. “She only makes fewer mistakes than the others.” Cleo looks at the ceiling for a while. “10 years,” she says, “and then somebody writes ‘only’.” But she puts out her hand. “May I see that?” She reads it herself, 2 times, with her lips moving." },
        { l: "Read out the page about Quentin", d: "For this hour Quentin plays without his tricks", mk: "tensquentin", rule: { play: { quentin: { style: "tag" } } }, r: "“Quentin plays good cards and bets them without any fuss,” you read. “He always has a reason, and he likes to say it.” Quentin has his pencil in his hand at once. Then he puts it down again. “I would have needed 40 lines for that,” he says. “And I would not have been in any of them.”" },
        { l: "Read out the page about Kai", d: "For this hour Kai plays without his tricks", mk: "tenskai", rule: { play: { kai: { style: "tag", mind: 1 } } }, r: "“Kai has time,” you read. “He looks at the water, he looks at his cards, and he never says which of the 2 he liked better.” It is quiet. “Is that me?” asks Kai. “Once more, please.” You read it once more. He listens like somebody who hears his own voice for the first time." },
        { l: "Read out the page about Yrsa", d: "For this hour Yrsa plays without her tricks", mk: "tensyrsa", rule: { play: { yrsa: { style: "tag" } } }, r: "“Yrsa likes to show you a bluff early on,” you read, “so that you do not believe her later.” “I don't do that,” says Yrsa. She thinks about it. “23 winters,” she says. “I was sure that nobody had noticed.” She does not look caught. She looks as if somebody had opened a door for her." }] },
      must: { k: "brake", n: 40, t: "Do not lose more than 40 chips in any single hand." }, aim: { k: "take", who: "ambrose", n: 6, t: "Win 6 chips from Ambrose in this hour. Do not believe every ace that falls." },
      ev: [{ h: 4, who: "yrsa", t: "{tensyrsa?“And I?” asks Kai. He does not ask you. He asks the window.|“And I?” asks Yrsa. She does not ask you. She asks the window.} You leaf back a little. There is a page for that, too." }, { h: 9, who: "ambrose", t: "Ambrose has taken the cap off his pen again. “Where did you copy that?” he asks. “Nowhere,” you say. “I looked.” “There is not a word of it in their books,” says Ambrose. “Of course not,” says Cleo. “You can't see your own face. That is what the others are for.”" }, { h: 14, who: "kai", t: "Outside the sea goes by, black and very wide. Kai does not look at it. He is looking at Quentin, who is sharpening his pencil. Then he looks at both of his watches, and then he writes something down. “2:52,” he says quietly. “Quentin, rising.”" }],
      w: `By 3 o'clock you have read out all 4 pages, and every one of them wanted to hear theirs twice. They sit differently than before, as if somebody had pushed a lamp closer.
“You are giving away everything that you know about them,” says Ambrose to you. “That is bad for business.” He has written it down all the same.`,
      l: `By 3 o'clock you have read out all 4 pages, and every one of them wanted to hear theirs twice. They sit differently than before, as if somebody had pushed a lamp closer.
“You are giving away everything that you know about them,” says Ambrose to you, “and a lot of chips, too. That is bad for business.” He has written it down all the same.` },
    { t: "3 o'clock, 4 pencils", by: "yrsa", a: `Now they write each other down.
Quentin wants to know from Yrsa what she had for breakfast on her very first day, and why. Yrsa does not take her eyes off Cleo. Every time that Cleo smiles, she cuts a notch into a pencil. “That is my pencil,” says Quentin. It has 3 notches already. Cleo has pushed her chair around so that she can see Kai's hands. And Kai measures Quentin, every quarter of an hour. “3:15,” he writes. “High water.”
Nobody has ever paid so little attention to the cards. And the man with the ink on his fingers has nothing to do, for the first time tonight.
“And you?” Kai asks him.
Ambrose laughs. Then he sees that Kai has his pencil in his hand.`,
      must: { k: "net", n: -10, t: "Do not lose more than 10 chips in this hour." }, aim: { k: "win", n: 1, calls: 1, t: "Win a hand in which you have called a bet after the flop." },
      ev: [{ h: 4, who: "ambrose", t: "“I have written 143 lives,” says Ambrose. “A general, an opera singer, a man who made buttons.” “And in which one are you?” asks Quentin. “On the last page,” says Ambrose. “The author lives with his cat, it says there.” He looks at his ink. “The cat belonged to the man with the buttons.”" }, { h: 9, who: "cleo", t: "“When an ace falls, you sit up straight,” says Cleo to Ambrose. “Even when it does nothing for you. You like it so much when something happens.” Ambrose does not know what to do with his hands. “Nobody has ever told me that,” he says. “That one is for you,” says Yrsa, and cuts a notch." }, { h: 15, who: "kai", t: "“3:45,” writes Kai. “Ambrose. No wind. He is sitting there as if he was waiting for somebody else to begin.” He reads it out, so that everything is in order. Ambrose does not laugh this time. “That is good,” he says after a while. “I would have liked to write that.”" }],
      w: `At 4 o'clock each of them has a sheet that somebody else has written. They do not read them out. They fold them very small and put them where other people keep their money.
Only the sheet in front of Ambrose is empty. “There is nothing to write about me,” he says. “I was only ever the one who listened.”
“We said that, too,” says Kai. “It is 2 hours ago.” Then he looks at your chips and writes down one more thing. “3:59,” it says. “Somebody was not afraid.”`,
      l: `At 4 o'clock each of them has a sheet that somebody else has written. They do not read them out. They fold them very small and put them where other people keep their money.
Only the sheet in front of Ambrose is empty. “There is nothing to write about me,” he says. “I was only ever the one who listened.”
“We said that, too,” says Kai. “It is 2 hours ago.” Then he looks at your chips and writes down one more thing. “3:59,” it says. “Ebb. It will come back.”` }
  ],
  match: { t: "The shortest word there is", f: ["duel", 1500, 7], a: `The others have fallen asleep over their pencils. Ambrose lays a book on the table, gray linen, with nothing on the cover. “Number 144,” he says. “I wanted to write one of these 4. Now they are writing each other, and they are better at it than I am.” He pushes the book between the 2 of you.
“I always begin with a storm,” he says. “Or with a king. I have never begun with the shortest word there is.”
You look at him.
“I,” says Ambrose, and he has to clear his throat. “If you win, I have to write it. 1,500 chips for everybody.” He shuffles for a long time. “And be careful when it gets exciting. Those are always the parts that I have made up.”`,
    w: `“I,” writes Ambrose. Then nothing comes for a long time. He looks at the word. It is quite thin. Then he writes on, very fast, and pushes the book over to you.
“I lost tonight,” it says there, “against somebody who did not believe my best part.”
“Is that a beginning?” he asks.
“I have printed worse ones,” says Quentin without opening his eyes.`,
    l: `“You believed the storm,” says Ambrose. “Everybody does. I have lived on it for 30 years.” He does not look happy about it. He takes the cap off his pen, and he puts it on again. “So I don't have to write it today.” It is quiet for a while. “Once more?” he asks. “I would like it better if I had to.”` }
});
})(typeof self !== "undefined" ? self : this);
