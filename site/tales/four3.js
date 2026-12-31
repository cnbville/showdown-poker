/* The 4 cards with a 3 on them: a night in the dining car with 4 people whom nobody believes, with somebody who cannot lie, and with a table that is much too heavy. What the parts mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "four3", four: "3", name: "On 3", shape: "long", hints: 4, f: ["night", 18], lesson: "lc-three-kinds",
  line: "4 people whom nobody believes, somebody who cannot lie, and a table that is much too heavy.", skill: "2 out of 3 have to be true",
  how: "After the last card there are 3 kinds of hands. The good ones want to be paid. The middling ones are happy when nobody bets any more, so you check them. The lost ones only win when the other person lets go. For a big bet you take the good ones and a few of the lost ones, and nobody can tell them apart. When you bet as much as there is in the pot, 2 out of 3 of these bets should be true. If you bluff more than that, everybody pays to see it. If you never do, nobody pays you any more. You only have to be believed when it counts.",
  who: ["bram", "dana", "rosalind", "gundel", "nino"],
  a: `“Nobody ever believes these 4,” says the conductor when she sees the 3s. She takes the key from the board and sets the long table. “It is not always their fault.” Then she has something to do in the last carriage.
Bram gets on and counts the steps under his breath. Dana gets on before the train has stopped. Rosalind says good evening to your shoes. Gundel reads the sign next to the emergency brake. “I doubt it,” she says.
At the end of the table sits a young man with sawdust on his sleeves. “Hello, I am Nino,” he says. “I need help. It is very heavy, and I do not think that we can do it.”
He has never told a lie. He is only bad at it.`,
  b: `33 minutes past 3. The door of the baggage car opens, and outside there is a platform without a bench. Bram, Dana, Rosalind and Gundel stand at the 4 corners. You stand on a suitcase, because somebody has to count who does not lift.
“1,” you say. Dana's hands twitch. “2.” Dana waits. You can see what it costs her. “3.”
The table goes up as if it was made of paper. After 40 seconds it is standing outside, and nobody knows what to do with the rest of the 3 minutes. So all of you sit down at it, in the middle of the night. It is a little too high.
“Who counted?” asks the conductor later.
“I did. To 3.”
She nods for a while. “I always got as far as 2,” she says.`,
  gift: ["A table made of matches", `Nino has built it on the way home. It has 4 legs, and it stands. It is just like the big one, only that you can carry it alone.
“And is it the right height this time?” you ask.
“No,” says Nino.
On the bottom, where nobody looks, Gundel has written something with her chalk. I BELIEVE THIS TABLE, it says.`],
  parts: [
    { t: "Midnight, a table for everybody", by: "nino", a: `In the baggage car stands a table made of oak, so long that 12 people can sit at it. “I once waited on a platform for Chiara, until the morning,” says Nino. “There was nothing there, not even a bench. So I said: if she comes, I will build a table here for everybody who waits. And then she came.”
“Did anybody hear you say it?” asks Dana.
“No,” says Nino. “But I said it. So now it has to be true.”
The train stops there at 33 minutes past 3, for 3 minutes. “It is a little too heavy,” says Nino. “They always are.”
“4 corners, and 4 of us,” says Bram. “We lift it on 3.” It sounds quite easy.`,
      must: { k: "net", n: -20, t: "Do not lose more than 20 chips in this hour." }, aim: { k: "image", t: "First let them see a good hand of yours at the end, a pair or better. After that win a hand in which everybody believes you and folds." },
      ev: [{ h: 5, who: "gundel", t: "“How heavy is it?” asks Dana. “300 pounds,” says Nino. “I do not believe that,” says Gundel. She does not mean it badly. She has been saying it to everybody for 40 years. Nino thinks it over. “302,” he says." }, { h: 12, who: "rosalind", t: "Rosalind has taken Dana's hand and looks into it. “It will be quite easy,” she says. “Can you see that there?” asks Dana. “No,” says Rosalind. “But I say it very nicely. I have been doing that for 26 years.”" }],
      w: "“When you bet, I thought about it,” says Gundel. “That does not happen to me often.” Then all of you go over to the baggage car. “1, 2, 3!” calls Bram. Nobody lifts. “What is it?” he asks. “When you count to 3, there is nothing behind it,” says Dana. “Everybody knows that.” “This time there was!” says Bram.",
      l: "“When you bet, I did not even look up,” says Gundel. “I am sorry.” Then all of you go over to the baggage car. “1, 2, 3!” calls Bram. Nobody lifts. “What is it?” he asks. “When you count to 3, there is nothing behind it,” says Dana. “Everybody knows that.” “This time there was!” says Bram." },
    { t: "1 o'clock, 4 times 3", by: "gundel", rule: { fame: "wild" }, a: `At the 2nd try Dana counts. She says “1”, and her corner is already in the air, because Dana has never waited for a number. The table tips over, and Nino is lying under it. “I am fine,” he calls. Then he thinks about it. “No,” he says. “But it will pass.”
After that you sit in the dining car again, and everybody looks into their cup. “I do not believe any 3 any more,” says Gundel. “And that one there least of all.” She means you. She has told everybody what is written about you on her wall. So tonight they want to see your cards, no matter what you bet.`,
      c: { t: "“Somebody else has to count,” says Dana. “Somebody who can be believed.” It is quiet for a long time.", o: [
        { l: "“Rosalind can do it”", mk: "threerosa", coin: 1, r: "Rosalind closes her eyes and puts one hand on the wood. It takes a while. “Now,” she whispers. Nobody lifts. “Did you feel that?” asks Gundel. “No,” says Rosalind. “But I did say it nicely.” Then she looks at your shoes, and she puts a wooden coin in your hand. “It will be you,” she says. “That is not a fortune. There is nobody else left.”" },
        { l: "“Gundel can do it”", mk: "threegundel", know: "nino", r: "“1, 2, 3,” says Gundel, very calmly. “Are you sure?” asks Bram. “No,” says Gundel. “I have never been sure.” So nobody lifts. She wipes the chalk off her fingers and nods in the direction of Nino. “That one you can believe,” she says to you. “When he likes his cards, he stays, and he likes a lot of them. I have been looking for the trick all evening. There is none.”" }] },
      must: { k: "brake", n: 60, t: "Do not lose more than 60 chips in any single hand." }, aim: { k: "win", n: 1, pot: 50, show: 1, t: "Nobody believes you, so let them pay for it: win a hand with at least 50 chips in the middle in which the cards are shown." },
      ev: [{ h: 6, who: "nino", t: "“Why don't you count?” Dana asks Nino. “Everybody believes you.” “When I say 3, all of you have to lift,” says Nino. “I would have to know that first.” He looks at the 4 of them, one after the other. “I do not even think so,” he says." }, { h: 13, who: "bram", t: "“I count because I am afraid,” says Bram. “Everybody thinks that there is nothing behind it. There is always something behind it. It is only not in my cards.” Gundel has the chalk in her hand. She does not write it down." }],
      w: "“I paid to see it, and it was true,” says Gundel. “How strange.” “Nobody believes my 3,” says Bram. “Nobody believes a word I say,” says Rosalind. “I do not wait for it,” says Dana. “I do not believe any of you,” says Gundel. Nino has listened to all 4 of them. “Then it is not because of the table,” he says.",
      l: "“I paid to see it, and there was nothing,” says Gundel. “I knew it.” “Nobody believes my 3,” says Bram. “Nobody believes a word I say,” says Rosalind. “I do not wait for it,” says Dana. “I do not believe any of you,” says Gundel. Nino has listened to all 4 of them. “Then it is not because of the table,” he says." },
    { t: "2 o'clock, only the 3", by: "rosalind", rule: { fame: "tame" }, a: `“You do not have to believe everything,” says Nino. “Only the 3.”
It is such a short sentence that all 4 of them need a while for it.
“Is that possible?” asks Gundel. “Only a little?” She tries it out like a soup that is too hot. “It is 2 o'clock,” says Rosalind. Gundel puts her hand over the clock so that she cannot see it. “I believe that,” she says, and she turns quite red.
“Now that one,” says Dana and means you. Somebody has to count who does not lift, and nobody else is left. So from now on they practice. When you bet, they believe you. “Do not use it too often,” says Nino. “It is new.”`,
      must: { k: "net", n: -25, t: "Do not lose more than 25 chips in this hour." }, aim: { k: "win", n: 1, air: 1, t: "They believe you now. Use it once: bet after the flop without a pair and without a draw, until everybody folds." },
      ev: [{ h: 5, who: "dana", t: "“1, 2, 3,” murmurs Dana. She is practicing how to wait, and she holds on to the edge of the table with both hands. At 2 her knuckles are white. “How do other people do that?” she asks." }, { h: 12, who: "gundel", t: "“I have never believed a single sentence on that wall,” says Gundel. “What if one of them was true?” Nobody has an answer to that. You think of the one behind the stove, and you do not say anything." }],
      w: "“I let go 3 times without looking,” says Dana. “It was terrible. But it works.” At 3 o'clock each of them stands at a corner in the baggage car, and you take a deep breath. “One moment,” says Gundel, very kindly. “How do we know that it is true when you say it?”",
      l: "“I wanted to believe you,” says Dana. “You did not make it easy for me.” At 3 o'clock each of them stands at a corner in the baggage car, and you take a deep breath. “One moment,” says Gundel, very kindly. “How do we know that it is true when you say it?”" }
  ],
  match: { t: "1, 2, and then", f: ["duel", 1500, 6], a: `All of them look at Nino. When he says that somebody can be believed, then it is so.
“I cannot say it,” says Nino. “I do not know it yet.” It is 10 minutes past 3. “Show me,” he says to you. “Only the 2 of us, with everything that we have. When somebody bets, I always want to see it. And after that I will tell them what I have seen.”
“And if it was not good?” you ask.
“Then I will say that,” says Nino. It makes him quite unhappy. “I am no good at anything else.”
The 4 of them move their chairs closer. In the baggage car something creaks. It is only the wood.`,
    w: "Nino thinks about it for so long that Dana looks at the clock 2 times. “Not everything was true,” he says then. “But when it counted, it was.” He turns to the others. “You can believe it,” he says. Nobody asks how he knows that. “On 3, or after 3?” asks Dana. “On 3,” you say. “Good,” says Dana.",
    l: "“I do not know it yet,” says Nino. “I am sorry. I would have liked to say something else.” He gives you half of the chips back and lines them up in front of you. Bram counts the minutes, quietly, but not quietly enough. “There is still time for one more,” says Dana. She looks surprised. “I have never said that before.”" }
});
})(typeof self !== "undefined" ? self : this);
