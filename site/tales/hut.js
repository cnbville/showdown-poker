/* The hut at the end of the line, king of spades: a trial with 5 witnesses. Everybody here is somebody you have met before. What the parts of a place mean is written in js/places.js. Whoever wants to play the story should not read on: this is nearly the end of it. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;
// how he plays here: he never lets go of a pair, and when he bets, he bets more than the pot
const HE = { style: "station", own: { glue: 1.6 }, ploys: { over: .85 } }, H = { hart: HE };

Pl.add({ id: "hut", name: "The hut", at: "at the end of the line", color: "#56617a", color2: "#7a3b1e", shape: "ladder", known: 1, after: 40, mid: 4, hints: 4, eyes: 1, f: ["night", 20], lesson: "the-complete-player-pro-exploit",
  line: "Behind the last stop there is only snow, and somebody who has been waiting there for 6 weeks.", skill: "Win against somebody who never lets go",
  how: "There are people who never let go of a pair. You cannot bluff them, so do not try, not even once. That makes everything else simple. With a good hand you bet on every street, and more than feels polite. With nothing you check and save your chips for later. And do not be angry when they turn over a pair of 3s on the river. That is exactly what you are living on.",
  card: ["Ks", 6, "At 10 past 2", `Hart puts his cards down next to yours: the 10 of diamonds, the 4 of spades, the king of spades. Then he takes the envelope out of his folder, from all the way at the back. “You read it,” he says. “I cannot.”
It is one page.
“Dear Jack, this is your part of it. You will not believe me, because I am the one who took everything. That night somebody was more afraid than anybody I have ever seen. People do strange things for a house with a boy in it. I wanted to stay her friend, and I could only do that in the dark. Go home. She is going to say that it was a mistake. Then say yes. A.”
Lasse turns around to the stove and stirs an empty pot for a while.`],
  who: ["lasse", "ottilie", "juno", "abel", "hart"], people: {},
  a: `“I am not getting off here,” says the conductor. “I never do.” The line ends at a buffer with snow on it. Behind the buffer stands a hut with a chimney, and behind the hut there is nothing any more. “We turn around, and at 10 past 2 we go back. Say hello to Lasse.” She holds on to the door for a moment. “And be careful with the other one. He has not slept well for 23 years.”
In the hut it smells of soup. At the table, in front of a thick folder, sits the man in the gray suit. He has put 3 cards next to each other. He pulls out the chair for you.
“I have been waiting for you,” says Hart. “I need somebody who says something against her.”`,
  b: `Hart stands in the snow next to the train, without his folder. It is in the stove. It burned very well.
The conductor stands on the step. She has still not got off. He looks at her for a long time: at the cap, at the lamp, and at the 3 fingers that hold it. He had 40 questions. He does not ask any of them.
“A single, please,” says Hart. “Home.”
She punches his ticket. She needs 2 tries for it. “You will be there for breakfast,” she says.
Hart takes out the yellow watch and holds it into the light. “It is right,” he says. And the train leaves, for the first time in 23 years exactly on time.`,
  parts: [
    { t: "The folder", by: "hart", who: ["lasse", "hart"], rule: { foe: ["lasse", 500], play: H }, a: `“6 weeks,” says Lasse and puts a plate in front of you. “He only wanted to buy the card from my window sill. I said no, so he stayed. On the 40th evening he won it from me, with a pair of 4s.” He shakes his head. “He had called everything.”
Hart opens the folder. “She turned off the light,” he reads. “She took the money. She ran away. And since then she has been riding up and down this line.” He looks out at the bright windows of the train. “She is in there. I have been watching for 6 weeks who gets off here. Nobody gets off.”
Then he lines up his papers. “I want to be fair. I have written to people who knew her. They may say something first.”`,
      must: { k: "net", n: -40, t: "Do not lose more than 40 chips." }, aim: { k: "win", n: 1, lost: ["hart", 30], t: "Win a hand in which Hart loses 30 chips or more." },
      ev: [{ h: 6, who: "lasse", t: "“And if nobody says anything bad about her?” asks Lasse. “Somebody always does,” says Hart. In his folder he has 40 questions, neatly typed. The 1st one is: “Why us?”" }, { h: 13, who: "hart", t: "Hart takes off his good watch and winds the other one, the yellow one. It says 10 past 2. “It does not run,” says Lasse. “I know,” says Hart and goes on winding." }],
      w: "“You are good company,” says Hart, although you have his chips. At 10 past 2 the train goes back. He stands at the window until you cannot see the last light any more. It swings from side to side, as if somebody was waving with it. “That is the wind,” says Hart. There is no wind.",
      l: "“You will need better cards than that against me,” says Hart. He says it politely. At 10 past 2 the train goes back. He stands at the window until you cannot see the last light any more. It swings from side to side, as if somebody was waving with it. “That is the wind,” says Hart. There is no wind." },
    { t: "Shoes", by: "teo", who: ["teo", "lasse", "hart"], rule: { deep: 3, play: H }, a: `The first witness has clay on his boots. He wipes them in front of the door, behind the door, and once more on the way to the table. “It said that I should tell the truth,” says Teo and holds up the letter. “I did not know that there was a choice.”
He tells it like a delivery. A shoe box. Keep it dry for 5 weeks, then take it to the address on the lid. A young woman opened the door. He had never looked inside.
“And what did you think was in it?” asks Hart.
“Shoes,” says Teo.
Then he puts 600 chips in front of everybody. “You do not get a good answer for small change,” he says.`,
      must: { k: "ahead", of: ["hart"], t: "Win more than Hart this evening, or lose less than he does." }, aim: { k: "win", n: 1, pot: 140, t: "Win a pot of 140 chips or more." },
      ev: [{ h: 6, who: "hart", t: "“What did you get for it?” asks Hart. “A card,” says Teo. “And a piece of advice. That I should ask for more when something is good.” Hart waits with his pencil. “That was all,” says Teo. Hart writes: no money." }, { h: 14, who: "lasse", t: "“Was the young woman happy?” asks Lasse from the stove. “She sat down on the stairs, with the box on her knees,” says Teo. “I did not know if I was allowed to go.” “And?” “I stayed until it got dark.”" }],
      w: "Teo counts his chips twice, and then he counts yours. “That was a fair price,” he says. At the door he turns around to Hart once more. “She carried that box to me through the rain, under her coat,” he says. “She was wet, and the box was dry. You can write that down, too.” Hart writes it down.",
      l: "“You sold too cheap,” says Teo. He knows how that looks. At the door he turns around to Hart once more. “She carried that box to me through the rain, under her coat,” he says. “She was wet, and the box was dry. You can write that down, too.” Hart writes it down." },
    { t: "3 burned fingers", by: "amara", who: ["amara", "lasse", "hart"], f: ["night", 16], rule: { clock: 12, seats: 1, even: 1, play: H, deals: {
        3: { pos: "BB", me: "Ah8h", run: "Kh5h2cTd3h", so: "f f r5 c x x b8" },
        5: { pos: "BTN", me: "QsQd", run: "9c4h2dJs7h", so: "f" },
        7: { pos: "SB", me: "JcTc", run: "9d8s2cKh7h", so: "f r5" },
        9: { pos: "CO", me: "AcKc", run: "Kd9s5h2s8d" },
        11: { pos: "BB", me: "7d6d", run: "8d5s2hKc9h", so: "f r5 f c x b6" },
        13: { pos: "BTN", me: "8h8s", run: "8d6c3sQhTc", so: "r6" },
        15: { pos: "SB", me: "AdJs", run: "Jh7c4d4sKc", so: "f f" } } }, a: `“I have 40 minutes,” says Dr. Amara. She does not sit down. She takes Hart's pulse, although nobody has asked her to. “Since when have you been sleeping so badly?” “I ask the questions here,” says Hart. “Since when?” “23 years,” says Hart.
She nods. Then she tells him about that night. 3 in the morning. A woman in uniform, a travel bag full of money, 3 burned fingers on the right hand. “From a light bulb,” she says.
Hart writes so fast that his pencil breaks. “So it was her! She unscrewed it herself!”
“With her bare hand,” says Amara. “Somebody who has planned a thing like that brings a glove.”`,
      must: { k: "clean", n: 82, t: "Decide at least 82% like the coach." }, aim: { k: "wrong", n: 1, t: "Make no more than one mistake." },
      ev: [{ h: 6, who: "amara", t: "“She could have paid me out of that bag,” says Amara. “I told her so. She said: none of it is mine.” Hart wants to write it down. He sharpens his new pencil first, and that takes him very long." }, { h: 12, who: "hart", t: "“Does that hurt?” asks Hart. “A light bulb?” “For a week,” says Amara. “The skin stays different. You can see it when a person like that holds something. A pen, for example. Or a lamp.”" }],
      w: "After exactly 40 minutes she closes her bag. “Good hands,” she says to you. She means the way you played them. To Hart she gives a small box. “One before you go to bed.” He reads the label. It is peppermint. “Then why does it help?” asks Lasse later. “Because a doctor said so,” says Hart.",
      l: "After exactly 40 minutes she closes her bag. “You were too slow, and then you were too fast,” she says to you. “That goes away.” To Hart she gives a small box. “One before you go to bed.” He reads the label. It is peppermint. “Then why does it help?” asks Lasse later. “Because a doctor said so,” says Hart." },
    { t: "5 packages", by: "ottilie", who: ["ottilie", "lasse", "hart"], rule: { ante: 2, gone: ["hart", 14], play: H }, a: `Ottilie has brought a book. It is as heavy as a brick, and every package is in it that has ever gone across her counter. “I am not allowed to show it to you,” she says. “The mail is secret.” She opens it in the middle, turns it around, and looks out of the window for exactly one minute.
One day in spring. 5 packages in brown paper, all from the railway. To a bar. To a shop. To a lady with a very beautiful signature. To a hospital.
At the 5th one Hart's finger stops. It is the street in which he learned to ride a bicycle.
“That must be a mistake,” he says.
Then he hears what he has just said.`,
      must: { k: "net", n: -30, t: "Do not lose more than 30 chips." }, aim: { k: "win", n: 2, pre: 1, t: "Win 2 hands before the flop." },
      ev: [{ h: 7, who: "ottilie", t: "“A year later there is one more,” says Ottilie. She turns the pages without looking. “To a farm with horses. For a boy called Jack. She came back 3 times and asked if it had arrived. Nobody asks 3 times about a package that does not matter.”" }, { h: 14, who: "hart", t: "Hart gets up, very carefully, as if the floor was wet. He goes out without his coat. Through the window you see him stand at the buffer. It is snowing on his gray suit, and he does not brush it off." }],
      w: "You take his coat out to him. “There were numbers on our furniture,” says Hart into the dark. “40 of them. In spring they were gone. I asked why. She said that it had been a mistake.” He puts on the coat, but only one arm. “I said that she was lying. It is the last thing that I ever said to her.”",
      l: "Ottilie has taken everything that lay around, and she takes his coat out to him, too. Later he comes in again. “There were numbers on our furniture,” says Hart. “In spring they were gone. She said that it had been a mistake.” He puts his wet hands on the stove. “I said that she was lying. It is the last thing that I ever said to her.”" },
    { t: "The gate", by: "juno", who: ["baldwin", "juno", "lasse", "hart"], rule: { play: H }, a: `Hart did not write to these 2. You did.
Juno comes in first, and the smell of horses comes in with her. She looks at the gray suit, at the good shoes and at the folder. Then she looks at the table, where the yellow watch is lying. It is 10 past 2.
“You did not close the gate,” says Juno.
Hart has got up. “It was broken,” he says. It is the first thing he says here without looking into his papers.
“I know,” says Juno. “I have repaired it. 22 years ago.”
Behind her Baldwin holds out his hand, very quietly. She does not turn around. She puts a chip into it.`,
      c: { t: "You have the notebook in your bag, and between its pages lies the letter. “For Jack,” it says.", o: [
        { l: "You put it down in front of him", mk: "hutgiven", r: "He looks at every page, and on every page it is 10 past 2. Then he comes to the envelope. He holds it up to the lamp. “Not yet,” he says and puts it into his folder, all the way at the back." },
        { l: "You give it to Juno", mk: "hutjuno", r: "“I have had it for 22 years,” says Juno. “I spent what was in it, and I put it back.” She lays it down in front of him herself. He holds the envelope up to the lamp. “Not yet,” he says and puts it into his folder, all the way at the back." }] },
      must: { k: "top", n: 3, t: "Be one of the first 3 at the end." }, aim: { k: "win", n: 1, cr: 1, t: "Win a hand in which you check first and raise when somebody bets." },
      ev: [{ h: 7, who: "baldwin", t: "“How did you know that he would come back?” asks Juno. “I did not know it,” says Baldwin. “I bet on it. That is something else.” He bites on his chip to find out if it is real." }, { h: 14, who: "hart", t: "“You never said why you had run away,” says Juno. “Because of one word,” says Hart. “I said that I would come back when I had found somebody who tells me the truth.” He looks at the folder. “I did not know that it would take so long.”" }],
      w: "“So you do not have to run after him, either,” says Juno to you at the door. She does not mean the cards. “He is standing at the fence. Now everybody has to be quiet for a while.” Baldwin has 2 chips in his hand when he goes. One of them he gives to Hart. “For the next bet,” he says.",
      l: "“You were in too much of a hurry tonight,” says Juno at the door. “With him you must not be. He is standing at the fence. Now everybody has to be quiet for a while.” Baldwin has 2 chips in his hand when he goes. One of them he gives to Hart. “For the next bet,” he says." },
    { t: "Every move is wrong", by: "ivy", who: ["ivy", "lasse", "hart"], rule: { hints: 2, play: H }, a: `“At last,” says Hart. Ivy is the only one on his list who has lost to her. “I was 11,” says Ivy. “It was chess, on the train. I was allowed to take back every move, and I lost all the same.” “Did she take money from you?” “She gave me chocolate.”
Hart puts down his pencil.
“You ask what she took,” says Ivy. “Ask what she saw.” She has put a chess king on the table, just like that, between the chips. “Nobody turns off the light when they are winning. And not when they are losing, either. People do it when every move is wrong.”
With one finger she tips the king over.`,
      must: { k: "net", n: -40, t: "Do not lose more than 40 chips." }, aim: { k: "read", n: 1, who: "ivy", t: "Say what Ivy holds, and be right." },
      ev: [{ h: 7, who: "ivy", t: "“If she had a bad hand, she could fold,” says Ivy. “If she had the best hand, she could win. Both of these are good moves.” She waits until Hart looks up. “So there was something else on that table. Something that only she could see.”" }, { h: 14, who: "hart", t: "Hart has stopped writing. On the back of his questions he has drawn 6 chairs. “5 of them had put in everything,” he says slowly. “So their cards lay open. All of them, except hers.” He looks at the 6th chair for a long time." }],
      w: "“What would you have done?” Hart asks at the door. “I would have thought about it for 2 hours,” says Ivy. “She had 4 minutes.” She puts the king into her pocket. Then she says to you: “You ask yourself what the others want. Somebody has taught you that.” The light at the end of the train is already swinging.",
      l: "“What would you have done?” Hart asks at the door. “I would have thought about it for 2 hours,” says Ivy. “She had 4 minutes.” She puts the king into her pocket. Then she says to you: “You play well. But you never ask yourself what I want.” She has been waiting for years to say that to somebody." },
    { t: "The first word", by: "abel", who: ["abel", "lasse", "hart"], f: ["night", 14], rule: { seats: 1, even: 1, hints: 0, mute: 1, play: H, deals: {
        2: { pos: "BTN", me: "KsKd", run: "Tc6s2h9d4c", so: "f" },
        3: { pos: "BB", me: "Th9h", run: "Tc4d3s7hQs", so: "f f r5 c b5" },
        5: { pos: "CO", me: "AhQs", run: "Ad8c6h3s2d" },
        6: { pos: "SB", me: "5c5s", run: "Kh9c5d2h7s", so: "f f" },
        8: { pos: "BTN", me: "JhJc", run: "As9d6c4h2s", so: "r6" },
        10: { pos: "BB", me: "KcQd", run: "Kh8s4c4h9d", so: "f r5 f" },
        11: { pos: "SB", me: "AsTs", run: "Qs7s3dKd2s", so: "f r5" },
        13: { pos: "CO", me: "9c9d", run: "Jc5s2d3hTh" } } }, a: `The last witness cannot speak. Hart knows that. He has put 3 pencils next to the paper, all of them sharpened. Abel looks at them for a while. Then he pushes them back across the table, one after the other.
“You were there,” says Hart. “Not on that night. 2 months before. You had the deck in your hands. What did you see?”
Abel picks up the cards. He shuffles so softly that you can hear the snow on the roof.
“He will say it when he is ready,” says Lasse. “Or he will not.”
The coach is silent tonight, too.`,
      must: { k: "clean", n: 82, t: "Decide at least 82% like the coach." }, aim: { k: "wrong", n: 1, t: "Make no more than one mistake." },
      ev: [{ h: 8, who: "abel", t: "In the middle of the deal Abel stops. He holds a card between 2 fingers, as if he was feeling its pulse. “It was warm,” says somebody. The voice is dry and dusty, like a room that nobody has aired for years. Abel puts his hand to his throat." }, { h: 11, who: "abel", t: "“It came out of a sleeve,” says Abel. “It was warm. And it smelled of vanilla.” Nobody moves. The whole evening Hart has smoothed the edge of the table with his thumb, as if there was a fold in it. Now his hand lies still." }],
      w: "Abel talks all the way to the train. He tells Lasse everything about the last 22 years, about the weather, about a dog, about a very good sandwich. You can hear him across the snow. Hart is still sitting at the table. “Vanilla,” he says. It is not a question.",
      l: "“You were not looking at your cards tonight,” says Abel to you. “I do not blame you.” Then he talks all the way to the train, about the weather, about a dog, about a very good sandwich. You can hear him across the snow. Hart is still sitting at the table. “Vanilla,” he says. It is not a question." },
    { t: "The 4th chair", by: "hart", who: ["lasse", "hart"], rule: { play: { hart: { style: "lag", own: { bold: 1.2, glue: 1.4 }, ploys: { dark: .95 } } } }, a: `When you come in, there are 12 cards on the table, always 2 and 2, each pair in front of a place where nobody is sitting. Hart has laid them out as the numbers on their backs say. Where one is missing, he has written it on a piece of paper.
In front of the 4th chair lie the ace of diamonds and the ace of hearts from Paper Street. In front of the 5th lie an ace of hearts and a 9.
“2 aces of hearts,” says Hart. He has been sitting here since noon. “I always thought that the one who knew it was the thief. But she knew it, and she did not say anything.”
He looks up. “And you know who sat on the 4th chair.”`,
      c: { t: "Lasse has stopped stirring the soup.", o: [
        { l: "“Your mother,” you say", mk: "huttold", r: "He nods, very slowly, like somebody who hears what time it is and has known it for a while. “Thank you,” says Hart. “You are the first one who does not say that it was a mistake.”" },
        { l: "“You have known it since last night,” you say", mk: "hutknew", r: "“Since the word vanilla,” says Hart. “And before that I could have known it for 23 years.” He turns one of the 2 aces over and over. “You do not look for something when you are standing on it.”" },
        { l: "“Ask her,” you say", mk: "hutask", r: "“I asked her once,” says Hart. “I was 15. I think that I asked too loudly.” He looks at the yellow watch. It is 10 past 2, but it is always 10 past 2." }] },
      must: { k: "keep", who: "hart", n: 60, t: "See to it that Hart still has 60 chips at the end." }, aim: { k: "take", who: "lasse", n: 30, t: "Win 30 chips from Lasse, all hands of the evening together." },
      ev: [{ h: 2, who: "hart", t: "Hart raises. “You have not looked at your cards,” says Lasse. “No,” says Hart. “I have looked at things for 23 years. It did not help.” He raises again in the next hand, and he does not look at those, either." }, { h: 12, who: "lasse", t: "“I know this,” says Lasse to you, very quietly. “With my knee it was the same. First you do not believe it. Then you go down every slope without braking. And one day you sit in a hut, and somebody teaches you to play cards.”" }],
      w: "It gets late, and Hart still has chips in front of him. He looks at them as if somebody had forgotten them there. “You could have had them,” he says. “Yes,” you say. He puts them into a neat little tower. It is the first thing that he has done all evening with both hands.",
      l: "In the end Hart has hardly any chips left. “That is right,” he says. “That is how it should be.” Lasse takes the cards away and puts a plate of soup in front of him. For a long time nothing happens. Then he eats it. “It needs salt,” says Hart. Lasse looks at you, and you both breathe out." }
  ],
  match: { t: "The stove", f: ["duel", 2000, 8], rule: { play: H }, a: `Hart has opened the door of the stove. In one hand he holds his 3 cards. “If these are gone, the deck is not complete,” he says. “Then nobody can lay it out any more. Then somebody turned off a light, and nobody did anything.”
Lasse wants to get up. You shake your head.
“She thought so, too,” you say. “For exactly 4 minutes.”
Hart looks into the fire for a long time. The cards in his hand are getting warm. Then he closes the door, but not all the way.
“We play for them,” he says. “If you win, you take them where they belong. If I win, I was never here.”
2,000 chips each. Outside the train is waiting.`,
    w: "He has called with a pair of 4s. Of course he has. “I cannot do it any other way,” says Hart. “I know,” you say. “And I know who taught you that.” There is a long silence. Then he laughs, a very short and rusty laugh, and he closes the door of the stove.",
    l: "Hart has won, and he does not reach for the chips. He holds the 3 cards in front of the fire, and nothing happens. “I was not concentrating,” he says in the end. That is a lie, and he is not good at it. He puts the cards back on the table. “Once more, please.”" }
});
})(typeof self !== "undefined" ? self : this);
