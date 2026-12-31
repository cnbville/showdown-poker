/* The second season in the casino: 10 nights about the counter in Omar's taxi, which has only 6 wheels. Read home.js and js/nights.js first. The order never changes, and nothing in here is about the night 23 years ago.
   Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Nt = typeof module !== "undefined" && module.exports ? require("../js/nights.js") : root.Nights;

Nt.more("casino", [
  { t: "999,050", a: `“999,050,” says Omar when he sits down. “That is what the counter in my taxi shows tonight. 26 years, and always the same car. 3 engines, 5 driver's doors, one driver.”
“And what comes after 999,999?” asks Marta.
“Zeros,” says Omar. “It has only 6 wheels. The man who built it did not believe in me.”
He pushes the dealer's button over to you. “Tonight you sit at the wheel. In every hand you see what the others do, and only then you have to know what you want.”`,
    rule: { btn: "me" }, aim: { k: "win", n: 3, t: "Win 3 hands, with the dealer's button in front of you in every hand." },
    ev: [{ h: 6, who: "yuki", t: "Yuki pushes a note over to Omar. “950 miles to go,” it says. “I want to be there.” Omar puts it behind his ear. “It is only a counter,” he says. When he thinks that nobody is looking, he reads it once more." },
      { h: 11, who: "marta", t: "“How many people fit into a taxi?” asks Marta. It gets so quiet that you can hear the chips. Suddenly everybody at this table has something to do in town at night." }],
    w: "“You look first, and then you go,” says Omar. “I would let you drive.” Later all of you stand in front of the door in the snow and bend down to the window of the taxi, one after the other. 999,050. It looks like a number that is holding its breath.",
    l: "“You had the best view of all,” says Omar, “and you looked at the radio.” Later all of you stand in front of the door in the snow and bend down to the window of the taxi, one after the other. 999,050. It looks like a number that is holding its breath." },

  { t: "The examiner", a: `Tonight there is somebody on the guest chair with a very short, very sharp pencil. Omar turns pale.
“I know you,” he says. “26 years ago you sat next to me. For 40 minutes, with your foot over the brake.”
“41,” says the guest. “You did not look over your shoulder when you pulled out.”
“I passed.”
“Nobody is perfect,” says the guest and draws a table with 6 names on a napkin. “7 driving tests today, and I still can't stop. One mistake is allowed. With the 2nd one you walk home.”`,
    aim: { k: "wrong", n: 1, t: "Make no more than one mistake in the whole night." },
    ev: [{ h: 5, t: "“No signal,” murmurs the guest when Yuki raises, and makes a line on the napkin. When Marta calls without looking at her cards, the guest needs a second napkin." },
      { h: 10, who: "omar", t: "“What happens to the ones who fail?” asks Omar. “They come back,” says the guest. “One of them needed 11 tries. Today she drives the school bus. On Fridays I ride along with her, just for fun.”" }],
    w: "“Passed,” says the guest, and gives you the pencil. It is not longer than a tooth. Then Omar drives the guest home. The taxi stands at the curb for a while. Omar looks over his shoulder, for the first time in 26 years, and only then he pulls out.",
    l: "“Come back on Thursday,” says the guest. “There is no shame in it.” Then Omar drives the guest home. The taxi stands at the curb for a while. Omar looks over his shoulder, for the first time in 26 years, and only then he pulls out." },

  { t: "The green wave", a: `Last night Yuki took a taxi, for the first time in her life. She tells the story in 4 notes.
“I rode with Omar from 2 to 5,” says the first. “There are 18 traffic lights on Station Street,” says the next. “At exactly 28 miles an hour all of them are green.” And the 3rd: “He didn't know that. He always thought that they liked him.”
“They do like me,” says Omar.
The last note is for you. “18 times green in a row is not luck,” it says. “You only have to know where you must be slow.”`,
    aim: { k: "row", n: 18, t: "Make 18 decisions in a row without a mistake." },
    ev: [{ h: 6, who: "yuki", t: "A new note. “I have worked it out. It happens in 7 nights, at 4:20, at the light in front of the bakery.” Under it she has drawn a taxi with zeros instead of wheels. “I am not a train,” says Omar." },
      { h: 11, who: "omar", t: "“You had your headphones on the whole time,” Omar says to Yuki. “What did you listen to?” She turns the note around and writes on the back. “Nothing. Your car hums. It is an A, a little too low.”" }],
    w: "“18 times green,” writes Yuki, and draws all of them. Then she takes the headphones off one ear, which she only does for important things. “The same again tomorrow?” she asks Omar. “I'll bring cookies.”",
    l: "Yuki draws you a traffic light. The red has come out very well. Then she takes the headphones off one ear, which she only does for important things. “The same again tomorrow?” she asks Omar. “I'll bring cookies.”" },

  { t: "The back seat", a: `“999,370,” says Omar. By now people ask him before they say good evening.
“I know that back seat,” says Marta and slips off her shoes under the table. “3 people came into the world on it, and I was there every time. If I had known about the 28 miles an hour, they would have been born in a bed.” She counts on her fingers. “One of them is called Omar.”
Then she looks at your hands. “It is always the same. It gets loud, and everybody wants to run. The first thing you learn is to stay where you are.”`,
    aim: { k: "stay", n: 50, min: 3, t: "Do not run: when somebody bets after the flop, stay at least every 2nd time. At least 3 bets have to come." },
    ev: [{ h: 6, who: "marta", t: "“The 2nd one is called Rose,” says Marta. “After the street where we were standing. She was lucky. 2 minutes earlier we had driven past the sewage works.”" },
      { h: 11, who: "omar", t: "“The other Omar is 19 now,” says Omar. “Last week he had his driving test.” He stacks his chips for longer than necessary. “He did not look over his shoulder.”" }],
    w: "“You stayed,” says Marta. “I could have used you on Rose Street.” On the way home she falls asleep on the back seat, before the first light. Omar drives around the block, and then around it once more, so that it is worth it.",
    l: "“You ran,” says Marta. “Everybody runs in the beginning. I dropped a whole tray.” On the way home she falls asleep on the back seat, before the first light. Omar drives around the block, and then around it once more, so that it is worth it." },

  { t: "The board by the door", a: `Next to the door of the casino hangs a map of the town, and it is full of small flags. “I have opened a book,” says Cleo. “A flag costs one chip. The closest one to the place where it happens gets everything. We are at 214.”
“And where is yours?” you ask.
“The house does not bet,” says Cleo. “The house does not ride along, either. I live upstairs. I haven't sat in a car for 10 years.”
She sits down. “This week everybody in here loves the 9. I would like to see what it is good for.”`,
    aim: { k: "win", n: 1, card: "9", t: "Win a hand with a 9 among your own 2 cards." },
    ev: [{ h: 5, who: "cleo", t: "“People are calling the taxi who don't want to go anywhere,” says Cleo. “They only want to stand in front of their own house for a while. The mother of my doorman has 6 flags in her garden, and she is baking.”" },
      { h: 11, who: "omar", t: "In the break Omar stands in front of the map for a long time, with his cap in his hand. “And the day after?” he asks. “What will hang here then?” Cleo straightens a flag. “The price of the drinks,” she says." }],
    w: "“So that is what it is good for,” says Cleo, and writes your name on a flag. You may choose any street. While you are still looking, Omar goes home. It is the first evening on which he has not told anybody the number.",
    l: "“Not good for much,” says Cleo. She writes your name on a flag anyway, and you may choose any street. While you are still looking, Omar goes home. It is the first evening on which he has not told anybody the number." },

  { t: "By bus", a: `Omar comes in with snow on his shoes. “I took the bus,” he says. “I told the driver 2 times that Rose Street is shorter.”
Nobody dares to ask. The counter has been at 999,640 for 4 days. The taxi stands in his yard, under a blanket with flowers on it.
“26 years,” says Omar. “And then it says zero.” He turns a chip over, and back again. “That can wait.”
Then he looks at you. “I have learned something on the bus. You can let somebody else drive for once, and you still arrive.”`,
    rule: { play: { omar: { style: "lag", own: { bold: 1.4 } } } }, aim: { k: "win", n: 1, calls: 1, t: "Let somebody else drive: win a hand in which you call a bet after the flop." },
    ev: [{ h: 6, who: "yuki", t: "Yuki puts a tin of cookies on the table. There are 18 of them, and all have green icing. “This is not in my calculation,” says her note. Omar takes one. He does not eat it. He puts it next to his chips." },
      { h: 11, who: "marta", t: "“What is under the blanket?” asks Marta. “The car,” says Omar. “No,” says Marta, very kindly. “What is under the blanket?” Omar looks at his cards for a long time. “When it says zero,” he says, “who drove all that?”" }],
    w: "“You see?” says Omar. “You only sat there, and you arrived.” The last bus has been gone for an hour. So the 4 of you walk home, through the snow, right through the middle of the town. Omar knows a story about every 2nd door.",
    l: "“You couldn't leave the wheel alone,” says Omar. “I understand that very well.” The last bus has been gone for an hour. So the 4 of you walk home, through the snow, right through the middle of the town. Omar knows a story about every 2nd door." },

  { t: "Not one yard farther", a: `The guest tonight wears white gloves, even at the table. “I buy cars for a museum,” says the guest. “I can get a taxi anywhere. But one that shows 999,999? There isn't one in the whole country.”
The guest writes a price on a napkin and turns it so that Omar can read it. It is a very friendly price. “359 more miles. After that not one yard. We fetch it with a truck.”
“Is it warm in there?” asks Omar after a while.
“It is heated,” says the guest. “Winter and summer.”`,
    aim: { k: "brake", n: 30, t: "Keep what you have: no hand costs you more than 30 chips." },
    c: { t: "Omar leans over to you. “What would you do?” he asks, very quietly.", o: [
      { l: "Keep the 6 nines for ever", mk: "nines", r: "“Heated,” says Omar and nods slowly. “My yard is not heated.” He puts the napkin into his cap. “Then show me how you keep something.”", aim: { k: "brake", n: 30, t: "Keep what you have: no hand costs you more than 30 chips." } },
      { l: "Drive on", mk: "zeros", r: "“Where to?” asks Omar. You do not know that, either. He puts the napkin into his cap. “Then show me that it is worth it.”", aim: { k: "win", n: 1, pot: 60, t: "It has to be worth it: win a pot of 60 chips or more." } }] },
    ev: [{ h: 7, t: "“Do people get in?” asks Omar. “There is a rope around it,” says the guest. “And who cleans the windows?” “Nobody,” says the guest. “They don't get dirty.” Omar thinks about that for 3 hands." }],
    w: "{nines?“You let go of nothing,” says the guest and takes off one glove to shake your hand. “We would take you, too.”|“You don't belong in a museum,” says the guest, and it sounds almost like praise.} Omar walks to the bus. At the corner he stands still, turns around and comes back for the green cookie.",
    l: "{nines?“That is what always happens,” says the guest and looks at your chips. “As soon as somebody uses the things.”|“In a museum that would not have happened to you,” says the guest and looks at your chips.} Omar walks to the bus. At the corner he stands still, turns around and comes back for the green cookie." },

  { t: "109,000 rides", a: `Taxi drivers have to write down every ride. Omar has done that for 26 years, and the books were in his cellar, in 14 banana boxes. Now they are standing along the wall of the casino. Yuki sits in front of them with rings under her eyes.
Tonight there is no note. She takes off her headphones. “109,000 rides,” she says out loud. “The shortest was 40 yards. The longest was 412 miles, in one go, all the way to the sea, because somebody was homesick.”
She turns to you. “Play me one like that. Don't let go of the wheel.”`,
    aim: { k: "win", n: 1, bets: 2, t: "Do not let go: win a hand in which you bet or raise on at least 2 streets after the flop." },
    ev: [{ h: 5, who: "omar", t: "“The 40 yards, I remember that,” says Omar. “An old man. He wanted to arrive at his wife's birthday in a taxi, like the first time. They lived across the street.” He laughs. “I drove around the block with him. Otherwise he would not have had time to comb his hair.”" },
      { h: 10, who: "yuki", t: "“It doesn't say zero, Omar,” says Yuki and gives him a sheet of paper. “That thing has only 6 wheels. I have 14 boxes. 109,000 times somebody was where they wanted to be. A counter can't do that. It can only do miles.” Omar folds the paper very small. Then he needs his handkerchief." }],
    w: "“Without a stop,” says Yuki and writes your hand into the last book, under the rides. When you come out, the taxi is standing in front of the door, with the engine running and flowers of snow on the windows. “Somebody has to take the boxes home,” says Omar.",
    l: "“You got out halfway,” says Yuki. “That is in the books, too. 212 times. Mostly because of the stove.” When you come out, the taxi is standing in front of the door, with the engine running and flowers of snow on the windows. “Somebody has to take the boxes home,” says Omar." },

  { t: "Nina", a: `“999,958,” says Omar, and he says it like the name of a relative. {nines?“I am sorry about the museum,” he says to you. “It is warm there. But nobody ever calls.”|“You were right,” he says to you. “I still don't know where to. But I am driving.”}
Half the casino is sitting around in coats tonight, to be quicker at the door. Marta has come straight from the ward, and her shoes are already off. “If something happens, we play on,” she says. “It doesn't go faster because 5 people stare at a door.”`,
    rule: { gone: ["omar", 5] }, aim: { k: "win", n: 2, from: 6, t: "Win 2 hands after Omar has left the table." },
    ev: [{ h: 5, who: "omar", t: "Omar's telephone rings. He has his cap on before he has stood up. “The young couple out by the lake,” he says. “The bag is packed, and their car won't start.” He looks at Marta. “Go,” she says. “I'll stay on the line.”" },
      { h: 9, who: "marta", t: "The telephone lies between the chips, with the loudspeaker on. “Breathe,” says Marta. “In, and slowly out.” “She is breathing very well,” says a man's voice. “I mean Omar,” says Marta." },
      { h: 13, who: "yuki", t: "“Green,” says the telephone. “Green. Green.” Yuki counts along without a sound. At the 18th green the whole casino gets up. Then a car door, and small wheels on a smooth floor." }],
    w: "“You see,” says Marta, “that is how you wait.” At 5 Omar is back. He puts his key on the table like a chip. “A girl,” he says. “7 pounds. They have looked at the counter, and now she is called Nina.” “And what does it show?” calls Cleo. “987,” says Omar. “I nearly forgot to look.”",
    l: "“You stared at the door,” says Marta. “Me, too.” At 5 Omar is back. He puts his key on the table like a chip. “A girl,” he says. “7 pounds. They have looked at the counter, and now she is called Nina.” “And what does it show?” calls Cleo. “987,” says Omar. “I nearly forgot to look.”" },

  { t: "7 miles", a: `“999,993,” says Omar. On the way here a bicycle has passed him.
Cleo has painted a sign for the door. “Back in 7 miles,” it says. In 10 years this house has not been closed for a single hour.
The examiner is on the guest chair again, with a new pencil. “I sit in front,” says the guest. “There is still one minute that we do not agree about.”
That leaves the back seat, and there are 4 of you. “3 people were born on it,” says Marta. “Then 4 can sit on it.” Whoever is among the best tonight gets a place at the window.`,
    rule: { jar: 1 }, aim: { k: "top", n: 3, t: "Be one of the first 3 of the 6 at the end of the night." },
    ev: [{ h: 4, who: "cleo", t: "“The money from the flags goes to Nina,” says Cleo. “I have asked all 214 people. Only one had to think about it.” She looks at the doorman. “His mother.”" },
      { h: 8, who: "cleo", t: "Cleo has put on her good coat for the 7 miles. “What do people do in a taxi the whole time?” she asks. “They look out of the window,” says Omar. “And then they tell me something that they have never told anybody.”" },
      { h: 12, who: "yuki", t: "Yuki has drawn the way, 7 miles long. It ends at the light in front of the bakery. “4:20,” she says. “I was right. It was only the wrong night.”" }],
    w: `You get the window. For 7 miles nobody says a word. At 4:20 the light in front of the bakery is red, and on the counter there are 6 nines. Omar taps on the wheel with 2 fingers, the way he always does. Then it turns green, and everything rolls over at once. It sounds like a chip that somebody puts down.
“And now?” asks Omar. Nobody has thought about that.
“Once around the town,” says Cleo. “I would like to see it.”
When it gets light, the counter shows 31.`,
    l: `You sit in the middle, with Marta's bag on your knees. For 7 miles nobody says a word. At 4:20 the light in front of the bakery is red, and on the counter there are 6 nines. Omar taps on the wheel with 2 fingers, the way he always does. Then it turns green, and everything rolls over at once. It sounds like a chip that somebody puts down.
“And now?” asks Omar. Nobody has thought about that.
“Once around the town,” says Cleo. “I would like to see it.”
When it gets light, the counter shows 31.` }
]);
})(typeof self !== "undefined" ? self : this);
