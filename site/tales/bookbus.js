/* The Book Bus, a stop without a card: 3,000 books are stuck in the mud, and somebody has worked out that there are 624 left for her. What the parts of a place mean is written in js/places.js.
   It is about what is left: the fewer pots are behind you, the sooner one good hand is good enough. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "bookbus", extra: 1, name: "The Book Bus", at: "in the book bus", color: "#d3a02a", color2: "#3b66a8", shape: "run", after: 10, mid: 4, hints: 5, eyes: .8, f: ["night", 18], lesson: "rt-you-raised-last", times: 4,
  line: "3,000 books are stuck in the mud, and somebody who loves to read has not started a single one for 2 years.", skill: "Count what is left",
  how: "Somebody raises, you raise again, and they call. Now a lot lies in the middle, and not much is left behind it. So count: what you have left, divided by the pot. When 18 pots are behind you, one good pair is worth 1 or 2 bets. When it is only 4, one good pair is often good enough for all your chips. Whoever keeps waiting for the perfect hand then waits for too long. And your first bet can be small, a third of the pot is enough. Bet it when a king or an ace lies there and nothing fits together. When the cards lie close together or are of one suit, rather check, with good hands, too.",
  why: "The bus only comes on Thursdays, and it takes its time. So do the people who wait for it.", done: "624 times 12 makes 7,488",
  chair: ["A library card", `“You don't have one yet,” says Tjark on the last morning and gives you a small card. Your name is on it, in very big letters. He has been practicing for 3 evenings, and Asta has been sitting next to him. One of the letters is the wrong way around.
“Is it right?” he asks.
You look at it for a long time. “It is exactly right,” you say.
Then he shows you his answer to the county. IT WAS RAINING, it says there.
“They wanted 5 sentences,” you say.
“That is the first one,” says Tjark. “I am still at the beginning.”`],
  who: ["tjark", "eike", "geeske", "finja", "asta"],
  people: {
    tjark: { name: "Tjark", he: "he", style: "station", own: {}, ploys: { actor: .85 }, next: ["stab", "scale", "delay"], temper: 0, who: "58, drives the book bus. He knows 3,000 books by their weight, their smell and what people say about them.",
      habit: "Tjark stays in with a lot of hands, because he wants everybody to have a nice evening.", beat: "Don't bluff him. When you have something good, let him pay for it, and be friendly about it.", first: "Come in, it is dry in here. You can keep your boots on. The mud is here already.", up: "That one suits you. I saw it right away.", down: "People say that it was a good one.", seen: "There was nothing in it? But the cover was so pretty!", ok: "For you I go all the way to the back of the shelf.",
      face: { skin: "#d7a684", hair: ["#6b6a66", "cap"], hat: "#2f4a6b", top: ["#2f4a6b", "jacket"], stubble: 1, age: 1, mouth: "smile", back: "#3b4440" } },
    eike: { name: "Eike", he: "he", style: "lag", own: { bold: 1.05 }, ploys: { suits: .85 }, next: ["rush", "price", "resteal"], temper: .1, who: "19, looks after Geeske's cows. He is good with numbers, and he has never finished a book.",
      habit: "Eike starts a lot of hands, and he bets fast, before the cows get impatient.", beat: "Wait for one good pair, and then let him bet.", first: "Which page are you on?", up: "I had to go anyway.", down: "So that is what it looks like after page 40!", seen: "That was only the cover?", ok: "I have named a calf after you. It is the one that always looks at the trains.",
      face: { skin: "#f0cfae", hair: ["#e0b860", "messy"], top: ["#5b7d4a", "check"], cheeks: 1, mouth: "grin", brow: "up", back: "#3b4440" } },
    geeske: { name: "Geeske", he: "she", style: "station", own: { glue: 1.1 }, ploys: { sheriff: .85 }, next: ["semi", "scare", "stab"], temper: .1, who: "47, has 14 cows, a tractor and no patience at all.",
      habit: "Geeske wants to know how it ends. For that she stays in, even when she has nearly nothing.", beat: "Never bluff her. Bet on every street when you have something, she comes along to the last page.", first: "And? Does it turn out well?", up: "I could have told you that before.", down: "You see. It turned out well.", seen: "And for THAT I stayed awake?", ok: "You may drive the tractor. As soon as it works again.",
      face: { skin: "#e2a988", hair: ["#8c4a2a", "tied"], top: ["#c9542f", "jacket"], cheeks: 1, jaw: "wide", mouth: "flat", back: "#3b4440" } },
    finja: { name: "Finja", he: "she", style: "tag", own: {}, ploys: { advert: .85 }, next: ["small", "thin", "delay"], temper: .1, who: "33, comes every Thursday, in any weather, and always stands in front of the same shelf.",
      habit: "Finja plays well, and she looks up after every hand to see what the others think of it.", beat: "Play your own hand, and don't let her distract you. When she bets for the 2nd time, she means it.", first: "Have you read anything good lately? Something blue, maybe?", up: "The beginning was weak, I know.", down: "Did you like it? Really?", seen: "That was only the first draft!", ok: "You are in my next one. On page 3, with a suitcase.",
      face: { skin: "#c58a63", hair: ["#31211b", "fringe"], glasses: "round", top: ["#3b66a8", "knit"], mouth: "flat", brow: "up", back: "#3b4440" } },
    asta: { name: "Asta", he: "she", style: "rock", own: {}, ploys: { score: .9 }, next: ["guard", "thin", "early"], temper: 0, who: "81, was a teacher for 40 years. She has worked out how many books she still has time for.",
      habit: "Asta waits for the right hand, and at any time she can tell you how many chips she has left.", beat: "Take the small pots while she is waiting. When she does play, believe her.", first: "How many pages do you read in an hour? I am only asking.", up: "That was the wrong one. I knew it.", down: "It pays to wait. Sometimes.", seen: "I had given you a better grade than that!", ok: "If I had 625, I would give you one of them.",
      face: { skin: "#f3d6c0", hair: ["#eceae6", "crop"], glasses: "half", top: ["#6a4a78", "cardigan"], age: 2, mouth: "flat", earring: "#c9c4b8", back: "#3b4440" } }
  },
  a: `Right beside the tracks stands a yellow bus, up to its axles in the mud. BOOK BUS, it says on the side. THURSDAYS.
“There is no card here,” says the conductor. “I have looked. 3,000 books, and in every one of them there was something. A leaf, a ticket, a photo of somebody's dog. But no card.” She thinks about it. “It took me 4 years.”
A man with a cap opens the door from the inside. He looks at you for a moment. Then he walks along the shelf, weighs a book in his hand, smells it and gives it to you.
“This one,” he says.
“What is it about?”
“People say that it is good,” says the man.`,
  b: `Geeske pulls the bus out of the mud. It takes 4 minutes. The 14 cows run behind it as far as the last gate.
“And?” asks the conductor. “Did you find a card?”
“No,” you say. “But the blue one has a last page now.”
She has already lifted her whistle to her mouth, and now she lowers it again. “Does he take the ferry?” she asks.
You look at her. “Number 31,” you say.
The conductor turns red, right down to her collar. “I was looking for the card,” she says. “It was raining so hard that I took one along. And then I couldn't stop.” She clears her throat. “In the middle it is a little long.”
“He takes it,” you say.
“Good,” says the conductor and whistles.`,
  parts: [
    { t: "3,000 books in the mud", by: "tjark", who: ["tjark", "eike", "geeske", "finja", "+callers"], a: `It has been raining for 3 weeks. The bus has sunk in, and it won't get out by itself. Geeske lives across the road, and she has a tractor.
“Broken,” she says and looks at the shelves. “It can take a few days.”
Whoever wants a book has to come through the mud, and whoever is inside stays there because of the rain. So Tjark unfolds a table. He never asks what somebody would like to read. He looks at people, and then he goes and gets it.
“In 20 years he has never been wrong,” says Eike. “Except with me.”`,
      c: { t: "“And you?” asks Tjark. “Do you read a lot?”", o: [
        { l: "“All the time”", mk: "bookmuch", r: "“I can see that,” says Tjark. “You hold it like a sandwich.” He looks at your hands and at the book, and for a moment he looks as if he was hungry." },
        { l: "“Only timetables”", mk: "booktime", r: "“Those are good, too,” says Tjark. “In the end everybody arrives.” He thinks about it. “People say,” he adds." }] },
      must: { k: "stack", n: 190, t: "Have 190 chips or more when Tjark turns off the light." }, aim: { k: "win", n: 1, pot: 50, t: "Win a pot of 50 chips or more." },
      ev: [{ h: 5, who: "geeske", t: "“I know every book in here,” says Geeske. “You have read all of them?” you ask. “The important part,” says Geeske." }, { h: 12, who: "finja", t: "Finja pulls a thin blue book out of the shelf and puts it back. Then she pulls it out again, just so far that it sticks out a little. “So that people can find it,” she says when she notices that you are looking." }],
      w: "“You still have something left,” says Tjark. “In this weather that is a lot.” Geeske goes home across the road. Her tractor is standing in the yard, under a roof, and it looks very healthy. In the night you wake up. A small light is moving along the shelves, very slowly, from the left to the right.",
      l: "“It is getting less,” says Tjark with a look at your chips. “That is the weather.” Geeske goes home across the road. Her tractor is standing in the yard, under a roof, and it looks very healthy. In the night you wake up. A small light is moving along the shelves, very slowly, from the left to the right." },
    { t: "624", by: "asta", a: `An old woman in rubber boots comes along the road, and everybody makes room for her. She walks along the shelves from A to Z. She touches every single book. Then she goes back to the door, without one.
“My mother got to be 93,” she says, because you look as if you wanted to know. “I am 81. That leaves 12 years. 52 weeks, one book a week. 624.” She looks back at the 3,000 books. “So it has to be the right one.”
“When did you last take one along?” you ask.
“2 years ago,” says Asta. “It was 728 then.”`,
      must: { k: "stack", n: 200, t: "Have 200 chips or more when Tjark turns off the light." }, aim: { k: "quiz", n: 2, t: "Asta asks you 3 times what is left and what it is worth. Be right 2 times." },
      quiz: [
        { h: 4, who: "asta", t: "“There are 20 chips in the middle, and you have 80 left,” says Asta. “How many pots are behind you?”", o: [["4 pots", 1, "“4,” says Asta. “80 divided by 20. When there is so little left, one good pair is often good enough. You won't get many more chances.” She stops. “With chips,” she says."], ["8 pots", 0, "“80 divided by 20 is 4,” says Asta. “You have counted in more than you have. Everybody likes to do that.”"], ["60 pots", 0, "“You have subtracted,” says Asta. “You have to divide. 80 by 20, that is 4. It sounds like less, but it is the truth.”"]] },
        { h: 9, who: "asta", t: "“Only 10 chips in the middle, and you have 180 left,” says Asta. “And you have one good pair. What is it worth?”", o: [["1 or 2 bets", 1, "“Correct,” says Asta. “18 pots are behind you. When there is so much left, one pair is not a reason to give away all of it.”"], ["All your chips", 0, "“For 10 chips?” asks Asta. “18 pots are behind you. Whoever pays you all of that has more than one pair. 1 or 2 bets, not more.”"], ["Nothing at all", 0, "“Now you are too strict,” says Asta. “It is a good pair! It is worth 1 or 2 bets. Only with 18 pots behind you it is not worth everything.”"]] },
        { h: 14, who: "asta", t: "“You have raised again before the flop, and somebody has called,” says Asta. “42 in the middle. A king lies there, and nothing else that fits together. How much do you bet first?”", o: [["14", 1, "“A third is enough,” says Asta. “The king fits your story better than theirs. And there is so little left that everything gets into the middle all the same.”"], ["84", 0, "“Why are you shouting?” asks Asta. “With 14 the same people go away, and it costs you a lot less when somebody stays.”"], ["Nothing, I wait", 0, "“For what?” asks Asta. “This king is the best thing that can happen to you. 14 are enough, a third of the pot.” Then she looks at the shelf for a while."]] }],
      ev: [{ h: 6, who: "tjark", t: "“She used to take 2 a week,” says Tjark quietly. “When she brought one back, there was a dried leaf at the best page. I have kept all of the leaves.”" }, { h: 12, who: "eike", t: "“728 minus 624,” says Eike. “That is 104.” “I know that,” says Asta. “So you have been waiting for 104 books,” says Eike. He only wanted to help. It gets so quiet that you can hear the rain change its mind." }],
      w: "“You know what you have left,” says Asta to you. At the door she stops again. “The blue one there,” she says. “Is it any good?” Finja drops all of her chips. “47 people have taken it along,” says Tjark proudly. Asta pulls it out, holds it for a while and puts it back. “47 people are not a reason,” she says and goes out into the rain.",
      l: "“You have to count before it is gone,” says Asta to you, “and not after that.” At the door she stops again. “The blue one there,” she says. “Is it any good?” Finja drops all of her chips. “47 people have taken it along,” says Tjark proudly. Asta pulls it out, holds it for a while and puts it back. “47 people are not a reason,” she says and goes out into the rain." },
    { t: "Borrowed 47 times", by: "finja", a: `In every book there is a small card, and whoever takes it along writes their name on it. The card in the blue one is full on both sides.
You read it, because it is raining. Anna. Bella. Clara. Dora. 47 names, and nearly all of them make the same small loop at the end.
ONE SUITCASE, it says on the cover. Where the name of the writer should be, there is a sticker of the library.
“A popular book,” you say.
Finja has turned red. “Is it?” she asks. “I wouldn't know. I have only heard that it is a little long in the middle.”`,
      must: { k: "stack", n: 215, t: "Have 215 chips or more when Tjark turns off the light." }, aim: { k: "image", t: "First they have to see something good from you. After that they take your word for it: win a hand because everybody folds." },
      ev: [{ h: 5, who: "geeske", t: "“I know the blue one,” says Geeske. “The last page is missing.” Everybody looks at her. “I noticed it,” says Geeske. “By accident.”" }, { h: 12, who: "finja", t: "“What if somebody wrote a book, and nobody read it?” asks Finja. “Just as an example.” “Then it isn't written yet,” says Asta. “Then it is only printed.” Finja looks at her cards for so long that Eike asks if she is asleep." }],
      w: "“People just give it to you,” says Finja with a look at your chips. “How do you do that?” When everybody is gone, you put the card with the 47 names next to the sheet on which Finja has written down her chips. It is the same loop. You put the card back into the book, because it is none of your business. But you pull the book out a little, so that people can find it.",
      l: "“It is hard to get something out of people,” says Finja. “I know how that is.” When everybody is gone, you put the card with the 47 names next to the sheet on which Finja has written down her chips. It is the same loop. You put the card back into the book, because it is none of your business. But you pull the book out a little, so that people can find it." },
    { t: "Page 40", by: "eike", a: `“I always get as far as page 40,” says Eike. “Then I have to go and milk. And when I come back, I don't know who all these people are any more.”
Tjark has tried everything with him. Thick ones, thin ones, one about cows. He has it all in his head: 61 books, and always page 40.
“Then you know 61 beginnings,” says Asta.
“2,440 pages,” says Eike. “That would have been 8 whole ones.” He looks at the shelf as if somebody had taken something away from him.
“You just have to go on,” says Geeske. She says it very quickly.`,
      must: { k: "net", n: -15, t: "Do not lose more than 15 chips tonight." }, aim: { k: "win", n: 1, bets: 2, t: "Don't stop at page 40: bet or raise on 2 streets after the flop, and win the hand." },
      ev: [{ h: 5, who: "tjark", t: "“How do you know what is in all of them?” you ask. “People tell me when they bring them back,” says Tjark. “Everybody tells it differently. Of this one I know 4 completely different versions.” He pats a thick one. “I like all 4 of them.”" }, { h: 12, who: "geeske", t: "“The tractor needs a part,” says Geeske. “Which one?” asks Eike. He washes that tractor every Saturday. “A small one,” says Geeske." }],
      w: "“You went on, and nothing bad happened,” says Eike to you. “I have to think about that.” In the night the light is there again. This time you get up. At the very back, on a crate, sits Geeske in her raincoat, with a flashlight between her teeth. Next to her there is a pile of books as high as she is. She sees you, and she turns the light off, as if that would help.",
      l: "“With you it stops at page 40, too,” says Eike to you. “I find that comforting.” In the night the light is there again. This time you get up. At the very back, on a crate, sits Geeske in her raincoat, with a flashlight between her teeth. Next to her there is a pile of books as high as she is. She sees you, and she turns the light off, as if that would help." },
    { t: "Only the last page", by: "geeske", a: `“Only the last page,” whispers Geeske. “I want to know if it turns out well. If it does, I can sleep.”
“And everything before it?”
“That is only the way there,” she says.
She does 300 every night. 1,200 are done, and 1,800 are left. “6 more nights,” says Geeske, “and then the tractor is all right again.” Only now does she notice what she has said.
You look across the road. The tractor is standing in the moonlight. The key is in it.
“And?” you ask. “Do they turn out well?”
“820 of them,” says Geeske. “That is more than I thought.”`,
      must: { k: "stack", n: 250, t: "Have 250 chips or more when Tjark turns off the light." }, aim: { k: "win", n: 1, show: 1, t: "Look at how it ends: win a hand with open cards." },
      ev: [{ h: 5, who: "asta", t: "Geeske has told everybody about her last pages, but not about the tractor. “820 out of 1,200,” says Asta slowly. “And out of my 624, how many would that be?” “426,” says Eike at once. “426 would turn out well,” says Asta. She doesn't seem to think that this is bad." }, { h: 12, who: "finja", t: "“And the blue one?” asks Finja, as if it was about the weather. “The page is MISSING,” says Geeske. “I looked for it for half of a night. I can't sleep because of that book!” Finja looks very unhappy, and also a little happy." }],
      w: "“You didn't see any tractor,” says Geeske to you at the door. Later Tjark sits down next to you. He pulls an envelope out of his jacket. It is soft at the corners, because he has been carrying it around for a long time. “From the county,” he says. “I don't have my glasses with me. Could you?” You have never seen him with glasses.",
      l: "“It didn't turn out well for you,” says Geeske at the door, “and you didn't see any tractor.” Later Tjark sits down next to you. He pulls an envelope out of his jacket. It is soft at the corners, because he has been carrying it around for a long time. “From the county,” he says. “I don't have my glasses with me. Could you?” You have never seen him with glasses." },
    { t: "5 sentences", by: "tjark", a: `The letter is 3 weeks old, and he has not opened it. He thinks that they want to take his bus away.
“Dear Tjark,” you read to him. “The book bus is 20 years old, and we are proud of it. So we are asking you a question. Which book has changed your life? Please answer in 5 sentences.”
Tjark laughs, but only for a moment. Then he takes the letter and looks at it for a long time, line by line. It is the back. There is nothing on it.
“Now you know,” he says.
“Since when?” you ask.
“Since always,” says Tjark. “I only wanted to drive.”`,
      must: { k: "top", n: 2, t: "Be one of the first 2 when everybody counts their chips." }, aim: { k: "read", n: 2, t: "Somebody here has to be able to read: say what somebody holds, and be right 2 times." },
      ev: [{ h: 5, who: "tjark", t: "“I have carried every one of them,” says Tjark so quietly that only you can hear it. “The sad ones are heavier. I know that this can't be true.” He pushes the cookies over to you, although you haven't asked for any." }, { h: 12, who: "asta", t: "“Tjark has never given me a wrong book,” says Asta. “In 18 years. He must have read day and night.” A chip falls on the floor. Tjark looks for it for a very long time. It is lying right in front of him." }],
      w: "“You can read all of us,” says Tjark at the door. “Don't tell anybody.” A blue book, a tractor and the back of a letter. “That makes 3,” you say. “3 what?” he asks. Then you lie awake for a while. Somebody here can't choose a book, because she only has 624 left. And somebody has 3,000, and he has never had a single one.",
      l: "“You don't have to be able to read everybody,” says Tjark at the door. “Just don't tell anybody.” A blue book, a tractor and the back of a letter. “That makes 3,” you say. “3 what?” he asks. Then you lie awake for a while. Somebody here can't choose a book, because she only has 624 left. And somebody has 3,000, and he has never had a single one." },
    { t: "Good enough", by: "asta", a: `“I need your help,” you say to Asta. “I am looking for a book for somebody who has never had one.”
“How old?” asks Asta at once.
“58,” you say. Tjark suddenly has to count the coffee cups.
Asta doesn't ask anything else, and she doesn't turn around to him. She doesn't walk from A to Z, either. She takes the first one that sticks out a little.
“Doesn't it have to be the right one?” asks Eike.
“For me it does,” says Asta. “But when somebody doesn't have any at all, the first one is good enough.”
Then she stands there for quite a while, with the blue book in her hand. It looks as if she had heard what she has just said.`,
      must: { k: "stack", n: 290, t: "Have 290 chips or more when Tjark turns off the light." }, aim: { k: "win", n: 1, cat: [1, 2], t: "Don't wait for the perfect hand: win with one pair or 2 pair, that is good enough." },
      ev: [{ h: 5, who: "finja", t: "“Not that one,” says Finja. “The middle is too long. And at the beginning it rains for 11 pages.” “How do you know that?” asks Geeske. “People say so,” says Finja." }, { h: 12, who: "geeske", t: "“But then it takes days,” says Geeske. “Page after page! And the whole time you don't know if it turns out well!” “Yes,” says Asta. “That is called reading.”" }],
      w: "“That was good enough,” says Asta about your evening. Then she puts on her glasses. The rain is drumming on the roof. Tjark has sat down on the floor, with his back against the shelf, and he has taken off his cap. Nobody goes home. “It was raining,” reads Asta. Eike looks at the clock. A few pages later he has forgotten to look.",
      l: "“It doesn't always have to be good enough,” says Asta about your evening. Then she puts on her glasses. The rain is drumming on the roof. Tjark has sat down on the floor, with his back against the shelf, and he has taken off his cap. Nobody goes home. “It was raining,” reads Asta. Eike looks at the clock. A few pages later he has forgotten to look." },
    { t: "14 cows", by: "eike", a: `At page 40 Eike gets up, as always. He looks at the door. He sits down again.
An hour later something bumps against the bus. 14 cows are standing outside in the rain, because nobody has come to milk them. One of them puts her head in at the door.
“They want to know how it goes on, too,” says Eike. So he milks them right there, and Asta reads a little louder, one page after every hand.
“After this one it is 623,” she says at midnight.
“No,” says Eike. “5 of us are listening. So every one counts 5 times.” He writes it on the wet window: 3,120.
Everybody looks at the shelves. There are only 3,000.`,
      must: { k: "net", n: 0, t: "Do not lose any chips tonight." }, aim: { k: "win", n: 1, again: 1, t: "Raise again after somebody has raised before the flop, and win that hand." },
      ev: [{ h: 5, who: "eike", t: "“Do the cows count, too?” asks Eike. “No,” says Asta. A few pages later one of them sighs, in exactly the right place. “Half,” says Asta." }, { h: 12, who: "tjark", t: "“So that is why they cry when they bring them back,” says Tjark. He has been driving them around for 20 years. “I always thought that they hadn't liked them.”" }],
      w: "“14 halves are 7,” says Eike, “and 5 of us. 624 times 12 makes 7,488.” Asta has to take off her glasses. “Then we need a 2nd bus,” she says. Geeske looks out of the window for a while. “By the way, the tractor is working again,” she says. “No, it isn't,” says Tjark. “The book isn't finished yet.”",
      l: "“You have less, and we have more,” says Eike to you. “14 halves are 7, and 5 of us. 624 times 12 makes 7,488.” Asta has to take off her glasses. “Then we need a 2nd bus,” she says. Geeske looks out of the window for a while. “By the way, the tractor is working again,” she says. “No, it isn't,” says Tjark. “The book isn't finished yet.”" },
    { t: "The page that is missing", by: "finja", a: `Asta turns the page, and there is nothing but the cover. A man is standing at the river with one suitcase, and the ferry is coming. That is all.
“I TOLD you!” says Geeske. “I haven't slept for a week!”
“And how does it end?” asks Tjark. He asks it very quietly. It is his first one.
Eike looks at the card with the 47 names. Then he looks at the sheet with Finja's chips. He is good with numbers, and it turns out that he is good with loops, too.
“Finja,” he says, “how does it end?”
“I don't know,” says Finja. “I tore it out. It wasn't good enough.”`,
      must: { k: "stack", n: 330, t: "Have 330 chips or more when Tjark turns off the light." }, aim: { k: "win", n: 1, from: 16, t: "The last page counts today: win one of the last 3 hands." },
      ev: [{ h: 5, who: "tjark", t: "“It is the best book that I know,” says Tjark to Finja. “It is the only one that you know,” says Eike. “Yes,” says Tjark. “That is why I can say it so exactly.”" }, { h: 9, who: "eike", t: "“If there is no last page, then I have finished it,” says Eike slowly. He goes through it in his head once more, and he comes to the same result. “That is my first one, too.”" }, { h: 12, who: "asta", t: "“47 times,” says Asta. “And all of them were you?” “46,” says Finja. “Number 31 was somebody else.” She has been thinking about it for 3 years. She has stood in front of the shelf every Thursday, and she has never found out who it was." }],
      w: "“The end is what counts,” says Geeske to you. Then she puts a pencil in front of Finja, and the key of the tractor next to it. “Write a new one,” she says. “A good one.” “It has to be true,” says Asta. “In real life it doesn't turn out well.” “Mostly it DOES,” says Geeske. “I have CHECKED!” They look at each other for a long time. “Then you have to play for it,” says Tjark.",
      l: "“The end was not your strong point,” says Geeske to you. Then she puts a pencil in front of Finja, and the key of the tractor next to it. “Write a new one,” she says. “A good one.” “It has to be true,” says Asta. “In real life it doesn't turn out well.” “Mostly it DOES,” says Geeske. “I have CHECKED!” They look at each other for a long time. “Then you have to play for it,” says Tjark." }
  ],
  match: { t: "Does he take the ferry?", f: ["duel", 1500, 7], rule: { play: { asta: { style: "tag" } } }, a: `The pencil lies between you and Asta. “I won't wait for the right hand today,” she says. “Be careful.”
“If I win, he stays on the shore,” says Asta. “He doesn't know if it is the right ferry, and he waits, and then it is gone. I know what that is like.”
“And if I win?”
“Then he gets on!” says Geeske. She is sitting right behind you, and you can feel her breathing.
“Although he doesn't know if it is the right one?” asks Asta.
“It is the first one that has come,” says Tjark from the floor. “That is good enough.”
Asta looks at him for a long time. Then she shuffles. Outside 14 cows stop chewing.`,
    w: "Asta gives the pencil to Finja. An hour later she reads it aloud. It is only half of a page. He gets on. Where the ferry is going, it doesn't say. Geeske cries so hard that the cows step back. “I know nearly 3,000 endings,” she says. “Nobody told me what it is like when you have come the whole way.” “Next one,” says Asta and reaches into the shelf, without looking.",
    l: "“So he stays on the shore,” says Asta. Finja picks up the pencil. Nobody says a word. Tjark is holding his cap with both hands, and outside a cow makes a very sad noise. Asta looks from one to the other. She puts her hand on the paper. “Ferries come back,” she says then. “They do that all day long. Deal again.”" }
});
})(typeof self !== "undefined" ? self : this);
