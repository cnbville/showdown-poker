/* Pine Street, the jack of clubs: a school for people who deal cards, and a teacher who does not speak. Every hand is written beforehand. What the parts of a place mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;
// an evening of the exam: everybody has their own chair and the same chips in every hand, nobody helps, and the hands are written
const exam = (deals, more) => ({ seats: 1, even: 1, hints: 0, mute: 1, ...(more || {}), deals });

Pl.add({ id: "pinestreet", name: "Pine Street", at: "on Pine Street", color: "#2f6b57", color2: "#3d3558", shape: "exam", after: 5, mid: 6, hints: 0, f: ["night", 12], lesson: "the-complete-player-pro-review",
  line: "A school for people who deal cards. The teacher does not say a word.", skill: "Play without any help",
  how: "Nobody helps you here. There are no hints, and you hear only at the end of an evening how well you have decided. The hands are written beforehand, and everybody gets the same chips again before every hand, so luck does not count. Ask yourself the same 3 questions before every move. What do I have? What does it cost? What could the others have? If you can answer them, you know what to do, and nobody has to tell you.",
  card: ["Jc", 25, "This one is cold", `Abel holds the jack of clubs between 2 fingers for a moment before he gives it to you.
“This one is cold,” he says. His voice sounds like a door that nobody has opened for a long time. “She came here in the spring after that winter. The train waited for a minute. She put the card on my table and said: you know what you have seen. One day you will say it, and then you will not need this any more.”
He looks at his pencil, and then he puts it behind his ear.
“She always knew when it was my turn,” he says.`],
  who: ["selma", "hanno", "yara", "bertil", "abel"],
  people: {
    selma: { name: "Selma", he: "she", style: "rock", own: { glue: .7 }, ploys: { isolate: .8 }, next: ["block", "delay", "stab"], temper: 0, who: "58, a driving instructor. For 30 years she has sat next to other people, with her foot above the second brake.",
      habit: "Selma brakes early. A big bet is a red light for her, and she lets go of nearly everything.", beat: "Bet big when you have nothing. If she drives on all the same, she has a very good hand.", first: "Mirror, shoulder, and only then the chips.", up: "You take corners well.", down: "Do not look down. Look where you want to go.", seen: "You had nothing? And you did not even signal!", ok: "You may drive alone now. I only sit here.",
      face: { skin: "#e9bd9c", hair: ["#9a8f88", "bob"], top: ["#3c5a7a", "vee"], glasses: "round", age: 1, mouth: "smile", jaw: "round", back: "#1f3b33" } },
    hanno: { name: "Hanno", he: "he", style: "tag", own: { bold: .7, glue: .9 }, ploys: { truth: .8 }, next: ["isolate", "delay", "barrel"], temper: .2, who: "22, has copied the right move for every first hand onto his left arm, in ballpoint. He wears long sleeves when Abel is looking.",
      habit: "Before the flop Hanno does exactly what is written on his arm. After it nothing is written there, and he only bets what he has.", beat: "After the flop, bet when he checks. When he bets, believe him.", first: "Hi. Please do not look at my arm.", up: "That is not on my arm.", down: "That was exactly like in the book. It works!", seen: "Is that allowed? It is nowhere in the book.", ok: "I have written your name on my hand. So that I do not forget to say hello.",
      face: { skin: "#f0cdb0", hair: ["#7a4a28", "messy"], top: ["#8a8f9c", "hood"], mouth: "flat", jaw: "long", brow: "up", back: "#1f3b33" } },
    yara: { name: "Yara", he: "she", style: "lag", own: { bold: 1.25 }, ploys: { actor: .85 }, next: ["barrel", "trap", "resteal"], temper: .2, who: "34, was the assistant of a magician for 9 years. She has been sawn in half on 6 evenings a week, and now she wants a job in which she can sit.",
      habit: "Yara bets as soon as everybody is looking somewhere else. There is often nothing in her hand.", beat: "Check a good hand to her, and let her bet. With a middling hand, call her more often than you would like to.", first: "Pick a card. No, sorry. Habit.", up: "And I was watching your hands the whole time.", down: "You looked at the wrong hand.", seen: "Very clean. I did not see a thing.", ok: "I will show you how it works. But only the one with the coin.",
      face: { skin: "#a8704c", hair: ["#1d1512", "knot"], top: ["#6b2f52", "open"], lips: "#a03a48", earring: "#e0b84a", mouth: "grin", back: "#1f3b33" } },
    bertil: { name: "Bertil", he: "he", style: "station", own: { glue: 1.3, bold: .8 }, ploys: { sheriff: .85 }, next: ["lead", "revenge", "scale"], temper: 0, who: "47, was a soccer referee. 20,000 people have shouted at him at the same time. He is looking for a job in which nobody shouts.",
      habit: "Bertil does not take back a decision. When he has called once, he calls to the end.", beat: "Never try to bluff him. Bet a good pair 3 times, and he pays 3 times.", first: "Good evening. Play on.", up: "That was correct. I have seen it.", down: "No discussion.", seen: "That was a dive. And I fell for it.", ok: "If you ever need a whistle, I have 14.",
      face: { skin: "#dba27c", hair: ["#57463a", "buzz"], top: ["#2a2d33", "shirt"], jaw: "wide", stubble: 1, mouth: "flat", brow: "down", back: "#1f3b33" } },
    abel: { name: "Abel", he: "he", style: "tag", own: { sly: 1.4, big: .85 }, ploys: { tell: .95 }, next: ["trap", "delay", "block"], temper: 0, who: "66, teaches people how to deal cards. He has not said a word for 22 years, and he writes faster than others talk.",
      habit: "Abel is quietest when he has the most. He likes to check a very good hand and to let you do the talking.", beat: "When you have bet 2 times and he has only called, stop. Silence is an answer, too.", first: "Sit down. I do not bite, and I do not talk.", up: "Good. I do not write that often.", down: "You know what was wrong. So I do not have to write it.", seen: "I saw it. I see everything. I am only slow with the pencil.", ok: "I have bought a new pad. The first page is yours.",
      face: { skin: "#c89270", hair: ["#d6d3cd", "slick"], top: ["#eef0ee", "bow"], beard: "thin", age: 2, mouth: "flat", jaw: "long", back: "#1f3b33" } }
  },
  guests: {
    gunvor: { name: "Gunvor", he: "she", style: "tag", own: { glue: .75 }, ploys: { block: .85 }, next: ["isolate", "delay", "hunter"], temper: 0, who: "55, looks at schools for the association of casinos. She has closed 11 of them, and she remembers every single one.",
      habit: "Gunvor does not pay for anything that is not on her list. Without a good hand she folds.", beat: "Raise her early. She writes it down and lets go.", first: "Name? Thank you. I am only looking.", up: "That is not provided for.", down: "As expected.", seen: "I will put that under “other”.", ok: "Off the record: well played.",
      face: { skin: "#f1d2bd", hair: ["#b9a886", "tied"], top: ["#4a5560", "blazer"], glasses: "square", age: 1, mouth: "flat", brow: "down", back: "#1f3b33" } }
  },
  a: `“Here you do not need a ticket,” says the conductor. “Here you need a pencil.”
Pine Street has 40 houses and not a single pine. In number 12, above a shop for hearing aids, is the only school in the country for people who want to deal cards. On the stairs you do not hear any voices. You only hear a sound like rain. Somebody is shuffling.
4 people are sitting at a green table. A man in a white shirt stands behind it. He looks at you, tears a slip of paper off his pad and pushes it across the table. “You are late,” it says. “That is your first mistake. Sit down.”`,
  b: `They have all come to the platform. Hanno waves with a blue arm. Selma shows you with her hand that you should look over your shoulder before you get on. Abel stands behind them, and the pencil is behind his ear.
“Did he say something?” asks the conductor when the train is moving.
“One word,” you say. “Then a few more.”
“He used to talk all day,” she says. “You could hear him down at the platform.” She punches your ticket, although it has already been punched. Then she stands at the window for a long time, until there is no more Pine Street.`,
  parts: [
    { t: "5 slips", by: "abel", a: `Abel lays 5 slips on the table, one next to the other, as if they were a hand.
“All hands are written. I have dealt them many times.” “Everybody has 200 chips, and in the next hand again.” “Nobody helps anybody.” “I do not say if it was right. You hear that at the end.”
The 5th slip lies face down. Hanno turns it over, because nobody else dares to. “In 2 weeks you will not need to hear it,” it says.
The woman next to you bends over. “I am Selma,” she whispers. “If you do not know what to do, just look at me.” Abel is already writing. “No,” says the slip.`,
      rule: exam({
        1: { pos: "UTG", me: "AhKc", run: "Kd8s3c5h2d", t: "“You speak first,” says the slip. “Everybody else still comes after you. Is that a hand?”" },
        2: { pos: "HJ", me: "Qs6d", run: "Qc6h3s9dTc", x: "“Queen-6 has become 2 pair,” says the slip. “It is still not a hand.”" },
        3: { pos: "BTN", me: "9h9c", run: "7d4s2hJcKd", so: "f f f", t: "“3 people have let go. The dealer's button lies in front of you. And now?”" },
        4: { pos: "BB", me: "Jc4h", run: "As9d5c2hKs" },
        5: { pos: "CO", me: "AdTd", run: "Tc7c2s6h9s" },
        6: { pos: "UTG", me: "Kh9s", run: "8d4c2hQsTh", x: "“A king looks big,” says the slip. “In the first seat he needs better company.”" },
        7: { pos: "SB", me: "8c8d", run: "Kc5d3hTs2s", so: "f f f f", t: "“Only one person is left. But that person speaks after you, until the end of the hand.”" },
        8: { pos: "HJ", me: "AsQh", run: "Qd9c4s3h8c" },
        9: { pos: "BTN", me: "7s6s", run: "Ks8s3d5c2s", so: "f f f" },
        10: { pos: "CO", me: "Kd4c", run: "Kc9h7d2s3h" },
        11: { pos: "BB", me: "Ah5h", run: "9h6h2cKdJh", so: "f f f r5 f", t: "“The dealer's seat raises to 5,” says the slip. “2 of them you have already paid.”" },
        12: { pos: "UTG", me: "JhJd", run: "Qc7h2d7s4c", x: "“Those were 12,” says the slip. “How many of them do you still remember? The next ones you will remember.”" }
      }),
      must: { k: "clean", n: 78, t: "Decide at least 78% like the coach." }, aim: { k: "wrong", n: 2, t: "Make no more than 2 mistakes." },
      ev: [{ h: 4, who: "hanno", t: "Hanno reaches for his chips, and his sleeve slides up. Under it everything is blue. He pulls it down again so fast that 2 chips fall on the floor." }, { h: 9, who: "bertil", t: "Bertil puts his hand to the pocket on his chest. There is nothing in it. “Sorry,” he says. “I wanted to show somebody a yellow card.”" }],
      w: "At the end Abel gives everybody a slip with a number. He pushes yours across the table a little faster than the others. “Is that good?” asks Hanno, who is reading it upside down. Abel has already put away his pencil. That is an answer, too.",
      l: "At the end Abel gives everybody a slip with a number. Yours lies face down. When you turn it over, something else is written below it, very small: “Tomorrow at the same time.” “That is nearly a compliment,” whispers Selma. “He did not write that on mine.”" },
    { t: "The left arm", by: "hanno", a: `Hanno has rolled up his left sleeve, because it is warm, and because Abel is still on the stairs. Between his wrist and his elbow you cannot see any skin, only ballpoint: 169 small boxes with a letter in each of them.
“Every first hand that there is,” he says. “And what to do with it. I copied it on Sunday. It took 4 hours.”
“And when somebody has raised before you?” asks Yara.
Hanno turns his arm around and looks for a while. “That would be on the right arm,” he says. He is right-handed. The right arm is empty.
Then Abel is there, and today he writes only one word: “Raise.”`,
      rule: exam({
        1: { pos: "CO", me: "KdJs", run: "Kh9c4d2s7h", so: "r6 f", t: "“The first seat raises to 6,” says the slip. “5 people were still behind it. What does that tell you?”" },
        2: { pos: "BTN", me: "QhQs", run: "9c5d2hTs3c", so: "f r6 f" },
        3: { pos: "BB", me: "9d8d", run: "Td7c2hJs4c", so: "f f f r5 f" },
        4: { pos: "HJ", me: "AcTh", run: "Ad8c5s3hQd", so: "r6" },
        5: { pos: "BTN", me: "AhKh", run: "Ad9s4h2c7d", so: "r6 c f", t: "“One raise, one call, and now you.”" },
        6: { pos: "SB", me: "KsQs", run: "Kh8h3c5d2s", so: "f f r6 f" },
        7: { pos: "BB", me: "7c2h", run: "7d2s9cKcAh", so: "f f r6 c f" },
        8: { pos: "CO", me: "TcTd", run: "8s4h2dQc6h", so: "r6 f", t: "“The first seat again,” says the slip. “Do not think that it is always the same.”" },
        9: { pos: "BTN", me: "Ad5d", run: "Kd9d3s7h2c", so: "f f r5" },
        10: { pos: "BB", me: "KcKh", run: "As8d5c3h9s", so: "r6 f f c f" },
        11: { pos: "HJ", me: "7d7s", run: "7h9cKs4d2h", so: "r6" },
        12: { pos: "CO", me: "AsKd", run: "Qh8c3s5d2c", so: "f r6" }
      }),
      must: { k: "clean", n: 80, t: "Decide at least 80% like the coach." }, aim: { k: "quiz", n: 3, t: "Answer all 3 questions right." },
      quiz: [
        { h: 3, who: "abel", t: "“The first seat raises. In another hand the dealer's seat raises,” says the slip. “Behind which of the 2 is the better hand, most of the time?”", o: [["Behind the raise from the first seat", 1, "“5 people still speak after the first seat,” writes Abel. “Nobody raises there just for fun.”"], ["Behind the raise from the dealer's seat", 0, "“There only 2 people are left,” writes Abel. “That makes people brave. It is the other way round.”"], ["It makes no difference", 0, "“Then the seats would not need names,” writes Abel."]] },
        { h: 7, who: "abel", t: "“Somebody raises to 6, somebody else calls. You have a pair of aces. What do you want now?”", o: [["To play against one of them, for many chips", 1, "“Yes,” writes Abel. “So you raise again, and not by a little.”"], ["That as many people as possible come along", 0, "“Every one of them can get lucky,” writes Abel. “Aces like to be alone with somebody.”"], ["To stay quiet and wait", 0, "“Then everybody sees the flop for a few chips,” writes Abel, “and one of them likes it.”"]] },
        { h: 10, who: "abel", t: "“You have ace-jack. The first seat has raised. What is the trouble with this hand?”", o: [["When an ace comes, somebody may have a better one", 1, "“Yes,” writes Abel. “You win a little with it, and you lose a lot.”"], ["It would be too weak even if nobody had come in", 0, "“When nobody has come in, it is a good hand,” writes Abel. “That was not the question.”"], ["There is no trouble. It has an ace", 0, "“That is what makes the people with ace-king so happy,” writes Abel."]] }
      ],
      ev: [{ h: 5, who: "selma", t: "Hanno folds. He looks at his arm, and then at Selma. “You do not have to ask me,” says Selma. “But I would have folded, too.”" }, { h: 9, who: "yara", t: "“In my old job,” says Yara, “everything important was up somebody's sleeve, too.”" }],
      w: "“You are good without an arm,” says Hanno when you walk down the stairs. He has rolled up his sleeve again. Under the street lamp he reads himself from top to bottom, the way other people read the newspaper.",
      l: "“You at least have an excuse,” says Hanno when you walk down the stairs. “I had it all with me.” Under the street lamp he reads himself from top to bottom, the way other people read the newspaper." },
    { t: "The second brake", by: "selma", a: `For 30 years Selma has sat next to other people, in a car with 2 sets of pedals. “You cannot switch that off,” she says. When Bertil wants to call, her right foot goes down. When Yara raises, she holds on to the edge of the table.
Today's slip has a drawing on it, a small pile of chips and a big one. “The small one is what you pay. The big one is what you can win. When your hand is not finished, that is all you have to know.”
Then Abel walks around the table and puts another slip under Selma's shoe. She has to bend down to read it. “There is no brake here,” it says.`,
      rule: exam({
        1: { pos: "BTN", me: "Ah8h", run: "Kh6h2cTd3h", so: "f r6 f c f f b6", t: "“You pay 6. In the middle lie 21,” says the slip. “One more heart, and nobody has a better hand than you.”" },
        2: { pos: "BB", me: "JdTc", run: "9s8h3cAdQh", so: "f f r5 f f c x b5", t: "“You pay 5, and 16 lie in the middle. A queen helps you. So does a 7.”" },
        3: { pos: "BTN", me: "AcJd", run: "KcTh4s8d2c", so: "f f r5 c f f b10", t: "“You pay 10, and 23 lie in the middle. Which cards help you? Count them.”" },
        4: { pos: "BB", me: "6c5c", run: "7c4hKc9d2s", so: "f r5 f f f c x b6" },
        5: { pos: "BTN", me: "KsQs", run: "Js9d2s7h4c", so: "f f r6 c f f x", t: "“This time it costs nothing,” says the slip. “Or do you want to make it cost something?”" },
        6: { pos: "BB", me: "Ad4d", run: "Td7d2sJc9h", so: "f f f r5 f c x b5 c x b22", t: "“You pay 22, and 43 lie in the middle. Only one card is still to come.”" },
        7: { pos: "BB", me: "9c8c", run: "Tc5cJd2h3c", so: "f f f r5 f c x b4" },
        8: { pos: "SB", me: "7h7s", run: "Kd9c7d2s5h", so: "f f f r5 c f x b6", x: "“That one was finished,” says the slip. “I only wanted to see if you notice it.”" },
        9: { pos: "CO", me: "AdKs", run: "Qh8c4d3s9h", so: "r6 f c f f f b8" },
        10: { pos: "BTN", me: "QdJd", run: "Kd8s5dAh2c", so: "f r6 c c f f x x" },
        11: { pos: "BB", me: "Tc9s", run: "8d7h2cKh3s", so: "f f r5 c f c x b4 c", t: "“You pay 4, and 24 lie in the middle. A present, or a trap?”" },
        12: { pos: "BTN", me: "KhJh", run: "Ah9c3h6sTh", so: "f f f" }
      }),
      must: { k: "clean", n: 80, t: "Decide at least 80% like the coach." }, aim: { k: "win", n: 2, draw: 1, t: "Win 2 hands in which you have bet before your hand was finished." },
      ev: [{ h: 4, who: "selma", t: "“I have prevented 212 accidents,” says Selma. “And how many of them would really have happened?” asks Bertil. Selma does not say anything for a whole hand." }, { h: 9, who: "yara", t: "Hanno has 2 hearts, and 2 more are on the table. “Now it has to come,” he whispers. “It does not have to do anything,” says Yara." }],
      w: "When the others have gone, Selma is still sitting there, with both feet up on her chair. “In the last 20 minutes I did not brake once,” she says. “Did you notice?” You did not. “There you are,” says Selma.",
      l: "“I saw it coming,” says Selma on the stairs. “I did not say anything. I bit into my scarf.” She shows you the scarf. It is quite wet. “That was the hardest evening of my life,” she says, and she looks proud." },
    { t: "Warm", by: "yara", a: `Abel is at the doctor's until 8, so Yara has the deck. She takes the queen of hearts, closes her hand, opens it again, and the hand is empty.
“9 years,” she says. “It is only practice.” Hanno finds the queen in his own sleeve and screams, but quietly. He holds her against his cheek. “She is warm,” he says.
“They always are,” says Yara. “You can hide a card from everybody. But it lies on somebody's skin, and then it gets warm. A good dealer can feel that.”
Abel is standing behind her. Nobody has heard him, of course. He takes the queen out of Hanno's hand, and he puts her down as if he had burned himself.
Then he writes. “Today one card is there twice, and another one is missing. Say so as soon as you see it.”`,
      rule: exam({
        1: { pos: "CO", me: "AsJs", run: "Jh8c3d5s9c", so: "f f" },
        2: { pos: "BTN", me: "6h6d", run: "Kc9s4h2d7c", so: "f f f" },
        3: { pos: "UTG", me: "QcTd", run: "Qd8s5h2c4h" },
        4: { pos: "BB", me: "JdTc", run: "Jd7s2c9hKs", so: "f f f r5 f c" },
        5: { pos: "HJ", me: "AdKd", run: "9c6h2sKh4d", so: "f" },
        6: { pos: "SB", me: "9s4c", run: "Td8d3cQs6s", so: "f r6 f f" },
        7: { pos: "BB", me: "QhJh", run: "Qs8h4d3cTh", so: "f f r5 f f" },
        8: { pos: "CO", me: "8h3d", run: "8c3s7dJcAc" },
        9: { pos: "BTN", me: "KcQd", run: "Kd7c5s2h8s", so: "f f f" },
        10: { pos: "BTN", me: "9s9h", run: "Kd9s4cQc2d", so: "f f r6 c f f b8" },
        11: { pos: "UTG", me: "AcAd", run: "Ts8s2hJdQs" },
        12: { pos: "HJ", me: "5s5c", run: "KdJc8h5h2d", so: "f" }
      }),
      must: { k: "clean", n: 80, t: "Decide at least 80% like the coach." }, aim: { k: "stop", at: [4, 10], n: 1, who: "abel", t: "Say it in a hand in which one card is there twice.", r: "“Stop,” you say, and everybody takes their hands off the table. You lay the 2 cards next to each other. They are the same. Abel looks at you for a while. “It is not easy to say it out loud,” says the slip. “Now play it to the end.”", x: "“Stop,” you say, and everybody takes their hands off the table. Abel turns over the cards, one after the other. Each of them is there only once. “Better once too often than never,” says the slip. He looks at it himself for a long time." },
      ev: [{ h: 6, who: "hanno", t: "“If one is there twice,” says Hanno after a while, “then another one is missing. And that is much harder to see.” Abel looks at him, and then he puts a second pencil in front of him." }, { h: 11, who: "yara", t: "“Nobody ever misses a card,” says Yara. “People only see what is there. I have lived on that for 9 years.”" }],
      w: "Abel collects the cards. He takes each of them between 2 fingers for a moment, as if he wanted to feel its pulse. “Are you looking for another warm one?” asks Yara. It was a joke. Abel does not laugh.",
      l: "“You were looking for the card and forgot the hand,” says your slip. Abel collects the deck. He takes each card between 2 fingers for a moment, as if he wanted to feel its pulse. “Are you looking for another warm one?” asks Yara. It was a joke. Abel does not laugh." },
    { t: "Rain", by: "hanno", f: ["night", 14], a: `It is raining so hard that the letters on the sign downstairs are running. Hanno comes in last. He takes off his jacket, and his whole left arm is blue, as if somebody had painted it. Only at the elbow you can still read something: “A9”, and half an arrow.
“I can go home and write it again,” he says. “It takes 4 hours.”
Abel puts the clock from the kitchen on the table. “20 seconds,” he writes. “Guests do not wait.” Then he writes a second slip, only for Hanno. Hanno reads it out loud, because he has not noticed that it is only for him. “It was in your head before it was on your arm.”`,
      c: { t: "Hanno moves his chair next to yours. “Ace-9,” he whispers. “I have the button, and nobody has come in. What did it say there?”", o: [{ l: "“Raise,” you say", mk: "pinetold", r: "“Raise,” repeats Hanno. He moves his lips a few more times without a sound. He is writing it down on the inside." }, { l: "“What do you think?” you ask", mk: "pineasked", r: "Hanno closes his eyes. It takes a while. “The arrow went up,” he says. When he opens his eyes again, he looks as if somebody had turned on a light." }] },
      rule: exam({
        1: { pos: "BTN", me: "Ah9d", run: "9c6s3dKd2h", so: "f f f" },
        2: { pos: "UTG", me: "Js8s", run: "8d7h2cAc5s" },
        3: { pos: "CO", me: "KcQc", run: "Qd8h4c5sTd", so: "f f" },
        4: { pos: "HJ", me: "5d5h", run: "AsTc6d3h9c", so: "f" },
        5: { pos: "SB", me: "As7d", run: "7h4s2dQcJh", so: "f f f f" },
        6: { pos: "BB", me: "Th3c", run: "Ts9d3sAdKc", so: "f r6 f f f" },
        7: { pos: "BTN", me: "QsTs", run: "Jd9c2s8hKd", so: "f f f" },
        8: { pos: "CO", me: "AdJc", run: "Ac7s4h9h2s", so: "r6 f" },
        9: { pos: "UTG", me: "AcQc", run: "Kc7c4s2d9c" },
        10: { pos: "HJ", me: "KdTc", run: "Kh8s5c3d6h", so: "f" },
        11: { pos: "BTN", me: "8d8s", run: "8c5h2sKhJd", so: "r6 f f" },
        12: { pos: "SB", me: "KhJd", run: "Js6c3h9sQd", so: "f f f f" },
        13: { pos: "BB", me: "JsJh", run: "Tc6h3s9dAd", so: "f f r5 f f" },
        14: { pos: "CO", me: "Ts9s", run: "Qs7s2hAhKs", so: "f f" }
      }, { clock: 20 }),
      must: { k: "clean", n: 80, t: "Decide at least 80% like the coach." }, aim: { k: "often", n: 10, raise: 1, t: "Raise before the flop in 10 of the 14 hands." },
      ev: [{ h: 5, who: "hanno", t: "Hanno raises. Then he looks at his arm, out of habit, and there is nothing but blue. “I do not know where that came from,” he says." }, { h: 11, who: "selma", t: "“15 seconds,” says Selma. “14,” says Bertil. “Thank you,” says Hanno. “I can hear it.”" }],
      w: "Hanno has the 2nd best number of all, right behind yours. {pineasked?“The arrow went up,” he says on the stairs, 3 times, and each time a little louder.|He looks at the slip, and then he looks at his arm.} “I will not wash this off,” he says. “As a souvenir.” “It is raining,” says Yara.",
      l: "Hanno has the best number of all. He reads it 3 times. Then he sees yours, and he puts his hand on your shoulder, the blue one. “It is in there,” he says. “I can feel it.” You go home with 5 blue fingers on your jacket." },
    { t: "The 88th minute", by: "bertil", a: `“Have you ever taken back a decision?” asks Yara. Bertil puts down his cards.
“A referee does not take back anything,” he says. “If you do it once, they shout every time.” It is quiet for a while. “It was in the 88th minute,” he says then. “The ball was behind the line. By this much.” He shows it with his fingers. “I knew it the moment I waved my arms. 20,000 people had seen it. The goalkeeper looked at me, and I said: play on.”
“When was that?” asks Selma.
“11 years ago,” says Bertil. “On a Saturday.”
Abel tears off a slip. “Today's question,” it says. “When do you let go?”`,
      rule: exam({
        1: { pos: "BTN", me: "KhKd", run: "9s8s7d6sAh", with: { HJ: "JsTs" }, so: "f r6 f r18 f f c x b20 c b60", t: "“It was the best hand for a long time,” says the slip. “And now?”" },
        2: { pos: "BB", me: "AdQc", run: "Qh8h4c9hTs", with: { BTN: "Jh7h" }, so: "f f f r5 f c x b5 c x b16" },
        3: { pos: "CO", me: "JcJd", run: "Qs7d2cKh4s", with: { UTG: "KsKc" }, so: "r6 f c f f f b9", t: "“A pair of jacks,” says the slip. “Many people take it personally.”" },
        4: { pos: "BTN", me: "AcKd", run: "As9c9d5hJc", with: { BB: "Td9h" }, so: "f f f r5 f c x b5 r18" },
        5: { pos: "HJ", me: "TdTh", run: "AcJs5d8c2h", with: { BB: "AhJh" }, so: "f r5 f f f c x" },
        6: { pos: "BB", me: "9c9d", run: "Kh9s5sJsQs", with: { CO: "AsTs" }, so: "f f r5 f f c x b6 r20 c" },
        7: { pos: "SB", me: "AhAs", run: "Kc8d3hKs2c", with: { BB: "KdQd" }, so: "f f f f r6 c b7 c" },
        8: { pos: "CO", me: "KsQd", run: "QcJs4h9dAs", with: { BB: "KhTh" }, so: "f f r5 f f c x b6 c x b14 r40", t: "“They checked, and now they raise,” says the slip. “Who does that?”" },
        9: { pos: "BTN", me: "AdTc", run: "Ts8c3d8h2s", so: "f f f" },
        10: { pos: "HJ", me: "Qd9h", run: "Qh9c2dKcJd", so: "f", x: "“2 pair again, with a hand that nobody should have,” says the slip. “It does this to make you sad.”" },
        11: { pos: "BB", me: "KcJc", run: "Jh9d4s9s6c", so: "f f f r5 f" },
        12: { pos: "CO", me: "AcAh", run: "Qd7h4c2sQh", so: "f f" }
      }),
      must: { k: "clean", n: 80, t: "Decide at least 80% like the coach." }, aim: { k: "lay", n: 5, least: 2, t: "Fold a pair or better that is beaten, 5 times." },
      ev: [{ h: 4, who: "selma", t: "“Have you ever told him?” asks Selma. “Whom?” “The goalkeeper.” Bertil stacks his chips. When he has finished, he stacks them again." }, { h: 9, who: "abel", t: "Abel takes a playing card and lays it next to Bertil's chips. It is exactly as wide as the gap that Bertil has shown with his fingers. Nobody asks how he has remembered it." }],
      w: "“You let go of that as if it was nothing,” says Bertil and holds the door open for you. “I always thought that was weak.” He stops on the stairs. “You saw that you were wrong,” he says, “and then you said so. It did not even take long.”",
      l: "“You held on to that until the end,” says Bertil and holds the door open for you. “I know that. It feels strong.” He stops on the stairs. “The whole stadium knew it,” he says. “I was the only one who was not allowed to know it.”" },
    { t: "The shop downstairs", by: "yara", f: ["night", 20], who: ["+callers", "+callers", "+wild", "hanno", "bertil"], a: `On Thursdays the door is open, and whoever comes up the stairs may play. At 6 the shop downstairs closes. At 5 past 6 the first customers are here, and each of them has something new behind the ear.
“RAISE!” shouts a man with a yellow tie. Then he looks around. “Was that me?” A woman drops 2 chips on the table and listens to them with her eyes closed. Then she does it again. “I did not know that they made a sound,” she says.
“No written hands today,” says the slip. “Everybody keeps what they win.” Abel sits down on the windowsill and only watches.`,
      rule: { hints: 0, mute: 1 }, must: { k: "net", n: -20, t: "Do not lose more than 20 chips tonight." }, aim: { k: "win", n: 2, show: 1, t: "Win 2 hands with your cards on the table." },
      ev: [{ h: 6, who: "bertil", t: "“I can hear somebody's stomach!” says the man with the yellow tie. He is delighted. Everybody looks at Bertil. “No comment,” says Bertil." }, { h: 14, who: "abel", t: "Abel gets down from the windowsill and puts a slip in the middle of the table. “On the last evening somebody comes from the association,” it says. “She wants to hear me.” And below it: “It will be a short visit.”" }],
      w: "When the last guest has gone, it is so quiet that you notice it. “They were happy about every single noise,” says Selma. Abel stands at the window and looks down at the shop. The lamp above the table hums. It must have hummed all these evenings.",
      l: "“She was so happy when she heard her chips,” says Hanno. “Most of them were yours.” When the last guest has gone, it is so quiet that you notice it. Abel stands at the window and looks down at the shop. The lamp above the table hums. It must have hummed all these evenings." },
    { t: "Paragraph 4", by: "abel", a: `The letter from the association hangs on the wall. “Paragraph 4,” reads Bertil. “The teacher announces every move, loud and clear.”
“Then he needs a voice,” says Selma. “By Friday.” Hanno knows a machine that reads out loud. Yara knows a man who talks with his stomach. Abel goes to make coffee.
Selma bends down for a chip, and when she comes up again, she has a piece of paper in her hand. It lay under his chair, and it is from the doctor. She should not have read it. “There is nothing wrong with him,” she whispers. “It says: healthy. It says that every year.”`,
      c: { t: "In the kitchen the kettle whistles. In a moment he will be back.", o: [{ l: "Put the paper on his place", d: "Then he knows that you know it", mk: "pineopen", r: "Abel sees the paper. Then he looks at you, one after the other, and writes more slowly than usual. “It is not nice to look under a chair,” says the slip. A little later there is another one. “But it is true.”" }, { l: "Put it back under the chair", d: "Nobody has seen anything", r: "You push the paper back with your foot. Abel comes in with 6 cups. He sits down, looks around, bends down, and puts the paper into his pocket. “A dealer sees everything,” says the slip, and nothing else." }] },
      rule: exam({
        1: { pos: "BTN", me: "AhJc", run: "Js8d3c5hQd", so: "f r6 f c f f b8", t: "“Today I do not ask what you have,” says the slip. “What do they have?”" },
        2: { pos: "BB", me: "KdTd", run: "Tc7s4hAc8d", so: "f f r5 f f c x x" },
        3: { pos: "CO", me: "9h9s", run: "KsQd5c2h7d", so: "f f r6 f f c x" },
        4: { pos: "BTN", me: "AsQs", run: "Qh9c6d3sKc", so: "f f r5 r16 f f c x" },
        5: { pos: "SB", me: "Jd9d", run: "9s5c2dAh6s", so: "f f f r5 c f x b5" },
        6: { pos: "BB", me: "6h5h", run: "7d4c2sKh3h", so: "f r6 f f f c x b7" },
        7: { pos: "HJ", me: "AdAc", run: "Kc9h5s2cJd", so: "f r6 f c f f b8 c", t: "“They only call,” says the slip. “What calls?”" },
        8: { pos: "BTN", me: "8h7h", run: "Ts6h2c3dQc", so: "f f f r5 f c x b6 c x" },
        9: { pos: "CO", me: "KcKs", run: "Jc8s4d9hAs", so: "r6 f r20 f f f c x b20 c x" },
        10: { pos: "BB", me: "Ac3c", run: "Kc8c4dTh2h", so: "f f f r5 f c x b5" },
        11: { pos: "SB", me: "QcQd", run: "Th5d2sAdTc", so: "f f f f r6 c b7 c" },
        12: { pos: "BTN", me: "KhQc", run: "Kd7c4s9d3h", so: "f r6 f c f f x" }
      }),
      must: { k: "clean", n: 82, t: "Decide at least 82% like the coach." }, aim: { k: "read", n: 4, t: "Say 4 times what somebody holds, and be right." },
      ev: [{ h: 4, who: "hanno", t: "“Maybe with a tape,” says Hanno. “He would only have to say everything once.” Then he hears what he has said." }, { h: 9, who: "yara", t: "“My magician could make an elephant disappear,” says Yara. “But sometimes he forgot a word. Then I said it for him, without moving my lips. Nobody ever noticed.” She stops, and she looks at her own lips in the window." }],
      w: "On the stairs Yara stands still. “We see his hands,” she says. “We know every move. Somebody only has to say it.” “Who?” asks Selma. “All of us,” says Yara. It is quiet on the stairs. Then Bertil tries it, softly: “Raise to 6.” Upstairs a light goes out.",
      l: "Nobody has really been at the table tonight, and you neither. On the stairs Yara stands still. “We see his hands,” she says. “We know every move. Somebody only has to say it.” “Who?” asks Selma. “All of us,” says Yara. Then Bertil tries it, softly: “Raise to 6.” Upstairs a light goes out." },
    { t: "What the dealer saw", by: "abel", a: `Tonight there are slips on the table before there are cards. Abel has written them at home, and he has dealt them like a hand, one to each of you.
“23 years ago I dealt for 6 people,” reads Selma. “Only once. The woman who always dealt was ill, and she asked me.”
“I was good,” reads Bertil. “I talked too much, but I was good.”
“That evening I saw something,” reads Yara.
“A dealer sees everything and says nothing,” reads Hanno. “So I said nothing.”
The last slip is yours. “2 months later their table was gone, and she was, too. That winter I lost my voice. I think it did not see what I needed it for.”`,
      rule: exam({
        1: { pos: "BB", me: "Td9d", run: "Ts6c2hKs4d", with: { BTN: "QhJh" }, so: "f f f r5 f c x b6 c x b18", t: "“They want you to believe something,” says the slip. “Do you?”" },
        2: { pos: "BTN", me: "AhQd", run: "Qs7c3d8h2c", with: { CO: "KdJd" }, so: "f f r5 c f f b7 c b18" },
        3: { pos: "CO", me: "8s8c", run: "9h5d2sJc3h", with: { BB: "7s6s" }, so: "f f r5 f f c x b5 r18" },
        4: { pos: "BB", me: "KdJd", run: "Kh9c4s5h8d", with: { HJ: "AcQc" }, so: "f r6 f f f c x b8 c x b22 c x b60", t: "“This is the last question of this hand,” says the slip, “and the only one that counts.”" },
        5: { pos: "HJ", me: "AsTs", run: "Tc6d3s3hJs", so: "f" },
        6: { pos: "BTN", me: "JhJs", run: "8d7s3cAh5d", with: { UTG: "KcQc" }, so: "r6 f f c f f b8 c b20" },
        7: { pos: "SB", me: "QhTh", run: "Qc8c5s2d9h", with: { BTN: "Kc6c" }, so: "f f f r5 c f x b6 c x b18" },
        8: { pos: "UTG", me: "KsTd", run: "KhTs4c7h2s" },
        9: { pos: "BB", me: "7h7c", run: "6s5h2dKcQs", with: { CO: "AdJd" }, so: "f f r5 f f c x b6 c x b16" },
        10: { pos: "CO", me: "AcKc", run: "Kd8c5h9dTd", so: "f f r5 f f c x" },
        11: { pos: "BTN", me: "5c4c", run: "Ac7c2sJh8h", so: "f f f" },
        12: { pos: "BB", me: "AhJd", run: "Jc9s6hTd3s", with: { SB: "Qs8s" }, so: "f f f f r6 c b7 c b20" }
      }),
      must: { k: "clean", n: 74, t: "Decide at least 74% like the coach." }, aim: { k: "win", n: 5, catch: 1, t: "Win 5 hands in which you have called or raised a bluff." },
      ev: [{ h: 5, who: "abel", t: "“What did you see?” asks Hanno. Abel writes for a long time, and then he tears it up. The next slip is shorter: “Not yet.” He does not push it over to Hanno. He pushes it over to you. “You do not have enough cards,” it says on the back." }, { h: 10, who: "abel", t: "When everybody is looking at the flop, one more slip lies next to your chips. “After the game I counted the deck,” it says. “52. Nothing was missing. But one of them was warm.”" }],
      w: "When you leave, Abel stands at the door and hands everybody their coat. In the pocket of yours you find a slip later, on the way to the station. “You see everything, too,” it says. “Do it better than I did.”",
      l: "When you leave, Abel stands at the door and hands everybody their coat. In the pocket of yours you find a slip later, on the way to the station. “You saw it today, and you did not trust yourself,” it says. “I know what that is like. It can be learned.”" },
    { t: "On the stairs", by: "bertil", a: `Bertil's chair is empty. He is standing on the stairs with his telephone, and the door is open.
“In the 88th minute,” he says. “Yes. It was in.” Then he does not say anything for a long time. Selma's foot looks for a brake.
When he comes back, he sits down and puts his chips in order. “He was the goalkeeper,” says Bertil. “He says that he told everybody that it was in. Every year at Christmas. Nobody has ever believed him.” He blows his nose. It sounds like a whistle. “He says thank you.”
Abel has the pencil in his hand, but he does not write. He is looking at the telephone.`,
      rule: exam({
        1: { pos: "HJ", me: "KhQh", run: "Jh7h3dAs5c", so: "f" },
        2: { pos: "BB", me: "8d5s", run: "8s8h2cKdTc", so: "f f f r5 f" },
        3: { pos: "CO", me: "TsTh", run: "9d6c2sQc4d", so: "f r6" },
        4: { pos: "BTN", me: "AdQh", run: "Ah9s4cTd3d", so: "r6 c c" },
        5: { pos: "UTG", me: "8c8h", run: "Kc8s2dJd5h" },
        6: { pos: "SB", me: "Ac5s", run: "5c3h9dKsQs", so: "f f f f" },
        7: { pos: "BTN", me: "JsTs", run: "9c8h2sQd3s", so: "f f r5 c f f b7" },
        8: { pos: "BB", me: "KdKc", run: "Qc7s3h6d9c", so: "f f r5 r18 f" },
        9: { pos: "CO", me: "Ah4h", run: "Kh9h7sAd2c", so: "f f" },
        10: { pos: "HJ", me: "JhTc", run: "Td4s2h8d6c", so: "r6" },
        11: { pos: "BTN", me: "6s5s", run: "7s4d3cAcKs", so: "f f f r5 f c x" },
        12: { pos: "SB", me: "AsAd", run: "Jc8c4s7c2h", so: "f r6 f f" }
      }),
      must: { k: "clean", n: 82, t: "Decide at least 82% like the coach." }, aim: { k: "win", n: 5, pos: "late", t: "Win 5 hands from the dealer's chair or the chair before it." },
      ev: [{ h: 4, who: "selma", t: "“What did he say, word for word?” asks Selma. “He asked if I was the one with the whistle,” says Bertil. “Then he laughed. He laughed for quite a while.”" }, { h: 9, who: "abel", t: "Abel clears his throat. It is a small, dry sound. 4 heads turn around at the same time. He shakes his head and writes: “Dust.”" }],
      w: "Tonight Bertil is the first one on the stairs. He takes 2 steps at a time. “He has invited me!” he calls up to you. “On Saturday! We will look at it again on video, the 2 of us!” It echoes through the whole house. Nobody has ever been that loud here.",
      l: "Your number is not good tonight, and for once nobody minds, not even Abel. Bertil is the first one on the stairs. He takes 2 steps at a time. “He has invited me!” he calls up to you. “On Saturday!” It echoes through the whole house. Nobody has ever been that loud here." },
    { t: "Loud and clear", by: "gunvor", f: ["night", 14], who: ["selma", "hanno", "yara", "bertil", "gunvor"], a: `The woman from the association has a hat, a briefcase and a list. “Gunvor,” she says. “I would like to hear the teacher.” She sits down on his chair.
Abel stands at the head of the table and deals. You can hear every single card. Hanno puts 6 chips into the middle, and then it is quiet. It is so quiet that Gunvor lifts her pen.
“Raise to 6,” says Selma, loud and clear.
“Call,” says Bertil. They can hear him down at the platform.
“Fold,” says Yara.
Gunvor looks up from her list. “I asked for the teacher,” she says.
“That is him,” says Hanno. “All of us are.”`,
      rule: exam({
        1: { pos: "CO", me: "AdKh", run: "Ks9d4c7s2h", so: "f r6" },
        2: { pos: "BB", me: "Jc9c", run: "Tc8d3c2sQc", so: "f f f r5 f c x b5" },
        3: { pos: "UTG", me: "AhTd", run: "Th8c5d3sJh" },
        4: { pos: "BTN", me: "7d7h", run: "Ad7c4s9c2d", so: "f r6 c" },
        5: { pos: "SB", me: "KcTs", run: "Td6h2cJs8s", so: "f f f f" },
        6: { pos: "HJ", me: "QdQc", run: "AsJd5h8h3d", so: "f r6 f c f f b7 c", t: "“There is an ace,” says the slip. Gunvor writes down that it was only a slip." },
        7: { pos: "BB", me: "6d3d", run: "6c3s9sKdQh", so: "f r6 f f f" },
        8: { pos: "CO", me: "AsQs", run: "Js8s2dTc4s", so: "r6 f c f f f b8" },
        9: { pos: "BTN", me: "Kd9d", run: "Kc5s3hAc7h", so: "f f f" },
        10: { pos: "UTG", me: "9s8h", run: "TsJd7cQh2c" },
        11: { pos: "BB", me: "AcJh", run: "Jd8s4d5c8d", so: "f f r5 f f c x b6 c x b17" },
        12: { pos: "HJ", me: "KsKh", run: "Tc9h4h2sJc", so: "f" },
        13: { pos: "SB", me: "4h4d", run: "Qs9c4c6sAd", so: "f f f r5" },
        14: { pos: "BTN", me: "AhQc", run: "Qd8d3h5s9h", so: "f f f r5 f c x", t: "“The last one,” says the slip. “It was written for you.”" }
      }),
      must: { k: "clean", n: 82, t: "Decide at least 82% like the coach." }, aim: { k: "wrong", n: 2, t: "Make no more than 2 mistakes." },
      ev: [{ h: 4, who: "bertil", t: "“Check,” says Selma. “Check,” says Hanno. “Bet 12,” says Bertil in his voice for 20,000 people. In the shop downstairs something falls off a shelf." }, { h: 10, who: "gunvor", t: "“And if one of them is ill?” asks Gunvor without looking up. “Then there are still 3,” says Yara. “4,” says Hanno and looks at you." }],
      w: "Gunvor puts on her hat. “Paragraph 4 has not been met,” she says. “The teacher does not speak.” She writes something, and nobody breathes. Then she turns the list around, so that everybody can read it. “I have never heard a school so clearly,” it says. “I will be back in 5 years,” says Gunvor.",
      l: "“The new one at the end of the table makes mistakes,” says Gunvor and puts on her hat, “and does not look at anybody afterwards. That is what I came for.” She turns her list around, so that everybody can read it. “I have never heard a school so clearly,” it says. “I will be back in 5 years,” says Gunvor." }
  ],
  match: { t: "One word", f: ["duel", 1000, 8], rule: { hints: 0, mute: 1 }, a: `The others have gone down to celebrate. You can hear Bertil in the street. He is telling somebody about the 88th minute, and this time the ball is in.
You are alone with Abel. “I cannot examine you any more,” says the last slip. “I can only play against you.” 1,000 chips for each of you, and the blinds go up every 8 hands. Nobody helps you, and nobody says if it was right.
He takes the deck, and then he waits. You wait, too. He opens his mouth. It takes a while, as if somebody had to look for something in a room that has been locked for 22 years.
“Deal,” says Abel.`,
    w: "Abel looks at the empty table in front of him. He already has the pencil in his hand, out of habit. Then he looks at it, and he puts it down. “Good,” he says. That makes 2 words.",
    l: "Abel pushes all the chips together. He already has the pencil in his hand, out of habit. Then he looks at it, and he puts it down. “Again?” he says. That makes 2 words. It seems that he likes it." }
});
})(typeof self !== "undefined" ? self : this);
