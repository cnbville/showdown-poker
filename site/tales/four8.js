/* The 4 cards with an 8 on them: a night in the dining car with 4 people who hardly ever say anything, and with a man who has 40 pages to say in one minute. What the parts mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "four8", four: "8", name: "8 words", shape: "long", hints: 4, f: ["night", 18], lesson: "pro-bluff-catching",
  line: "4 people who hardly ever say anything, and a man who has 40 pages to say in one minute.", skill: "Pay the talker, believe the quiet ones",
  how: "Somebody who bets on every street cannot have something every time. Against such a person a good pair is enough: you call to the end, and you do not raise, because a raise only sends the bluffs home. Before you pay, ask yourself which hands have missed, 4 cards of one suit for example. When you cannot think of any, let it go. With quiet people it is the other way round. When somebody who has hardly bet all evening puts in a lot at the end, there is something there, and then even a good pair is only a pair.",
  who: ["teo", "anselm", "ruiz", "matthias", "waldemar"],
  people: {
    waldemar: { name: "Waldemar", he: "he", style: "lag", own: { bold: 1.15, glue: .95 }, ploys: { barrel: .95 }, next: ["advert", "needle", "over"], temper: .2, who: "61, a guide on the sightseeing buses. For 34 years he has stood next to the driver and said what can be seen on the left.",
      habit: "Waldemar bets on one street after the other, as if he was paid by the word. Mostly there is less behind it than he says.", beat: "Decide early. With a good pair, call to the end and do not raise. With a weak one, get off at the first stop.", first: "Good evening and welcome on board! On the left you see me.", up: "And on the right you see my chips, on their way out.", down: "That was the most beautiful view of the whole trip!", seen: "There was nothing to see there? And I stopped for it!", ok: "If you are ever on my bus, take the seats at the very back. You hear less of me there.",
      face: { skin: "#e6b48f", hair: ["#a8a29a", "part"], top: ["#8d3a3a", "blazer"], tie: "#8a661e", tash: 1, age: 1, jaw: "round", brow: "up", mouth: "grin", cheeks: 1, back: "#33293a" } }
  },
  a: `“4 people who do not say much,” says the conductor when she sees the 8s, and she sets the long table. “It is going to be a quiet night.” Then she hears somebody on the platform, takes her lamp and has something to do in the last carriage.
They nod to each other when they get on. Teo asks if this chair is free. Anselm hangs up everybody's coat. Captain Ruiz looks at the clock, and Brother Matthias pulls out a chair for you.
“Good evening and welcome on board!” somebody calls from the end of the table. “On the left you see the window! And on the right you see me!”
Matthias closes his eyes.`,
  b: `At 8 o'clock the train stops for 1 minute. On the platform stands a small woman with a stack of newspapers. Waldemar gets off. There is nothing in his hands.
“Good morning,” he says. “I am late. {eightcoffee?Is there coffee|May I stay}?”
Then nothing. You can hear the hand of the station clock. Behind the window of the dining car 4 people hold their breath.
“Is that all?” she asks. He nods. You can see what it costs him. “Then come in,” she says. “You can tell me the rest at breakfast.”
Later you tell the conductor the 8 words. She looks out of the window, and her lips move a little, as if she was trying on a glove.
“8,” she says. “One would think that it takes more.”`,
  gift: ["40 pages", `You have gathered them up from under the long table. Everything is crossed out, with a ruler, except for 8 words. “Good” is on page 2, it is about the weather. “Late” is on page 19. “{eightcoffee?Coffee|Stay}” is in the very last line.
All of them were in there from the beginning. Somebody only had to look for them between the others.`],
  parts: [
    { t: "11 o'clock, on the left", by: "waldemar", a: `His name is Waldemar. For 34 years he has stood at the front of a sightseeing bus, and he cannot stop. “That was a tree,” he says. “And there comes the next one.”
At 8 in the morning the train stops in the village where his sister lives. They have not talked to each other for 8 years. “I gave the speech at her wedding,” says Waldemar. “A few words, she had said.” It took 2 hours. It was an ice cream cake.
Now he has written down how sorry he is. It is 40 pages.
“And how long does the train stop there?” asks Captain Ruiz. It is the first sentence that she has said tonight.
“1 minute,” says Waldemar.`,
      must: { k: "net", n: -20, t: "Do not lose more than 20 chips in this hour." }, aim: { k: "win", n: 1, catch: 1, t: "Win a hand in which you called or raised a bluff. Somebody at this table says more than there is." },
      ev: [{ h: 5, who: "ruiz", t: "The captain puts her watch on the table. “1 minute. Go.” Waldemar gets up, takes a deep breath and reads. After 1 minute he is at the weather on the day of the wedding. “It changes later,” he says." }, { h: 12, who: "anselm", t: "“The door, the steps, the suitcase,” counts the captain. “Then she has to recognize you, and then she has to think about it. That leaves 4 seconds.” “4 seconds are 8 words,” says Anselm. “If he also wants to breathe.”" }],
      w: "“You let him talk, and you only paid when it was worth it,” says Anselm. “That is most of my job.” Waldemar has put his pages into a neat pile. “8,” says the captain once more. “8 pages?” asks Waldemar. Brother Matthias holds up 8 fingers, one after the other, so that there is no misunderstanding.",
      l: "“You wanted to answer every sentence,” says Anselm. “I did that, too, in my first year.” Waldemar has put his pages into a neat pile. “8,” says the captain once more. “8 pages?” asks Waldemar. Brother Matthias holds up 8 fingers, one after the other, so that there is no misunderstanding." },
    { t: "1 o'clock, 40 pages", by: "ruiz", a: `Captain Ruiz takes out a ruler. “Below the line is what is over,” she says. For every hand that you win, Waldemar gives away a page. “But that is the part with the bus!” he says each time.
What is supposed to stand there instead, nobody knows for a long time. Then the night porter clears his throat. “Good morning,” says Anselm. “I have said that at 6 every day, for 33 years, even to people who had no reason for it. It has always helped.”
“I am late,” says the captain.
“And why?” asks Waldemar. “I have 11 pages about that.”
“No reasons,” says the captain. “On a platform nobody has time for reasons.”`,
      c: { t: "“Now he needs a question,” says Teo. “Otherwise she cannot say yes.” 3 words are left. All of them look at you.", o: [
        { l: "“May I stay?”", mk: "eightstay", r: "“May I,” says Teo. He knows how that is done. “Stay,” says Brother Matthias. It is the only word that he says in this hour, and all of you turn around to see where it came from. Waldemar reads out the 8 words. It takes him 4 seconds. Then he turns the page over to see what is on the back." },
        { l: "“Is there coffee?”", mk: "eightcoffee", r: "“Is there,” says Teo. He knows how that is done. “Coffee,” says Brother Matthias. It is the only word that he says in this hour, and all of you turn around to see where it came from. Waldemar reads out the 8 words. It takes him 4 seconds. Then he turns the page over to see what is on the back." }] },
      must: { k: "brake", n: 60, t: "Do not lose more than 60 chips in any single hand." }, aim: { k: "most", n: 2, t: "For every hand that you win, he gives away a page. Win more hands than the others, or be the 2nd at least." },
      ev: [{ h: 6, who: "teo", t: "“Page 17 was only about the driver,” says Waldemar. “And page 18?” asks Teo. “About his wife.” “Was she there?” “No,” says Waldemar. He holds on to page 18 a moment longer, and then he lets go of it." }, { h: 13, who: "waldemar", t: "Waldemar stops in the middle of a word. Nobody knows why. He tilts his head. “Those are the wheels,” he says after a while. “Do they always do that?” Brother Matthias nods, very slowly, as if somebody had said something right." }],
      w: "“You never said more than you had to,” says the captain. From her that is a medal. At 3 o'clock 40 pages lie under the table, and on the table lies a piece of paper with 8 words. “And after that?” asks Waldemar. “Nothing,” says Brother Matthias. It is a very beautiful voice. “But on purpose.”",
      l: "“One of your hands was a whole speech,” says the captain and draws a line under it. At 3 o'clock 40 pages lie under the table, and on the table lies a piece of paper with 8 words. “And after that?” asks Waldemar. “Nothing,” says Brother Matthias. It is a very beautiful voice. “But on purpose.”" },
    { t: "3 o'clock, what comes after it", by: "matthias", rule: { mute: 1 }, a: `“The words are easy,” says Anselm. “What comes after them is hard.” So they practice. Teo is the sister, because he has the kindest face. Waldemar gets off the train, which is a chair, and says his 8 words. Then he has to be quiet until she answers.
He holds out for 3 seconds. “Because you see, on the left...,” says Waldemar.
“Once more,” says the captain.
“How long do I have to be quiet?”
“Until she says something,” says Teo.
“And if she says nothing?”
“Then longer,” says Brother Matthias.
So that he learns it, nobody talks about the cards in this hour. The coach does not say anything, either.`,
      must: { k: "net", n: -25, t: "Do not lose more than 25 chips in this hour." }, aim: { k: "each", of: ["teo", "anselm", "ruiz", "matthias"], need: 2, n: 5, t: "Each of the 4 has a sentence that they have never said. Win at least 5 chips from 2 of them, each time in a hand that you win." },
      ev: [{ h: 5, who: "teo", t: "“For you that is easy,” Waldemar says to the 4 of them. “You can all do it.” Nobody answers. Teo turns a chip around in his fingers. “I would have needed help,” he says then. “For 20 years. I never said so.”" }, { h: 12, who: "anselm", t: "“I always know who cannot sleep,” says Anselm. “I have never asked why.” “I was afraid in the fog,” says the captain. “I told them that it was the weather.” “One sentence,” says Brother Matthias. “3 years ago.” And Waldemar says nothing at all, for a whole minute." }],
      w: "“You let it be quiet,” says Anselm. “Most people cannot stand that.” Then they practice once more. Waldemar gets off his chair and says the 8 words. After that he does not say anything. It takes longer and longer. Teo has forgotten that he is only the sister. “Yes,” he says in the end. “Of course.” Then he has to look for his handkerchief.",
      l: "“You wanted to fill every silence,” says Anselm. “It costs a lot, I know.” Then they practice once more. Waldemar gets off his chair and says the 8 words. After that he does not say anything. It takes longer and longer. Teo has forgotten that he is only the sister. “Yes,” he says in the end. “Of course.” Then he has to look for his handkerchief." }
  ],
  match: { t: "Not a single word", f: ["duel", 1500, 7], a: `“One thing is still missing,” says the captain at 5 o'clock. “He has to be able to do it when it gets exciting, too.” So you will play against Waldemar until one of you has all the chips, and until then he may not say a single word.
“And if I...,” says Waldemar.
“Then we begin again,” says the captain.
He presses his lips together. You can see how much there is behind them. When the first cards come, he lifts his arm and points at the window. On the left, in the first light, stands a deer. He looks at all of you, from one to the other. He gets quite red, and he does not say anything.`,
    w: "When it is over, he opens his mouth, and all of you lean forward. “That was the best talk of my life,” says Waldemar. Brother Matthias has counted along on his fingers. He holds them up. There are 8. “Now he cannot do it any other way,” says the captain. Outside it is getting light, and nobody explains it.",
    l: "“Ha!” shouts Waldemar. “Did you see that? On the left, a deer, and a small one next to it, and I did not...” Then he hears himself. It gets very quiet in the dining car. He pushes all the chips back into the middle, half to you and half to himself, and lays one finger on his lips. The captain turns back her watch." }
});
})(typeof self !== "undefined" ? self : this);
