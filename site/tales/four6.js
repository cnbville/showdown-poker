/* The 4 cards with a 6 on them: a night in the dining car with 4 people who notice everything, with a man who sells calendars, and with a parrot. What the parts mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "four6", four: "6", name: "6 sentences", shape: "long", hints: 4, f: ["night", 18], lesson: "af-they-checked",
  line: "4 people who notice everything, and a parrot that only knows 6 sentences.", skill: "Hear what is not said",
  how: "Somebody raises before the flop and bets on the flop. Then the 4th card comes, and nothing comes from them any more. That is a sentence, too. With a really good hand most people would have gone on, so what is missing tells you what they do not have. Now you bet yourself, and many hands let go. Be careful with 2 kinds of people: with those who wait quietly for you when they have something very good, and with those who hardly ever say anything. You know both kinds from your notebook.",
  who: ["henny", "cassian", "bea", "elin", "egbert"],
  people: {
    egbert: { name: "Egbert", he: "he", style: "tag", own: { bold: 1.2 }, ploys: { once: .95 }, next: ["delay", "block", "scare"], temper: .1, who: "52, travels in calendars. There are 40 of them in his suitcase, and next to it stands a cage with a parrot.",
      sign: { on: "air", p: .85, noise: .06, did: "held his breath", t: ["“It was only the wind,” says the Admiral.", "“No. It was only the wind,” says the Admiral and ruffles his feathers.", "The Admiral looks at Egbert from the side. “Only the wind,” he says."] },
      habit: "Egbert holds his breath when he bets with nothing. The parrot hears that, and then it talks about the wind.", beat: "When the parrot talks about the wind, call. And when Egbert has bet once and then goes quiet, bet yourself.", first: "Good evening. Next year has 52 Sundays, in case anybody is interested.", up: "I will write that down for Sunday.", down: "I am just as surprised as you are.", seen: "That was only the wind? And I looked at the door!", ok: "I will send you one every year. The one with the big numbers.",
      face: { skin: "#ecc4a6", hair: ["#6b5a48", "part"], top: ["#4a5a6b", "blazer"], tie: "#8d3a3a", glasses: "round", age: 1, jaw: "long", brow: "up", mouth: "flat", back: "#33293a" } }
  },
  a: `“Nothing gets past these 4,” says the conductor when she sees the 6s. She takes the key from the board and sets the long table. Then she has something to do in the last carriage.
Henny gets on and looks at your top button. Cassian lets his eyes go around the dining car once, as if all of it was lot number 1. Elin says that you look tired, and it is true. Bea says good evening, but nobody hears it.
At the end of the table sits a man with a big suitcase. Next to him stands something with a cloth over it.
“Good evening,” says the man.
“Good evening, Admiral,” says the cloth.`,
  b: `At 6 the train stops at a small station. In one of the houses there is a light on. Egbert walks across the street with the cage under his arm. He stands in front of the door, and he does not ring.
“Is somebody at the door?” calls the Admiral.
“No,” says the voice of an old lady behind it. “It was only...” Then the door opens.
You do not see any more, because the train leaves. You only smell it for a while. It is cake.
“He always looked out of the other window,” you tell the conductor. It is getting light, and she is opening the curtains, all of them but one, as every morning. She holds the last one in her hand for a while. Then she opens it, too.`,
  gift: ["A calendar", `It is from this year, so Egbert could not have sold it any more. The Sundays are printed in red, all 52 of them.
Behind every one of them there is a word in pencil, very small. “Maybe,” it says, from January on. Behind the one from today it says “yes”.
After that it only says “cake”.`],
  parts: [
    { t: "Midnight, the Admiral", by: "egbert", rule: { rake: 1 }, a: `Under the cloth sits a gray parrot with a red tail. “This is the Admiral, and he knows 6 sentences,” says Egbert. Egbert travels in calendars, and a bird does not fit into a suitcase. “I have him from my aunt. I cannot keep him. Would one of you like to have him?”
He says it a little too quickly.
“I am very sorry,” says Cassian. Egbert looks at him as if he did not know what for.
“Don't eat that,” says the Admiral. He climbs down onto the table, takes a chip out of the pot with his beak and drops it behind the heating. From now on he does that with every bigger pot.`,
      must: { k: "net", n: -20, t: "Do not lose more than 20 chips in this hour." }, aim: { k: "read", n: 1, t: "Say what somebody holds, and be right. You can say it above the buttons when only one player is left against you." },
      ev: [{ h: 5, who: "henny", t: "Something rattles in the corridor. “Is somebody at the door?” asks the Admiral. All of you look at the door. “No. It was only the wind,” the Admiral answers himself. Henny laughs so much that she has to put down her needle. Egbert does not laugh." }, { h: 12, who: "elin", t: "Elin has brought waffles. “Would you like one?” she asks Egbert. “Maybe later,” he says. “Then we will eat it ourselves,” says the Admiral. Everybody laughs. Egbert looks as if somebody had stepped on his foot." }],
      w: "“You only pay when you have heard something,” says Elin. “That is right.” Then Cassian lifts his hammer. “10 for an Admiral, 10 on the left, 12, thank you!” Henny bids, and Elin bids. Bea bids, too, but nobody hears it. “14,” says somebody. It is Egbert. “He is yours already,” says Cassian. Egbert looks at his hand as if it had gone up by itself.",
      l: "“You pay for every noise,” says Elin. “That is a pity.” Then Cassian lifts his hammer. “10 for an Admiral, 10 on the left, 12, thank you!” Henny bids, and Elin bids. Bea bids, too, but nobody hears it. “14,” says somebody. It is Egbert. “He is yours already,” says Cassian. Egbert looks at his hand as if it had gone up by itself." },
    { t: "1 o'clock, the 6th one", by: "bea", a: `Egbert has put the cloth over the cage, because it is late. Henny counts on her buttons what you have heard so far. Good evening, Admiral. Don't eat that. Is somebody at the door? No, it was only the wind. Then we will eat it ourselves. “That makes 5,” says Henny.
“He does not say the 6th one any more,” says Egbert.
“Yes, he does,” says Bea.
Nobody has heard her. You have only seen that her lips moved.
“I said, yes, he does,” says Bea. “Just now. Very quietly.”
Egbert looks into his cards, although nobody has dealt yet.`,
      c: { t: "“And what did he say?” asks Henny. Bea looks at Egbert first. He shakes his head, but only a very little.", o: [
        { l: "“Tell us, Bea”", mk: "sixbea", know: "egbert", r: "“Maybe on Sunday,” says Bea, just as quietly as the bird. Egbert holds his breath for quite a while. “No. It was only the wind,” says the Admiral under the cloth. Elin leans over to you. “He says that whenever Egbert holds his breath,” she says. “When he plays, it is the same.” She wanted to whisper it. She is not good at that." },
        { l: "Lift the cloth and ask the Admiral", mk: "sixbird", coin: 1, r: "A round eye looks at you. “Maybe on Sunday,” says the Admiral, very quietly, and in another voice than before. It is the voice of an old lady who does not want to be a bother. Under the table somebody puts a wooden coin in your hand, so that you let go of the cloth again. You do not have to look who it is." }] },
      must: { k: "brake", n: 60, t: "Do not lose more than 60 chips in any single hand." }, aim: { k: "each", of: ["henny", "cassian", "bea", "elin"], need: 2, n: 5, t: "Nothing gets past these 4. All the same, win at least 5 chips from 2 of them, each time in a hand that you win." },
      ev: [{ h: 6, who: "cassian", t: "“What did her living room look like?” asks Cassian. He asks that before every auction. “There are 2 chairs at the window,” says Egbert. “Hers is worn.” “And the other one?” “Like new,” says Egbert. “Nobody is allowed to sit there.”" }, { h: 13, who: "henny", t: "Henny has written the 6 sentences on 6 scraps of cloth, and she moves them back and forth between the chips. “It is like with patches,” she says. “Alone each of them is nothing. You have to find out which ones belong next to each other.”" }],
      w: "“No thread hanging out anywhere,” Henny says about the way you play, and bites off her own. At 3 o'clock the 6 scraps are lying there in a row, sewn together with 5 stitches. She reads them once, without a sound. Then she takes off her glasses. “It is only one evening,” she says. “Always the same one.”",
      l: "“One of your hands has come apart at the seam,” says Henny, and bites off her thread. At 3 o'clock the 6 scraps are lying there in a row, sewn together with 5 stitches. She reads them once, without a sound. Then she takes off her glasses. “It is only one evening,” she says. “Always the same one.”" },
    { t: "3 o'clock, in the right order", by: "elin", a: `“Good evening, Admiral,” reads Henny. “Is somebody at the door? No. It was only the wind. Maybe on Sunday.” She waits a moment before she goes on. “Then we will eat it ourselves. Don't eat that.”
This time nobody laughs.
“She bakes a cake,” says Bea, and all of you hear it.
“Every Sunday,” says Egbert. “Before that she calls and asks if I am coming. I say: maybe on Sunday.”
“She calls?” asks Cassian. “I thought that you had inherited him.”
“She lent him to me,” says Egbert. “For 2 weeks, because of her knee. That was in the spring.”`,
      must: { k: "net", n: -25, t: "Do not lose more than 25 chips in this hour." }, aim: { k: "win", n: 2, quiet: 1, flop: 1, t: "When it gets quiet, say something yourself: win 2 hands after the flop in which everybody folds to you." },
      ev: [{ h: 5, who: "elin", t: "“And where does she live?” asks Elin. It is only a question. Egbert does not look at anybody. “It stops there at 6,” he says. “I go by there every week. I always look out of the other window.”" }, { h: 12, who: "egbert", t: "“After such a long time you cannot simply ring the bell,” says Egbert. “What am I supposed to say?” All of you think about it. Henny opens her mouth and closes it again. “Good evening, Admiral,” says the Admiral. Nobody has a better idea." }],
      w: "“You heard when nobody had anything more to say,” says Bea. “What day is it today?” Elin asks Egbert. He does not know. There are 40 calendars in his suitcase, and he has to take one out. He looks for it with his finger, much longer than it takes. The day is printed in red.",
      l: "“You talked when you should have listened,” says Bea, but nobody hears it. “What day is it today?” Elin asks Egbert. He does not know. There are 40 calendars in his suitcase, and he has to take one out. He looks for it with his finger, much longer than it takes. The day is printed in red." }
  ],
  match: { t: "The other window", f: ["duel", 1500, 7], a: `“I cannot do it,” says Egbert at 5 o'clock. “Somebody else has to take him over to her.” He looks at you. “We will play for it. If I win, you carry the cage. If you win, I carry it.” He does not look like somebody who knows which of the 2 he is hoping for.
Henny sews on the button that is missing on his coat. Cassian lifts the hammer, because somebody has to begin. “Good luck,” says Bea. It is not clear to whom.
Egbert takes his first 2 cards, and he holds his breath.
“No. It was only the wind,” says the Admiral.`,
    w: "“Going once,” says Cassian. “Going twice.” He leaves out the end. Egbert breathes out, and it takes so long that you could think that he has been holding his breath since the spring. He takes the suitcase and the cage, gets up, and sits down on the other side of the table. From there you can see the station.",
    l: "“Then you will carry him,” says Egbert. It is supposed to sound relieved. He pushes the cage over to you. “Maybe on Sunday,” says the Admiral, very quietly, and he only looks at Egbert. Egbert pulls the cage back again. “That did not count,” he says. “I was not looking. Once more, please.”" }
});
})(typeof self !== "undefined" ? self : this);
