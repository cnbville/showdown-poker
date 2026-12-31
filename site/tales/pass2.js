/* The pass, the second visit: Toni has hurt her knee, there is a boat on skis, and every evening she gives her seat to somebody else. What the parts of a second visit mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "pass2", of: "pass", shape: "boats", after: 41, mid: 3, hints: 4, f: ["cup", 1500, 6, 2], lesson: "tour-icm",
  line: "611 people have said it to her, and now she says it herself: I was only resting.", skill: "Do not risk a seat that you nearly have",
  how: "Every seat is worth the same, no matter how many chips you have in the end. So chips that you lose hurt you more than chips that you win help you. Take 4 people with equal piles and 3 seats. Each of them has 3 quarters of a seat already. If you call an all-in now, you have to win 3 times out of 4, and not half of the time. So let the others fight. Every time 2 of them put in everything, your seat gets better, and you did not have to do anything for it. And when your pile is the biggest, raise often: the others have a seat to lose.",
  letter: ["liesel", `I gave each of them one of the 4 lion's feet from my wardrobe, as a memory. Toni used hers as a doorstop. The rest you can imagine.
Now her knee is as big as a cabbage. She is sitting in her hut at the tunnel, and she says that she was only resting.
So we have come up to get her down, Gustav, Arvid, Henrike and I. There is a boat here, on skis, with 4 seats. Every evening 4 of us go down in it, and every evening Toni gives her seat to somebody else. And every morning the 4 come back up, because they could not sleep down there.
That has been going on for 9 days. Gustav says that it is going to be fine tomorrow. Please come before that.`],
  now: {
    arvid: { style: "tag", who: "36, has been sleeping well for months, in a bed that rattles. He gets off everywhere now.", habit: "Arvid has slept well for months. Now he is wide awake. He plays more hands than he used to, and he sees what you are doing.", beat: "Do not wait for him to fall asleep. Take the small pots away from him, and get out of the way when he puts in a lot.", first: "Good morning! I like to say that now.", up: "I saw it coming. That was the nice thing about it.", down: "I was awake, you know." },
    toni: { style: "lag", own: { bold: 1.15 }, who: "43, gets people out of the snow. In 22 winters she has brought down 611 of them. At the moment she is only resting.", habit: "Toni cannot walk, so her chips have to do the running for her. She raises with half of everything, because something has to move.", beat: "Let her run, and do not run after her. Call her with a good pair, and fold the rest without getting excited.", first: "Sit down. I am only resting.", up: "Take it. You need it more than I do.", down: "There. Something moved." }
  },
  a: `In front of the tunnel stands a small hut, and next to the hut stands a boat. It is a real one, with oars, and it stands on 2 skis. The nearest lake is 60 miles away.
“Nobody knows how it got up here,” says Liesel. “But it goes down very well.”
In the hut Toni is sitting next to the stove, with one leg on a chair. The dog is lying across her other foot, so that she does not get any ideas.
“I was only resting,” says Toni.
Everybody looks at the ceiling. She has brought 611 people down from here, and every one of them said that.`,
  b: `You tell the conductor about the piece of paper with the 7 on it. “She counted herself?” she asks.
“At the 2nd try.”
The conductor does not say anything to that. Before the tunnel she goes through the train with her lamp, as she does every night, and counts. You can hear her through the doors, carriage after carriage.
When she comes back, she stands next to you for a while.
“Does it come out right?” you ask.
“I am always one short,” says the conductor. “For 23 years now. I thought that it had to be like that.”`,
  parts: [
    { t: "4 seats", by: "liesel", rule: { boat: 4 }, a: `“There are 4 seats in the boat, and there are 6 of us,” says Toni. “So we will play for them. That is fair.”
“The doctor is down there,” says Liesel. “You get one of them, and that is the end of it.”
“I have never taken a seat that somebody else needed,” says Toni. “Gustav has a cold.”
“I do not have a cold,” says Gustav. Then he sneezes. He looks as if he would like to take it back.
Toni deals, 1,500 chips for each of you. As soon as only 4 people have chips, it is over. How many you have then does not interest anybody. A seat is a seat.`,
      must: { k: "spot", n: 4, t: "Get one of the 4 seats in the boat." }, aim: { k: "brake", n: 450, t: "Do not risk your seat for one hand: no single hand costs you more than 450 chips." },
      ev: [{ h: 5, who: "liesel", t: "“Henrike puts her pencils into her lion's foot,” says Liesel. “Arvid has hung his up above his bed. And Toni...” “It was a very good doorstop,” says Toni. “It held the door. It only did not hold me.”" }, { h: 13, who: "henrike", t: "“In the new timetable it says in the footnote: REASON FOR THE 4 MINUTES: HENRIKE,” says Henrike. “300 people have written to me. They would like to know if I can do that for them, too.” She has answered all of them. “I always say yes,” she says." }],
      w: "At dusk 4 people get into the boat, with blankets up to their noses, and you are one of them. Toni had a seat, too. “Gustav has a cold,” she says and stays where she is. In the last curve Liesel shouts for joy. But nobody can sleep down there. In the morning all 4 of you are standing in front of the hut again, with fresh rolls.",
      l: "At dusk 4 people get into the boat, with blankets up to their noses. Toni had a seat, too. “Gustav has a cold,” she says and stays with you. She gives you the better blanket and says that it is the worse one. In the morning all 4 of them are standing in front of the hut again, with fresh rolls. They could not sleep down there." },
    { t: "One is missing", by: "arvid", rule: { boat: 3 }, a: `“5,” says Toni. She counts once an hour. She has done that for 22 winters.
“6,” says Henrike.
Toni counts again, and she points at every one of you with her stick. “1, 2, 3, 4, 5. You see?”
“You have forgotten yourself,” says Arvid.
“I do not count myself,” says Toni. “I am the one who counts.”
It gets quiet next to the stove. You have heard that sentence before, up here. But it was about somebody else.
Today there are only 3 seats. The baker would like to have his basket back, and it is as big as a person.`,
      must: { k: "spot", n: 3, t: "Get one of the 3 seats next to the basket." }, aim: { k: "win", n: 1, pre: 1, t: "Nobody likes to risk a seat: win a hand before the flop." },
      ev: [{ h: 5, who: "arvid", t: "“And how do you sleep now?” you ask Arvid. “Like a stone,” he says. “Henrike sent me a machine that shakes the bed. 6 trains every night, and the last one is always 4 minutes late.” Henrike looks for something in her folder. “It would not be real otherwise,” she says." }, { h: 13, who: "toni", t: "“What do you do when nobody has to be brought down?” asks Liesel. “Somebody always has to be brought down,” says Toni. “And when it is you?” Toni looks at her as if she had said it in another language. Even the dog lifts his head." }],
      w: "Toni had a seat again. “Liesel has cold feet,” she says. “I have warm feet!” calls Liesel out of the boat, until nobody can hear her any more. You sit next to the basket and hold on to it. In the morning you all climb back up, and the basket is full. “The baker is asking if he should just move up here, too,” says Gustav.",
      l: "“Liesel has cold feet,” says Toni and gives her seat away again. “I have warm feet!” calls Liesel out of the boat, until nobody can hear her any more. Toni looks after them. She is not sad, and she is not glad, either. She is counting. In the morning they all come back up, and the basket is full." },
    { t: "Number 612", by: "henrike", rule: { boat: 4 }, a: `On the shelf stands Toni's book. There are numbers in it, so Henrike has to open it.
611 people in 22 winters. The day is in it, and the place, and the first thing that each of them said. “I was only resting,” reads Henrike. “I was only resting. I only wanted to look at the view. I was only resting.” She turns the pages faster and faster. “594 times,” she says.
“And they were all wrong,” says Toni. “You have to bring them down, no matter what they say.” Then she hears it herself.
“But with me it is really true,” she says.
Henrike picks up her pencil and writes a number at the very bottom. 612. The rest of the line she leaves empty.`,
      c: { t: "“Tell them that with me it is true,” says Toni to you.", o: [
        { l: "“594 times,” you say.", mk: "passbook", r: "Toni pulls the book over and begins to read. At some of the pages she smiles. “This one had a cake with him,” she says, “and he had not lost a single crumb.” Then she comes to the last line. She reads the number, and she looks at the empty space behind it for a long time." },
        { l: "Put a piece of wood into the stove.", mk: "passwood", r: "Nobody has ever put wood into a stove so slowly. When you turn around, Toni is looking at her knee. “It is only a little thick,” she says. The dog puts his head on it, very carefully. “Ow,” says Toni. It is the first time that anybody here has heard this word from her." }] },
      must: { k: "spot", n: 4, t: "Get one of the 4 seats in the boat." }, aim: { k: "quiz", n: 2, t: "Tell Henrike what a seat is worth: 2 right answers." },
      quiz: [
        { h: 3, who: "henrike", t: "“4 people, 3 seats, and they all have the same number of chips,” says Henrike. “How much of a seat does each of them already have?”", o: [["3 quarters of one", 1, "“3 divided by 4,” says Henrike and looks very pleased. “You can sit down on that quite well. You only must not lean back.”"], ["One quarter", 0, "“That would be a quarter of everything,” says Henrike. “But there are 3 seats. 3 divided by 4 is 3 quarters for each of them.”"], ["Nothing, as long as it is not over", 0, "“Then you could give it away without a thought,” says Henrike and looks at Toni. “But it is 3 quarters of a seat. 3 divided by 4.”"]] },
        { h: 7, who: "henrike", t: "“Now one of the 4 puts in everything, and you could call,” says Henrike. “How often do you have to win, so that it is worth it?”", o: [["More than 3 times out of 4", 1, "“You already have 3 quarters,” says Henrike. “So half of the time is not nearly enough.” She draws a line under it, and then she draws a boat next to the line."], ["Half of the time", 0, "“That would be right if you could win 2 seats,” says Henrike. “But you can only sit on one of them. You risk 3 quarters to win one quarter. So it has to be 3 times out of 4.”"], ["1 time in 3", 0, "“That is how you play when you want to stay up here,” says Henrike. “You risk 3 quarters of a seat to win one quarter. So it has to be 3 times out of 4.”"]] },
        { h: 11, who: "henrike", t: "“2 of the others put in everything against each other, and you fold,” says Henrike. “What happens to your seat?”", o: [["It gets better, and you did not do anything for it", 1, "“I like that rule best of all,” says Arvid. “You can follow it while you sleep.” “But only then,” says Henrike."], ["Nothing. You were not in it", 0, "“Oh yes,” says Henrike. “One of them will probably be gone afterwards. So there is one person less who wants your seat. And you only sat there.”"], ["It gets worse, because one of them has more chips now", 0, "“How many chips somebody has does not matter,” says Henrike. “Only how many people are still there. And that is one person less.”"]] }],
      ev: [{ h: 9, who: "gustav", t: "“Did I say something, too, when you brought us down that time?” asks Gustav. Toni turns back a few pages. “IT WILL CLEAR UP,” she reads. “And did it?” “No,” says Toni. “But I liked it.”" }],
      w: "“Arvid has to sleep in a proper bed,” says Toni in the evening. That is her 11th reason in 11 days. “I am wide awake!” calls Arvid out of the boat. You sit next to him, and nobody says anything until you are all the way down. “She does not even notice it,” says Henrike then. “It is not politeness. She really thinks that she is not one of us.”",
      l: "“Arvid has to sleep in a proper bed,” says Toni in the evening. That is her 11th reason in 11 days. “I am wide awake!” calls Arvid out of the boat. You stay behind with her and with the book. “You could have gone, too,” you say. “I am not one of them,” says Toni. She does not say it sadly. She says it as if it was the time." },
    { t: "It is going to be fine", by: "gustav", rule: { boat: 3 }, a: `“What a beautiful evening,” says Gustav at the window. “It is going to be fine tomorrow.”
Nobody breathes. Gustav puts his hand over his mouth.
For 40 years he announced the weather, and it was always the other way around.
“Take it back!” shouts Liesel.
“Terrible!” shouts Gustav. “Hail! Falling trees!” But it is too late. The first gust already knocks over the shovel.
“The boat goes down one more time today,” says Toni. “After that nothing goes down there for 3 days. 3 seats, because we need sandbags in this wind.” She looks around. “And I am not going to talk about it.”`,
      must: { k: "spot", n: 3, t: "Get one of the 3 seats next to the sandbags." }, aim: { k: "row", n: 12, st: 0, t: "Hold on tight: make 12 decisions in a row before the flop without a mistake." },
      ev: [{ h: 5, who: "gustav", t: "“You could do it on purpose,” says Henrike. “Announce a storm when you need sun.” “I did that once,” says Gustav. “For my daughter's wedding. I announced a catastrophe, and we had 75 degrees.” “And?” “Nobody came,” says Gustav. “It was the only time that they believed me.”" }, { h: 13, who: "liesel", t: "Liesel is packing. She packs for Toni, too, a toothbrush, 2 sweaters, and the book. “I am not coming along,” says Toni. “I know,” says Liesel. “I have packed a wardrobe for 30 years, and I did not want to take that along, either.”" }],
      w: "It is getting dark, and the hut creaks. “3 seats,” says Toni. “You, you and you. Go now, as long as you can still see the curves.” You have a seat. You already have your hand on the door, and you do not open it. “I will be right there,” you say. “I am only resting.” Toni looks at you as if you had stolen something from her.",
      l: "It is getting dark, and the hut creaks. “3 seats,” says Toni. “You, you and you. Go now, as long as you can still see the curves.” The 3 of them put on their jackets, their caps and their gloves, and then they sit down again. “We will be right there,” says Liesel. “We are only resting.” Toni looks at her as if she had stolen something." },
    { t: "After you", by: "toni", rule: { boat: 3, clock: 15 }, a: `The boat is standing in front of the door, the wind is pulling at it, and nobody gets in.
“After you,” says Gustav to Liesel.
“After Toni,” says Liesel.
“After Arvid,” says Toni.
It goes around 3 times like that, and they all have snow in their ears. Then somebody lets go of the rope, because he needs his hand to be polite. The boat begins to slide, all by itself.
“Stay!” shouts Toni.
That is the dog's name. He jumps in, sits down at the very front and disappears around the first curve. He looks very happy.
Now there are only 3 good chairs left next to the stove. So you play for those.`,
      must: { k: "spot", n: 3, t: "Get one of the 3 chairs next to the stove." }, aim: { k: "few", n: 2, from: 1, to: 8, t: "After you: in the first 8 hands put chips in by yourself no more than 2 times." },
      ev: [{ h: 5, who: "toni", t: "Toni looks out of the window for the 11th time. “So this is what it is like,” she says. “What?” asks Arvid. “When you are the one who waits.” She turns her stick around in her hands. “611 times,” she says. “And there was always somebody sitting at a window down there.”" }, { h: 13, who: "arvid", t: "“Something is barking,” says Arvid. He hears everything now. They all hold their breath, and the stove does, too. “It is coming from below,” says Arvid. “And it has a lamp.”" }],
      w: "In front of the tunnel stands the night train, and at the very front, on top of the engine, sits the dog. The conductor comes in, white up to her belt, and counts. “6,” she says. Then she stops in front of Toni. “You have forgotten yourself.” “No,” says Toni. “I did not count myself.” They look at each other. Each of them has heard this once before, the other way around.",
      l: "Next to the door it is cold, but you are the first one to see it. In front of the tunnel stands the night train, and on top of the engine sits the dog. The conductor comes in, white up to her belt, and counts. “6,” she says. Then she stops in front of Toni. “You have forgotten yourself.” “No,” says Toni. “I did not count myself.” They look at each other. Each of them has heard this once before, the other way around." },
    { t: "One leg, 3 seats", by: "liesel", rule: { boat: 4 }, a: `“How many seats do you have?” asks Henrike.
“It is a train,” says the conductor.
Toni looks at all of you, one after the other. Nobody has a cold. Nobody has cold feet. “Then I suppose that I have to,” she says. 4 of you carry her, and the dog shows you the way.
In the last carriage it turns out that her leg needs a whole bench, 3 seats at once. On the other one there is only room for 3 of you, and all 5 of you want to sit there.
“We will play for it,” says Toni. The train starts to move. She holds on to the window with one hand. “I have never seen the mountain from here,” she says. “It is not in a hurry at all.”`,
      must: { k: "spot", n: 4, t: "Sit with Toni: be one of the last 4." }, aim: { k: "keep", who: "toni", n: 1, t: "It is her bench: see to it that Toni still has chips when it is over." },
      ev: [{ h: 5, who: "liesel", t: "“I live at the sea now,” says Liesel. “I have one table, one bed and a window. Everybody asks me where I put my things.” “And where do you put them?” asks Toni. “I look out of the window,” says Liesel. “Then I forget to have any.”" }, { h: 13, who: "gustav", t: "“What will it be like down there?” asks Toni. Everybody holds on to something. Gustav looks out at the valley, where the first lights are on. “I do not know,” he says. “I am only on the train.” It stays quiet outside. He breathes out." }],
      w: "On the other side of the tunnel it is getting light. Toni has her leg on the bench, the dog on her other foot, and you across from her. She counts. “1, 2, 3, 4, 5.” There she stops and looks at her knee. You can see that something is working inside her. “And?” asks the conductor from the door. “I am not finished yet,” says Toni.",
      l: "You sit on the floor next to the dog, and it is not the worst place. On the other side of the tunnel it is getting light. Toni counts. “1, 2, 3, 4, 5.” There she stops and looks at her knee. You can see that something is working inside her. “And?” asks the conductor from the door. “I am not finished yet,” says Toni." }
  ],
  match: { t: "Number 7", f: ["duel", 1500, 8], a: `The doctor in the valley has a waiting room and a machine that gives everybody a number. In the corner stands a rocking horse with one ear. Liesel gave it to him, because it is easier to wait here on a horse.
The others have fallen asleep, each one on the shoulder of the next, like books on a shelf. Toni's leg is lying on the horse.
“I have time,” she says. She says it like somebody who is trying on a jacket.
1,500 chips each. “And today I am not going to give you anything,” says Toni. “I have given away enough seats.” Her piece of paper lies next to her cards. She has not looked at it yet.`,
    w: "“Number 7, please,” somebody calls. Nobody gets up. Toni looks around the waiting room and counts. “1, 2, 3, 4, 5, and the dog.” She counts once more. “One is missing,” she says. “There has to be a 7 here somewhere.” She even looks behind the rocking horse. Then she looks at her piece of paper, and it takes her a while. “Oh,” says Toni. “That is me.”",
    l: "“I have never kept so much for myself,” says Toni and looks at the chips as if somebody had forgotten them there. “It is a strange feeling. A little warm.” She moves her leg on the rocking horse. “Number 4, please,” somebody calls. “We still have time,” says Toni. “One more?”" },
  last: { me: "AdQd", him: "Ks9s", run: "Qh8s4s2c3d", t: "Toni has come up all the stairs on her crutches. “They all wanted to carry me,” she says. “I let them do it as far as the clock.” She puts her leg on the dog and deals. “I am not in a hurry,” says Toni. It is nearly true.", x: "Toni goes around the table on her crutches and touches everybody on the head, so that she can count. In front of the woman in uniform she stops. “Hold still,” says Toni and puts her hand on the cap. “And you,” she says. The dog lies down on the woman's boots. He is heavier than he looks." },
  chair: ["And you", `“On the last Saturday of the year,” you say. You tell Toni about the waiting room above platform 1, about 7 cups, and about a chair on which nobody has sat for 23 years.
“And who counts there?” asks Toni.
“I do not think that anybody does.”
Toni sits up as straight as her knee lets her. “So nobody has noticed that somebody is missing?”
“Oh yes,” you say. “All of them. The whole time.”
Toni scratches the dog behind his ear for a while. “Then I will come and count,” she says. “Out loud, so that everybody can hear it. And I will not stop before it comes out right.” She reaches for her crutches. “I went up one more time once,” she says. “I can still climb stairs.”`]
});
})(typeof self !== "undefined" ? self : this);
