/* The 4 cards with a 9 on them: a night in the dining car with 4 women who can open everything, and with a locksmith who has locked the door. What the parts mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "four9", four: "9", name: "9 out of 10", shape: "long", hints: 4, f: ["night", 18], lesson: "tc-second-bet",
  line: "4 women who can open everything, and a man who has locked the door and thrown away the key.", skill: "Push a 2nd time",
  how: "The first bet after the flop gets a yes from many hands: a small pair, 4 cards of one suit, an ace and some hope. Then the 4th card comes, and most of these hands have not gotten any better. This is where most people stop pushing, and the whole table knows it. Bet again when the new card could have helped you, or when you have a second way to win, for example 4 cards of one suit yourself. Half of what came along lets go now. Only leave it when somebody pays for everything. Against that person you bet again when you really have it.",
  who: ["juno", "marit", "noor", "ragna", "halvard"],
  a: `“4 people who open things,” says the conductor when she sees the 9s. She takes the key from the board and sets the long table. “It should be quiet in there tonight.”
They get on one after the other. Juno has hay in her braid. Marit asks the door not to squeak, and it doesn't. Noor has brought her horn, and Ragna knows at once where the spoons are. When all 4 are sitting there, a lamp goes by outside, and it says click. The conductor has something to do in the last carriage.
At the end of the table sits a man whose legs cannot keep still. “Is that door closed?” he asks. “I am only asking.”`,
  b: `One after the other they get off, and each of them leaves the door open behind her without thinking about it. Each time Halvard lifts his hand, and each time he puts it down again.
At the last stop he gets off himself. He takes hold of the handle, and then he lets go of it. The door stays open and nods to him.
“It was only stuck,” you say to the conductor.
“It was locked,” she says and hangs the key back on the board. “I always lock it when the long table is set. So that nobody disturbs you.”
You think about that for a whole tunnel.
“But then Halvard has...”
“Click,” says the conductor.`,
  gift: ["A bill for 0", `Halvard writes a bill, because he always does. 1 DOOR, it says. PUSHED A 2ND TIME. And behind that, where the price goes, there is a round 0.
“It is the first one in 20 years that is correct,” he says. “Please keep it for me. At home I would only get up at night to see whether it is still there.”`],
  parts: [
    { t: "11 o'clock, click", by: "halvard", a: `{6s?You know him from the inn. Halvard put 14 locks into it, and he has been sleeping badly ever since.|His name is Halvard. He is a locksmith, and he has been sleeping badly for a long time.} In front of him lies a ring with 40 keys. He gets up and tries all of them in the door, until one of them turns.
“Click,” says Halvard, and his face goes quite soft. Then he opens the window and throws the whole ring out into the night. “Otherwise I get up 14 times to look,” he says. “Now nobody can open it any more. Not even me.” He sits down, and his legs are still.
“I get off at 5,” says Juno. “My mare is waiting for her breakfast.”
Halvard looks at the window for a long time. “Oh,” he says.`,
      must: { k: "net", n: -20, t: "Do not lose more than 20 chips in this hour." }, aim: { k: "often", n: 4, raise: 1, t: "Open it yourself: come in with a raise in at least 4 hands of this hour." },
      ev: [{ h: 5, who: "ragna", t: "Ragna goes to the door, takes hold of the handle and pushes, once and very politely. The door does not move. “Locked,” she says. “I told you so,” says Halvard. For a moment he is proud of it. Then he remembers." }, { h: 12, who: "noor", t: "“How long does the train stop at your place?” asks Noor. “2 minutes,” says Juno. “For an iron bridge I need 4,” says Noor. “This is a dining car,” says Marit. She rubs her fingers warm. You can see that she is looking forward to it." }],
      w: "“You opened, and you did not wait until somebody asked you to,” says Juno. At midnight Marit pushes back her chair. “5 minutes,” she says. “I have opened a safe that had been closed for 112 years.” All of them move their chairs so that they can see it better. Halvard pats her on the arm. “It is a good lock,” he says. “I am sorry.”",
      l: "“You waited until somebody else opened,” says Juno. “I do that, too. But with horses.” At midnight Marit pushes back her chair. “5 minutes,” she says. “I have opened a safe that had been closed for 112 years.” All of them move their chairs so that they can see it better. Halvard pats her on the arm. “It is a good lock,” he says. “I am sorry.”" },
    { t: "1 o'clock, 4 ways to open a door", by: "marit", rule: { jar: 1 }, a: `An hour later Marit is still kneeling there with her ear on the lock. “We need a locksmith,” says Ragna, and all of you look at Halvard. “At night it costs double,” he says before he can stop himself. So from now on 1 chip from every pot goes into a jar. But he stays in his chair. “Against that one there is nothing that I can do,” he says.
So each of them does it in her own way. Juno stands next to the door, looks past it and waits until it comes to her. Noor blows her horn, one long, 2 short. And Ragna has put a cup of tea in front of it, with a saucer.`,
      must: { k: "brake", n: 60, t: "Do not lose more than 60 chips in any single hand." }, aim: { k: "each", of: ["juno", "marit", "noor", "ragna"], need: 2, n: 8, t: "Everybody opens in a different way. Win at least 8 chips from 2 of the 4, each time in a hand that you win." },
      ev: [{ h: 5, who: "marit", t: "“They always say something,” says Marit. “Somewhere there is always a little resistance. This one is completely calm.” She has never met a lock like that. “As if it had nothing to hide,” she says and puts her ear back on it." }, { h: 12, who: "juno", t: "Noor blows her horn once more. At the other end of the train somebody closes a window. “So far every bridge has opened for that,” says Noor. “You are frightening it,” says Juno. She whispers something to the door. It sounds like oats." }],
      w: "“For each of us you had another key,” says Marit. She is sitting on the floor with a red ear. “I have heard something, but not in the lock,” she says quietly. “Every time that somebody takes hold of the handle, Halvard breathes in.” Halvard is counting the chips in the jar. He counts very loudly. “Then it is not the door that is locked,” says Juno.",
      l: "“You wanted to open all of us with the same key,” says Marit. She is sitting on the floor with a red ear. “I have heard something, but not in the lock,” she says quietly. “Every time that somebody takes hold of the handle, Halvard breathes in.” Halvard is counting the chips in the jar. He counts very loudly. “Then it is not the door that is locked,” says Juno." },
    { t: "3 o'clock, the other lock", by: "juno", a: `So they open Halvard. Juno sits down next to him, looks in another direction and says nothing. Ragna fills his cup and watches his hands, because they do not always say the same as his mouth. Noor thinks about what could lie next to it. And Marit listens.
“Do you sleep well, Halvard?” she asks.
“Excellently,” says Halvard.
“This is where most people stop,” Marit says to you. “They push once, nothing moves, and they go home. Take what it gives you, and then push again. At the table he is like that, too. The first time he holds against it. The 2nd time he only does it when there is something behind it.”`,
      c: { t: "After 10 minutes Halvard opens his mouth. “It is not always like that,” he says. Then he looks at his shoes.", o: [
        { l: "“What is not always like that?”", mk: "nineask", know: "halvard", r: "“Nothing,” says Halvard, and his mouth is shut again. But Ragna was looking at his hands. “He held them over the chips that he had already paid,” she whispers to you. “What he has put in once, he does not like to give away. Everything else he lets you have.”" },
        { l: "Say nothing and look out of the window", mk: "ninewait", coin: 1, r: "You look out of the window. Juno looks out of the window. That goes on for 2 stations. “Locked, I mean,” says Halvard then, all by himself. “It is not always locked.” Juno does not turn around. But she puts a wooden coin in front of you, on her flat hand, as if you were a horse." }] },
      must: { k: "net", n: -25, t: "Do not lose more than 25 chips in this hour." }, aim: { k: "win", n: 1, bets: 2, quiet: 1, t: "Push until it opens: bet or raise in at least 2 of the 3 rounds after the flop, and everybody lets you have it." },
      ev: [{ h: 6, who: "ragna", t: "“Do you charge by the hour?” asks Ragna, very politely. “By the door,” says Halvard. “And how long does a door take?” “4 seconds,” says Halvard. Then he hears what he has just said." }, { h: 13, who: "halvard", t: "“9 out of 10,” says Halvard suddenly. “9 out of 10 doors are not locked at all. They are only stuck. People push once, and then they call me.” He looks at his hands. “I push a 2nd time. And then I write a bill.”" }],
      w: "“You pushed until it gave way,” says Marit. Halvard looks like somebody who has put down a suitcase. “I know how easy it is,” he says. “That is why I lie awake.” Then all of them turn around to the door. “How hard did you push?” Juno asks Ragna. “Politely,” says Ragna. “This one is the 10th,” says Halvard quickly. “I heard it myself.”",
      l: "“You stopped one push too early,” says Marit. “He told us all the same.” Halvard looks like somebody who has put down a suitcase. “I know how easy it is,” he says. “That is why I lie awake.” Then all of them turn around to the door. “How hard did you push?” Juno asks Ragna. “Politely,” says Ragna. “This one is the 10th,” says Halvard quickly. “I heard it myself.”" }
  ],
  match: { t: "The 10th door", f: ["duel", 1500, 7], a: `It is 10 minutes to 5. The train is slowing down, and Juno has already put on her boots. Nobody goes to the door.
“If it is locked, nothing happens when somebody pushes,” says Noor.
“And if it isn't?” asks Halvard. He has gone quite pale. “Then I have been sitting here all night, and it was open.”
“And what happened to you?” asks Juno.
He thinks about it. There was tea. Somebody blew a horn. 4 people sat up with him until the morning.
“I can't look,” says Halvard. “Let us play for it. If you win, you push. And please do it a 2nd time. Nobody ever does that.”`,
    w: "You take hold of the handle and push. It is stuck. “That was once,” says Ragna quietly. You push again, and the door swings open, as if it had only been waiting for you to mean it. It smells of hay. “It was open the whole time?” asks Halvard. “And I sat in front of it?” He looks out. Nobody is standing there who wants anything from him.",
    l: "“You believed me after the first push,” says Halvard. “Everybody does that. I have lived on it for 20 years.” Then he pulls his chair a little closer to the door, although he does not know why. Outside a signal is red, and the train stands still. “There is time,” says Juno. “Once more.”" }
});
})(typeof self !== "undefined" ? self : this);
