/* A favor for Otis: one night in the middle of the river, a place under the bridge, and a catfish that is older than both of them. What the parts of a favor mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "favorotis", favor: "otis", air: "lake", name: "The place under the bridge", shape: "long", hints: 4, f: ["night", 16], lesson: "odds-implied",
  line: "Otis stands at your door with wet boots, and he says nothing. With him you have to wait for that.", skill: "Pay little to wait, and take a lot when it bites",
  how: "Waiting is not free. Every card costs something, and most of the time nothing comes. It is worth it when 3 things fit together: the price is small, what you are waiting for is so big that nobody can beat it, and the other one still has enough chips and cannot let go. With a small pair you see 3 of a kind on the flop about 1 time in 8 or 9. So this one time has to pay for all the others. Hinnerk is the right person for that. He has never let go of anything that was once on his line.",
  who: ["lou", "rita", "walt", "otis", "hinnerk"],
  people: {
    hinnerk: { name: "Hinnerk", he: "he", style: "station", own: { glue: 1.3 }, ploys: { sheriff: .95 }, next: ["delay", "revenge", "lead"], temper: 0, who: "69, fishes on the other bank. He rows standing up, he says about 9 words a day, and he has a hook as big as a hand.",
      habit: "Hinnerk does not let go. What he has on his line he holds until the end.", beat: "Do not try to scare him. Come along for little, and when you have something big, ask for a lot.", first: "Hm.", up: "Strong line you have there.", down: "Got you.", seen: "There was nothing on that hook.", ok: "You may sit on my side. On the right.",
      face: { skin: "#c98f6c", hair: ["#d8d4c8", "beanie", "#24384f"], top: ["#4a5a4a", "roll"], beard: "full", age: 1, jaw: "wide", brow: "down", mouth: "flat", back: "#1c2a30" } }
  },
  a: `It takes half a pot of tea until Otis begins. “Once a year we play for the place under the bridge,” he says. “Hinnerk from the other bank and I. In the middle of the river, from 1 o'clock until it gets light. Whoever wins may fish there for a year.”
Under the bridge lives the Mayor. He is a catfish, as long as a sofa, and older than the 2 of them. Otis has been sitting there for 22 years. “He has never bitten,” he says.
But this year Hinnerk has bought a new hook. It is as big as a hand. “He wants to pull him out,” says Otis and looks into his cup. “And I always wait too long. You know how I play.”`,
  b: `At night there is only one boat under the bridge now, with 2 men and 2 rods in it. Sometimes somebody from the fishing club rows past and asks about the Mayor.
“He is clever,” says Otis.
“Very clever,” says Hinnerk. Both of them shake their heads. They have had 22 years to practice that.
At 10 something big comes up next to the boat, on the right side, and they tell him what has happened today. “With 2 of us it goes faster,” says Otis in the bar. Then he thinks about it for a while. “No,” he says. “It takes longer.”`,
  gift: ["The hook", `Otis puts something heavy on your table, wrapped in a cloth. It is the hook. The price tag is still on it. “From both of us,” he says. “We don't need it.”
Then he looks in his jacket for a long time and takes out a rolled up line, with a small piece of lead on it and nothing else. “And this is for when you can't sleep,” he says. “You only have to hold it.”
The hook hangs in your kitchen now, next to the stove. It can hold 4 dish towels at once.`],
  parts: [
    { t: "1 o'clock, 6 crates", by: "otis", a: `In the middle of the river lies an old landing stage that a flood has left there. On it stand a table, a lamp and 6 crates. Walt has closed the bar for this. Rita has brought her trumpet, in case there is fog. Lou was already green when the boat was still tied up.
From the other side comes Hinnerk. He rows standing up, and he does not need a light. He looks at you for a long time. “You have brought somebody,” he says to Otis. For the next hour that is all.`,
      must: { k: "brake", n: 25, t: "Nobody pulls you into the water: no single hand costs you more than 25 chips." }, aim: { k: "few", n: 4, t: "Sit still like the 2 of them: call or raise before the flop in no more than 4 hands, and do not lose any chips." },
      ev: [{ h: 5, who: "lou", t: "“How long does this go on?” asks Lou. “Until it gets light,” says Otis. “And when does it get light?” Otis looks at the sky, then at the water, then at Lou. “When it is over,” he says." }, { h: 11, who: "rita", t: "Something heavy goes past under the boards. The lamp swings, and there is no wind at all. Otis and Hinnerk lift their heads at the same moment. Then each of them acts as if he had not noticed anything." }],
      w: "“You can sit,” says Otis. For him that is a speech. On the other side of the table Hinnerk pours something hot out of a can. He looks at your chips, and then he pours some for you, too.",
      l: "“You are fishing in 6 places at once,” says Otis. “Then the water gets cloudy.” On the other side of the table Hinnerk pours something hot out of a can. He looks at your chips, and then he pours some for you, too." },
    { t: "2 o'clock, fog", by: "otis", a: `The fog is so thick that you can only see 3 of the others. Every 10 minutes Rita blows her trumpet into it, so that no ship runs into you. There are no ships on this river.
Otis has put out his rod and holds it between his knees while he plays. Now he pulls the line out of the water to see whether everything is right, and in the light of the lamp you see the end of it. There is a small piece of lead on it. There is no hook.
Otis sees that you have seen it. He does not move.`,
      c: { t: "Hinnerk is just counting his chips. The trumpet is still ringing in your ears.", o: [
        { l: "Ask him why, very quietly", mk: "otisask", r: "“If there is a hook on it, he could bite,” whispers Otis, as if you had asked something silly. “I only sit there. He comes at 10, every evening. Then I tell him what has happened. In 22 years he has not interrupted me once.”" },
        { l: "Say nothing, and look at your cards", mk: "otishush", r: "Otis lets the line back into the water. It takes 3 hands until he says something, and it could also have been the river. “He comes at 10, every evening. Then I tell him what has happened. In 22 years he has not interrupted me once.”" }] },
      must: { k: "net", n: -15, t: "Do not lose more than 15 chips in this hour." }, aim: { k: "win", n: 1, pot: 60, t: "Wait until something big bites: win a pot of 60 chips or more." },
      ev: [{ h: 5, who: "walt", t: "“22 years,” says Walt and shakes his head. “And you can't get him out.” “He is clever,” says Otis. “He is the cleverest fish that I know,” says Hinnerk out of the fog. Everybody is silent for a while. That was a whole sentence." }, { h: 12, who: "lou", t: "Lou is not green any more. He is gray now, and he is holding on to the table with both hands. “Are we moving?” he asks. “No,” say 4 voices. “Something is moving,” says Lou." }],
      quiz: [{ h: 8, who: "otis", t: "“You have 2 small cards of the same rank,” says Otis. “Somebody raises. When is it worth waiting for the 3rd one?”", o: [["When it is cheap and both of us have a lot of chips", 1, "“Yes,” says Otis. “A small worm and a big river.”"], ["Always, because 3 of a kind is so strong", 0, "“It comes 1 time in 8,” says Otis. “The other 7 times you have fed the fish.”"], ["When the other one has hardly any chips left", 0, "“Then you sit there half the night for a sardine,” says Otis."]] }],
      w: "Toward 3 the fog gets thinner, and one after the other comes back: first Rita's trumpet, then Rita. “You had something on the line,” says Hinnerk to you. He nods, very slowly. You are not sure whether that is a good sign.",
      l: "Toward 3 the fog gets thinner, and one after the other comes back: first Rita's trumpet, then Rita. “You have fed them well,” says Hinnerk to you. He nods, very slowly. You are not sure whether he means the fish." },
    { t: "4 o'clock, the hook", by: "hinnerk", a: `Hinnerk takes something out of his jacket and unwraps it. It is the hook. It is as big as a hand, and it shines so much that everybody has the lamp on their face. Rita moves her trumpet a little farther away from it.
Otis looks at it the way other people look at a dentist.
“When it gets light, 2 of us play for the place,” says Hinnerk. Then he looks at you. “Not him. He waits until there is frost on him. You.” That was 3 sentences and a half. He drinks something hot to recover.`,
      must: { k: "ahead", of: ["hinnerk"], n: 1, t: "Win more chips in this hour than Hinnerk." }, aim: { k: "win", n: 1, lost: ["hinnerk", 15], t: "He does not let go: win a hand in which Hinnerk loses 15 chips or more." },
      ev: [{ h: 6, who: "walt", t: "A small tag with a price on it hangs from the hook. “You haven't used it yet?” asks Walt. “Not yet,” says Hinnerk and turns the tag around. There is a price on that side, too." }, { h: 12, who: "otis", t: "“What do you do with a fish like that,” asks Otis, “when you have him?” Hinnerk thinks about it for so long that the last of the fog goes away. “You show him to people,” he says in the end. He says it like something that he has learned by heart." }],
      w: "“Hm,” says Hinnerk. He looks at his chips, and then he looks at yours. It is a friendly “hm”. Behind the bridge the sky gets a thin gray edge. Lou sees the shore and says its name.",
      l: "“Hm,” says Hinnerk. He looks at your chips, and then he looks at his. It is not a happy “hm”. Behind the bridge the sky gets a thin gray edge. Lou sees the shore and says its name." }
  ],
  match: { t: "When it gets light", f: ["duel", 1000, 7], hints: 3, a: `The first train goes over the bridge, and the water turns pink. The others have pulled their crates back.
Hinnerk pushes the hook into the middle of the table. “If you win, the place is his,” he says. “Then Otis can pull him out, after all that time.” He does not look at anybody. “But he should be careful. The Mayor doesn't see well any more, on the left. If you come from the left, he gets a fright.”
You look at him.
“When you pull him out, I mean,” says Hinnerk quickly.`,
    w: "“Then it is Otis's place,” says Hinnerk, and his voice is not quite right. “Tell him about the left side.” “I know,” says Otis. “I have been sitting on the right for 9 years.” The river runs past as if it had not heard anything. “You have no hook on it,” says Hinnerk slowly. “No,” says Otis. “And you?” “I only wanted to win,” says Hinnerk, “so that you don't get him.”",
    l: "“One more year,” says Hinnerk. But he does not take the hook. He looks at Otis, who is looking into the water, on the right side. He looks at him for a long time. Then he pushes all the chips back into the middle. “It isn't quite light yet,” he says. “There is time for another one.”" }
});
})(typeof self !== "undefined" ? self : this);
