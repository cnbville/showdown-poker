/* Old Mill, the 3 of clubs: knockout games around the only heater. What the parts of a place mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "mill", name: "Old Mill", at: "at the Old Mill", color: "#2f5a6b", color2: "#8a5a2a", shape: "cups", after: 1, mid: 5, hints: 5, eyes: .7, f: ["cup", 1000, 7], lesson: "tour-push-or-fold",
  line: "One heater, 6 people, and a mill without a wheel.", skill: "All or nothing with few chips",
  how: "With few chips there are only 2 good moves before the flop: put in everything, or fold. A small raise costs you too much when somebody raises again. So wait for a fair hand, be the first one to bet, and then bet all of it.",
  card: ["3c", 21, "In the gearbox", `Bram opens the wooden gearbox, wipes the grease off with his sleeve, and takes out a playing card. It has been turning with the wheel for 2 hours.
“23 winters ago a train was stuck in the snow, out there where the river bends. One of them came over the field to us, in a uniform coat. She played with us for the heater, 3 evenings, and she won it every time. And every time she gave the chair to somebody else.”
He counts something on his fingers. “On the last evening she said to me: you count to 3 before every bluff. Everybody here has heard it for years. Count to 4. I asked her what for. She said, because then you have a moment longer to leave it.”`],
  who: ["tilda", "jost", "pim", "agnes", "bram"],
  people: {
    tilda: { name: "Tilda", he: "she", style: "rock", own: { bold: .55 }, ploys: { limptrap: .85 }, next: ["actor", "steal", "resteal"], temper: .2, who: "66, keeps 14 hives of bees behind the mill. In winter she has nothing to do but wait, and she is good at it.",
      habit: "Tilda waits. When she puts in chips, she has a hand that she likes, and when she puts in all of them, she loves it.", beat: "Take the small pots before she wakes up, and believe her when she does.", first: "Sit down and close the door. The heat costs more than you do.", up: "You again. The bees and I have talked about you.", down: "Patience, my dear. It is only a long word for honey.", seen: "That was hot air. We could use that in here.", ok: "I have put a jar next to your coat. Do not say anything.",
      face: { skin: "#eec3a3", hair: ["#cfd1d6", "knot"], top: ["#c98a1e", "knit"], glasses: "round", age: 2, mouth: "flat", jaw: "round", back: "#26475a" } },
    jost: { name: "Jost", he: "he", style: "lag", own: { big: 1.28, bold: 1.25 }, ploys: { jam: .8, revenge: .6 }, next: ["rush", "squeeze", "click"], temper: .7, who: "34, a carpenter with cold hands. He bets fast, because then his hands are back in his pockets sooner.",
      habit: "Jost bets big and early, with good hands and with bad ones, and after a big loss he bets with everything.", beat: "Wait for one good pair and let him run into it.", first: "Is it cold in here, or is it only me? It is only me. All in.", up: "Take my chips, but leave me the gloves.", down: "See? Movement keeps you warm.", seen: "You had nothing! I felt it! In my knee!", ok: "If you ever need a table, you get it for nothing. A chair costs extra.",
      face: { skin: "#d9a27c", hair: ["#6b3d20", "beanie"], top: ["#7a2f22", "jacket"], beard: "full", hat: "#8a3a22", mouth: "grin", brow: "up", back: "#26475a" } },
    pim: { name: "Pim", he: "he", style: "station", own: { glue: 1.65, big: .72 }, ploys: { actor: .85 }, next: ["lead", "block", "clock"], temper: 0, who: "19. He brings the newspaper to 31 houses on a bicycle and has read all of it before anybody else.",
      habit: "Pim cannot fold a pair, not even for all his chips. He says that he wants to know how it ends.", beat: "Never bluff him. Put in everything with a good pair and let him be curious.", first: "Page 4: the river rises. Page 5: you. I have written that one myself.", up: "I called because I wanted to know. Now I know.", down: "I called because I wanted to know. That was a good idea!", seen: "I should have called. I always should have called.", ok: "You are on page 1 tomorrow. With a drawing.",
      face: { skin: "#f0c9ae", hair: ["#d08a3e", "messy"], top: ["#3f6f9b", "hood"], mouth: "smile", brow: "up", cheeks: 1, back: "#26475a" } },
    agnes: { name: "Agnes", he: "she", style: "tag", own: {}, ploys: { stopgo: .9 }, next: ["bully", "trap", "needle"], temper: .2, who: "52, runs the Green Goose on the other side of the bridge. She knows what everybody here owes, and to whom.",
      habit: "Agnes knows when it is time. With few chips she is the first one to bet, and then she bets all of them.", beat: "Put in your chips before she does. She does not like to answer, she likes to ask.", first: "One rule in my house, and it counts here, too: who sits, pays.", up: "I will write it down. Under expenses.", down: "Next time you come over the bridge, the soup is on you.", seen: "Nicely lied. You could work behind a counter.", ok: "There is a room above the Goose with a real stove. It is yours tonight.",
      face: { skin: "#d8a586", hair: ["#3b2618", "bob"], top: ["#35604a", "vee"], earring: "#e6b84a", age: 1, mouth: "flat", brow: "down", lips: "#8e3a3a", back: "#26475a" } },
    bram: { name: "Bram", he: "he", style: "lag", own: { bold: 1.8 }, ploys: { barrel: .8 }, next: ["small", "hunter", "resteal"], temper: 0, who: "70, a miller without a mill. The house is there, and the stones are there, but the river has taken the wheel.",
      habit: "Bram counts to 3 before every bluff. Quietly, but not quietly enough.", beat: "When you hear him count, call. When it is quiet, think again.", sign: { on: "air", p: .85, noise: .06, did: "counted to 3", t: ["1, 2, 3", "1 \u2026 2 \u2026 3"] }, first: "Come in. We play for the chair by the heater. We have been playing for it since my wheel is gone.", up: "The chair is yours. I do not mind. I mind.", down: "Bring some wood when you come back in.", seen: "I would have counted first.", ok: "Whoever sits in my chair may also touch the stones.",
      face: { skin: "#e8bd9e", hair: ["#eceae6", "crown"], top: ["#d9d2c2", "braces"], beard: "full", age: 2, mouth: "flat", jaw: "wide", back: "#26475a" } }
  },
  a: `The station of Old Mill is 4 planks and a lamp. The conductor puts 3 wooden coins into your hand. “In case something goes wrong,” she says. Then the train is gone, and you hear only the river.
At the end of the path stands a mill. There is a hole in the wall where the wheel should be, and an iron axle comes out of it and turns nothing.
Inside there is one heater, and only one chair stands next to it.`,
  b: `The wheel turns all night. In the morning the snow around the mill has a black rim, and all the windows are lit.
Bram brings you to the station himself. When the train comes in, he looks into every carriage, as if he were looking for somebody. “She would have liked that,” he says. “All the light, and nobody has to play for it.”`,
  parts: [
    { t: "6 chairs, one heater", a: `“The rules are simple,” says Bram. “Whoever wins has the chair by the heater tomorrow. Whoever is out first gets the wood.” He puts 1,000 chips in front of everybody. It looks like a lot, until you see how fast the blinds go up.
Agnes blows on her fingers. “With 1,000 you can pay for 10 rounds. Do not wait for 11.”`,
      aim: { k: "win", n: 1, all: 1, t: "Put in all your chips in one hand, and win it." },
      ev: [{ h: 3, who: "bram", t: "You hear something while Bram looks at his cards. It is hardly a whisper. He is counting." }, { h: 7, who: "pim", t: "Pim reads something out of the newspaper from tomorrow. “High water on Thursday. The bridge will be closed.” Nobody looks up except Agnes." }],
      w: "All your chips in the middle, and all of them came back with friends. “That is how you do it in here,” says Agnes. “Everything, or stay under the blanket.”",
      l: "“You put in a little, then a little more, and then it was gone,” says Agnes. “Like water in a bucket with a hole. Put it in all at once. Or leave it.”" },
    { t: "Whoever is out first gets the wood", a: `It is 9 below zero, and the wood lies behind the house, under the snow. Nobody wants to be the first one out tonight.
Tilda has brought a blanket and does not move under it at all. “I could sit here until spring,” she says. “How about you?”`,
      aim: { k: "spot", n: 3, t: "Be one of the last 3 tonight." },
      ev: [{ h: 5, who: "jost", t: "Jost looks at the saw on the wall, at the empty wood box and then at his chips. “Wood,” he says, “is a very personal subject for me.” Then he laughs too loudly." }],
      w: "Somebody else goes out into the snow tonight. When they come back in with the wood, you see that one of the logs has a square hole in it, cut by hand. “Old wood,” says Jost quickly, and puts it in the stove.",
      l: "The snow goes over your boots. Next to the woodpile Jost's workbench stands under a sheet. It has very thick legs, bent like the ribs of a ship. You carry the wood in and ask yourself where you have seen that curve before." },
    { t: "A jar for every head", a: `Tilda puts 5 jars of honey on the table. “Whoever throws somebody out gets a jar from me. I like it when something happens in winter.”
“She only wants to get rid of the honey from the year with the wasps,” says Pim. He has already opened one.`,
      aim: { k: "bust", n: 1, t: "Take the last chips of somebody." },
      ev: [{ h: 6, who: "tilda", t: "“My hives stand on good dry boards,” says Tilda, although nobody has asked. “Oak. 2 fingers thick. They never rot, those boards. As if they were made for the water.” Bram looks into his cup." }],
      w: "The honey is dark and tastes of chestnuts and a little of smoke. “From the hive on the left,” says Tilda. “The one on the longest board.”",
      l: "All 5 jars stay on the table, and Tilda packs them up again, one after the other. “You were waiting for them to fall over by themselves,” she says. “Nobody falls over on their own. You have to push.”" },
    { t: "Half of everything", a: `The bag with the chips fell off Pim's bicycle, and half of it lies somewhere under the snow. “500 for everybody,” says Bram. “You will have to be quick.”
“500,” says Agnes, “is 10 big blinds. With 10 big blinds I do not raise. I put it in the middle or I go home.”`,
      f: ["cup", 500, 8], aim: { k: "win", n: 1, pre: 1, quiet: 1, all: 1, t: "Put in all your chips before the flop, and everybody folds." },
      ev: [{ h: 4, who: "agnes", t: "“Do you know why my counter is so warm?” Agnes asks you. “Oak keeps the heat. It is one piece, 4 yards long. My father got it cheap, the spring after the flood.” She stops. Then she says: “Whose turn is it?”" }],
      w: "Nobody even wanted to see your cards. “You asked the question,” says Agnes, “and we had to find the answer. That is much harder, believe me. I do that every evening with the bill.”",
      l: "“Being called is all right,” says Agnes. “But the best all-in is the one that nobody answers. For that you have to be the first one.”" },
    { t: "The candle", a: `The power is gone. Bram has one candle, and he cuts 3 marks into it with his thumbnail. “When it is down here, we stop,” he says. “So do not think too long.”
In the dark you hear the river much better. It has become louder.`,
      f: ["cup", 1000, 4], rule: { clock: 15 }, aim: { k: "row", n: 8, t: "Make 8 decisions in a row without a mistake." },
      ev: [{ h: 6, who: "bram", t: "“You all think that I do not know,” says Bram into the dark. It becomes very quiet. “That it was me who let the candles get damp,” he says then, and somebody breathes out." }],
      w: "The candle goes out in the middle of the last hand, and all of them laugh. For a moment nobody is sitting by the heater, because in the dark all of you have moved closer to each other.",
      l: "The candle is down before you have found your rhythm. “Think before it is your turn,” says Tilda. “I do it all winter.”" },
    { t: "High water", a: `The bridge is closed. Agnes had to come around by the railway bridge, and her boots stand in front of the heater and steam.
The water is in the yard now. “Everybody puts in a little more tonight,” says Bram. “For the sandbags.” So every hand costs more from the first one on.`,
      rule: {}, f: ["cup", 1200, 7, 0], aim: { k: "win", n: 2, pos: "blind", t: "Win 2 hands from one of the 2 blinds." },
      ev: [{ h: 4, who: "pim", t: "Pim comes back from the window. “Something is swimming out there. It is round. Half round.” All the others say at the same time that it is certainly nothing." }, { h: 9, who: "jost", t: "Jost has turned pale. “My workbench,” he says. “It has gone swimming.”" }],
      w: "You have paid the most and still have the most. “Whoever pays anyway,” says Bram, “may also defend it.” Outside something wooden bumps against the wall of the mill, again and again, as if it wanted to come in.",
      l: "The blinds have eaten you tonight, hand after hand. Outside something wooden bumps against the wall of the mill, again and again, as if it wanted to come in." },
    { t: "Something half round", a: `In the morning it lies in front of the door: a workbench with 4 bent legs. Without the top you can see what it really is. It is a quarter of a water wheel.
Bram walks around it once. He does not say anything. He only puts another chair at the table, for the workbench.
“I found it in the reeds,” says Jost. “Years ago. I wanted to tell you. Every day.” He is not himself tonight.`,
      rule: { hot: ["jost"] }, aim: { k: "win", n: 1, calls: 1, t: "Win a hand in which you have called a bet after the flop." },
      ev: [{ h: 5, who: "tilda", t: "Tilda gets up, puts on her coat and goes out. When she comes back, she has snow up to her knees and 2 long boards under her arm. She leans them against the wall next to the workbench. “The bees will manage,” she says." }],
      w: "“You stayed calm when he was not,” says Bram, and it is the first thing he has said all evening. He is looking at the boards. “It is a good skill. I have been practicing it for 23 years.”",
      l: "Jost bets, Jost loses, Jost bets again. At the end he puts his head on the table. “It was such good wood,” he says. Bram puts a blanket over him." },
    { t: "Pim wants to know", a: `Pim has written an article. “WHO HAS THE REST OF THE WHEEL?” it says at the top, and under it: 31 houses, 31 questions. He is proud and has not slept.
“Tonight I call everything,” he says. “A reporter has to know how it ends.”
Agnes reads the article twice. Then she folds it very small.`,
      rule: { play: { pim: { style: "station", own: { glue: 1.65, bold: .8 } } } }, aim: { k: "take", who: "pim", n: 500, t: "Win 500 chips from Pim, all hands together." },
      ev: [{ h: 6, who: "pim", t: "“My mother has a ladder in the garden that has no rungs,” says Pim slowly. “I always thought that was normal.” He gets up in the middle of the hand and telephones his mother." }],
      w: "“I called because I wanted to know,” says Pim when his chips are with you. “Now I know. We have 2 pieces. My mother grows beans on them.”",
      l: "“Not bad for a reporter,” says Pim and stacks your chips. “We have 2 pieces, by the way. My mother grows beans on them.”" },
    { t: "The counter of the Green Goose", a: `Tonight you play on the other side of the bridge. The Green Goose is warm, and the counter is 4 yards long, dark and slightly bent. Nobody says it.
Bram puts his chips on it. He runs his hand along the wood, once from the left to the right. He looks like somebody who meets an old friend and does not want to embarrass him.`,
      f: ["cup", 1500, 7], aim: { k: "win", n: 2, over: "bram", t: "Win 2 hands in which Bram has bet or raised." },
      ev: [{ h: 5, who: "agnes", t: "Agnes dries the same glass for 10 minutes. “When did you see it?” she asks at last. Bram does not look up from his cards. “On the first evening,” he says. “22 years ago. I leaned on it, and it fitted my arm.”" }, { h: 8, who: "bram", t: "“I thought: they will tell me tomorrow,” says Bram. “And then I thought it again the next day. A bluff is only over when somebody says so.”" }],
      w: "At 2 o'clock Agnes brings a saw and puts it on the counter in front of Bram. “You or me?” she asks. It takes them until 4. After that the Green Goose has a hole in the middle, and everybody drinks standing up.",
      l: "At 2 o'clock Agnes brings a saw and puts it on the counter in front of Bram. “You or me?” she asks. You hold the lamp for them until 4. It is the best thing you have done tonight." },
    { t: "Everything on the floor", a: `All the pieces lie on the floor of the mill: a workbench, 2 boards from the bees, a ladder for beans and 4 yards of counter. It fits together as if it had never been anything else.
“Tomorrow we hang it up,” says Bram. “Tonight we play once more for the heater. After that nobody will need it.”
It is the last evening. The first 2 in the standings may play against him for more than a chair.`,
      f: ["cup", 1500, 8], aim: { k: "outlast", who: "bram", t: "Still be there when Bram has no chips left." },
      ev: [{ h: 4, who: "bram", t: "Bram looks at his cards. You listen for it, and you hear: “1, 2, 3.” And after a moment, very quietly: “4.”" }],
      w: "Bram's chair is empty before yours. He stands at the hole in the wall and looks out at the river. “All these years I thought the silence was for them,” he says. “So that they need not be ashamed. But it was only for me. I would have had to forgive them, and that takes a moment.”",
      l: "“4,” says Bram, and takes your last chips. “Somebody taught me that. I use it very rarely.” He stands at the hole in the wall and looks out at the river for a long time." }
  ],
  match: { t: "The wheel", f: ["duel", 1500, 6], a: `It hangs. 6 people have pushed, and Pim has written down who swore how often. Bram opens the gate of the mill stream by a hand's breadth.
At first nothing happens. Then the wheel groans, and it moves, and the lamp above the table glows red, then yellow, then white.
“So,” says Bram and turns the heater off. “Now it is warm in here for everybody. We 2 play for something else.”
You have 1,500 chips each. The blinds go up every 6 hands. Whoever has everything wins.`,
    w: "“I counted to 4,” says Bram, “and you still did not believe me.” He looks at the cards for a while. He does not look like somebody who has lost something. “Come with me. It is in the gearbox.”",
    l: "“You listened for the counting,” says Bram. “I did it only in my head.” He pours you a cup of tea. “Rest a little. The wheel turns, I have time now.”" }
});
})(typeof self !== "undefined" ? self : this);
