/* The Lighthouse, the second visit: a gray box that writes the same line 240 times an hour, and 5 people who can wait. What the parts of a second visit mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "lighthouse2", of: "lighthouse", shape: "season", after: 32, mid: 3, hints: 4, top: 2, f: ["night", 20], lesson: "af-they-checked",
  line: "240 times an hour the gray box writes the same line: nobody there.", skill: "Hear the bet that does not come",
  how: "Somebody raises before the flop, and then checks on the flop. That is not nothing, that is news. With a good pair nearly everybody would have bet. So most of the time they have little, and nobody wants this pot. Take it. Bet about 3 quarters of the pot on the next card, even with nothing, and more than half of the time they give up. If you have a really good hand yourself, you may wait once more and let them come. Only against somebody who calls everything leave the bluff out, and bet your pairs instead.",
  letter: ["signe", `The box has called me. I did not know that it can do that. It said nothing, it only listened for a while, and then it hung up.
Marlon says that it has been writing the same line since the fall, every 15 seconds. LIGHT ON. NOBODY THERE. On Saturday somebody comes from the head office, with a screwdriver.
The 5 of us are going up once more. Torvald left on Thursday, so that he will be on time.
Come, too. You are in its book.
Signe`],
  now: {
    frode: { style: "tag", own: { bold: 1 }, sign: { on: "good", p: .8, noise: .07, did: "began to talk", t: ["“That reminds me of the spoon,” says Frode suddenly.", "Frode begins to tell you about the soup of March.", "“Did you know that gulls can count?” asks Frode.", "Frode clears his throat. “There was a winter once,” he begins."] }, habit: "Frode has told everything that he had to tell. He sits there and listens. When he starts to talk, he has something.", beat: "As long as he is quiet, the small pots belong to you. When he starts with the spoon, get out.", first: "Good evening. No, that was all. I have become a good listener.", up: "Yes. That is how it goes.", down: "Oh! That is just like with the … no. You know it already." },
    signe: { own: { glue: 1.25, sly: 1.1 }, habit: "Since the fall Signe has been sleeping at night, 8 hours. Now she gets tired at 11 like everybody else, and she stays in hands that she used to fold.", beat: "Bet your good hands. When she is tired, she likes to have a look. When she sits up straight, be careful.", first: "Mind your head. I had forgotten how low it is myself.", up: "That was yours. I was just thinking of my bed.", down: "It came around again. I had nearly forgotten how that feels." }
  },
  a: `On this stretch the conductor turns off her lamp. The beam comes over the sea, goes through all the cars and is gone again.
“It is on time,” you say.
“It always is,” says the conductor. “But since the fall it has been looking for something.” She says it as other people talk about the weather.
Nobody opens the door of the tower for you. It is not locked. On every landing stands an empty chair with a blanket over it. From far above you can smell coffee. Somebody up there is whispering, and it takes you 3 floors until you believe it: it is Ebba.`,
  b: `You have brought the conductor a strip of paper that is as long as your arm. It is from the book of the box. LIGHT ON. NOBODY THERE, it says, again and again. She reads it while she walks.
“What is that?” she asks and puts her finger on a line.
TRAIN, 4 MINUTES LATE. SOMEBODY AT THE LAST WINDOW.
“That is in there every night,” you say. “For 3 months it was the only line without an error.”
The conductor does not say anything. Then she turns off her lamp, goes to the last window and stands there. The beam comes over the sea, and this time it stays a little longer. Maybe that is only because of the curve.`,
  parts: [
    { t: "Somebody there?", by: "torvald", a: `The screen of the box is as big as a stamp. LIGHT ON, it says. NOBODY THERE. 15 seconds later it says the same thing.
“240 times an hour,” says Marlon. He has grown a beard, and it does not help. “260,000 times since the fall. The head office says that it is broken. On Saturday they will reset it.”
“What does that mean?” asks Frode.
“Then it forgets everything. The horn, the whale, all of you.”
The 5 of them look at each other. Then Torvald sits down on the chair next to the box, takes out the cards and waits. The screen blinks. SOMEBODY THERE? it asks.`,
      aim: { k: "most", n: 2, t: "Take what nobody wants: be one of the 2 who win the most hands, however small they are." },
      ev: [{ h: 6, who: "torvald", t: "“When did you start on the stairs?” you ask Torvald. “On Thursday.” “Today is Monday.” “I had the wind behind me,” says Torvald." }, { h: 14, who: "ebba", t: "“What does it want?” whispers Ebba. She only whispers now, since the big ship said goodbye to her. “It wants to know whether we will stay,” says Signe. The green light blinks. It writes that down." }],
      w: "“Good,” says Torvald. When he gets up, he puts his cushion on the chair so that it does not look so empty. 15 seconds later the screen changes. SOMEBODY THERE, it says. And after a while, one line below: CUSHION? At 10 the light goes dark, 3 times, and across the bay somebody answers. That it can still do without any mistake.",
      l: "“I had nothing,” says Torvald. “You did not hear it.” When he gets up, he puts his cushion on the chair so that it does not look so empty. 15 seconds later the screen changes. SOMEBODY THERE, it says. And after a while, one line below: CUSHION? At 10 the light goes dark, 3 times, and across the bay somebody answers." },
    { t: "A gap for the horn", by: "ebba", a: `Ebba speaks so softly now that all of you have to lean forward. She is just asking for the sugar when there are words on the screen. THE TRICK IS, it says. Then nothing comes. You wait. A whole minute goes by.
THAT YOU DO NOT TALK AGAINST IT, it says then.
“That is mine,” whispers Ebba. She has put her hand over her mouth. “It has kept that.”
Once a minute the box leaves a gap, for a horn that was taken away 30 years ago.
“You can hear a lot in a gap,” says Ebba to you. “Tonight I will ask you what.”`,
      aim: { k: "quiz", n: 2, t: "Ebba asks what you have not heard. Answer 2 of her 3 questions correctly." },
      quiz: [
        { h: 3, who: "ebba", t: "“I raise before the flop, and you call,” says Ebba softly. “A king comes, and 2 small cards. You check, and I check, too. What did you not hear?”", o: [["A bet, so she hardly has a king", 1, "“I would have bet a king,” whispers Ebba. “Everybody does.” So hardly any king is left. Most of what she has now is nothing, and the rest is mostly a small pair. That was a whole sentence, and it was only a gap."], ["Nothing, she is only tired", 0, "Ebba is never tired. With a king she would have bet, and nearly everybody would. So hardly any king is left. Most of what she has now is nothing, and the rest is mostly a small pair. That was a whole sentence, and it was only a gap."], ["A king that is hiding", 0, "It happens, but not often. With a king nearly everybody bets, because they want to be paid. So hardly any king is left. Most of what she has now is nothing, and the rest is mostly a small pair. That was a whole sentence, and it was only a gap."]] },
        { h: 9, who: "ebba", t: "“The next card is a 5,” whispers Ebba. “You are first, and you have nothing at all. 11 chips lie in the middle, and nobody has asked for them. What do you do?”", o: [["I bet 8", 1, "8 for 11 has to work 42 times out of 100, and here it works about 60 times. “I would have let you have it,” whispers Ebba. “You only have to say it out loud. I should know.”"], ["I check, too", 0, "Then the pot lies there and belongs to whoever is lucky. If you bet 8 for the 11, it has to work 42 times out of 100, and here it works about 60 times. “You have to say it out loud,” whispers Ebba. “I should know.”"], ["I put in all my chips", 0, "That works a little more often, but you risk 190 for 11, and the one time that somebody has a king is very expensive. 8 are enough. That works about 60 times out of 100. “You do not have to shout,” whispers Ebba. “I should know.”"]] },
        { h: 15, who: "ebba", t: "“And now you have the king yourself,” whispers Ebba. “I have checked, the 5 comes, and it is your turn. What do you do?”", o: [["I check once more", 1, "“Then I think that nobody wants it,” whispers Ebba, “and I bet with nothing.” Or she gets a small pair and pays you on the last card. If you bet now, more than half of the time she is gone. You may leave a gap yourself."], ["I bet a lot, I am ahead", 0, "You are ahead, but more than half of the time she is gone then. If you check once more, she often bets with nothing, or she gets a small pair and pays you on the last card. You may leave a gap yourself."], ["I fold, it is a trap", 0, "With a king you are nearly always ahead here. Check once more. She often bets with nothing then, or she gets a small pair and pays you on the last card. You may leave a gap yourself."]] }],
      ev: [{ h: 6, who: "frode", t: "“It has the whale, too,” says Frode. He is reading in the book of the box. “All of it. With the spoon.” He turns a page. “It says here that I told it 14 times.” He thinks about it. “I only remember 9.”" }, { h: 12, who: "ebba", t: "“My sister has a canary,” whispers Ebba. “In my first week at home I told him about the horn. Now he sings for a minute, and then he waits.” She sounds a little proud." }],
      w: "“You have good ears,” whispers Ebba. At midnight the box leaves its gap, and right into the gap, from very far out, comes the horn of a ship. It is deep, and you can feel it in your teeth. For a long time nothing is on the screen. HORN, it says then. And one line below, a minute later: THANK YOU. Ebba has to blow her nose, and she does it without any noise.",
      l: "“You have to listen to what is missing,” whispers Ebba. At midnight the box leaves its gap, and right into the gap, from very far out, comes the horn of a ship. It is deep, and you can feel it in your teeth. For a long time nothing is on the screen. HORN, it says then. And one line below, a minute later: THANK YOU. Ebba has to blow her nose." },
    { t: "Whale?", by: "frode", a: `Frode has a radio at home now. In the fall he talked to 3 ships every night, to a weather station and to a man on an ice floe. “And then I was finished,” he says. “I had told everything. It got quiet, and it was not bad at all.”
The box does not like it. Every 15 seconds there is something new on the screen. WHALE? it says. SPOON? GULL?
“It wants you to tell it something,” says Solveig.
“But it knows everything already,” says Frode. He looks at the small screen for a while. “Nobody has ever asked me for the whale,” he says. “I always started all by myself.”`,
      c: { t: "“What do you tell somebody who already knows everything?” Frode asks you.", o: [{ l: "“The same thing once more”", mk: "lightwhale", r: "“There was a whale once,” Frode begins. “It stayed for a whole winter.” The green light blinks faster. It knows what is coming, and it is looking forward to it." }, { l: "“Ask it something”", mk: "lightfall", r: "Frode clears his throat. “And you?” he asks the box. “What was your fall like?” The screen stays empty for 3 rounds. LONG, it says then." }] },
      aim: { k: "win", n: 1, air: 2, t: "Nobody wants the pot? Win a hand with nothing, with a bet on the turn or on the river." },
      ev: [{ h: 6, who: "signe", t: "“You wanted to sleep,” you say to Signe. “8 hours,” says Signe. “Every night, since the fall. And somebody told me that it is overrated!” She yawns so much that she has to hold on to the table. Torvald looks into his cup." }, { h: 14, who: "frode", t: "Frode opens his mouth. 3 people put down their coffee at once and look at him. “Nothing,” says Frode. “I only wanted a cookie.”" }],
      w: "{lightfall?Frode has asked, and so the box has asked him, too.|Frode has told it the whole winter, with the spoon and with everything.} It is almost morning when something appears on the screen that nobody has ever said to him before. AND THEN? it says. Frode opens his mouth, and he has to think. “I do not know,” he says. “I have never gotten that far. Somebody always had to go.”",
      l: "“You did not take it, and nobody else wanted it,” says Frode. {lightfall?He has asked, and so the box has asked him, too.|He has told it the whole winter, with the spoon and with everything.} It is almost morning when something appears on the screen that nobody has ever said to him before. AND THEN? it says. Frode has to think. “I do not know,” he says. “I have never gotten that far. Somebody always had to go.”" },
    { t: "7 minutes, no birds", by: "solveig", a: `On Thursday Marlon finds the page that the head office is so angry about. November 9, 2:10 to 2:17. LIGHT OFF.
“It cannot do that,” says Marlon. “There is not even a button for it.”
Everybody here knows this number. Solveig puts on her glasses. CAUSE: BIRDS? it says behind it. And one line below: NO BIRDS. NOBODY AT THE WINDOW.
It gets very quiet around the table.
“We told it about that night,” says Signe. “That all of you were standing at the window back then.”
“So it wanted to know whether somebody is still looking,” says Solveig. She folds her glasses, and for that she needs a while.`,
      aim: { k: "win", n: 2, pos: "blind", flop: 1, t: "Win 2 hands from the blinds after the flop, where you have to say something first." },
      ev: [{ h: 6, who: "ebba", t: "“I was standing at the window,” whispers Ebba. At first you think that it was the wind. “In November. In my nightgown. I thought: it has its reasons.”" }, { h: 13, who: "frode", t: "“I was on the radio,” says Frode. “I stopped talking.” Torvald pushes a chip back and forth. “I saw it, too,” he says after a while. Then nobody says anything for a whole round." }],
      w: "“So we did it again,” says Solveig. “Everybody saw it, and nobody said anything.” She pulls Marlon's keyboard over and types with 2 fingers: I SAW IT. S. Behind her the others are standing in line, Torvald too. The box thinks about it for a whole minute. Then the old line disappears, letter by letter. 5 AT THE WINDOW, it says now.",
      l: "“You could have said something, too,” says Solveig when she sees your chips. “But so could we.” She pulls Marlon's keyboard over and types with 2 fingers: I SAW IT. S. Behind her the others are standing in line, Torvald too. The box thinks about it for a whole minute. Then the old line disappears, letter by letter. 5 AT THE WINDOW, it says now." },
    { t: "31 things", by: "signe", a: `The woman from the head office has come a day early, because of the stairs. Her case has room for 12 screwdrivers.
“A box has to do 2 things,” she says and shows you her list. “Light on, light off. This one does 31. It leaves gaps. It says good night. It asks for a whale.”
“And is the light on?” asks Signe.
The woman looks up. It is on.
“It works without anybody next to it,” she says. “That is what it was built for.”
“So do we,” says Torvald.
She looks at him for quite a while. Then she puts down her case. “Tomorrow at noon,” she says.`,
      aim: { k: "row", n: 10, st: 1, t: "Decide well 10 times in a row after the flop." },
      ev: [{ h: 6, who: "solveig", t: "“She has not looked at her list for 5 minutes,” says Solveig without moving her lips. “She is looking at the glass.” It is the voice that she otherwise uses for birds, so that they do not fly away." }, { h: 13, who: "signe", t: "“In the first month I got up every night,” says Signe. “From my window you can see the tower. I looked whether it was burning.” “And when it was burning?” asks Torvald. “Then I went to sleep,” says Signe. “That was new.”" }],
      w: "“I am awake again,” says Signe, and she looks as if she was surprised about it. At 3 in the morning somebody is sitting on the stairs, one landing below, with a cup in her hand. It is the woman from the head office. “I only wanted to look whether it is burning,” she says. “And?” you ask. “It is burning.” She does not get up. “I will look again in a minute.”",
      l: "“I am tired, and you still fell for it,” says Signe kindly. At 3 in the morning somebody is sitting on the stairs, one landing below, with a cup in her hand. It is the woman from the head office. “I only wanted to look whether it is burning,” she says. “And?” you ask. “It is burning.” She does not get up. “I will look again in a minute.”" },
    { t: "12 screwdrivers", by: "torvald", a: `On Saturday at noon the woman is standing in front of the box with a screwdriver in her hand. LIGHT OFF, it says on the screen. DAY. 7 THERE.
“7?” she asks.
“The 5 of them, our guest and me,” says Marlon.
The green light blinks. 8 THERE, it says.
Nobody says anything. In this room there are now 6 people who can wait, and one box. The woman looks at the screwdriver. Then she puts it back into her case. There are 12 places, and each of them has its own shape.
“I have to see it at night,” she says. “Otherwise I cannot write anything about it.”
Torvald moves a chair over to her with his foot.`,
      aim: { k: "win", n: 1, catch: 1, t: "Somebody bets with nothing. Do not believe it, call or raise, and win the hand." },
      ev: [{ h: 6, who: "torvald", t: "“It is a good box,” says Torvald. He folds. “It waits.” He folds again. “Not many can.” Those were 3 sentences in one evening, and after that he needs a cup of coffee." }, { h: 14, who: "ebba", t: "“When the horn was gone, nobody ever asked me about it again,” whispers Ebba. “Only the box.” She strokes the gray metal, at a place where the paint is a little scratched. THE TRICK IS, it says on the screen." }],
      w: "In the morning a list hangs next to the stairs. Monday Torvald, Tuesday Ebba, Wednesday Frode, Thursday Solveig, Friday Signe, Saturday Marlon. “It does not need anybody,” says the woman from the head office and writes that into her report. “It only likes it.” Behind Sunday there is no name. She looks at it for a while. Then she asks for the pencil.",
      l: "“They bluffed you,” says Torvald. “It happens.” In the morning a list hangs next to the stairs. Monday Torvald, Tuesday Ebba, Wednesday Frode, Thursday Solveig, Friday Signe, Saturday Marlon. “It does not need anybody,” says the woman from the head office and writes that into her report. “It only likes it.” Behind Sunday there is no name. She looks at it for a while. Then she asks for the pencil." }
  ],
  match: { t: "Friday", f: ["duel", 1500, 8], a: `It is Signe's first Friday, and you have stayed for it. The glass turns, and the green light blinks. LIGHT ON, it says. SOMEBODY THERE. 15 seconds later it says the same thing.
“It could write that down once and be done,” you say.
“It could,” says Signe. “But it likes to look.”
At 10 it goes dark, 3 times. She watches it with her chin in her hand, and she yawns.
“If I fall asleep, just go on quietly,” she says and deals. “It wakes me up when it is my turn.” 1,500 chips each, and the blinds go up every 8 hands. The screen waits for a moment. SHE HAS NOTHING, it says. Then the line is gone again, very quickly.`,
    w: "“You heard it,” says Signe. “I did not bet, and you heard that.” She looks at the box. “Or did it say something?” The screen is completely empty. She laughs and pulls the blanket up to her chin. “Friday is a good day,” she says. “I get to be here, and on Saturday I may sleep.” When you turn around on the stairs, she is already asleep, and the lamp is burning.",
    l: "“I checked 3 times,” says Signe, “and every time you were polite.” She pushes the cookies over to you. “A pot that nobody wants is like a light that nobody looks at. Somebody has to begin.” On the screen it says: ONCE MORE? It has a question mark, but it does not sound like a question." },
  last: { me: "KdTd", him: "9c9h", run: "Ks6h4c2dJs", t: "Signe has not taken the best chair. She has taken the one next to the light switch. “I am only looking whether it is burning,” she says when Marta asks her. It is burning. She looks at it once more, and then she picks up her cards.", x: "“It is burning,” says Signe. She says it across the table, to the woman in uniform, as you tell somebody the time. She has one hand on the switch, very lightly, as she used to have it on the glass. “It stays on tonight,” she says. “I am sitting next to it.”" },
  chair: ["Next to the switch", `“4 minutes,” says Signe. You have told her about the night 23 years ago, about 7 cups and a chair on which nobody has sat since then. She did not ask about the cards. She asked about the light.
“It went out, and it came back on,” you say.
“And nobody asked why?”
“Nobody.”
“Everybody saw something, and nobody said anything,” says Signe. “I know that. We have done it up here 2 times.” She watches the beam go over the water. “On the last Saturday of the year Marlon is sitting here. Then I am free. Is there a chair next to the light switch?”
“I believe so.”
“Then that one is mine,” says Signe. “If it goes out again, I will ask why. At once, and out loud.”
I SAW IT, it says on the small screen, and nobody has typed that.`]
});
})(typeof self !== "undefined" ? self : this);
