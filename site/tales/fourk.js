/* The 4 kings: a night in the dining car with 4 people who have not slept for more than 20 years, and with one who does nothing else. What the parts mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "fourk", four: "K", name: "4 beds", shape: "long", hints: 4, f: ["night", 18], lesson: "pro-bluff-catching",
  line: "4 beds with white sheets, and 4 people who can't sleep. The only one who can is sitting at the table.", skill: "Count the quiet hands",
  how: "Nigel sleeps for about 6 hands, and then he is awake for about 6 hands. While he sleeps, he folds nearly everything, so believe every bet of his. When he is awake, he plays nearly everything, and then an average hand is good enough to call him. So do not ask what kind of player he is. Count his hands. The other 4 play well, and you know them already: what you have found out about them is in your notebook.",
  who: ["signe", "aurel", "hart", "vera", "nigel"],
  people: {
    nigel: { name: "Nigel", he: "he", style: "tag", own: { bold: 1, glue: 1.05 }, ploys: { gears: .95 }, next: ["clock", "guard", "once"], temper: 0, who: "58, the relief. When a conductor has to sleep, he takes over for the night. He can sleep anywhere himself, and he says that this is why he is so good at it.",
      habit: "Nigel sleeps for about 6 hands and folds nearly everything. Then he is awake for about 6 hands and plays nearly everything. Then it begins again.", beat: "Count his hands. When he sleeps, believe every bet. When he is awake, call him with an average hand, and bet your good ones.", first: "Nigel. I am the relief. Wake me if something happens.", up: "Did something happen?", down: "I was awake for that one.", seen: "Then I must have dreamed that I had something.", ok: "The top bunk is yours. It is the best one. You hear everything, and nothing is your fault.",
      face: { skin: "#e8b994", hair: ["#6b6258", "messy"], top: ["#2c3e57", "jacket"], beard: "tash", age: 1, cheeks: 1, tired: 1, jaw: "round", brow: "up", mouth: "smile", back: "#2b2f45" } }
  },
  a: `You lay the 4 kings on the folding table. The conductor looks at them, and then she looks for a key that hangs all the way at the back.
“For these 4 I do not only want to set the table,” she says. “I want to make the beds.”
She has hung the sleeping car onto the train. 4 compartments, 4 beds with white sheets, and on every pillow lies a piece of chocolate. “They have all been awake for so long,” she says. {!7d?“I will stay up here at the front. One of them has very good eyes.”|}
At 1 o'clock you walk through the sleeping car. The 4 beds are as smooth as letters that nobody has opened. Nobody has touched the chocolate, either.
In the dining car the light is on. Signe is sitting there, and Aurel, and Hart, and Vera, everybody at a table of their own, everybody with a glass of water. They look up as if you had caught them.
At the long table sits a 5th person, with his cap over his eyes and his mouth open. RELIEF CONDUCTOR, it says on his jacket. He is asleep.`,
  b: `It is half past 8, and the sun is lying on the white sheets. They come into the dining car one after the other.
“And how did you sleep?” asks Nigel. He has made coffee.
“Not a wink,” says Vera. On her cheek you can see the pattern of the pillow, every single flower.
“It creaks every 11 seconds,” says Aurel. “I counted up to 4.” Hart does not say anything. There is chocolate on his chin.
“The man with the suitcase got off at 5,” says Nigel. {kingshart?“He rang the bell.”|}{kingsvera?“He walked up to the door as if somebody was waiting for him.”|}{kingssigne?“He stood in the dark for a while. I held up the lamp.”|} “We waited until a light went on in the house. 4 minutes.”
Only after Vera has gotten off does the door at the front open. The conductor has slept for 6 hours, and she does not know what to do with her face. “Did something happen?” she asks.
“Nothing,” says Nigel. “3 tickets, one signal, no complaints.”
“You should have woken me.”
“Why?” asks Signe.
The conductor wants to say it. You can see how she looks for the reason. It has always been right there.`,
  gift: ["Please wake me at", `In the morning a sign is hanging on the door at the front, a small one made of cardboard, the kind that you can turn around. PLEASE DO NOT DISTURB, it says. None of you has put it there.
On the back it says PLEASE WAKE ME AT, and behind that there is a line. Somebody has written a 5 on it and crossed it out. Then a 6, crossed out as well. Then an 8.
So she was awake 3 times. And 3 times she listened and heard that everything was all right.
“You can have it,” it says below that, in small letters. “I need one with more room.”`],
  parts: [
    { t: "1 o'clock, 4 glasses of water", by: "signe", a: `“I was only thirsty,” says Signe. “So was I,” says Aurel. Vera says that she never sleeps in a room with only one door. Hart has brought his pillow along and holds it like a folder.
“Since when?” asks Signe. She means all of them.
It takes a while. “22 years,” says Aurel. “The clock had struck, and I wanted to hear if it does it the next time, too.” “23,” says Hart. “When you are asleep, everybody can see your face,” says Vera. “And at my place the light could have gone out,” says Signe.
They look at each other. All 4 of them had thought that nobody else was awake at this hour.
Then Vera takes her glass and sits down at the long table. “Deal,” she says. “Before one of us begins to count sheep.”
“Raise,” says the man with the cap, and sleeps on.`,
      must: { k: "net", n: -25, t: "Do not lose more than 25 chips in this hour." }, aim: { k: "each", of: ["signe", "aurel", "hart", "vera"], need: 2, n: 4, t: "You know all 4 of them. Win at least 4 chips from 2 of them, each time in a hand that you win." },
      ev: [{ h: 4, who: "nigel", t: "“Is he really asleep?” asks Aurel. Hart bends down and looks under the cap. “I am not asleep,” says Nigel. “I am resting my eyes.” Then he snores. It is a quiet snore, and it fits the rails quite well." }, { h: 8, who: "vera", t: "“6,” says Vera, so quietly that only you can hear it. “He sleeps for 6 hands. Then he is awake for 6.” She has not looked at him a single time." }, { h: 14, who: "signe", t: "“I met the conductor in the corridor,” says Signe. “I asked her when she is going to bed. Do you know what she said? She is not tired.” 4 people look into their glasses. They know that sentence. They have been saying it themselves for 20 years." }],
      w: `“You are wide awake,” says Vera to you. She does not mean it as a compliment. She has only noticed it.
Hart has asked around, of course. “The railway has sent him,” he says and points at Nigel. “A conductor has to sleep. It is in the rules. So they send her a relief every spring, and she sends him home again before he has put down his bag.”
“And this one?” asks Aurel.
“This one was asleep before she could say anything,” says Hart.`,
      l: `“You should lie down,” says Vera to you. “Your chips are asleep already.”
Hart has asked around, of course. “The railway has sent him,” he says and points at Nigel. “A conductor has to sleep. It is in the rules. So they send her a relief every spring, and she sends him home again before he has put down his bag.”
“And this one?” asks Aurel.
“This one was asleep before she could say anything,” says Hart.` },
    { t: "2 o'clock, the cap on the hook", by: "hart", a: `Hart cannot sit still. He goes for a walk through the whole train, and when he comes back, he stays in the door and beckons you out into the corridor.
“She is asleep,” he whispers. You can see it through the gap in the door: the head on the timetable, the pen still in her hand. The cap is hanging on its hook. “For 23 years I wanted to catch her,” says Hart. “And now I have turned off the lamp out here, so that it does not shine into her face.”
In the dining car they all know it already. Nobody has said a word.
“Keep playing,” whispers Signe. “She fell asleep with this noise. You only wake up when it gets quiet.”
So the game goes on, and they divide up the night between them. Aurel takes the time. Hart takes the ticket punch, Signe the lamp. “And I will tell the passengers that everything is all right,” says Vera. “They will believe me. People always do.”
She puts one finger on the shoulder of the relief. “Tickets, please,” says Nigel, and turns over.`,
      c: { t: "At 20 past 2 there is a stop. An old man is standing on the platform, with a suitcase that is held together by a string. One of them has to go out to him and stay in the corridor after that. You decide who.", o: [
        { l: "Hart, with the ticket punch", d: "Hart leaves the table after hand 6", mk: "kingshart", rule: { gone: ["hart", 6] }, r: "“Where to?” asks Hart. With him it sounds rather strict. “To my sister,” says the man. “We have not spoken for 9 years. I only want to look at the house, from the outside. There and back, please.” Hart holds the ticket up to the light for a long time. “This one is only valid if you ring the bell,” he says. Then he punches it." },
        { l: "Vera, with her voice", d: "Vera leaves the table after hand 6", mk: "kingsvera", rule: { gone: ["vera", 6] }, r: "“There you are,” says Vera, as if the train belonged to her. “You are expected.” The man looks around. “By my sister? She does not know that I am coming.” “Get on,” says Vera. He gets on at once, and he stands up straighter than before. When the door is closed, she looks at you. “Nobody is expecting him,” she says. “But he will ring the bell as if somebody was.”" },
        { l: "Signe, with the lamp", d: "Signe leaves the table after hand 6", mk: "kingssigne", rule: { gone: ["signe", 6] }, r: "Signe holds up the lamp and does not say anything. The man comes toward it like a small ship. “I do not know if I should get on,” he says. “It is my sister. It has been 9 years.” “You do not have to know that yet,” says Signe. “First you come in out of the dark.” He thinks about it. Then he hands her the suitcase." }] },
      must: { k: "win", n: 2, t: "It has to click. Win at least 2 hands in this hour." }, aim: { k: "take", who: "nigel", n: 12, t: "Win 12 chips from Nigel in this hour. Count his hands: 6 asleep, 6 awake." },
      ev: [{ h: 7, who: "aurel", t: "The train stops. Aurel has his watch in his hand and one finger in the air. After exactly 2 minutes he lowers the finger. Nobody has ever heard a door close so softly." }, { h: 11, who: "nigel", t: "Nigel talks in his sleep. “Mind the step,” he says. And after a while: “Change here for everywhere.”" }, { h: 15, who: "aurel", t: "Aurel has been standing at her door for a minute. “One breath every 4 seconds,” he whispers when he comes back. “All the time. I have never heard anything that runs so well.”" }],
      w: "At 3 o'clock she is still asleep. Somebody has put a blanket over her shoulders. “That was not me,” says Aurel. “Me neither,” says Hart. Nobody else says anything, and so you know that it was one of the other 2. The chips have clicked for a whole hour, and a good part of that noise was yours.",
      l: "At 3 o'clock she is still asleep. Somebody has put a blanket over her shoulders. “That was not me,” says Aurel. “Me neither,” says Hart. Nobody else says anything, and so you know that it was one of the other 2. “You were very quiet,” whispers Aurel to you. “Almost too quiet. In the next hour you have to make more noise.”" },
    { t: "10 past 3, a train without a train", by: "nigel", rule: { mute: 1, play: { nigel: { style: "tag", mind: 1, own: { bold: 1.05 }, ploys: { clock: .9 } } } }, a: `Then the wheels stop. There is no platform outside, and no light, only a red signal in the snow. It is so quiet that you can hear Aurel's watch.
“Now she is going to wake up,” whispers Signe.
Nobody breathes. Then Aurel puts one finger on the table. Ta-dam, says the finger. Ta-dam. He has counted the rails, of course. Vera joins in with a stack of chips. Signe blows across the neck of a bottle, and that is the wind. Hart does the creaking, with his chair, and he is very good at it.
4 grown people are playing a train, and behind the wall somebody sleeps on. The coach is drumming along, too, so you have to decide alone.
Only Nigel opens his eyes. He sits up, as straight as a signal, and listens.
“That is not our train,” he says.`,
      must: { k: "brake", n: 60, t: "Nigel is wide awake now, so everything you know about him is wrong. Do not lose more than 60 chips in any single hand." }, aim: { k: "win", n: 1, catch: 1, t: "Win a hand in which somebody has bluffed and you did not believe it." },
      ev: [{ h: 5, who: "nigel", t: "“I always wake up when something is wrong,” says Nigel. “As long as everything is all right, I sleep. That is my whole job.” “And if you do not wake up?” asks Signe. “Then it was all right,” says Nigel. Signe forgets to blow. For a moment there is no wind." }, { h: 10, who: "signe", t: "“But if you miss it?” asks Signe. “Only once?” Nigel thinks about it. “Then somebody else wakes up,” he says. “I am not the only person on this train.” It is a very simple sentence. Aurel has to drum it all alone for a while, because the others are thinking about it." }, { h: 15, who: "hart", t: "“How long can a signal stay red?” whispers Hart. His arm hurts from all that creaking. “Until it is green,” says Nigel. That does not help anybody, and it is right." }],
      w: `At 20 to 4 the signal turns green. There is a jerk, and then the rails do it by themselves again. Ta-dam. 4 pairs of hands are lying on the table and have nothing to do.
“There,” says Nigel. “That one is ours.” And his cap slides down over his eyes.
Then Signe yawns. She looks at her hand as if it belonged to somebody else. After her Aurel yawns, and after him Hart. It goes around the table like a bet that everybody has to call.
“That was a bluff,” says Vera behind her hand. It is much too late. Everybody has seen it.
“You were awake for all of us,” she says to you. “That is enough for one night.”`,
      l: `At 20 to 4 the signal turns green. There is a jerk, and then the rails do it by themselves again. Ta-dam. 4 pairs of hands are lying on the table and have nothing to do.
“There,” says Nigel. “That one is ours.” And his cap slides down over his eyes.
Then Signe yawns. She looks at her hand as if it belonged to somebody else. After her Aurel yawns, and after him Hart. It goes around the table like a bet that everybody has to call.
“That was a bluff,” says Vera behind her hand. It is much too late. Everybody has seen it.
“And that one hand of yours,” she says to you, “was only tiredness. It happens to everybody at 3 o'clock.”` }
  ],
  match: { t: "The last one awake", f: ["duel", 1500, 7], a: `At 4 o'clock you walk through the sleeping car once more. Aurel only wanted to find out what creaks in there, and he has not come out again. Signe is lying with her face to the window. Hart has put his shoes next to each other, very straight. In front of the 4th door stands a chair, with its back to the wall. It is empty.
“So,” you say in the dining car. “Somebody has to stay awake until it gets light.”
“That is me,” says Nigel from under his cap. “I am the relief.” He pushes it up with one finger. “Or it is you. I do not mind. Let us play for it. If you win, I will take the lamp, and you go to bed. If I win, I will go on sleeping. I would do that very well, too.”
1,500 chips for everybody. The rails say ta-dam, and one of his eyes is already closed again.`,
    w: `“Fold,” says Nigel. Then he opens both eyes and sees that there is nothing left to fold. “I was asleep,” he says. “I know,” you say. “I counted.”
He gets up and puts on his cap, quite straight this time. He takes the lamp and looks along the corridor, where 5 people are asleep. “I will notice if something happens,” says Nigel. “Good night.” You do not even get as far as the chocolate.`,
    l: `“I was awake for that one,” says Nigel, and his cap slides down again. So you keep the lamp. You walk up and down, and nothing happens, and you do it very well.
After a while you catch yourself counting his breaths. “6,” you say. Nigel opens one eye. “Once more?” he asks. “It will be dark for a while yet.”` }
});
})(typeof self !== "undefined" ? self : this);
