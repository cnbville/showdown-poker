/* Old Mill, the second visit: the wheel turns, it is warm everywhere, and somebody stops it every Saturday at 8. What the parts of a second visit mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "mill2", of: "mill", shape: "mystery", after: 11, mid: 3, hints: 5, f: ["cup", 1000, 7], lesson: "tour-bubble",
  line: "The wheel turns, all the windows are lit, and every Saturday at 8 it is dark.", skill: "Use your chips against people who are afraid to be out",
  how: "The first time you had few chips and put them all in. Now look at it from the other side. Whoever does not want to be the next one out folds too much. When you have more chips than they have, bet before they do, and do it often. Only stay away from somebody who has more than you.",
  letter: ["bram", `The wheel turns. The light is good. It is warm in every house, and that is the trouble.
Every Saturday at 8 somebody stops my wheel, and the whole village is dark until midnight. I have looked for the hand that does it. I am 70 and I look slowly.
You found the pieces once. Come and find the hand. There is wood. Bram`],
  now: {
    bram: { sign: { on: "good", p: .8, noise: .07, did: "counted to 4", t: ["1, 2, 3 \u2026 4", "3 \u2026 and 4"] }, own: { bold: 1.3 }, habit: "Bram counts to 4 now, and he does it when he likes his cards. Before a bluff he is quiet.", beat: "When you hear him get to 4, fold. When he bets without a word, call.", first: "I have learned to count a little further. Sit down, I will not say more.", up: "You have ears like an owl.", down: "You heard 3 and stopped listening." },
    tilda: { own: { bold: .8 }, habit: "Tilda does not wait any more. She raises with hands that she would have thrown away last winter, but after the flop she still needs a good one.", beat: "Call her before the flop when you have position, and take the pot when she checks.", first: "My bees have a light in the hive now. They are confused, and so am I.", up: "I have been too quick. That never happened to me with honey.", down: "Quick is nice, too." }
  },
  a: `From the train you can see the mill long before you are there. The windows are lit, and so are the windows of all the houses on the other side of the river. The station has a second lamp.
Inside it is quiet. The heater is cold, one chair stands next to it, and nobody sits there. “So it looks from Sunday to Friday,” says Bram. “Everybody is warm at home.” He looks at the clock. “Now wait.”
At 8 the wheel groans, and it stands still. The lamp above the table glows yellow, then red, and then it is dark. For a while you hear only the river. Then you hear steps in the snow, from 4 sides.`,
  b: `Bram brings you to the train again. This time he does not look into the carriages. “She has been in there the whole time, hasn't she?” he says. You do not know what to answer.
The conductor stands on the step and holds the door open. She looks across the field. On a Saturday, long after 8, all the windows are dark, and in the mill there is one small light. “Now he has understood it,” she says, more to the door than to you.`,
  ask: "Who stops the wheel?", liar: "bram",
  gate: `It is Sunday, and the wheel turns. All 5 of them are sitting around a cold heater, although nobody has to. Pim has sharpened his pencil.
“So,” says Agnes. “Who is it?” Everybody looks at you, and one of them already knows.`,
  wrong: {
    tilda: "“Me?” says Tilda. “My bees sleep better when it is dark, that is true. But I would have told you. I am too old for secrets in the snow.” She pushes one of your coins back and forth. “Think about who had the wood ready.”",
    jost: "“If I stop a wheel, it stays stopped,” says Jost. “I built half of it back in. It hurts me in the knee when it stands still.” He really does look hurt. “Look for somebody who is never surprised.”",
    pim: "“I wish it was me,” says Pim. “Then I would know how it ends.” He crosses out his own name on his list. There were 5 names on it, and now there are 4.",
    agnes: "“I lose 40 dollars every Saturday,” says Agnes, “because nobody drinks in the dark. Would I do that to myself?” She thinks about it. “Although it is nice to sit down for once.”"
  },
  parts: [
    { t: "8 o'clock", a: `They come with blankets, with lamps and with bad moods. A quarter of an hour later the heater glows, and all of them sit around it, exactly where they sat last winter.
“Somebody has done it again,” says Agnes. “My soup was half warm.” Everybody looks at everybody. Then Tilda says: “Well. Now that we are here,” and Pim has already put the chips on the table.
“Nobody wants to go out into this cold first,” says Agnes to you. “Watch how they fold.”`,
      aim: { k: "win", n: 2, pre: 1, quiet: 1, t: "Win 2 hands before the flop because everybody folds." },
      ev: [{ h: 3, who: "pim", t: "Pim writes down when each of them came in. “Agnes 8:06, Jost 8:09, Tilda 8:11. I was here at 8:04, I was still on my way with the evening paper.” He looks up. “And Bram lives here.”" }, { h: 6, who: "bram", t: "Bram puts wood into the heater. It lies right next to him, dry and cut small, enough for a whole night." }],
      clue: ["The wood next to the heater was cut and dry before the light went out. Somebody knew that it would be needed.", "Nobody needed more than 11 minutes to get here, and nobody asked what had happened."],
      w: "2 times all of them threw their cards away, and nobody liked it. “It was only 9 below zero,” says Agnes, “but you smelled that they were cold.” Close to midnight Bram goes out to have a look, and a little later the wheel turns again. In all the houses the lamps go on. Nobody gets up.",
      l: "“You waited for good cards,” says Agnes, “and we waited for you to do something. It was very cozy.” Close to midnight Bram goes out to have a look, and a little later the wheel turns again. In all the houses the lamps go on. Nobody gets up." },
    { t: "Only your own boots", a: `The next Saturday you stand outside at half past 7, next to the gate that lets the water onto the wheel. Whoever stops it has to come here.
At 5 to 8 Bram puts his head out of the door. “You will freeze,” he says. “I have made tea.” You go in. The cup is still full when the lamp turns red.
Outside, in the fresh snow around the gate, there is one line of footprints. They are yours.`,
      must: { k: "spot", n: 4, t: "Still have chips when 2 others have none." }, aim: { k: "win", n: 1, all: 1, over: "jost", t: "Put in all your chips against a bet or a raise by Jost, and win." },
      ev: [{ h: 4, who: "jost", t: "“The gate is closed,” says Jost. He has been outside with a lamp. “It fell down by itself. It is held by a rope, and the rope is on the floor.” He shows it to you. The end of the rope is black." }, { h: 9, who: "tilda", t: "“Does it smell of honey in here?” asks Tilda. “Of wax,” says Pim. “It always smells of wax in here,” says Bram." }],
      clue: ["Nobody was at the gate at 8. The rope that holds it has a black end, as if it had been in a fire.", "In the snow around the gate there were no footprints but your own."],
      w: "You are still sitting there when 2 of them have already put their boots on. “A ghost,” says Pim happily and writes it down. “Ghosts have no feet.” Jost has the rope in his lap the whole evening. He smells it again and again.",
      l: "You are out early, and because you are standing anyway, you may get the wood. There is not much to carry: most of it is already inside. “A ghost,” says Pim happily and writes it down. “Ghosts have no feet.”" },
    { t: "The bell", a: `Pim has taken the bell off his bicycle and tied it to the gate. Now everybody will hear it when somebody touches the rope.
“And nobody leaves the room from half past 7 on,” says Agnes. She has taken the key out of the door and put it under her glass. “We play until it is dark, and then we play on in the dark.”
Tonight the blinds go up quickly. Whoever thinks for too long has nothing left to think about.`,
      f: ["cup", 1000, 4], aim: { k: "bust", n: 2, t: "Take the last chips of 2 people." },
      ev: [{ h: 5, who: "pim", t: "It is 8. All 6 of you are at the table, all 12 hands lie on it. Outside the bell rings once, and the light goes out. “That is impossible,” says Agnes in the dark. “That is wonderful,” says Pim." }, { h: 10, who: "bram", t: "“Perhaps the wheel is just tired on Saturdays,” says Bram. “I would understand it.” It is the longest sentence you have heard from him tonight." }],
      clue: ["When the bell rang, everybody was at the table. So whoever does it does it earlier, and something else does the rest.", "All 6 of you sat at the table when the gate fell. Nobody can have been outside."],
      w: "2 of them have no chips left, and both of them stay and watch, because the key is still under the glass. “You ask us for everything, and that at a moment when we have nothing to give,” says Agnes. “I know that from the tax office.”",
      l: "The blinds were faster than you. “When they go up, you have to go first,” says Agnes and gives everybody a piece of cake in the dark. Nobody knows who has taken 2." },
    { t: "Lights in the houses", a: `Bram is ill. He lies next door and coughs, and the door is open so that he can hear the cards. It is Saturday, and it is 8, and it stays light.
“Well then,” says Agnes after a while. “If there is light, I can go home.” But she does not get up.
Because Bram cannot play, his chair goes to a stranger who only wanted to ask for the way.`,
      who: ["tilda", "jost", "pim", "agnes", "+mix"], f: ["cup", 1200, 6], aim: { k: "row", n: 9, st: 0, t: "Make 9 decisions in a row before the flop without a mistake." }, by: "bram",
      ev: [{ h: 4, who: "tilda", t: "Tilda brings a jar of honey next door and stays for a while. When she comes back, she looks at the heater. “There is no wood in here tonight,” she says. “Every Saturday there was wood in here.”" }, { h: 8, who: "bram", t: "“Is it still light?” calls Bram from next door. “Yes!” they all call back. It is quiet for a moment. “Pity,” says Bram. Then he coughs, a little too late." }],
      clue: ["The one Saturday on which Bram could not get up was the one Saturday with light. And there was no wood next to the heater.", "When it stays light, nobody has a reason to be here. All 4 of them stayed anyway."],
      w: "“You play as if you had a list,” says Pim. You do have one, only not for the cards. When you leave, Bram is asleep. On the table next to his bed there is a knife, and next to it some small crumbs of something white. You take it for cheese.",
      l: "You were not quite there tonight, and everybody noticed. When you leave, Bram is asleep. On the table next to his bed there is a knife, and next to it some small crumbs of something white. You take it for cheese." },
    { t: "3 marks", a: `Bram is well again. At 8 it is dark again, too.
This time you have looked at the clock, and at everything that burns. Behind the mill, in a niche in the wall, just where the rope goes past, there is a little puddle of wax. It is still soft.
You know somebody who cuts marks into candles. You sit down and say nothing. You want to see who becomes nervous.`,
      rule: { bomb: [5, 60] }, aim: { k: "win", n: 1, over: "bram", calls: 1, t: "Call a bet by Bram after the flop, and win the hand." },
      ev: [{ h: 3, who: "agnes", t: "Every 5th hand everybody puts in 60 before the cards come. “For candles,” says Agnes. “We need a lot of them on Saturdays.” Bram looks at her. She looks at her cards." }, { h: 7, who: "bram", t: "“3 marks,” says Bram suddenly, to nobody. “That is 2 hours and 20 minutes. If there is no wind.” Then he bets." }],
      clue: ["There is wax under the rope. A candle with a mark burns down, the rope burns through, and the gate falls, while everybody sits at the table. Bram cuts marks into candles.", "Behind the mill there is a puddle of wax, just below the rope. It was still soft."],
      w: "You have called him, and he turns over his cards very slowly. “You always want to know how it ends, too,” he says. He does not mean the hand. When you look up, all the others are suddenly busy with their blankets.",
      l: "“You did not ask,” says Bram and takes in the chips. He sounds almost disappointed. When you look up, all the others are suddenly busy with their blankets." },
    { t: "What everybody knows", a: `It is the last Saturday, and at 5 to 8 something strange happens. Tilda puts on her coat although she is already here. Agnes puts the pot with the soup on the cold heater. Jost lays out matches. Pim has brought 6 candles.
Then it is dark, and nobody says “Oh”.
“Is there anything you want to say?” Agnes asks you in the light of the match. “Or do you want to win first?”`,
      f: ["cup", 1500, 7], must: { k: "spot", n: 3, t: "Be one of the last 3 at the table." }, aim: { k: "win", n: 2, pos: "late", pre: 1, t: "Win 2 hands before the flop from the dealer's chair or the one before it." },
      ev: [{ h: 4, who: "jost", t: "“The rope,” says Jost and does not look at anybody. “It is a good rope. I made it a little thicker last week, so that it takes until 8 and not until half past 7. I thought: whoever it is, they should have time to come in and sit down.”" }, { h: 8, who: "tilda", t: "“I sell a lot of candles this winter,” says Tilda. “All of them to the same person. He pays in wood.”" }],
      clue: ["Jost makes the rope thicker. Tilda sells the candles. Agnes brings the soup. All of them know it, and one of them believes that nobody does.", "Nobody was surprised tonight. They had soup and matches with them before it was dark."],
      w: "There are only a few of you left at the table, and the others have moved their chairs so close that it is hard to tell who is playing. “In the light we never sit like this,” says Pim. He says it to his notebook. Bram looks at the wall as if there were a window in it.",
      l: "You are out, and nobody sends you for wood. Somebody moves over, and you get half a blanket. “In the light we never sit like this,” says Pim. He says it to his notebook. Bram looks at the wall as if there were a window in it." }
  ],
  match: { t: "Counting to 4", f: ["duel", 1500, 6], a: `“Me,” says Bram. “Of course it is me.” He is not ashamed. He puts a candle on the table, with 3 marks in it.
“All those years I froze and wanted light. Then I had light, and it was warm in every house, and on Saturday evening I sat here with 6 chairs. I thought: I will turn it off just once. And they came.” He looks around. “You all knew it.”
“Since the second Saturday,” says Agnes.
He laughs until he has to hold on to the table. Then he lights the candle. “You and I play until it reaches the last mark. Listen carefully. I count differently now.”
You have 1,500 chips each, and the blinds go up every 6 hands.`,
    w: "“I counted to 4, and you were gone,” says Bram. “And when I was quiet, you were there.” He blows out the candle, although there is still half of it left. Nobody turns on the light.",
    l: "“You are still listening for the 3,” says Bram. “I have not used the 3 since spring.” He pours you some tea. “The candle is long. Once more?”" },
  last: { me: "QdQc", him: "KhJh", run: "Jd8c3s5hKs", t: "Bram sits down across from you and puts a candle between you and him. It has one mark. “One hand,” he says. “And I will not count.” You can see in his face that he does.", x: "“3,” says Bram, “and then I left it.” He looks past you to the end of the table, where somebody in a uniform coat is laughing. “She said a moment longer. She did not say that it takes 23 years.”" },
  chair: ["A lamp for the waiting room", `From now on the wheel stands still on Saturdays. It is written on the door, in Pim's best handwriting: “SATURDAYS DARK. BRING A BLANKET.” The whole village comes, and they need a second heater.
You tell Bram about a waiting room above platform 1, about 7 cups and about a table where nobody has sat on the sixth chair for 23 years. He listens and cuts a mark into a candle while you talk.
“The last Saturday of the year,” he says. “Up there it must be terribly cold. I will bring wood.” Then he counts something on his fingers, and he gets to 4. “And I would like to tell somebody that it worked. The thing with the moment longer.”`]
});
})(typeof self !== "undefined" ? self : this);
