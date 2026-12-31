/* The boat shed, the second visit: a boat that took 19 years, 60 feet of water, and nobody who can sail. What the parts of a second visit mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "boatshed2", of: "boatshed", shape: "run", after: 28, mid: 3, hints: 4, purse: 400, f: ["night", 20], lesson: "pro-deep-stacks",
  line: "A boat that took 19 years, 60 feet of water, and nobody on board who can sail.", skill: "Do not lean on one pair in deep water",
  how: "When everybody has 400 chips, the water is deep. The cards are the same as always, but a mistake costs much more here. One good pair carries you as long as the pot is small. When somebody wants to play for everything, it is mostly not enough any more, so let it go. Small pairs and cards of one suit are worth more than usual, because a set or the best flush can win a whole mountain at once. And play more hands from the last seats. Whoever acts last sees the ground.",
  letter: ["kai", `The buoy out at the edge of the deep water has been silent for 6 days. The gray box does not know what is coming any more, and now the whole coast asks me. I only know what is at my post.
No ship is free before January. But we have a boat. She is finished. We stood around her and looked at each other, and it turned out that nobody can sail.
Arne can swim now. 11 strokes, where he can stand.
Come before Wednesday. Bring something against the wind.
Kai`],
  now: {
    arne: { style: "lag", own: { big: .85 }, habit: "Since Arne can swim, he jumps in everywhere. But as soon as it gets deep, he looks for the ground with one toe.", beat: "Let him jump. And when you have a good hand, make it deeper: bet once more, and he will look for the ladder.", first: "I can do 11 strokes. Did they tell you?", up: "There was no ground there. I noticed it too late.", down: "I swam! Did you see that? I swam!" },
    tobias: { style: "station", own: { glue: 1.05 }, habit: "Without his box Tobias does not know what a chip costs any more. He calls, because then he at least learns something.", beat: "Bet your good hands. He pays to find out what is there.", first: "I do not know what time it is. It is terrible. Good evening.", up: "I would not have been able to calculate that. Not even with the box.", down: "Is that good? It feels good. I cannot measure it." }
  },
  a: `“Take your boots,” says the conductor. She is already holding them out to you.
The way across the bottom of the sea is cold and hard, and there is light in the shed. In the middle the WEDNESDAY hangs from 2 ropes, and 5 people stand around her as if she had asked them something.
“Which one of you can sail?” asks Kai.
It gets quiet. Arne has built her. Gwen can swim. Kai knows when the water comes, and Tobias knows it to the second.
“Yes!” calls Marisol. Then she claps both hands over her mouth.
“Good,” says Kai. “Then we go out on Wednesday.”`,
  b: `The train is standing on the dike, and nobody says why. Far out on the black water a small yellow light is blinking, and next to it a lantern goes up and down.
“He did 44 strokes,” you say to the conductor. “And he did not know how deep it was.”
“Then it was possible,” says the conductor. She looks out of the window for a good while.
“I come rowing every year,” she says. “I cannot swim. Nobody over there knows that.” She lifts her lamp, and the train begins to move. “I always turn around before it gets deep,” says the conductor.`,
  parts: [
    { t: "Volume 2", by: "marisol", rule: { rest: 400 }, a: `“It just came out of me,” says Marisol. But she has been to the library. “Sailing for Beginners,” it says on the book. “Volume 2.” Somebody took volume 1 along on a trip 9 years ago and has not come back.
Tobias opens it. “Chapter 1,” he reads. “The storm.”
Everybody looks at the book for a while.
“And what is in volume 1?” asks Arne.
“I suppose everything before that,” says Gwen.
“We have 5 days,” says Kai. “Every evening one chapter, and after that cards. With 400 chips for everybody, so that you get used to it. It is deep out there.”`,
      must: { k: "stack", n: 370, t: "Have at least 370 of your 400 chips at the end of the evening." }, aim: { k: "lay", n: 1, least: 1, t: "One pair does not carry you everywhere: fold a pair that is beaten." },
      ev: [{ h: 6, who: "marisol", t: "“I took 3 jobs in October, and then I said no to 2 of them,” says Marisol. “That went very well.” “And the book?” asks Gwen. “The man at the library asked if I wanted it,” says Marisol. “He was already holding it.”" }, { h: 14, who: "arne", t: "“What is this rope for?” asks Arne and points at a picture. “You built her,” says Tobias. “I built the holes for it,” says Arne. “The holes are very exact.”" }],
      w: "“You do not hold on to everything,” says Gwen when she sees your chips. “That is half of swimming.” It is high water. The shed floats, the WEDNESDAY floats next to it, and the 5 of them practice untying a rope. They need 40 minutes. It was the wrong rope. Now the lamp does not hang any more.",
      l: "“You held on to it,” says Gwen when she sees your chips. “In deep water one goes down with that.” It is high water. The shed floats, the WEDNESDAY floats next to it, and the 5 of them practice untying a rope. They need 40 minutes. It was the wrong rope. Now the lamp does not hang any more." },
    { t: "11 strokes", by: "gwen", rule: { rest: 400 }, a: `Every morning Arne goes into the water with Gwen, in a rubber suit that is too short for his legs. He does 11 strokes, always along the beach. After each one he puts down a toe and checks if the ground is still there.
“You only swim where you can stand,” says Gwen in the evening.
“That is where I learned it,” says Arne. He looks out of the window, into the dark. “Is the water different out there?”
“On top it is exactly the same,” says Gwen. “It carries you just like here. There is only more of it under you.”
Arne thinks about that for a while. “Under me,” he says.`,
      must: { k: "stack", n: 380, t: "Have at least 380 chips at the end of the evening." }, aim: { k: "win", n: 1, cat: [3, 8], t: "Win a hand with something that really carries you: 3 of a kind or better." },
      ev: [{ h: 6, who: "gwen", t: "“48 years ago I told him that he would never learn it,” says Gwen to you. “And today I only told him that one takes off one's socks for it.” “They are good socks,” says Arne." }, { h: 14, who: "arne", t: "“And if I look for the ground out there?” asks Arne. “With the toe?” “Then you stand up in the water,” says Gwen. “And whoever stands up goes under.” Slowly Arne pulls in the foot that he has stretched out under the table." }],
      w: "In the morning everybody stands on the beach with cups of tea. Arne does 12 strokes. At the 12th one he sticks a foot out of the water, high up, so that all of you can see that it is not on the ground. Then he goes under, because of the foot. “12!” he says when he is back. Gwen writes it on her hand.",
      l: "“You went out too far, with too little,” says Gwen to you. In the morning everybody stands on the beach with cups of tea. Arne does 12 strokes. At the 12th one he sticks a foot out of the water, so that all of you can see that it is not on the ground. Then he goes under, because of the foot. “12!” he says when he is back." },
    { t: "4 small dots", by: "tobias", rule: { rest: 410 }, a: `On the gray box there are only 4 small dots now. “It is waiting for the buoy,” says Tobias. “As long as the buoy is silent, it does not know what is coming. And then I do not, either.” He carries the box under his jacket, so that it stays warm.
“What does the sky say?” asks Kai.
Tobias looks up. “It does not beep,” he says.
Kai opens the window. “Tomorrow the wind comes from the west,” he says. “In the evening there will be less of it. Smell.”
Tobias smells. Then he takes out his notebook and does not know in which unit one writes that down.`,
      must: { k: "stack", n: 390, t: "Have at least 390 chips at the end of the evening." }, aim: { k: "quiz", n: 2, t: "Tobias asks you now, because the box is silent. Be right 2 times." },
      quiz: [
        { h: 3, who: "tobias", t: "“2 fours,” says Tobias. “Before the flop. How often does a 3rd one lie there afterward? I always had that on the display.”", o: [["About 1 time in 8", 1, "“That is not often,” says Tobias. But when it comes, nobody sees it, and it can win a whole mountain. That is why small pairs are worth more in deep water. “It can win 400,” he writes down."], ["1 time in 3", 0, "It only happens about 1 time in 8. But then nobody sees it, and it can win a whole mountain. That is why small pairs are worth more in deep water. “400,” writes Tobias."], ["1 time in 50", 0, "Much more often, about 1 time in 8. And then nobody sees it, and it can win a whole mountain. That is why small pairs are worth more in deep water. “400,” writes Tobias."]] },
        { h: 9, who: "tobias", t: "“I have 2 aces,” says Tobias. “The flop did not help me. Somebody careful wants to play for all 400 now. What do the aces do?”", o: [["They mostly let go", 1, "“But they were the best hand,” says Tobias. Before the flop. Now they are one pair, and nobody careful plays for 400 with less than that. “The higher the water, the smaller the pair,” he says and is surprised himself."], ["They go along, they are aces", 0, "Before the flop they were the best hand. Now they are one pair, and nobody careful plays for 400 with less than that. “The higher the water, the smaller the pair,” says Tobias and is surprised himself."], ["They ask the box", 0, "“4 dots,” says the box. Better let go: after the flop 2 aces are only one pair, and nobody careful plays for 400 with less than that. “The higher the water, the smaller the pair,” says Tobias."]] },
        { h: 15, who: "tobias", t: "“And with a flush?” asks Tobias. “The biggest card in it is a 9. Somebody raises for everything. Have I won?”", o: [["Not for sure, a bigger flush does that, too", 1, "“For a few chips I would be happy with it,” says Tobias. For a whole mountain it is mostly somebody with a bigger one. He draws 2 waves, a small one, and behind it a big one that one does not see from the front."], ["Yes, a flush is a flush", 0, "For a few chips, yes. But for a whole mountain it is mostly somebody with a bigger one. Tobias draws 2 waves, a small one, and behind it a big one that one does not see from the front."], ["No, a 9 is never enough", 0, "For a few chips it is often enough. Only for a whole mountain it is mostly somebody with a bigger one. Tobias draws 2 waves, a small one, and behind it a big one that one does not see from the front."]] }],
      ev: [{ h: 6, who: "marisol", t: "“Chapter 2,” reads Marisol. “What to do when the mast is broken.” Everybody looks up at the mast. Arne gets up and puts both arms around it. “First of all one should stay calm,” reads Marisol." }, { h: 12, who: "kai", t: "“In 31 years I was wrong 204 times,” says Kai. “Out of how many?” asks Tobias. “271,560.” Tobias calculates in his head, for one whole hand. “That is better than the box,” he says very quietly." }],
      w: "The next day the wind comes from the west, and in the evening there is less of it. Tobias is standing in the door of the shed in his pajamas and holds up his nose like an antenna. “Iron,” he says after a while. “And wet rope?” Kai does not say anything. He only moves over a little, so that there is room for 2 in the door.",
      l: "“4 dots,” says Tobias about your chips. The next day the wind comes from the west, and in the evening there is less of it. Tobias is standing in the door of the shed in his pajamas and holds up his nose like an antenna. “Iron,” he says after a while. “And wet rope?” Kai only moves over a little, so that there is room for 2 in the door." },
    { t: "As you learned in volume 1", by: "arne", rule: { rest: 420 }, a: `On Wednesday at high water the big gate opens, and the WEDNESDAY glides out, as if somebody had called her.
“Now pull on the sheet,” reads Marisol, “as you learned in volume 1.”
All of them pull on something. The boat turns around in a circle, very elegantly, and then once more.
“Which one of these is the sheet?” asks Arne.
“This is where I would have liked to say no,” says Marisol.
After the 3rd circle the wind has understood what you want. The shed gets smaller. Everybody sits down around a crate, because whoever holds cards cannot pull on the wrong rope.`,
      must: { k: "stack", n: 400, t: "Have at least 400 chips when you reach the edge." }, aim: { k: "win", n: 2, pos: "late", flop: 1, t: "Win 2 hands after the flop from the dealer's seat or the one before it." },
      ev: [{ h: 6, who: "gwen", t: "“How deep is it here?” asks Arne. “12 feet,” says Kai. A little later Arne asks again. “20,” says Kai. “Now 30.” Under the bench Arne's foot is moving in the air. “Leave it in the boot,” says Gwen without looking." }, { h: 13, who: "tobias", t: "“3 miles an hour!” calls Tobias. In front he has thrown something into the water, and he has counted until it came by in the back. “I measured that all by myself,” he says. “With a sandwich.”" }],
      w: "With the last light you see it, a yellow buoy as tall as a child. It lies on its side and does not say anything. Behind it the water has another color. “That is the edge,” says Kai. “From here on it is deep.” He says it like somebody who has written letters for 31 years and now sees the face for the first time.",
      l: "Your chips have gone overboard, more or less. With the last light you see it, a yellow buoy as tall as a child. It lies on its side and does not say anything. Behind it the water has another color. “That is the edge,” says Kai. He says it like somebody who has written letters for 31 years and now sees the face for the first time." },
    { t: "The end of the rope", by: "kai", rule: { rest: 430 }, a: `Kai has a rope with a knot for every foot. He lets it down over the side, and he counts along quietly. At 60 the rope comes to its end. It hangs straight down, and there is no ground.
“For 31 years I always knew where it is,” says Kai. He pulls the rope up again, very slowly.
The wind has gone to sleep. The buoy is 100 feet away, and the boat does not move any more. Somebody would have to swim over there with a line, and in this water one needs a rubber suit.
There is one on board. It is too short in the legs.
Nobody says anything, and nobody looks at Arne.`,
      c: { t: "Arne has moved over next to you. “How deep is it?” he asks, so quietly that only you can hear it.", o: [{ l: "“60 feet, and then the rope was too short,” you say", mk: "boatshedtrue", r: "Arne nods for a while. “So nobody knows it,” he says. “Then it does not have a number.” That seems to help him. He unties his left boot. After a while he unties the right one, too." }, { l: "“On top it is the same,” you say", mk: "boatshedtop", r: "Arne looks over the side. The water is black and quite flat, and the lantern lies on it. “The top is very thin,” he says. “But it is really the same.” He unties his left boot. After a while he unties the right one, too." }] },
      must: { k: "stack", n: 410, t: "Have at least 410 chips at the end of the evening." }, aim: { k: "win", n: 1, show: 1, pot: 100, t: "Win a really deep pot: 100 chips or more, with open cards." },
      ev: [{ h: 6, who: "gwen", t: "“I would do it,” says Gwen. “But I have a doctor, and he has only one sentence: no cold water.” She turns the whistle around in her hand. “He is a good doctor. I taught him to swim.”" }, { h: 13, who: "marisol", t: "“Can anybody else do it?” asks Tobias. Marisol opens her mouth. She holds it shut with both hands until her face is red. “No,” she says then. It is the first one in her life that came in time." }],
      w: "“I am only going to sit on the edge,” says Arne. “I am not promising anything.” He puts on the suit, and one can see his ankles. Gwen ties the line around his belly, with a knot that she has known since she was a child. She does not say one word to him. For that she has to bite on her whistle.",
      l: "Nobody asks about your chips. “I am only going to sit on the edge,” says Arne. “I am not promising anything.” He puts on the suit, and one can see his ankles. Gwen ties the line around his belly, with a knot that she has known since she was a child. She does not say one word to him. For that she has to bite on her whistle." },
    { t: "4 times 11", by: "gwen", who: ["marisol", "tobias", "gwen", "kai"], rule: { rest: 430 }, a: `Arne is sitting on the edge of the boat with both feet over the deep water. He has been sitting there for an hour.
“Nobody looks,” whispers Gwen. “And nobody says anything. I said something to him once.”
So you sit around the lantern with your backs to him and play. The cards are damp. Under you is the boat, and under the boat there is a lot.
“11,” says Arne behind you, to nobody. “And that 4 times.”
“Yes,” says Gwen to her cards. She does not say more than that.
Kai deals, as slowly as he can.`,
      must: { k: "stack", n: 420, t: "Have at least 420 chips when the box beeps again." }, aim: { k: "win", n: 1, bets: 2, t: "One stroke after the other: bet on 2 streets after the flop, and win that hand." },
      ev: [{ h: 6, who: "gwen", t: "Behind you there is a splash. Nobody turns around. “1,” says Gwen to her cards. “2. 3.” She does not have to look, she hears it. At 11 it gets quiet. “The toe,” whispers Gwen. Nobody at the table breathes." }, { h: 8, who: "gwen", t: "“12,” says Gwen. She says it so softly that the lantern does not even flicker. “13.” Something runs down along her nose, and she lets it run, because she has cards in both hands. “14.”" }],
      w: "At 44 something knocks against metal. Then it beeps, one single time, and under Tobias's jacket something beeps back. “2:04,” says the box. “Everything is in order.” You pull Arne in on the line. He lies on the boards and looks up into the sky. “How deep was it?” he asks. “I forgot to check.” Gwen puts her own scarf around him.",
      l: "Nobody is counting chips now. At 44 something knocks against metal. Then it beeps, one single time, and under Tobias's jacket something beeps back. “2:04,” says the box. “Everything is in order.” You pull Arne in on the line. He lies on the boards and looks up into the sky. “How deep was it?” he asks. “I forgot to check.”" }
  ],
  match: { t: "No ground", f: ["duel", 1500, 8], a: `There will be no wind before the morning. The WEDNESDAY hangs on the buoy, and the others sleep in a row under the sail. Arne is lying in the middle, because he is the coldest one, and he is smiling.
Kai sits in the back with the lantern. “It is 5 minutes to 3,” he says. “I would have to write down a number now.” He looks over the side. “But nobody has ever written one down for this place.”
1,500 chips each, and the blinds go up every 8 hands. “The deeper it is, the longer you have to look,” says Kai. “I have never had so much under me.”`,
    w: "“I looked for the ground,” says Kai about his last hand. “With my toe.” Then he unwraps his thick book. On a new page he writes the date and the hour, and after that no number, only a small line, as long as a wave. “No ground,” he says and closes the book. “That is a measurement, too.”",
    l: "“You leaned on something that did not carry you,” says Kai. “Everybody does that out here, for the first few years.” He unwraps his thick book. He writes the date and the hour, and after that no number, only a small line, as long as a wave. “It goes, and it comes back,” he says. “Once more. There is no wind yet.”" },
  last: { me: "4c4h", him: "AsAd", run: "Kd9c4s7h2c", t: "Kai puts 2 watches on the table. One of them is right. The other one has been standing at 4 minutes past 2 since the fall. “It is deep in here, too,” he says after he has looked at all of the faces. Then he deals.", x: "“It goes, and it comes back,” says Kai. He pushes one of the 2 watches over to the woman in uniform, the one that is not running. “There are still 4 minutes in it,” he says. “I kept them for you. You only have to wind it up.” She puts her hand on it, and she leaves it there." },
  chair: ["What is left over", `“I have never been away for longer than 55 minutes,” says Kai. You have told him about the waiting room above platform 1, about the last Saturday of the year and about 7 cups. And about a chair on which nobody has sat for 23 years.
“And who looks at the sea?” you ask.
“Tobias,” says Kai. “He can smell now.”
He takes off one of his watches. “In the fall I turned it back, as every year,” he says. “And we played the hour that came out of it. But it is like this with such an hour: you never use all of it. Something is always left over.” He holds the watch to his ear.
“How much?” you ask.
“This time it is 4 minutes,” says Kai.
Both of you think of the same slip of paper, and neither of you says it.
“I will bring them along,” says Kai.`]
});
})(typeof self !== "undefined" ? self : this);
