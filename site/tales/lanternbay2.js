/* Lantern Bay, the second visit: he has called, after 59 years, and now Rosalind only says maybe. What the parts of a second visit mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "lanternbay2", of: "lanternbay", shape: "run", after: 19, mid: 3, hints: 4, f: ["night", 18], lesson: "tc-one-card",
  line: "He has called, after 59 years. Now the fortune teller does not know anything any more.", skill: "Put a number on every maybe",
  how: "The first time you said what they hold. This time you say how likely it is. Before you pay for the last card, count the cards that help you, among the 46 that you do not know. 4 cards are about 1 in 11, 8 cards are 1 in 6, and 9 cards are 1 in 5. Then look at the price. When you pay 10 for a pot of 50, once in 6 times is enough. And when the small number comes after all, nobody has made a mistake. It was only its turn.",
  letter: ["adele", `Dear child, he has called.
59 years, and then on a Thursday, when I had my hands in the dough. I do not even have a telephone. He called the lifeboat.
It is not about me. I told them that I am busy on Thursdays. It is about Rosalind. In 26 years she has said one single thing that was true, and now it was wrong. Since then she only says maybe. She says it to the baker, too.
Please come. There is cake. Adele`],
  now: {
    lorenz: { style: "lag", own: { bold: 1.1 }, habit: "Since Lorenz can swim, he jumps in first. He raises with a lot of hands, and only then does he look how deep it is.", beat: "Let him jump. Call him with a good pair, and raise when you have more than that.", first: "Lifeboat. No. This time only Lorenz.", up: "That was colder than it looked.", down: "I jumped. Did you see that? I jumped." },
    rosalind: { own: { bold: .7, glue: 1.3 }, habit: "Rosalind does not want to know anything any more. So she calls. That is the move that means maybe.", beat: "Do not bluff her. Bet your good hands once more, because her maybe is patient.", first: "Good evening. Maybe.", up: "I had a feeling. I no longer listen to it.", down: "I won? Are you sure?" }
  },
  a: `The quay is empty. There is only one lantern left on the line above the water, and the ice cream van wears a wool blanket. SOUP, says a piece of cardboard. HOT. CUCUMBER.
“They say that somebody has called,” says the conductor and opens the door for you.
“Who says that?”
“The lifeboat,” she says. “It has a very good radio.”
Above the purple booth it still says MADAME ROSALIND KNOWS. Below it somebody has written one more word, with chalk. It was Rosalind herself. She still has the chalk in her hand.
“Good evening,” you say.
“Maybe,” says Rosalind.`,
  b: `The night train stops, and the conductor gets off, although it is not the last evening of any season. She holds up her lamp and reads the new sign. “KNOWS HOW LIKELY,” she reads. “And mine?”
Rosalind looks at her shoes. She looks at them for so long that somebody whistles at the front of the train. “That is no maybe,” she says then. “That is a bench.”
The conductor laughs, only briefly, like somebody who has been caught. “I was the one who brought him,” she says to you in the doorway. “At 6 in the morning. He sat down right away, and I thought: I know that one.”`,
  parts: [
    { t: "Maybe", by: "rosalind", a: `The stove is burning in the booth, and all of them are there. “He asked if there was still an Adele here,” says Lorenz. He has told it 14 times by now. “A very old man, and very polite. And if she had a carpet by now.”
“A carpet?”
“I thought that I had not heard it right. He is coming on Saturday at 3, he said. If it suits her.”
“And?” asks Adele. “Is he really going to come?”
Everybody looks at Rosalind. “Maybe,” she says to the stove.
“How much maybe?” you ask.
It gets quiet. Then she pushes the slate over to you, and the chalk. “Say that again,” she says. “With a number.”`,
      rule: { deals: {
        4: { pos: "BB", me: "Ah8h", run: "Kh9h4c2s3h", with: { BTN: "KdQc" }, so: "f f f r6 f c x b5 c x b8", who: "rosalind", t: "Rosalind has turned her chair so that she can see the table and you. “I am not looking at shoes,” she says. “I am looking at cards. There are 46 that nobody has seen yet.”" },
        9: { pos: "BTN", me: "JcTd", run: "9s8h2c5dKd", with: { BB: "9c8c" }, so: "f f f r6 f c x b5 c b28", who: "rosalind", t: "“That is a lot of chips for one card,” says Rosalind. “Which ones would help? Do not say it. Count.”" },
        14: { pos: "CO", me: "6c6s", run: "KdTc8h3sQc", who: "rosalind", t: "“A small pair,” says Rosalind. “It is waiting for somebody, too.”" }
      } },
      must: { k: "stack", n: 190, t: "Have at least 190 chips at the end of the evening." }, aim: { k: "quiz", n: 2, t: "Give Rosalind the right number, 2 times." },
      quiz: [
        { h: 4, who: "rosalind", t: "“You had 4 hearts, and one card was still to come,” says Rosalind. “How likely was it that it is a heart?”", o: [["About 1 in 5", 1, "9 hearts are left among 46 cards. Rosalind writes it down and draws a small box around it. “1 in 5,” she says. “That is a maybe that one can look at.”"], ["1 in 2", 0, "“It is one or it is not one,” says Basil and nods. “That is how I would have counted, too.” But only 9 of the 46 cards are hearts. That is 1 in 5."], ["About 1 in 20", 0, "9 hearts are left among 46 cards, and that is 1 in 5. “So I was too sad,” says Rosalind. “That is easy with a maybe.”"]] },
        { h: 9, who: "rosalind", t: "“A queen or a 7, those are 8 cards,” says Rosalind. “And only one is still to come. What is that as a number?”", o: [["About 1 in 6", 1, "8 of 46. “1 in 6,” says Rosalind. “And they wanted 28 chips for it, for a pot of 51. So I would need 1 in 3.” She looks quite shocked. “I have paid too much for a lot of things,” she says."], ["About 1 in 3", 0, "That would be right if 2 cards were still to come. 8 of 46 is 1 in 6. “Half of the hope is already used up by then,” says Rosalind and writes that down, too."], ["About 1 in 15", 0, "8 of 46 is 1 in 6. “You leave less room for him than he has,” says Rosalind. She means the queen."]] },
        { h: 14, who: "adele", t: "“And if one has a small pair,” asks Adele, “how often does the 3rd one come right with the first 3 cards?”", o: [["About 1 time in 8", 1, "“1 time in 8,” says Adele. “So one has to pay very little for the waiting, and then get a lot for it.” She thinks about it. “I did it the other way round,” she says."], ["1 time in 3", 0, "It is only 1 time in 8. “I was always too generous as well, dear,” says Adele."], ["1 time in 50", 0, "It is 1 time in 8. “Then it is not so bad,” says Adele. “I know people who have waited longer.”"]] }
      ],
      ev: [{ h: 6, who: "basil", t: "Basil hands out soup, made from the last cucumbers of the summer. It is much better than the ice cream. He still turns to the left with every cup, to where the path from the station ends. Nobody comes from there any more." }, { h: 12, who: "adele", t: "“He had his hat in his hand, and he said that he would call,” says Adele. “He did not say when. I was 22, and I did not ask. Today I would ask for a number.”" }],
      w: "“1 in 5,” says Rosalind when the others have gone. She walks up and down in the booth with it, as if it was a pair of new shoes. “It is not a yes, and it is not a no. And it is not a lie, either.” She looks at you. “In 26 years nobody has told me that there is something in between.”",
      l: "“Your chips are gone, but your numbers are still here,” says Rosalind when the others have gone. She walks up and down in the booth with them, as if they were a pair of new shoes. “It is not a yes, and it is not a no. In 26 years nobody has told me that there is something in between.”" },
    { t: "1 in 10", by: "lorenz", a: `Tonight you play at the lifeboat station, because he could call again. The telephone is red, and it stands in the middle of the table, where the chips should be.
Lorenz has wet hair. Since he can swim, he has jumped in 3 times. “Once it was a seagull,” says Undine. “It looked tired,” says Lorenz.
“So, how likely is it that he comes?” asks Adele.
You all think about it. He needed 59 years for a call. On the other hand he was very polite.
“1 in 10,” says Adele herself in the end. Rosalind writes it on the slate and leans it against the telephone. “That is more than last week,” says Adele. She sounds pleased.`,
      must: { k: "stack", n: 200, t: "Have at least 200 chips at the end of the evening." }, aim: { k: "win", n: 1, over: "lorenz", flop: 1, t: "Win a hand after the flop in which Lorenz has bet or raised." },
      ev: [{ h: 5, who: "lorenz", t: "The telephone rings. Nobody breathes. “Lifeboat,” says Lorenz. “I mean, Lorenz.” He listens for a long time. Then he holds the receiver out to Basil. “Somebody wants soup,” he says. “4 cups.”" }, { h: 13, who: "undine", t: "“This morning there was a jar on the wall,” says Undine. “Applesauce. It was still warm.” In November there are no apples on any tree. She has it with her, and she has brought 6 spoons." }],
      w: "“I never know if the water is deep enough,” says Lorenz to you. “I only notice it afterward.” When you go, Adele is standing alone in front of the telephone. She lifts the receiver a little, listens, and puts it down again. “It works,” she says to nobody.",
      l: "“You stood on the edge a little too long tonight,” says Lorenz to you. “I know that. I did it for 12 years.” When you go, Adele is standing alone in front of the telephone. She lifts the receiver a little, listens, and puts it down again. “It works,” she says to nobody." },
    { t: "1 in 200", by: "silvan", who: ["silvan", "undine", "lorenz", "adele", "rosalind"], rule: { fame: "wild" }, a: `A big sign comes along the quay, and below it there are 2 legs. SILVAN KNEW IT, says the sign. “He will call!” shouts Silvan. “On Sunday, with flowers! That is what I said!”
“It was Thursday,” says Adele. “And there were no flowers.”
He pulls a bunch of carnations from behind his back. “Now it is right,” he says.
Rosalind does not say a word. He said yes, and she said no.
“How many people have you told that he will call?” you ask.
“All of them,” says Silvan proudly. “200!”
“And how many have been called?”
He counts. It does not take long. “With this one?” he asks. “1.”`,
      must: { k: "net", n: 0, t: "Do not lose any chips tonight. Silvan has told everybody on the quay that you bluff all the time." }, aim: { k: "win", n: 1, show: 1, pot: 50, t: "They do not believe you. Win a pot of 50 chips or more, with open cards." },
      ev: [{ h: 5, who: "silvan", t: "“And what do you do when he does not call?” asks Rosalind. “Nothing,” says Silvan. “Nobody has ever come back to say that I was wrong. They are all still waiting.” Adele puts down her spoon." }, { h: 13, who: "adele", t: "Lorenz has brought a postcard for Adele. “Saturday, 3 o'clock,” she reads. “Is it still the hall with the 3 doors?” She turns the card over, and back again. “It is,” she says. “But how does he know my hall?”" }],
      w: "“1 in 200,” says Rosalind. It sounds as if somebody had taken a stone off her foot. “And I thought that he could do it better than me.” Silvan folds up his sign. The carnations stay there. “They were expensive,” he says to Adele. “But with you I want to be right.” Then he goes home, against the wind.",
      l: "“People believed me and not you,” says Silvan. “That is what the sign is for.” But he folds it up. “1 in 200,” says Rosalind, and it sounds as if somebody had taken a stone off her foot. The carnations stay there. “With you I want to be right,” says Silvan to Adele. Then he goes home, against the wind." },
    { t: "5 minutes to 3", by: "adele", a: `On Thursday it smells of plum cake as far as the quay. There are 6 of you in Adele's kitchen, and 4 chairs. Out in the hall, between 3 doors, 2 wires stick out of the wall.
“That was the telephone,” says Adele. “I had it taken out. It was always somebody who wanted to sell me a carpet, every year in May. Once I told him that I have a hall with 3 doors, and that no carpet in the world fits in there. He said that he would think about it.”
She claps the flour from her hands. Nobody says a word. Basil has the spoon in his mouth, and he looks at you.`,
      c: { t: "Adele looks from one to the other. “What is it?” she asks.", o: [{ l: "“I think that he has called before,” you say", mk: "lanternbayknow", r: "Adele looks at the 2 wires. Then she counts on her fingers, and she needs all of them nearly 4 times. “37 times,” she says. “And I always said: no, thank you.” She laughs until she has to sit down, on the bag of flour." }, { l: "“Nothing,” you say. “Is there more cake?”", mk: "lanternbaycake", r: "“There is always more cake,” says Adele and goes to get it. Basil breathes out. “She should hear that from him,” he whispers. “If he comes.”" }] },
      must: { k: "net", n: 0, t: "Do not lose any chips at Adele's table." }, aim: { k: "few", n: 4, t: "Wait like Adele: put chips in by yourself in no more than 4 hands, and do not lose any." },
      ev: [{ h: 6, who: "rosalind", t: "“How likely is it that 2 people want the last piece?” asks Adele. “10 in 10,” says Rosalind at once. It is the first number that she has said by herself. She is so surprised that somebody else eats it." }, { h: 12, who: "adele", t: "At 5 minutes to 3 nobody talks any more. All of you look at the 2 wires in the wall, although that makes no sense. Nothing rings. “You see,” says Adele. “That is how it was for 59 years. And then one cuts the cake.”" }],
      w: "“You can wait,” says Adele and wraps a piece for you. “Most people do something in between, so that it goes by faster.” On the slate it says 5 in 10 now, because of the postcard. She looks at it from the side. “I liked 1 in 10 better,” she says. “With 5 in 10 I have to wash the curtains.”",
      l: "“Waiting is work, dear,” says Adele and wraps a piece for you. “Nobody can do it on the first day.” On the slate it says 5 in 10 now, because of the postcard. She looks at it from the side. “I liked 1 in 10 better,” she says. “With 5 in 10 I have to wash the curtains.”" },
    { t: "The price tag", by: "undine", rule: { bomb: [4, 4] }, a: `On Friday the storm comes. No boats tomorrow, says the radio, and the trains are late. Rosalind wipes out the 5. “1 in 20,” she writes.
Outside the last lantern is swinging on its line. It has been burning since September. Then the line breaks.
“There,” says Undine. A small light is dancing on the waves, 50 yards out. When you turn around, Lorenz's chair is empty. You only hear a splash.
4 minutes later he is standing in the door, blue in the face, with the lantern in both hands. From his swimming trunks hangs a price tag.
“Why?” asks Undine.
“It was still on,” says Lorenz.
“Every 4th hand we all jump,” says Basil. “In his honor.”`,
      must: { k: "top", n: 3, t: "Be one of the 3 with the most chips at the end of the storm." }, aim: { k: "win", n: 1, bomb: 1, t: "Win one of the hands in which everybody jumps in at once." },
      ev: [{ h: 6, who: "lorenz", t: "“And how likely was it that you come back?” asks Rosalind. Lorenz's teeth are chattering, and he thinks about it. “I did not ask,” he says. “I always hold the rope. Tonight there was nobody else for the water.”" }, { h: 13, who: "adele", t: "While Lorenz looks at his cards, Adele leans over with her small scissors. Snip. She puts the price tag next to his chips. “12 years,” she says. “Now you have to keep them.”" }],
      w: "The lantern hangs above the stove and drips. “You do not jump every time,” says Undine to you. “Only when there is something out there. That is harder.” She looks at the black window. At 5 she wants to swim over and see who puts the jars on the wall. “In that?” asks Lorenz. “It will be over by then,” says Undine. “9 in 10.”",
      l: "The lantern hangs above the stove and drips. “You swam, and the current was stronger,” says Undine to you. “That is not the same as a mistake.” She looks at the black window. At 5 she wants to swim over and see who puts the jars on the wall. “In that?” asks Lorenz. “It will be over by then,” says Undine. “9 in 10.”" },
    { t: "Basil looks to the left", by: "basil", a: `On Saturday the sea is as smooth as a tablecloth. Undine has been over there. “He is 9 years old,” she says. “He thought that mermaids eat apples.” She is very proud of it.
At 3 all of you stand on the quay, and Adele wears a hat that nobody has ever seen. At half past 3 there is still no boat. “1 in 50,” says Rosalind, very softly.
“Then let us play,” says Adele. “I am not going to stand around again.”
Basil carries the table onto the quay, and hot soup with it. You sit there in coats and gloves and look at the water. Only Basil looks to the left, as always, to where the path from the station ends.`,
      rule: { deals: {
        3: { pos: "BB", me: "9d8s", run: "Qs6c5h2d7c", with: { CO: "QdJh", SB: "6h4h" }, so: "f f c f c x x x x x x x x", who: "rosalind", t: "“Nobody wants to begin,” says Rosalind. “So the cards come for free. That is the best price there is.”" },
        8: { pos: "HJ", me: "KcKd", run: "9h5c2sJd4h", who: "rosalind", t: "“2 kings,” says Rosalind. “They look very sure of themselves. I looked like that, too.”" },
        15: { pos: "BB", me: "Ks9s", run: "As7s3dJh2c", with: { CO: "AcTd" }, so: "f f r6 f f c x b6", who: "rosalind", t: "“4 spades already, and 2 cards are still to come,” says Rosalind. She does not look at the cards at all, but at the 2 people on the quay." }
      } },
      must: { k: "stack", n: 240, t: "Have at least 240 chips at the end of the evening." }, aim: { k: "quiz", n: 3, t: "Give at least 3 right numbers tonight." },
      quiz: [
        { h: 3, who: "rosalind", t: "“Only a 7 could help you,” says Rosalind. “How likely was it that the last card is a 7?”", o: [["About 1 in 11", 1, "4 cards of 46. “1 in 11,” says Rosalind. She looks at the 7 for a good while. “And there it lies,” she says. “As if that was nothing.”"], ["About 1 in 4", 0, "There are 4 of them, but among 46 cards. That is 1 in 11. “And there it lies,” says Rosalind. “As if that was nothing.”"], ["1 in 46", 0, "That would be one single card. There are 4 of them, so it is 1 in 11. “And there it lies,” says Rosalind. “As if that was nothing.”"]] },
        { h: 6, who: "basil", t: "“I am waiting for 2 aces,” says Basil. “The whole summer already. How long can that take?”", o: [["They come 1 time in 221", 1, "“That is once in 12 evenings,” Rosalind works out. “And for that you sit in the cold?” “I sit in the cold anyway,” says Basil. “I sell ice cream.”"], ["They come 1 time in 52", 0, "It is 1 time in 221, so about once in 12 evenings. “Then I was only unlucky,” says Basil. He looks relieved."], ["They come 1 time in 1,000", 0, "It is 1 time in 221, so about once in 12 evenings. “Oh,” says Basil. “Then it is their fault and not mine.”"]] },
        { h: 8, who: "rosalind", t: "“You have 2 kings, and 5 others sit at the table,” says Rosalind. “How likely is it that one of them has an ace?”", o: [["6 in 10", 1, "“More often than not,” says Rosalind. “And one still has to bet the kings, because most of the time he does not hit anything with it.” She writes it down. It is her longest sentence since Thursday."], ["2 in 10", 0, "It is 6 in 10. There are 4 aces and 10 cards that you cannot see. “One forgets how many people sit at a table,” says Rosalind."], ["1 in 10", 0, "It is 6 in 10. There are 4 aces and 10 cards that you cannot see. “When one has 2 kings, one does not like to hear that,” says Rosalind."]] },
        { h: 15, who: "rosalind", t: "“4 spades after the first 3 cards,” says Rosalind, “and 2 more to come. How likely is the 5th one?”", o: [["About 1 in 3", 1, "“1 in 3,” says Rosalind. “And with only one card left it is 1 in 5. It gets less while one waits.” She looks at Adele. “With cards,” she says."], ["1 in 5", 0, "That is for one single card. With 2 cards it is 1 in 3. “So waiting is worth something,” says Rosalind and looks at Adele."], ["2 in 3", 0, "It is 1 in 3. “You are in love with it,” says Rosalind. “People with 4 spades often are.”"]] }
      ],
      ev: [{ h: 11, who: "basil", t: "“There is somebody,” says Basil. The first time nobody hears it. On the path from the station stands an old man. He has his hat in his hand, and on his shoulder he carries a carpet." }, { h: 14, who: "adele", t: "“I did call,” he says to Adele. “Every year in May.” {lanternbayknow?“I know,” says Adele. “37 times.”|“That was you?” asks Adele.} “As soon as you picked up, I lost my courage,” he says. “And then I said that thing about the carpet.”" }],
      w: "He has been sitting on the bench at the station since 6 in the morning. “11 hours,” he says. “Then I got cold.” Adele takes his arm. “So I was wrong after all,” says Rosalind. “No,” you say. “There was a 1 on your slate.” She looks at it. “If it never came,” she says slowly, “it would be a 0.”",
      l: "Nobody has counted the chips, and that is lucky for you. He has been sitting on the bench at the station since 6 in the morning. “11 hours,” he says. “Then I got cold.” Adele takes his arm. “So I was wrong,” says Rosalind. “There was a 1 on your slate,” you say. She looks at it. “If it never came,” she says slowly, “it would be a 0.”" }
  ],
  match: { t: "How likely", f: ["duel", 1500, 8], a: `The carpet fits. It goes around all 3 doors. “He said that he would think about it,” says Adele. “He has thought about it for 37 years, and then he had it cut.”
Above the purple booth there are 2 new words, and this time they are painted. MADAME ROSALIND KNOWS HOW LIKELY.
“Maybe was a good word,” says Rosalind. “It was only not finished.” She sits down in the chair of the clients and puts the lantern on the table between you. It has a hole, and it is burning.
“5 in 10,” she says about the 2 of you and cuts the deck. “And now I am going to do something about it.”`,
    w: "“5 in 10,” says Rosalind, “and it was your 5.” She does not look sad at all. She takes a pencil, writes the date on the wall of the booth, next to it a number, and behind it a small cross. “From now on I keep a list,” she says. “In spring I will know how good my numbers are. Nobody in my trade has ever wanted to know that.”",
    l: "“5 in 10,” says Rosalind, “and it was my 5.” She takes a pencil and writes the date on the wall of the booth, next to it a number, and behind it a small cross. “Do you want to do it again? It will be 5 in 10 again. That is what I like about cards,” she says. “They do not hold anything against you.”" },
  last: { me: "9h8h", him: "AcKd", run: "Ks7h2h6cTh", t: "Rosalind has put a lantern with a hole in it on the table. “No shoes tonight,” she says. “Before every card you say a number to yourself. And then we look if it comes.”", x: "“It had a number, and you knew it,” says Rosalind. “Nobody can do more than that.” Somebody in a uniform coat has stopped next to the table and looks into the light. “When the lanterns burn,” she says. “I used to say that to everybody,” says Rosalind. “This time I brought one.”" },
  chair: ["This time I bring one", `“The last Saturday of the year,” says Rosalind. You have told her about the waiting room above platform 1, about 7 cups, and about a chair on which nobody has sat for 23 years.
“How likely is it that somebody sits down on it?” you ask.
She picks up the chalk. Then she lays it down again, and for a long time she does not look at your shoes, and not at anything else.
“20 years ago I promised something to somebody,” she says. “When the lanterns burn. I said that to everybody. It did not cost me anything.”
She takes the lantern from its hook and blows the dust out of it. It still smells of seaweed.
“For some things one should not ask for a number,” says Rosalind. “One should bring a lantern.”`]
});
})(typeof self !== "undefined" ? self : this);
