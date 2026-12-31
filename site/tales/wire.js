/* One Long, 2 Short, a stop without a card: a long valley with 5 houses and one telephone wire, on which every message changes a little from house to house. What the parts of a place mean is written in js/places.js.
   It is about who says something: the same raise means something else from everybody. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "wire", extra: 1, name: "One Long, 2 Short", at: "in the long valley", color: "#3f7396", color2: "#8a3b34", shape: "cups", after: 12, mid: 4, top: 2, hints: 5, eyes: .8, f: ["cup", 1500, 7], lesson: "rt-three-raises",
  line: "A valley, 5 houses and one telephone wire. Whatever is said at the top arrives at the bottom as something else.", skill: "Know who is saying it",
  how: "A raise is a sentence, and what it means depends on who says it. When the 3rd raise before the flop comes from somebody careful, it is aces, kings, queens or ace-king, and hardly ever anything else. When it comes from somebody wild, it can be jacks, an ace with a small card, or nothing at all. So don't look only at your own cards. Think of the last few times when this person did it. For the last call you mostly have to win 4 times out of 10. With queens you win nearly half of the time against somebody wild, and only 1 time out of 5 against somebody careful.",
  why: "The conductor has asked there by telephone, and she did not understand the answer. For this valley you should know people a little.", done: "At 10 it rings, and 6 receivers are picked up",
  chair: ["A ring of your own", `“Every house on the wire has a ring of its own,” says Sigrun. “Okke has one long one. Almut has 2 short ones. Bodo has 3 long ones, naturally.”
She opens her last notebook. Under the 5 names there is still a line free.
“But I don't have a house here,” you say.
“You don't need a house for it,” says Sigrun. “Only somebody who means you.”
One long, 2 short, she writes. Then she turns the crank, and up and down the valley the receivers are picked up. Nobody says anything. But you can hear that they are there.
{wirewhat?“WHAT?” calls Okke in the end. “WHAT?” you call back, and he laughs until Sigrun writes it down.|“GOOD EARS!” calls Okke in the end. “I said so right away!”}`],
  who: ["okke", "almut", "bodo", "sigrun", "halldor"],
  people: {
    okke: { name: "Okke", he: "he", style: "station", own: { glue: 1.1 }, ploys: { rush: .85 }, next: ["price", "stab", "semi"], temper: 0, who: "81, lives at the very bottom, next to the siren. He hears badly, and when he is not sure, he presses the button.",
      habit: "Okke often stays in because he has not quite understood what the others have said.", beat: "Don't bluff him, it does not arrive. When you have something, say it loudly, with a lot of chips.", first: "WHAT?", up: "I didn't hear that one coming.", down: "What do I have? Oh. That is good!", seen: "What did you have? NOTHING?", ok: "There is a cushion on the button now. For you I would take it off.",
      face: { skin: "#e9c3a4", hair: ["#e4e2dc", "crown"], top: ["#8a3b34", "vee"], glasses: "round", age: 2, mouth: "smile", cheeks: 1, back: "#2b3b47" } },
    almut: { name: "Almut", he: "she", style: "rock", own: {}, ploys: { liar: .85 }, next: ["visit", "guard", "delay"], temper: 0, who: "66, lives in the 2nd house. She never wants to worry anybody, so with her everything is only half as bad.",
      habit: "Almut plays carefully, and she apologizes when she wins.", beat: "She means well with everybody. Look at how many chips she puts in, that says more than she does.", first: "It is nothing bad. Sit down first.", up: "That does not matter at all, dear.", down: "Oh no. I am so sorry.", seen: "And I was already worried about you!", ok: "I have told everybody that you are doing fine. Is that true?",
      face: { skin: "#f1d2b8", hair: ["#c9b79a", "big"], top: ["#7d8fb3", "cardigan"], age: 1, mouth: "smile", brow: "up", cheeks: 1, back: "#2b3b47" } },
    bodo: { name: "Bodo", he: "he", style: "lag", own: { bold: 1.05 }, ploys: { over: .85 }, next: ["squeeze", "revenge", "suits"], temper: .3, who: "49, lives exactly in the middle. With him everything is the biggest, the worst or the last one ever.",
      habit: "Bodo plays nearly every hand, and each one as if it was the last hand in the world.", beat: "Divide everything by 2. Then wait for a good hand and let him talk.", first: "This is the most important evening of my LIFE!", up: "I am ruined. RUINED!", down: "The greatest hand that anybody has EVER seen!", seen: "Nobody has ever done anything worse to me!", ok: "You are my best friend. Since this morning.",
      face: { skin: "#dba27e", hair: ["#7a3c1e", "fringe"], top: ["#d99a2b", "open"], beard: "full", mouth: "grin", back: "#2b3b47" } },
    sigrun: { name: "Sigrun", he: "she", style: "tag", own: {}, ploys: { truth: .85 }, next: ["thin", "delay", "resteal"], temper: 0, who: "54, lives in the 4th house. She passes on everything, with the time, the temperature and what there was for lunch.",
      habit: "Sigrun plays exactly. She thinks out loud, and she leaves nothing out.", beat: "Let her finish talking. With her the important thing always comes last.", first: "It is 6:14, it is 41 degrees outside, and there were potatoes.", up: "Noted.", down: "I had already written that down.", seen: "For that I have to start a new page.", ok: "You have a column of your own with me now. There is nothing in it. That is a good thing.",
      face: { skin: "#e3b48f", hair: ["#5b4a3a", "tail"], glasses: "square", top: ["#4f6f52", "jacket"], mouth: "flat", back: "#2b3b47" } },
    halldor: { name: "Halldor", he: "he", style: "rock", own: {}, ploys: { limptrap: .9 }, next: ["guard", "scare", "thin"], temper: 0, who: "72, lives at the very top, at the weir. He says 3 words a day, and 2 of them are hm.",
      habit: "Halldor hardly ever plays. When he does, he puts down his chips so quietly as if somebody was asleep.", beat: "Take the small pots from him. When he raises, let go of everything that is not very good.", first: "Hm.", up: "Hm.", down: "Well.", seen: "Hm!", ok: "It was all right with you.",
      face: { skin: "#c99a7c", hair: ["#d4d0c6", "beanie"], hat: "#51606e", top: ["#3d4c5c", "high"], beard: "full", age: 1, jaw: "long", mouth: "flat", back: "#2b3b47" } }
  },
  guests: {
    eyvind: { name: "Eyvind", he: "he", style: "tag", own: {}, ploys: { block: .85 }, next: ["thin", "delay", "small"], temper: 0, who: "35, puts up gray boxes, in one valley after the other. In his car there is only room for one.",
      habit: "Eyvind plays as it says in the manual.", beat: "He has read everything, but he has not talked to anybody since Tuesday. Be friendly, and take the small pots.", first: "Is this seat taken? In my car it never is.", up: "That is not in the manual.", down: "It works. It says here that it does.", seen: "There was nothing in there at all!", ok: "If you ever need a gray box, please don't call me. Call me because of something else.",
      face: { skin: "#eec9ab", hair: ["#c79a4c", "part"], top: ["#7b838a", "shirt"], stubble: 1, tired: 1, mouth: "flat", back: "#2b3b47" } }
  },
  a: `The platform is at the lower end of a very long valley, and on its wall hangs a telephone.
“I once asked here if anybody had a card,” says the conductor. “The answer was: no, thank you, we already have a goat.” She shrugs. “I would say that there is none.”
Next to the station stands the siren of the village. An old man is sitting beside it, with a receiver at his ear and a finger on a button.
“WHAT?” he calls into it. He listens. “A GOAT?”
Then he sees you, and he looks very relieved. “Somebody who isn't on the wire!” he says. “Sit down. And don't touch the button.”`,
  b: `You are waiting for the train when the telephone on the platform rings. One long, 2 short.
“That is for you,” says the conductor. She has only just gotten off, and she knows it all the same.
You pick it up. “Are you home already?” asks Halldor.
“I am still at the station,” you say.
“Hm,” says Halldor. That is number 4. You put up your collar, and then it begins to rain.
“What did he want?” asks the conductor on the train.
“He asked if I was home already.”
She punches a hole into your ticket, very slowly, and right next to it another one that nobody needs. “Are you home already,” she repeats quietly, as if she had to learn it by heart.`,
  parts: [
    { t: "The bucket is full", by: "okke", a: `Above the village there are 5 houses, and they share one wire. When it rings in one of them, it rings in all 5. At the top is the weir, and from there they pass on what the water is doing, from house to house, down to Okke and his siren.
3 weeks ago Halldor said at the top: “The bucket is full.”
Sigrun passed on what time it was, and what color the bucket had. Bodo passed on that EVERYTHING was full. Almut said that it was nothing bad, but maybe a little nicer upstairs.
“UPSTAIRS!” says Okke. “That is what I understood.” Then he pressed the button.
300 people sat on the roof of the church for 4 hours, in their pajamas.`,
      c: { t: "“Do you have good ears?” asks Okke.", o: [
        { l: "“Very good ones”", mk: "wireears", r: "“GOOD,” says Okke and gives you the receiver. It is still warm. “Then from now on you are the one who knows if it is true.” Behind him the other 4 come in, one after the other, with snow on their boots." },
        { l: "“WHAT?”", mk: "wirewhat", r: "Okke looks at you for a while. Then he laughs so hard that he has to take his finger off the button. “At last,” he says, “somebody who understands me!” Behind him the other 4 come in, one after the other, with snow on their boots." }] },
      aim: { k: "outlast", who: "bodo", t: "With Bodo every evening is the last one of all. Still be there when he is out." },
      ev: [{ h: 5, who: "okke", t: "“The village has held a meeting,” says Okke. “In 9 days it works, or they cut the wire. Then we get a gray box.” “The end of the WORLD!” says Bodo. “It is only a box, dear,” says Almut. “A gray one,” says Sigrun and writes it down." }, { h: 11, who: "halldor", t: "Halldor has not said a word all evening. “What did you do with the bucket?” you ask him. He thinks about it for one whole hand. “Emptied it,” he says." }],
      w: "“You waited until he ran out of air,” says Sigrun and writes it down, with the time. It is 10 o'clock. All of a sudden all 5 of them get up and look at Okke's telephone. “What is it?” you ask. “Nothing bad,” says Almut. “At 10 we say good night to each other.” “But you are all here,” you say. They look at each other. Nobody has thought of that.",
      l: "“When Bodo shouts, wait until he runs out of air,” says Sigrun and writes it down, with the time. It is 10 o'clock. All of a sudden all 5 of them get up and look at Okke's telephone. “What is it?” you ask. “Nothing bad,” says Almut. “At 10 we say good night to each other.” “But you are all here,” you say. They look at each other. Nobody has thought of that." },
    { t: "A ranch, very cheap", by: "sigrun", rule: { lineup: { ask: "sigrun", t: ["“For the record,” says Sigrun and shows you 3 pages. “Which of these was it?”", "Sigrun has written down 3 hands. “Only one of them is what was meant,” she says.", "“That is what arrived,” says Sigrun. “But what was it at the top?” She has 3 suggestions."] } }, a: `The first test. At the weir Halldor says: “Branch in the creek.” More than that he doesn't say. Then you go down from house to house, with a pencil.
At Sigrun's it is an ash branch, 7 feet long, at 10:52. At Bodo's it is a whole TREE. At Almut's it is a tree, too, but a small one, and it looks nice there.
“A RANCH?” asks Okke at the very bottom.
At noon 14 people are standing in front of the siren, and all of them want to know what the ranch costs.
“It is getting better,” says Almut. “Nobody is sitting on a roof.”`,
      aim: { k: "lineup", n: 2, t: "What did they really mean? Say which of 3 hands somebody had, and be right 2 times." },
      ev: [{ h: 5, who: "sigrun", t: "“I am the first one who hears it,” says Sigrun. “He says hm. There are 11 kinds of it. Number 4 means rain.” “And number 11?” you ask. “I have heard that one only once,” says Sigrun. “That was when his dog came back.”" }, { h: 11, who: "bodo", t: "“I have never exaggerated in my whole LIFE,” says Bodo. “Nobody in the entire WORLD exaggerates less than I do!” Halldor looks at him for a long time. “Hm,” he says. “Number 7,” whispers Sigrun." }],
      w: "“You hear what somebody means,” says Sigrun, “and not only what they say.” In the night you take a piece of paper and draw 5 houses on it. Next to Halldor you write: half. Next to Bodo you write: double. You look at it for a while. Then you draw an arrow from the one to the other, and you can't sleep any more, because it is so simple.",
      l: "“You hear what somebody says,” says Sigrun. “That is not yet what they mean.” In the night you take a piece of paper and draw 5 houses on it. Next to Halldor you write: half. Next to Bodo you write: double. You look at it for a while. Then you draw an arrow from the one to the other, and you can't sleep any more, because it is so simple." },
    { t: "Half times double", by: "bodo", a: `“Halldor says only half of it,” you explain, “and Bodo says it twice as big. So when Halldor calls Bodo, it is right again.”
They try it. “Drizzle,” says Halldor at the top.
“It is RAINING!” calls Bodo.
You hold your hand out of the window. It is raining.
For a moment nobody says anything. It is the first time in 22 years that something has gone down this valley the way it was. Almut has to sit down. Her telephone stands under a tea cozy, so that it doesn't frighten anybody.
“And now we play,” says Bodo. “The BIGGEST game of all time!”`,
      aim: { k: "win", n: 1, again: 1, t: "Say it once more, and louder: raise again after somebody has raised before the flop, and win that hand." },
      ev: [{ h: 5, who: "almut", t: "“I don't lie,” says Almut. “I only leave out what would frighten people. When the storm took the roof off the school, I said that they have a lot of light there now.”" }, { h: 11, who: "okke", t: "“HALF PAST 2?” asks Okke from the other end of the table. “Half times double,” says Sigrun. “I'll be there,” says Okke." }],
      w: "“You said it 2 times, and then I believed you,” says Bodo. “Like nobody EVER before!” At 10 Okke has gone home through the rain, so that somebody is there to pick up. “Good night,” says Almut into her telephone, and Bodo, and Sigrun. Halldor holds the receiver for a while. He doesn't say anything. “GOOD NIGHT, HALLDOR!” calls Okke from the bottom.",
      l: "“You said it only once,” says Bodo. “Here you have to say everything 2 times. At LEAST!” At 10 Okke has gone home through the rain, so that somebody is there to pick up. “Good night,” says Almut into her telephone, and Bodo, and Sigrun. Halldor holds the receiver for a while. He doesn't say anything. “GOOD NIGHT, HALLDOR!” calls Okke from the bottom." },
    { t: "The cow is fine", by: "almut", a: `In the new order it works. Only Almut is left over. “Say it the way it is,” you tell her, “even when it is bad.” She promises it.
At 11:20 Halldor says at the top: “Cow in the creek.” That was not a test.
“The cow is fine,” is what arrives at the bottom.
“But she IS fine!” says Almut with red cheeks. “She only has to get out of the water first.”
The cow gets out by herself. In the evening she is standing in Bodo's yard, dripping, and Bodo says that nobody has ever seen a bigger cow in this valley.
It is a calf.`,
      aim: { k: "lay", n: 1, t: "Say it the way it is, even when it is bad: fold a pair or better that was beaten." },
      ev: [{ h: 5, who: "bodo", t: "Bodo has 3 telephones, all of them on the same wire. “One for every ear,” he says. “And one for EMERGENCIES!” “And which one do you use?” asks Sigrun. “The one for emergencies,” says Bodo." }, { h: 11, who: "almut", t: "“When I was small, they told me that our old dog lived on a farm now,” says Almut. The table gets very quiet. “It was true!” says Almut. “I visited him there for 6 years. Since then I believe that most things turn out all right.”" }],
      w: "“You let go of it, although it was pretty,” says Almut. “I am still practicing that.” On the way home you meet somebody at the station, in a gray jacket, with a ladder and a suitcase. “Is this the valley with the wire?” he asks. He sounds as if you were the first person he has talked to today.",
      l: "“You did not want to believe that it was bad,” says Almut and pats your hand. “I know that so well.” On the way home you meet somebody at the station, in a gray jacket, with a ladder and a suitcase. “Is this the valley with the wire?” he asks. He sounds as if you were the first person he has talked to today." },
    { t: "The gray box", by: "sigrun", who: ["okke", "almut", "bodo", "eyvind", "sigrun"], a: `The box is as big as a loaf of bread, and it has a green lamp. Eyvind has put it up at the weir, and Halldor has stayed there to look at it. Every minute it says what the water is doing, and it doesn't need a wire for it.
EVERYTHING NORMAL, it says.
“This is my 61st,” says Eyvind. He is friendly, and he eats 3 plates of Sigrun's potatoes. On Sunday he is supposed to cut the wire.
On the shelf behind him stand 22 notebooks, one for every year.
“Does it say good night, too?” asks Sigrun.
Eyvind gets the manual out of his suitcase and looks it up. He really does look it up.`,
      aim: { k: "win", n: 4, quiet: 1, t: "The box needs no answer, either: win 4 hands because everybody folds." },
      ev: [{ h: 5, who: "eyvind", t: "“When I am done somewhere, people don't have to call each other any more,” says Eyvind. “That is the advantage.” Nobody says anything. “In the manual it says that that is the advantage,” says Eyvind." }, { h: 11, who: "sigrun", t: "Sigrun reads to you from the 9th year. “February 3rd, 10 at night. Okke good night, Almut good night, Bodo good night. Halldor was there.” She turns the page. “February 4th. Halldor was there.” It says so on every page." }],
      w: "“Nobody had any questions,” says Eyvind to you. “With me it is always like that.” At 10 it rings, and the receiver goes from hand to hand. “And what does he say?” whispers Eyvind when it is Halldor's turn. “Nothing,” says Sigrun. “But listen.” She holds the receiver to his ear. He listens for a long time. “Good night,” he says then, and he turns red.",
      l: "“Somebody always had a question for you,” says Eyvind to you. “I would like that.” At 10 it rings, and the receiver goes from hand to hand. “And what does he say?” whispers Eyvind when it is Halldor's turn. “Nothing,” says Sigrun. “But listen.” She holds the receiver to his ear. He listens for a long time. “Good night,” he says then, and he turns red." },
    { t: "10 out of 10", by: "okke", a: `The village comes to check. 10 messages go down the valley, and at the bottom stands the mayor with a list. A fox. Fog. 2 inches more. Lunch.
All of them arrive. At number 7 Okke calls “WHAT?”, and everybody holds their breath.
“2 inches more,” says Okke then. “I understood it. I only wanted to hear it again.”
“10 out of 10,” says the mayor. She shakes hands with everybody, and she means it. “Wonderful! What a pity about the box.”
The box has been paid for, and it can't be given back. So the wire comes down on Sunday all the same.`,
      aim: { k: "row", n: 12, t: "10 out of 10 is not enough: make 12 decisions in a row without a mistake." },
      ev: [{ h: 5, who: "bodo", t: "For 5 hands Bodo has not said a word. “Are you ill?” asks Almut. “It is a bit of a pity,” says Bodo quietly. Everybody is frightened. If HE says it like that, it must be terrible." }, { h: 11, who: "okke", t: "“Then you can sleep through the night at last,” says Sigrun to Okke. “I have been sitting next to this button for 22 years,” says Okke. “I know every star by now. What am I supposed to do in bed?”" }],
      w: "“You were careful all evening,” says Sigrun. “It has been noted.” When you go out, the air is warm, much too warm for March. It is dripping from all the roofs. Sigrun holds out her hand and looks at the time. “The snow is coming down,” she says, “2 weeks too early.” Up at the weir the little lamp is shining. It is green.",
      l: "“There was a mistake in it,” says Sigrun. “It has been noted.” When you go out, the air is warm, much too warm for March. It is dripping from all the roofs. Sigrun holds out her hand and looks at the time. “The snow is coming down,” she says, “2 weeks too early.” Up at the weir the little lamp is shining. It is green." },
    { t: "The last evening with a wire", by: "almut", who: ["okke", "almut", "bodo", "eyvind", "sigrun"], a: `Everybody is sitting at Okke's, for the last time with a wire. Only Halldor's chair is empty. “Water,” he said on the telephone. That was all.
On Okke's table there is a small screen now. EVERYTHING NORMAL, it says, every minute anew.
“In 22 years nobody has ever told me that,” says Okke. “They always had something to tell.”
Eyvind has put his pliers down next to his chips. He doesn't look at them.
“It is not so bad,” says Almut. Then she shakes her head. “No,” she says. “It is bad.” It is the first time that anybody has heard that from her.`,
      aim: { k: "read", n: 2, t: "Listen to who is saying it: say what somebody holds, and be right 2 times." },
      ev: [{ h: 5, who: "eyvind", t: "Every time Eyvind looks up, his pliers are lying a little farther away from him. First next to the bread. Then next to Bodo. Then under the tea cozy. He doesn't say anything about it." }, { h: 11, who: "okke", t: "“What are you going to do at 10 tomorrow?” asks Okke. Nobody knows. “I could open the window and shout,” says Bodo. “I think they would hear me.” He says it as if he had already tried it." }],
      w: "“You know us by now,” says Almut. At 8 minutes to 10 it rings. That is too early. Sigrun picks it up. “If it is no trouble,” says Halldor, and then it crackles. The screen says that everything is normal. “What did he say?” asks Eyvind. But Sigrun doesn't pass it on. She has never heard him ask for anything. She pulls her boots over her slippers and runs.",
      l: "“You still don't quite know us,” says Almut. At 8 minutes to 10 it rings. That is too early. Sigrun picks it up. “If it is no trouble,” says Halldor, and then it crackles. The screen says that everything is normal. “What did he say?” asks Eyvind. But Sigrun doesn't pass it on. She has never heard him ask for anything. She pulls her boots over her slippers and runs." },
    { t: "If it is no trouble", by: "bodo", a: `Whoever sees Sigrun running in slippers runs, too. When you get to the weir, half of the valley is behind you, Bodo with a ladder, Okke in his pajamas, and 40 people who are not sitting on a roof this time.
Halldor is standing in the creek with his back against the gate. A board has broken. For 3 hours he has been standing there, in melted snow up to his belt, and behind the gate is a whole lake. The telephone was just within reach.
“Evening,” he says.
It takes all of you, and the door of the church, until the hole is closed.
“Why didn't you SAY anything?” shouts Bodo.
“I did,” says Halldor.
Then you sit around his stove until he is warm again, and somebody deals.`,
      f: ["cup", 1200, 6], aim: { k: "win", n: 1, all: 1, t: "With your back against the gate: put in all your chips once, and win the hand." },
      ev: [{ h: 5, who: "bodo", t: "Bodo has gone out to look at the box. It hangs 2 feet away from the hole, and its lamp is green. “It says what the water does,” says Bodo. He doesn't shout at all. “It doesn't say what HE does.”" }, { h: 11, who: "almut", t: "“It was bad,” says Almut to Halldor. “It was very, very bad. You could have gotten terribly sick, and we would have no valley any more.” She takes a deep breath. “So. Now I have said it.” Halldor gives her his blanket." }],
      w: "“You leaned against it with everything you had,” says Bodo to you, “like HIM!” In the morning Eyvind is standing outside, under the telephone pole, with his pliers in his hand. “I am supposed to cut the wire today,” he says. “I have looked everywhere. I can't find it.” It is hanging right above his head. He gets into his car, and he waves for as long as you can see him.",
      l: "“You would have let go of the gate,” says Bodo to you. “I would have, TOO!” In the morning Eyvind is standing outside, under the telephone pole, with his pliers in his hand. “I am supposed to cut the wire today,” he says. “I have looked everywhere. I can't find it.” It is hanging right above his head. He gets into his car, and he waves for as long as you can see him." },
    { t: "None of the 11", by: "sigrun", f: ["cup", 2000, 7], a: `In the evening everybody comes up to the weir, with soup and with a new board. The wire stays. The box now hangs in the kindergarten, because the children like the green lamp when they take a nap.
Only with Halldor something is wrong. He opens his mouth. He closes it again. Then he puts wood into the stove. “Hm,” he says.
Sigrun leafs through her notebook. “That was none of the 11,” she says.
“He is SICK!” says Bodo.
“No,” says Almut. “He wants to say something.”
Everybody looks at him. Halldor goes out to get more wood. The stove is full already.`,
      aim: { k: "spot", n: 3, t: "Stay until the end tonight: be one of the last 3." },
      ev: [{ h: 5, who: "okke", t: "“What is he SAYING?” asks Okke. “Nothing yet,” says Almut. “Good,” says Okke. “I thought that it was my ears.”" }, { h: 11, who: "sigrun", t: "“Every evening I wrote down that he was there,” says Sigrun to you, very quietly, “and in the daytime I passed on the water.” She looks at her 22 notebooks. “I think that I passed on the wrong thing.”" }],
      w: "Late at night only 3 are still awake, you, Halldor and the stove. “You can do that,” he says to you. “With chips. And with people.” For him those are a lot of words. He looks at the door, he looks at the telephone, and then he looks at his hands. “How do you begin?” he asks.",
      l: "Late at night only 3 are still awake, you, Halldor and the stove. “Out early,” he says to you. “But you can talk. With people.” For him those are a lot of words. He looks at the door, he looks at the telephone, and then he looks at his hands. “How do you begin?” he asks." }
  ],
  match: { t: "A whole sentence", f: ["duel", 1500, 7], rule: { play: { halldor: { style: "tag" } } }, a: `“It doesn't have to be long,” you say.
“A whole one,” says Halldor. “With everything.” He has written it on the back of a water chart, and he has crossed it out again. 14 times.
“Then let us play for it,” you say. “If you lose, you say it tonight at 10, when everybody is listening.”
“And if I win?”
“Then you say hm, as always.”
He thinks about it. He stood in melted snow for 3 hours without making a face. Now there are small drops on his forehead.
“Hm,” he says and deals, much faster than usual. It is 20 minutes to 9.`,
    w: "At 10 it rings. “Good night,” says Okke, and Almut, and Bodo, and Sigrun. Then it is Halldor's turn, and it crackles for a long time. “It is good that you are there,” he says. Nobody says anything, not even Bodo. Sigrun forgets to write down the time. “WHAT did he say?” calls Okke from the bottom. So Halldor has to say it again. Louder.",
    l: "At 10 it rings. “Good night,” says Okke, and Almut, and Bodo, and Sigrun. Then it is Halldor's turn, and it crackles for a long time. “Hm,” he says. He has won, after all. He hangs up, and he looks at the telephone as if it had done something to him. “Once more,” he says to you. “It is 10 every day.”" }
});
})(typeof self !== "undefined" ? self : this);
