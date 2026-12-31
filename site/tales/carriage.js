/* The last carriage, ace of spades: one hand, and 5 of its 6 chairs. What the parts of a place mean is written in js/places.js. Whoever wants to play the story should not read on: this is the end of the line. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;
// the last hand of 23 years ago, seen from another chair every evening. The light goes out before the last card
const CARDS = { magnus: "KdKc", cleo: "QsJs", vera: "6c3d", joy: "AdAh", alma: "Ah9h", walt: "KsQh" }, WHO = ["magnus", "cleo", "vera", "joy", "alma", "walt"], POS = ["SB", "BB", "UTG", "HJ", "CO", "BTN"];
const MOVES = "r6 c c c c c x x b24 c c c c c x x b130 c c r370 c c c".split(" ");
// how the 5 of them played back then
const THEN = { joy: { style: "station", own: { glue: 1.5 }, ploys: { sheriff: .85 } }, walt: { style: "lag", own: { bold: 1.5, big: 1.2 }, ploys: { bully: .8 } }, magnus: { style: "tag", mind: 1, ploys: { stab: .85 } }, cleo: { style: "tag", mind: 1, own: { bold: 1.2 }, ploys: { squeeze: .85 } }, vera: { style: "tag", mind: 1, own: { bold: 1.3 }, ploys: { barrel: .85 } } };
const chair = (id, n, t, x, more) => {
  const k = WHO.indexOf(id), others = [1, 2, 3, 4, 5].map(j => WHO[(k + j) % 6]);
  return { who: others, rule: { stack: 400, ...(id === "vera" ? { mine: 160 } : { foe: ["vera", 160] }), seats: 1, play: Object.fromEntries(others.filter(x => THEN[x]).map(x => [x, THEN[x]])), ...more, deals: { 1: { pos: POS[k], me: CARDS[id], run: "As7sKh2h", with: Object.fromEntries(others.map(x => [x, CARDS[x]])), so: MOVES.slice(0, n).join(" "), odd: 1, lamp: 4, who: "alma", t, x } } } };
};

Pl.add({ id: "carriage", name: "The last carriage", at: "in the last carriage", color: "#3b2f63", color2: "#8a5a1c", shape: "ladder", known: 4, after: 46, mid: 3, hints: 4, eyes: 1, f: ["night", 14], lesson: "the-complete-player-pro-review",
  line: "All the way at the back of the night train there is a door that has always been locked. Tonight there is light behind it.", skill: "Everything you have learned",
  how: "She has taught more than 50 people how to play, and every one of them does something that she does. What she does herself is wait. When she checks and calls, that does not mean that she has nothing. It means that she wants to see how much you put in by yourself. So take her calls seriously. Bet your good hands, and stop when she has called 2 times and you only have one pair. And ask yourself in every hand what she sees when she looks at you.",
  card: ["As", 14, "The first card on the table", `“The 14th,” says Alma. “The first one that we all could see. Everything began with it.” She puts the ace of spades into your hand.
“What did Joy have before?” you ask. “Before the ace came out of her sleeve?”
“The 7 of diamonds,” says Alma. “She always holds her cards too high.”
You want to say something. Then you see the whole table in front of you: the ace, the other 7, the king, the 2. And the one that never came. You count once more, from the beginning.
“Yes,” says Alma. “I know.”
For a while you only hear the wheels.
“On the last Saturday they all come,” she says. “Take the deck up there and put it on the table. After that, do what you think is right.”
“And you?”
“At 23:40 I have to be on the train,” says Alma.`],
  who: ["walt", "cleo", "vera", "magnus", "alma"],
  people: {
    alma: { name: "Alma", he: "she", style: "tag", mind: 1, own: { sly: 1.5, bold: 1.1 }, temper: 0, ploys: { trap: .85 }, next: ["small", "thin", "delay"],
      who: "The conductor. Before that she was one of 6 friends, and the best of them. She has taught all the others how to play.",
      habit: "She waits. With a very good hand she only checks and calls, and her bet comes when you have already put in a lot.",
      beat: "When she has called 2 times, one pair is not enough any more. Check with it, and only put in a lot with 2 pair or better.",
      first: "Sit down. I will show you something.", up: "That was good. I have waited a long time for somebody to do that to me.", down: "You do not have to hurry. We are not getting anywhere before 6 o'clock.", seen: "I saw that. I always see that.", ok: "It is nice that somebody sits there.",
      face: { skin: "#e7bd9d", hair: ["#d9dce2", "crop"], top: ["#1d2a44", "shirt"], age: 2, mouth: "smile", brow: "up", back: "#2a2148" } }
  },
  a: `The door at the very back has always been locked. Tonight it stands open. There is no compartment behind it, only a table with green cloth, 6 chairs and a lamp. The light bulb is new.
The conductor hangs up her cap. Then she puts her own lamp down on the floor, and for the first time she has nothing in her hands. You see 3 fingers whose skin shines a little.
“Alma,” she says.
“I know,” you say.
“Of course you do,” says Alma. “Sit down. No, not there. We will begin with another chair.”`,
  b: `The train stops at platform 1, and it is getting light. Up in the old station the window of the waiting room is dark.
This time Alma is at the door before you. She puts one foot on the step, and then the other one. Then she looks at the platform as if it was very deep water.
“Not today,” says Alma.
“What day is today?”
“Thursday,” she says, and steps back into the train. “On a Thursday there is nobody up there.”
She whistles. The last carriage goes by, and there is light in it. You count the days until Saturday. There are not many left.`,
  parts: [
    { t: "The 3rd chair", by: "alma", ...chair("vera", 16, "“It is 23:36,” says Alma. “Vera has told everybody that she has 2 aces, and everybody has paid for it. She has 130 chips left. Now it is her turn once more.”", "The lamp goes out. For 4 breaths you only hear the wheels, and then it is light again. “Check,” says Alma. “It is such a small word. If she had said it, everybody would have gone home with their things, and I would have got off at the next station.” She turns the 6 and the 3 around. “I have never told anybody.”"),
      a: `“I have played this one hand every night for 23 years,” says Alma. “20 cards and 6 chairs. I have not won it from any of them.”
She deals for 6 people, and every card stops where it should. “I play the others. I know them well enough.” Then she pushes the smallest pile of chips over to you. “You are Vera.”
She leans back, the chair creaks, and she has a different voice. “So, who is brave tonight?” You nearly look for Walt's mustache.`,
      c: { t: "“One question first,” says Alma in her own voice. “Since when have you known it?”", o: [
        { l: "“Since the light in the last carriage”", mk: "carlamp", r: "“Then you have kept it to yourself for a very long time,” says Alma. “There is nothing harder at a table.”" },
        { l: "“Since the 3 burned fingers”", mk: "carfingers", r: "She looks at her right hand. “I always held the lamp with it,” she says. “I thought that nobody looks at a hand when there is a light in it.”" },
        { l: "“Since the first ticket”", mk: "carticket", r: "“That is not true,” says Alma. Then she looks at you for a while. “Or it is. With you I never know. I like that.”" },
        { l: "“I was not sure until just now”", mk: "carnow", r: "“Good,” says Alma. “Hardly anybody says that.”" }] },
      must: { k: "win", n: 1, flop: 1, quiet: 1, t: "Win a hand after the flop without showing your cards." }, aim: { k: "win", n: 1, air: 1, t: "Win a hand with a bluff after the flop: you bet with nothing, and everybody folds." },
      ev: [{ h: 6, who: "alma", t: "“What did she put in?” you ask. “A piece of paper with her name on it,” says Alma. “Whoever won it could have told the newspaper what they wanted.” She sorts her chips. “In the end the newspaper did it without the paper.”" }, { h: 11, who: "alma", t: "“Why did you keep the deck?” you ask. “I wanted to burn it,” says Alma. “I already had the match in my hand. Then I thought: when it is gone, it never happened. And then I have lost 5 friends for nothing.”" }],
      w: "“You tell a good story,” says Alma. Outside, in the middle of nothing, somebody is swinging a light. She takes her lamp from the floor and swings it back, 3 times, and does not even look up from the cards. “He has never asked who I am,” she says. “I have always liked that about him.”",
      l: "“You tell the truth too often,” says Alma, and for a moment it is exactly Vera. Outside, in the middle of nothing, somebody is swinging a light. She takes her lamp from the floor and swings it back, 3 times. “He has never asked who I am,” she says. “I have always liked that about him.”" },
    { t: "The 6th chair", by: "alma", ...chair("walt", 19, "“3 people have already paid,” says Alma. “Walt has a pair of kings. And he has not said anything for 2 hours.”", "Dark. Only the wheels. Then it is light again. “Fold,” says Alma. “He knew it, too. But when Walt is quiet for too long, he is afraid that he is not there any more.” She takes the keys from the table and holds them for a moment. “A bar. For a pair of kings.”"),
      a: `Tonight a bunch of keys lies next to your chips. It is only the one for the toilets in the train, but Alma has put it down as if it was very heavy. “He put his keys next to the chips,” she says. “From then on he could not hear anything any more.”
She deals. “I have 2 aces, darling,” she says over the rim of a glass that is not there. It is Vera, even the eyebrow. The next moment she is Joy and offers you peanuts.
You look at your cards. A king and a queen. You have had these 2 before.`,
      must: { k: "often", n: 3, raise: 1, t: "Be as loud as Walt: come in with a raise in 3 hands." }, aim: { k: "net", n: 10, t: "And still be ahead by 10 chips at the end." },
      ev: [{ h: 6, who: "alma", t: "“He gets on every Friday,” says Alma. You know who she means. “He fetches his things from the other town, one suitcase each time. He says that he can only carry one.” She shuffles twice. “They are very small suitcases.”" }, { h: 11, who: "alma", t: "“Do they talk about it?” you ask. “She has asked him if he wants more soup,” says Alma. “He has said yes.” She looks at her cards. “With those 2 that is nearly the same.”" }],
      w: "“It is possible, then,” says Alma. “Loud, and still with your ears open. I tried to teach him that for 9 years.” She hangs the keys back on their hook. “In the end I wrote it on a beer mat. He has never turned it over.”",
      l: "“You were too polite for this chair,” says Alma. “On this one you have to spill something.” She hangs the keys back on their hook. “I tried to teach him for 9 years to be loud and still keep his ears open. In the end I wrote it on a beer mat. He has never turned it over.”" },
    { t: "The 2nd chair", by: "alma", ...chair("cleo", 21, "“Walt has put in everything, and Magnus, too,” says Alma. “Cleo needs one more card. A spade or a 10.” She waits. “It is 370 chips. She works it out in her head. She was always very fast.”", "It is dark, and somebody is counting quietly. Then it is light again. “12 cards help her,” says Alma, “and at this price 11 are enough. I have worked it out 1,000 times. The price was right.” She pushes the chips back to you. “Only it was the money of her sister. There is no line for that in the calculation.”"),
      a: `“Tonight you do not have to pretend anything,” says Alma. “She did not, either. She sat there, counted, and was right.”
The chips on the 2nd chair are in neat little towers, and next to them lies an envelope that has been opened and closed many times. “Her sister wanted to open a dance school,” says Alma. “Cleo only wanted to look after the money for one evening.”
She deals. For Magnus she takes off a pair of glasses that she does not wear, and cleans them. You begin to laugh, and then you see your cards.`,
      must: { k: "clean", n: 80, t: "Decide at least 80% like the coach." }, aim: { k: "guess", n: 2, t: "Say what 2 of them are up to, and be right. They play as they did 23 years ago." },
      ev: [{ h: 6, who: "alma", t: "“She was my best student,” says Alma. “She always wanted to know why. Why now, why so much, why him. After that night she stopped asking.” She looks out into the dark. “Magnus thinks that she knew nothing. I think that she did not want to know it.”" }, { h: 11, who: "alma", t: "“Why the numbers?” you ask. “So that it stays in the right order,” says Alma. “People tell a story for 23 years, and in the end nobody knows any more who was first. Cards do not do that. If you write it on them.”" }],
      w: "“Clean,” says Alma and takes the envelope from the table. It is empty. “The school has existed for 22 years. I went there once, as a beginner. Nobody recognized me.” She gets up and does 4 steps between the chairs, with the train, and against it. They are very good steps.",
      l: "“You were thinking of the envelope,” says Alma. “So was she.” It is empty. “The school has existed for 22 years. I went there once, as a beginner. Nobody recognized me.” She gets up and does 4 steps between the chairs, with the train, and against it. They are very good steps." },
    { t: "The first chair", by: "alma", ...chair("magnus", 20, "“3 kings,” says Alma. “He has been holding them since the flop and has not said a word. Walt has just put in everything. Now look at your hands.” Your hands are perfectly calm. “His were, too,” she says.", "The lamp goes out, and it stays out for a little longer than usual. “All-in,” says Alma. “Of course. I have looked for his mistake for years, and there is none.” Then it is light again. “He did everything right. He would have lost his shop all the same. People do not like to hear that. I usually tell them something about patience.”"),
      a: `“This is the worst one,” says Alma. “Not for him. For me.”
There is a pocket watch on the 1st chair. It ticks so loudly that you want to whisper. “His shop,” she says. “40 clocks, and he had wound every one of them that morning. He told us so. He wanted us to know that they would go on for another week, no matter who they belonged to.”
She deals, with a little cough before every raise. That is Walt when he has nothing. You have never noticed it.
You get 2 kings, and then a 3rd one falls on the table.`,
      must: { k: "top", n: 3, t: "Be one of the first 3 at the end." }, aim: { k: "win", n: 2, quiet: 1, t: "Win 2 pots that nobody wants: you bet, and everybody folds." },
      ev: [{ h: 6, who: "alma", t: "“You know the next card,” says Alma. “On the last Saturday I always go up there at noon, before the others. I pay, I dust 6 chairs, and I leave that card alone. For 22 years.” She shuffles. “Last year I turned it over and wrote the 20 on it. I have not slept well since then.”" }, { h: 11, who: "alma", t: "“What is so bad about an ace of clubs?” you ask. “Nothing,” says Alma. “For Magnus it would have been wonderful. 3 kings and 2 aces. That wins against everybody.” She looks at the chair next to hers. “Against nearly everybody.”" }],
      w: "“You bend down for the small ones,” says Alma. “That is right. The big ones come by themselves, or they do not.” The pocket watch has stopped. She shakes it, holds it to her ear and puts it back into her jacket. “It never lasts longer than one night,” she says. “But I like to wind it.”",
      l: "“You were waiting for 3 more kings,” says Alma. “They hardly ever come back.” The pocket watch has stopped. She shakes it, holds it to her ear and puts it back into her jacket. “It never lasts longer than one night,” she says. “But I like to wind it.”" },
    { t: "The 5th chair", by: "alma", ...chair("alma", 23, "“And now the same thing once more, but only as a card player,” says Alma. “Forget who they are.”", "The lamp goes out. “In the book it says call,” says Alma in the dark. “I have looked it up.” Then it is light again, and she has 3 fingers on the bulb. She does not notice it. “The book does not know that you like them,” she says. Then she carries one chair to the wall. “Vera always left first,” she says.", { hints: 2, gone: ["vera", 1] }),
      a: `Tonight Alma gets up and pulls out her own chair for you. “I will play the other 5,” she says. “I have never seen it from over there.”
Your chair stands at the wall, right under the lamp. You could reach it without getting up.
The ace of hearts and the 9 of hearts. Everybody has put in everything, and all the cards are open, only yours are not. In front of the 4th chair lies the ace of hearts, too. You look at it, and then you look at yours.
“4 minutes,” says Alma.`,
      c: { t: "“So,” says Alma. “Somebody has asked you this before, on a postcard.{bridgesshow? You said that you would show it.|}{bridgesfold? You said that you would fold.|} What do you do?”", o: [
        { l: "“I show my ace”", mk: "carshow", r: "“Then everybody knows it,” says Alma. “A boy loses his house, and 5 people lose a friend. But it would have been the truth. That was my first minute.”" },
        { l: "“I fold and say nothing”", mk: "carfold", r: "“Then 4 people lose everything, and only you know that it was not fair,” says Alma. “And next year you pass them the salt. That was my 2nd minute.”" },
        { l: "“I turn off the light”", mk: "cardark", r: "“That comes after the 3rd minute,” says Alma. “It is not a good answer. It was only the one that I could reach from that chair.”" },
        { l: "“I ask Joy to come outside with me”", mk: "carask", r: "It is quiet for so long that 2 stations go by. “23 years,” says Alma then, “and it has never crossed my mind.” She shakes her head. “I was always good at cards. Talking is something completely different.”" }] },
      must: { k: "all", t: "See to it that nobody loses all their chips tonight, not even you." }, aim: { k: "win", n: 1, trap: 1, t: "Win a hand in which you check with a pair or better first." },
      ev: [{ h: 6, who: "alma", t: "“Where did you want to go?” you ask. “To the next station,” says Alma. “There somebody asked me if this train goes any further. I said yes. He believed me.” She smooths her sleeve. “I have said it every night since then.”" }, { h: 11, who: "alma", t: "“Why did you never write to her?” Alma opens the drawer under the table. It is full of envelopes, and all of them have the same name on them, and none has a stamp. “What do you write?” she says. “I know it, and it does not matter? That is exactly what she is afraid of.”" }],
      w: "When it is over, everybody still has chips. Alma goes around the table and touches every pile with one finger, as if she was counting children after a trip. “Look at that,” she says. “It is possible.” Then she sits down on her chair again, and you see that she puts her left foot on the bar.",
      l: "One of the piles is gone. Alma looks at the empty place for a while. “Yes,” she says. “That is how it goes when you only play cards.” She pushes a few chips over there from another pile, very quickly, like somebody who has done that before. Then she sits down on her chair again, and puts her left foot on the bar." }
  ],
  match: { t: "The light is on", f: ["duel", 2000, 8], a: `4 of the chairs stand at the wall now. “Without them,” says Alma. “Only you and I.”
She gets up and reaches for the lamp. For a moment you hold your breath. She only pulls it down a little, so that it shines on both of you.
“It stays on,” says Alma. “No matter who loses.”
She counts out the chips, 2,000 for everybody, and she does not have to look at them. “If you win, the ace of spades is yours.”
“And if you win?”
“Then I have had a nice evening,” says Alma. “In here I have not had many of those.”`,
    w: "She has checked, and she has called, and you did not believe her. For the first time since you have known her, Alma has to laugh. It is a loud laugh, much too loud for a train at night, and somewhere in the front a compartment door opens. “Tickets, please,” she calls, and laughs even more.",
    l: "“I have checked 3 times,” says Alma. “What did you think?” “That you have nothing.” “That is what everybody thinks when somebody is quiet,” she says. She does not say it unkindly. She pushes the chips together in the middle. “We still have a long way to go. Once more.”" }
});
})(typeof self !== "undefined" ? self : this);
