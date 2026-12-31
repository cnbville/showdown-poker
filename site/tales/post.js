/* Post Office, the 5 of clubs: a run with one stack of chips, against people who change every evening. What the parts of a place mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "post", name: "Post Office", at: "at the post office", color: "#8a661e", color2: "#2c5347", shape: "run", after: 2, mid: 6, hints: 5, eyes: .7, f: ["night", 20], lesson: "pre-late-seats", times: 5,
  line: "11 letters that never arrived, and a counter that closes on Friday.", skill: "Be the first one to raise when nobody wants the pot",
  how: "In every hand 3 chips lie in the middle before anybody has looked at their cards. When all the others have folded up to you, a raise takes them most of the time. The later you sit, the fewer people are left who could have something. The people in line change every evening, so find out quickly who gives up easily, and who does not.",
  card: ["5c", 22, "The letter without a stamp", `Ottilie takes a small gray envelope out of the drawer. “For the one who delivers them all,” it says on the front.
“She pushed it through under the glass herself, that spring,” says Ottilie. “She had watched me for an hour. Then she said: you take everything that lies around before anybody else has seen it. You should play cards like that. I laughed. The next evening I did.”
In the envelope is a playing card. There is a number on its back, in pencil, and nothing else.`],
  who: ["wendel", "dorothea", "lotte", "fergus", "ottilie"],
  people: {
    wendel: { name: "Wendel", he: "he", style: "rock", own: { bold: .7 }, ploys: { click: .85 }, next: ["limptrap", "delay", "tell"], temper: 0, who: "61, the mailman. He has walked 14 miles a day for 38 years, and he only sits down when he has a good reason.",
      habit: "Wendel folds everything that does not look like a sure thing. He has carried enough in his life.", beat: "Raise when he has a blind in the middle. He gives it to you nearly every time.", first: "Is that chair free? I have been on my feet since 5.", up: "You take my chips, and I take off my shoes. Everybody gets something.", down: "A mailman also has to bring bad news. I am sorry.", seen: "An envelope with nothing in it. I have carried some of those.", ok: "If you need something delivered, I know every dog by its name.",
      face: { skin: "#e2b08c", hair: ["#a7a9ae", "cap"], top: ["#2b4170", "jacket"], beard: "tash", hat: "#2b4170", age: 1, jaw: "long", mouth: "flat", back: "#4b3b1b" } },
    dorothea: { name: "Dorothea", he: "she", style: "rock", own: { bold: .6, glue: .8 }, ploys: { block: .85 }, next: ["truth", "float", "checkraise"], temper: .3, who: "73. She comes every day at 10 minutes to 6 and asks if there is a letter from her brother. There never is.",
      habit: "Dorothea folds as soon as somebody sounds sure. She has never liked to argue.", beat: "Bet when she checks. If she still calls, she has it.", first: "Is this the line for letters? It is? Then I am in the right place.", up: "Take it. I only came for one thing anyway.", down: "Patience. There is a whole book about it, you know.", seen: "And I believed you. I usually do.", ok: "Come by for tea. There is a piano now.",
      face: { skin: "#ecc7ad", hair: ["#dcdde1", "curls"], top: ["#6f4f86", "cardigan"], glasses: "half", earring: "#e6e1d6", age: 2, jaw: "round", mouth: "flat", back: "#4b3b1b" } },
    lotte: { name: "Lotte", he: "she", style: "station", own: { glue: 1.5 }, ploys: { lead: .85 }, next: ["stab", "tell", "delay"], temper: .2, who: "24, studies something with maps. She sends herself a postcard every week, so that there is always something in the box.",
      habit: "Lotte calls because she cannot stand not knowing. A small pair is enough for that.", beat: "Do not bluff her. Bet your good hands, and bet them big.", first: "Do you write letters? Nobody writes letters any more. How nice that you are here.", up: "I knew that you had it. I wanted to see it anyway.", down: "Really? That was only a pair of 6s.", seen: "I should have called. Now I have to think about it on the bus.", ok: "I have written you a postcard. It says: keep going.",
      face: { skin: "#f1cdb4", hair: ["#5a3a26", "fringe"], top: ["#c97f26", "knit"], glasses: "round", mouth: "smile", cheeks: 1, back: "#4b3b1b" } },
    fergus: { name: "Fergus", he: "he", style: "lag", own: { bold: 1.4, big: .85 }, ploys: { clock: .85 }, next: ["rush", "over", "needle"], temper: .4, who: "47, delivers everything within the hour, on a motorcycle that is older than some of the letters.",
      habit: "Fergus raises as soon as everybody has folded up to him, with anything. He calls that express.", beat: "Raise again. He had nothing, and he knows that you know it.", first: "Express. I am Fergus. Do you want to play, or do you want to think?", up: "You were faster. That hardly ever happens to me.", down: "Delivered within the hour.", seen: "The package was empty! And I signed for it.", ok: "You ride for free. Anywhere. With a license.",
      face: { skin: "#c98f67", hair: ["#2b1c14", "messy"], top: ["#a63c2a", "jacket"], beard: "thin", brow: "up", mouth: "grin", jaw: "wide", back: "#4b3b1b" } },
    ottilie: { name: "Ottilie", he: "she", style: "tag", own: { bold: 1.35, big: .85 }, ploys: { steal: .9 }, next: ["stab", "resteal", "trap"], temper: 0, who: "62, behind the counter for 40 years. She stamps 60 letters a minute, and she plays in the same way.",
      habit: "Ottilie takes every pot that nobody claims. When somebody really wants it, she lets go of it at once.", beat: "When she raises from a late seat, raise again. When she bets into you after the flop, she means it.", first: "Next, please. Oh, you want to play. Then take a number. It is number 1.", up: "Signed for. Please count it over there, other people are waiting.", down: "What nobody picks up goes back to me. Those are the rules.", seen: "There was nothing in it? And I stamped it!", ok: "For you I would open on a Saturday.",
      face: { skin: "#dba985", hair: ["#8d8f96", "bob"], top: ["#2f5a4a", "vee"], glasses: "square", age: 1, mouth: "flat", brow: "down", back: "#4b3b1b" } }
  },
  a: `The post office is the only house at this station, and it is closing. “On Friday, for ever,” says a piece of paper on the door. Inside it is warm, and 5 people stand in a line that does not move.
Behind the glass a woman with a stamp in her hand looks at the wall. This morning the old cabinet has fallen over, after 40 years. Behind it was a gap, and in the gap lay 11 letters.
“They are a little late,” says Ottilie. “A late letter needs new stamps.” She pushes a box of chips through under the glass. “And stamps I only give to people who win them.”`,
  b: `On Saturday Wendel stands in front of the locked door with his bag, out of habit. The flap in the door moves, and a letter falls out. It is for him. It has a stamp, and a postmark: Friday, 5 minutes to 6.
“She could have said it to me,” says Wendel. “She sat across from me all evening.” He does not open it. He puts it into his bag, right at the top, and goes on his round, all 14 miles of it. It is his last letter, and he wants it to arrive properly.`,
  parts: [
    { t: "A line that does not move", by: "ottilie", who: ["wendel", "dorothea", "lotte", "+rocks", "+rocks"], a: `“The rules of the house,” says Ottilie. “The chips are your stamps. What you have when I close, you bring back tomorrow. Nobody gets new ones from me.”
She holds the first letter against the lamp. It is thick and white. “An invitation to a wedding, for 2 people. The wedding was 19 years ago.”
“I'll drive it over,” says a man with a helmet at the door. “Express.” The others in line look at the clock and at their chips, and most of them would like to keep both.`,
      must: { k: "stack", n: 195, t: "Have 195 chips or more when the counter closes." }, aim: { k: "win", n: 2, pre: 1, quiet: 1, t: "Win 2 hands before the flop because everybody folds." },
      ev: [{ h: 6, who: "wendel", t: "“In my bag a letter weighs half an ounce,” says Wendel. “Behind a cabinet it weighs 19 years.” He folds without having looked at his second card." }, { h: 14, who: "dorothea", t: "Dorothea goes to the glass and asks if there is anything for her. “Not today,” says Ottilie. It sounds as if both of them had practiced it." }],
      w: "After 20 minutes the man with the helmet is back. There is cream on his visor. “They are still married,” says Fergus. “They laughed so much that they had to sit down. They have set 2 more plates, and they want to know if you eat fish.”",
      l: "You do not have enough for the stamps, so Fergus pays for the rest. After 20 minutes he is back, with cream on his visor. “They are still married,” he says. “They laughed so much that they had to sit down. This cake is for you. They swear that it is fresh.”" },
    { t: "Your move", by: "wendel", who: ["wendel", "fergus", "+rocks", "+callers", "+rocks"], a: `The second letter is a postcard. It has no greeting. “Knight takes bishop,” it says. “Your move.” The stamp is 27 years old.
“That is for Mr. Tannen, above the bakery,” says Wendel. “He has a chessboard in his window. I always thought it was a decoration.”`,
      must: { k: "stack", n: 210, t: "Have 210 chips or more when the counter closes." }, aim: { k: "win", n: 2, pos: "late", t: "Win 2 hands from the dealer's chair or the chair before it." },
      ev: [{ h: 5, who: "fergus", t: "“I start last and arrive first,” says Fergus. “That is the whole secret. Whoever starts last can see where the road is free.”" }],
      w: "Above the bakery a very old man opens the door. He reads the card, goes to the window without a word and looks at the board for quite a while. Then he moves a pawn. “27 years,” he says. “And he still falls for it.”",
      l: "Fergus has to pay for the stamp again. Above the bakery a very old man reads the card, goes to the window and looks at the board for a long time. “Tell him that I am thinking about it,” he says." },
    { t: "Urgent", by: "fergus", who: ["fergus", "lotte", "+wild", "+rocks", "+solid"], rule: { clock: 12 }, a: `The third letter has a red stamp: URGENT. It comes from the office for driver's licenses, and it is for Fergus.
Fergus looks at it as if it were a dog that he does not know. “I never heard from them,” he says slowly. “For 25 years. I thought it was better not to ask.”
“Is that why you always drive so fast?” asks Lotte.
“It is safer,” says Fergus. “Nobody can stop you.” Then he asks if everybody could please play at his speed tonight. He does not want to think.`,
      must: { k: "stack", n: 220, t: "Have 220 chips or more when the counter closes." }, aim: { k: "row", n: 10, t: "Make 10 decisions in a row without a mistake." },
      ev: [{ h: 7, who: "fergus", t: "“I can open it, or I can play,” says Fergus. “I cannot do both.” He raises, and only then he looks at his cards." }],
      w: "Fergus reads it in the doorway, with his helmet on. “Passed,” he says. And after a while: “With a note. Drives a little slowly.” Tonight he pushes his motorcycle home. He says that he wants to enjoy it.",
      l: "You run out of chips, and Ottilie runs out of patience. Fergus reads the letter in the doorway, with his helmet on. “Passed,” he says. And after a while: “With a note. Drives a little slowly.”" },
    { t: "One book, overdue", by: "dorothea", who: ["dorothea", "wendel", "ottilie", "+rocks", "+callers"], rule: { ante: 2 }, a: `The fourth letter is a reminder from the library. One book, 3 weeks late. That was 22 years ago.
“I have that book,” says Dorothea. “It is about patience. I have not finished it yet.”
Ottilie works out the fine on the edge of a newspaper. It is a little more than the library has cost. “Then everybody pays a little more tonight,” she decides. “2 extra chips from the big blind, in every hand.”`,
      must: { k: "stack", n: 235, t: "Have 235 chips or more when the counter closes." }, aim: { k: "win", n: 3, pre: 1, quiet: 1, t: "Win 3 hands before the flop because everybody folds." },
      ev: [{ h: 8, who: "ottilie", t: "“Look into the middle,” Ottilie says to you. “5 chips, and nobody has done anything for them yet. That is not a pot. That is something that somebody has left on my counter.”" }],
      w: "The library takes the book back and crosses out the fine, because nobody there can count that high. “Now I would really like to know how it ends,” says Dorothea.",
      l: "The library crosses out the fine, because nobody there can count that high. But they want the book back. “I was on page 12,” says Dorothea. She does not sound unhappy about it." },
    { t: "For Bella", by: "lotte", who: ["wendel", "lotte", "+callers", "+callers", "+solid"], a: `The fifth letter comes from a summer camp, and it is written in crayon. “Dear Bella, the food is bad. Do not bark at the mailman, he is nice. I am back on Sunday.”
“Bella from Mill Road,” says Wendel and looks at his left leg. “So she never got it. That explains a lot.”
Tonight other people stand in line. They have time, they have sandwiches, and they want to see everything.`,
      must: { k: "net", n: 0, t: "Do not lose any chips tonight." }, aim: { k: "win", n: 1, pot: 60, show: 1, t: "Win a pot of 60 chips or more with your cards on the table." },
      ev: [{ h: 5, who: "lotte", t: "“I call,” says Lotte. “It has nothing to do with my cards. Otherwise I will ask myself all night what you had.” The 2 with the sandwiches nod. They know the feeling." }],
      w: "On Mill Road there is another dog now, the great-granddaughter of Bella. She smells the letter from all sides, lies down on it and growls at Wendel. “The same family,” he says. And then, for the first time in 38 years, he scratches one of them behind the ear.",
      l: "You wanted to scare people who cannot be scared. On Mill Road the great-granddaughter of Bella smells the letter from all sides, lies down on it and growls at Wendel. “The same family,” he says." },
    { t: "10 minutes to 6", by: "dorothea", who: ["dorothea", "ottilie", "fergus", "+rocks", "+mix"], a: `Ottilie has the sixth letter in her hand for a good while before she says anything. Then she does not call out a name. She goes around the counter and puts it on the table in front of Dorothea.
“That is Albert's writing,” says Dorothea. Albert is her brother. For 31 years she has asked for this letter, every day at 10 minutes to 6.
She reads it to everybody, because her hands need something to do. “I am sorry about the piano. If you want me to come, write to me. If you do not write, I will understand.”`,
      must: { k: "stack", n: 260, t: "Have 260 chips or more when the counter closes." }, aim: { k: "win", n: 1, over: "ottilie", t: "Win a hand in which Ottilie has bet or raised." },
      ev: [{ h: 9, who: "dorothea", t: "“He thinks that I did not want him to come,” says Dorothea. “And I thought that he was too proud for a stamp.” She puts her chips into the middle without counting them." }],
      w: "“Where does he live?” asks Fergus. He already has his helmet on. It is 300 miles. “So what,” says Fergus. “I have a license.”",
      l: "Nobody really wants to count chips tonight. “Where does he live?” asks Fergus. It is 300 miles. He takes his helmet from the hook. “So what,” he says. “I have a license.”" },
    { t: "To Papa, on the ship", by: "lotte", who: ["lotte", "wendel", "ottilie", "+rocks", "+solid"], rule: { play: { lotte: { style: "rock", own: { bold: .6 } } } }, a: `The seventh letter has no stamp and no street. “To Papa, on the ship,” it says on the front, in letters that lean against each other. On the back is a drawing of a dog with 5 legs.
“One of them is the tail,” says Lotte. Then it is quiet for a moment.
“I was 6,” she says. “He never said anything about it. I thought that he did not like the dog.”`,
      must: { k: "top", n: 1, t: "Have the most chips of all in the end." }, aim: { k: "win", n: 1, again: 1, t: "Raise again after somebody has raised before the flop, and win the hand." },
      ev: [{ h: 4, who: "lotte", t: "“I don't want to know anything tonight,” says Lotte, and she folds. Nobody here has ever seen that before." }, { h: 12, who: "wendel", t: "“Ships have a post office, too,” says Wendel after a long time. “I could ask.”" }],
      w: "Before Ottilie closes, Lotte takes the pen that hangs on the chain, and writes a street under the drawing. “He lives in an apartment now,” she says. “4th floor. No ship.” She pays for the stamp herself.",
      l: "You do not have enough chips for this letter, but nobody asks you for any. Lotte takes the pen that hangs on the chain, and writes a street under the drawing. “He lives in an apartment now,” she says. “4th floor. No ship.”" },
    { t: "An ounce of sunflowers", by: "dorothea", who: ["dorothea", "+rocks", "+rocks", "+solid", "+rocks"], a: `The eighth letter rattles. It is a bag of seeds that the school ordered 28 years ago. Sunflowers, giant, 1 ounce.
“They are dead,” says Wendel. “They are dry,” says Dorothea. “That is something else.”
Half of the teachers from the school stand in line tonight. They are careful people, and they have red pens in their pockets.`,
      must: { k: "stack", n: 290, t: "Have 290 chips or more when the counter closes." }, aim: { k: "win", n: 6, quiet: 1, t: "Win 6 hands because everybody folds." },
      ev: [{ h: 10, who: "dorothea", t: "“My brother played the piano at that school,” says Dorothea to her cards. “Until I sold the piano.”" }],
      w: "You plant them in the yard behind the counter, in 28 coffee cups. “That will never work,” says the principal, and waters them twice.",
      l: "You have given the teachers too much time to think. You plant the seeds all the same, in 28 coffee cups in the yard. “That will never work,” says the principal, and waters them twice." },
    { t: "Counter 1", by: "wendel", who: ["wendel", "dorothea", "lotte", "fergus", "ottilie"], rule: { play: { wendel: { style: "lag", own: { bold: 1.3 } } } }, a: `The ninth letter is blue. “Miss Ottilie, counter 1,” it says. The writing is neat and leans a little to the left, like somebody who carries a bag on the right shoulder.
Wendel has stood up. He sits down again. He is as red as the stamp.
“36 years,” says Ottilie after a look at the date. She does not open it. She puts it into the pocket of her apron. “Not during working hours,” she says. “Whose turn is it?”`,
      must: { k: "net", n: 0, t: "Do not lose any chips tonight." }, aim: { k: "take", who: "wendel", n: 40, t: "Win 40 chips from Wendel, all hands together." },
      ev: [{ h: 3, who: "wendel", t: "Wendel raises. Everybody looks up. In 38 years Wendel has only ever raised with aces." }, { h: 11, who: "lotte", t: "“What did you write to her?” asks Lotte. “About the weather,” says Wendel. “On both sides?” asks Fergus." }],
      w: "At 6 Ottilie takes off her cap, puts on her glasses and goes into the back room with the letter. The light in there is still on when you leave. Wendel stands outside in the rain with his bag, and he does not seem to notice that it rains.",
      l: "Wendel has won more tonight than in the last 10 years, and he has not even noticed. At 6 Ottilie takes off her cap and goes into the back room with the letter. The light in there is still on when you leave. Wendel stands outside in the rain with his bag." },
    { t: "The complaint", by: "ottilie", who: ["ottilie", "wendel", "fergus", "+mix", "+callers"], a: `The tenth letter is for the post office itself. “Dear Sir or Madam,” Ottilie reads, “this is the 3rd time that I complain. My letters do not arrive.”
It is the first time that you hear her laugh. She laughs until she has to take her glasses off.
At the end of the line stands a man whom nobody knows. He is old, he has a small suitcase, and he holds his hat in front of him with both hands.`,
      must: { k: "stack", n: 320, t: "Have 320 chips or more when the counter closes." }, aim: { k: "read", n: 3, t: "Say 3 times what somebody holds, and be right." },
      ev: [{ h: 8, who: "ottilie", t: "“Next, please,” says Ottilie. The man with the hat comes to the glass. “I wanted to ask,” he says, “if there is anything for me. From my sister.”" }, { h: 15, who: "ottilie", t: "It is 10 minutes to 6. The door opens, as it does every day." }],
      w: "Dorothea says nothing, and her brother says nothing, either. After a while she takes the suitcase out of his hand. “I sold the piano,” she says. “I know,” says Albert. “I bought it.”",
      l: "You could not say how you have lost your chips, because you did not look at the table once. Dorothea takes the suitcase out of her brother's hand. “I sold the piano,” she says. “I know,” says Albert. “I bought it.”" },
    { t: "Vanilla", by: "ottilie", who: ["wendel", "dorothea", "lotte", "fergus", "ottilie"], rule: { late: 1 }, a: `Only one letter is left. It has no stamp and no name. “To whoever looks behind the cabinet,” it says. When Ottilie opens it, the whole room smells of vanilla.
“Dear finder,” she reads. “There is a gap behind this cabinet. I have told them 3 times, and nobody has looked. So now my letter is in it, too, and somebody will find the others together with it. If you have delivered them first, then it is you I am writing to. This spring I have sent 5 packages from here. If you ever hear that one of them has not arrived, please go and look for it. It was never my money. Alma.”`,
      must: { k: "net", n: 0, t: "Do not lose any chips tonight." }, aim: { k: "win", n: 1, bets: 2, quiet: 1, t: "Bet on the flop and on the turn, and win because everybody folds." },
      ev: [{ h: 5, who: "wendel", t: "“5 packages,” says Wendel. “Brown paper, all the same. I carried 3 of them myself. One of them rattled. It sounded like keys.”" }, { h: 11, who: "ottilie", t: "“Alma,” says Ottilie. “So that was her name. A lady from the railway, in uniform. She bought one stamp and stayed for an hour. After that spring she never came in again. She only waved, from the train.”" }],
      w: "“5 packages, and nobody has ever complained about one of them,” says Ottilie. “So they have arrived.” She folds the letter along its old lines and gives it to you. “I would not know where to send this one.”",
      l: "The last hands were expensive. “5 packages, and nobody has ever complained about one of them,” says Ottilie. “So they have arrived.” She folds the letter along its old lines and gives it to you. “I would not know where to send this one.”" },
    { t: "Friday", by: "ottilie", who: ["wendel", "dorothea", "lotte", "fergus", "ottilie"], f: ["night", 24], a: `On the last day the line goes out of the door and around the corner. Nobody needs stamps. They have come because the counter closes at 6.
The couple from the wedding is here, and Mr. Tannen with his chessboard under his arm. A small dog growls at Wendel. In the yard stand 28 coffee cups, and in one of them something is green.
“Everybody to the table who has time,” says Ottilie. “I have the whole evening. From now on I have all of them.”`,
      must: { k: "stack", n: 350, t: "Have 350 chips or more when the counter closes." }, aim: { k: "win", n: 1, pre: 1, quiet: 1, pos: "late", t: "Win a hand from the dealer's chair or the one before it because everybody folds before the flop." },
      ev: [{ h: 8, who: "fergus", t: "“They stopped me today,” says Fergus. He is so proud that he forgets to raise. “They wanted to see my license.”" }, { h: 17, who: "ottilie", t: "At 6 Ottilie goes to the door and turns the sign around. Nobody gets up. “We are closed,” she says and sits down again. “Now it is private.”" }],
      w: "“You do not leave anything lying around,” says Ottilie and counts your chips. “Most people wait until something is addressed to them.” She takes the keys from the hook. “Stay for a moment. There is one more thing that I have to hand over.”",
      l: "“You have left quite a lot lying around today,” says Ottilie and counts your chips. “That is normal on the last day.” She takes the keys from the hook. “Stay for a moment. There is one more thing that I have to hand over.”" }
  ],
  match: { t: "After hours", f: ["duel", 1500, 7], a: `The chairs stand on the tables, and only the lamp at counter 1 is on. Ottilie has put on her cap, although nobody is waiting.
“She left something here,” she says. “For the one who delivers them all. I may only hand it over to somebody who takes things before I do.”
Every chip that you have brought along counts 5 times now. Ottilie has 1,500. The blinds go up every 7 hands. Whoever has everything wins.`,
    w: "“I blinked,” says Ottilie, “and it was gone.” She pushes her last chips through under the glass, correctly counted. “40 years behind this counter, and nobody was ever faster than me.” She opens a drawer that you have not noticed before.",
    l: "“Too slow,” says Ottilie and stamps your last chip. “But we are closed. That means that nobody is waiting behind you. Try it again.”" }
});
})(typeof self !== "undefined" ? self : this);
