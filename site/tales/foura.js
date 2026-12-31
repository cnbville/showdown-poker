/* The aces: the last night in the dining car, at the end of the line. 3 people sit there who have an ace, you have the 4th one, and an old man has come for his cap. What the parts mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "foura", four: "A", air: "landsend", name: "For one night", shape: "long", hints: 4, f: ["night", 18], lesson: "lc-thin",
  line: "An old man comes for his cap. He lent it to somebody for one night, 23 years ago.", skill: "Ask for something when you have the best hand",
  how: "What Earl has once paid for, he does not give up. When he is the big blind, he calls nearly every raise, so a bluff before the flop is worth nothing against him. Raise with your good hands, and then bet again on the flop: that is where he lets go, or where he pays you. This is the whole skill tonight. Nobody gives you anything for the best hand if you do not ask for it. Winnie is different: she says what she has, and it is true. The other 3 play as well as anybody on this line, and you know how they do it.",
  who: ["ruth", "emil", "alma", "winnie", "earl"],
  people: {
    winnie: { name: "Winnie", he: "she", style: "station", own: { bold: .9 }, ploys: { truth: .95 }, next: ["scare", "lead", "price"], temper: 0, who: "79, Earl's wife. For 31 years she went dancing without him, because he was on the train on Saturdays. After that she had him at home every evening.",
      habit: "Winnie says what she has, and it is true. She says it in such a friendly way that nobody believes her.", beat: "Listen to her. When she says that she has something, fold. When she says that she has nothing, bet.", first: "I have only come along so that he does not turn around halfway.", up: "That was lovely. Do it again.", down: "I did tell you, dear.", seen: "Yes, I know. I said so.", ok: "Do you dance? It is not difficult. One of us goes forward, and the other one has to believe it.",
      face: { skin: "#f0cdb4", hair: ["#ece7df", "curls"], top: ["#6d3b52", "cardigan"], age: 2, cheeks: 1, earring: "#d9c07a", mouth: "smile", brow: "up", jaw: "round", back: "#22354a" } },
    earl: { name: "Earl", he: "he", style: "tag", own: { bold: 1, glue: 1.05 }, ploys: { guard: .95 }, next: ["trap", "block", "semi"], temper: 0, who: "81. He was the conductor of the night train for 31 years, up to a Saturday in December. That evening he wanted to go dancing.",
      habit: "What Earl has once paid for, he does not give up. When he is the big blind, he calls nearly every raise. On the flop he lets go if you ask him a second time.", beat: "Raise with good hands and not with a bluff. Then bet again on the flop.", first: "Good evening. Tickets, please. Excuse me, that is only a habit.", up: "Then I have to give that one back.", down: "That stays here.", seen: "You looked at my ticket, and it was not valid.", ok: "Take my seat. It is the one at the window where you see everything coming.",
      face: { skin: "#e6bb9b", hair: ["#d8d4cc", "part"], top: ["#3b4148", "jacket"], beard: "tash", glasses: "half", age: 2, jaw: "long", brow: "down", mouth: "flat", back: "#2f2a3d" } }
  },
  a: `The conductor does not lay the 4 aces next to each other. She puts them into the window, one behind the other, like cars. “The highest card there is,” you say.
“Or the lowest one,” says Alma. “It depends on where you begin to count.”
Tonight the train goes to the end of the line and stays there until it gets light. 2 buffers, 3 yards of grass, and then the sea. Here the engine has to go around to the other end. So in the morning the last carriage will be the first one.
The long table is set. Ruth has come down from the top of the bank and has brought her own cushion. Emil is washing his hands until you can nearly see what color they are. And Alma hangs up her lamp, looks at a chair for a while, and sits down in her own dining car.
“Diamonds, hearts, spades,” counts Emil. “And who is the 4th one?”
“That one is sitting next to you,” says Alma, and she means you.`,
  b: `It gets light over the sea, and nobody has looked at the clock. The new cap is too big for her. “I only knew my own size,” says Earl. So Alma takes the newspaper out of the old one, 23 years old and folded 8 times, and puts it into the new one. Then she puts it on. Then she takes it off again and reads what is written inside. It is only 4 letters. She reads them as if they were a whole book.
Earl has bought a ticket, for the first time in his life. He holds it like something that could break.
“Where to?” asks Alma.
“Home,” says Earl. “For 2 people.”
She punches it, and he closes his eyes. “I have made that sound for 31 years,” he says. “I have never heard it.”
The train leaves, and today the last carriage goes first. There is light in it. Between the 6 chairs 2 people are dancing, with the train, and against it. They have had 23 years to practice.`,
  gift: ["A small cross", `Ruth smooths out the paper on the tablecloth. 1 cap, for one night. “The old one goes back,” she says. “And a new one is on her head. That makes 2. I worked it out at 1.97, but I round it up.” Then she draws a small cross at the bottom. That is how it looks with her when somebody has paid back everything.
She does not put it into her cupboard. She gives it to you.
“Somebody has to keep it who was there,” says Ruth. You look for the line for the witness. Your name is on it, in very neat pencil.`],
  parts: [
    { t: "Midnight, the hatbox", by: "winnie", a: `Nobody gets on at Land's End. There is nobody there. So it takes a while until you understand that somebody is knocking.
In the 3 yards of grass between the buffers and the sea stand an old man and an old woman. The man has a hatbox under his arm. “We came by bus,” he says. “I did not want to sit in this train as a passenger.”
Alma has gotten up. You have never seen her so pale. “Earl,” she says.
“That is my cap,” says Earl.
Emil puts down his glass. “He was the conductor before her,” he says to you quietly. “One Saturday in December he wanted to have the evening off. Lend me your cap, she said. I will do it for you. For one night.”
“For one night,” says Earl. “I have a paper.” He pushes the hatbox under his chair.
“There is a cap in it,” says Winnie and pats the box.
“Not yet,” says Ruth.`,
      must: { k: "net", n: -25, t: "Do not lose more than 25 chips in this hour." }, aim: { k: "win", n: 1, show: 1, pot: 20, t: "Ask for something when you have the best hand: win a pot of at least 20 chips in which the cards are shown." },
      ev: [{ h: 5, who: "ruth", t: "Ruth holds the paper up to the lamp. She knows her way around paper. “One cap, for one night,” she reads. “Signed by both of them.” She turns it over and turns it back again. “It is a good one,” she says, and she does not like to say it." }, { h: 10, who: "winnie", t: "“At the beginning I thought that he was ill,” says Winnie. “For 31 years he is away every night, and then he is sitting in my kitchen at 8 o'clock. I took his temperature.”" }, { h: 15, who: "emil", t: "“With him we were always on time,” says Emil, but he only says it to his glass. “And with me?” asks Alma. “4 minutes late,” says Emil. “There are people who only catch it because of that.”" }],
      w: `Alma has taken off the cap. She turns it over. Inside there is a piece of newspaper, folded 8 times, because it has always been too big for her.
“I gave everything back,” she says. “To everybody. I worked it out down to the last coin.” She puts the cap into the middle of the table, next to the chips. “I forgot this one.”
Ruth looks at your chips. “You asked for it when you had something,” she says to you. “Most people are too polite for that.”`,
      l: `Alma has taken off the cap. She turns it over. Inside there is a piece of newspaper, folded 8 times, because it has always been too big for her.
“I gave everything back,” she says. “To everybody. I worked it out down to the last coin.” She puts the cap into the middle of the table, next to the chips. “I forgot this one.”
Ruth looks at your chips. “You are too polite,” she says to you. “When you have something, you have to ask for something. I know what I am talking about. I am in a bank.”` },
    { t: "2 o'clock, 1.97 caps", by: "ruth", rule: { ante: 2 }, a: `Ruth has done the sums on the back of the menu. “One cap for one night,” she says. “It was due the next morning. After that 3% a year, and that for 23 years.” She draws a line under it. “With interest that makes nearly 2 caps.”
“2?” asks Earl.
“1.97,” says Ruth.
Everybody looks at the one cap that is lying there.
“So that all of you learn what interest is,” says Ruth, “the big blind puts in 2 more from now on.”
Emil has gone out to look after the engine. He comes back with a pot of soup, puts it in front of Earl, and before Earl can say anything, he is outside again. It takes a while until he sits down at his place, and then he looks into his cards at once.`,
      c: { t: "Earl has put on the cap, only to see. It still fits him. He looks at himself in the dark window, and then he looks at you.", o: [
        { l: "“It suits you”", mk: "acesuit", coin: 1, r: "“It does,” says Earl. He turns his head to the left and to the right. In the window you can see that Alma is looking, too. Then he takes it off again and sniffs at it. “It smells of her soap,” he says, and he puts it back into the middle, quite carefully. For your honesty you get a wooden coin. He still has some from his own time, they were bigger then." },
        { l: "“And who will ask them where to?”", mk: "acewhere", know: "earl", r: "Earl has to think about that. “I only ever said: tickets, please,” he says. “The other thing comes from her.” He takes off the cap. “I do not like to give back what I have paid for,” he says. “I hold on to it. At the first try nobody gets it out of my hand. You have to ask me a second time, then I usually see it.” He is talking about the cap. But you have seen how he plays." }] },
      must: { k: "brake", n: 60, t: "Do not lose more than 60 chips in any single hand." }, aim: { k: "take", who: "earl", n: 15, t: "Win 15 chips from Earl in this hour. He does not like to give up his blind, so raise when you have something." },
      ev: [{ h: 5, who: "winnie", t: "“Very good soup,” says Winnie. “Where has he gone again?” “To the engine,” says Alma. “Does it need him?” “No,” says Alma. “He cannot stand it when somebody says thank you.” Winnie looks at her for a while. “And who else is like that here?” she asks." }, { h: 11, who: "alma", t: "“I was only supposed to do it once,” says Alma. She has the ticket punch in her hand, and it opens and closes by itself. “I had written down everything for him. 3 tickets, one umbrella, no complaints. The slip is still in my drawer.”" }, { h: 15, who: "winnie", t: "“It would be easier if one of you asked what is in the box,” says Winnie. “We know what is in the box,” says Ruth. “Do you?” says Winnie, and looks at her cards." }],
      w: `“He is right,” says Alma. She has washed the soup plates, all of them, and dried them twice. “It belongs to him. I would only like to know who I am without it. Somebody who rides along.”
Nobody has an answer to that. Emil opens his mouth, and then he goes to look after the engine.
“You saw that he holds on to things,” says Ruth to you. “And you only came to him when you had something. I would lend you money.”`,
      l: `“He is right,” says Alma. She has washed the soup plates, all of them, and dried them twice. “It belongs to him. I would only like to know who I am without it. Somebody who rides along.”
Nobody has an answer to that. Emil opens his mouth, and then he goes to look after the engine.
“Somebody who holds on to things cannot be frightened,” says Ruth to you. “You can only make him pay. That is what I do.”` },
    { t: "4 o'clock, the last one first", by: "alma", a: `At 4 there is a jerk. Emil has put the engine to the other end. Outside everything looks the same as before: 2 buffers, a little grass, the sea. But now the last carriage is the first one.
“So it only depends on where you begin to count,” says Alma. She looks at the cap. Then she pushes it across the table with one finger, past all the chips, until it lies in front of Earl. “Thank you for lending it to me,” she says. “It was a long night.”
Ruth looks for her pencil. Emil wants to get up.
“Stay where you are,” says Earl. He says it as you say it in a train, and Emil sits down again.
Earl does not touch the cap. “We will play this to the end first,” he says. “I have never left before it got light.”`,
      must: { k: "net", n: -30, t: "Do not lose more than 30 chips in this hour." }, aim: { k: "win", n: 1, bets: 2, show: 1, t: "Let them pay you: bet or raise on at least 2 streets after the flop, and win when the cards are shown." },
      ev: [{ h: 5, who: "earl", t: "“8,400 evenings,” says Earl. “I was at home on every one of them.” “We went dancing on 1,200 of them,” says Winnie. “In the first year he counted the steps aloud. People thought that he was announcing the stops.”" }, { h: 13, who: "earl", t: `“I was at the station the next morning,” says Earl. He does not look at anybody. “I wanted to get my cap. The train came in, 4 minutes late, and you were standing on the step with a bandage on your hand, and you did not see me at all.”
He puts his cards together until not one of them sticks out. “So I went home again. She needs one more night, I thought.” It takes him a moment. “I have thought that 8,400 times.”` }],
      w: `“And now you sit still,” says Earl. “All 3 of you. It will not take long.”
Ruth has just remembered something that she has to count. Emil can hear the engine. Alma wants to see if anybody still needs a ticket. They sit down again, one after the other.
“Thank you,” says Earl. “For 8,400 evenings.”
Then it is quiet for about 4 seconds. You have never seen 3 people suffer so much. You notice that you are looking for the door, too.
“They can give,” says Winnie to you, quite friendly. “But you must never catch them at it.”`,
      l: `“And now you sit still,” says Earl. “All 3 of you. It will not take long.”
Ruth has just remembered something that she has to count. Emil can hear the engine. Alma wants to see if anybody still needs a ticket. They sit down again, one after the other.
“Thank you,” says Earl. “For 8,400 evenings.”
Then it is quiet for about 4 seconds. You have never seen 3 people suffer so much. You notice that you are looking for the door, too.
“They can give,” says Winnie to you, quite friendly. “But you must never catch them at it.”` }
  ],
  match: { t: "What is in the box", f: ["duel", 1500, 7], a: `“Will somebody ask now?” says Winnie.
“What is in the box?” you ask.
Earl puts it on the table. He lifts the lid by the width of a finger, looks inside, and closes it again. “A new one,” he says very quietly. “With her name in it, in gold. I had it made in the spring.” Behind the glass Alma is washing 6 cups that are already clean. “But if I give it to her, she says that it was not necessary. And a week later it is lying in front of our door, in brown paper, and there is no name on it. I know her.”
You know her, too.
“What somebody has lost at cards, nobody sends back,” says Earl. “So you have to win it from me. And I do not lose on purpose. I only once let somebody have something, and it was 23 years before I went to get it.” 1,500 chips for everybody.`,
    w: `“So it is gone,” says Earl. You have never seen anybody so pleased about losing everything. He pushes the box over to you with both hands. “At the second try I always let go,” he says. “She had to ask me twice, too.” “3 times,” says Winnie.
Then you go to the back and put the box down next to the cups. “I have won something,” you say. “It is not my size.”`,
    l: `“That stays here,” says Earl. It takes him a moment to see what he has done. “Now I have won it,” he says. “What am I going to do with it?”
“I told you that he does not lose on purpose,” says Winnie. She had not told anybody.
He is already shuffling. “Once more,” says Earl. “Please. It is only just getting light.”` }
});
})(typeof self !== "undefined" ? self : this);
