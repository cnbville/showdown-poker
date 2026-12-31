/* A favor for Gus: he wants to sleep until 7 once in his life, and somebody has to win the first tray for him. What the parts of a favor mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "favorgus", favor: "gus", name: "One night off", shape: "long", hints: 4, f: ["night", 18], lesson: "pre-big-blind",
  line: "Gus wants to do something that he has not done for 17 years: sleep until 7.", skill: "Don't give your blind away",
  how: "Once in every round you pay the big blind, and then you are the last one to speak before the flop. A part of the price is already paid. So when somebody raises from one of the last seats, they often have little and only want what is lying there. Call with more hands than anywhere else, because it costs you less, and raise with your good ones. But do not call with everything: what you have paid is gone, and from now on you have to speak first.",
  who: ["sam", "edda", "nico", "joy", "vesna"],
  people: {
    vesna: { name: "Vesna", he: "she", style: "tag", own: { bold: 1.1, big: 1 }, ploys: { steal: .95 }, next: ["resteal", "barrel", "guard"], temper: .1, who: "44, cleans 6 office buildings a night. At 3 she has her break, and then she sits on the flour bags at the back door.",
      habit: "Vesna raises from the last seats with nearly everything. She wants the blinds, because nobody looks after them.", beat: "When she raises from one of the last seats, don't leave your blind lying around. Call with a decent hand and raise with a good one.", first: "I take away what people leave lying around.", up: "Oh, that was still yours? I only saw it lying there.", down: "If nobody needs it any more.", seen: "An empty bucket. You didn't see that.", ok: "Go right through. You may step on the wet part.",
      face: { skin: "#dba887", hair: ["#3a2a24", "tied"], top: ["#2f6f77", "vee"], age: 1, earring: "#c9d1d6", brow: "up", mouth: "smile", jaw: "wide", back: "#2a2f45" } }
  },
  a: `“May I ask for something?” says Gus. He never does, so everybody puts down their cards. “I would like to have a night off.”
Nobody knows what to say. For 17 years he has gotten up at 3 every night, also at Christmas, also with a fever. “And what are you going to do?” asks Sam. “Dance?”
“Sleep,” says Gus. “Until 7. I have heard that it is nice.”
The 400 rolls are not the problem, he says, the recipe hangs on the wall. The problem is the back door. “At 3 they come in, the people who are awake at night. We play on the flour bags until the shop opens. Whoever is ahead then gets the first tray. My grandfather arranged it that way. Somehow it has always been me, and then I put it in the middle, for everybody.” He turns his cap around in his hands. “But if somebody else wins it, it is gone. So you would have to win it. Just once.”`,
  b: `At 10 past 6 all of you stand in front of his door, with a tray of rolls, and no 2 of them look alike. Vesna rings the bell. Gus opens in his pajamas. There is flour in his beard, even now, and 4 cats are looking out from between his legs.
“I couldn't sleep,” he says. “It was so quiet. So I went for a walk.”
{gussaw?He nods to you. “Thank you for waving,” he says.|He looks at you a little longer than at the others. He knows that you have seen him.} “I have never seen it from outside,” he says then. “It is the only light in the whole street. I did not know that.”
Nobody has ever brought him rolls. He takes one, breaks it open and smells it for a long time.
“Too much salt,” says Gus. He eats 3.`,
  gift: ["A jar", `Gus puts a jar on your table. Something gray is in it, and it is breathing. “Sourdough,” he says. “It is older than the bakery. You have to feed it every evening, flour and water. If you forget it for a week, it is offended. But it doesn't die.”
You ask him whether it has a name.
“Of course not,” says Gus. “It is dough.”
At the door he turns around once more. “Erna,” he says.`],
  parts: [
    { t: "3 o'clock, a handful of flour", by: "edda", a: `The bakery is as warm as a bed. On the wall hangs the recipe, in Gus's handwriting: flour, a handful of salt, water until it is right.
“How much is a handful?” asks Edda. She has brought a letter scale. “It depends on the hand,” says Nico. In the end they take Sam's hand, because nobody has weighed it yet. It is 41 grams.
The dough has to rest for 40 minutes, and at exactly 3 the back door opens. A woman with a bucket comes in and sits down on the second flour bag from the left without looking, the way one sits down at home. “Where is he?” asks Vesna.
“Asleep,” says Joy. Vesna puts her bucket down very quietly.`,
      must: { k: "net", n: -30, t: "Do not lose more than 30 chips in this hour." }, aim: { k: "win", n: 2, pos: "blind", t: "Win 2 hands from the blinds." },
      ev: [{ h: 5, who: "sam", t: "“And when does he drink his coffee?” asks Sam. He has been standing at the machine for a while. “In 17 years nobody has asked that,” says Vesna. “I think that he doesn't.”" }, { h: 12, who: "vesna", t: "“On the 9th floor there is a man who writes letters and tears them up,” says Vesna. “Every evening. I could put them together again.” “And do you?” asks Edda. “I only take away what is lying around,” says Vesna. “I don't read it.” Then she looks at your blind." }],
      w: "“You look after your things,” says Vesna. “Most people pay, and then they forget that it was theirs.” The dough has grown over the edge of the bowl. Edda looks at it as if it had gotten a sum right that she had not given it yet.",
      l: "“You left quite a lot lying around,” says Vesna. “I don't mean that badly. I live on it.” The dough has grown over the edge of the bowl. Edda looks at it as if it had gotten a sum right that she had not given it yet." },
    { t: "4 o'clock, the oven rings", by: "nico", rule: { bomb: [5, 3] }, a: `400 pieces of dough have to become 400 rolls. Joy makes them the way she does everything, quickly and too many. Edda has cut out a template. Nico's rolls all look different. “Every one is a single piece,” he says. “Do you want to buy a loaf from a factory?”
In between you play. And the oven rings, because it wants something every few minutes. Nobody knows what. So all of you jump up in every 5th hand, everybody throws 3 chips into the middle and runs, and when you are back, the first 3 cards already lie on the table.`,
      must: { k: "brake", n: 70, t: "Do not lose more than 70 chips in any single hand." }, aim: { k: "win", n: 1, bomb: 1, t: "Win one of the hands in which the oven has rung." },
      c: { t: "While you are putting a tray on the shelf, you see somebody on the other side of the street. He stands there in the dark, in a coat, and under the coat he is wearing pajamas. He is looking at the window.", o: [
        { l: "Wave to him", mk: "gussaw", r: "You raise your hand, and flour falls out of your sleeve. The man in the coat does not move for a while. Then he waves back, very briefly, like somebody who has been caught. When you look again, there is only the street." },
        { l: "Pretend that you have seen nothing", mk: "gusshh", r: "You turn your back to the window and count rolls. “Is anything the matter?” asks Joy. “No,” you say. When you look again after 40 rolls, he is still standing there. He is not looking at you. He is looking at the light." }] },
      ev: [{ h: 6, who: "joy", t: "“When my boy was small, he wanted to be a baker,” says Joy, and shapes a roll without looking. “Because of the hat.” She puts it on the tray, a little apart from the others." }, { h: 13, who: "vesna", t: "Vesna wipes the table before every deal. “17 years,” she says. “Every night I am nearly ahead, and every night he wins at the end. And then he puts the tray in the middle and says: help yourselves.” She sounds as if that were the worst part of it." }],
      w: "“You run, and you still know which cards you have,” says Nico. “That is a gift. I once forgot a whole car.” The first tray comes out of the oven. The bakery smells so good that even Edda stops talking for a moment.",
      l: "“When it rings, you lose your head,” says Nico. “That is all right. That is how I sell most of my cars.” The first tray comes out of the oven. The bakery smells so good that even Edda stops talking for a moment." },
    { t: "5 o'clock, the first tray", by: "vesna", a: `Outside a bird begins, all alone and much too early. On the table stands the first tray, 40 rolls, and nobody may touch it before 6. Sam has had 3 already. “They were broken,” he says.
Vesna can't keep her eyes off it.
“What do you want with 40 rolls?” Joy asks her.
“That is my business,” says Vesna, and turns red up to her hair. Then she pulls her flour bag closer to the table. For 17 years she has played for this tray, and tonight the man who always wins it is not here.`,
      must: { k: "guard", who: "vesna", n: 0, t: "Do not lose any chips to Vesna in this hour, all hands together." }, aim: { k: "win", n: 2, pos: "late", t: "Do what she does: win 2 hands from the dealer's chair or the one before it." },
      ev: [{ h: 6, who: "edda", t: "“In all, 403,” says Edda, who has counted. “3 too many.” She looks at the recipe. At the very bottom, quite small, it says: 3 for Edda, Sam and Joy." }, { h: 13, who: "sam", t: "“Somebody is walking up and down outside,” says Sam with his mouth full. {gussaw?“Let him,” you say. “He is having a night off.”|You look into your cards. “I don't see anybody,” you say.}" }],
      w: "“I know this,” says Vesna, and looks at your chips. “That is how I do it.” She doesn't sound angry, more like somebody who sees their own coat on another person. “It suits you.” Then she wipes the table one last time, and there are only 2 bags left at it.",
      l: "“You leave them to me, the last seats,” says Vesna. “He never did. He always said: whoever comes last sees the most.” Then she wipes the table one last time, and there are only 2 bags left at it." }
  ],
  match: { t: "10 to 6", f: ["duel", 1200, 7], hints: 3, a: `In 10 minutes the shop opens. Edda is putting up the price list, and she has corrected 2 mistakes on it. Nico is explaining to the first customer through the glass that every roll is one of a kind.
At the back it is quiet. Vesna has taken off her rubber gloves. You have never seen her without them. She pushes the tray into the middle, 1,200 chips to the left and 1,200 to the right.
“He would let me win once if I asked him,” she says. “So I have never asked him.” She shuffles. “With you I don't have to worry about that.”`,
    w: "“Then it's yours,” says Vesna. She says it so quietly that Sam stops chewing. “I only wanted to bring it to him,” she says after a while. “He makes 400 rolls every night. Who has ever brought him one?” Nobody says anything. Even the oven is quiet. Then Joy takes off her apron. “Well?” she says. “Where does he live?”",
    l: "Vesna takes the tray in both arms. She gets as far as the door. Then she comes back and puts it on the table again. “It doesn't count,” she says. “Nobody has won it from me for 17 years who was not Gus. I would like to know if I can do it when somebody really defends it.” She looks at the clock. “We still have 8 minutes.”" }
});
})(typeof self !== "undefined" ? self : this);
