/* The lodge, the second visit: 19,306 animals have to be let go again, and somebody from the forest office wants to watch. What the parts of a second visit mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "lodge2", of: "lodge", shape: "run", after: 39, mid: 3, hints: 4, f: ["night", 18], lesson: "tc-raised", purse: 200,
  line: "19,306 animals have to be let go again, and somebody wants to watch.", skill: "Let a good hand go",
  how: "Letting go is the cheapest move there is, and hardly anybody can do it. The chips in the middle are not yours any more, no matter how many of them you have put in. So never ask what a hand has cost you. Ask what it costs from here on. One pair is a good hand, until somebody raises you on the 4th card. More than half of these raises beat it. Then look at the price, and look at the table. When nothing there fits together, you may stay. When everything fits together, let go.",
  letter: ["hanka", `There is a woman in a green coat sitting in our dining room. She is from the forest office, and she has read our ad. Then she read the boards on the wall.
“19,306 animals,” she said. “In a forest with 212 in it.”
I told her that those are not animals. They are hands. She wrote it down: ALSO THE HANDS.
She is very friendly, and she never laughs. By Saturday everything that was ever caught here has to be let go again, and she wants to watch. Ferdinand does not sleep any more.
And then there is the last page. THE GRAY ONE, it says there. CAUGHT: 1. She asks about it every day.
Please come. Somebody here has to know how to let go of something.`],
  guests: { frauke: { name: "Frauke", he: "she", style: "tag", ploys: { checkraise: .9 }, next: ["trap", "thin", "visit"], temper: 0,
    who: "51, counts animals for the forest office. In 22 years she has seen 9 of them from close up, and they were all running away.",
    habit: "Frauke sits still and waits, and she writes down every hand. What she has begun she finishes.", beat: "Do not pay her every time. When she gets loud late in a hand, one pair is not enough.",
    first: "Good evening. Please go on as if I was not here. How many of you are there?", up: "I have written it down.", down: "This one is counted.", seen: "That was not an animal. That was a hat.", ok: "I am going to write that I have heard a noise. More than that I did not see.",
    face: { skin: "#f0cdb4", hair: ["#9a8c7e", "tied"], top: ["#43603f", "jacket"], glasses: "round", age: 1, cheeks: 1, mouth: "flat", back: "#26352a" } } },
  now: {
    berta: { style: "rock", own: { glue: .7 }, habit: "Berta used to stay in for everything. Now she has found out that folding is free, and she cannot believe it. When she stays in, it is serious.", beat: "Take the small pots, she gives them all away. When Berta puts in chips 2 times, stop at once.", first: "Have you ever thrown a hand away? It does not cost anything! Nobody has ever told me!", up: "And I could have had that for nothing.", down: "This one was worth the full price." },
    alwin: { style: "lag", own: { bold: 1.15 }, habit: "Alwin does not wait any more. He wants to know if everything is all right, and he asks with his chips. Sometimes he has something, and often he is only asking.", beat: "Answer him with a good pair, and do not run away from every question. When the table fits together and he asks louder and louder, believe him.", first: "Is everything all right with you? I ask everybody now.", up: "Then I am glad that I asked.", down: "Sorry. I did not want to frighten you." }
  },
  a: `At the edge of the forest stands a sign: COUNTING IN PROGRESS. PLEASE DO NOT RUN.
On the wall of the dining room hang 14 breakfast boards, the 9 old ones and the 5 new ones. In front of them stands Ferdinand with his arms spread out, as if it was snowing through the roof again.
“I have never hit anything in my life,” he says to you. “And now I am supposed to give it all back.”
Next to the stove sits a woman in a green coat with a clipboard on her knees. She looks at you, and then she makes a line.
“1 person,” she says. “Came in by itself.”`,
  b: `Here there is no platform. The conductor stands in the snow with her lamp, and first she looks at the rails. They are empty.
You tell her about the last line on the form. “1 animal is still on the way,” you say.
“On my line?”
“On every platform that you have.”
She swings the lamp, very slowly, and at the edge of the forest 4 pairs of eyes light up for a moment.
“There is only this one line,” she says then. “If he is on the way, he will come past me.”
She helps you up the step. Then she lets go of your hand, and it takes her a moment.`,
  parts: [
    { t: "19,306 animals", by: "frauke", who: ["frauke", "joost", "hanka", "alwin", "ferdinand"], a: `“Mice,” reads Frauke from the forest office. “11,870. In this forest there are 90. Where are the others?” It is warm next to the stove, but she keeps her coat on.
Ferdinand opens the drawer. In it lie wooden mice, as big as a thumb.
Frauke looks at them for a long time. “And the real ones?”
“Those are the real ones,” says Ferdinand. “They are hands.”
“I believe you,” says Frauke. “The form does not.” It has 2 columns. CAUGHT, it says on the left, and on the right LET GO. The right one is empty.
“Then we will let them go,” says Ferdinand.
“With a witness,” says Frauke.`,
      must: { k: "stack", n: 185, t: "Have at least 185 chips when the lamp goes out." }, aim: { k: "few", n: 5, t: "Let the mice run: put chips in by yourself in no more than 5 hands, and do not lose any." },
      ev: [{ h: 5, who: "alwin", t: "“A mouse that you let go is a hand that you do not play,” says Hanka. “Then I have let go of mice all my life,” says Alwin. “I only did not know that there is a form for it.”" }, { h: 13, who: "frauke", t: "Berta comes in with the coffee and holds a wooden mouse up to the light. “What do we get for one of these?” she asks. “Nothing,” says Frauke. “You let it go.” “For nothing?” asks Berta. She has to sit down." }],
      w: "In the evening Ferdinand opens the door and puts 30 wooden mice into the snow, side by side, with their noses to the forest. “Run,” he says. Nobody moves. “They never do it when somebody is watching,” says Frauke. Then she makes 30 lines in the right column. They are very neat lines.",
      l: "“You held on to too many of them,” says Frauke. In the evening Ferdinand opens the door and puts 30 wooden mice into the snow, side by side, with their noses to the forest. “Run,” he says. Nobody moves. “They never do it when somebody is watching,” says Frauke, and she makes 30 very neat lines in the right column." },
    { t: "Berta gives something away", by: "berta", who: ["berta", "joost", "frauke", "hanka", "ferdinand"], a: `Berta came down last, so she is wearing the antlers. “I have never given anything away,” she says. “I would not know where to start.”
Ferdinand shows her. He takes a rabbit off her board, opens the door and puts it into the snow. Berta watches him as if he was doing it on a tightrope.
“What did that cost?” she asks.
“Nothing.”
“And what do we get for it?”
“Nothing.”
Berta thinks about it until her coffee is cold. Then her eyes get very big. “So letting go is free,” she says slowly. “It is free! Why does nobody put that in the window?”`,
      must: { k: "net", n: -10, t: "Do not lose more than 10 chips today." }, aim: { k: "never", what: "call", t: "Let go as long as it is free: never call a raise before the flop. Fold, or raise again." },
      ev: [{ h: 6, who: "joost", t: "“Where do you let a treasure go?” asks Joost. “Where you have found it,” says Frauke. Joost thinks of 412 bottle caps in 412 different places, and he puts both hands on his back." }, { h: 14, who: "hanka", t: "“People stay in a bad job because they have already been there for 9 years,” says Hanka. “And what do you tell them?” asks Frauke. “That the 9 years stay there. No matter if they go or not.” She looks at the chips in the middle. “It is the same thing.”" }],
      w: "At night you hear the door. It is Berta. She is letting go of her 40 candles, one after the other, at the edge of the forest, and every one of them is burning. From upstairs it looks as if the forest had windows. “It did not cost anything!” she calls up to you.",
      l: "“You wanted to keep it, too,” says Berta. “I know that. That was me, until this morning.” At night you hear the door. She is letting go of her 40 candles, one after the other, at the edge of the forest, and every one of them is burning. From upstairs it looks as if the forest had windows." },
    { t: "Wood does not run", by: "alwin", who: ["alwin", "berta", "joost", "frauke", "ferdinand"], rule: { rest: 210, bomb: [5, 4] }, a: `In the morning the snow in front of the door is empty. 30 mice and 8 rabbits are gone.
“They have run!” says Ferdinand.
“Wood does not run,” says Frauke. She says it a little too fast.
Alwin had hung his recorder in a tree. He puts it on the table and presses the button. For a long time you hear the wind. At 20 past 3 somebody walks through the snow, and a voice says very quietly: “Come in now. You are getting all wet.”
They all look at their plates, very politely. Frauke has red ears.
“Every 5th hand is for the hay,” she says quickly. “4 chips from everybody.”`,
      must: { k: "stack", n: 195, t: "Have at least 195 chips when the lamp goes out." }, aim: { k: "brake", n: 30, t: "Let go in time: no single hand costs you more than 30 chips." },
      ev: [{ h: 6, who: "berta", t: "“I have thrown away 11 hands since yesterday,” says Berta. “Do you know how much I have saved?” “How much?” asks Joost. “I do not know,” says Berta. “They never tell you. That is the only bad thing about it.”" }, { h: 13, who: "frauke", t: "“What do you do when you have found a ghost?” asks Frauke. “I ask if everything is all right,” says Alwin. Frauke turns her pencil around. “I count them,” she says. “The animals, I mean. When I come with my clipboard, they are always gone already.”" }],
      w: "The door of Frauke's room is open a hand wide. On the radiator lies a towel, and on the towel lie 30 mice and 8 rabbits, in rows, so that they get dry. “They were wet,” says Frauke behind you. “I know that it does not count like this.” She closes the door quietly. “Please do not write that down.”",
      l: "“That was a lot of hay,” says Alwin. The door of Frauke's room is open a hand wide. On the radiator lies a towel, and on the towel lie 30 mice and 8 rabbits, in rows, so that they get dry. “They were wet,” says Frauke behind you. “I know that it does not count like this. Please do not write that down.”" },
    { t: "Under the deer", by: "ferdinand", who: ["hanka", "joost", "alwin", "frauke", "ferdinand"], rule: { rest: 220 }, a: `Today it is the turn of the old boards. Ferdinand takes Albrecht's off the wall, with both hands. 4,112 animals hang on it, and it is noon before you can see any wood.
Right at the bottom hangs the big deer. “That is the one,” says Ferdinand. “Albrecht won it from Reinhold, in one hand. After that they sat next to each other for a year and did not say a word.”
He takes it off its nail. On the wood behind it something is written, small and with a pencil. Ferdinand looks for his glasses, and then he looks for a chair.
IT WAS REINHOLD'S DEER, it says.`,
      c: { t: "“And why did he never say it?” asks Joost. The stove crackles.", o: [
        { l: "“He did say it.”", r: "“Yes,” says Ferdinand after a while. “On the wall where all of us had breakfast. He only hung a deer in front of it.” He runs his finger along the letters. “For 22 years. He always sat with his back to it, and I thought that he was proud.”", aim: { k: "lay", n: 1, own: 1, t: "Let a deer go: bet or raise after the flop yourself, and then fold a pair or better that is beaten." } },
        { l: "Give Ferdinand time.", r: "You put wood into the stove, one piece after the other. “He did say it,” says Ferdinand when it is warm again. “On the wall where all of us had breakfast. He only hung a deer in front of it.” He blows his nose. “For 22 years. And I thought that he was proud.”", aim: { k: "cool", lost: 10, n: 0, t: "Take your time, too: after every hand that costs you 10 chips or more, play the next one without a mistake." } }] },
      must: { k: "top", n: 3, t: "Be one of the 3 with the most chips in the end." },
      ev: [{ h: 6, who: "hanka", t: "“I ask everybody what they are proud of,” says Hanka. “I should ask them what they have hung something in front of.” She takes the first page out of her folder, turns it around, and starts again from the beginning." }, { h: 14, who: "alwin", t: "“Does it say anything about the mice?” asks Alwin. Everybody knows that Albrecht cheated with the mice. Ferdinand turns the board around, and he looks at the edges, too. “No,” he says. “Nothing about the mice.” Then he laughs until he needs his handkerchief." }],
      w: "“Where do you let a deer go?” asks Berta. “Where it comes from,” says Frauke. At midnight you all go down to the rails with one lamp. The wooden deer is as long as a hand, and it is lying down, with its head on its legs. Ferdinand puts it exactly in the middle, between the rails. “It is a good place to sleep,” he says. “We know that.”",
      l: "“You held on to it,” says Ferdinand. “In this house nobody will be angry with you for that.” At midnight you all go down to the rails with one lamp. The wooden deer is as long as a hand, and it is lying down, with its head on its legs. Ferdinand puts it exactly in the middle, between the rails. “It is a good place to sleep,” he says. “We know that.”" },
    { t: "Psst", by: "frauke", who: ["frauke", "berta", "hanka", "alwin", "joost"], rule: { rest: 230, seats: 1, deals: {
        2: { pos: "HJ", me: "AhKd", run: "Kc8s3d5h2c", with: { BB: "7s6s" }, so: "f r5 f f f c x b5 c x b13 r40", who: "alwin", t: "“I am going to ask everybody once,” whispers Alwin. “You do not have to say anything.”", x: "“I was waiting for a 4 or a 9,” whispers Alwin. “I was really only asking.”" },
        4: { pos: "BTN", me: "AhQd", run: "Qc9c7s8d3h", with: { BB: "JcTc" }, so: "f f f r5 f c x b6 c x b14 r44", who: "berta", t: "“I have let go of 14 hands today,” whispers Berta. “It is wonderful.” She looks at her 2 new cards for a long time.", x: "Berta turns her cards around, because showing them is free, too. A jack and a 10. “Everything was already there,” she whispers. “I got it for the full price.”" },
        7: { pos: "CO", me: "AsJs", run: "KdTd4c2h7c", with: { BTN: "KhTh" }, so: "f f r5 c f f b6 c b15 r45", who: "frauke", t: "Frauke puts her clipboard down on the seat next to her, so that she has both hands free. She has not done that in 22 years.", x: "“A king and a 10,” whispers Frauke. “2 pair.” She reaches for her pencil, and then she leaves it where it is." } } },
      a: `At 10 past 2 brakes squeal in the forest. The night train stands there with all its lights on. In front of the engine kneels the conductor with her lamp, and in the light lies a deer, as long as a hand.
“It is not moving,” she whispers.
“It is made of wood,” whispers Frauke.
“I can see that,” whispers the conductor. “But I am not going to be the one who wakes it.”
It turns out that nobody else wants to do it, either. So the night train waits. In the second carriage there is tea, and somebody has cards. Ferdinand stays outside with the conductor.`,
      must: { k: "net", n: -10, t: "Do not lose more than 10 chips while the train is waiting." }, aim: { k: "wrong", n: 2, t: "Do not wake anybody: make no more than 2 mistakes." },
      ev: [{ h: 5, who: "berta", t: "The engine driver looks in. “What do I write down as the reason?” he whispers. “Deer,” whispers Frauke. “And how long is it going to take?” “Until it has slept enough,” whispers Berta, as if everybody knew that." }, { h: 13, who: "alwin", t: "Alwin wipes the window. Outside stand 2 small people next to a lamp, and they are not talking. “Somebody should ask them if everything is all right,” he whispers. He already has his hand on the door. Then he takes it away again. “It is,” he says." }],
      w: "At half past 2 Ferdinand picks up the deer, carries it to the edge of the forest and puts it down under a tree. “It has slept enough,” he says. The train leaves. Between the trees stand 4 deer, real ones, and they look after the lights. Frauke does not move. Her clipboard is lying in the second carriage, and it is on its way to the coast.",
      l: "“Psst,” whispers Joost before you can say anything about your cards. At half past 2 Ferdinand picks up the deer and puts it down under a tree. “It has slept enough,” he says. The train leaves. Between the trees stand 4 deer, real ones, and they look after the lights. Frauke does not move. Her clipboard is lying in the second carriage, and it is on its way to the coast." },
    { t: "The last line", by: "frauke", who: ["joost", "alwin", "hanka", "frauke", "ferdinand"], rule: { rest: 230 }, a: `The clipboard comes back with the next night train, in a brown envelope. Frauke reads it line by line. 11,870 mice, let go. 3,402 rabbits, let go. 214 deer, let go.
“That leaves one,” she says. THE GRAY ONE. CAUGHT: 1. LET GO: and there everybody looks at Ferdinand.
“I have only lent him something,” he says.
But the line is not empty any more. ON THE WAY, somebody has written there with a pencil. A LITTLE LATE. Next to it there is a small hole, as in a ticket.
“That is not a number,” says Frauke.
“No,” says Ferdinand. “But it has been punched.”`,
      must: { k: "stack", n: 225, t: "Have at least 225 chips when the form is closed." }, aim: { k: "quiz", n: 2, t: "Help Frauke with the remarks: 2 right answers." },
      quiz: [
        { h: 5, who: "frauke", t: "“I need something for the remarks,” says Frauke. “You bet on the 4th card with one pair, and then somebody raises you. How often does this raise beat your pair?”", o: [["More than half of the time", 1, "“So usually,” says Frauke and writes it down. “Usually is a number that I can work with.”"], ["Nearly never. Most of them are bluffs", 0, "Joost laughs so loudly that a mouse falls off the wall. “On the 4th card?” he says. “More than half of the time they have it. I have dug there.”"], ["Every single time", 0, "“Nothing in the forest happens every single time,” says Frauke. “It is more than half of the time. That is why you look at the price first.”"]] },
        { h: 10, who: "frauke", t: "“40 of the chips in the middle used to be yours,” says Frauke. “How many of them still count when you decide now?”", o: [["None of them. They belong to the pot", 1, "“Let go,” says Frauke, and she makes 40 small lines in the right column. She seems to enjoy it."], ["All 40. Otherwise they are lost", 0, "“They are lost already,” says Hanka. “They belong to the pot, no matter if you stay or not. Only the next chips are still yours.”"], ["Half of them", 0, "“Which half?” asks Frauke. She really wants to know. Then she shakes her head. “None of them. They belong to the pot.”"]] },
        { h: 15, who: "frauke", t: "“36 chips are in the middle, and you have to pay 14 to stay,” says Frauke. “How often do you have to win, so that it is worth it?”", o: [["A little more than 1 time in 4", 1, "“14 out of 50,” says Frauke. “28 of 100.” She writes it very neatly, and then she draws a small deer next to it."], ["1 time in 2", 0, "“That would be too strict,” says Frauke. “You pay 14, and then there are 50. That is a little more than 1 time in 4.”"], ["1 time in 10", 0, "“That would be nice,” says Frauke. “But you pay 14, and then there are 50. That is a little more than 1 time in 4.”"]] }],
      ev: [{ h: 8, who: "hanka", t: "“Who had the clipboard last night?” asks Hanka. Frauke smells the paper. “It smells of coal and peppermint,” she says. “And whoever it was has sharpened my pencil.”" }],
      w: "“Then the form is not finished,” says Frauke, and she does not sound sad. “1 animal is still on the way. I will have to come back and look.” “When?” asks Hanka. “When the first snow falls. Every year, until he is here.” Then she takes off her green coat, for the first time in 6 days. Under it she is wearing a sweater with a deer on it.",
      l: "“You did not let go in time,” says Frauke. It sounds friendly. “But the form is not finished, either. 1 animal is still on the way. I will have to come back when the first snow falls. Every year, until he is here.” Then she takes off her green coat, for the first time in 6 days. Under it she is wearing a sweater with a deer on it." }
  ],
  match: { t: "9 empty boards", f: ["duel", 1500, 8], a: `The 9 old boards are empty. For the first time you can see that they are breakfast boards, and so you have breakfast on them. Ferdinand has taken Albrecht's.
“For 50 years I was the worst one here,” he says and butters his bread. “And now I have exactly as many animals as Albrecht.” He counts them on his fingers, to be sure. “None!”
1,500 chips each. “I would like to know if I can do it with chips, too,” he says. “Let go in time.” He pulls his hat down over his ears. “But please not right at the beginning. I have to get used to it.”`,
    w: "“There they go,” says Ferdinand and looks after his chips. He does not seem to miss anything. Then he takes a pencil and writes something on his own board, right in the middle, where everybody can read it. I CHEATED WITH THE MICE, TOO. He hangs it back on the wall and hangs nothing in front of it.",
    l: "“I did not let go of a single one,” says Ferdinand and looks at the mountain of chips in front of him. He is quite shocked. Then he pushes the butter over to you. “Come back tomorrow,” he says. “Until then I will practice with the bread.”" },
  last: { me: "AhKc", him: "KsTs", run: "Kd8s3c5s2h", t: "Ferdinand comes in with snow on his hat, and he is carrying something in both hands. “Psst,” he says. “It is asleep.” Then he sits down across from you and deals, as quietly as he can. “I have a good hand,” he whispers. “I am telling you because we are friends.”", x: "On the chair lies a deer now, as long as a hand, with its head on its legs. Whoever walks past it whispers. The woman in uniform stands in front of it for a while. “And when somebody wants to sit there?” she asks quietly. “Then it has slept enough,” says Ferdinand." },
  chair: ["A deer on the chair", `“On the last Saturday of the year,” you say. You tell Ferdinand about the waiting room above platform 1, about 7 cups, and about a chair on which nobody has sat for 23 years.
“And what if somebody sits down on it by accident?” asks Ferdinand.
Nobody has ever thought of that.
He goes to the edge of the forest in his slippers. When he comes back, he has the deer in his hand, and he dries it with his sleeve. “I will put it on the chair,” he says. “Nobody sits down on a deer that is asleep. And nobody gets loud.” He looks at it for a moment. “21 winters ago she showed us how it is done,” he says. “Now it is our turn to watch over it.”`]
});
})(typeof self !== "undefined" ? self : this);
