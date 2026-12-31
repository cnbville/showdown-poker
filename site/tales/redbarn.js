/* Red Barn, the 9 of clubs: a season among people who cannot wait. What the parts of a place mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "redbarn", name: "Red Barn", at: "at the red barn", color: "#8f2f33", color2: "#5a4a22", shape: "season", after: 4, mid: 5, hints: 4, eyes: .85, f: ["night", 24], lesson: "adv-check-raise", clean: 82,
  line: "A mare that takes her time, and an envelope for somebody else.", skill: "Wait with a good hand until they run into it",
  how: "The people here cannot stand it when nobody bets. So with a very good hand you do not have to do anything. Check, and let them put the chips in for you. When they have bet, raise, or call and wait for the next bet. That only works against somebody who bets by themselves, and only with a hand that does not have to be afraid of the next card. With a middling hand you bet as always.",
  card: ["9c", 24, "What you hear when nobody talks", `Juno takes the card out from behind the photo of a horse.
“A year later she stood at the fence,” she says. “She asked if the boy had got his envelope. I said: it is in the drawer. She could see my new roof from where she stood. She did not say anything. She only waited. I have never heard anything that loud.”
She looks at the card. “So I told her everything. She gave me this and said: now you know how it works. If you wait long enough, people come to you by themselves.”`],
  who: ["anton", "liv", "baldwin", "cora", "juno"],
  people: {
    anton: { name: "Anton", he: "he", style: "lag", own: { bold: 1.2, big: 1.25 }, ploys: { rush: .9 }, next: ["over", "revenge", "barrel"], temper: .4, who: "52, puts new shoes on horses. He has been kicked 11 times, and he can tell you by whom.",
      habit: "Anton strikes while the iron is hot. When everybody checks, he bets, and he bets a lot.", beat: "Check your good hands to him. He pays for them before you have to ask.", first: "Do not stand behind that one. And do not stand behind me.", up: "That was number 12.", down: "You have to hit it while it is red.", seen: "Cold iron! You have sold me cold iron.", ok: "I have made you a horseshoe. It is a bit small. It is for the door, not for you.",
      face: { skin: "#c98d66", hair: ["#2b211c", "bald"], top: ["#4a4038", "tee"], beard: "full", mouth: "grin", jaw: "wide", stubble: 1, back: "#3f2420" } },
    liv: { name: "Liv", he: "she", style: "station", own: { glue: 1.3, bold: .8 }, ploys: { tell: .85 }, next: ["clock", "lead", "truth"], temper: .2, who: "17. She came for one weekend in March and has been sleeping in the hay ever since. Nobody has asked her about it.",
      habit: "Liv does not let go of anything that she has once taken in her hand. A pair is enough for her.", beat: "Bet your good hands by yourself, she will not do it for you. And do not bluff her.", first: "Can you whisper? She does not like it when it is loud.", up: "It is all right. I did not need them. I mean, I did.", down: "I just had the feeling that I should stay.", seen: "I nearly believed you. I believe nearly everybody.", ok: "You can use my blanket. The one that smells less.",
      face: { skin: "#f0cbb0", hair: ["#b06a34", "tail"], top: ["#5b7a3d", "check"], mouth: "smile", cheeks: 1, back: "#3f2420" } },
    baldwin: { name: "Baldwin", he: "he", style: "lag", own: { bold: 1.35, glue: 1.2 }, ploys: { resteal: .85 }, next: ["advert", "hunter", "actor"], temper: .5, who: "70, has bet on every horse that ever left this barn. 2 of them have won, on days when he was ill.",
      habit: "Baldwin bets on everything that moves. When 2 people have checked, he is sure that it is his turn to be lucky.", beat: "Call him with a middling hand, and wait with a good one. He bluffs more often than he can afford.", first: "10 chips that you will like it here.", up: "Second place. I am used to that.", down: "I knew it. For once in my life I knew it!", seen: "And I had a feeling. I always have a feeling.", ok: "I have put something on you. You are my 3rd winner.",
      face: { skin: "#e3ab88", hair: ["#d8d6d1", "crown"], top: ["#7a5a2a", "braces"], hat: "#7a5a2a", beard: "tash", age: 2, mouth: "grin", brow: "up", back: "#3f2420" } },
    cora: { name: "Cora", he: "she", style: "lag", own: { bold: 1.1, sly: .6 }, mind: 1, ploys: { squeeze: .85 }, next: ["over", "needle", "study"], temper: .2, who: "48. She used to ride races, until she lost the biggest one by half a length.",
      habit: "Cora starts too early. She bets the flop with nearly everything, and then she runs out of breath.", beat: "Call her on the flop. On the turn she often gives up, and then it is your turn.", first: "Is that how you sit? With a horse you would be on the ground by now.", up: "Half a length. It is always half a length.", down: "And over the line.", seen: "You never had a horse under you. That was only dust!", ok: "I will let you ride the brown one. He has patience with people.",
      face: { skin: "#a8683f", hair: ["#1d1512", "crop"], top: ["#c0392f", "high"], mouth: "flat", brow: "down", jaw: "long", earring: "#e6b84a", back: "#3f2420" } },
    juno: { name: "Juno", he: "she", style: "tag", mind: 1, own: { sly: 1.5 }, ploys: { checkraise: .8 }, next: ["trap", "delay", "float"], temper: 0, who: "60, breeds horses. She can stand at a fence for 2 hours, and in the end the horse comes to her.",
      habit: "Juno checks her best hands. When you bet, she raises.", beat: "When she checks and then raises, let go of one pair. When she bets by herself, she only has something middling.", first: "Sit down over there. Slowly. Everything slowly here.", up: "Good. You did not run after it.", down: "You have to let them come. You came.", seen: "I was waiting for nothing. That happens to me as well.", ok: "The gate is open for you. Close it behind you, though.",
      face: { skin: "#d9a07a", hair: ["#9a958f", "tail"], top: ["#3b4a5c", "jacket"], age: 1, mouth: "flat", jaw: "long", back: "#3f2420" } }
  },
  a: `There is no town here, only a platform between 2 fields, and at the end of the path a red barn as big as a church. Inside it is dark and warm, and it smells of hay. In a stall under a lamp stands a mare that is as round as a barrel. In front of it 5 people sit on bales of straw around a sixth bale, and all of them whisper.
“Shh,” says a woman with a gray braid. “We are waiting.”
“For what?” you whisper.
“For the foal,” says a girl with straw in her hair. “It can come at any moment.”
“It has been coming at any moment for a week,” says an old man and deals.`,
  b: `The foal stands on 4 legs that all want to go somewhere else. Liv has slept for 2 hours, and {livhome?somebody has come for her in a small blue car. They stand next to each other at the stall and do not say much. It looks like a good start.|she is on the phone in Juno's kitchen. She has not said anything yet. But she has dialed the whole number.}
Juno walks you to the platform. She gives you the letter. She has put it into the notebook, so that it does not get bent. “You get around,” she says. “He must be 38 by now.”
The conductor looks at your ticket, and then at the envelope in your hand. She looks at it for so long that the driver whistles.
“Take good care of that one,” she says. “It is late already.”`,
  parts: [
    { t: "Shh", rule: { hints: 2 }, a: `“The rules of the barn,” whispers Juno. “No shouting. No running. Nobody hits the table.” That is hard for Anton. He puts shoes on horses, and hitting things is his job.
He deals as quietly as he can. Then he bets, and he pushes his chips over the straw as if they were asleep.
“And the coach?” you whisper. “Twice,” whispers Juno. “And very quietly.”`,
      aim: { k: "win", n: 1, trap: 1, t: "Check a pair or better after the flop, and win that hand." },
      ev: [{ h: 7, who: "liv", t: "The mare sighs. Everybody holds their breath. The mare goes on chewing." }, { h: 16, who: "baldwin", t: "“10 chips that it comes tonight,” whispers Baldwin. He has whispered that every night for a week." }],
      w: "“You do not say anything, and then you have everything,” whispers Anton. He wants to hit the table and hits his knee. The mare looks over, and she looks a little disappointed.",
      l: "Anton has won, and he has to go outside for a moment to shout. You can hear him from the other side of the field. The mare goes on chewing." },
    { t: "Nobody looks", a: `“She will not do it as long as somebody is looking,” says Liv. “I have read that. They wait until they are alone.” So tonight all of you sit with your backs to the mare, 6 people in a row like birds on a wire, and the bale with the cards lies in front of you.
Everybody hears something. Nobody is allowed to turn around.
“How do you know so much about waiting?” you ask Liv. “I am good at it,” she says. “I have been doing it since March.”`,
      aim: { k: "few", n: 7, t: "Put chips in by yourself in no more than 7 hands, and do not lose any in the end." },
      ev: [{ h: 9, who: "cora", t: "Something rustles behind you. “I am only looking at my cards,” says Cora. She looks at them in a very small mirror." }, { h: 18, who: "liv", t: "“Does nobody look for you?” you ask. “I don't know,” says Liv. “I have not looked.”" }],
      w: "At midnight Juno allows everybody to turn around. The mare stands right behind Liv, with her head over the door, and has been reading her cards the whole time.",
      l: "At midnight Juno allows everybody to turn around. The mare stands right behind you, with her head over the door. “She has seen your cards,” says Liv. “She has shaken her head once, but I was not allowed to say it.”" },
    { t: "The list on the door", rule: { jar: 1 }, a: `On the barn door hangs a list with all days of the month. Next to each day stands a name. Whoever has the right day gets the jar.
“I have Thursday,” says Baldwin. “I have had every Thursday since 1st of the month.” It is Thursday. He has put on a clean shirt.
“From every pot 1 chip goes into the jar,” says Juno, “and tonight whoever wins the last hand gets what is in it. Otherwise Baldwin cannot sleep.”`,
      aim: { k: "win", n: 2, catch: 1, t: "Call or raise a bluff and win the hand, 2 times." },
      ev: [{ h: 8, who: "baldwin", t: "“A bet is a kind of hope,” says Baldwin. “Only you have to pay for it in advance.” He bets." }, { h: 17, who: "anton", t: "“And if it comes on a Wednesday?” asks Anton. Baldwin looks at him as if he had said something about his family." }],
      w: "It is midnight, and it is Friday. Baldwin takes off the clean shirt and folds it. “You knew that I had nothing,” he says to you. “How?” “You were happy,” you say. He thinks about it all the way home.",
      l: "It is midnight, and it is Friday. Baldwin takes off the clean shirt and folds it. He has won against you, and he does not even mind that the mare is still standing there. “It is going to be a Thursday,” he says. “I can wait.”" },
    { t: "Half a length", rule: { late: 1 }, a: `“21 years ago,” says Cora, “I was in front. The whole last turn. There were 30,000 people. And I thought: now. And I let her go.” She looks at her hands. “It was 50 yards too early. On the last yards she had nothing left. I have heard them come from behind. You hear that before you see it.”
Nobody whispers. Not even the mare chews.
“That is why you do not go first,” says Juno. “Even if you can.” In the last 5 hands the blinds are twice as high tonight. That is the last turn.`,
      aim: { k: "win", n: 2, from: 20, t: "Win 2 of the last 5 hands." },
      ev: [{ h: 10, who: "cora", t: "Cora bets on the flop, fast and a lot. On the turn she takes her hand back. “You see?” she says. “I still do it.”" }, { h: 19, who: "juno", t: "“Now,” says Juno. She means the blinds." }],
      w: "“You sat in the last place until the turn,” says Cora, “and then you came past on the outside.” She gives you her hand. It is as hard as wood. “That is how it is done. I could have used you.”",
      l: "“Over the line,” says Cora. She has waited this time, you could see how much it cost her. She does not smile. But she walks around the barn once, all alone, like a lap of honor." },
    { t: "An aunt", rule: { secret: ["juno"] }, a: `“This barn was sold once,” says Juno. She tells it while she brushes the mare. “23 years ago. The bank had a buyer, he wanted to build a parking lot. Then an aunt of mine died and left me some money, and I bought it back. On the last day, at 10 minutes to 5.”
Everybody nods. They know the story. It is a good one.
“What was she called, your aunt?” asks Liv.
Juno goes on brushing, always in the same place. “She was a distant one,” she says.`,
      aim: { k: "lay", n: 1, least: 2, t: "Fold a pair or better that is beaten." },
      ev: [{ h: 8, who: "juno", t: "Juno checks and waits. She waits so well that you hear the lamp." }, { h: 18, who: "liv", t: "“My aunt is called Renate,” says Liv. “She has a small blue car.” It is the first thing that she has ever said about home." }],
      w: "“You did not run after it,” says Juno. She holds out a piece of carrot to you, on her flat hand, and only then she notices what she is doing. Both of you laugh. She has not told you anything about the aunt.",
      l: "“I was standing still, and you came,” says Juno. “It is nothing to be ashamed of. Horses do it, too, and they are much bigger than you.” Then she goes on brushing, always in the same place." },
    { t: "10 past 2", a: `Anton has torn out a rotten board behind the stall. In the gap was a nest, and in the nest, between straw and feathers, lay a school notebook. On every page stand the names of horses, in small neat letters, and next to each of them a time. It is always the same one: 10 past 2.
“I know that,” says Anton slowly. “There was a boy here for a summer, 15 or so. He took the time of the horses with a toy watch. I told him: that thing does not even run. He said that it was right 2 times a day, and that he only had to know when.”
Juno has dropped the brush.`,
      aim: { k: "win", n: 1, cr: 1, t: "Check and then raise on the same street, and win that hand." },
      ev: [{ h: 6, who: "anton", t: "“What was his name?” asks Liv. Anton looks at Juno. Juno looks at the notebook. “I have to get water,” she says. The bucket is full." }, { h: 15, who: "cora", t: "“He always knew who would be second,” says Cora. “Nobody cares who is second. He did.”" }],
      w: "“10 past 2,” reads Liv, and turns the page. “10 past 2. 10 past 2.” “Yes,” says Juno. “With him it always was.” Anton has lost, and tonight he does not even go outside to shout.",
      l: "“Got you,” says Anton, but he does not shout. “10 past 2,” reads Liv, and turns the page. “10 past 2. 10 past 2.” “Yes,” says Juno. “With him it always was.”" },
    { t: "False alarm", rule: { gone: ["juno", 14] }, a: `Liv sits at the table and does not look at her cards. “When somebody has gone away,” she says, “and it was not even for a good reason, only because of a stupid word. How long do you think they wait?”
“Who?” asks Anton. Cora kicks him. That makes 12.`,
      c: { t: "Liv looks at you, not at the others.", o: [{ l: "“Longer than you think,” you say", mk: "livhome", r: "Liv pulls a piece of straw out of her hair, and then another one. There is a lot of it. “They have one of those old telephones,” she says. “You can hear it in the whole house.” Then she picks up her cards." }, { l: "“Do you want to tell us about it?” you ask", r: "“No,” says Liv. And after 3 hands: “It was about a bicycle.” Nobody laughs. It is always about a bicycle." }] },
      aim: { k: "row", n: 18, t: "Make 18 decisions in a row without a mistake." },
      ev: [{ h: 14, who: "juno", t: "The mare lies down. Everybody jumps up, bales fall over, Baldwin looks for his clean shirt. Juno runs for hot water. The mare rolls to the left, rolls to the right, and gets up again. She only had an itch." }, { h: 20, who: "liv", t: "“She does not do it on purpose,” says Liv. “She does not know herself when it is time.”" }],
      w: "Liv pays you your chips one by one. “If I called,” she says, “I would not have to say anything, right? I could just let it ring.” “They would know,” you say. “Yes,” says Liv. “That is the problem.”",
      l: "Liv has won, and she is a little frightened by it. “I just stayed,” she says. “I did not think that it would work.” She looks at the telephone on the wall for a moment, and then away." },
    { t: "The longest bet", rule: { bonus: { card: "73", pay: 5 } }, a: `“I will tell you my longest bet,” says Baldwin. “Juno says that the boy with the notebook is not coming back. I say that he is. Every year on the 1st of May we settle up. One chip.” He shows you a glass with chips on the shelf. It is Juno's glass. “I have lost 22 times. In May it will be 23.”
“Why do you go on?” asks Liv.
“Because I owe him one,” says Baldwin. “He won it from me on his last day. Nobody goes away for good and leaves a chip lying around.”
Tonight he wants a lucky hand. Whoever wins with a 7 and a 3 gets 5 chips from everybody.`,
      aim: { k: "take", who: "baldwin", n: 40, t: "Win 40 chips from Baldwin, all hands together." },
      ev: [{ h: 9, who: "baldwin", t: "“7 and 3,” says Baldwin. “7th horse in the 3rd race. She came in last. But how she came in!”" }, { h: 18, who: "juno", t: "“I would like to lose that bet,” says Juno. It is so quiet that nobody knows if they were supposed to hear it." }],
      w: "Baldwin gives you the chips and keeps one back. “That one is not mine,” he says. “I am only looking after it.” He opens the notebook where it falls open. “10 past 2,” he reads. “I am sure that it was a good time.”",
      l: "“I won,” says Baldwin. He says it 3 times, each time a little louder, until the mare puts her ears back. Then he takes one of your chips and puts it into Juno's glass. “An advance,” he says." },
    { t: "For Jack", rule: { mute: 1 }, a: `Tonight Juno puts a brown envelope between the cards. It has been opened, very carefully, with a knife. “For Jack,” it says on the front. “At the red barn.”
“There was no aunt,” says Juno. “He had run away from home. He stayed for a summer, and in fall he was gone, from one day to the next. This came in spring. I waited a year for him. Then the bank came, and I opened it.” She puts her finger on it. “I took the money. There is a letter, too. I have never read it. I have put everything back since then, a bit every year. Since April it is all there.”
Nobody says anything. Nobody plays loudly tonight, and the coach is silent, too, until the end.`,
      c: { t: "“You can say it,” says Juno. “Everybody thinks it.”", o: [{ l: "“You have kept it for him,” you say", r: "“I have spent it first,” says Juno. “And then I have kept it.” But she sits down, and she has not sat down all evening." }, { l: "“Somebody has to find him,” you say", r: "“With what?” asks Juno. “A name, and a notebook in which it is always 10 past 2?” She looks at you, and you see that she has already had an idea." }] },
      aim: { k: "wrong", n: 3, t: "Make no more than 3 mistakes." },
      ev: [{ h: 8, who: "cora", t: "“I taught him to ride,” says Cora. “He never wanted to be first. He wanted to know how long the others needed.”" }, { h: 17, who: "baldwin", t: "“Who sends a boy so much money?” asks Baldwin. “Somebody from the railway,” says Juno. “It had their stamp on it.”" }],
      w: "“We could have asked,” says Cora on the way out. “20 years ago. When she started with that aunt.” “I did not want her to have to lie even more,” says Anton. He closes the door so quietly that you do not hear it.",
      l: "Cora has won. She does not count the chips. “We could have asked,” she says on the way out. “20 years ago. When she started with that aunt.” Anton closes the door so quietly that you do not hear it." },
    { t: "Thursday", a: `It is Thursday, and it is raining. Baldwin has his clean shirt on. Liv has not slept. The mare walks in a circle, stands still, and walks in the other direction.
“Now nobody runs after her,” says Juno. “We sit here. We play. If she needs us, she will come.” You see that her hands are shaking when she deals.
It is the last evening, and it counts double. It is against the woman who can wait better than anybody else.`,
      aim: { k: "win", n: 1, over: "juno", t: "Win a hand in which Juno has bet or raised." },
      ev: [{ h: 8, who: "liv", t: "“Her tail is up,” whispers Liv. Juno does not turn around. “I raise,” says Juno." }, { h: 15, who: "anton", t: "Anton has rolled up his sleeves, 11 kicks or not. Baldwin holds the lamp. It is 10 minutes to midnight." }, { h: 22, who: "liv", t: "There are 2 front feet, and a nose on top of them. And then, all at once, as if it had only waited for somebody to stop counting, there is a horse. It is 3 minutes to midnight. “Thursday!” whispers Baldwin. He whispers it so loudly that they can hear it in Foxglove." }],
      w: "The foal has a white spot on its forehead that looks like nothing at all. “You waited,” says Juno to you when everybody is drinking coffee out of buckets. “I raised, and you did not move. You looked at her, and you let me come.”",
      l: "The foal has a white spot on its forehead that looks like nothing at all. “You bet when I wanted you to,” says Juno when everybody is drinking coffee out of buckets. “But when she was lying there, you stood still. That is the harder part.”" }
  ],
  match: { t: "At the fence", f: ["duel", 2000, 8], a: `The others are asleep in the straw, one next to the other. Baldwin has the jar in his arms. Juno and you sit on the fence behind the barn, and between you lies a board with cards on it. The rain has stopped.
“She gave me a card,” says Juno, “for something that I would rather have done better. I only give it to somebody who does not run after it.”
2,000 chips each, and the blinds go up every 8 hands. Whoever has everything wins. She checks and looks out at the field.`,
    w: "“I was standing here, and I thought that you were the horse,” says Juno and looks at her empty board. “It was the other way round.” She laughs, for the first time since you have known her, and in the barn somebody says “shh”.",
    l: "“You came running,” says Juno. She gives you a piece of carrot. This time she does it on purpose. “Try it again. The field is not going anywhere.”" }
});
})(typeof self !== "undefined" ? self : this);
