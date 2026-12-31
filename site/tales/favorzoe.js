/* A favor for Zoe: for 2 years she has been losing against one single name on the internet, and on Saturday she is going to meet it. What the parts of a favor mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "favorzoe", favor: "zoe", name: "DragonSlayer44", shape: "run", hints: 4, f: ["night", 18], lesson: "rt-raised-again", purse: 200,
  line: "Zoe beats everybody on the internet, except for one. On Saturday he is coming.", skill: "When somebody raises you again",
  how: "At this table everybody raises, and then somebody raises again. The same raise can mean everything or nothing, so look at the person first and at your cards second. Somebody who does it all the time often has very little. Then call with a good hand, or raise once more. Somebody who has been quiet for an hour and suddenly wakes up has aces or kings. Then even 2 queens go away. It costs you one raise, and it saves you a whole pile of chips. DragonSlayer44 hardly ever raises a second time, and when it happens, it is true. But on the internet nobody has a face. At a table everybody does. So look at it, and listen.",
  who: ["zoe", "theo", "lasse", "vera", "elke"],
  people: {
    elke: { name: "Elke", he: "she", style: "tag", mind: 1, own: { glue: 1.1 }, ploys: { actor: .95 }, next: ["trap", "float", "shows"], temper: 0, who: "82, Zoe's grandmother. She would like to know if everybody here is eating enough.",
      habit: "When Elke sighs, she has a wonderful hand. When she sits up straight and puts her chips down with a bang, she has nothing.", beat: "Turn everything around. When she says “oh dear”, get out of the way.", first: "Don't mind me. I am only waiting with you.", up: "That was very clever, dear. Are you eating enough, too?", down: "Oh dear. Is all of that for me?", seen: "You looked at the door. Zoe does that, too.", ok: "You may come for lunch. It is always at 12.",
      face: { skin: "#efcdb4", hair: ["#e9e5df", "curls"], top: ["#8f6aa0", "cardigan"], glasses: "round", age: 2, jaw: "round", mouth: "smile", cheeks: 1, back: "#22313c" } }
  },
  a: `“I'm going to tell you something,” says Zoe, “and you must not laugh.” She has turned off her telephone. You have never seen that before.
She plays at 12 tables at once, and she beats everybody. Only one of them she does not beat. DragonSlayer44. For 2 years, every evening at half past 7, he sits down across from her, and at 9 he is gone. 41,000 hands. When she has nothing, he calls. When she has something, he folds.
“And then he writes GOOD GAME,” says Zoe. “In capital letters.” She pulls the hood over her head. “I have invited him. For Saturday, up here, with real cards. And now I have to know who he is before he finds out who I am.”`,
  b: `On Sunday at noon all 5 of Zoe's screens are black. There is a tablecloth on the box that one of them came in. Zoe has cooked broccoli. It is gray.
“Delicious,” says Elke and looks at the door.
“You are bluffing,” says Zoe.
“Where did you learn that?” asks Elke. She is very proud.
At half past 7 Zoe's telephone buzzes. DragonSlayer44 would like to play. Zoe looks up. Elke is sitting across from her, with her reading glasses on her nose and the telephone in her hand. “You're 3 feet away from me,” says Zoe.
“You play so badly when I look at you, dear,” says Elke.`,
  gift: ["The 3rd fork", `In Zoe's kitchen there was one fork. Now there are 3 of them, and on the handle of one stands your name, on a label that she usually uses for cables.
“It stays with me,” says Zoe. “When you want to use it, you have to come over. That is the whole trick.” She puts it back into the drawer, next to the other 2.
“I have that from my grandmother,” she says.`],
  parts: [
    { t: "One chair, one fork", by: "zoe", who: ["zoe", "theo", "lasse", "vera", "+minds"], rule: { play: { zoe: { style: "station", own: { glue: 1.2 }, ploys: { sheriff: .9 } } } }, a: `Zoe's apartment has 5 screens, one chair and one fork. Theo is sitting on a box, very carefully. He owns 3 hotels, and he has never sat on a box.
Zoe turns on the wall. It is full of numbers. “He is a team,” she says. “At least 4 people, in another time zone. They work in shifts.”
“And what do they write?” asks Vera.
“GOOD GAME. And after that: ARE YOU EATING ENOUGH?” Zoe's voice gets very low. “That is psychological warfare.”
Lasse coughs into his glass.
“Tonight I play like him,” says Zoe. “I know every one of his moves by heart. Show me what you would do about it.”`,
      must: { k: "stack", n: 185, t: "Have at least 185 chips when you go home." }, aim: { k: "win", n: 1, bets: 2, show: 1, t: "He pays for everything, so let him pay: bet on 2 streets after the flop, and win with your cards on the table." },
      ev: [{ h: 6, who: "vera", t: "Vera walks along the wall and reads. “GOOD GAME. GOOD GAME. TAKE A SWEATER, IT IS GOING TO RAIN.” She turns around to Zoe. “And did it rain?” “Yes,” says Zoe. “How does he know where I live?”" }, { h: 13, who: "theo", t: "Theo is hungry. There are cables in the oven, and there is a fork in the drawer. “And when you have guests?” he asks. “You are the first ones,” says Zoe. She thinks about it. “I could wash it in between.”" }],
      w: "“Exactly,” says Zoe. “He pays for everything, so you let him pay.” She writes it on the wall, below the 41,000 hands. “I have known that for 2 years. And then it is half past 7, and he calls, and I think: this time he is going to believe me.” She looks at the numbers as if one of them could say that it is sorry.",
      l: "“You wanted to chase him away,” says Zoe. “I do that, too. He doesn't go.” She writes it on the wall, below the 41,000 hands. “I have known that for 2 years. And then it is half past 7, and he calls, and I think: this time he is going to believe me.” She looks at the numbers as if one of them could say that it is sorry." },
    { t: "What he knows about her", by: "vera", who: ["zoe", "theo", "lasse", "vera", "+good"], a: `HOW NICE, writes DragonSlayer44. SATURDAY SUITS ME WELL. SHALL I BRING ANYTHING?
“He is making fun of me,” says Zoe. She has not slept. “He knows me better than anybody, and I don't even know if he wears glasses.”
“Then let's have a look at what he sees,” says Vera and deals. “Tonight we don't look at the cards. We look at Zoe.”
Nobody has ever looked at Zoe for a whole evening. After 10 minutes her ears are red.
“When you have nothing, you talk faster,” says Vera. “And when you have something, you look at the door.”
“That is old,” says Zoe. “I did that when I was 4. It was about broccoli.”`,
      c: { t: "“So what do I write back?” asks Zoe. Her thumbs are waiting.", o: [
        { l: "“Bring money”", mk: "zoemoney", r: "BRING MONEY, writes Zoe. The answer comes at once, as if somebody had been sitting there with the telephone in their hand. HOW MUCH DO YOU NEED, DEAR? “DEAR!” says Zoe. “Do you see that? He wants to make me nervous.”" },
        { l: "“Only yourself”", mk: "zoeself", r: "ONLY YOURSELF, writes Zoe. The answer comes at once, as if somebody had been sitting there with the telephone in their hand. I WILL BAKE A CAKE. IT IS NO TROUBLE. “A cake,” says Zoe darkly. “What does he mean by that?” “Maybe a cake,” says Lasse." }] },
      must: { k: "net", n: -10, t: "Do not lose more than 10 chips tonight." }, aim: { k: "read", n: 2, t: "Do it like Vera: say what somebody is holding when only one person is left against you. Be right 2 times." },
      ev: [{ h: 6, who: "lasse", t: "“Does he ever stop?” asks Lasse. “At 9,” says Zoe. “In the middle of a hand, if he has to. Once I asked him why. MY SHOW IS ON, he wrote.” Lasse thinks about it for a while. “A disciplined man,” he says." }, { h: 13, who: "theo", t: "“Maybe he is only lonely,” says Theo. Everybody looks at him. “I have 900 beds,” says Theo. “I know what it means when somebody asks you if you are eating enough.” For a moment nobody says a word. “He is a DRAGON SLAYER,” says Zoe." }],
      w: "“You look at people as if they were an open book,” says Vera. “Most of them are. Only nobody reads them.” Zoe has been standing at the window for a while. “If he has seen all of that,” she says, “for 2 years, every evening. Then he has looked at me longer than anybody else.” It does not sound as angry as before.",
      l: "“You look at your own cards for too long,” says Vera. “They don't change any more. People do.” Zoe has been standing at the window for a while. “If he has seen all of that,” she says, “for 2 years, every evening. Then he has looked at me longer than anybody else.” It does not sound as angry as before." },
    { t: "He is late", by: "zoe", a: `On Saturday Zoe is wearing sunglasses. She has read that you do it like that. One chair at the table is free.
At 5 past 8 there is a knock. In the door stands a small woman with a cake tin, and she has a winter coat over her arm. “Grandma?” says Zoe. “Not NOW! I'm waiting for somebody.”
“I know, dear,” says Elke. “I only wanted to bring you your coat. It has been hanging at my place for 2 winters.” She looks at the free chair. “May I sit there until he comes?”
“Do you know how it works?” asks Theo kindly.
“A little,” says Elke. She puts on her reading glasses and looks at her cards. “Oh dear,” she says.`,
      must: { k: "stack", n: 190, t: "Have at least 190 chips at the end of the evening." }, aim: { k: "lay", n: 1, t: "Tonight somebody has more than you: fold a pair or better after the flop, and be right." },
      ev: [{ h: 6, who: "elke", t: "“Are 3 of the same any good?” asks Elke. “Very good,” says Theo kindly. “Oh dear,” says Elke. “Then I should not have thrown them away.” {zoemoney?“I have brought money, too,” she says and puts a small purse on the table.|“The cake is with nuts,” she says. “Somebody wanted to have one, I thought.”} Lasse looks at her for a long time." }, { h: 13, who: "zoe", t: "“He isn't coming,” says Zoe and takes off her sunglasses. “He is afraid of me.” Elke pats her hand. “Good game, dear,” she says. “Are you eating enough?” Somewhere in the house an elevator stops. Zoe's mouth is open. “Say that again,” she whispers." }],
      w: "“You saw it coming, and you went away,” says Elke to you. “That is what I always do with Zoe.” She cuts the cake. “44 is the year in which I was born. And all the nice names were taken.” “41,000 hands,” says Zoe. “2 YEARS!” “You never had time on the telephone, dear,” says Elke. “But at half past 7 you were always there. So I learned it.”",
      l: "“You always want to see it,” says Elke to you. “That is a good quality, but not here.” She cuts the cake. “44 is the year in which I was born. And all the nice names were taken.” “41,000 hands,” says Zoe. “2 YEARS!” “You never had time on the telephone, dear,” says Elke. “But at half past 7 you were always there. So I learned it.”" }
  ],
  match: { t: "Oh dear", f: ["duel", 1000, 7], hints: 3, a: `“I can't play against you,” says Zoe. “Not when I can see you.”
“Then your friend does it,” says Elke and shuffles. She does it like somebody who has been shuffling for 70 years. “If I win, you come to me for lunch. Every Sunday, at 12.”
“And if you lose?” asks Theo, who is on his 3rd piece of cake.
Elke thinks about it. “Then I come to her,” she says. “With a fork.”
Zoe looks at you. She has put on the winter coat, although it is warm in here, and she talks neither fast nor slowly. But she looks at the door for a moment. So she has something.`,
    w: "“Oh dear,” says Elke, and this time she means it. She counts the last chips into your hand. “That is because you can hear me. On the computer nobody hears me sigh.” Then she puts the lid on the cake tin. “Sunday at 12,” she says to Zoe. “I'll bring the fork, and you buy the broccoli.” Zoe says nothing. She nods, much too fast.",
    l: "“Oh dear,” says Elke and pulls everything over to her side. “Is that all of it?” Zoe has pulled the winter coat up over her face. You can't tell if she is laughing. “Lunch is at 12,” says Elke. “It has always been at 12.” “Once more,” says the coat. “I want to see how she DOES it.”" }
});
})(typeof self !== "undefined" ? self : this);
