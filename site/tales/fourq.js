/* The 4 queens: a night in the dining car with 4 people who have each looked after a queen, and with one whom nobody has ever looked after. What the parts mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "fourq", four: "Q", name: "The 5th queen", shape: "long", hints: 4, f: ["night", 18], lesson: "rt-you-called",
  line: "There are only 4 queens in a deck. At midnight another one gets on, in a raincoat.", skill: "Do not let a crown impress you",
  how: "When you raise and somebody raises again before the flop, it is as if they put on a crown. You call, they bet again, and suddenly your pair looks very small. Do not let that impress you. Nearly half of the hands that do this have nothing on the flop, and the first bet is mostly cheap. It is enough when you are right 1 time in 5. So stay once, with a pair or with 2 high cards. After that get more careful with every bet, because the ones who have nothing stop at some point. And Gitta shows you her good hands for free, so that you believe the next one. The next one is the one that you should call.",
  who: ["ria", "severin", "maud", "ilse", "gitta"],
  people: {
    gitta: { name: "Gitta", he: "she", style: "tag", own: { bold: 1.15 }, ploys: { shows: .95 }, next: ["barrel", "over", "bully"], temper: 0, who: "57, has been the Onion Queen for 39 years. She was elected for one.",
      habit: "When everybody folds, Gitta likes to turn over her good hand anyway. After that they believe her for a while, and that is when she bets with nothing.", beat: "What she shows is what you are supposed to know. In the next hands call a little more often.", first: "Good evening! How nice that so many of you have come!", up: "I congratulate you, also in the name of the onion.", down: "Thank you, thank you. You really shouldn't have.", seen: "And I had smiled so nicely.", ok: "You may call me Gitta. All the others have to wave.",
      face: { skin: "#edc3a5", hair: ["#c98a3c", "curls"], top: ["#7a2f4a", "high"], age: 1, jaw: "round", mouth: "grin", cheeks: 1, earring: "#c9a13a", back: "#2a2636" } }
  },
  a: `Q, Q, Q and Q. “4 queens,” says the conductor and looks for the good tablecloth.
They do not look like it. Ria counts the glasses in the dining car, and one is missing. Severin listens to the wheels with his head to one side. Maud has bought a ticket there and back, and she keeps her hand on it. Ilse comes in last and yawns. “Good morning,” she says. It is 10 minutes to 12.
“I am not one,” says Ria when you show her the card. “I only had half of one in the till.”
“I conduct one,” says Severin. “More than 880 times by now.”
“I had one in my cardigan once,” says Maud. “It hummed.”
“Mine is up there,” says Ilse and points at the ceiling. “Cassiopeia. She sits on a chair.”
At the next halt somebody gets on in a great hurry, in a raincoat, with a hat box under her arm. She looks out of the window until the last lamp of the village is gone. Only then does she breathe out, and she takes off her hood.
Under it she is wearing a crown.`,
  b: `At 7 it is raining, and the band plays all the same, 6 people, and every one of them something else. Severin can't stand it. He leans out of the window and shows them where the beat is.
In front of the fire station stands a girl in rubber boots, as white as chalk. Gitta gets off in Maud's cardigan. She carries the crown under her arm, like a loaf of bread.
“Does it hurt?” asks the girl.
“Behind the ears,” says Gitta. “But we have put half a sock in there. And you can take it off, whenever you want. I'll stand behind you and hold it. That is what I do now.”
The 4 of them are standing at the window. “Now she has one, too,” says Ilse.
When the train begins to move, Gitta lifts her hand to wave. Then she scratches her head with it.`,
  gift: ["The 7th onion", `There were 7 small onions on the crown. “With 6 it is lighter,” Gitta said, and then she pressed something into your hand.
It is made of brass and no bigger than a cherry. In 39 years it has been polished so often that you can hardly tell any more what it is supposed to be.
On Ria's list it says: ONE ONION MISSING. And below that, a little smaller: THAT IS ALL RIGHT.`],
  parts: [
    { t: "Midnight, in office", by: "gitta", a: `“The Onion Queen,” says the woman. “Gitta the First. Please stay in your seats.” The crown is made of brass. 7 small onions sit on it, and they shine. “You get elected for one year. That was 39 years ago. In the next year it rained, and after that there was no money for a festival. So nobody ever came to get it back.”
“And you just went on?” asks Ria.
“Somebody has to do it,” says Gitta. She has cut 212 ribbons in front of 212 supermarkets. She can give a speech about the onion, it takes 11 minutes. And she has never once been to the bakery without lipstick.
Outside a single car is waiting at a crossing. Gitta waves at it until it is gone.`,
      must: { k: "net", n: -20, t: "Do not lose more than 20 chips in this hour." }, aim: { k: "read", n: 1, t: "You know these 4. When only one person is left against you, say what they are holding, and be right." },
      ev: [{ h: 5, who: "severin", t: "“Where is it at night?” asks Severin. “Next to my bed,” says Gitta. “And who looks after it?” “I do.” “And who looks after you?” Gitta laughs with all of her teeth. It is a very beautiful laugh. Severin puts his head to one side, as if a violin had been a little too high." }, { h: 12, who: "maud", t: "“You must never let a queen get cold,” says Maud. “I had mine under my cardigan the whole night. When nobody looks after them, they stop humming.” She looks under the table. Gitta's shoes are golden and very thin. “A queen does not have cold feet,” says Gitta and puts one on top of the other." }],
      w: "“You look at people until you see something,” says Ilse. “That is my job, too. Only that mine are farther away.” Then she looks at Gitta for a while. “It is strange,” she says in a low voice. “Every one of us has looked after a queen. And there sits one, and nobody has ever looked after her.” Gitta has not heard it. She is waving at a cow.",
      l: "“You look at your cards for too long,” says Ilse. “My students do that, too. They stare at the telescope.” Then she looks at Gitta for a while. “It is strange,” she says in a low voice. “Every one of us has looked after a queen. And there sits one, and nobody has ever looked after her.” Gitta has not heard it. She is waving at a cow." },
    { t: "1 o'clock, a letter", by: "ria", rule: { bonus: { card: "Q5", pay: 8 } }, a: `Something rustles in the hat box, and Ria can't stand it when something rustles and nobody says what it is.
“A letter from the mayor,” says Gitta in the end. “The Onion Festival is back. At 7 in the morning they are going to crown a new one, with a band. They need this for it.” She puts both hands on the crown. “I climbed out of the window.”
For a moment it is quiet. Then all 4 of them talk at once. “After 39 years!” says Maud. “In a letter!” says Severin. “We are not giving anything back,” says Ria.
“A queen and a 5,” says Gitta and deals, “that is me. Whoever wins with it gets 8 chips from everybody.”
Nobody has asked about the new one.`,
      c: { t: "While the others are talking, Gitta leans over to you. “Would you hide the box for me?” she whispers. “In case somebody gets on.”", o: [
        { l: "Push it under your chair", mk: "queenhide", r: "“You are a subject after my own heart,” whispers Gitta. The box is much lighter than you had thought. The letter is sticking out of it, and you can't help reading the last line. THE NEW ONE IS 17 AND IS LOOKING FORWARD TO IT VERY MUCH." },
        { l: "“Only if I may read the letter”", mk: "queenread", r: "Gitta thinks about it, and then she gives it to you. It is a nice letter. They want to thank her. In the last line it says: THE NEW ONE IS 17 AND IS LOOKING FORWARD TO IT VERY MUCH. “Exactly,” whispers Gitta. “That is what is so bad about it.”" }] },
      must: { k: "brake", n: 60, t: "Do not lose more than 60 chips in any single hand." }, aim: { k: "win", n: 1, catch: 1, t: "Do not let anything that shines impress you: call or raise a bluff, and win that hand." },
      ev: [{ h: 6, who: "ilse", t: "“Why do you show us your good cards when nobody has paid for them?” asks Ilse. She asks it like a scientist. “So that you like me,” says Gitta. It sounds like a joke. Maud wants to laugh, and then she doesn't." }, { h: 13, who: "severin", t: "“I had a singer who could not reach her tone any more,” says Severin. “So she took the one next to it and made a face for it. I heard it for 3 winters, and I never asked. In the end it was not her. All of us were too high for her.” He looks at Gitta's smile. “How long can you hold that?” he asks." }],
      w: "“A crown does not impress you,” says Gitta to you. “That is good. Most people stop thinking when something shines.” For a moment she has forgotten to smile. Her face is quite different then, older and much nicer. Then a small station goes by, with a single lamp, and she sits up straight and waves at the lamp.",
      l: "“As soon as somebody bets a lot, you take off your hat,” says Gitta to you. “Everybody does that. I have lived off it for 39 years.” For a moment she has forgotten to smile. Her face is quite different then, older and much nicer. Then a small station goes by, with a single lamp, and she sits up straight and waves at the lamp." },
    { t: "2 o'clock, behind the ears", by: "maud", a: `The train goes around a bend, and the crown slips by the width of a finger. Gitta makes a very small sound. Nobody has heard it, except for Severin.
“It hurts,” he says.
“No,” says Gitta.
“Behind the ears. On both sides. Since when?”
She looks out of the window, but nobody is there that she could wave at. “Since the first day,” she says. “You can't scratch your head. You can't run. And after 3 weeks you have only one smile left, and you take it for everything.” She puts her hand on the letter. “There is a photo of the new one in there. She laughs with her whole face.”
You had all believed that she could not let go of it.
“I am not doing that to her,” says Gitta. “I would not do that to anybody.”`,
      must: { k: "net", n: -25, t: "Do not lose more than 25 chips in this hour." }, aim: { k: "all", t: "Look after them: when the hour is over, everybody at the table still has chips." },
      ev: [{ h: 5, who: "ria", t: "“Give me that,” says Ria. She lifts the crown off Gitta's head as if it were the lid of a pot. All of you hold your breath. Nothing happens. The train goes on. “There is an edge on the inside,” says Ria and takes a nail file and a roll of tape out of her apron. “Who MAKES something like that?”" }, { h: 13, who: "ilse", t: "Ilse has pulled Gitta to the window. “Do you see the W? That is her chair. It goes around once a day, so half of the time she is hanging upside down.” “And the crown?” asks Gitta. Ilse thinks about it. “In 30 years I have never seen one,” she says. “Nobody has ever missed it up there.”" }],
      w: "Everybody still has something, and Ria counts it, to be sure. Maud has taken off her cardigan. She puts it around Gitta and buttons it up to the top, as you do it with queens. Severin looks at her for a while. “A little lower,” he says. “The smile. Then you can hold it.” Gitta tries it. It is a very small one, and it looks as if it belonged to her.",
      l: "Not everybody still has something. Ria writes on a beer mat who gets what from whom. Maud has taken off her cardigan. She puts it around Gitta and buttons it up to the top, as you do it with queens. Severin looks at her for a while. “A little lower,” he says. “The smile. Then you can hold it.” Gitta tries it. It is a very small one, and it looks as if it belonged to her." }
  ],
  match: { t: "4 o'clock, how you close something", f: ["duel", 1500, 7], a: `At 4 the others are asleep. Every one of them has moved a little closer to Gitta, as if somebody had told them to. The crown lies on the white tablecloth. Without her it looks like something from a hardware store.
“At 7 we are back at my village,” says Gitta.
“There and back,” says Maud in her sleep.
Gitta is wearing the cardigan, and her lipstick is gone. “1,500 each,” she says. “If I win, I stay on the train, and the crown goes out of the window, over the big river. Then nobody has to wear it any more. If you win, I get off.” She shuffles for a long time. “I have been opening things for 39 years,” she says. “I would like to know how you close something.”`,
    w: "Gitta has nothing left. She looks at the crown. Then she puts both hands into her hair and scratches her head, for a long time and with all of her fingers. “Oh,” she says. “OH, that is good.” You look out of the window, because that is only polite. “I thought that you were not allowed to,” says Gitta. “Nobody ever told me that you can simply take it off.”",
    l: "“Then it goes into the river,” says Gitta. She opens the window and holds the crown out into the wind. The big river comes, and the big river goes by. She is still standing there. After a while she closes the window again. “My arm fell asleep,” she says. It is the worst excuse that you have ever heard. “Once more, please.”" }
});
})(typeof self !== "undefined" ? self : this);
