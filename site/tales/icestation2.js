/* The station on the ice, the second visit: it is summer, the sun does not go down any more, and nobody can say when the evening is over. What the parts of a second visit mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "icestation2", of: "icestation", shape: "long", after: 45, mid: 3, hints: 4, f: ["night", 18], lesson: "af-first-bet",
  line: "The sun does not go down any more, so nobody knows when it is time to stop.", skill: "Do not run away from every crack",
  how: "When somebody bets right after the flop, most people jump up and run. Do not do that. Nearly 6 in 10 of these first bets have nothing at all. They only want to know if anybody is there. So ask what it costs. When they bet a third of the pot, you only have to win about 1 time in 5. Then stay with about 3 hands out of 4: every pair, every draw, and often an ace alone. When they bet as much as there is in the pot, you have to win 1 time in 3, and you let go of the weakest ones. And when it cracks a second time, and louder, then listen again. That is something else.",
  letter: ["yrsa", `Day 1.
It has been day 1 since April 19. The sun does not go down any more. For a line I need a morning, and for a morning I need a night.
Nobody sleeps. Leif has turned off Mother and Father, because we get the light for nothing now, and since then it is so quiet that he lies awake. Vigdis has counted 41,000 birds. Tove does not say anything about the ice any more.
It makes noises. In winter we used to say that it is saying good evening. But there is no evening.
Come as long as the dogs still find a way. The soup is the same.`],
  now: {
    vigdis: { style: "lag", own: { bold: 1.1 }, who: "28, counts birds. In winter it was 0 every day. Now it is 41,000, and she is quite sure about 3 of them.", habit: "In winter Vigdis dared to do one thing a day. Now 41,000 birds have flown past her, and she dares all the time. Most of it is only noise.", beat: "Do not run away when she flaps her wings. Stay with a pair, and wait until she lands.", first: "Good evening! Or good morning! 41,006!", up: "That one got away from me.", down: "I saw that one first!" },
    tove: { own: { glue: .7 }, who: "34, measures the ice. Every day it is a little less than yesterday, and she does not say how much.", habit: "Tove hears every crack. She folds as soon as anything moves, and she only stays when she is standing on really solid ground.", beat: "Bet small and often, and she is gone. When she stays, it will hold, for her and not for you.", first: "Walk softly, please. It is nothing. I am only saying it.", up: "I heard it coming.", down: "It held. I would not have thought so." }
  },
  a: `On the last mile the dogs are walking through water, and it is as blue as a swimming pool. “That is only on top,” says Yrsa. “There is still ice below it.”
“How much?” you ask. She does not answer that.
It is 11 at night. The sun stands above the station and burns your nose. Inside they are all wearing sunglasses made of cardboard. They get up when you come in, but not at the same time.
“Good morning,” says Ingolf.
“Good night,” says Tove.
“17,” says Leif. Nobody can remember what is so funny about it.
The 6th chair is standing where you left it, and somebody has put a cushion on it.`,
  b: `At the place where the rails end the conductor has put a chair next to the train. She is sitting in the sun and has turned off her lamp.
“How long is it by now?” she asks.
“What?”
“52.”
“One sentence longer,” you say. “It is still her turn, and they are all waiting.”
The conductor looks at the sun for a while. It does not go up, and it does not go down. “Who told them that?”
“Somebody from a ship.”
“People carry such things around with them,” she says, “and then they put them together.” She gets up and folds the chair. “If I am not careful, it will have an end soon.”`,
  parts: [
    { t: "11 o'clock, and bright", by: "yrsa", a: `“When do you stop playing in the evening?” you ask.
“When it gets dark,” says Leif.
“And when does it get dark?”
“In August,” says Yrsa.
So nobody has stopped since Tuesday. Or since Wednesday, about that they do not agree. Through the 3 holes in the door 3 yellow stripes fall onto the table, and they move on a little with every hand.
Below you there is a crack. It is small and dry, as if somebody had stepped on a cookie. You jump up. Tove has her cards down already.
“It only wants to know if somebody is there,” says Yrsa. She has not even moved her cup.`,
      must: { k: "net", n: 0, t: "Do not lose any chips in this hour." }, aim: { k: "win", n: 1, calls: 1, flop: 1, t: "Do not jump up: call a bet after the flop, and win that hand." },
      ev: [{ h: 5, who: "ingolf", t: "“I went to bed at 10,” says Ingolf. “But at 10 in the morning, as I found out afterwards. Then I had breakfast. It was dinner.” He shrugs. “It was soup, so it did not matter.”" }, { h: 13, who: "yrsa", t: "Yrsa runs her thumb along the door frame. 80 lines, then 80 lines backward, and then one, all alone. “When I was little, I wished for a day that does not end,” she says. “Nobody warned me.”" }],
      w: "“You stayed where you were,” says Yrsa. “That is half of what you need up here.” Then she looks for something to end the hour with. You cannot turn off the sun. In the end she claps her hands, once. Everybody nods and stays where they are, and Leif deals again.",
      l: "“You kept jumping up,” says Yrsa. “You will get used to it. The ice is a talkative thing.” Then she looks for something to end the hour with. You cannot turn off the sun. In the end she claps her hands, once. Everybody nods and stays where they are, and Leif deals again." },
    { t: "Midnight, 41,000 birds", by: "vigdis", rule: { bomb: [5, 3] }, a: `“In winter I thought that my list was too long,” says Vigdis. She has no voice left. “0, 0, 0. I had no idea!”
She counts for 14 hours a day. When 2 flocks fly through each other, she starts to cry. “41,212,” she says. “No. I had that one already.”
Something thunders over the roof, and your cup begins to walk across the table. It is only geese. “800!” shouts Vigdis and throws down her cards.
That happens in every 5th hand. Then nobody can hear a word, so everybody puts in 3 chips and waits until it is over.`,
      must: { k: "net", n: -10, t: "Do not lose more than 10 chips in this hour." }, aim: { k: "stay", n: 50, min: 3, t: "It is only noise: when somebody bets after the flop, stay at least every 2nd time. At least 3 bets have to come." },
      ev: [{ h: 6, who: "vigdis", t: "“And the first one?” you ask Vigdis. “The one in January?” She takes off her sunglasses. “That one I would recognize,” she says. “All the others are birds. That one was somebody.”" }, { h: 14, who: "leif", t: "“Why do you count all of them?” asks Leif. “You could count 100 and work out the rest.” Vigdis looks at him, quite horrified. “And if exactly those were not there who have come the longest way?” she asks." }],
      w: "“You are not afraid of a little noise,” whispers Vigdis. More than that she cannot do any more. She falls asleep in the middle of a number, with her pencil in her hand. You read what she has written last. 41,9. Nobody knows how it goes on. Tove takes the binoculars, sits down at the window, and counts for her.",
      l: "“They flew all over you,” whispers Vigdis. “That is how I feel, too.” She falls asleep in the middle of a number, with her pencil in her hand. You read what she has written last. 41,9. Nobody knows how it goes on. Tove takes the binoculars, sits down at the window, and counts for her." },
    { t: "1 o'clock, a small one", by: "tove", a: `Tove takes you out to her hole in the ice. It is not a hole any more, it is a pond. She lets down her ruler, reads it, and wipes it dry very quickly.
“I will not tell you how much,” she says. “But I will tell you what you can hear.” She puts a finger to her lips.
Crack.
“A small one,” says Tove. “It does not mean anything. It asks if you are there, and you may stay.”
“And when is it serious?”
“When it comes a second time. And when it is as loud as everything around it.” She looks at your feet. “I run away from the small ones, too,” she says. “But I know that it is wrong.”`,
      must: { k: "net", n: -10, t: "Do not lose more than 10 chips in this hour." }, aim: { k: "quiz", n: 2, t: "Tell Tove which cracks you may stay for: 2 right answers." },
      quiz: [
        { h: 5, who: "tove", t: "“There,” says Tove. “Somebody bets a third of what is in the middle. How often do you have to win, so that you may stay?”", o: [["About 1 time in 5", 1, "“That is not often,” says Tove. She has put her cards back on the table. “I ought to write that on the inside of my sunglasses.”"], ["Half of the time", 0, "“That is what my legs believe, too,” says Tove. “But you pay 1, and then there are 5 in the middle. 1 time in 5 is enough.”"], ["1 time in 10", 0, "“So thin nobody has ever measured it,” says Tove. “You pay 1, and then there are 5 in the middle. It is 1 time in 5.”"]] },
        { h: 10, who: "tove", t: "“And how many of these first small noises have nothing behind them?” asks Tove.", o: [["More than half", 1, "“Nearly 6 in 10,” says Tove. “I made a list. I have a list for everything. And then I run away anyway.” It cracks. She stays where she is, and she is holding on to your sleeve."], ["Hardly any", 0, "“Then nobody could live up here,” says Yrsa from the stove. “It is nearly 6 in 10. They only want to know if somebody is at home.”"], ["All of them", 0, "“No, no,” says Tove, quite frightened. “Nearly 6 in 10. The others are real. That is why you look at your cards before you stay.”"]] },
        { h: 15, who: "tove", t: "“Now a big one,” says Tove. “As big as everything that is in the middle. How often do you have to win now?”", o: [["1 time in 3", 1, "“You pay 1, and then there are 3,” says Tove. “So for a big one you need more ground under your feet.” She stamps on the floor, very softly."], ["Still 1 time in 5", 0, "“That was the small one,” says Tove. “For the big one you pay 1, and then there are 3 in the middle. 1 time in 3.”"], ["2 times in 3", 0, "“You are even more careful than I am,” says Tove. She seems to like that. “You pay 1, and then there are 3 in the middle. 1 time in 3 is enough.”"]] }],
      ev: [{ h: 8, who: "ingolf", t: "“Did you hear that?” asks Ingolf. “Yes,” say all of them. “I mean the radio,” says Ingolf. “Somebody was laughing.” He puts his headphones back on and turns red. “It was not about us,” he says." }],
      w: "“Come,” says Tove and takes you to the door. Outside stands a pole with a small flag. In April it was 20 steps away from the house. She counts the steps for you, out loud, and at 20 she has not even gotten halfway. After that comes water. “Please do not tell anybody,” says Tove. “They have not noticed it. It would frighten them.”",
      l: "“You and I are the same,” says Tove. “We hear too much.” Then she takes you to the door. Outside stands a pole with a small flag. In April it was 20 steps away from the house. She counts the steps for you, out loud, and at 20 she has not even gotten halfway. After that comes water. “Please do not tell anybody,” says Tove. “They have not noticed it. It would frighten them.”" },
    { t: "2 o'clock, too quiet", by: "leif", rule: { mute: 1 }, a: `“When they stop, I wake up,” says Leif. “And they stopped 7 weeks ago.” He is sitting on the floor between Mother and Father and has his ear on the metal.
“And?”
“Nothing. But below that there is something.”
You lie down next to him and put your ear on the floor. It gurgles. It sounds like somebody who is drinking a very large glass of water and is not in a hurry.
You think about it for as long as you can. Then you look at Leif, and he looks at you.
“That is only the pipes,” says Leif, much too quickly. “Do not tell anybody.” There are no pipes in this house.`,
      must: { k: "net", n: 0, t: "Do not lose any chips in this hour." }, aim: { k: "cost", n: 8, t: "Nobody tells you how you are doing: give away no more than 8 chips with your mistakes after the flop." },
      ev: [{ h: 6, who: "leif", t: "Leif hums while he looks at his cards. It is not a song, it is always the same note. “Is that Mother?” asks Yrsa. “Father,” says Leif. “Mother is higher.” Ingolf hums the higher one. Vigdis hums along with both of them at once, and Leif shuts his eyes." }, { h: 14, who: "tove", t: "A pencil rolls across the table, very slowly, and falls off at the other end. All of them watch it. “It has always done that,” says Tove. “Always,” says Leif. “I like it,” says Ingolf. They all look at their cards for a little too long." }],
      w: "Then the stove pipe creaks, and the whole house turns around a little, like somebody in their sleep. The sun, which has been shining through the door the whole time, is shining through the window now. Nobody says anything. “I have known it since Monday,” says Leif at last. “Since Sunday,” says Tove. “I thought that you did not know it,” says Ingolf. Yrsa puts down her spoon. “Not again,” she says.",
      l: "“Without the noise you do not hear yourself, either,” says Leif. Then the whole house turns around a little, like somebody in their sleep. The sun, which has been shining through the door, is shining through the window now. Nobody says anything. “I have known it since Monday,” says Leif at last. “Since Sunday,” says Tove. “I thought that you did not know it,” says Ingolf. Yrsa puts down her spoon. “Not again,” she says." },
    { t: "3 o'clock, from the right", by: "ingolf", rule: { clock: 15, blinds: [2, 4] }, a: `“Juliet, Juliet,” says Ingolf into the microphone. “This is the station on the ice. We are not where we are any more.”
It crackles for a long time. “There is a house in front of me,” says a voice. “It has a chimney, and it is coming from the right.” The voice thinks about it. “So it has the right of way.”
“That is us,” says Ingolf. He has gone pale. For 3 winters she has said good night to him, and he has never seen her. He looks for his comb.
“Are you playing cards?” asks the voice. “I can hear the chips. On the water you get 15 seconds for a move.”
You are on the water. You had not looked at it like that yet.`,
      must: { k: "net", n: -20, t: "Do not lose more than 20 chips in this hour, with the high blinds." }, aim: { k: "win", n: 1, over: "vigdis", flop: 1, t: "Vigdis makes the most noise of all: after the flop, win a hand in which she has bet or raised." },
      ev: [{ h: 5, who: "ingolf", t: "“And what if she does not look the way she sounds?” asks Ingolf. He has combed his mustache to the left, to the right, and to the left again. “How does she sound?” you ask. He thinks about it for a whole hand. “As if somebody was at home,” he says." }, { h: 13, who: "vigdis", t: "“Ship!” shouts Vigdis at the window. Her voice is back. “1! 1! 1!” Everybody runs to the window, and the house tilts a little. “Half of you back again, please,” says Tove. She is quite calm. She knows exactly how thick it is, and now she says so. “40 centimeters. That is enough for soup.”" }],
      w: "“I am Svea,” says the voice. “I am the one who steers.” “I am Ingolf,” says Ingolf. “I am the one with the ice.” Then nobody knows what comes next. “I will push you back to the others,” says Svea. “Hold on to your cups.” Ingolf takes off his headphones and holds them in his hands like something that is asleep.",
      l: "“15 seconds are not enough when you are listening to something else,” says Ingolf. He means himself. “I am Svea,” says the voice. “I am the one who steers.” “I am Ingolf,” says Ingolf. “I am the one with the ice.” Then nobody knows what comes next. “I will push you back to the others,” says Svea. “Hold on to your cups.”" },
    { t: "4 o'clock, 4 minutes", by: "yrsa", a: `The Juliet is as high as a church. She puts her nose against the ice as carefully as you push a chair up to a table. 40 people are standing at the railing and waving. “Please stay in your seats,” says the radio. “It takes about an hour.”
So you play cards in a house that is being pushed across the sea by a ship.
Ingolf is standing at the window with his microphone. High up on the ship, behind a pane of glass, a woman is standing with hers. She cannot come down, because she is steering. He cannot go out, because he is on the radio.
“Hello,” says Ingolf.
“Hello,” says the radio. “You have a mustache.”`,
      must: { k: "top", n: 3, t: "Be one of the 3 with the most chips when the hour is over." }, aim: { k: "win", n: 1, show: 1, pot: 50, t: "In a house that floats you do not run away: win a pot of 50 chips or more with open cards." },
      ev: [{ h: 5, who: "leif", t: "The passengers come down a rope ladder, 8 at a time, because there is soup. “Everybody has to pay for it with a story,” says Leif. He has gotten out a new notebook. “That is 40. Number 54 to number 93.” His voice is shaking a little. “That is enough until January,” he says." }, { h: 13, who: "tove", t: "“I know one about a light, too,” says a lady from the ship. “6 people are sitting at a table, and it goes out.” It gets quiet. “That is 52,” says Tove. “We have it already.” “Do you also have the end?” asks the lady. “It is still her turn, and they are all waiting.” Nobody here has ever heard that sentence." }],
      w: "Then the Juliet moves in front of the sun. All at once it is dark, for the first time since April. Everybody stands there with sunglasses on, and nobody breathes. The ice cracks. “Good evening,” says Yrsa. She feels for the door frame, takes her knife and waits. It takes 4 minutes. Then the light comes back, and she cuts a line. “2,” says Yrsa. “Good morning,” say all of them, at the same time.",
      l: "You have the fewest chips, but then nobody can see that any more. The Juliet has moved in front of the sun. All at once it is dark, for the first time since April. The ice cracks. “Good evening,” says Yrsa. She feels for the door frame, takes her knife and waits. It takes 4 minutes. Then the light comes back, and she cuts a line. “2,” says Yrsa. “Good morning,” say all of them, at the same time." }
  ],
  match: { t: "Day 2", f: ["duel", 2000, 8], a: `They are all asleep, for the first time since April. They have had a night, and 4 minutes were enough. The house is standing on solid ice again, 20 steps from the pole with the flag. Behind the wall Mother is running, for nobody in particular. Leif is smiling.
Yrsa has turned the 3 yellow stripes away from the bunks with a blanket. She runs her finger along the new line.
“2,” she says. She has said it about 11 times already.
Then she shuffles with her bare hands. 2,000 chips each. “When it cracks,” she says, “we will both stay in our seats. And then we will see who only sat there, and who was listening.”`,
    w: "“When it was only cracking, you stayed,” says Yrsa. “And when it was something, you were gone.” She puts the cards together. “How do you tell the difference?” she asks. “The small ones want an answer,” you say. “The big ones do not.” Yrsa nods. Behind the door with the 3 holes Ingolf is talking in his sleep. “Good night, Juliet,” he says. It crackles. “Good night, mustache,” says the radio.",
    l: "“You were listening to the wrong noises,” says Yrsa. “It takes a summer. Some people need 2.” She pushes the cards over to you. Behind the door with the 3 holes Ingolf is talking in his sleep. “Good night, Juliet,” he says. It crackles. “Good night, mustache,” says the radio. Yrsa puts a finger to her lips. “Tomorrow,” she whispers. She likes that word." },
  last: { me: "Ts9s", him: "KdQh", run: "9d5c2h7sJc", t: "“It is nice and dark here,” says Yrsa, and she means it. She shuffles with her bare hands. Below you, on the tracks, something cracks, and 2 people at the table jump. Yrsa has not even moved her cup. “It is only saying good evening,” she says.", x: "Yrsa gets up, goes to the door and runs her thumb along the frame. There is not one single line in it. She takes out her knife. “May I?” she asks the woman in uniform. “But it is not morning yet,” says the woman. “No,” says Yrsa. “I am only getting ready.”" },
  chair: ["A line in the door frame", `“On the last Saturday of the year,” you say. You tell Yrsa about the waiting room above platform 1, about 7 cups, and about a chair on which nobody has sat for 23 years.
“And who makes a line there in the morning?” asks Yrsa.
“Nobody, I think.”
She looks at her door frame for a while. “Then it is still the same evening for them,” she says.
She wraps her knife in a cloth. “In December it is dark here the whole day. Nobody will notice when I am away for one of them.” Then she thinks of something. “For a line you need a morning.”
“It is a night train,” you say. “After that there is always one.”
“Then I will wait for it,” says Yrsa. “I know how to do that.”`]
});
})(typeof self !== "undefined" ? self : this);
