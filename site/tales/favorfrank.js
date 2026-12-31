/* A favor for Frank: 8,060 cups of coffee, none of them paid for and none of them finished. What the parts of a favor mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "favorfrank", favor: "frank", name: "8,060 cups", shape: "job", hints: 4, f: ["night", 16], lesson: "odds-two-and-four", purse: 340, need: 403, step: 50,
  line: "Frank wants to pay for his coffee before the café closes. Gilda never has time for him.", skill: "How often the card comes that you are waiting for",
  how: "Frank had a shop, so he does this in his head. When you are waiting for a card, count the cards that help you. With 2 cards to come you multiply by 4, and with one card to come by 2. Say 9 hearts are still missing: then you get there about 36% of the time on the flop, and 18% after the next card. Now look at what they want from you. A small bet is cheap, so stay. A bet as big as the pot asks you to be right 1 time in 3, and with one card to come you are not. Gilda looks only at the price, too. So ask her for a little when you have a good hand, and for a lot when you have nothing.",
  who: ["frank", "priya", "ivy", "magnus", "gilda"],
  people: {
    gilda: { name: "Gilda", he: "she", style: "station", own: { glue: 1 }, ploys: { price: .95 }, next: ["block", "sheriff", "revenge"], temper: .1, who: "66, has the café across the street. She can carry 5 cups in one hand, and she writes everything down in pencil.",
      habit: "Gilda looks at the price and hardly at her cards. What is cheap she takes, and what is expensive she puts back.", beat: "With a good hand ask for a little, on every street. With nothing ask for a lot.", first: "Anything to drink? No, wait. Today I am sitting. That is strange.", up: "I'll write it down.", down: "Thank you. I'll keep the change.", seen: "And for that you asked so much? In my place you would have gotten breakfast for it.", ok: "You may pay later. I don't say that to everybody.",
      face: { skin: "#e3b295", hair: ["#a9a29a", "knot"], top: ["#7d3f3a", "knit"], glasses: "round", age: 2, jaw: "round", mouth: "smile", cheeks: 1, back: "#22303a" } }
  },
  a: `“Can you keep a secret?” asks Frank. He asks it on the stairs, because upstairs 40 clocks are listening.
“On Saturday the café across the street closes. For 31 years Gilda has brought me a coffee, first to the shop, later up here. At 8 she comes with the cup, at 12 she takes it away again, and every time she says: I'll write it down.” He has worked it out. 8,060 cups at 5 cents each, that makes $403.
In his envelope there are 340. “The rest I would like to win,” says Frank, “at the table where I drank them. But I play 3 hands an evening. At that speed I will be 90.”`,
  b: `On Monday at 8 the bell rings twice. Gilda is standing on the stairs, without an apron, and does not know where to put her hands. “I was just passing by,” she says.
Frank puts a cup in front of her. He has bought a machine, and it took him the whole Sunday. The coffee is as black as a shoe. Gilda takes a very small sip. “What do I owe you?” she asks.
“I'll write it down,” says Frank. He has a new book for it, linen, 400 pages.
At 12 Magnus clears the table. Her cup is still half full. “She didn't like it,” says Priya.
“Yes, she did,” says Frank.`,
  gift: ["The cup with the ring", `Frank puts a white cup on your kitchen table. On the inside it has a brown ring, exactly halfway up, and no soap in the world gets it off.
“That is how far I always got,” he says. “Now I have to drink them up. She stands next to me until I do.” It does not sound as if he minds.
“Fill it up to the ring,” he says at the door, “and then leave it for a while. That way it looks as if you still had time.”`],
  parts: [
    { t: "At 8 and at 12", by: "frank", who: ["frank", "priya", "ivy", "magnus", "+solid"], a: `At 8 the bell rings twice. Gilda comes up with the cup and puts it down in front of Frank, the handle toward his right hand. “I'll write it down,” she says.
Frank opens his mouth. In his cardigan the envelope rustles. “It is raining,” he says.
“It isn't,” says Gilda and goes.
Everybody looks at Frank. “At 12 I'll tell her,” he says and takes a sip, a very small one. Then he leans over to you. “When she comes in again, I would like us to be ahead. I don't want her to think that I need the money.”`,
      aim: { k: "marks", at: [12], t: "At 12 Gilda comes back. After hand 12 you have more chips than at the start." },
      ev: [{ h: 5, who: "ivy", t: "“11 sips,” Ivy whispers to you. “That is how he makes it last until 12. And 5 of them are only for show, he doesn't even open his mouth.” She sees everything coming, but that one she has never understood." }, { h: 12, who: "frank", t: "The bell rings twice. Gilda looks into the cup. It is half full and cold, as on every evening. “Was it all right?” she asks. “Very good,” says Frank. She waits a moment. He waits, too. Then she takes the cup and goes." }],
      w: "“And? Did you tell her?” asks Magnus. Frank shakes his head. “But she saw your chips,” he says to you. “She raised one eyebrow. She doesn't do that for everybody.” Then he stands at the window in his slippers for a long time, until the light goes out across the street.",
      l: "“And? Did you tell her?” asks Magnus. Frank shakes his head. “It wasn't the right moment,” he says. “You were looking at your chips like me at my knees in the morning.” Then he stands at the window in his slippers for a long time, until the light goes out across the street." },
    { t: "Everybody pays", by: "gilda", who: ["frank", "+callers", "+callers", "+wild"], a: `On Friday the café is full. Everybody who ever had something written down has come to pay. A man in a good coat owes her 2 hot chocolates, from the time when he was 9. A violinist pays for 40 soups. Gilda crosses them out, one after the other, with a very short pencil.
Then Frank stands in front of her with his envelope.
“Not now, Frank,” says Gilda. “You can see that I'm busy.”
He lets 4 people go ahead of him, and then a dog. “Not now, Frank.” Behind him there is nobody left.`,
      c: { t: "Nobody wants to go home, so they play cards. Where do you sit down?", o: [
        { l: "At the window, with the people who have paid", d: "Every chip counts once", mul: 1, r: "They are as light as balloons. “Since 7 o'clock I haven't owed anybody anything,” says the violinist. He raises without looking at his cards, and he smiles at everybody." },
        { l: "In the kitchen, with the bakers from next door", d: "You sit down with 100 chips, and every one counts twice", mul: 2, rule: { mine: 100 }, who: ["frank", "+solid", "+rocks", "+solid"], r: "The bakers have to get up at 2, so they have no time for nonsense. They play fast and hardly talk. There is flour on the cards, and after a while on Frank, too." }] },
      aim: { k: "cost", n: 4, t: "Tonight everything gets settled, and nothing is given away: your mistakes cost you no more than 4 chips in all." },
      ev: [{ h: 6, who: "gilda", t: "“He doesn't like it,” says Gilda. She shows you Frank's cup. On the inside it has a brown ring, exactly halfway up. “That is how far he gets. In 31 years he has never finished one. He is only too polite to say so.”" }, { h: 13, who: "frank", t: "“She took money from the man with the hot chocolate,” says Frank. “And from the violinist. She even took some from the dog.” He turns the envelope around in his hands. “Only not from me. Have I done something wrong?”" }],
      w: "“You don't give anything away,” says Gilda. “I would have gone broke with you.” She leafs through her book. Every line in it is crossed out, page after page. Only one name is left, and it fills 31 pages. She looks at it for a while. Then she closes the book, very gently, and puts it back under the counter.",
      l: "“You give a lot away,” says Gilda. “I like that. I am the same.” She leafs through her book. Every line in it is crossed out, page after page. Only one name is left, and it fills 31 pages. She looks at it for a while. Then she closes the book, very gently, and puts it back under the counter." },
    { t: "The last cup", by: "gilda", a: `On Saturday Gilda takes down the sign. At 8 the bell rings twice. At the end of the row there has always been a pair of slippers for her, and in all those years she has worn them for 4 minutes a day.
She puts the cup down in front of Frank. “The last one,” she says. Then she does something that she has never done before. She pulls out a chair and sits down.
“I have only ever seen you from behind,” says Gilda. “I would like to know what you look like when you play.” Magnus deals her in. His hands are not quite steady.`,
      c: { t: "“She took money from everybody,” Frank whispers. “Only not from me. Do you know why?”", o: [
        { l: "“She thinks that you don't like her coffee”", mk: "franktell", r: "“The coffee?” whispers Frank. “It is the best one in town! But when the cup is empty, she takes it with her. And then nobody comes at 12.” He looks into the cup for a long time. Nobody has ever heard him say so much in one go." },
        { l: "“Ask her, she is sitting right there”", mk: "frankask", r: "“I have wanted to do that for 31 years,” whispers Frank. He takes a sip, a very small one. “It is the best coffee in town. But when the cup is empty, she takes it with her. And then nobody comes at 12. So I am in no hurry.”" }] },
      aim: { k: "win", n: 1, calls: 2, t: "Stay when somebody asks for more: call on 2 streets after the flop, and win that hand." },
      ev: [{ h: 7, who: "gilda", t: "“When he has 2 aces, he puts the spoon into the cup,” says Gilda. It gets very quiet. “Always?” asks Ivy. “Always. I can hear it from the stairs.” Frank takes the spoon out again. “I have never told anybody,” says Gilda." }, { h: 13, who: "frank", t: "“Tell me,” says Frank, “since when has there been no caffeine in it?” “For 9 years,” says Gilda. “Because of your doctor.” Frank nods slowly. “I noticed it. I have been sleeping so well.”" }],
      w: "At 12 the bell does not ring. Gilda gets up anyway, because it is 12, and reaches for the cup. It is still half full. She looks at Frank, and Frank looks at the envelope. “Twice they wanted money from you, and you stayed,” she says to you. “That is how I like my guests.”",
      l: "At 12 the bell does not ring. Gilda gets up anyway, because it is 12, and reaches for the cup. It is still half full. She looks at Frank, and Frank looks at the envelope. “As soon as somebody names a price, you get up,” she says to you. “My best guests were always the ones who stayed.”" }
  ],
  match: { t: "The open tab", f: ["duel", 1000, 7], hints: 3, a: `Frank puts the money on the table in rows, as in a shop. It is $403. Gilda does not touch it.
“I don't want it,” she says.
“But it is yours.”
“When people have paid, they don't have to come back!” says Gilda. It is so loud that one of the clocks stops for a moment. “Yesterday 60 of them paid, and all 60 said: take care.” She takes the pencil from behind her ear and points it at you. “We play for it. If you win, I'll cross him out. If I win, it stays open.”
You look at Frank. For the first time you cannot tell from his face what he is hoping for.`,
    w: "Gilda crosses out the last line, and the pencil breaks. “So,” she says. “That was it.” She reaches for the cup. But Frank is faster. He drinks it up, at 12 at night, in one go. “One more, please,” he says. “I'm closed, Frank.” “I know,” says Frank. “The next one I'll make for you. Monday, at 8.”",
    l: "“It stays open,” says Gilda and puts the pencil back behind her ear. She looks very pleased. Frank does, too, for about a minute. Then he clears his throat. “I had a shop,” he says. “I can't sleep like this.” He gives you the cards. “Once more, please.”" }
});
})(typeof self !== "undefined" ? self : this);
