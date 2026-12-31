/* A favor for Priya: somebody has cut a page out of her notebook, and there was nothing on it but raisins. What the parts of a favor mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "favorpriya", favor: "priya", name: "Page 86", shape: "mystery", hints: 4, f: ["night", 16], lesson: "read-combos",
  line: "Somebody has stolen a page from Priya's notebook. There was nothing on it but raisins.", skill: "Count the ways, not your fears",
  how: "“Does he have 2 aces?” is the wrong question, says Priya. Ask how many ways there are to have them. Every pair exists in 6 ways, and an ace with a king in 16. So somebody who raises a lot has ace and king more often than 2 aces. Every card that you can see takes some of the ways away: when you hold an ace yourself, only 3 ways are left for a pair of them. So when somebody bets a lot, count what fits to it and beats you, and then count what fits to it and does not. The bigger pile is mostly the truth. And when something does not add up at all, read the numbers once more, slowly.",
  who: ["priya", "frank", "ivy", "carsten", "magnus"],
  people: {
    carsten: { name: "Carsten", he: "he", style: "station", own: { glue: 1.1 }, ploys: { scale: .95 }, next: ["stopgo", "lead", "semi"], temper: .2, who: "41, sells insurance. He tells everybody that nobody can read him.",
      habit: "Carsten calls nearly everything, and the better his cards are, the more he bets. He thinks that nobody has noticed it.", beat: "When he bets a little, he has a little. When he bets a lot, get out of the way.", first: "I have to warn you. I am completely unpredictable.", up: "You didn't see that coming, did you? Neither did I.", down: "Write that down, Priya!", seen: "A bluff! That is a very good idea. I will do that, too.", ok: "With you I never know what is coming. It's the same with me, I assume?",
      face: { skin: "#e8bf9f", hair: ["#6b4a2e", "slick"], top: ["#3c4a66", "vee"], jaw: "wide", brow: "up", mouth: "grin", cheeks: 1, back: "#2a2f3d" } }
  },
  a: `“Somebody has stolen something from me,” says Priya, “and it makes no sense.” She puts her notebook in front of you. It has 96 pages, and one is missing. “Page 86.”
“What was on it?”
“A Thursday. There was cake, with raisins. 41 of them.” She knows all of her pages by heart.
“Nothing else?”
“Nothing else.” There are shadows under her eyes. “If somebody takes something valuable, that is a theft. This is a mistake in the arithmetic, and I can't find it. I haven't slept for 4 nights.” She closes the book, carefully, as if it hurt. “Come and sit with us. You see things that are not in it.”`,
  b: `On Thursday a new deck lies on the table. The numbers on the cards are as big as thumbs. “They are for Frank,” says Priya quickly. “He is 72.”
With his glasses on, Frank can read the small print on a stamp from the other end of the room. He looks at Priya. Then he looks at Magnus, who is looking at the ceiling.
“At last,” says Frank. “I haven't been able to see a thing for years.”
Magnus wins 3 hands in a row, and he does not clean his glasses a single time.
The book has a page 86 again, too. At the top of it stands: Carsten. He has already asked if he may have it framed.`,
  gift: ["The empty page", `Priya gives you a page from her notebook. At the top is your name, with a star next to it. Below that there is nothing.
“I have seen something about you at the table,” she says. “I am not going to write it down, and I am not going to tell you what it is.”
“Is it bad?”
“No,” says Priya. She turns pink. “That was the hardest page in the whole book.”`],
  ask: "Who has cut out page 86?", liar: "magnus",
  gate: `On Sunday Priya puts the notebook in the middle of the table. It lies open at the place where page 86 used to be.
“If somebody had taken all of it, I would understand,” she says. “There is something about everybody in there. But 41 raisins!” She looks from one to the next, and all of them look at the raisins in today's cake.
“You have seen us from the outside,” she says to you. “Who was it?”`,
  wrong: {
    priya: "“Me?” asks Priya. She does not laugh. She really thinks about it, for a whole minute. “That night I was at home and wrote down the rain,” she says. “I can show it to you.” She can. It was not her. Somebody wanted to have something else, and did not get it. Why not?",
    frank: "“I would have taken the right one,” says Frank. “In 31 years I never gave anybody the wrong sheet of paper.” He puts on his glasses and reads out what is printed on the bag of sugar, from across the room. It was not him. Somebody wanted to have something else, and did not get it. Why not?",
    ivy: "“If I had taken a page, you would have noticed it in spring,” says Ivy, “and it would have been the right one.” Everybody believes her at once. It was not her. Somebody wanted to have something else, and did not get it. Why not?",
    carsten: "“I would have taken the one about me!” says Carsten. “There is none about you,” says Priya. “Still?” He sinks down on his chair a little. It was not him. Somebody wanted to have something else, and did not get it. Why not?"
  },
  parts: [
    { t: "Nothing but raisins", by: "priya", a: `“4 people were here that night,” says Priya. “Frank, Ivy, Magnus and Carsten. The book was lying next to the coffee machine, for 20 minutes, while I explained something to Carsten.”
“She did,” says Carsten. “I didn't understand it.”
“I didn't do it,” says Frank, before anybody has asked him.
Priya opens a new page. “I don't suspect anybody,” she says. “I count.” She counts how many ways there are to take a page out of a book, and for each of them how many people can do it. She counts everything tonight. And because she can't stop, she asks you, too.`,
      must: { k: "net", n: -15, t: "Do not lose more than 15 chips tonight." }, aim: { k: "quiz", n: 2, t: "Priya asks you 3 times in how many ways somebody can have a hand. Be right 2 times." },
      quiz: [{ h: 3, who: "priya", t: "“In how many ways can somebody have 2 aces?” asks Priya. “Don't guess. Count.”", o: [["4 ways", 0, "“There are 4 aces, but you need 2 of them,” says Priya. “The first one goes with 3 others, the next one with 2, the next one with 1. That makes 6. It is the same with every pair.”"], ["6 ways", 1, "“The first one goes with 3 others, the next one with 2, the next one with 1,” says Priya. “6. It is the same with every pair.” For the first time in 4 days she looks a little happier."], ["12 ways", 0, "“You have counted each of them twice,” says Priya. “Hearts and spades is the same as spades and hearts. 6. It is the same with every pair.”"]] },
        { h: 8, who: "priya", t: "“And an ace with a king?” asks Priya. “In how many ways?”", o: [["8 ways", 0, "“4 aces and 4 kings, but you must not add them up,” says Priya. “Every ace goes with every king. 4 times 4. That is 16.”"], ["16 ways", 1, "“4 aces, and each of them goes with 4 kings,” says Priya. “16. So you meet them more often than any pair. Hardly anybody believes that.”"], ["6 ways", 0, "“That is a pair,” says Priya. “Here every ace goes with every king. 4 times 4. That is 16.”"]] },
        { h: 13, who: "priya", t: "“Now you have an ace yourself,” says Priya. “In how many ways can somebody else still have 2 of them?”", o: [["3 ways", 1, "“3 aces are left, and with 3 of them you can make 3 pairs,” says Priya. “So it is only half as bad as you thought. That is true of most things.”"], ["6 ways", 0, "“You are holding one of them in your hand!” says Priya. “3 are left, and with 3 of them you can make 3 pairs. It is only half as bad as you thought.”"], ["2 ways", 0, "“Take 3 spoons,” says Priya and takes 3 spoons. “This one and that one. This one and that one. And these 2. 3 ways. It is only half as bad as you thought.”"]] }],
      ev: [{ h: 5, who: "carsten", t: "“What does it say about me?” asks Carsten. “Nothing,” says Priya. “You can tell me.” “There is no page about you.” “But it is a secret one, isn't it?” asks Carsten. Priya writes something down. He cranes his neck. It is the time." }, { h: 11, who: "frank", t: "“What exactly did it say about the raisins?” asks Frank. “That you had hidden all 41 under your saucer,” says Priya. Frank turns pink up to his ears. “I don't like them,” he says to Magnus. “The cake is very good. I only don't like what is in it.”" }],
      clue: ["The page was not torn out. It was cut, along a ruler, with a very thin blade and a very steady hand. Whoever did it was in a hurry, and still did it well.", "The page was not torn out. Somebody cut it, and took their time for it."],
      w: "“You count before you are afraid,” says Priya. “Most people do it the other way around.” She has finished her new page. On it are 31 ways to take a page out of a book, and behind each of them a number. She adds them up twice. “It could have been any of us,” she says. “I hate it when it could have been anybody.”",
      l: "“You were afraid first, and then you counted,” says Priya. “Most people do it like that.” She has finished her new page. On it are 31 ways to take a page out of a book, and behind each of them a number. She adds them up twice. “It could have been any of us,” she says. “I hate it when it could have been anybody.”" },
    { t: "The wrong pawn", by: "ivy", a: `Ivy has put up a chessboard next to the chips. There are 2 pawns on it, side by side. “This one here is worth something,” she says. “That one there is not. Somebody has taken that one there.”
“So it was somebody who can't play,” says Carsten. He has brought a magnifying glass, because he has read that you do it like that.
“Or somebody who can,” says Ivy.
Priya looks at the board for a long time. Then she pushes her chair closer to yours. She turns her pen in her fingers, and she does not write.`,
      c: { t: "“Tell me honestly,” she says. “Does it bother you that I write everything down?”", o: [
        { l: "“Sometimes”", mk: "priyayes", r: "Priya wants to write that down. Then she notices it, and puts the pen behind her ear. “I can't forget anything,” she says. “I never could. When it is in the book, I don't have to carry it around with me.” She has never told that to anybody." },
        { l: "“No, not at all”", mk: "priyano", r: "“You are the first one,” says Priya. She writes it down, with the time. “I can't forget anything,” she says after a while. “I never could. When it is in the book, I don't have to carry it around with me.” She has never told that to anybody." }] },
      must: { k: "wrong", n: 2, t: "Make no more than 2 mistakes tonight. Ivy notices them all." }, aim: { k: "read", n: 1, t: "When only one person is left against you, say what they are holding, and be right." },
      ev: [{ h: 5, who: "carsten", t: "“And if I had done it?” asks Carsten, and looks at everybody through his magnifying glass. One of his eyes is very big. “Why would you have done it?” asks Priya. He thinks. He thinks for 3 hands. “I'll find something,” he says." }, { h: 12, who: "frank", t: "Frank runs his thumb along the edge, where page 86 used to be. “A good cut,” he says. “The next page doesn't have a single scratch. People don't cut like that when they are angry.” He strokes the paper flat. “Whoever did this was sorry about it.”" }],
      clue: ["“Nobody steals 41 raisins,” says Ivy. “Somebody wanted a different page and took the wrong one.” But how can you take the wrong one? On every page there is a number, at the bottom, very small.", "“Nobody steals 41 raisins,” says Ivy. “The move only makes sense if it was a mistake.”"],
      w: "“You said it before you saw it,” says Priya to you. “That is the only thing that counts.” She writes it on your page. Ivy puts the 2 pawns back into the box. At the last moment she looks at them again, from very close up. “They really do look the same,” she says. “I had never noticed that.”",
      l: "“You wanted to say something, and then you didn't,” says Priya to you. “Next time say it. You may be wrong, I will write it down in pencil.” Ivy puts the 2 pawns back into the box. At the last moment she looks at them again, from very close up. “They really do look the same,” she says. “I had never noticed that.”" },
    { t: "Without looking", by: "magnus", rule: { play: { magnus: { ploys: { dark: .95 } } } }, a: `“An old custom,” says Magnus. “Some hands a gentleman plays without looking.” He puts his cards down in front of him with the backs up, and his glasses next to them.
“Since when?” asks Ivy.
“Since a very long time ago,” says Magnus.
Priya reads aloud from her book. She does that when she can't get any further. Page 12, Ivy waits 9 seconds. Page 31, Frank is asleep, for 4 minutes. Page 68, somebody shows a straight that isn't one, because there is a 6 where an 8 should be. Page 80, cake again.
“With raisins?” asks Carsten.
“With nuts,” says Priya.`,
      must: { k: "net", n: -15, t: "Do not lose more than 15 chips tonight." }, aim: { k: "win", n: 1, lost: ["magnus", 6], t: "Magnus has not looked at his cards. Win a hand in which he loses 6 chips or more." },
      ev: [{ h: 5, who: "ivy", t: "“He has never done that before,” says Ivy, so quietly that only you can hear it. “He always said: if you don't look, you can't complain.” She looks at Magnus like at a knight that is standing on the wrong square." }, { h: 12, who: "magnus", t: "“Whose straight was that, on page 68?” asks Frank. “Seat 5,” says Priya. “I only write down the seats. I am not a monster.” Nobody remembers who sat there. Magnus takes his glasses from the table and cleans them. They are already clean." }],
      clue: ["At the end a card falls on the floor. Magnus picks it up for you and looks at it. “Here, your 8,” he says. It is a 6.", "Since yesterday the lamp above the table is so bright that Frank has to blink. Magnus has put in a new bulb. Nobody had asked for one."],
      w: "“Without looking it gets expensive,” says Magnus and pushes the chips over to you. “My teacher said that, too.” He stays on his chair until all the others are on the stairs. Then he winds the clocks, one after the other, all 40 of them. He does it in the dark. He says that he does not need any light for that.",
      l: "“And I still had something,” says Magnus. He seems to be surprised by it himself. He stays on his chair until all the others are on the stairs. Then he winds the clocks, one after the other, all 40 of them. He does it in the dark. He says that he does not need any light for that." }
  ],
  match: { t: "6 or 8", f: ["duel", 1000, 7], hints: 3, a: `You did not say it in front of the others. You go down to the workshop, where Magnus is winding up something that is already wound up, and you say 2 numbers. “68,” you say. “Not 86.”
It is quiet for a while. Then he opens a drawer. There lies the page with the raisins, between 2 sheets of tissue paper.
“It has been getting worse since spring,” says Magnus. “A watchmaker who takes a 6 for an 8. Who would bring him a watch?” He turns on the brightest lamp that he has. “We play for it. If you win, I'll go upstairs and tell them. If I win, you give me time until summer.”`,
    w: "Magnus takes the page and goes upstairs, one step after the other. You hear him talking, not for long. Then you hear a ruler and a very thin blade. Priya is cutting out page 68. “I write down everything that I see,” she says to him. “Nobody ever told me that you are allowed to leave something out.”",
    l: "“Until summer, then,” says Magnus. But he does not turn off the lamp. He holds his cards up to it, close, and then even closer. “I have won,” he says, “and I could not read half of it. That is not winning. That is luck with a lamp.” He pushes the cards over to you. “Once more, please.”" }
});
})(typeof self !== "undefined" ? self : this);
