/* The inn, the second visit: everybody has asked Elin something, she has answered, and now 6 people sit at 6 tables. What the parts of a second visit mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "inn2", of: "inn", shape: "ladder", after: 43, mid: 3, hints: 4, f: ["night", 18], lesson: "af-good-hands",
  line: "You only have to ask, they said. Now they have asked, and 6 people sit at 6 tables.", skill: "Let the others speak first",
  how: "A good hand wants to tell everybody about itself right away. But when you bet, all those run away who have nothing, and they are the ones who would have paid you. So check a good hand now and then, and wait for a second. After your check about half of all their hands bet, and most of those are nothing. Then do not jump at them with a raise. Simply call, and let them go on talking. With people who only ever call it is the other way around. They never begin by themselves, so you have to bet your good hands, as big as you can.",
  letter: ["elin", `You only have to ask, I said back then. I would like to take that back, but it was true.
They have asked me. All of them. I have answered, and now nobody talks to anybody any more. Halvard does not whistle, and there is a click in the house again at night. There are 6 of us, and we eat at 6 tables.
They all say that it does not matter. I know that it is not true, because I know what that sounds like.
Please come. The room is cold, the mattress is not good, and it is still snowing. I would be very happy.`],
  now: {
    mirja: { style: "tag", habit: "Since somebody is there to catch her again, Mirja lets go more often. She plays the good hands now, and not only the very best ones.", beat: "She jumps when she likes what is on the other side. Fold your medium hands, and raise with the good ones.", first: "Good evening. Do not step on the towel.", up: "Well caught.", down: "It is only one second. You have to be able to stand it." },
    halvard: { style: "rock", own: { glue: .8 }, habit: "Halvard has gone quiet. He used to whistle, and you could hear from it how he was doing. Now he only puts in chips when it cannot be avoided.", beat: "Take one small pot after the other, he does not say a word against it. When he does put in chips, get up and go.", first: "He nods. He has a lock in one hand and a very small screwdriver in the other.", up: "He looks for the right screw.", down: "He nearly whistles, but only nearly." }
  },
  a: `When you open the door, 14 keys ring above your head. Nobody looks up.
In the dining room stand 6 tables with a lamp on each, and at each of them somebody is eating soup alone. Birger has turned his back to all the others. Between Mirja and Aslak a towel is lying on the floor, and neither one picks it up.
Elin comes toward you with a plate. “It is too salty,” she says. “I noticed it too late.” She stops in front of you, because you are the only one who does not look away.
“You have not asked me anything yet,” says Elin. She sounds as if she would like to thank you for it.`,
  b: `The night train runs along at the foot of the mountain. You tell the conductor about the 6 tables, about 34 waffles, and about the sign above the bar.
“Twice,” she says.
“They had all only asked once. Then they were gone.”
The conductor looks up at the mountain, where a row of lights is crawling through the dark. They are very close together.
“Somebody asked me something once, too,” she says. “I answered, and then all of them got up.”
“And what would the 2nd question have been?” you ask.
She thinks about it until the last light is gone. “I do not know,” she says. “I have been waiting for it.”`,
  parts: [
    { t: "34 waffles", by: "birger", who: ["birger"], a: `Birger sits at the window with his back to the room. In front of him stand a new waffle iron and a tower of waffles. “She always makes some for everybody,” he says to the window. “So I made some for her. 34. I got up at 4 for it.”
“And?”
“I asked her if they taste good.” He lifts one up and puts it down again. You can hear it. “No, she said.”
“And what did you say?”
“Nothing. I was outside already.” Birger always wants to be the first one, at the table, too. He bets before you have said anything. You could let him do that.`,
      must: { k: "net", n: 0, t: "Do not lose any chips against Birger." }, aim: { k: "win", n: 1, trap: 1, pot: 24, t: "Let Birger begin: check a pair or better first, and win a pot of 24 chips or more with it." },
      ev: [{ h: 6, who: "birger", t: "“I went up the mountain and cleared the road,” says Birger. “All the way to the top and all the way down again.” “Was there a lot of snow?” you ask. “There was none,” says Birger. “I was in a hurry to be somewhere else.”" }, { h: 14, who: "birger", t: "Elin comes by with the coffee. She does not say anything, because nobody has asked her. When Birger is looking at his cards, she takes a waffle from the tower and puts it into her apron. It pulls the apron down on one side." }],
      w: "“You let me do all the talking,” says Birger. “I only noticed it when my chips were gone.” He turns his chair around by a hand's width. That is not much, but now he can see the bar in the corner of his eye. He counts his waffles. “33,” he says. “There were more of them this morning.”",
      l: "“I was faster,” says Birger. It does not make him happy. “I always am.” He turns his chair around by a hand's width. That is not much, but now he can see the bar in the corner of his eye. He counts his waffles. “33,” he says. “There were more of them this morning.”" },
    { t: "Still moving", by: "egil", who: ["egil"], a: `Egil's table stands in the middle of the room, because there are no walls there. Since last winter he drives himself, for the first time in 26 years. Elin was sitting next to him. Up in the valley he asked her if he can drive.
“No, she said.” He is holding on to the edge of the table with both hands. “She said it very nicely.”
“And after that?”
“I got out.”
“While the car was moving?”
“It was moving very slowly,” says Egil. “That was part of the problem.”
He comes along in every hand, and he never says by himself what he has. If you wait for him, you will wait for a long time.`,
      must: { k: "net", n: -10, t: "Do not lose more than 10 chips against Egil." }, aim: { k: "win", n: 1, bets: 3, t: "Egil never begins. So bet on the flop, on the turn and on the river in the same hand, and win it." },
      ev: [{ h: 6, who: "egil", t: "On a nail behind Egil hangs his license, with its face to the wall. “2,600 people have passed their test with me,” he says. “I always told them what they did wrong. All of them. On the first day.” He thinks about it. “They came back on the 2nd day,” he says. “I never understood why.”" }, { h: 14, who: "egil", t: "“What does somebody like that do wrong?” you ask. “I do not know,” says Egil. “I did not ask her that.” His foot steps on something under the table that is not there. “You think that I should have asked her that,” he says." }],
      w: "“You go straight ahead, and you do not stop in the middle,” says Egil. “I would let you pass.” Late in the evening he takes his license off the nail. He turns it around and looks at his picture in it. He is 28 there, and he has his eyes shut. Then he hangs it up again, with the face to the front.",
      l: "“You were waiting for me,” says Egil. “I was waiting for you. That is how traffic jams start.” Late in the evening he takes his license off the nail. He turns it around and looks at his picture in it. He is 28 there, and he has his eyes shut. Then he hangs it up again, with the face to the front." },
    { t: "One second", by: "mirja", who: ["mirja"], a: `“I wanted to know if he has gotten old,” says Mirja. “Yes, said Elin. Aslak was standing right behind me with the towel.”
Aslak is sitting at the next table with his big hands around a small cup. He pretends that he is reading the menu. There are waffles on it, and nothing else.
“She answers too quickly,” says Mirja. “It is right, what she says. But on the trapeze nobody would catch her. You stretch out your hands, and then you have to wait. One second. In that second the other one comes to you.” She shows you how. There is a gap between her hands, and she lets it be there. “Most people cannot stand it,” she says.`,
      must: { k: "net", n: 0, t: "Do not lose any chips against Mirja." }, aim: { k: "win", n: 2, calls: 1, t: "Hold out your hands and wait: call a bet after the flop and win that hand, 2 times." },
      ev: [{ h: 6, who: "mirja", t: "“We had practiced for 3 weeks,” says Mirja. “With the towel. We were up to 11 seconds.” At the next table somebody turns over the menu. There is nothing on the back of it, and he reads that, too." }, { h: 14, who: "mirja", t: "“And have you gotten old?” you ask Mirja. “Of course!” She laughs. “We both have. I only wanted to hear that I am not the only one.” It gets very quiet at the next table. The menu sinks down by an inch." }],
      w: "“That was one second,” says Mirja. “You can do it.” Then she says to the room, quite loudly and to nobody in particular: “I like it, by the way. That he is old. I would not have known what to do with a young one.” At the next table a cup falls over. Aslak needs something to dry it with, and he looks at the towel.",
      l: "“Your hands were too early,” says Mirja. “That is normal.” Then she says to the room, quite loudly and to nobody in particular: “I like it, by the way. That he is old. I would not have known what to do with a young one.” At the next table a cup falls over. Aslak needs something to dry it with, and he looks at the towel." },
    { t: "Click", by: "halvard", who: ["halvard"], a: `At night there is a click. Everybody hears it, in 6 rooms. Halvard has put in a lock again, only one, and only in his own door.
“Because of the whistling,” he says at breakfast. It is the longest sentence that he has said in 3 weeks.
“I asked her if it bothers her,” he says after the 2nd cup.
“Yes,” calls Elin from the kitchen. She answers through walls, too.
Halvard gets even smaller. Without the whistling you notice how old the house is. It creaks in all the places where he used to have a tune.
He deals without a sound. This evening you will have to find out by yourself how you are doing.`,
      rule: { mute: 1 }, must: { k: "net", n: 5, t: "Win 5 chips or more against Halvard." }, aim: { k: "clean", n: 86, t: "Nobody whistles for you: decide at least 86% like the coach." },
      ev: [{ h: 6, who: "halvard", t: "“30 years,” says Halvard. “Always the same tune.” “What is it called?” you ask. He thinks about it for a whole hand. “I do not know,” he says. “It begins, and then I start again from the beginning.”" }, { h: 14, who: "halvard", t: "In the kitchen Elin drops a pot, and then she says something that you cannot understand. After that you hear something else. She is humming. It is Halvard's tune, and she is humming it wrong, because she does not get past the beginning, either." }],
      w: "“It bothers me,” says Elin in the doorway. “It bothers me that it is never finished! I lie awake and wait for the end.” She has a spoon in her hand and red cheeks. “But nobody has asked me that.” Halvard looks at her with his mouth open. Then he gets up and takes the small screwdriver along. That night there is no click.",
      l: "“You did not hear how you were doing,” says Halvard. “I did not, either.” Then Elin stands in the doorway with a spoon in her hand. “It bothers me that it is never finished!” she says. “I lie awake and wait for the end. But nobody has asked me that.” Halvard looks at her with his mouth open. Then he gets his small screwdriver. That night there is no click." },
    { t: "2 kings", by: "elin", who: ["elin"], a: `At midnight only one lamp is still on. It is Elin's. “2 kings,” she says when she has looked at her cards. You fold.
“You see?” says Elin. “It used to cost them something, because they did not believe me. Now they all believe me, and I do not win anything any more.” She pulls in the 3 chips.
“Then do not say anything.”
“But that would be a lie.”
“No,” you say. “It is a check.”
Elin looks at you as if you had shown her a room in her own house that she has never been in.`,
      c: { t: "“I would like to ask you something,” she says then. She has never done that before. “Is it my fault?”", o: [
        { l: "“Yes.”", mk: "innyes", r: "Elin breathes out. “Thank you,” she says. “Everybody has been telling me for 3 weeks that it does not matter.” She does not get up, and she does not run away. She stays where she is and pours herself some tea. “And what do I do wrong?” she asks. That is her 2nd question. She is the first one here who has one." },
        { l: "“Half of it.”", mk: "innhalf", r: "“Which half?” asks Elin at once. She does not get up, and she does not run away. “You answer before they have finished,” you say. “And the other half?” “They run away before you have finished.” Elin moves the salt a little to the left and the sugar a little to the right. “That is quite even, then,” she says." }] },
      must: { k: "net", n: -10, t: "Do not lose more than 10 chips against Elin." }, aim: { k: "win", n: 2, over: "elin", t: "Elin has something, but sometimes you have more: win 2 hands in which she has bet or raised." },
      ev: [{ h: 6, who: "elin", t: "Elin looks at her cards and opens her mouth. Then she shuts it again. You can see how hard that is, and she gets quite red. “Nothing,” she says after a while. “I mean, I am not saying anything.” It sounds like a new language." }, { h: 14, who: "elin", t: "Something is standing on the shelf in the kitchen, behind the flour. It is a plate with 2 waffles on it, hard as roof tiles. Next to it lies a list with 21 small lines. “One every morning,” says Elin when she sees that you have seen it. “You have to leave them in the coffee for 20 minutes.”" }],
      w: "“You waited,” says Elin. “I nearly told you everything in between.” She turns off the lamp, and then she stands there in the dark for a moment. “If they would only ask me again,” she says. “I would have more to say. I always have more. It is only that nobody is there any more by then.”",
      l: "“I said nothing, and you paid me for it,” says Elin. She has to sit down. “So this is what it is like.” She turns off the lamp, and then she stands there in the dark for a moment. “If they would only ask me again,” she says. “I would have more to say. I always have more. It is only that nobody is there any more by then.”" },
    { t: "6 tables, one table", by: "birger", who: ["birger", "egil", "mirja", "halvard", "elin"], a: `On Sunday the power goes out, and there is only one lamp with oil in it. So you push the 6 tables together. Everybody looks at the lamp, and nobody looks at anybody.
Then Birger clears his throat, and it sounds like the snowplow. “Do they taste good?” he asks, without turning around.
Elin opens her mouth. And then she waits. One second. It is so quiet that you can hear the oil.
“I got up at 4 for it,” says Birger into the silence. “It was your birthday.”
“They are terrible,” says Elin. “I eat one every morning.”
Birger turns around with his whole chair. “Why?” he asks.
“Because you got up at 4,” says Elin.`,
      must: { k: "top", n: 3, t: "Be one of the 3 with the most chips in the end." }, aim: { k: "win", n: 1, trap: 1, show: 1, t: "Wait for one second: check a pair or better first, and then win that hand with open cards." },
      ev: [{ h: 6, who: "egil", t: "“And what do I do wrong?” asks Egil, very quickly, before he can change his mind. Elin waits, and he holds on to the table. “You shut your eyes in the curves,” she says then. “Only that?” asks Egil. “Only that.” He opens his eyes very wide. “I can work on that,” he says." }, { h: 14, who: "halvard", t: "Halvard whistles. He gets as far as he always gets, and then he stops, and everybody looks at him. He has gone pale. Then he whistles on, one note, and another one, and 4 more. That was the end. “Oh,” says Elin. “It is quite short.”" }],
      w: "At midnight the power comes back on, and Mirja gets up and turns it off again. The towel is not on the floor any more. She is holding one end of it and Aslak is holding the other one, and they both have their eyes shut. “19 seconds,” says Halvard, who is counting. Then he counts on, more and more quietly.",
      l: "You have the fewest chips, and nobody has noticed it, because they are all talking at the same time. At midnight the power comes back on, and Mirja gets up and turns it off again. The towel is not on the floor any more. She is holding one end of it and Aslak is holding the other one. “19 seconds,” says Halvard, who is counting. Then he counts on, more and more quietly." }
  ],
  match: { t: "One more question", f: ["duel", 1500, 8], a: `The barrier is open. In front drives Birger, and he has a mirror now. Behind him drives Egil with his eyes wide open.
Elin has stayed at home, and she sits across from you. “Today I am not going to say anything,” she says. “It is very exciting. I have never known before what somebody believes that I have.”
“And if I ask you?”
“Then I will answer. But I will wait for one second first.” She practices it right away. You can see her counting.
1,500 chips each. “I have to tell you something, though,” says Elin. “I like you. I did not want to wait with that.”`,
    w: "“I had 2 kings,” says Elin. “Twice! And I did not say it. My ears are still warm.” Then she gets a chair and climbs up to the sign above the bar. YOU ONLY HAVE TO ASK, it says there, since last winter. She takes a brush and thinks for a moment, and then she paints one more word below it. TWICE.",
    l: "“You believed that I had nothing,” says Elin. She is shocked, and a little proud. “I only said nothing! That is not the same thing.” She pushes a waffle over to you, one of her own. “Try it again tomorrow,” she says. “And ask me something in between. I had something every time.”" },
  last: { me: "KcKd", him: "AsQd", run: "Kh8d3s6c2h", t: "Elin has put a plate of waffles on the table, her own ones. She looks at her cards, opens her mouth and shuts it again. Everybody at the table is watching her. “I am waiting,” says Elin. “It is getting better every day.”", x: "Elin sits down next to the woman in uniform and pushes the waffles over to her. “Did you tell my grandfather everything?” she asks. “Yes,” says the woman in uniform. Elin stays where she is. Under the table she counts along on her fingers, one, 2, 3, 4. “Everything?” she asks then." },
  chair: ["The 2nd question", `“On the last Saturday of the year,” you say. You tell Elin about the waiting room above platform 1, about 7 cups, and about a chair on which nobody has sat for 23 years.
“And has anybody ever asked her about it?” asks Elin.
“Once, I think.”
“And then?”
“Then they all got up.”
Elin puts down the plate that she is drying. For a while she does not say anything at all, and by now she is good at it.
“She sat on the edge of his bed for 3 weeks,” she says. “He asked her every night. And she stayed until he had finished asking.” Then she takes her coat off the hook. The keys above the door ring. “I will bring waffles,” says Elin. “And I will stay sitting.”`]
});
})(typeof self !== "undefined" ? self : this);
