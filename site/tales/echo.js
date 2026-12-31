/* The Valley Answers, a stop without a card: a valley with a famous echo, and somebody at the table who plays the way you have played the evening before (echo in js/places.js and js/nights.js). What the parts of a place mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

const FOUR = ["regula", "flurin", "hannah", "aziza"];

Pl.add({ id: "echo", extra: 1, name: "The Valley Answers", at: "above the valley", color: "#4a6572", color2: "#8a5f3a", shape: "echo", after: 17, mid: 4, hints: 4, eyes: .95, f: ["night", 18], lesson: "pro-exploit", echo: "What the valley has heard",
  line: "An echo that answers 3 times, and once it asks you to say it again.", skill: "Find the answer to your own habits",
  how: "Every habit has an answer. Against somebody who lets go too often you bluff more. Against somebody who calls with everything you leave the bluffs out and bet your good hands bigger. When somebody who only raises with big hands raises, you let go. And whoever bets with everything gets called more often. To change your play because of somebody's habit is called an exploit. It earns more than careful play that treats everybody alike, and it opens a hole that somebody attentive can use. So begin the careful way, and move only when you have really counted something. Here somebody has counted you: they play the way you played the evening before. After every evening ask yourself what you would do against somebody like that. The next evening you do it.",
  why: "The train only stops there because of the echo. In the timetable it says: 15 minutes, for calling.", done: "Answered",
  chair: ["The orange cone", `“Take it,” says Aziza and puts the orange traffic cone into your hands. The tip has been cut off, and it smells of peppermint tea. “You speak into the small end.”
“And you?”
“I do without it now,” she says. “With that thing everybody sounds the same.”
But she is still holding on to it a little.
“If somebody asks you something,” says Aziza, “then listen until the end. Most people have already said the right answer themselves. It is somewhere in the middle. You only have to give it back to them.”`],
  who: ["regula", "flurin", "hannah", "neven", "aziza"],
  people: {
    regula: { name: "Regula", he: "she", style: "tag", own: {}, ploys: { early: .9 }, next: ["bully", "resteal", "small"], temper: .1, who: "58, sells the calls on the platform. One costs 2 dollars, 3 cost 5. Swear words cost extra.",
      habit: "Regula plays few hands, and those she plays at the full price.", beat: "When she raises, let your middle hands go. Take the blinds that she does not want to pay for.", first: "One call or 3? Oh, cards. Then sit down.", up: "That is the full price, thank you.", down: "Do you want a receipt for that?", seen: "That was a misprint!", ok: "You pay attention. Tomorrow you may call for free. Once.",
      face: { skin: "#efc8a8", hair: ["#8f8a84", "bob"], glasses: "round", top: ["#3f6a5a", "vee"], age: 1, mouth: "flat", jaw: "wide", brow: "up", lips: "#a8524c", back: "#36474f" } },
    flurin: { name: "Flurin", he: "he", style: "station", own: {}, ploys: { lead: .9 }, next: ["scale", "ladder", "revenge"], temper: .3, who: "34, drives the yellow bus. His 11 goats ride along, because there is no grass at the garage.",
      habit: "Flurin gets in with almost anything, and he does not get out before the last stop.", beat: "Do not try to scare him off. Bet when you have something, and he pays the fare.", first: "Is that seat free? One of the goats would have liked it.", up: "That one was for the goats.", down: "Never mind. It goes uphill, and it goes downhill.", seen: "The one with one horn would have done that, too.", ok: "If you want to, you may ring the bell on the way down.",
      face: { skin: "#e9ba92", hair: ["#6b4426", "cap"], hat: "#d6a02c", beard: "thin", top: ["#d6a02c", "jacket"], mouth: "grin", jaw: "round", cheeks: 1, back: "#36474f" } },
    hannah: { name: "Hannah", he: "she", style: "rock", own: {}, ploys: { checkraise: .9 }, next: ["guard", "delay", "steal"], temper: 0, who: "81, lives in the little house under the platform. She hangs up her laundry every day, although she lives alone.",
      habit: "Hannah lets most hands go and does not mind. She has time, and she likes to listen.", beat: "Take her blinds, she does not hold on to them. When she stays in for long, she has something.", first: "Good evening, good evening.", up: "Thank you, thank you.", down: "Oh well. Oh well.", seen: "Now you have caught me. Caught me.", ok: "You listen well. That is rarer than a good voice.",
      face: { skin: "#f3d4be", hair: ["#f0eeea", "knot"], age: 2, top: ["#7a6a94", "cardigan"], mouth: "smile", jaw: "round", cheeks: 1, lips: "#b86a66", earring: "#d9b45a", back: "#36474f" } },
    neven: { name: "Neven", he: "he", style: "tag", own: {}, ploys: { block: .9 }, next: ["stab", "thin", "visit"], temper: .1, who: "43, comes from the village on the other side of the mountain. He says that he is in insurance.",
      habit: "Neven listens first. He does not say anything before he has heard what the others say.", beat: "Remember what you did 2 evenings ago. You will meet it again.", first: "Good evening. Insurance.", up: "I had not expected that. I really had not.", down: "That is covered. I believe.", seen: "I only wanted to hear what it sounds like.", ok: "With you one always knows when it is one's turn.",
      face: { skin: "#d8a47c", hair: ["#2a211d", "beanie"], hat: "#5b7f8c", beard: "full", top: ["#5a4a6a", "knit"], mouth: "smile", brow: "up", back: "#36474f" } },
    aziza: { name: "Aziza", he: "she", style: "station", own: {}, ploys: { price: .9 }, next: ["mirror", "semi", "thin"], temper: 0, who: "39, comes across the footbridge in the evening. She says that she is in insurance, too.",
      habit: "Aziza does what somebody else has done before. On the first evening she puts in what the others put in.", beat: "Think of your last evening. What would you do against somebody who plays like that?", first: "Evening. You said good evening, did you not? Evening.", up: "Mine? Mine.", down: "Yours. Yours.", seen: "Nothing? Nothing.", ok: "You speak very clearly. That makes my work easier. In insurance.",
      face: { skin: "#c68d63", hair: ["#1d1614", "beanie"], hat: "#b5472f", top: ["#d9c7a0", "roll"], mouth: "smile", cheeks: 1, lips: "#a34f48", back: "#36474f" } }
  },
  a: `The train stops at a platform that ends in the air. Below it there is nothing for a very long time, and on the other side stands the next mountain. “15 minutes,” says the conductor. “For the echo.”
A woman with a cash box sells the calls. The others shout their names, and the valley shouts them back, 3 times. Then it is your turn.
“Is anybody there?” you shout.
For a while nothing comes. “Could you say that once more, please?” says the valley. “There was a truck.”
“Once more, please?” it says again, softer and from farther away. “There was a truck.”
And at the very end, from somewhere below: “A truck.”
The woman closes the cash box. “That was included,” she says.`,
  b: `The train comes around the mountain. They have all come up to the platform to wave: Aziza, Neven, Hannah, Regula with the cash box, and Flurin with 2 of the goats.
The conductor gets out and puts both hands to her mouth. “All aboard!” she shouts into the valley. She does that every time.
Nothing comes back. It is the longest silence that this mountain has ever heard. Aziza looks at Neven, Neven looks at Hannah, and all 3 of them are standing here.
So you do it. “All aboard!” you shout, as loudly as you can.
The conductor listens. “It has a different voice today,” she says.
“Yes,” says Aziza. “It is new here.”`,
  parts: [
    { t: "There was a truck", by: "regula", who: FOUR, f: ["night", 16], a: `“An echo does not see any trucks,” you say to the woman with the cash box.
“There is some small print,” says Regula. She holds it under your nose. The valley answers as well as it can, it says there.
You keep asking until the train is gone. “It always happens to those who ask,” says Regula and puts on some tea.
In the evening they play cards in the waiting room. Flurin comes, who drives the bus, and Hannah from the little house under the platform. The last one is a woman with a wool hat and a thermos.
“Cold out there?” asks Flurin.
“Out there,” says the woman.
“Are you hungry?”
“Hungry.”
“That is Aziza,” says Regula quickly. “She is in insurance.”
“Insurance,” says Aziza.`,
      ev: [{ h: 6, who: "flurin", t: "“The goat with the one horn is called Monday,” says Flurin. “Why Monday?” you ask. “Monday,” says Aziza. “Exactly,” says Flurin. “That is when I got her.”" }, { h: 12, who: "hannah", t: "“In the first guidebook it said that the valley answers once,” says Hannah and sorts her chips. “In the second one it said twice. And now it says 3 times. They say that the mountain is growing. Growing.”" }],
      must: { k: "net", n: -15, t: "Do not lose more than 15 chips tonight." }, aim: { k: "win", n: 3, t: "Win 3 hands." },
      w: "Aziza goes home across the footbridge, and the light of her lamp gets smaller and smaller. “Good night!” you call after her. “Good night!” it comes back out of the dark. And then once more, softer, from the other side of the mountain: “Good night!” And at the very end, from somewhere under your feet: “Night.”",
      l: "“Your chips have gone down into the valley,” says Regula. “They do not come back, but you can hear them for a long time.” Aziza goes home across the footbridge. “Good night!” you call after her. “Good night!” it comes back out of the dark. Once more, softer, from the other side. And at the very end, from somewhere under your feet: “Night.”" },
    { t: "The deck chair", by: "aziza", who: FOUR, rule: { echo: { aziza: 1 } }, a: `The next day you cross the footbridge. Behind a rock stands a deck chair, and in it sits Aziza, with a blanket, a thermos and an orange traffic cone. The tip has been cut off.
“HELLO, MOUNTAIN!” somebody shouts over there.
“One moment, please,” says Aziza to you and puts the cone to her mouth. “HELLO, MOUNTAIN!” Then she makes a mark in a notebook. “The 31st today.”
She has been the echo for 11 years. They took her because of her name. “It is the same from both sides,” she says. “Somebody in the office liked that.”
“And the insurance?” you ask.
“There is none,” says Aziza. “I am not insured at all.” Then she looks at her shoes. “I can only do what I have heard. At the table, too. And yesterday I heard you.”`,
      ev: [{ h: 6, who: "regula", t: "Regula looks from Aziza to you and back again. “I know that from somewhere,” she says. {echolag?“In again, and then a bet.”}{echotag?“First nothing for a long time, and then a bet.”}{echostation?“In again, and never a raise.”}{echorock?“Nothing, nothing, nothing, and then a call.”}" }, { h: 13, who: "aziza", t: "A goat is standing at the window and says what goats say. “Meh,” says Aziza without looking up from her cards. The goat is very surprised." }],
      must: { k: "guard", who: "aziza", n: 10, t: "Do not lose more than 10 chips to Aziza, all hands of the evening together." }, aim: { k: "take", who: "aziza", n: 5, t: "Win 5 chips from Aziza, all hands of the evening together." },
      w: "“So that was you,” says Regula when Aziza has gone. “A whole evening long. I would never have noticed it if you had not been sitting next to it.” She turns the key of the cash box. “What was it like, playing against yourself?” You have to think about it. Nobody has ever asked you that before.",
      l: "“So that was you,” says Regula when Aziza has gone. “A whole evening long. And you have lost against it.” She turns the key of the cash box. “Or won,” she says. “It depends on which side you are standing.” Outside on the footbridge somebody is walking home. “Standing,” it says out there in the dark." },
    { t: "What shall it be tomorrow?", by: "aziza", who: FOUR, rule: { echo: { aziza: 1 } }, a: `Tomorrow 2 buses are coming. In one of them there is a choir. In the other one there is a club of people who want to hear nothing at all. They have paid extra for it.
“Both at 11 o'clock,” says Regula. “Of course.”
Aziza holds the thermos with both hands. Her voice is scratchy, because somebody from the opera was here today. “I can do loud, and I can do quiet,” she says. “I only have to hear it first.”
She looks at you. The others look at you, too.
“Oh,” says Flurin. “So what we get tomorrow is what you do today?”
“Today,” says Aziza.`,
      c: { t: "“And what shall it sound like tomorrow?” asks Aziza. She has opened her notebook.", o: [
        { l: "Loud, so that the glasses shake", r: "“Loud,” says Aziza, writes it down and underlines it 2 times. The goats outside take a step back.", mk: "loudvalley", aim: { k: "sound", is: ["lag"], t: "Get loud: come in with at least 8 of the 18 hands, and bet and raise at least as often as you call." } },
        { l: "Quiet, so that you hear the snow", r: "“Quiet,” whispers Aziza and writes it down, very small. Regula puts a cloth under the cash box so that it does not rattle.", aim: { k: "sound", is: ["rock"], t: "Get quiet: come in with no more than 7 of the 18 hands, and call more often than you bet and raise." } }] },
      ev: [{ h: 6, who: "flurin", t: "“What do goats want?” asks Flurin. “Loud or quiet?” He goes to the window and asks them. One of them is just eating the list of prices. “Quiet,” he says. “They never talk with their mouths full.”" }, { h: 13, who: "aziza", t: "{loudvalley?Aziza is practicing. She taps on the table in time with your chips. “Clack,” she says under her breath. “Clack, clack.”|Aziza pushes a chip across the table without a sound. She practices that 3 times. The 3rd time even the goat outside is listening.}" }],
      must: { k: "net", n: -20, t: "Do not lose more than 20 chips tonight." },
      w: "“I have got it,” says Aziza. She has written down everything: how often you came in, how often you bet, and when you let go. She closes the notebook and puts a rubber band around it. “It is strange,” she says. “With you I am somebody else every day.”",
      l: "“That has cost you something,” says Aziza and looks at your chips. She has written down everything: how often you came in, how often you bet, and when you let go. She puts a rubber band around the notebook. “Nobody has ever paid for what I sound like,” she says." },
    { t: "The end of the sentence", by: "regula", who: FOUR, rule: { echo: { aziza: 1 } }, a: `{loudvalley?The choir sang 4 songs into the valley today, and the valley sang them back. The people from the quiet club want their money back.|The people from the quiet club heard nothing at all for 2 hours. It was so beautiful that they cried. The choir stayed on the bus and is insulted.}
But some people do not shout their names. They ask something. “SHOULD I SELL THE HOUSE OR KEEP IT?” a man shouted at noon. “KEEP IT!” answered the valley.
“An echo gives back the end,” says Aziza. “It says so in my contract. I do not decide anything.”
You leaf through her notebook. Next to some of the lines there are small crosses.
“What is that?” you ask.
“That?” says Aziza and takes the notebook away from you. “That is when I had to cough.”`,
      ev: [{ h: 6, who: "regula", t: "“The man with the house has called,” says Regula. “He is keeping it. He says thank you.” She looks at Aziza over the edge of her glasses. “He thinks that the mountain has a good head for business.”" }, { h: 13, who: "hannah", t: "“It used to be only names,” says Hannah. “Names, and sometimes a yodel. But a question, a question! Somebody has to answer that.” She counts her chips, and then she counts them once more." }],
      must: { k: "top", n: 3, t: "Be one of the first 3 at the end." }, aim: { k: "ahead", of: ["aziza"], t: "Be ahead of Aziza at the end: win more chips than she does, or lose fewer." },
      w: "“You know what I am going to do before I do it,” says Aziza. She is not angry. She sounds as if she had found something. “I do not know that myself.” Then she notices that nobody has said this sentence before her. She pulls her wool hat down over her ears and goes home very quickly.",
      l: "“I do exactly what you do,” says Aziza, “and still you do not know what I am going to do.” She thinks about it. Then she notices that nobody has said this sentence before her. She pulls her wool hat down over her ears and goes home very quickly. On the footbridge she looks around 2 times." },
    { t: "Somebody else in insurance", by: "neven", rule: { echo: { aziza: 1, neven: 2 } }, a: `The valley answers 3 times. But Aziza calls back only once. You have watched her.
“The second one is the real one,” she says. “It is a little later than me, and it is better.” It sounds as if she was talking about a famous colleague.
So you walk around the mountain for 2 hours. Behind a bush there is a folding stool, and on it sits a man with a piece of gutter in his hand. “Psst,” he says. “When the real one is through, it is my turn.”
His name is Neven. His village hired him 9 years ago, because it wanted to have a little of the echo, too.
In the evening he comes along to the game. “And what do you do?” asks Flurin.
“Insurance,” says Neven.
“Insurance,” says Aziza and looks up.`,
      ev: [{ h: 6, who: "flurin", t: "“2 people from insurance!” says Flurin. “Then I have a question. Monday has eaten a bus schedule. Who pays for that?” Aziza looks at Neven. Neven looks at Aziza. “That depends,” says Neven. “Depends,” says Aziza." }, { h: 13, who: "neven", t: "“I am always a little later,” says Neven and puts his chips in. “That is my job.” “In insurance?” asks Regula. “Yes,” says Neven. “There, too.”" }],
      must: { k: "top", n: 4, t: "Be one of the first 4 at the end." }, aim: { k: "ahead", of: ["aziza", "neven"], t: "Be ahead of both of them at the end, Aziza and Neven." },
      w: "Afterwards the 2 of them stand on the footbridge and talk about insurance. Neither of them has any idea of it. “Do we know each other?” asks Neven after a while. “Each other,” says Aziza. He tilts his head, as if he had heard a song from another room. Then they both go home, each to their own side of the mountain.",
      l: "“You should have your chips insured,” says Neven to you, and he is very proud of that sentence. Then he stands on the footbridge with Aziza. Neither of them has any idea of insurance. “Do we know each other?” he asks after a while. “Each other,” says Aziza. He tilts his head, as if he had heard a song from another room." },
    { t: "The middle of the sentence", by: "aziza", rule: { echo: { aziza: 1, neven: 2 } }, a: `Today a couple with a baby was standing on the platform. They did not want to buy a call. They only wanted to say thank you.
“6 years ago I stood here alone,” said the man. “I shouted: SHOULD I ASK HER NOW OR WAIT? And the valley said: NOW!” He looked at the baby. “Otherwise I would still be waiting.”
Regula gave him back his 2 dollars, after 6 years. She has never done that before.
In the evening Aziza puts the notebook in front of you and opens it where the crosses are. “The end would have been: wait,” she says. “An echo gives back the end.” There are 212 crosses, in 11 years. “Those are the times when I gave back the middle.”`,
      ev: [{ h: 6, who: "neven", t: "“The real one does that now and then,” says Neven. He still has not understood whom it is about. “It takes something from the middle. And I always thought: what a kind mountain.” Aziza drops all of her chips on the floor." }, { h: 13, who: "regula", t: "“212 times,” says Regula. “That would have cost extra.” She turns the cash box around and around, so that nobody can see her eyes. “Let us say that it was included,” she says." }],
      must: { k: "brake", n: 60, t: "No single hand may cost you more than 60 chips." }, aim: { k: "sound", not: 1, net: 0, t: "Let Aziza hear something new, and do not lose any chips with it: many hands instead of few, or calls instead of bets, or the other way round." },
      w: "“Whoever only repeats cannot do anything wrong,” says Aziza when the others have gone. “That is why I liked it.” She draws one more cross, next to the line of today. “And all the time I have been saying something,” she says. “I had only borrowed the words.” She looks at the cross as if it was a very good hand.",
      l: "“Whoever only repeats cannot do anything wrong,” says Aziza when the others have gone. “That is why I liked it.” She looks at your chips. “You decide something, and then it is gone,” she says. “And the next day you decide something again.” She draws one more cross, next to the line of today. “I am beginning to understand that,” she says." },
    { t: "Stay or go", by: "neven", rule: { echo: { aziza: 1, neven: 2 } }, a: `Fog. Nobody buys a call when there is no mountain. So the game begins at 3 in the afternoon.
“In my first fall I wanted to quit,” says Neven. “My bag was packed. And at night, when nobody was there any more, I asked it myself. As a private person. SHOULD I STAY OR GO?” He turns a chip over. “The end would have been: go. Everybody who knows anything about echoes knows that.”
“And what did it say?” asks Flurin.
“Stay,” says Neven. “Only that. Very softly, because it was late.” He smiles at his cards. “I have been here for 9 years because of a mountain that does not keep to the rules.”
Nobody says anything. Aziza looks into her thermos. “Rules,” she says after a long time.`,
      ev: [{ h: 6, who: "hannah", t: "Regula opens her mouth to say something. Hannah puts a hand on her arm. “Let it be,” she says. “Let it be. A thing like that takes a while to get across a valley.”" }, { h: 13, who: "flurin", t: "“I asked it something once, too,” says Flurin. “If I should buy an 11th goat or a new engine.” “And?” asks Neven. “Engine, it said,” says Flurin. “I had not shouted loudly enough.” Outside somebody says meh." }],
      must: { k: "net", n: -15, t: "Do not lose more than 15 chips tonight." }, aim: { k: "win", n: 2, quiet: 1, t: "Win 2 hands without anybody having to show their cards. It is foggy enough." },
      w: "In the fog you cannot see anybody after 3 steps. “Good night!” Neven calls into the white. He does that every evening, it is only polite. For a moment it is quiet. Then it comes back, and not from the other side of the valley, but from right next to him. “Good night, Neven,” says the echo.",
      l: "“That is the fog,” says Neven to you. “In the fog everybody loses something.” After 3 steps you cannot see him any more. “Good night!” he calls into the white. He does that every evening. For a moment it is quiet. Then it comes back, and not from the other side of the valley, but from right next to him. “Good night, Neven,” says the echo." },
    { t: "From both sides", by: "hannah", rule: { echo: { aziza: 1, neven: 2, hannah: 3 } }, a: `Aziza and Neven sit next to each other now. They do not say much. When one of them says something, the other one smiles.
This morning they wanted to know it. They stood on the platform together, and neither of them made a sound. A child shouted: “HELLO!” And from below, very softly, it came back: “Hello. Hello.”
“So that is the real one,” whispered Neven and took off his hat.
Now Regula is writing the names on the list for tonight, in capital letters. AZIZA. NEVEN. HANNAH. Then she stops, and reads them once more from the back.
Everybody looks at Hannah.
“Somebody shouted: Is anybody there?” says Hannah. “47 years ago. I was just hanging up the laundry. It would have been rude not to answer.”`,
      ev: [{ h: 6, who: "hannah", t: "“A week later it was in the newspaper,” says Hannah. “THE VALLEY THAT ANSWERS. And a year later there was a platform. What was I supposed to do? They came from so far away. From so far away.”" }, { h: 13, who: "regula", t: "“And before you?” asks Regula. “What did the echo sound like before you?” “There never was one,” says Hannah. “It is the wrong kind of rock.” Regula has to put down the cash box. “The wrong kind,” says Neven. “Of rock,” says Aziza." }],
      must: { k: "top", n: 3, t: "Be one of the first 3 at the end." }, aim: { k: "ahead", of: ["aziza", "neven", "hannah"], t: "Be ahead of all 3 echoes at the end. Each of them plays an evening of yours." },
      w: "Regula stands at the window and looks down into the valley for a long time. “47 years,” she says. “2 dollars a call. And it was you.” “I never knew that it cost anything,” says Hannah. Then Aziza gets up. “Tomorrow only the 2 of us,” she says to you. “I want to try something.” Nobody has said that before her.",
      l: "“You do not have to be the loudest,” says Hannah to you. “You only have to answer. Only answer.” Regula stands at the window and looks down into the valley for a long time. Then Aziza gets up. “Tomorrow only the 2 of us,” she says to you. “I want to try something.” Nobody has said that before her." }
  ],
  match: { t: "Something of her own", f: ["duel", 2000, 9], rule: { echo: { aziza: 1 }, wake: { who: "aziza", from: 7, style: "lag", mind: 1 } }, a: `“I can do everybody,” says Aziza. “I can do Regula, and the choir, and a goat. For a few days now I can do you.” She puts the orange cone on the chair next to her. “But I do not know how I play myself. I have never heard it.”
The others are standing at the window and looking at the valley, all 4 of them. Their ears are looking at you.
“I begin with you,” says Aziza. “So that I get warm. And then I try something.”
“What?” you ask.
“I would like to know that, too,” she says.
2,000 chips each. She deals. It takes you a moment to notice what is missing: she has not repeated anything.`,
    ev: [{ h: 6, who: "aziza", t: "Aziza screws the thermos shut. Then she takes off her wool hat, and there is much more hair under it than you had thought. “That was you,” she says. “And now it is me. I believe.”" }, { h: 14, who: "neven", t: "“Is that how you play?” whispers Neven from the window. “I have no idea!” says Aziza. Her cheeks are red. “It is wonderful!”" }],
    must: { k: "spot", n: 1, t: "Win against Aziza." },
    w: "“Gone,” says Aziza and looks at the place where her chips were. “And I did all of that myself!” She is beaming. “You have lost,” says Regula carefully. “Yes,” says Aziza. “But how!” “But how!” it comes from the window. “Hannah,” says Aziza. “Sorry,” says Hannah. “47 years.”",
    l: "“I have won,” says Aziza. She says it once more, to hear what it sounds like. “I have won.” “Won,” it comes from the window. “Hannah,” says Aziza. “Sorry,” says Hannah. “47 years.” Aziza pushes the cards over to you. “Once more tomorrow?” she asks. And then she notices that it was a question, and that now somebody else has to answer." }
});
})(typeof self !== "undefined" ? self : this);
