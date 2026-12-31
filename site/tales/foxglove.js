/* Foxglove, the 6 of clubs: a season against people who wait. What the parts of a place mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "foxglove", name: "Foxglove", at: "in Foxglove", color: "#7d3f66", color2: "#3f6a4a", shape: "season", after: 2, mid: 5, hints: 5, eyes: .8, f: ["night", 24], lesson: "odds-bluffs", clean: 82,
  line: "A quilt with a hole in it, and a station that is on no map.", skill: "Bluff people who wait",
  how: "People who wait for a good hand do not have one most of the time. They fold 2 out of 3 flops, and a bet of half the pot only has to work 1 time out of 3. So bet when they check. But when somebody who has waited all evening suddenly bets back, the waiting is over, and you should be gone.",
  card: ["6c", 3, "The dark blue patch", `Henny opens 6 stitches, not one more, and pulls a playing card out from behind the dark blue patch.
“She gave it to me when that first train had left,” she says. “Her hands were shaking. I asked her: and what if he had not stopped? Then I would have been a woman with a lamp in a field, she said. There are worse things.”
Henny threads her needle again. “I have thought about that for a long time. You can bluff when you can live with the other thing, too.”`],
  who: ["enno", "caspar", "philippa", "mathilde", "henny"],
  people: {
    enno: { name: "Enno", he: "he", style: "rock", own: { glue: .7, bold: .7 }, ploys: { delay: .85 }, next: ["stab", "actor", "limptrap"], temper: 0, who: "68, the doctor of Foxglove. He was a vet when he came here, and strictly speaking he still is.",
      habit: "Enno gives up a pair as soon as somebody bets a second time. He does not like to be wrong about serious things.", beat: "Bet on the flop, and bet once more on the turn.", first: "Sit down. Say ah. No, that was a joke. Say call or fold.", up: "You look very healthy tonight. I should have noticed that earlier.", down: "It only hurts for a moment. I tell that to the cows, too.", seen: "You had nothing at all? And I was going to prescribe something.", ok: "Come by at any time. Bring the dog, too.",
      face: { skin: "#e6b795", hair: ["#c9cbd0", "part"], top: ["#eef0f2", "open"], glasses: "half", beard: "goatee", age: 2, mouth: "smile", jaw: "long", back: "#4a2c40" } },
    caspar: { name: "Caspar", he: "he", style: "rock", own: { bold: .55, big: 1.28 }, ploys: { over: .85 }, next: ["sheriff", "checkraise", "tell"], temper: .2, who: "31, a shepherd. He can look at a gate for 4 hours, and then he can tell you what has changed.",
      habit: "Caspar waits for one very good hand, and then he bets much more than anybody else.", beat: "Take all the small pots. When he bets big, get out of the way.", first: "Evening.", up: "You were quicker. The sheep would like you.", down: "I waited.", seen: "Nothing in it. Like fog.", ok: "There is a bench up at the gate. It has room for 2.",
      face: { skin: "#cf9c78", hair: ["#4a3524", "messy"], top: ["#6d6a5f", "cardigan"], hat: "#5c574c", beard: "full", mouth: "flat", jaw: "wide", back: "#4a2c40" } },
    philippa: { name: "Philippa", he: "she", style: "lag", own: { bold: 1.15, glue: .9 }, ploys: { small: .85 }, next: ["rush", "squeeze", "clock"], temper: .3, who: "44, drives the bus twice a day, and she has never been late. She does not wait for anybody.",
      habit: "Philippa bets when nobody else has. She cannot stand a stop where nobody gets on.", beat: "Check your good hands to her. She does the work for you.", first: "Are you getting on or not? We leave in 1 minute.", up: "Fine. You drive tonight.", down: "Please keep your seats until the bus has stopped.", seen: "You were riding without a ticket!", ok: "Front seat, right behind me. It is yours.",
      face: { skin: "#b9805a", hair: ["#1f1715", "tail"], top: ["#c58a1d", "blazer"], earring: "#e8d18a", mouth: "grin", brow: "up", back: "#4a2c40" } },
    mathilde: { name: "Mathilde", he: "she", style: "tag", own: { bold: .75, sly: 1.7 }, ploys: { trap: .85 }, next: ["checkraise", "advert", "block"], temper: 0, who: "57, the teacher. Her school has 8 children and 4 other pupils.",
      habit: "Mathilde checks her best hands and waits until somebody else says something wrong.", beat: "When she checks and then raises, believe her. When she only checks, she gives you a free card.", first: "Good evening. Please sit up straight. The cards can see that.", up: "Very good. Write that down.", down: "Please read the question again next time.", seen: "I would have given you a point for the courage.", ok: "You may ring the bell tomorrow. Everybody wants to.",
      face: { skin: "#f0cbb0", hair: ["#8a4a2c", "knot"], top: ["#3d6d86", "vee"], glasses: "square", age: 1, mouth: "flat", brow: "up", back: "#4a2c40" } },
    henny: { name: "Henny", he: "she", style: "tag", mind: 1, own: { bold: 1.2 }, ploys: { float: .9 }, next: ["study", "hunter", "barrel"], temper: 0, who: "71, sews. She has sewn on every button in Foxglove at least once, and she sees when somebody pulls up a shoulder.",
      habit: "Henny notices when a story does not fit. If you bet on the flop and then stop, she takes the pot away from you.", beat: "Tell her one story from the beginning to the end, or do not begin with it.", first: "Mind the needle. And mind the chair, it has a needle, too.", up: "Neatly done. No thread hanging out anywhere.", down: "I saw the seam, my dear.", seen: "That one goes into the quilt.", ok: "Give me the coat. That button has been hanging by a thread since you came.",
      face: { skin: "#e9bfa0", hair: ["#e8e6e2", "knot"], top: ["#7d3f66", "cardigan"], glasses: "round", age: 2, mouth: "smile", jaw: "round", back: "#4a2c40" } }
  },
  a: `“Get off quickly,” says the conductor. “We do not stop here for long. Strictly speaking, we do not stop here at all.” Then you stand on a platform that is 5 steps long, next to a sign that somebody has painted by hand: FOXGLOVE.
There are 6 houses around a well. In one of them a lamp is on. 5 people sit around a quilt that is so big that the table under it has disappeared.
“Every patch is a bluff that somebody believed,” says the woman with the needle. “Not at cards. In life. There is still a hole in this corner. Do you have one for us?”`,
  b: `In the morning you look at the sign once more. The paint is still wet. Somebody has painted over the letters in the night, and under FOXGLOVE there is another word now, a little smaller: Officially.
The night train is 4 minutes late, and it stops for one minute. The conductor helps you up the steps. She looks at the sign for as long as the minute lasts.
“Strictly speaking,” she says, “we stop here now.”`,
  parts: [
    { t: "The white patch", a: `“White is from Enno's coat,” says Henny. “He has been our doctor for 30 years.”
“I am a vet,” says Enno. “On my first day here somebody had a fever and asked me if I was a doctor. I said yes. That was true, in a way. And then it was too late.” He looks at you over his glasses. “Nobody has died. Some of them have very shiny hair.”`,
      aim: { k: "win", n: 1, air: 1, t: "Win a hand with a bluff after the flop." },
      ev: [{ h: 9, who: "caspar", t: "Caspar has not said a word since you came in. Now he says: “Rain.” It takes another hour until it begins." }],
      w: "“I had a pair,” says Enno when the chips are counted. “But you looked so healthy.” Henny holds your sleeve against the hole in the quilt and shakes her head. “Too small for a patch,” she says. “But neatly done.”",
      l: "“You were honest all evening,” says Enno. “You do not have to be, not with me. I was waiting for a good hand, and you let me wait.” Henny looks at the hole in the quilt and says nothing." },
    { t: "The gray patch", a: `The gray patch comes from the coat of a scarecrow. “It stood at Caspar's window for a whole winter,” says Henny. “There was a burglar in the valley, and Caspar was up on the mountain with his sheep. The burglar came 3 times, and he left 3 times. In spring he sent a letter and apologized for staring.”
Caspar nods. He has a hat on, and he does not move. For a moment you are not sure which of the 2 is sitting here.`,
      aim: { k: "win", n: 3, pre: 1, quiet: 1, t: "Win 3 hands before the flop because everybody folds." },
      ev: [{ h: 13, who: "caspar", t: "“A sheep goes when the gate is open,” says Caspar. “Not when it is nearly open.” He folds a hand that he has looked at for a whole minute." }],
      w: "“3 times you took something while we were still waiting for better cards,” says Philippa. Caspar takes off his hat to you. There is another hat under it.",
      l: "“You waited, too,” says Caspar. For him that is a long speech. “6 people who wait. That is not a game. That is a bus stop.”" },
    { t: "The yellow patch", a: `The yellow patch comes from the seat of a bus. “The county wanted to take the bus away from us,” says Philippa, “because nobody ever rides in it. So I put jackets on 6 seats and talked to them while I drove. The man who came to count wrote down: 7.”
“She still talks to them,” says Mathilde.
“They are good listeners,” says Philippa. She deals fast, and she bets before the others have sorted their cards.`,
      aim: { k: "win", n: 1, trap: 1, over: "philippa", t: "Check a pair or better after the flop, and win that hand after Philippa has bet." },
      ev: [{ h: 7, who: "philippa", t: "“Is anybody else getting on?” asks Philippa when all of them have checked. She does not wait for the answer. She bets." }],
      w: "“You knew it all the time!” says Philippa. “You sat there like one of my jackets, and you had it all the time.” She is not angry. She looks as if she wanted to put you on seat 8.",
      l: "“When you have something, you make a noise at once,” says Philippa. “So I know when I have to brake. Sit still for once. I always drive on, you know.”" },
    { t: "12 pupils", a: `The striped patch comes from an apron. “A school needs 12 children, or it is closed,” says Mathilde. “We had 8. So the goats came to class for one day.”
“The inspector only looked in through the window,” says Enno. “He liked it that some of them were so quiet.”
“Their grades were better than you would think,” says Mathilde. She lays her cards down in a perfect row. “First you show people something true. After that they believe the rest.”`,
      aim: { k: "image", t: "Win with a good hand that they can see. After that, make everybody fold." },
      ev: [{ h: 10, who: "mathilde", t: "Mathilde looks at a goat that is looking in through the window. “Not now, Friedrich,” she says." }],
      w: "“Now I understand how you do it,” says Mathilde. “First 8 real children. Then the goats.” She writes something into a small book. You can see that it is a grade, but not which one.",
      l: "“You have it in the wrong order,” says Mathilde. “If the inspector sees the goats first, he counts the children, too.”" },
    { t: "Up to the chin", rule: { deep: 2 }, a: `A button on your coat hangs by a thread, and Henny sews it on while you play. She does not look at the needle. She looks at you.
“You pull up your shoulder when you are not telling the truth,” she says. “Only a little. But cloth talks, my dear.” Then she puts a blanket around you, up to the chin.
“Twice as many chips tonight,” she says to the others. “With more chips you can tell a longer story.”`,
      aim: { k: "win", n: 1, air: 2, t: "Win a hand with a bluff on the turn or on the river." },
      ev: [{ h: 12, who: "enno", t: "“The dark blue one in the middle,” you ask, “what was that?” It becomes quiet. “We never talk about that one,” says Enno. “It is still going on.”" }],
      w: "“That was a long one,” says Henny. She means the bluff and pulls the thread tight. “From the flop to the river, and no knot in it.” The button on your coat will be there longer than the coat.",
      l: "“You begin well,” says Henny, “and then you stop in the middle. Everybody notices a seam that stops in the middle.” But the button on your coat will be there longer than the coat." },
    { t: "White lace", a: `“The lace is from me,” says Henny. Nobody has asked. “He wanted to know if I would marry him, in front of everybody, at the fair. I said yes, so that they would stop laughing. I was going to tell him the next morning.”
She needs 3 stitches before she goes on. “But then he had made coffee.”
“How long ago was that?” you ask.
“47 years. He never found out. Now he has been gone for 3, and I still have not told him.”`,
      aim: { k: "few", n: 9, t: "Put chips in by yourself in no more than 9 hands, and do not lose any in the end." },
      ev: [{ h: 9, who: "henny", t: "“Was it a bluff, then?” asks Philippa. Henny thinks about it for a whole hand. “On the first day,” she says." }],
      w: "“You have waited like one of us tonight,” says Enno, “and you still have your chips.” Before you go, Henny shows you how the lace is sewn on. It is the only patch in the whole quilt with a double seam.",
      l: "“Tonight you could not wait,” says Enno. “It happens to the best of us. To me it happened with a horse.” Before you go, Henny shows you how the lace is sewn on. It is the only patch in the whole quilt with a double seam." },
    { t: "A letter from the railway", a: `Philippa has brought a letter. “We have found a station on our maps,” it says, “that is in none of our books. On Thursday we will send an inspector.”
It becomes so quiet that you can hear the well.
“The patch in the middle is from a uniform,” says Henny at last. “22 years ago a woman stood here in the field with a board, a can of paint and a lamp. We thought she was not well. Then the night train came, and she held up the lamp as if she had never done anything else. The driver stopped. He looked at the sign for a long time. He must have thought that he had driven past us for years.”`,
      aim: { k: "win", n: 1, bets: 3, t: "Bet on the flop, on the turn and on the river, and win that hand." },
      ev: [{ h: 6, who: "mathilde", t: "“Before that it was 11 miles to the next train,” says Mathilde. “In winter you did not go to a doctor. That is why we had a vet.”" }, { h: 15, who: "caspar", t: "“If they find out,” says Caspar, “it does not stop any more.” He bets everything that he has, and he does not look at his cards again." }],
      w: "“You went all the way with it,” says Caspar. “Flop, turn and river.” He looks out at the platform, which is 5 steps long. “She did, too. She painted the timetable as well.”",
      l: "“If you begin, you have to go on,” says Caspar. He looks out at the platform, which is 5 steps long. “She painted the timetable as well.”" },
    { t: "The rehearsal", rule: { play: { enno: { style: "station", own: { glue: 1.3 } }, caspar: { style: "station", own: { glue: 1.2 } }, mathilde: { style: "station", own: { glue: 1.2 } } } }, a: `The inspector comes tomorrow, so today they practice. Philippa blows a whistle. Enno gets off a train that is not there, kisses Mathilde, who is his aunt now, walks around the house, puts on another hat and gets off once more.
“Too fast,” says Caspar. “Somebody who arrives looks around first.”
In between they play. They throw in chips, and they look at the clock while they do it. Nobody can wait for a good hand tonight. Nobody even folds.`,
      aim: { k: "win", n: 3, show: 1, t: "Win 3 hands with your cards on the table." },
      ev: [{ h: 8, who: "enno", t: "“I need a different walk for every hat,” says Enno. He practices one with a limp. “That one is for the gentleman from the city.”" }, { h: 17, who: "philippa", t: "Friedrich the goat wears a scarf now. From a distance he could be somebody's uncle." }],
      w: "“You did not tell us one single story tonight,” says Henny, “because nobody was listening. That is also something that you have to notice.” In front of the house 23 hats lie in a row.",
      l: "“You can tell people a story,” says Henny, “or you can tell it to a wall. Tonight we were a wall.” In front of the house 23 hats lie in a row." },
    { t: "41 passengers", rule: { hints: 0 }, a: `The inspector is thin, and he has a notebook. He sits down on the bench and waits. When the night train comes, 41 people get off. They have 23 hats, 4 goats and a scarecrow.
“A lot of traffic,” says the inspector.
“It is Thursday,” says Henny.
He has time until the next train, and he would like to watch a little, if nobody minds. Nobody minds. Nobody breathes, either. He sits down right behind you, so you cannot ask the coach for anything.`,
      aim: { k: "win", n: 5, quiet: 1, t: "Win 5 hands because everybody folds." },
      ev: [{ h: 6, who: "mathilde", t: "“The lady over there,” says the inspector to Mathilde, “was also the gentleman with the mustache.” “They are twins,” says Mathilde." }, { h: 14, who: "enno", t: "Every time somebody folds, the inspector says “interesting” and writes something down. Enno has begun to sweat. It is because of the 4 coats." }],
      w: "The night train comes back. The conductor leans out of the door, sees the inspector and puts 2 fingers to her cap. “Foxglove,” she calls. “One minute. As always.” The inspector looks at her, at the sign, at the goats, and last of all at you and your chips. Then he crosses something out in his notebook. “As always,” he says and gets on.",
      l: "The night train comes back. The conductor leans out of the door, sees the inspector and puts 2 fingers to her cap. “Foxglove,” she calls. “One minute. As always.” The inspector looks at her, at the sign and at the goats for a long time. Then he crosses something out in his notebook. “As always,” he says and gets on. Enno has to sit down." },
    { t: "The last patch", a: `There is still the hole in the corner. “It has to be from you,” says Henny. “You were one of the 41. But we do not want to hear about that one. We know it. You have made somebody believe something before, in your life. You do not have to say what it was. The cloth is enough.”
You think about it for a while. Then you cut a piece out of the lining of your coat.
It is the last evening, and it counts double.`,
      aim: { k: "win", n: 2, air: 1, t: "Win 2 hands with a bluff after the flop." },
      ev: [{ h: 10, who: "caspar", t: "“I sold somebody a sheep once,” says Caspar suddenly. “It was a dog.” Everybody looks at him. “He was happy with it,” says Caspar." }, { h: 18, who: "henny", t: "Henny has finished sewing. She runs her hand over the quilt once. There is no hole in it any more, and for the first time since you came, she puts the needle down." }],
      w: "“2 of them,” says Henny, “and I only saw one.” She pulls the quilt off the table and holds it up against the lamp. Your patch is in the corner. It does not match the others at all. None of them match.",
      l: "“You do not need it any more tonight,” says Henny. She pulls the quilt off the table and holds it up against the lamp. Your patch is in the corner. It does not match the others at all. None of them match." }
  ],
  match: { t: "One minute, as always", f: ["duel", 2000, 8], a: `The others have gone home. Without the quilt it is a small table, with a burn in the middle from an iron.
“Did you see it when I held it up against the light?” asks Henny. “One of the patches is thicker than the others.” You have seen it.
“Whoever wants that one has to tell me a story that I believe, from the first word to the last.” She counts out 2,000 chips for each of you. The blinds go up every 8 hands. Whoever has everything wins.`,
    w: "“Hm,” says Henny. She looks at your cards, and then at your shoulder. “It did not move,” she says. “Not once.” She takes the small scissors, spreads the quilt over her knees and looks for the place in the middle.",
    l: "“The shoulder,” says Henny. She says it in a friendly way, as you would tell somebody that a shoelace is open. “Sit down again. I have time. I am 71, I have more time than all of you.”" }
});
})(typeof self !== "undefined" ? self : this);
