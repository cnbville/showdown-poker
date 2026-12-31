/* A favor for Lasse: 3 knockout evenings around a slalom gate in the corridor of the hotel. What the parts mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "favorlasse", favor: "lasse", name: "Still on the way down", shape: "cups", hints: 6, f: ["cup", 1500, 5, 2], lesson: "tour-push-or-fold",
  line: "In the corridor of the hotel stands a slalom gate. Everybody goes through it, except for Lasse.", skill: "Do not brake halfway",
  how: "With 10 big blinds or less, a small raise is like a small brake. It costs you a quarter of your chips, and when somebody goes all-in behind you, you have to give it away, or you call in a spot that you did not pick. So take one of the 2 others: everything, or nothing. An all-in can win in 2 ways. All of them fold, or your hand holds. When somebody else goes all-in, only the second way is left for you. That is why you need a better hand to call than to push. And when only a few are left, many people sit still and wait until somebody else falls. That is the moment for you to go.",
  who: ["zoe", "theo", "vera", "remo", "lasse"],
  people: {
    remo: { name: "Remo", he: "he", style: "station", own: { glue: 1.2 }, ploys: { ladder: .95 }, next: ["delay", "block", "semi"], temper: 0, who: "46, won a big slalom 14 years ago. Provisionally.",
      habit: "Remo waits. As soon as only a few people are left, he folds nearly everything until somebody else has fallen.", beat: "When only 3 of you are left, take his blinds, again and again. He would rather give them to you than fall.", first: "Good evening. Remo. Winner, provisional.", up: "Congratulations. For now.", down: "I only stood there.", seen: "I would have believed that until the finish.", ok: "You stand well. I have an eye for that.",
      face: { skin: "#d39a74", hair: ["#8d9098", "short"], top: ["#b3202c", "jacket"], age: 1, jaw: "long", brow: "up", mouth: "smile", back: "#371a66" } }
  },
  a: `In front of the door to the big game stand 2 red poles with a small red flag, screwed onto boards. It is a slalom gate. Zoe goes through it, and Theo goes through it sideways, because of the glasses. Whoever wants to get to the table has to go through it.
Lasse comes in through the kitchen.
Later he stands next to you at the window, and his knee cracks. “I need something from you,” he says. He has never needed anything. “A man is coming for 3 evenings. Remo. That thing belongs to him. He takes it home again when somebody plays against him for 3 evenings and is still standing after that.”
“Why don't you do it?” you ask.
Lasse looks down at the street for a long time. “He waits until I fall,” he says. “It has worked before.”`,
  b: `For a moment nobody knows what comes now. Then Remo jumps. He jumps with both arms in the air and with a scream that nobody would have expected from him, and the lamp in the corridor is broken. “I had been saving that one,” he says afterward. His ears are red.
2 weeks later the result comes in the mail. FINAL, it says. 1st: Remo. 2nd: Lasse, 14 years, 3 months, 9 days and 3 hours behind.
“The slowest time that there has ever been,” says Lasse. “Nobody is going to beat that.” And then he laughs. All of you look up, because nobody knows the sound.
The gate has stayed. He goes through it every evening now, and on some evenings twice.
On the same day a postcard has come, from a man whom nobody knows. THANK YOU VERY MUCH, it says. FOR 14 YEARS I WAS SECOND.`,
  gift: ["The 8th battery", `Remo had already bought it, for the next 2 years. “I don't need it any more,” he said and gave it to Lasse. Lasse carried it around in his pocket for a whole evening, and then he gave it to you.
“It is still full,” he said.
From Lasse that is nearly a speech.`],
  parts: [
    { t: "The first run", by: "remo", a: `Remo is 5 minutes early. He is small and friendly, and he shakes everybody's hand. “Remo,” he says. “Winner, provisional.”
“What does provisional mean?” asks Theo.
“That you should not hang up the medal yet.” He puts a small gray box next to his chips. Numbers are running on it. “For the blinds?” asks Zoe. “No,” says Remo, and more he does not say about it.
Everybody here knows the story. 14 years ago, the night slalom, the second run. Lasse was half a second ahead of everybody. At the last gate he was gone. “Too fast,” whispers Zoe. “It was in all the papers.”
Then Lasse comes in through the kitchen. He smells of onions.`,
      aim: { k: "outlast", who: "remo", t: "Remo waits until the others fall. Stay in the game longer than he does." },
      ev: [{ h: 4, who: "remo", t: "“You are not doing much,” says Vera to Remo. “I don't have to,” he says. “It is enough to stand. You would not believe how many people fall all by themselves.” It does not sound proud. It sounds like something that a doctor has told him." }, { h: 11, who: "lasse", t: "Lasse gets himself a glass of water. The short way leads past the 2 poles. He takes the long one, through the kitchen, past the laundry and up with the service elevator. When he is back, the glass is half empty. “It is far,” he says." }],
      w: "“I was gone, and you were still standing,” says Remo. He thinks about it, and he seems to like it. “I had not known at all what that is like.” Then he packs up his gray box. In the corridor he goes through his own gate, very upright, as if there were 20,000 people behind the wall.",
      l: "“You were gone, and I was still standing,” says Remo. “It is always like that with me.” You would think that he would be happy about it. Then he packs up his gray box. In the corridor he goes through his own gate, very upright, as if there were 20,000 people behind the wall." },
    { t: "The second run", by: "zoe", a: `“Your clock is broken,” says Theo. He has been watching the gray box since the soup. “It says 125,062 hours.”
“That is right,” says Remo. “I change the battery every 2 years.”
Nobody understands it. So he explains it, slowly, as if he had practiced it. “In a slalom you may climb back up to a gate that you have missed. As long as the next one has not passed you. And whoever is ahead starts last. Nobody came after Lasse.” He turns the box around, so that all of you can see it. “He never said that he was giving up. So he is still on the way down.”
“And the medal?” asks Zoe.
“In an office,” says Remo. “Until the last one has arrived.”`,
      c: { t: "Before the first hand you are standing in the corridor. On the left is the gate, and on the right is the door to the kitchen. There it smells of onions.", o: [
        { l: "Go through the gate", mk: "lassegate", r: "You go through between the 2 poles, and nothing happens. “Was it hard?” asks somebody behind the kitchen door. It does not sound mean. It sounds as if he really wanted to know." },
        { l: "Go through the kitchen", mk: "lassekitchen", r: "Lasse is sitting on a crate next to the stove. He says nothing, but he moves over. The crate is just wide enough for 2. You share a carrot. “Nobody has ever come this way with me,” he says after a while." }] },
      aim: { k: "row", n: 12, t: "A run is one gate after the other: make 12 decisions in a row without a mistake." },
      ev: [{ h: 5, who: "vera", t: "“So for 14 years you have been standing at the finish,” says Vera. “Somebody has to,” says Remo. “I have moved 3 times. I always put up the gate first, and then the bed.”" }, { h: 12, who: "lasse", t: "“They brought me down on a sled,” says Lasse. It is the first thing that he says to Remo. “Next to the course,” says Remo. “That does not count. I looked it up.” Lasse puts his cards in order, although there are only 2 of them. “And you?” “It got dark at some point,” says Remo. “Everybody went home. So I took the clock along.”" }],
      w: "“Gate after gate, and you did not miss one,” says Remo to you. “There are not many people who can do that.” Then something falls over in the kitchen, a big pot, and after that it is very quiet in there. Remo has turned his head. “He is coming,” he says. “He has been coming the whole time.”",
      l: "“You missed one,” says Remo to you. “It happens. You climb back up and go on. You only have to know who is coming behind you.” Then something falls over in the kitchen, a big pot, and after that it is very quiet in there. Remo has turned his head. “He is coming,” he says. “He has been coming the whole time.”" },
    { t: "What nobody saw", by: "lasse", a: `Today Lasse is there first. He has put his chair into the kitchen door, half in and half out.{lassekitchen? Next to it stands the crate for 2.|}
“I was not too fast,” he says.
Nobody moves. He has never begun by himself before.
“Everybody tells it like that. He wanted too much, they say.” He rubs his knee. “I was half a second ahead, and I could see the finish. And I thought: now just don't make a mistake. And then I braked. One single time in my life.”
Remo nods. He has watched the film more than 1,000 times. “You stood up a little,” he says. He shows it with 2 fingers. “This much. I never told anybody.”
“I know,” says Lasse. “I looked into the paper every morning.”`,
      aim: { k: "win", n: 1, all: 1, t: "This time without a brake: put in all your chips in one hand, and win it." },
      ev: [{ h: 4, who: "zoe", t: "“When you say no braking,” says Zoe slowly, “then you don't mean us at all.” Lasse pushes a chip from the left to the right. “You, too,” he says." }, { h: 11, who: "theo", t: "Theo has measured it with his feet. “From the chair to the gate it is 4 yards,” he says. “I could carry him.” “That does not count,” says Remo. He has looked that up, too." }],
      w: "“Everything in, and nothing held back,” says Lasse. He nods to you, twice. From him that is a parade. Then he looks past you into the corridor, where the 2 poles are standing in the half dark. The small red flag moves. Somebody must have opened a window.",
      l: "“You wanted to keep a little,” says Lasse. “For later. I know that.” It does not sound like a reproach. Then he looks past you into the corridor, where the 2 poles are standing in the half dark. The small red flag moves. Somebody must have opened a window." }
  ],
  match: { t: "4 yards", f: ["duel", 1500, 7], a: `Remo has a screwdriver in his hand. “3 evenings,” he says to you, “and you are still standing. That was the deal.” He kneels down in front of the left pole.
“Leave it,” says Lasse.
Remo leaves it. In the gray box the numbers are running, and it is so quiet that you think you can hear them.
Lasse sits down across from you, and it takes him a moment, because of the knee. “1,500 each,” he says. “If I win, he takes it home, and I have given up. If you win, I go through.”
“And what do you want?” you ask.
He looks at his cards for a long time, although he has not been dealt any yet. “No braking,” says Lasse.`,
    w: "Lasse has nothing left. He gets up. Crack. It is 4 yards, and he does not hurry. Just before the gate he stands up a little, this much, exactly as he did back then. Then he goes through. Remo presses a button, and for the first time in 14 years the numbers stand still. “And?” asks Lasse. Remo has to swallow. “Second,” he says.",
    l: "“Then he can take it home,” says Lasse. He has won, and he is sitting there as if he had been brought down on a sled. Remo kneels in front of the pole and does not find the screw. He is looking for it very slowly. “That was half a second,” says Lasse in the end. “I would like to climb back up. Once more.”" }
});
})(typeof self !== "undefined" ? self : this);
