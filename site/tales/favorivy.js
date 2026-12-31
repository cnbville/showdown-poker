/* A favor for Ivy: she sees everything coming, even her own birthday party, and once in her life she would like to be wrong. What the parts of a favor mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "favorivy", favor: "ivy", name: "Under the black king", shape: "hunt", hints: 4, f: ["night", 16], lesson: "af-check-raise", purse: 200,
  line: "Ivy sees everything coming, and on Saturday there is a surprise party for her.", skill: "Do what nobody has written down",
  how: "Ivy writes down what you are going to do, and she is right as long as you always do the same. If you bet all of your good hands at once, then every check says that you have nothing. So check a good one now and then. On the flop most people behind you bet with very little, and a raise makes all of that fold. So only call, and wait for the 4th card. If they bet a second time, they have something, and there is enough in the middle for a raise that hurts. And now and then bet with nothing, so that they cannot be sure about the rest. After a while Ivy has found an answer. Then you need another question.",
  who: ["frank", "priya", "gus", "magnus", "ivy"],
  a: `“I know what you are going to say,” says Ivy. You say it anyway. She has written it down on a slip of paper, word for word.
She always knows. How a film ends, what Frank will order, what is in a present. “On Saturday I'll be 30,” she says. “They are planning a party. Frank is hiding the cake in one of the clocks. Magnus has bought candles. Priya is working on a speech, it has 4 pages.” Then she makes a face, with big eyes and an open mouth. “That is my surprised face. I have been practicing it since I was 6.”
The face goes out again. “Do something that I don't see coming,” says Ivy. “At the table. Once would be enough.”`,
  b: `At 8 Ivy rings twice, takes a deep breath and puts on her surprised face. Behind the door it is dark, as she has calculated. Then the light goes on, and all of them sing. But they do not look at her. They look past her.
On the stairs behind Ivy stands a small woman with the sugar that Frank had asked her for. “Today is my birthday,” says Thea. “How do you know that?” For 40 years she has whispered to other people what comes next. “And now I don't have a line,” she says.
“Neither do I,” says Ivy. Then she gets the hiccups, and they last until midnight.
On the cake is the number 101. That is both of them together. At 12 all 40 clocks strike, and nobody knocks.`,
  gift: ["The black king", `Ivy gives you a black king made of wood. “For your kitchen table,” she says. “He is good at keeping things to himself.”
At home you turn him around. On the bottom there is a piece of green felt, and one corner of it has come off. Under it is a slip of paper, folded 4 times.
“I knew that you would look in here,” it says. And below that, in smaller letters: “Everything else I didn't know. Thank you.”`],
  parts: [
    { t: "A sealed move", by: "ivy", who: ["frank", "priya", "+solid", "magnus", "ivy"], a: `Before the first hand Ivy writes something on a slip of paper, folds it 2 times and puts it under a black king. “In chess that is called a sealed move,” she says. “When a game isn't finished in the evening, you write down the next one. And nobody may look until morning.”
“What does it say?” asks Frank.
“What is going to happen tonight,” says Ivy.
Frank looks at the king. “I am not going to do anything at all,” he says, to be on the safe side.
Ivy nods. That is in there, too.`,
      must: { k: "win", n: 3, quiet: 1, t: "She thinks that you wait for good cards. Win 3 hands because everybody folds to your bet or your raise." }, aim: { k: "win", n: 1, air: 1, t: "That would not be on the slip: bet with nothing after the flop, and everybody folds." },
      ev: [{ h: 5, who: "ivy", t: "“In the end the dog comes back,” says Ivy. Magnus has only asked if anybody knows that new film. “I always leave after 10 minutes. I know how it ends.” “But then you don't see how it gets there,” says Priya. “I know that, too,” says Ivy. She doesn't sound proud of it." }, { h: 13, who: "magnus", t: "The clocks strike 12, all 40 of them. Right after that somebody knocks from above, 3 times, with something long. “The lady upstairs,” says Magnus. “With the broom. For 11 years.” “What is her name?” you ask. It gets quiet. Nobody knows. Not even Ivy." }],
      w: "At the end Ivy unfolds the slip. “You will only bet when you have something,” it says. “That was wrong,” says Priya and writes it down, with the time. “Once,” says Ivy. “Once is an accident.” But she does not throw this slip into the basket, to the others. She puts it into her pocket.",
      l: "At the end Ivy unfolds the slip. “You will only bet when you have something,” it says. Nobody says a word, because it is true. “It is always true,” says Ivy. She throws the slip into the basket under the table. You can hear that there are a lot of them in there already." },
    { t: "What nobody looks at", by: "frank", f: ["night", 18], a: `At 7, an hour before Ivy comes, they are all standing in the workshop in the dark. “She knows about the cake,” whispers Frank. “She has asked me if it isn't too warm for it in there.”
“She knows about the candles,” whispers Magnus.
“She knows about my speech,” whispers Priya. “She has corrected 2 commas.”
“I'm only the baker,” whispers Gus, “but I have to know what to write on it.”
Above you somebody walks through a room, slowly, and pushes a chair up to a table. It is one chair. All of you look at the ceiling. “She sees everything that is meant for her,” says Frank.`,
      c: { t: "“So what do we do?” whispers Gus.", o: [
        { l: "“Something that is not meant for her”", mk: "ivyother", r: "For a moment it is quiet. Then Frank begins to laugh, without a sound, until his slippers shake. “And who is it meant for?” whispers Priya. Above you somebody puts one plate on a table. Nobody has to answer that any more." },
        { l: "“First, who lives up there?”", mk: "ivyup", r: "“The lady with the broom,” whispers Magnus. “I have only ever heard her.” Above you somebody puts one plate on a table. “One,” says Priya, who can't help counting. Then Frank begins to laugh, without a sound, until his slippers shake." }] },
      must: { k: "win", n: 1, trap: 1, t: "She thinks that you bet as soon as you have something. Check a pair or better first, and then win that hand." }, aim: { k: "win", n: 1, calls: 1, bets: 1, t: "Better still, wake up late: in one hand call a bet after the flop, bet or raise yourself on another card, and win it." },
      ev: [{ h: 5, who: "ivy", t: "“You smell of dust,” says Ivy. “All of you. You were in the workshop.” She looks from one to the next. “The cake. The candles. The speech.” Everybody looks at the table. “And Frank has laughed,” says Ivy. She frowns. “Why has Frank laughed?”" }, { h: 12, who: "frank", t: "It strikes 12, and somebody knocks from above. “Thea,” says Frank. Everybody looks at him. “It says so on the letter box,” he says. “I have walked past it for years.” He takes a very small sip of coffee. “It is in very small letters. But it is there.”" }],
      w: "“You will bet as soon as you have something,” it says on tonight's slip. Ivy looks at it for a long time. “You waited,” she says, “and then you woke up. That is MY move.” She sounds as if somebody were wearing her coat. “How does it feel from the other side?” asks Magnus. Ivy thinks about it. “A little warm,” she says.",
      l: "“You will bet as soon as you have something,” it says on tonight's slip. Everybody looks at you, and you nod. “I don't mean it badly,” says Ivy. “Everybody does it like that. It only gets very quiet when you are always right.” She throws the slip into the basket. It is nearly full." },
    { t: "Friday, everything as always", by: "ivy", rule: { play: { ivy: { mind: 1, ploys: { study: .9 } } } }, a: `On Friday Ivy has slept badly. Something is not right. The cake is no longer in the clock. Frank is humming. And when she comes in, nobody looks away, as people do when they have a secret. They are happy to see her, and then they go on thinking about something else.
“I know what you are all going to do,” says Ivy. “I only don't know why.”
“Have you ever asked?” says Magnus.
“No,” says Ivy. She says it like somebody who has found a door in her own apartment.
Then she looks at you. “I am counting along tonight,” she says. “Every single move.”`,
      must: { k: "win", n: 3, t: "Everything as always: win 3 hands, no matter how." }, aim: { k: "win", n: 1, lost: ["ivy", 6], t: "She learns you by heart tonight. Win a hand in which Ivy loses 6 chips or more." },
      ev: [{ h: 6, who: "priya", t: "“I was upstairs, because of the sugar,” Priya whispers to you. “For 40 years she sat in a box under a stage and whispered to the others what comes next. Every night people clapped, and never for her.” She swallows. “And tomorrow is her birthday, too. 71. I have checked it.”" }, { h: 13, who: "ivy", t: "“What does somebody want who smiles and doesn't say anything?” asks Ivy. She asks it very quietly. “I always know what the others are going to do. What they want, I have never thought about.” Frank considers it. “Cake, mostly,” he says." }],
      w: "“I knew that you would do something,” says Ivy, “and I didn't know what.” There is no slip under the king tonight. She has written 3 of them and torn them all up. She stops on the stairs and sniffs. “It smells of cake,” she says. “But it smells from above. Why does it smell from above?” Gus looks at his shoes.",
      l: "“I knew what you would do,” says Ivy, “the whole evening.” It does not seem to help her. There is no slip under the king tonight. She has written 3 of them and torn them all up. She stops on the stairs and sniffs. “It smells of cake,” she says. “But it smells from above. Why does it smell from above?” Gus looks at his shoes." }
  ],
  match: { t: "Who is going to win", f: ["duel", 1000, 7], hints: 3, rule: { play: { ivy: { mind: 1, ploys: { study: .9 } } } }, a: `On Saturday at 5 the club is still closed. Only Ivy is there. She has put on a dress and set up a small table.
“In 3 hours I have to be surprised,” she says. “Before that I would like to try it for real.”
She writes on a slip of paper, longer than usual, folds it and puts it under the black king. “In there it says who is going to win. And how.” She sits up very straight. “Last night I played through it 40 times. I know you by heart.” She turns the king around, so that he is looking at you.
“Your move,” says Ivy.`,
    w: "Ivy lifts up the king and unfolds the slip. “I win,” it says. She reads it once more, as if there could be something on the back. Then there is a small sound. “That was the chair,” says Ivy. It was not the chair. “When I am really surprised,” she says, “I get the hiccups. I had completely forgotten that.”",
    l: "Ivy lifts up the king and unfolds the slip. “I win,” it says. She looks at it for a long time. “I had hoped that it was wrong,” she says. She tears it up, very small, and writes a new one. “Once more. And this time please do something that makes no sense.”" }
});
})(typeof self !== "undefined" ? self : this);
