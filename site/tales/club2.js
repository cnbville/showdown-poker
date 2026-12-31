/* The second season of the card club: 10 more nights with Frank, Priya, Nell, Ivy and Magnus, right after the ones in home.js. One small story: 40 clocks hang on the walls, and Magnus hears one too many.
   Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Nt = typeof module !== "undefined" && module.exports ? require("../js/nights.js") : root.Nights; if (typeof module !== "undefined" && module.exports) require("./home.js");

Nt.more("club", [
  { t: "One too many", a: `At the top of the stairs your slippers are waiting. They are 2 sizes too big, as always. Only the left one fits better than it used to.
Magnus stops in the middle of dealing and holds up one finger. On the walls hang 40 clocks, and they tick.
“There is one too many,” he says.
Nobody else hears it. He walks along the walls with his head to one side, and he listens to the stove, to the coat rack, and to Frank.
“At my age something always ticks,” says Frank.
“From now on not a word,” says Magnus.`,
    rule: { hints: 0 }, aim: { k: "win", n: 2, quiet: 1, pre: 1, t: "Win 2 hands so quietly that nobody even sees a flop: raise, and everybody folds." },
    ev: [{ h: 7, who: "magnus", t: `Magnus puts his ear to the wall. “Is it yours?” he calls.
“What?” calls the neighbor.
“The ticking!”
“You have 40 clocks over there!” calls the neighbor.
“41,” says Magnus quietly.` }],
    w: `“2 pots, and nobody has heard a thing,” says Frank. One of them was his. You put your slippers back into the row. Behind you, in the empty room, Magnus is still walking along the walls.
“Good night,” you call.
“Shh,” says Magnus.`,
    l: `“You were loud tonight,” says Frank. “With your chips, I mean. The best pots are the ones that nobody hears.” You put your slippers back into the row. Behind you, in the empty room, Magnus is still walking along the walls.
“Good night,” you call.
“Shh,” says Magnus.` },

  { t: "A map of the ticking", a: `Priya has borrowed a stethoscope, and she has drawn a map of the room. Every chair has a number on it, and so has every clock.
“When you want to find something out, you may only change one thing at a time,” she says. “So tonight everything stays where it is. The button, too.” She puts the dealer's button in front of you, and there it stays, in every hand.
“And where does it tick?” asks Magnus.
“Everywhere,” says Priya. “You have 40 clocks.”`,
    rule: { btn: "me" }, aim: { k: "most", n: 2, t: "You have the last word in every hand, so use it: be one of the 2 who win the most hands." },
    ev: [{ h: 6, who: "priya", t: `Priya kneels on the carpet and listens to the legs of the table. She writes something down, crosses it out, and writes it down again.
“What is it?” asks Magnus.
“It is louder down here,” says Priya. “That makes no sense. Nobody hangs a clock on the floor.”` }],
    w: `“The last word in every hand, and you knew what to do with it,” says Priya. She writes it on the left side of your page, where the true things are. On her map there is a question mark now, right under the table.`,
    l: `“The last word in every hand, and you said so little,” says Priya. She writes it on the left side of your page, where the true things are. On her map there is a question mark now, right under the table.` },

  { t: "It could be the pipes", a: `“It's the pipes,” says Nell, before anybody has asked her anything. “In old houses it's always the pipes.” She laughs, a little too loud.
Magnus does not answer. He has taken the stove apart. It lies on the carpet in 60 pieces, every one of them on a piece of newspaper with a number.
Nell sits down. She bets before she has really looked at her cards, and then she bets again. Somebody who can't lie should not play like that.`,
    rule: { play: { nell: { style: "lag", own: { bold: 1.6 } } } }, aim: { k: "win", n: 1, catch: 1, t: "Somebody bets, and there is nothing behind it: call or raise, and win that hand." },
    c: { t: `Magnus turns around to you, with a stovepipe under his arm. “What do you think? Can it be the pipes?”`, o: [
      { l: "“In old houses it's always the pipes”", mk: "pipes", r: `Nell looks at you as if you had carried something heavy up the stairs for her. Magnus goes down into the cellar with a flashlight. 20 minutes later he comes back, with cobwebs in his hair.` },
      { l: "“Pipes don't tick”", r: `“Thank you,” says Magnus. Nell looks at your feet, only for a moment, and then very quickly at the ceiling.` }] },
    ev: [{ h: 8, who: "nell", t: `“Does anybody want something to drink?” asks Nell. “I'll get it. I'm up anyway.” She is not up. Then she looks at you. “And you stay where you are,” she says. “Please. You sit so nicely.”` }],
    w: `“How did you know that I had nothing?” asks Nell.
“You talk more when you have nothing,” you say.
She nods slowly. After that she does not say another word all evening. And in the silence Magnus holds up his finger again.`,
    l: `“I had nothing!” says Nell. “The whole time! And nobody said anything!” She beams. Then she stops beaming. “At cards, I mean,” she says quickly.` },

  { t: "40 pendulums", a: `“You take away one piece after the other,” says Ivy, “until you see what is left.” So tonight they stop the clocks, one by one. It takes an hour.
Then it is so quiet that everybody can hear Frank swallow. And now they all hear it. Very small, and very quick.
“There,” whispers Magnus.
No clock is running any more, so Ivy puts her chess clock on the table: 15 seconds for each move. “And when I check, you may ask yourself why,” she says.`,
    rule: { clock: 15 }, aim: { k: "guard", who: "ivy", n: 0, t: "Do not lose a single chip to Ivy, all hands of the night together." },
    ev: [{ h: 7, who: "ivy", t: `They crawl around on the carpet. Frank finds a button that he has been missing for 4 years.
“It moves,” says Ivy. She is the only one who is still sitting on her chair. “It is never where it was before.”
“What kind of clock moves?” asks Priya.
“None,” says Ivy. “A piece moves. And somebody moves it.”
Nell needs a glass of water.` }],
    w: `“I checked, and you did not bet for me,” says Ivy. “Not even once. I hate that.” She does not look unhappy about it. Behind her Magnus sets the clocks going again, one by one, each to the second. It takes him until 2 in the morning.`,
    l: `“I check, and somebody bets,” says Ivy. “I always think that by now they must know it.” Behind her Magnus sets the clocks going again, one by one, each to the second. It takes him until 2 in the morning.` },

  { t: "5 times a second", a: `Magnus has not slept for 4 nights. He is wearing 2 different slippers, and he bets like somebody who wants it to be over.
“It is not a clock,” he says. “A clock takes its time. This one ticks 5 times a second. It is a watch, and somebody in this room has it. All pockets on the table, please.”
Frank has 11 cubes of sugar in them, Priya 4 pencils, Ivy a black king, and you a key and an old ticket. Nell has a screwdriver, and she does not let go of it.`,
    rule: { play: { magnus: { style: "lag", own: { bold: 1.8, big: 1.2 } } } }, aim: { k: "win", n: 1, over: "magnus", t: "Win a hand in which Magnus has bet or raised." },
    ev: [{ h: 9, who: "magnus", t: `“My master once hid a watch from me,” says Magnus. “I was 16. I had to find it by ear. I looked for 3 days.”
“And where was it?” asks Nell.
“He was wearing it.” For a moment Magnus smiles. Then he holds up his finger again.` }],
    w: `“You have taken chips from a tired man,” says Magnus. “Quite right. He should be in bed.” On the way out he bends down to the row of slippers, to look for his second one. Behind him Nell drops a whole box of screws.`,
    l: `“Even when I am tired I am careful,” says Magnus. “It is like brushing your teeth.” On the way out he bends down to the row of slippers, to look for his second one. Behind him Nell drops a whole box of screws.` },

  { t: "The night watch", a: `Frank has spent the night in the club, on the sofa, with a blanket and a flashlight. He wanted to catch it.
“And?” asks Magnus.
“Nothing,” says Frank. “As soon as you have all gone home, it is quiet in here.” He takes a very small sip of his coffee. “Only at 6 in the morning there was somebody on the stairs. But I may have dreamed that.”
Nell looks for something in her bag, for a long time.
“You see a lot when you can't sleep,” says Frank. “And at my age you don't get excited about it any more.”`,
    rule: { gone: ["frank", 10] }, aim: { k: "cool", n: 0, lost: 1, t: "Do not get excited: after every hand that costs you a chip or more, play the next one without a mistake." },
    ev: [{ h: 5, who: "frank", t: `“Be careful on the stairs tonight,” Frank says to you, very quietly. “Especially with the left foot.”
“Why?” you ask.
Frank is looking for his sugar.` }, { h: 10, who: "frank", t: `Frank has fallen asleep, sitting up very straight, with one hand on his chips. Nobody wakes him. His chips count as they are.` }],
    w: `When you get up, Frank opens one eye. “You lose something, and you don't get excited,” he says. “Other people need 72 years for that.” Then he looks at your left foot, and closes the eye again.`,
    l: `When you get up, Frank opens one eye. “You lose something, and then you run after it,” he says. “I did that, too. Until I was about 60.” Then he looks at your left foot, and closes the eye again.` },

  { t: "300 a minute", a: `Priya's chart is finished. She hangs it up between 2 clocks. “It ticked on Monday, on Tuesday and on Thursday,” she says. “On Wednesday it did not tick.”
“And what was on Wednesday?” asks Magnus.
Priya points at you with her pencil. “On Wednesday somebody was not here.”
All of them look at you. Somebody turns the lamp a little in your direction. Priya sits down right next to you, with the stethoscope around her neck. “It is nothing personal,” she says. “Just play as if I were not here.”`,
    rule: { gap: "after:priya" }, aim: { k: "row", n: 16, t: "Everybody is watching you: make 16 decisions in a row without a mistake." },
    ev: [{ h: 8, who: "priya", t: `Priya listens to your back, to your elbow and to your knee. At the knee she stops. She looks at the wall and counts.
“Well?” asks Magnus.
“300 a minute,” says Priya. “If that is your pulse, you should be in a hospital.”
“I'm a little nervous,” you say.` }],
    w: `“For such a long time not a single mistake,” says Priya. “Nobody plays like that who has something to hide.” She crosses you off her list. Then she looks at the list again. Now there is nobody left on it.`,
    l: `“You play like somebody who has something to hide,” says Priya. “But you always play like that.” She crosses you off her list. Then she looks at the list again. Now there is nobody left on it.` },

  { t: "The left slipper", a: `Nell is waiting for you on the stairs. {pipes?“You said that it was the pipes,” she says. “Since then I have wanted to tell you.”|“I can't sleep any more, either,” she says.} Then she puts her hand into your left slipper.
In the toe, wrapped in felt, there is a small silver watch. She has built it herself, every single wheel, and it is a present for Magnus.
“A watch has to be worn for 10 days before you know what it is worth,” she says. “He says so himself. And I can't wear it, he would hear it at once. Your slippers had so much room.”`,
    rule: { gap: "before:magnus" }, aim: { k: "few", n: 5, t: "Sit still: come in before the flop in no more than 5 hands, and still do not lose any chips." },
    c: { t: `“It is only 2 more days,” says Nell. “And tonight it has to lie still for a whole evening. That is the hardest part. Will you do it?”`, o: [
      { l: "“I'll sit as still as I can”", r: `“Not too still,” says Nell. “It has to think that you are a person.” Then she sees which chair is free. It is the one next to Magnus.` },
      { l: "“He isn't sleeping any more. Tell him”", mk: "tellhim", r: `Nell looks through the crack of the door. Magnus is lying under the table, with his ear on the carpet. “If I give it to him now, he will say: come back when the 10 days are over,” she says. “You know him.” You know him. You put the slipper on again.` }] },
    ev: [{ h: 7, who: "nell", t: `Magnus leans over to you. He leans over further and further, until his ear is nearly on your knee.
Nell knocks over a cup of coffee.
“That is the 4th one this week,” says Magnus, and sits up again.
“I'm so clumsy,” says Nell, who can put a watch together with her eyes closed.` }],
    w: `Down in the shop Nell holds the watch next to the big clock for a whole minute. “You have very calm feet,” she says. It is the nicest thing that anybody has ever said about them.`,
    l: `Down in the shop Nell holds the watch next to the big clock for a whole minute. “You were a little restless tonight,” she says. “But it did not mind. It is calmer than all of us.”` },

  { t: "Everybody is loud", a: `“A piece that moves when you move,” Ivy says to you on the stairs. “I needed 8 evenings for that. I am not proud of it.” Frank has known it since he slept on the sofa, and Priya since she counted your knee. Everybody knows it now, except Magnus.
And today is the last day. So everybody is as loud as they can be. Frank stirs his coffee, Priya tears pages out of her notebook, and in every 4th hand all of you throw 3 chips into the middle at the same time, so that it clatters.`,
    rule: { bomb: [4, 3] }, aim: { k: "win", n: 1, bomb: 1, t: "Win one of the 3 loud hands, in which everybody throws in 3 chips before the deal." },
    ev: [{ h: 6, who: "ivy", t: `Frank sings. It is a song about a mill, and it has 11 verses.
“What is the matter with him?” asks Magnus.
“It's his birthday,” says Ivy, and does not move a muscle.
“His birthday was in spring,” says Magnus.
“He liked it so much,” says Ivy.` }],
    w: `“That was the loudest pot of the evening,” says Ivy. “Well played.” Magnus is standing at the window, with both hands over his ears. “I give up,” he says. “Tomorrow I am going to see a doctor.” Nell looks at you, and you look at your left foot. One more night.`,
    l: `“You were the quietest one here tonight,” says Ivy. “Tonight that was a mistake.” Magnus is standing at the window, with both hands over his ears. “I give up,” he says. “Tomorrow I am going to see a doctor.” Nell looks at you, and you look at your left foot. One more night.` },

  { t: "10 days", a: `“I have the ears of a young man,” says Magnus. “The doctor has it in writing.” He does not sound happy about it.
Nell gets up. She is quite red. She puts a small silver watch on the table, right under the lamp. “Here is your 41st,” she says.
Magnus does not touch it. He only listens, and nobody dares to breathe.
“10 days?” he asks after a long time.
“Since this morning,” says Nell.
“Then we play now,” says Magnus. His voice is not quite in order. “And nobody says a word. I would like to hear it for one evening.”`,
    rule: { mute: 1 }, aim: { k: "cost", n: 6, t: "Give away no more than 6 chips with your mistakes after the flop." },
    ev: [{ h: 5, who: "magnus", t: `“Who wore it?” asks Magnus.
You take off your left slipper and put it on the table, next to the chips.
He looks at the slipper, and at you, and at the slipper. “I took the stove apart,” he says.{tellhim?
“Somebody wanted to tell you,” says Nell. “I said no.”|}` }, { h: 12, who: "magnus", t: `Magnus has put his own watch next to the small one. He looks from one to the other, for a whole minute.
“4 seconds,” he says.
“A day?” asks Priya.
“In 10 days,” says Nell, very quietly.
Magnus takes off his glasses and cleans them, although they are clean.` }],
    w: `“You have hardly lost anything,” Magnus says to you. “That comes from walking around with a good watch.” He hooks the small one onto his chain, and he gives his own one to Nell. “2 seconds a day,” he says. “You will find out why.” Then he listens. “Now it is right.”
Next time your left slipper is 2 sizes too big again. You nearly miss it.`,
    l: `“You have lost more than 4 seconds tonight,” Magnus says to you. “That can happen, without a watch in your slipper.” He hooks the small one onto his chain, and he gives his own one to Nell. “2 seconds a day,” he says. “You will find out why.” Then he listens. “Now it is right.”
Next time your left slipper is 2 sizes too big again. You nearly miss it.` }
]);
})(typeof self !== "undefined" ? self : this);
