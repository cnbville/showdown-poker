/* Lantern Bay, the 3 of hearts: a fortune teller has lost her voice, and you have to say what the others hold. Every hand is written beforehand. What the parts of a place mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;
// an evening of the exam: everybody has their own chair and the same chips in every hand, nobody helps, and the hands are written. After many of them the slate says what the others had
const exam = (deals, more) => ({ seats: 1, even: 1, hints: 0, mute: 1, ...(more || {}), deals });

Pl.add({ id: "lanternbay", name: "Lantern Bay", at: "at Lantern Bay", color: "#a8543a", color2: "#2b3f6b", shape: "exam", after: 9, mid: 5, hints: 0, f: ["night", 15], lesson: "the-complete-player-pro-review",
  line: "A fortune teller without a voice. Somebody has to say it for her.", skill: "Say what the others hold",
  how: "Nobody helps you here, and you hear only at the end of an evening how well you have decided. The hands are written beforehand, and everybody gets the same chips again before every hand. Often you take over when most of it has already happened. So look back first. Who came in, and from where? When did they bet, and how much? Then ask yourself what they would do that with. When only one person is left after the flop, you can say it out loud. And after many hands Rosalind's slate tells you what it was. It is never wrong.",
  card: ["3h", 36, "When the lanterns burn", `Rosalind pulls out the drawer under the table. In it lie 26 years of lost gloves, and the 3 of hearts.
“She had no money with her,” she says. “It was the last evening of the season, 20 years ago, and her train waited for 4 minutes. A woman in uniform. She asked me if she would see her friend again.”
“And what did you say?”
“What I say to everybody. Yes. When the lanterns burn.” She lays the card in your hand. “Since then she gets off on the last evening of every season. She looks along the quay, and she says: not yet. It is the only one of my fortunes that I would like to come true.”`],
  who: ["basil", "undine", "lorenz", "adele", "rosalind"],
  people: {
    basil: { name: "Basil", he: "he", style: "station", own: { glue: 1.25, big: .95 }, ploys: { scale: .85 }, next: ["lead", "revenge", "block"], temper: .2, who: "47, sells ice cream on the quay. The season is nearly over, and for 2 weeks he has been his own best customer.",
      habit: "Basil calls because he would like to know how it ends. He hardly ever raises.", beat: "Bet your good hands on every street. Do not bluff him. He pays just to look.", first: "Vanilla, hazelnut or something new? The something new is cucumber.", up: "Today you get the big scoop.", down: "Do not be sad. I still have some cucumber.", seen: "That was all foam and no ice cream!", ok: "You can come into the van when it rains. There is one chair, and there are 2 spoons.",
      face: { skin: "#e3b08c", hair: ["#5a3b28", "curls"], top: ["#d98a94", "check"], mouth: "smile", jaw: "round", cheeks: 1, back: "#22304a" } },
    undine: { name: "Undine", he: "she", style: "lag", mind: 1, own: { bold: 1.15 }, ploys: { barrel: .85 }, next: ["float", "squeeze", "trap"], temper: .1, who: "28, swims across the bay and back every morning. On the other side she rests for as long as it takes to eat an apple.",
      habit: "Undine jumps in with all kinds of hands, and she likes to be the one who bets.", beat: "When you have a good pair, call and let her swim.", first: "The water is lovely. It only hurts for the first minute.", up: "You have more air than I thought.", down: "Do not fight against the current. Swim across it.", seen: "You had no ground under your feet at all!", ok: "If you want to learn it, I am at the steps at 5. In the morning.",
      face: { skin: "#c99070", hair: ["#2a2320", "tail"], top: ["#2f6f86", "high"], mouth: "flat", back: "#22304a" } },
    lorenz: { name: "Lorenz", he: "he", style: "tag", own: { glue: .8 }, ploys: { steal: .85 }, next: ["isolate", "delay", "block"], temper: .3, who: "39, has been with the lifeboat for 12 years. When the siren sounds, he is always the first one in his life jacket.",
      habit: "Lorenz plays by the rules. When it gets expensive and he is not sure, he lets go.", beat: "Bet when he checks. Believe him when he puts in a lot by himself.", first: "Lifeboat. I mean, Lorenz.", up: "Man overboard. That was me.", down: "Hold on to something. It passes.", seen: "You went out in that weather? With that?", ok: "I have put you on my list. If anything happens to you, I am there. As the first one.",
      face: { skin: "#f0c6a6", hair: ["#b5762f", "short"], top: ["#d06a2a", "vee"], beard: "thin", mouth: "flat", jaw: "wide", back: "#22304a" } },
    adele: { name: "Adele", he: "she", style: "rock", ploys: { actor: .85 }, next: ["limptrap", "delay", "block"], temper: 0, who: "81, comes to the booth every evening at 8 and asks if he will call. She brings her own cushion.",
      habit: "Adele has time. She folds for half an hour, and then she has something.", beat: "Take the small pots from her. When she pushes in a lot of chips, wish her a good night.", first: "Is this chair free? It has been free for 11 years, and I always sit in it.", up: "At my age one is happy about every visit. Take it.", down: "Oh. Did that hurt? I have a peppermint.", seen: "You little rascal. With nothing at all!", ok: "I bake on Thursdays. I always make too much, on purpose.",
      face: { skin: "#efd0b8", hair: ["#e4dfd8", "curls"], top: ["#7a4f7e", "cardigan"], glasses: "round", age: 2, mouth: "smile", jaw: "round", back: "#22304a" } },
    rosalind: { name: "Rosalind", he: "she", style: "tag", mind: 1, own: { sly: 1.2 }, ploys: { float: .85 }, next: ["study", "trap", "delay"], temper: 0, who: "58, has told fortunes on the quay for 26 years. She has never seen the future, but she has seen a lot of shoes.",
      habit: "Rosalind likes to call once, just to see what you do next.", beat: "When she has called your first bet, bet again. Often she only wanted to have a look at you.", first: "I already know your name. It is on your suitcase.", up: "I did not see that coming. Do not tell anybody.", down: "That was the moon.", seen: "Your left foot knew it. Your face did not.", ok: "You may keep the shawl. It suits you better than me.",
      face: { skin: "#d9a582", hair: ["#7d2f2a", "big"], top: ["#4b2f6b", "open"], earring: "#e0b84a", age: 1, mouth: "flat", back: "#22304a" } }
  },
  guests: {
    silvan: { name: "Silvan", he: "he", style: "lag", own: { bold: 1.35 }, ploys: { needle: .85 }, next: ["over", "barrel", "squeeze"], temper: .4, who: "61, tells fortunes in the next bay. His crystal ball has a plug.",
      habit: "Silvan talks, and while he talks he bets. He would like to be believed.", beat: "Count, and do not listen. Call him with a pair, and raise with anything better.", first: "Do not say anything! You are a person who travels. Am I right?", up: "The ball was foggy today.", down: "I saw that coming. I was only too polite to mention it.", seen: "That is exactly how I would have done it!", ok: "If you ever need a ball, I know a place. They come in 3 sizes.",
      face: { skin: "#ecc3a4", hair: ["#1d1a1c", "slick"], top: ["#2b2233", "bow"], beard: "tash", mouth: "grin", back: "#22304a" } }
  },
  a: `“Do you believe in it?” asks the conductor. She has seen the purple booth before you have.
“In what?”
“Good answer,” she says, and opens the door.
Lantern Bay has a quay, a lifeboat, an ice cream van and 300 paper lanterns, which hang on one long line above the water. In 10 days the season is over. The ice cream man sits in his own window and eats his own ice cream. “MADAME ROSALIND KNOWS” is written above the booth. A woman with red hair comes out. She opens her mouth, and nothing happens. Then she holds up a slate. “I have lost my voice,” it says. “Can you talk?”`,
  b: `The train stops for 4 minutes. From the window you can see the whole quay. 300 lanterns are gone, and one is burning.
The conductor stands next to you for a while. She looks along the line above the water, from one end to the other, like somebody who is counting.
“Not yet,” she says.
“What is not yet?”
“The departure,” says the conductor. “We have one more minute.” Then she looks down at your feet. “New laces,” she says. “You are planning to go on.”`,
  parts: [
    { t: "Then it was the moon", by: "rosalind", a: `The booth smells of candles and wet rope. On the round table lies a cloth with moons on it. Rosalind puts her shawl around your shoulders and sits down next to you, as if she had only come to listen.
“They play first, and then they ask,” says the slate. “Tell them what they hold. After that they believe everything else.”
“And if I am wrong?”
She wipes the slate with her sleeve. “Then it was the moon.”
Outside somebody takes 30 lanterns off the line. That leaves 270. At 8 they sit down, and you know them by their shoes: white with strawberry, wet, orange, and a pair of slippers.`,
      rule: exam({
        1: { pos: "UTG", me: "KhKs", run: "TsJc7c3c4d", with: { basil: "TcKd" }, so: "r5 c f f f f x b5 c x b7 c x b9", t: "“Basil bets 9,” says the slate. “That is a very small scoop. What would he sell you for that?”", x: "“A pair of 10s,” says the slate. She had written it before you made up your mind." },
        2: { pos: "SB", me: "KcTc", run: "3h3sJd5d8s", with: { basil: "JcAh" }, so: "f f f f r6 c b4 c x x x b19" },
        3: { pos: "SB", me: "AdKs", run: "6d7cJh5dAc", with: { rosalind: "Kh8h" }, so: "f f f r5 r20 f c b14 c x x x b166", t: "Rosalind has pushed all her chips into the middle, 166. She lays the chalk down, and the slate stays empty.", x: "“A king and an 8,” says the slate. “Nothing. I wanted to see if you look at me or at what I did before.”" },
        4: { pos: "CO", me: "Ah7h", run: "4hKc8h5d3d", with: { lorenz: "4c4s" }, so: "f f r6 c f c x b19 f c x b55 c b120", t: "“He has called 2 times, and now he jumps in by himself,” says the slate. “With what does a careful man do that?”", x: "“3 of a kind,” says the slate. “Since the flop. He let you pay for it yourself.”" },
        5: { pos: "BTN", me: "3hAd", run: "5sJs6s3c4c", with: { basil: "7hTs" }, so: "f f f r6 c f b5 c b9 c b50" },
        6: { pos: "BB", me: "Tc7d", run: "2d7hKs2cKh", with: { basil: "Ad3d" }, so: "c f f f c x b4 c c x b6 c f x b9", x: "“An ace and a 3,” says the slate. “The 2 pairs on the table belong to everybody, and that was all he had.”" },
        7: { pos: "BB", me: "Js9d", run: "3cJc7s4cJh", with: { rosalind: "6s5s" }, so: "f f f f r5 c x b5 r19 c x x b75", t: "Rosalind has bet 75 herself. “This is me again,” says the slate. “Do not be polite.”", x: "“A 5 and a 6,” says the slate. “A straight. I would have told you if you had asked.”" },
        8: { pos: "HJ", me: "7h7d", run: "9dKdQcAc3d", with: { basil: "Ts8h" }, so: "f r6 c f f f x x x x x b5" },
        9: { pos: "BTN", me: "8cAd", run: "JdKdQd7s3h", with: { undine: "8dTd" }, so: "f f f r6 c c x x b14 f r45 c b149", t: "“Undine bets 149,” says the slate. “3 diamonds lie on the table, and you have one. She is either very sure or very lonely.”", x: "“2 diamonds,” says the slate. “Sure.”" },
        10: { pos: "BTN", me: "QdJc", run: "AsQs6c2cAd", with: { basil: "QcKc" }, so: "f f f r6 c f b4 c b8 c b45" },
        11: { pos: "UTG", me: "7h7s", run: "7cKc2s8d6c", with: { basil: "QcKh" }, so: "r6 c f f f f b11 c", t: "“He has paid 6 and then 11 without a word,” says the slate. “People who pay like that have a reason.”", x: "“A pair of kings,” says the slate. “With that he pays for everything, and he even smiles.”" },
        12: { pos: "CO", me: "QsQh", run: "4cAh4h5s7s", with: { basil: "Kd7c" }, so: "f f r6 c f f b5 c x x x b7" },
        13: { pos: "BTN", me: "Ah6c", run: "9c7dTc4dQs", with: { basil: "9dQc" }, so: "f f f r6 c f b4 c b7 c b36" },
        14: { pos: "SB", me: "5hAh", run: "5d4sQsKh3s", with: { basil: "2c9c" }, so: "f f f f r6 c b4 c b10 c x b13", x: "“A 9 and a 2,” says the slate. “They have the same color. He does not ask for more.”" },
        15: { pos: "SB", me: "9sAd", run: "7s7cQhQc3d", with: { basil: "2c2h" }, so: "f f f f r6 c b4 c x x x b6", t: "“The last card is an ace,” says the slate. “Look how he sits up.”", x: "“An ace,” says the slate. “It came last, and he was so happy about it that he forgot to hide it.”" }
      }),
      must: { k: "clean", n: 80, t: "Decide at least 80% like the coach." }, aim: { k: "quiz", n: 2, t: "Answer both questions right." },
      quiz: [
        { h: 5, who: "rosalind", t: "“On the flop he paid 6, then he bet 5 and 9,” says the slate. “Now it is 50. What does Basil have?”", o: [["Something very good", 1, "“A 10 and a 7,” writes Rosalind. “A straight. Basil does not hand out the big scoop for nothing.”"], ["Nothing. He wants to scare you", 0, "“Basil could not scare a sparrow,” writes Rosalind. “A 10 and a 7. A straight.”"], ["A middling pair", 0, "“Then he would have bet 9 again,” writes Rosalind. “A 10 and a 7. A straight.”"]] },
        { h: 10, who: "rosalind", t: "“He bets 45,” says the slate. “Which hand does Basil hope that you have?”", o: [["One that is worse than his and still pays", 1, "“Exactly,” writes Rosalind. “He had a queen like you, and a king next to it. Nobody carries a big scoop to somebody who is not hungry.”"], ["An ace", 0, "“Then he would lose 45 chips,” writes Rosalind. “He had a queen like you, and a king next to it.”"], ["Nothing at all", 0, "“Somebody with nothing folds, and then he wins nothing,” writes Rosalind. “He wants a customer.”"]] }
      ],
      ev: [{ h: 4, who: "adele", t: "“You read that very nicely, dear,” says Adele. “When she still had her voice, it always sounded as if she had swallowed a church.”" }, { h: 9, who: "basil", t: "“And what am I holding now?” asks Basil. He presses his cards to his chest with both hands. “An ice cream spoon,” you say. He looks down. It is true." }],
      w: "“Not bad,” says the slate when everybody has gone. “What did you look at?” “At the cards,” you say. Rosalind shakes her head for quite a while. Then she gives you half of her cheese sandwich. That is what the future pays in September.",
      l: "“It was the moon,” says the slate when everybody has gone. There is no moon tonight. You look at each other. Then Rosalind laughs without a sound and gives you half of her cheese sandwich. That is what the future pays in September." },
    { t: "The same hand, other shoes", by: "basil", a: `Basil puts one foot on the edge of the table. “White,” he says. “What do you see?”
A drop of strawberry on the left shoe. None on the right one.
“He turns to the left when he hands out a cone,” says the slate. “That is where the path from the station ends. Nobody comes from there any more, and he still looks that way.”
Basil takes his foot down again. “I only wanted to know if I should drive south in the winter,” he says.
“First the cards,” says the slate. “People tell you something before the first card lies on the table. Where they sit. How they come in. And who they are.”`,
      rule: exam({
        1: { pos: "CO", me: "AdJh", run: "Ks8d4c2h9s", with: { adele: "QsQh" }, so: "r6 f", t: "“Adele moves her cushion closer to the table,” says the slate. “And then she raises, from the first seat.”" },
        2: { pos: "BB", me: "KsJs", run: "Jh8c4d2sTc", with: { basil: "9h4h" }, so: "c f f f f", x: "“A 9 and a 4,” says the slate. “Both of them are hearts. He does not ask for more.”" },
        3: { pos: "BTN", me: "TdTs", run: "8c5h2dKsQh", with: { rosalind: "AcJc" }, so: "f f r5" },
        4: { pos: "BB", me: "AhTd", run: "9c6d3sTh2c", with: { undine: "Jc7c" }, so: "f r6 f f f", t: "“Undine raises,” says the slate. “This morning she swam to the other side and back. What are 6 chips to her?”" },
        5: { pos: "BB", me: "AhTc", run: "Kh8s4dJc2c", with: { adele: "AdKd" }, so: "f f f r6 f", t: "“The same hand as before,” says the slate. “Other shoes.”" },
        6: { pos: "BTN", me: "Ah9s", run: "Ac7d4s8h2d", so: "f f f" },
        7: { pos: "HJ", me: "8c8d", run: "Kd9s4h2cJh", with: { rosalind: "AhKs" }, so: "r6", x: "“An ace and a king,” says the slate, and Rosalind points at herself. “From the first seat I do not do it with less.”" },
        8: { pos: "SB", me: "Kh7d", run: "Ks9d6c3h2c", with: { rosalind: "KcJd" }, so: "f f f r5" },
        9: { pos: "BB", me: "AsKd", run: "9c7h3dTs2s", with: { adele: "QhQc", undine: "Jh8h" }, so: "c r8 f r24 f" },
        10: { pos: "BB", me: "7s7d", run: "Kc8h4s9c2h", with: { lorenz: "KhTh" }, so: "f f r6 f f", x: "“A king and a 10,” says the slate. “Lorenz raises by the book. It is a thin book.”" },
        11: { pos: "HJ", me: "KcQc", run: "Kd7h4s7c2h", so: "f" },
        12: { pos: "CO", me: "5c5d", run: "5hKc8d2sQd", with: { adele: "AcKh" }, so: "r6 c", t: "“A small pair,” says the slate. “It wants to see the flop, and it does not want to pay much for that.”" },
        13: { pos: "BTN", me: "QcQh", run: "9d8h4s7c2h", with: { adele: "9c9s", rosalind: "AdKd" }, so: "f r6 r18", t: "“Adele has raised, and I have raised again,” says the slate. “One of us means it.”", x: "“An ace and a king,” says the slate. “And Adele had a pair of 9s. We both meant it a little.”" },
        14: { pos: "BTN", me: "AhQs", run: "Qd7s3c9h4d", with: { undine: "6s5s" }, so: "f f f" },
        15: { pos: "UTG", me: "AcAd", run: "Kd8h4s7c2h", x: "“Those were 15 hands,” says the slate. “And you have not looked at a single shoe.”" }
      }),
      must: { k: "clean", n: 82, t: "Decide at least 82% like the coach." }, aim: { k: "quiz", n: 3, t: "Answer all 3 questions right." },
      quiz: [
        { h: 1, who: "rosalind", t: "“Adele has folded for half an hour. Now she raises from the first seat. What does she have, most of the time?”", o: [["A big pair, or an ace with a very good card", 1, "“A pair of queens this time,” writes Rosalind. “Slippers do not run for nothing.”"], ["2 cards of the same suit", 0, "“That is Basil,” writes Rosalind. “Adele had a pair of queens.”"], ["Nobody can know that", 0, "“I have lived on that sentence for 26 years,” writes Rosalind. “She had a pair of queens.”"]] },
        { h: 5, who: "rosalind", t: "“You had an ace and a 10 against Undine, and then you had an ace and a 10 against Adele. What was different?”", o: [["Who had raised", 1, "“Yes,” writes Rosalind. “Undine did it with a jack and a 7. Adele did it with an ace and a king.”"], ["The suits", 0, "“Suits are for people who dream,” writes Rosalind. “Undine did it with a jack and a 7. Adele did it with an ace and a king.”"], ["Nothing. A hand is a hand", 0, "“Then everybody could wear the same shoes,” writes Rosalind."]] },
        { h: 9, who: "rosalind", t: "“Undine raised to 8. Adele raised to 24. Which of the 2 raises should you think about?”", o: [["Adele's. She has seen a raise and still wants more", 1, "“A pair of queens again,” writes Rosalind. “She knows that somebody is there, and it does not bother her.”"], ["Undine's. She was the first one", 0, "“She had a jack and an 8,” writes Rosalind. “She raises because it is warm outside.”"], ["Neither. I have an ace and a king", 0, "“That is a good hand, and not yet a pair,” writes Rosalind. “Adele already had one. Queens.”"]] }
      ],
      ev: [{ h: 3, who: "undine", t: "Water drips from Undine's hair onto the moons. “You smell of seaweed,” says Adele. “Thank you,” says Undine." }, { h: 8, who: "lorenz", t: "Somewhere outside a car door falls shut. Lorenz is already standing. “False alarm,” he says, and sits down again. He does not even blush any more." }],
      w: "“South,” says Basil on the way to his van. “There they have summer in the winter. They would stand in line.” He looks to the left, where the path from the station ends. “But would they like cucumber?” Nobody can tell him that. It is not in his shoes.",
      l: "“The same hand, and once it is good and once it is bad,” says Basil on the way to his van. “I could not live like that. Vanilla is always vanilla.” Then he looks to the left, where the path from the station ends. Nobody is coming." },
    { t: "The last bus", by: "adele", who: ["+callers", "+wild", "+solid", "adele", "basil"], a: `At 8 the last bus of the season stops on the quay. The people on it have one hour for the sea, and 3 of them want to spend it in here. They have sand in their shoes and name tags on their jackets, and they laugh before you have said anything.
“I do not know these shoes,” says the slate.
“Strangers are easy, dear,” says Adele, and shakes up her cushion. “They think that nobody is looking.”
Rosalind watches their hands for a while. Then she writes again. “Do not ask who they are,” says the slate. “Ask what they are doing.”`,
      rule: exam({
        1: { pos: "BTN", me: "JcTs", run: "5cKsJdKd6h", with: { SB: "5hAd" }, so: "f f c r7 c f c x x b17 c f b14", t: "“14,” says the slate. “71 lie in the middle. That is not a bet, that is a tip.”", x: "“A pair of 5s,” says the slate. “And a lot of hope.”" },
        2: { pos: "CO", me: "QcKd", run: "8d2dJs3c6d", with: { BB: "TdJh" }, so: "f c r7 f f c f x b6 c x b29 c b70" },
        3: { pos: "SB", me: "QdJd", run: "2c6cTsAdTc", with: { UTG: "AsTh" }, so: "r8 f f f r32 f c b22 c x b145", t: "“The ace falls, and at once 145 chips lie in the middle,” says the slate. “They did not look at you. They did not have to.”", x: "“2 pair,” says the slate. “The ace came to somebody who already had a 10.”" },
        4: { pos: "BB", me: "QdJh", run: "6cJd4sQs9c", with: { HJ: "TsQc" }, so: "f r7 f f c r35 c f x x x b65", x: "“A pair of queens,” says the slate. “With a sunburn.”" },
        5: { pos: "UTG", me: "QcTc", run: "5hAdAhKc8s", with: { HJ: "9sAc" }, so: "r7 c c f f f x x x x b22 f" },
        6: { pos: "BB", me: "7sAs", run: "2sAh8dTs5c", with: { HJ: "TdKh" }, so: "f r6 f f c r30 c f x b25 c b60 r145", t: "“First they bet, then they raised, and since the flop they have been talking louder,” says the slate. “What is all that noise for?”", x: "“A pair of 10s,” says the slate. “The noise was the biggest part of it.”" },
        7: { pos: "CO", me: "KhJc", run: "2cQhThQdJs", with: { BTN: "QsAs" }, so: "f c r7 c f f c x b24 c f x b80", t: "“80,” says the slate. “8 cards help you, and only one is still to come. Is that a good price?”", x: "“3 queens,” says the slate. “And they were not even surprised.”" },
        8: { pos: "BB", me: "Kc7c", run: "Js7h2s8c5c", with: { HJ: "7s9s" }, so: "c c f f c r13 c c f b14 f r80 c x x x b105" },
        9: { pos: "BTN", me: "JhQd", run: "2s3hJcTs2c", with: { SB: "6dJd" }, so: "f f f r6 c c x b19 c c b32 f" },
        10: { pos: "BTN", me: "8sAd", run: "4d6d9s9cAs", with: { BB: "2sKd" }, so: "f f f r6 f c x x b3", t: "“3 chips into a pot of 13,” says the slate. “That is how people knock when they hope that nobody is at home.”" },
        11: { pos: "CO", me: "KsJs", run: "Tc3h7cAh6s", with: { BTN: "Ts7s" }, so: "f f r6 c f f b5 c x b18" },
        12: { pos: "BTN", me: "6sAh", run: "AdTh9sQd3d", with: { SB: "Qh9d" }, so: "f f f r6 c f b5 c x b12 r50 c b139", t: "“5, then 50, then 139,” says the slate. “When did that begin? Look at the 4th card.”", x: "“2 pair,” says the slate. “The queen was the 4th card.”" },
        13: { pos: "SB", me: "AdKh", run: "2c4dAh7hKs", with: { UTG: "JdQd" }, so: "r10 f f f r40 f c x x x b90" },
        14: { pos: "SB", me: "JhAc", run: "6dAd7dAh6s", with: { HJ: "QsQd" }, so: "f r6 f f r24 f c x b35 c x b80" },
        15: { pos: "UTG", me: "8s8d", run: "Th6sJh9s2c", with: { CO: "JsQc" }, so: "r7 f c f c c x x x b14 f f c x b32 c x b145", x: "“A pair of jacks,” says the slate. “It would have been a pity about your 8s.”" }
      }),
      must: { k: "clean", n: 82, t: "Decide at least 82% like the coach." }, aim: { k: "read", n: 9, t: "Say what somebody holds after the flop, and be right. 9 times." },
      ev: [{ h: 4, who: "basil", t: "Basil has sold 3 cones, to 3 people, one after the other. He tells everybody about it. “There was a line,” he says." }, { h: 8, who: "adele", t: "“And where are you from, dear?” Adele asks one of the strangers. “From the mountains.” “Oh,” says Adele. “Then you have come down.” She thinks that is very funny, and nobody knows why." }],
      w: "When the bus honks, all 3 jump up. One of them stops at the door. “How did you know that?” “You looked at your chips before you looked at your cards,” you say. It sounds like magic. Adele nods. “Very good, dear,” she says. “I would have believed it.”",
      l: "When the bus honks, all 3 jump up. “That was great,” says one of them at the door. “Everything you said was wrong, but you said it so nicely.” Then it is quiet. “That was the moon,” says the slate. Adele puts a peppermint in front of you." },
    { t: "An apple on the wall", by: "undine", a: `Undine has come straight out of the water. There is a small sea on the floor behind her.
“Will a letter come?” she asks. She has asked that every evening since June.
“On the other side of the bay there is a wall,” she says to you, because you are new. “Every morning an apple lies on it. I eat it, and I swim back. I do not know who puts it there. So I wrote a letter.”
Rosalind looks at the bag under Undine's chair. It is made of rubber, and it is closed very tightly. Then she takes the chalk. “She is going to bet,” says the slate. “Every time. Ask yourself what for.”`,
      c: { t: "“So,” says Undine. “Will it come?”", o: [{ l: "“Yes,” you say. “Soon.”", mk: "lanternbaysoon", r: "Undine nods, but she does not look happy. “That is what she always said, too,” she says, and points at Rosalind. Rosalind looks at the moons on the table." }, { l: "“Is your letter in that bag?” you ask", mk: "lanternbaybag", r: "It gets so quiet that you can hear the water drip. “It is dry,” says Undine at last. “I check that every morning.” So it has crossed the bay every day since June, there and back." }] },
      rule: exam({
        1: { pos: "BB", me: "Ks6d", run: "7sKc2cAs5c", with: { undine: "8d8c" }, so: "c r8 f f c r40 f c f x b29 c x b131", t: "“She bets again,” says the slate. “She always bets again. The question is not if. The question is with what.”", x: "“A pair of 8s,” says the slate. “She carried it along the whole time, because she did not know where to put it down.”" },
        2: { pos: "BTN", me: "TcJd", run: "5h2hTh6hAs", with: { undine: "Jh5d" }, so: "f f f r6 f c x b7 r27 c b85", t: "“4 hearts lie on the table,” says the slate. “You have none.”", x: "“One heart,” says the slate. “One is enough.”" },
        3: { pos: "HJ", me: "JhJd", run: "2c7s7h8d4c", with: { undine: "Th6h" }, so: "f r6 f c f f x b11 c x b50" },
        4: { pos: "UTG", me: "AsQs", run: "8c7hTd2s7d", with: { undine: "AcKc" }, so: "r6 f r16 f f f c x b25 c x b60" },
        5: { pos: "HJ", me: "JdJc", run: "Qc6s5sQh8d", with: { undine: "5h8h" }, so: "r5 r15 f c f f f b19 c x b95", t: "“2 queens lie on the table,” says the slate. “How many are left for her?”", x: "“An 8 and a 5,” says the slate. “No queen. She only wanted you to think of one.”" },
        6: { pos: "BB", me: "9s6c", run: "KsTh9d2hJd", with: { undine: "8dQs" }, so: "c c f f f x x x x b4 f c x b25" },
        7: { pos: "BTN", me: "QdTs", run: "3cQs8d4hQh", with: { undine: "8sAs" }, so: "f f f r6 f c x b7 c b12" },
        8: { pos: "BB", me: "2c2s", run: "Ks2h3s9h6s", with: { undine: "9dKh" }, so: "c c f f f x b5 c c b22 f r70", x: "“A king and a 9,” says the slate. “2 pair. She was so happy with them that she did not look at your side of the table.”" },
        9: { pos: "BB", me: "Ad9s", run: "4d9d3d7s6s", with: { undine: "KcAs" }, so: "f r6 f f c r30 c f x x", t: "“Now she is quiet,” says the slate. “When was Undine ever quiet with a good hand?”", x: "“An ace and a king,” says the slate. “Very pretty, and not a pair.”" },
        10: { pos: "BTN", me: "AhTs", run: "6hJs5h7cQh", with: { undine: "Qd5d" }, so: "f f f r6 f c x b4 r19 c b38", x: "“A pair of 5s,” says the slate. “She does not need more than that to be loud.”" },
        11: { pos: "BTN", me: "JdJs", run: "Ac2s4c2hQc", with: { undine: "Kd9c" }, so: "f f f r6 c r25 c f b19 c b156", t: "“All of it,” says the slate. “With wet hair and a straight back. What did she do when the ace came?”", x: "“A king and a 9,” says the slate. “She was past the middle. From there it is the same way to both sides.”" },
        12: { pos: "BB", me: "KcQs", run: "Ts9h2h2c3d", with: { undine: "6cAc" }, so: "f r6 f f c r30 c f" },
        13: { pos: "BB", me: "AcKh", run: "6hTh7dQd7c", with: { undine: "JsKs" }, so: "f r6 f f f r24 c x b35 c x b55", x: "“A king and a jack,” says the slate. “She needed one more card, and so did you. But you had the ace.”" },
        14: { pos: "BB", me: "AsQd", run: "Ah4d6d5d9d", with: { undine: "TdAc" }, so: "f r5 f f c r25 c f x b36 c x b139" },
        15: { pos: "BB", me: "TsKs", run: "5hKd2sAdKh", with: { undine: "8d6d" }, so: "c r8 f c f r40 f c f b45 c", x: "“2 diamonds,” says the slate. “She was waiting for one more. That can take a long time.”" }
      }),
      must: { k: "clean", n: 75, t: "Decide at least 75% like the coach." }, aim: { k: "win", n: 3, catch: 1, t: "Call or raise a bet that has nothing behind it, and win the hand. 3 times." },
      quiz: [{ h: 6, who: "rosalind", t: "“On the 4th card she bet 4. On the last one she bets 25,” says the slate. “What has the jack done for Undine?”", o: [["It has finished something", 1, "“A queen and an 8,” writes Rosalind. “With the jack it was a straight. She did not even hold her breath.”"], ["It has scared her", 0, "“Then it would not have been worth 25 chips to her,” writes Rosalind. “A queen and an 8. With the jack it was a straight.”"], ["Nothing. She bets on every card", 0, "“Mostly you would be right,” writes Rosalind. “But then she bets more on the 4th card, too. A queen and an 8. A straight.”"]] }],
      ev: [{ h: 4, who: "basil", t: "“Maybe it is a very shy gardener,” says Basil. “Or a horse,” says Lorenz. “A horse would have eaten the apple,” says Adele." }, { h: 9, who: "undine", t: "“In June it was green,” says Undine after a while. “Now it is red. Somebody picks out the best one every morning. You can see that.”" }],
      w: "“You stayed in,” says Undine. “Most people get out when it gets deep.” She takes her bag. At the door she turns around again. “In October there are no apples left on the tree,” she says. “I looked it up.”",
      l: "“You got out where you could still stand, and you stayed where there were rocks,” says Undine. She takes her bag. At the door she turns around again. “In October there are no apples left on the tree,” she says. “I looked it up.”" },
    { t: "A client in gray", by: "hart", who: ["hart", "basil", "undine", "lorenz", "adele"], a: `He is too well dressed for the quay. A gray suit, a very good watch, and gray shoes without a single grain of sand. He lays 5 times the price on the table.
When Rosalind sees him, she stays behind the curtain. Only the slate comes out, close to the floor. “He was here 4 years ago,” it says. “The same question. I said yes.”
He is very polite, and he smooths the edge of the table with his thumb, again and again.
“First the cards,” you say.
“Of course,” says the man in the suit. “I always pay to see them. It is the only way to be sure.”`,
      c: { t: "He looks at you as if you really knew. “Will I find her?” he asks.", o: [{ l: "“Yes,” you say", r: "“That is what they told me here the last time,” says the man in the suit. He does not say it in an unfriendly way. “It was not wrong. It was only no help.”" }, { l: "“When you find her, ask her why first,” you say", mk: "lanternbaywhy", r: "The thumb stops. For a moment he looks much younger. “Why,” he repeats. Then he takes a pen out of his jacket and writes it on the back of his ticket, a single word." }, { l: "“There is nothing on your shoes,” you say", r: "He looks down. “I know.” “You never stay anywhere long enough,” you say. Nobody at the table breathes. “You are better than your sign,” says the man in the suit after a while." }] },
      rule: exam({
        1: { pos: "BTN", me: "AcTh", run: "As9s7s4h6h", with: { hart: "3c4s" }, so: "f f f r7 c f x b12 c b28", x: "The slate comes out from behind the curtain. “One spade and a small pair,” it says. “And a lot of patience.”" },
        2: { pos: "UTG", me: "JsKs", run: "6d4c5h5d2h", with: { hart: "7c8h" }, so: "r7 c f f f f x x x b12" },
        3: { pos: "BB", me: "TcTd", run: "5dKs4sAcJc", with: { hart: "Ad6h" }, so: "c f f f f r9 c b6 c x b16", x: "“An ace,” says the slate. “It was the only thing that he was sure of.”" },
        4: { pos: "BB", me: "8h8s", run: "2cKs4hJh6c", with: { hart: "4dAs" }, so: "c f f c f r11 c f b13 c x b20", t: "“He bets,” says the slate. “But he looks at you while he does it. What does he want to find out?”", x: "“A pair of 4s,” says the slate. “He wanted to find out if you are afraid of a king.”" },
        5: { pos: "BB", me: "Ts9d", run: "8sAhQsJh6h", with: { hart: "As7c" }, so: "c c f f f x x x x b7 c f b16 r50", x: "“An ace and a 7,” says the slate. “He never lets go of an ace.”" },
        6: { pos: "HJ", me: "KcKs", run: "5hAc9s7c4h", with: { hart: "5c7s" }, so: "f r7 c f f f b6 c x b10 c x b35", t: "“You have a pair of kings,” says the slate. “You have checked 2 times, and he has bet 2 times. He is not angry with you. So why does he do it?”", x: "“A 7 and a 5,” says the slate. “2 pair. Kings are only big when they come with others.”" },
        7: { pos: "HJ", me: "6s6h", run: "JhJcAs8h5c", with: { hart: "2sJs" }, so: "f r7 c f f f b6 c x b21" },
        8: { pos: "BB", me: "9dQh", run: "QdKh2s5h6s", with: { hart: "TcKs" }, so: "c f f f f x b2 c b3 c x b14", x: "“A king,” says the slate. “He always says thank you when he gets one.”" },
        9: { pos: "CO", me: "AhJc", run: "5d6hJdAcQh", with: { hart: "4dQd" }, so: "f f r7 c c f x b17 c f" },
        10: { pos: "BTN", me: "8s8d", run: "3dAh8h5h6c", with: { hart: "Ad3s" }, so: "f f f r7 c f x b12 c x b30 r100" },
        11: { pos: "CO", me: "QdAs", run: "5s4d3h9c9d", with: { hart: "Kc9h" }, so: "f f r7 c f f x b10 c x x x b35", x: "“A king and a 9,” says the slate. “The last card was a 9.”" },
        12: { pos: "BB", me: "8hAs", run: "Jh3c2hQsAc", with: { hart: "AdJs" }, so: "c f f f f r9 c b6 c x x b16 r60", t: "“The ace came last,” says the slate, “and it came for both of you.”", x: "“An ace, too,” says the slate. “And a jack. He already had the jack.”" },
        13: { pos: "BTN", me: "Ac4h", run: "JdAs3d4cAh", with: { hart: "KhQs" }, so: "f f f r7 c c x x b16 c f x b40 c b50", x: "“A king and a queen,” says the slate. “Nothing. He wanted to know if you believe everything that is said politely.”" },
        14: { pos: "CO", me: "KsQs", run: "4dJs5dAhQd", with: { hart: "3hAd" }, so: "f c r7 c f c c x x x x x x x x x x x b17 f f" },
        15: { pos: "BB", me: "6dAs", run: "Js2s9s6hTd", with: { hart: "Jd4d" }, so: "c f f f c x x b5 c f b8 r33 c x b45" }
      }),
      must: { k: "clean", n: 78, t: "Decide at least 78% like the coach." }, aim: { k: "lay", n: 7, t: "Fold a pair or better that is beaten. 7 times." },
      ev: [{ h: 5, who: "adele", t: "“Is she pretty?” asks Adele. “I was 15,” says the man in the suit. “I only remember that it smelled of vanilla.”" }, { h: 9, who: "basil", t: "Basil puts an ice cream in front of him, vanilla, on the house. The man in the suit looks at it until it has melted. He says thank you 2 times." }],
      w: "The man in the suit buttons his jacket. “You did not tell me what I wanted to hear,” he says. “Thank you.” The money stays on the table. When he has gone, Rosalind comes out from behind the curtain. “I am not going to spend that,” says the slate.",
      l: "The man in the suit buttons his jacket. “Sometimes you believed me when I had nothing,” he says. “People do. It is the suit.” The money stays on the table. When he has gone, Rosalind comes out from behind the curtain. “I am not going to spend that,” says the slate." },
    { t: "12 years and a price tag", by: "lorenz", who: ["undine", "lorenz", "adele", "rosalind", "basil"], a: `At half past 7 the siren sounds. When you get to the boat, Lorenz is already standing in it, and his life jacket is closed up to his chin. It is only an exercise. “The first one again,” somebody calls, and stops the clock.
Later, in the booth, he is still wearing the jacket. “Will I ever have to jump?” he asks. Basil laughs. Lorenz does not.
In his open bag lie swimming trunks. They have been in there for 12 years, and the price tag is still on them.
“He always looks as if he were ready,” says the slate. “Do not wait until he is. Give him something to do.” Today you sit on the other side of Basil, so that you can see him better.`,
      rule: exam({
        1: { pos: "BTN", me: "AhTc", run: "Kh7s6d7d2s", with: { lorenz: "9hAd" }, so: "f f f r5 f c x", t: "“He checks,” says the slate. “He sits there as if he were just about to jump. Look at his feet. They are under the chair.”" },
        2: { pos: "BTN", me: "Th8s", run: "Ac8hJd9d7h", with: { lorenz: "4cAd" }, so: "f f f r5 f c b4 c b7 c x" },
        3: { pos: "CO", me: "AdQs", run: "4hTs4d6d4s", with: { lorenz: "9c9s" }, so: "f c r7 f r33 f f c x", t: "“He raised, and now he checks,” says the slate. “The first one in the jacket is the one who holds the rope.”", x: "“A pair of 9s,” says the slate. “Better than what you had. But he did not want to go into the water with it.”" },
        4: { pos: "BTN", me: "9cTc", run: "Qs9sJd4dTh", with: { lorenz: "TsKh" }, so: "f f c r7 f c c b12 f c b17 c b55", t: "“12, then 17, now 55,” says the slate. “That is not the rope any more.”", x: "“A king and a 10,” says the slate. “A straight. When he really jumps, stay on the quay.”" },
        5: { pos: "BTN", me: "TdKs", run: "JsQs8h6d5h", with: { lorenz: "6h4h" }, so: "f f f r5 f c x" },
        6: { pos: "BB", me: "AcKs", run: "AhTc3c3hTs", with: { lorenz: "QhAs" }, so: "f r5 f f c r25 c f" },
        7: { pos: "BTN", me: "QcAh", run: "Jh6s5s9s3d", with: { lorenz: "2sKs" }, so: "f f c r7 f c c b14 f c b35", x: "“2 spades,” says the slate. “The 4th one on the table was not needed. He had been swimming since the turn.”" },
        8: { pos: "BTN", me: "6s8s", run: "Jh7d8c3h9c", with: { lorenz: "7c6c" }, so: "f f f r5 f c x x x" },
        9: { pos: "BB", me: "Ad2d", run: "TcAs7d6c5d", with: { lorenz: "JcJh" }, so: "f r5 f c c r30 c f f", x: "“A pair of jacks,” says the slate. “He put them away as soon as he saw the ace.”" },
        10: { pos: "BTN", me: "Qh9s", run: "9hQsAc2h4c", with: { lorenz: "5cAs" }, so: "f f f r5 f c x" },
        11: { pos: "BTN", me: "AhJd", run: "7c8c2cAs9s", with: { lorenz: "Qd9c" }, so: "f f c r7 f c f x x b10", x: "“A 9 and one club,” says the slate. “He was hoping that somebody would throw him a second one.”" },
        12: { pos: "CO", me: "KcJs", run: "7c8d2c9dTc", with: { lorenz: "3c3s" }, so: "f f r5 f c f x" },
        13: { pos: "BTN", me: "KsTc", run: "3d4h5cTd8h", with: { undine: "AdTs", lorenz: "9sAh" }, so: "f f f r5 c c x x", t: "“2 people check,” says the slate. “One of them because she is bored, and one of them because he is afraid. You do not have to know which is which.”" },
        14: { pos: "BTN", me: "5d6d", run: "QdQs9s6sQc", with: { lorenz: "ThJh" }, so: "f f c r7 f c c x x x b9 f", x: "“A jack and a 10,” says the slate. “He was only making a little noise, so that nobody asks him anything.”" },
        15: { pos: "BTN", me: "KsJd", run: "QdKh7c7sKd", with: { lorenz: "Th7h" }, so: "f f c r7 f c c x x b17 c f b40 c b135", x: "“3 of a kind and 2 kings,” says the slate. “This time he really jumped. And then he landed on you.”" }
      }),
      must: { k: "clean", n: 75, t: "Decide at least 75% like the coach." }, aim: { k: "win", n: 8, quiet: 1, t: "Win 8 hands because everybody folds to your bet." },
      ev: [{ h: 3, who: "undine", t: "Undine has seen the price tag, too. She looks at it, then at the life jacket, then at Lorenz. She does not say anything. With Undine you can hear that." }, { h: 8, who: "lorenz", t: "“If you are the first one in the jacket, you hold the rope,” says Lorenz to his cards. “It is always the second one who has to jump.” He has never said that out loud before." }],
      w: "120 lanterns are left. You walk home under them, and behind you 2 people are talking. “At 5,” you hear Undine say. “At the steps. Nobody is awake then.” “I am not awake then, either,” says Lorenz. After a while he asks: “Which steps?”",
      l: "“You let him off too easily,” says the slate. “Not everybody does.” 120 lanterns are left, and behind you 2 people are talking. “At 5, at the steps,” you hear Undine say. “Nobody is awake then.” Lorenz does not answer. After a while he asks: “Which steps?”" },
    { t: "The ball has a plug", by: "silvan", who: ["silvan", "undine", "lorenz", "adele", "basil"], a: `“My dear colleague!” A man with a bow tie stands in the door. Under his arm he has a crystal ball, and a cord hangs out of it. “Silvan, from the next bay. Is there an outlet?”
He has heard that Rosalind cannot speak any more. He would like to buy the booth, and he has brought the contract along. “With me everybody gets married,” he says. “Everybody! People do not want to know. They want to hear.”
He plugs in the ball. It glows for 20 seconds, and then it goes dark. “That is how long you have,” he says. “The future does not wait.”
“He talks so that you do not count,” says the slate.`,
      rule: exam({
        1: { pos: "HJ", me: "KcAs", run: "9cQsKh8d2c", with: { silvan: "7h6h" }, so: "f r5 c f f f x x x b9", x: "“A 7 and a 6,” says the slate. “The ball was not even warm yet.”" },
        2: { pos: "BTN", me: "Ts8s", run: "Ad5d8hQc7s", with: { silvan: "JcAh" }, so: "f f c r7 c f c b26 f c b75", t: "“75,” says the slate. “And he has stopped talking. Since when?”", x: "“An ace,” says the slate. “Since the flop. He was afraid that it could get away.”" },
        3: { pos: "SB", me: "7h6s", run: "Ac7cAsKc8s", with: { silvan: "Qs9c" }, so: "f f f c r9 c f x b17 c x b33", x: "“A queen, a 9 and a cord,” says the slate." },
        4: { pos: "CO", me: "7h6h", run: "5s2c7c3s4h", with: { silvan: "7dAh" }, so: "f f r5 c c f x b6 c f x x x b19" },
        5: { pos: "CO", me: "TdTs", run: "Jh2d7h9d3h", with: { silvan: "JdQs" }, so: "f c r7 c f c c x b9 c c f x b28 c f x b80" },
        6: { pos: "BB", me: "QcKh", run: "Qh5sAh6c3s", with: { silvan: "JhTs" }, so: "r8 f f f f r32 c x b50 c x x x b118", t: "“118,” says the slate. “Count what he has told you so far. Then count what he has shown you.”", x: "“A jack and a 10,” says the slate. “In his town that would have been a wedding.”" },
        7: { pos: "BTN", me: "KhQd", run: "4d7c9sJh5s", with: { silvan: "8hTc" }, so: "f f c r7 c c c x x x x b24 f f c b45", x: "“A 10 and an 8,” says the slate. “A straight. Now and then somebody really does get married.”" },
        8: { pos: "CO", me: "Ac8c", run: "Ah8h7d4h5d", with: { silvan: "7c8s" }, so: "f f r5 c f f x b8 r30 c x b39" },
        9: { pos: "SB", me: "Qc8c", run: "9c8s5sAhJd", with: { silvan: "Qd2d" }, so: "f f f c r9 c f x b12 c x b31" },
        10: { pos: "SB", me: "AdTh", run: "TdTc8s2hQs", with: { silvan: "Jd8h" }, so: "f f f c r9 c c b20 c f x b34" },
        11: { pos: "SB", me: "6sAh", run: "6dQd5h2cQs", with: { silvan: "2sKs" }, so: "f f f c r9 c c x b30 f c x x x b65", x: "“A king and a 2,” says the slate. “He looked at the ball first and at his cards later.”" },
        12: { pos: "HJ", me: "AsQc", run: "JdTs7d4cKs", with: { silvan: "8h9d" }, so: "f r5 c f f f x x b13 r50", t: "“He raised on the flop, and now he bets,” says the slate. “And you do not even have a pair. It is a nice hand, but for whom?”", x: "“A 9 and an 8,” says the slate. “A straight since the flop.”" },
        13: { pos: "SB", me: "KhAh", run: "9cKdQs3sJd", with: { silvan: "7dKc" }, so: "f f f f r5 c b8 c b20 c x b50" },
        14: { pos: "SB", me: "9d7d", run: "AsQc7s8s6c", with: { silvan: "3cAh" }, so: "f f f f r5 c x b7 c x b17 c x b31" },
        15: { pos: "SB", me: "9hKd", run: "5s4cAcJc2s", with: { silvan: "8c5c" }, so: "f f f c r9 c c x b9 f c x b45", x: "“2 clubs,” says the slate. “The ball was glowing the whole time. He forgot to look at it.”" }
      }, { clock: 20 }),
      must: { k: "clean", n: 82, t: "Decide at least 82% like the coach." }, aim: { k: "take", who: "silvan", n: 600, t: "Win 600 chips or more from Silvan, all hands together." },
      ev: [{ h: 4, who: "silvan", t: "“I see a journey,” says Silvan with closed eyes. “I see a train!” Your ticket is sticking out of your jacket. Basil pushes it back in with one finger." }, { h: 9, who: "adele", t: "“Will he call?” asks Adele. “On Sunday!” calls Silvan at once. “With flowers!” Adele looks at him for a long time. “You cannot call with flowers, dear,” she says." }],
      w: "Silvan winds up his cord. “Your voice is good,” he says to the slate, and he means you. He leaves the contract there, just in case. Rosalind reads all of it. Then she folds it until it is very small and pushes it under the short leg of the table. Now nothing wobbles any more.",
      l: "“You believed me 3 times,” says Silvan while he winds up his cord. “That is a good start.” He leaves the contract there, just in case. Rosalind reads all of it. Then she folds it until it is very small and pushes it under the short leg of the table. Now nothing wobbles any more." },
    { t: "Somebody is singing", by: "rosalind", a: `At 5 in the morning somebody is singing on the quay. It is a deep voice, and it knows all the verses. Rosalind is standing on a ladder and taking down lanterns. Then she sees you at the window.
She comes down, step by step. “26 years,” she says. “He will call. It will be all right. You will be rich. One morning I thought: if I had no voice, I would not have to lie any more.”
In the evening she sits there with her slate as if nothing had happened. “Today the bad news,” it says. “The hardest one of all is this: you have a good hand, and you have lost.”`,
      c: { t: "Before the others come, she looks at you. She does not take the chalk. “Are you going to tell them?”", o: [{ l: "“I was asleep,” you say", mk: "lanternbaysleep", r: "“I sleep badly, too,” says Rosalind. It is the first joke that you have heard from her. Then the door opens, and she already has the chalk in her hand." }, { l: "“No. But you should,” you say", mk: "lanternbaytell", r: "She turns the chalk between her fingers until they are white. “On the last evening,” she says. “When nobody can ask for their money back.”" }] },
      rule: exam({
        1: { pos: "BTN", me: "KsKh", run: "Tc7sAdJd6d", with: { basil: "AhTh" }, so: "f f f r6 c f b13", t: "“A pair of kings,” says the slate. “You have waited for it all evening. And now there is an ace.”", x: "“An ace and a 10,” says the slate. “I am sorry. I have to practice that. I am sorry.”" },
        2: { pos: "CO", me: "JcJs", run: "Ad2s9s8cKs", with: { basil: "8s9d" }, so: "f f r6 c f c x b6 c c x b37 c f x b150" },
        3: { pos: "HJ", me: "KsTs", run: "9s5s6sTdAh", with: { basil: "8d7s" }, so: "f r6 c f f f b11 r36", t: "“Not everything is bad news,” says the slate." },
        4: { pos: "BTN", me: "3cAc", run: "3hTh6cJc3s", with: { undine: "3dJs" }, so: "f f f r6 f c x x x x b6 r25 r75", t: "“3 of a kind,” says the slate, “with an ace. You do not get anything better tonight. And now she raises.”", x: "“3 of a kind,” says the slate, “and 2 jacks. That is a full house. Nobody does anything wrong when that happens.”" },
        5: { pos: "CO", me: "9d9h", run: "Ac6h5s3dTc", with: { adele: "AdTd" }, so: "c f r7 f f f c b10 c b11 r55 c b128", t: "“A pair of 9s,” says the slate. “It was good when you got it. Who has bet since then, and how often?”", x: "“2 pair,” says the slate. “She did not want to tell you. But she did.”" },
        6: { pos: "UTG", me: "KcAs", run: "7hTsAh8h3h", with: { basil: "7sAc" }, so: "r6 c f f f f b11 r38 c x b155", t: "“An ace and a king,” says the slate, “and an ace on the table. And Basil raises. When has Basil ever raised?”", x: "“An ace and a 7,” says the slate. “2 pair. And your king is only a king.”" },
        7: { pos: "SB", me: "QdTs", run: "JsTc4h6c9d", with: { basil: "6hKh" }, so: "f f f f r6 c b6 c b8 c x b13" },
        8: { pos: "BB", me: "JdJh", run: "9c7c6c9h3c", with: { basil: "9sTd" }, so: "c c f f c r13 c f f b23 c b55 r164", x: "“3 nines,” says the slate. “You were ahead until the 4th card came. It was the wrong one.”" },
        9: { pos: "HJ", me: "TcTh", run: "AhJc3h4hTs", with: { undine: "3d3s" }, so: "f r6 f c f c x b19 r60 f" },
        10: { pos: "CO", me: "8c8h", run: "As9d7h8dAc", with: { basil: "7d9c" }, so: "f f r6 c f c x b6 c f b31 r95" },
        11: { pos: "HJ", me: "AhTh", run: "Jh3hAc8sJd", with: { basil: "QdJs", adele: "JcQc" }, so: "f r6 c f f c x b14 c c x b20 c c b135" },
        12: { pos: "SB", me: "7sAd", run: "5cQc6c7d8d", with: { basil: "9hKs" }, so: "f f f f r6 c x x b4 c x b23", x: "“A 9,” says the slate. “Then it is a straight. It was lying there like an open door.”" },
        13: { pos: "BTN", me: "9cJd", run: "Ad9h4c2d5h", with: { basil: "TsAh" }, so: "f f f r6 c f x b5 c b20" },
        14: { pos: "BB", me: "AdAh", run: "ThAc8sKsTs", with: { undine: "TcQc" }, so: "c c f f c r13 f c f b15 c x x x b50", t: "“A pair of aces, and a 3rd one on the table,” says the slate. “I have nothing sad to say about that.”" },
        15: { pos: "BB", me: "AcJs", run: "2sJd5dKh9s", with: { rosalind: "Kc5h" }, so: "c f f f c r11 c c x b17 c c x b40 f r172", t: "“This is me,” says the slate. “And I have some bad news.”", x: "“2 pair,” says the slate. “You see? I can say it. It only has to be true.”" }
      }),
      must: { k: "clean", n: 78, t: "Decide at least 78% like the coach." }, aim: { k: "cost", n: 30, t: "Give away no more than 30 chips by mistakes after the flop." },
      quiz: [{ h: 11, who: "rosalind", t: "“Adele bets 135,” says the slate. “She has only called until now. What did the last card do?”", o: [["It gave somebody 3 jacks", 1, "“It gave both of them 3 jacks,” writes Rosalind, “Adele and Basil. That hardly ever happens. You only have to be sad about it once.”"], ["Nothing. A jack was already there", 0, "“That is the point,” writes Rosalind. “Whoever had one before has 3 now. It was both of them.”"], ["It made your aces better", 0, "“They are as good as before,” writes Rosalind. “Only the others are better. Both of them had a jack.”"]] }],
      ev: [{ h: 4, who: "lorenz", t: "Lorenz has come too late, for the first time in 12 years. His hair is wet. “It rained,” he says. It did not rain. Undine looks at the ceiling." }, { h: 8, who: "adele", t: "“Somebody was singing this morning,” says Adele. “At my age one is always awake at 5.” Rosalind writes something on the slate and wipes it off before anybody can read it." }],
      w: "“Good hands are the worst,” says Rosalind when you are alone. She just says it, out loud. “You cannot let go of them, because they were good once.” She looks at her slate for a while. Then she puts the chalk into her pocket and not into the box.",
      l: "“You could not let go of them,” says Rosalind when you are alone. She just says it, out loud. “I know that. They were good once.” She looks at her slate for a while. Then she puts the chalk into her pocket and not into the box." },
    { t: "Will he call?", by: "adele", a: `Adele is the first one tonight. She puts her cushion on the chair, sits down, gets up again and closes the door.
“11 years,” she says. “Every evening of the season.” She takes off her glasses. “He said he would call. It was in May, and he had his hat in his hand. I was 22.”
Then she puts her glasses on again and looks at you very carefully. “So, dear. Will he call?”
The slate lies on the table, and it is empty. Rosalind looks at her hands. This time nobody helps you. Outside, the last 30 lanterns are swinging in the wind.`,
      c: { t: "Adele waits. She is good at that.", o: [{ l: "“No,” you say", mk: "lanternbayno", r: "Adele breathes out, and it takes quite a while. “Finally,” she says. “I have been waiting for that for 11 years.” Then she pats your hand. “It was not so hard, was it?”" }, { l: "“Do you have a telephone?” you ask", mk: "lanternbayphone", r: "“No,” says Adele. “I had it taken out. It was always somebody who wanted to sell me a carpet.” She looks very pleased. “Nobody has ever asked me that. And they call it seeing.”" }] },
      rule: exam({
        1: { pos: "HJ", me: "JdQd", run: "3h6c5dTh2h", with: { adele: "AdTc" }, so: "f r6 f f f c x", t: "“She checks,” says the slate. “Adele has time. Do you?”", x: "“An ace and a 10,” says the slate. “She would have liked to keep it. But not for money.”" },
        2: { pos: "UTG", me: "8c8s", run: "2c2h6hTd7c", with: { adele: "2dAd" }, so: "r6 f f f c f b12 c b35", t: "“12, and then 35,” says the slate. “From somebody who can wait for 11 years.”", x: "“3 of a kind,” says the slate. “She has had it since the flop.”" },
        3: { pos: "CO", me: "Ac9d", run: "4c8c9cThTc", with: { adele: "TdKd" }, so: "c f r7 f f f c x" },
        4: { pos: "SB", me: "TcQd", run: "6hJh2hJsJd", with: { adele: "KhQh" }, so: "f f c c r11 f c f b26 r90", x: "“2 hearts,” says the slate. “She does not often get so many at once.”" },
        5: { pos: "BTN", me: "JcQs", run: "Th7s2c3cAs", with: { undine: "3d3s", adele: "AcTc" }, so: "f c f r7 f c c x x" },
        6: { pos: "BTN", me: "Th9h", run: "4h5dTcAs9d", with: { undine: "JdJc", adele: "KcKd" }, so: "f r6 f c f c x b18" },
        7: { pos: "BTN", me: "QsQc", run: "5hJs4sJc4d", with: { adele: "KcKd" }, so: "f r6 c r24 f f c f x x b40 c x", t: "“She has called 40, and now she checks,” says the slate. “What is she waiting for?”", x: "“A pair of kings,” says the slate. “She was waiting for you.”" },
        8: { pos: "BTN", me: "QdQh", run: "4c7h3sQs8d", with: { adele: "AhKh" }, so: "f r6 c r24 f f c f x" },
        9: { pos: "BTN", me: "JhTs", run: "5c2c9h9c3h", with: { adele: "AsQd" }, so: "f c f r7 f f c x" },
        10: { pos: "UTG", me: "8s8h", run: "Kd2cQh8c6s", with: { basil: "4s6d", rosalind: "Kc3d" }, so: "r6 c f f f c x b10 c r45", x: "“That was me,” says the slate. “A pair of kings. Adele only watched.”" },
        11: { pos: "CO", me: "TsTh", run: "Jd7h5cAs7d", with: { adele: "KdTd" }, so: "c f r7 f f f c x" },
        12: { pos: "HJ", me: "7c7d", run: "4c9h8s4s3s", with: { adele: "KcTs" }, so: "f r6 f f f c x" },
        13: { pos: "CO", me: "3c3s", run: "6d9h7hTsQh", with: { basil: "4c5d", adele: "JsJd", rosalind: "9sJc" }, so: "r6 c c c f f x b20" },
        14: { pos: "HJ", me: "QsKh", run: "9s4sQhQcJd", with: { adele: "9d9h" }, so: "f r6 f f f c x b7 r29", x: "“3 of a kind,” says the slate. “She raised once, very quietly. Did you hear it?”" },
        15: { pos: "BB", me: "AhAc", run: "8s6hTs2h5s", with: { undine: "Ad3d", adele: "QcQd" }, so: "f r8 f r23 f r55 c c", x: "“A pair of queens,” says the slate. “For once she was the one who did not want to let go.”" }
      }),
      must: { k: "clean", n: 78, t: "Decide at least 78% like the coach." }, aim: { k: "wrong", n: 1, t: "Make no more than one mistake." },
      ev: [{ h: 4, who: "adele", t: "“Do you know why I come?” asks Adele. “For 10 minutes somebody holds my hand and looks at me. At the doctor's that costs more, and he looks at his computer.”" }, { h: 9, who: "basil", t: "Basil has brought her a cup of cucumber. Adele eats it all up. “Terrible,” she says. “Is there more?” It is the first time that anybody has asked him that." }],
      w: "“With Rosalind I always got flowers, too,” says Adele at the door. “But I like you, dear. You leave something out.” Rosalind holds the door open for her. She opens her mouth, and then she closes it again. “I know,” says Adele. “Tomorrow is the last evening.”",
      l: "“Today I won too much,” says Adele at the door. “That is what happens when one stops waiting.” Rosalind holds the door open for her. She opens her mouth, and then she closes it again. “I know,” says Adele. “Tomorrow is the last evening.”" },
    { t: "One lantern", by: "rosalind", f: ["night", 16], a: `The wind has come. The line above the water is empty, and only the lantern above the booth is still burning. They are all there, in wet coats, close together. Basil has brought what is left: 2 buckets of cucumber.
“It is the last evening,” says Undine. “Tell us something true.”
Rosalind takes the slate, wipes it clean and puts it under her chair. Then she clears her throat. Lorenz drops his cards.
“Good evening,” says Madame Rosalind. “First we play. Then I am going to tell each of you one thing. It is going to be true, and nobody gets their money back.”`,
      rule: exam({
        1: { pos: "HJ", me: "KhQc", run: "2dAhQs5h8s", with: { basil: "9d8h" }, so: "f r6 c c f f x x x b11 c f x b16", x: "“An 8 and a 9,” says Rosalind. It is strange to hear it." },
        2: { pos: "SB", me: "AcQc", run: "TsJh6dQd4d", with: { lorenz: "9h9s" }, so: "f r6 f f r24 f c", t: "“Lorenz checks,” says Rosalind. “I am not going to say anything about that. I only have a voice again. You have eyes.”" },
        3: { pos: "BB", me: "Kc6c", run: "6dTs2d7hAc", with: { rosalind: "JsJc" }, so: "f f f f r5 c b7 c x b12 r45" },
        4: { pos: "CO", me: "KhJd", run: "JsTs7cQh9s", with: { basil: "JhKd" }, so: "f f r6 c f c x b14 r50 f" },
        5: { pos: "BB", me: "QhJc", run: "3cQd5sKc9d", with: { rosalind: "6h5h" }, so: "c f f f c r11 c c x b17 f c x", t: "“This is me,” says Rosalind. “I have called 2 times. What do I do that with?”", x: "“A pair of 5s,” says Rosalind. “I only wanted to have a look at you.”" },
        6: { pos: "CO", me: "AhJh", run: "8dKsTcAs2h", with: { undine: "7d7s" }, so: "f f r6 c r30 f c f b45", x: "“A pair of 7s,” says Rosalind. “She had already packed.”" },
        7: { pos: "BTN", me: "ThJh", run: "5sJcAdJdKc", with: { basil: "Qd5d", undine: "As8s" }, so: "r5 f c c c c b9 r45 f f" },
        8: { pos: "BB", me: "3cJs", run: "3h3s8cJdQc", with: { undine: "3dKc" }, so: "c c f f f x b5 f r17 c x b55", x: "“A king and a 3,” says Rosalind. “She had the same 3 of a kind as you. She will swim it off.”" },
        9: { pos: "SB", me: "AhQc", run: "Kd5cTcJdJs", with: { basil: "4d8d" }, so: "f f f f r6 c x x b9 r33", x: "“2 diamonds,” says Rosalind. “He was still waiting for one. He always waits for one.”" },
        10: { pos: "CO", me: "JhKc", run: "2sJcTc6s5h", with: { lorenz: "8c6c" }, so: "f f r6 f f c x b7 c b10 c x" },
        11: { pos: "SB", me: "TdAh", run: "7h2sKhTsQs", with: { basil: "AcKs" }, so: "f f f f r6 c b4 c b7 c x b33", t: "“The small scoop, the small scoop,” says Rosalind, “and now the big one.”", x: "“An ace and a king,” says Rosalind. “A pair of kings. I hope that he never learns to hide it.”" },
        12: { pos: "CO", me: "QhQs", run: "Th7sJhAh7h", with: { basil: "4cAs" }, so: "f f r5 c f f x b3 c x b19" },
        13: { pos: "SB", me: "QhQs", run: "6sAs5h7h5d", with: { lorenz: "4c4h" }, so: "f r5 f c r25 f c f x b21 c x x" },
        14: { pos: "BB", me: "6h4c", run: "Js6d5s3hJd", with: { basil: "5d3d" }, so: "c c f f f x x x x b7 r24 f" },
        15: { pos: "BB", me: "9h6h", run: "3hTs9d5s8d", with: { rosalind: "AcTc" }, so: "f f f f r5 c b3 c b20" },
        16: { pos: "SB", me: "7c7d", run: "4h7hKdQsTc", with: { basil: "Kh3h" }, so: "r5 f f c c c x b20 f f r65 c b115 c x b15", t: "“This is the last hand of the season,” says Rosalind. “Look at it for as long as you like.”" }
      }),
      must: { k: "clean", n: 83, t: "Decide at least 83% like the coach." }, aim: { k: "read", n: 9, t: "Say what somebody holds after the flop, and be right. 9 times." },
      ev: [{ h: 3, who: "rosalind", t: "“You do not want to go south,” says Rosalind to Basil. “You want somebody to ask you to stay.” It is very quiet. “Stay,” says Adele. “Who else is going to eat all that?”" }, { h: 7, who: "undine", t: "“The letter,” says Rosalind. “It is gone,” says Undine. “Yesterday I laid it on the wall, under a stone. And this morning there were 2 apples.” She has one of them with her. She does not eat it." }, { h: 11, who: "lorenz", t: "“And I cannot swim,” says Lorenz, before Rosalind can say it. He is not wearing the jacket. “But from the steps to the boat I can. Since this morning. It is not pretty.”" }],
      w: "“And I, dear?” asks Adele at the very end. “He will not call,” says Rosalind. “I know,” says Adele. “And Thursday?” “The season is over.” “I know that, too. I bake on Thursdays.” Rosalind looks for her slate, and then she remembers. “At 3?” she asks.",
      l: "“You looked at your own cards again,” says Rosalind to you. “And I, dear?” asks Adele. “He will not call.” “I know. And Thursday?” “The season is over,” says Rosalind. “I know that, too,” says Adele. “I bake on Thursdays.” Rosalind thinks about it. “At 3?” she asks." }
  ],
  match: { t: "The other chair", f: ["duel", 1500, 8], a: `On the next evening the booth is half empty. The curtain is gone, and the moons are rolled up. Rosalind turns the table around until the chair of the clients stands on her side, and sits down in it.
“The woman in uniform once told me something,” she says. “You look at shoes, she said. Look at what they do when it costs them something.” She lays her hands on the table, like everybody who has ever sat there. “I have never been in this chair. I would like to know what you see.”
Then she looks under the table all the same. “New laces,” she says, and cuts the deck.`,
    w: "Rosalind looks at the last card for a long time. “I knew what you had,” she says, “and you knew that I knew it.” She laughs, and this time you can hear it as far as the lifeboat. Then she gets up and reaches for the drawer under the table.",
    l: "“The left foot,” says Rosalind, and pulls in the chips. “It taps when you have nothing. Do not worry, nobody else sees it.” Outside the lantern is still burning. “I leave it on,” she says. “Come back when your foot has calmed down.”" }
});
})(typeof self !== "undefined" ? self : this);
