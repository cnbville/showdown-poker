/* The border, the second visit: everything that was taken away in 31 years has to go back, and 3 questions stand on the new form. What the parts of a second visit mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "border2", of: "border", shape: "three", after: 44, mid: 3, hints: 4, f: ["night", 16], lesson: "post-facing-a-bet",
  line: "40 letters went out, 112 people came, and all of them say: that is mine.", skill: "Ask 3 questions before you pay",
  how: "When somebody bets, do not answer right away. Ask 3 questions first, as they do at the border. What do you have? A strong hand, a good one, a medium one, a draw, or nothing. What does it cost? Look at the bet next to the pot: a third of it is cheap, half is normal, all of it is expensive, and for an expensive bet you need a better hand. And who is behind you? Whoever has not said anything yet can still raise. A medium hand pays once, a good one pays longer, and with nothing you do not get in line at all.",
  letter: ["radek", `I confiscated all of it in a country in which I was not allowed to. So I wrote 40 letters. PLEASE COME AND PICK UP WHAT IS YOURS.
112 people came. The line begins at my counter and ends at the yellow line, which is only paint.
And they are lying again! For 31 years they all said: that is not mine. Now they all say: that is mine. I have 11 umbrellas, and 26 people recognize them.
I have made a new form. It has 3 questions, and nobody has gotten past the 3rd one so far. I need an assistant with a pen of their own.
It is raining, too. I am terribly sad about all of this.`],
  now: {
    milos: { style: "tag", who: "71, lives behind the house now, next to his garden. The daughter comes on Sundays and takes a bucket of it along for her balcony.", habit: "Milos has nothing in his suitcase any more, it is all behind the house, where everybody can see it. When he has something good, he puts it on the table and asks for the full price.", beat: "What he offers is what he has. Pay for it with a really good hand, or let him sell it to somebody else.", first: "Good evening. Mind the beans when you go around the house.", up: "Take it. It grows back.", down: "Fresh from behind the house." },
    bohdan: { style: "lag", own: { bold: 1.15 }, who: "58, complaints, 3rd floor. For 30 years he listened. This time he has brought his own along on vacation.", habit: "Bohdan does not nod any more. He complains, loudly and with great pleasure, and he does it with raises. Often there is no reason for it at all.", beat: "Listen to him with a good pair and let him talk. Not every complaint has a reason.", first: "Good evening. I would like to complain about the weather.", up: "I would like to speak to somebody about this!", down: "At last somebody takes me seriously.", seen: "I had no reason. It was wonderful." }
  },
  a: `The line starts 200 yards before the house. “What is there to get here?” asks somebody who has just joined it. Nobody knows, but it has to be something good.
At the front door they all stumble, one after the other. “Stone number 8,” says Radek each time and lifts his cap. He looks terribly sad, so he must be having a wonderful time.
There are 2 counters now. HERE, it says above one of them, and OVER THERE above the other. “Where is over there?” you ask.
“That depends on where you come from,” says Radek and puts a pile of forms into your arms. {borderyes?“You said yes back then. You are the right person for this.”|“You said nothing back then. So you know how they do it.”}`,
  b: `Radek goes through the train with his lamp, as he does every night. Only the question is new. “Anything to pick up?” he asks.
The conductor is holding her punch, and she forgets to punch.
“How long do you keep something?” she asks.
“31 years,” says Radek. “That is the rule.”
She counts. You can see it on her fingers, one whole hand and 3 of the other one.
“Then I still have 8,” says the conductor.
“It is not here,” says Radek. “I have looked.”
“No,” she says. “I know where it is.”
Outside, stone number 8 goes by. On top of it somebody is turning a crank.`,
  parts: [
    { t: "112 people", by: "milos", a: `Radek holds up his new form. WHAT DO YOU HAVE? WHAT DOES IT COST? WHO IS STANDING BEHIND YOU? “At the 3rd one they all give up,” he says. “They do not turn around.”
The first man in the line would like to have his suitcase back. “What color is it?” you ask.
“Which ones do you have?” asks the man.
In between you play cards, 3 people at each counter, because that is how Radek finds out what is true. At yours sit Milos, with soil on his knees, and Vlasta, with a small black suitcase on hers.
“Good evening,” says the suitcase. “We live here now.”`,
      aim: { k: "most", n: 1, t: "Serve the line quickly: win more hands than the 2 others at your table." },
      ev: [{ h: 5, who: "vlasta", t: "“I would like to have the gold watch,” says the next man. “We do not have a gold watch,” says Vlasta. “Then the silver one,” says the man. “Question 1,” says the suitcase. “He has nothing. Next, please.”" }, { h: 11, who: "milos", t: "“What do you do with a line like that?” you ask. “The same as with beans,” says Milos. “You cannot pull it. You can only make sure that everybody gets water.” Then he goes out into the rain with a tray full of tea." }],
      w: "By 10 at night you have given back 1 single thing. It is a trumpet without a mouthpiece. The old woman to whom it belongs has brought the mouthpiece along. “It was in my coat pocket,” she says. “17 years.” She puts it in and plays 3 notes. After that nobody in the line lies for a whole minute.",
      l: "“They were faster than you,” says Milos. By 10 at night you have given back 1 single thing. It is a trumpet without a mouthpiece. The old woman to whom it belongs has brought the mouthpiece along. “It was in my coat pocket,” she says. “17 years.” She plays 3 notes. After that nobody in the line lies for a whole minute." },
    { t: "11 umbrellas", by: "hedvika", a: `It is raining, so today it is the turn of the umbrellas. There are 11 of them, and 26 people recognize them.
“Black, with a handle,” says the first one. “Black, with a handle,” says the 2nd one.
“And what is it worth to you?” asks Hedvika. That is question 2. It is worth a lot to all of them. It is raining very hard.
“Question 3,” says Hedvika to a big man with a wet beard. “Who is standing behind you?”
He does not know. So he turns around, as the first person in 3 days. Behind him stands an old woman with a newspaper over her head, and it is coming apart.
The man looks at the umbrella. “It has a long handle,” he says slowly. “There is room on it for 2 hands.”`,
      aim: { k: "win", n: 2, over: "bohdan", t: "Do not let a complaint scare you: win 2 hands in which Bohdan has bet or raised." },
      ev: [{ h: 5, who: "bohdan", t: "“The soup is hot, the chair is soft, and everybody is friendly to me,” says Bohdan. “That is no way to treat a person who has come here to complain.” He has never looked so happy. “I will put that in writing,” he says." }, { h: 11, who: "hedvika", t: "“I have drawn a new map,” says Hedvika. “There is no line on it, only a stone and everybody who has stumbled over it.” Her office has called again. “They asked where the border is now. I told them that they are welcome to come and stumble.”" }],
      w: "In the evening all 11 umbrellas are gone. Under each of them walk 2 people, and under some of them 3. The last one has a hole, and 4 people wanted it. “And whose were they?” asks Radek. Hedvika looks at her list. “Nobody asked about that any more,” she says. “But it comes out even. 26.”",
      l: "“You gave in too often,” says Bohdan. “I speak as an expert.” In the evening all 11 umbrellas are gone. Under each of them walk 2 people, and under some of them 3. “And whose were they?” asks Radek. Hedvika looks at her list. “Nobody asked about that any more,” she says. “But it comes out even. 26.”" },
    { t: "Every second note", by: "radek", a: `An old man comes to the counter with a crank in his coat pocket. His name is Vojta, and he is 81.
“What do you have?” asks Radek.
“The crank,” says Vojta. “You have the rest.”
Radek brings half a barrel organ out of the evidence room. “Half,” he says. “I have always wondered about that.”
“Whole ones were not allowed over there,” says Vojta. “So I went over twice.” He puts the crank in and turns it. It is a waltz, but only every second note comes out. In between there is a hole each time, as long as a note.
“And the others?” asks Milos.
“They were in the first half,” says Vojta. “That one had gotten over there already.”`,
      aim: { k: "cost", n: 8, t: "Ask your 3 questions: give away no more than 8 chips with your mistakes after the flop." },
      ev: [{ h: 5, who: "radek", t: "“26 years ago,” says Radek. “He looked at the floor the whole time, and I thought that he was ashamed.” “I was looking at my barrel organ,” says Vojta from the stove. “You had put it down on my foot.”" }, { h: 11, who: "milos", t: "Vojta hums his waltz. At every second note he stops and waits politely. “In the first years I still knew the others,” he says. Milos gives him 5 beans and a pot. “They need 8 days until you can see something,” he says. “It is good to wait for something that comes.”" }],
      w: "In the night half a waltz comes through the wall, one note and one hole, one note and one hole. You are already nearly asleep when you notice it. Far away, on the other side of the meadow, somebody is humming along, very quietly. And they are only humming the holes.",
      l: "“You answered too quickly,” says Radek. “I know that. It is a nice feeling, and it costs something.” In the night half a waltz comes through the wall, one note and one hole, one note and one hole. You are already nearly asleep when you notice it. On the other side of the meadow somebody is humming along, very quietly. And they are only humming the holes." },
    { t: "5 floors of cake", by: "vlasta", a: `The wedding cake has 5 floors, and Radek has dusted it every Saturday for 19 years. Now a man and a woman stand in front of it with 3 children.
“Is it yours?” asks Vlasta.
“It was,” says the woman. “80 guests were waiting for it. So everybody ran home and got something to eat, and then they stayed for 3 days.”
“It was the best wedding that the valley has ever had,” says the man.
“And now you would like to have it back?”
They look at each other. “We wanted to say thank you,” says the man to Radek.
Radek smiles from one ear to the other. So it must have hit him very hard.`,
      aim: { k: "win", n: 1, calls: 2, t: "Hear somebody out: call in 2 rounds after the flop, and win that hand." },
      ev: [{ h: 5, who: "vlasta", t: "“And who is coming for me?” asks the suitcase. “You are not on the list,” says Vlasta. “31 years of evidence, and nobody wants to have me?” “I have picked you up already,” says Vlasta. For a while there is not a sound. “Good,” says the suitcase then." }, { h: 11, who: "bohdan", t: "A letter has come from a lodge in the north. I HEAR THAT YOU HAVE A SKI, it says. WHAT DOES IT COST IF I TAKE ONLY ONE? “A complaint?” asks Bohdan full of hope. “An offer,” says Vlasta. “With a candle in it.”" }],
      w: "The smallest child knocks on the cake, and it sounds hollow. “Only the bottom floor was ever a cake,” says the woman. “The 4 others are made of plaster. More than that was too expensive for us.” Radek has dusted them 988 times. “I knew that,” he says and looks her right in the eye.",
      l: "“You did not hear them out,” says Vlasta. The smallest child knocks on the cake, and it sounds hollow. “Only the bottom floor was ever a cake,” says the woman. “The 4 others are made of plaster. More than that was too expensive for us.” Radek has dusted them 988 times. “I knew that,” he says and looks her right in the eye." },
    { t: "The other half", by: "hedvika", a: `At 7 in the morning Jarmila does not wave. For the first time in 26 years she comes across the meadow, and she is pushing a wheelbarrow with a blanket over it.
“Anything to declare?” asks Radek, because nothing else occurs to him.
“Yes,” says Jarmila and pulls the blanket off. Under it stands half a barrel organ. “It was my first week. I thought that it was a cupboard. When you bump into it, it says something.” She goes red under her cap. “I bumped into it quite often. In the evenings.”
“You had it the whole time?” asks Radek.
“You never asked,” says Jarmila. “You only waved.”`,
      aim: { k: "cool", lost: 5, n: 0, t: "Start again with question 1 every time: after every hand that costs you 5 chips or more, play the next one without a mistake." },
      ev: [{ h: 5, who: "hedvika", t: "“For 26 years he had the first note, the 3rd and the 5th,” says Hedvika, “and she had the 2nd, the 4th and the 6th.” She has measured the meadow. “And 340 steps in between. I will not draw that on a map. Nobody would believe it.”" }, { h: 11, who: "radek", t: "“And what does it cost me?” asks Jarmila. That is question 2. Radek turns his cap around in his hands. “I would have to ask question 3 first,” he says. “Who is standing behind you?” “Nobody,” says Jarmila. “I live alone.” Radek has never looked so unhappy. It is beautiful to see." }],
      w: "They push the 2 halves together, from the left and from the right, and there is a click. Then nobody knows what to say. “It has to be tuned,” says Radek. “It has to be filled in,” says Jarmila and takes out a form. They fill it in together. It takes them until 2 in the morning, and it has 6 lines.",
      l: "“You were still thinking of the hand before,” says Hedvika. “I count along, too.” They push the 2 halves together, from the left and from the right, and there is a click. Then nobody knows what to say. “It has to be filled in,” says Jarmila at last and takes out a form. They fill it in together. It takes them until 2 in the morning, and it has 6 lines." },
    { t: "The end of the line", by: "milos", a: `The whole barrel organ does not fit through the door. So it stands on stone number 8, one half over here and the other one over there, and Vojta puts in the crank.
The first note comes from Radek's half, the 2nd one from Jarmila's. It gets quiet outside. 70 people are still standing there. But they have been standing behind each other for 6 days, and by now they know what everybody is called.
The big man with the wet beard turns around, to the old woman with the newspaper. “May I?” he asks.
After that it is not a line any more. It is a circle.`,
      c: { t: "Somebody pulls at your sleeve. It is Hedvika. “I can only do it when I count,” she says.", o: [
        { l: "Dance with Hedvika", mk: "borderdance", r: "“1, 2, 3,” counts Hedvika, “1, 2, 3.” 2 times around the house, over the stone, past the beans, and back over the stone. “How many steps was that?” you ask when you can breathe again. “I do not know,” says Hedvika. She is quite shocked. Then she laughs.", aim: { k: "win", n: 1, show: 1, pot: 40, t: "Dance: win a pot of 40 chips or more with open cards." } },
        { l: "Stay at the counter", mk: "bordercounter", r: "“Somebody has to stay,” you say. “I used to say that, too,” says Radek and pushes his chair over to you with his foot, because it is the better one. Then he goes outside. You guard 1 ski, and through the open door you can see all of them. It is the best seat.", aim: { k: "wrong", n: 2, t: "Somebody has to stay at the counter: make no more than 2 mistakes." } }] },
      ev: [{ h: 5, who: "bohdan", t: "“I would like to complain about the music,” says Bohdan, who is quite out of breath. “It stops every time.” Vojta turns the crank faster. “You see?” says Bohdan. “It helps. You only have to say something.”" }, { h: 11, who: "milos", t: "Milos gives everybody who leaves a small paper bag. There are 5 beans in it, and ONLY FOR THE WEEKEND is written on it. “But they need the whole summer,” says a woman. “That is how it starts,” says Milos." }],
      w: "At midnight the evidence room is empty, except for 1 ski and a nail in the wall. Radek takes the sign off the door, turns it around and writes on the back. ANYTHING TO PICK UP? “But they have all been here,” says Vlasta. “Not all of them had an address,” says Radek. He looks over at the rails.",
      l: "“They danced past you,” says Milos. At midnight the evidence room is empty, except for 1 ski and a nail in the wall. Radek takes the sign off the door, turns it around and writes on the back. ANYTHING TO PICK UP? “But they have all been here,” says Vlasta. “Not all of them had an address,” says Radek. He looks over at the rails." }
  ],
  match: { t: "3 questions", f: ["duel", 1500, 8], a: `Radek and Jarmila have danced for 3 hours, for personal use, with one foot over here and one over there. Now he sits across from you with his shoes off, and he looks as unhappy as a person can look.
“What do you have?” he asks and deals. “What does it cost? And who is standing behind you?”
“Nobody,” you say. “There are only 2 of us.”
Radek looks past your shoulder, out to the rails, where a lamp will come by in an hour. “Are you sure?” he asks.
1,500 chips each. “Take your time,” he says. “There is nobody left in the line.”`,
    w: "“You asked all 3,” says Radek. “I could see it. First you looked at your cards, then at my chips, and then over your shoulder.” He takes a form and fills it in for you. WHAT DO YOU HAVE? A TORN DECK. WHAT DOES IT COST? STILL OPEN. WHO IS STANDING BEHIND YOU? There he thinks for a while. ALL OF THEM, he writes.",
    l: "“You only asked 2 of them,” says Radek and pulls in the chips. “Everybody forgets one. And it is always the one that would have been the cheapest.” He puts a new form in front of you, an empty one. “I will ask you again tomorrow,” he says. “That is my job, on both sides.”" },
  last: { me: "KdJd", him: "Qh9h", run: "Js6h2cTd4s", t: "Radek has come by the night train. “As a passenger,” he says. “I was asked if I had a ticket.” He looks terribly sad, and he cannot sit still for a second. “I had one!” Then he deals, and he asks you 3 questions with his eyebrows alone.", x: "Radek takes his lamp and goes over to the woman in uniform. “Anything to pick up?” he asks. She looks up. “Is it still here?” she asks, very quietly. Radek looks at the chair, at the 7 cups, and at everybody who is sitting around them. “It looks like it,” he says." },
  chair: ["Anything to pick up?", `“On the last Saturday of the year,” you say. You tell Radek about the waiting room above platform 1, about 7 cups, and about a chair on which nobody has sat for 23 years.
“So somebody has left something there,” says Radek.
“Her place,” you say.
He takes out an empty form and fills in the first line. WHAT IS IT? A CHAIR. “23 years,” he says. “After 31 it would be gone. I would have to give it to somebody else.” That seems to frighten him. He puts his cap on. “I have never been on that train,” he says. “I have only ever walked through it.” Then he folds up the form and puts it into his breast pocket. “I will ask her,” he says. “Somebody has to ask. Otherwise nobody ever picks anything up.”`]
});
})(typeof self !== "undefined" ? self : this);
