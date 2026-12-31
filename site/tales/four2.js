/* The 4 cards with a 2 on them: a night in the dining car with the people of the smallest stops, and with a man who wants to close them. What the parts mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "four2", four: "2", name: "Fewer than 2", shape: "long", hints: 4, f: ["night", 18], lesson: "pro-exploit",
  line: "The railway wants to close every stop where fewer than 2 people get on. All 4 of them live at one.", skill: "Everybody has a price",
  how: "Rupert looks at the price and hardly at his cards. What is cheap he pays with nearly anything, and what is expensive he hardly ever pays. So turn it around: with a good hand you ask for little, but on every street, and when you have nothing, you ask for a lot. With Joy that would be wrong, because she pays every price. So before each bet ask yourself who is going to pay it. You have met the other 4 already. What you know about them is in your notebook, and tonight you need all of it at the same time.",
  who: ["joy", "ivo", "piet", "romy", "rupert"],
  people: {
    rupert: { name: "Rupert", he: "he", style: "station", own: { bold: .95, big: 1 }, ploys: { price: .95 }, next: ["thin", "delay", "semi"], temper: 0, who: "56, an inspector of the railway. He is looking for stops that are not worth it, and for 3 weeks he has been on a train that is in none of his timetables.",
      habit: "Rupert only looks at the price. What is cheap he pays with nearly anything, and what is expensive he hardly ever pays.", beat: "With a good hand bet small, and do it on every street. When you have nothing, bet big.", first: "Good evening. Ticket, purpose of the trip, and is that your bag?", up: "That was not in the budget.", down: "A surplus. I will have to explain that to somebody.", seen: "An empty item. And at that price!", ok: "You may sit in first class. Nobody else does.",
      face: { skin: "#ecc4a6", hair: ["#8a7d6a", "part"], top: ["#6b4a2b", "jacket"], glasses: "half", age: 1, jaw: "long", brow: "up", mouth: "flat", back: "#33293a" } }
  },
  a: `You lay the 4 cards next to each other on the conductor's folding table, 2, 2, 2 and 2. She looks at them for a while. Then she takes a key from the board that you have never seen her use.
“The long table,” she says. “I only set it when all 4 of them are there.”
The dining car smells of wax and cold coffee. There is a white cloth, and a lamp that swings when the train goes around a bend. They get on one after the other, everybody at their own stop. Joy brings a cake, Ivo brings half a loaf of bread, Piet brings his lamp, and Romy has her backpack on her knees.
“I have never been on it,” says Joy. “I have only ever heard it from my kitchen.”
At the end of the table somebody clears his throat. A man in a brown jacket is sitting there, with a red pencil behind his ear. “Rupert, railway inspection,” he says. “Is this train supposed to exist?”`,
  b: `At 5 it begins to get light. They get off as they got on, everybody at their own stop, and this time somebody stands at the window and waves. It is Rupert. He does it like somebody who has only read about it.
His list lies open on the white cloth. In the column for the passengers there is a 2 now, behind each of the stops, in blue.
“One person who waits,” says Rupert, “and one who could come. That makes 2.” He looks at it once more. “It is not correct. But it is right.”
Then he wants to know from Joy how long her kitchen is open.
“Until the coffee is cold, dear,” says Joy.`,
  gift: ["The red pencil", `“Keep it,” says Rupert. “I have written down that it is lost. If it turns up again now, I need a new form.”
On the way home you take a look at it. It is so old that the paint has come off where his fingers were. But the tip is as sharp as on the first day.
In 31 years at the railway he has never crossed out a single stop.`],
  parts: [
    { t: "Midnight, 4 stops", by: "rupert", a: `“Every stop costs money,” says Rupert, and unfolds a list that is longer than the table. “Where fewer than 2 people get on in a day, we close it. On January 1. I am only here to make sure.”
He puts his finger on the first line. “A plank in a salt marsh. Passengers: 0.” Piet lifts his head. “A gas station. There is not even a platform. Passengers: 0.” Romy stops chewing. “A foundry with half a horse in the yard.” “It is finished,” says Ivo. Nobody has asked him.
“And platform 1 in a small town, at 20 to 12 at night,” says Rupert. “Passengers: 1. Always the same one.” Everybody looks at you.`,
      must: { k: "net", n: -20, t: "Do not lose more than 20 chips in this hour." }, aim: { k: "each", of: ["joy", "ivo", "piet", "romy"], need: 2, n: 5, t: "You know all 4 of them. Win at least 5 chips from 2 of them, each time in a hand that you win." },
      ev: [{ h: 5, who: "joy", t: "“And what do you do, madam?” asks Rupert. “I put out cups,” says Joy. “For how many people?” “For one more than there are,” says Joy. Rupert wants to write that down. He looks for the right column." }, { h: 12, who: "rupert", t: "Rupert walks through the train to have a word with the conductor. After a while he comes back. “She has something to do in the last carriage,” he says. “She has had something to do in the last carriage for 3 weeks.”" }],
      w: "“You play differently against everybody,” says Rupert. He has written it down. “With her you ask for a lot, and with him you leave at once. By which rule do you do that?” “By none,” you say. “I know them.” Rupert looks for the right column. There is none for that, either.",
      l: "“You play the same way against everybody,” says Rupert, and he sounds pleased. “That is how it should be. That is in order.” Joy pats your hand under the table. “He means it well, dear,” she whispers. “But it is wrong.”" },
    { t: "1 o'clock, what a lamp costs", by: "ivo", rule: { ante: 1 }, a: `“The dining car isn't free, either,” says Rupert. “The electricity, the tablecloth, the bends.” So from now on everybody pays 1 chip for every hand. He has made tickets for it, and he punches them himself.
Then he does his sums. A lamp at the railway in the salt marsh burns 40 liters of oil in a year. “And what does it bring in?” asks Rupert.
“Nothing,” says Piet.
“So the calculation is simple,” says Rupert. “Yes,” says Piet. “It always has been.”
Ivo takes you out into the corridor, together with half of a sandwich. “He doesn't know that it is us,” he says. “Do we tell him?”`,
      c: { t: "Through the glass in the door you can see how Rupert cuts Joy's cake. He measures it first.", o: [
        { l: "“Let's tell him who you are”", mk: "fewtold", know: "rupert", r: `You tell him. Rupert looks from one to the other, then at the list, then at the cake in his hand. “This is most irregular,” he says. “I can't close people that I have eaten with.” He puts the cake down. After a while he picks it up again.
“Then I will have to be especially strict,” he says. “I only ever look at the price. Never at the people. That has always been the best way.” Now you know how he does it.` },
        { l: "“Let him find out by himself”", mk: "fewshh", coin: 1, r: "Ivo nods. He thinks about it, and then he presses a wooden coin into your hand. “For keeping quiet,” he says. “It is a whole one. I have checked.” When you come back in, Rupert has cut the cake into 6 pieces, and not one of them is a crumb bigger than the others." }] },
      must: { k: "brake", n: 60, t: "Do not lose more than 60 chips in any single hand." }, aim: { k: "take", who: "rupert", n: 20, t: "Win 20 chips from Rupert in this hour. Ask for little when you have a lot." },
      ev: [{ h: 6, who: "romy", t: "“People come by at my place who have not talked to anybody for 200 miles,” says Romy. “They buy gum. They don't want any gum.” Rupert asks what the gum costs. “A quarter,” says Romy. “And how long do they stay?” Romy thinks. “An hour,” she says." }, { h: 13, who: "ivo", t: "{fewtold?“And who are you on my list?” Rupert asks Ivo. “I am the horse,” says Ivo.|“A foundry with half a horse,” murmurs Rupert, and turns his pencil around. “Who builds half a horse?” “Somebody who has faith in people,” says Ivo, and looks at the ceiling.}" }],
      w: "Rupert has kept all of his tickets. He lays them next to each other and does his sums. “I have paid you 9 times,” he says to you, “and it was a bargain every time.” He does them once more. “How can it be so much?” Ivo breaks his bread in the middle. “That is how it goes with the small bites,” he says.",
      l: "Rupert has kept all of his tickets. He lays them next to each other and does his sums. “When you had something, you were too expensive for me,” he says to you. “I am only mentioning it. In case you want to sell me something again.” Ivo breaks his bread in the middle. “Small bites,” he says to you with his mouth full." },
    { t: "10 past 2", by: "piet", a: `Outside there is nothing any more, no house, no tree, only a sky that begins right next to the rails. Piet has pushed his chips together and turned his face to the window. He can't see anything there. He is waiting all the same.
“What is he doing?” asks Rupert.
“He is on duty,” says Joy.
“I have stood out there every night for 22 years,” says Piet. “At 10 past 2 the train goes by, and I swing my lamp, and somebody swings back. I have never been on the other side.” He turns the little wheel on his lamp down, very slowly, until it is out. “Tonight I would like to know what it looks like from here.”`,
      must: { k: "net", n: -25, t: "Do not lose more than 25 chips in this hour." }, aim: { k: "win", n: 1, air: 1, t: "Win a hand with nothing: bet after the flop without a pair and without a draw, until everybody folds." },
      ev: [{ h: 6, who: "piet", t: `The train whistles, 3 times. Piet has already opened the window. Cold air comes in and the smell of mud. “Is it there?” he asks.
Everybody looks out. Far away in the dark there is something yellow, no bigger than a crumb.
“It is there,” says Rupert after a while. “It swings.” “Too fast?” asks Piet. Rupert takes off his glasses, wipes them and puts them on again. “A little too fast,” he says. “That is Hauke,” says Piet. “He does everything too fast.”` }, { h: 7, who: "rupert", t: "“And what is it good for?” asks Rupert. He asks it much more quietly than before. “It isn't there so that you see something,” says Piet. “It is there so that somebody sees you.” Rupert takes his pencil from behind his ear. Then he doesn't write anything." }, { h: 14, who: "romy", t: "“Do that again,” says Romy to Rupert. “What?” “How you said it. It swings.” Rupert turns red. “It is a technical term,” he says." }],
      w: `“40 liters,” says Rupert, and looks at the window, although there has been nothing behind it for a long time. “That is really not very much.”
“And at your place, dear?” asks Joy. “How many people get on there?” “Where?” “At your home.” Rupert looks at his list, as if it could be on it. “None,” he says. “And how many get off?” He counts. It takes a long time for such a small number. “8 years ago somebody came because of the heating,” he says.
“Fewer than 2,” says Romy. She doesn't mean it badly. She puts a cup in front of him and fills it up.`,
      l: `“You wanted to sell me nothing for a very low price,” says Rupert to you. “I nearly bought it. With nothing you have to be expensive.” Then he looks at the window again, although there has been nothing behind it for a long time.
“And at your place, dear?” asks Joy. “How many people get on there?” “Where?” “At your home.” Rupert looks at his list, as if it could be on it. “None,” he says. “And how many get off?” He counts. It takes a long time for such a small number. “8 years ago somebody came because of the heating,” he says.
“Fewer than 2,” says Romy. She doesn't mean it badly. She puts a cup in front of him and fills it up.` }
  ],
  match: { t: "Lost on duty", f: ["duel", 1500, 7], a: `At 3 o'clock it is quiet in the dining car. Ivo is asleep next to what is left of his bread. Joy has put her coat over Romy. Piet is listening to the wheels.
Rupert has turned his list around, so that only the white side can be seen. He takes the red pencil from behind his ear and puts it in the middle of the table.
“I can't give you the stops,” he says. “They don't belong to me. But I can lose my pencil. That has happened to better people.” He sits up very straight. “It has to be a real loss, however. 1,500 chips each, and afterward I will need a signature.”`,
    w: "“Lost on duty,” Rupert writes, with a ballpoint pen, and you have to sign under it. Then he leans back. You can see that he has never tried that with a chair. “When you had a lot, you asked for little,” he says, “and when you had nothing, you asked for a lot. I noticed it. I paid all the same.” He shakes his head. “It was always such a good price.”",
    l: "“Then I will have to keep it,” says Rupert. He doesn't look happy about it. He puts the pencil back in the middle and lines it up with the edge of the table. “An application may be made again at any time,” he says. “I wrote that rule myself. Please make it again.”" }
});
})(typeof self !== "undefined" ? self : this);
