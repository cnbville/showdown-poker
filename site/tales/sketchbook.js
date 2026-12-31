/* The Sketchbook: a café under the railway, a man who drew people in court for 38 years and only wants to draw hands now, 36 sheets of paper, and a pressed flower in the mail every Thursday. js/sketch.js has the rules, js/pencil.js is the page.
   Whoever wants to play the story should not read on.
   sheets: t: the title, fl: the flower of this Thursday [its name, and how it is drawn (js/pencil.js)], a: before the evening, who: who sits at the table with you, hands: so many hands at first.
   draw: what somebody does. of: who, q: it follows "When does Tarek", t: what you see at the table, is: when they do it (js/sketch.js, WHEN), o: the answers to choose from, p: how often [then, with something in between, otherwise], pic: the drawing.
   say: what it means and what you do with it. z: after the evening. Text in [[ ]] is typed on a machine, and its e stands too high.
   row: so many hands ... here: the hands in which Sebald sits at the table, train: how often a train goes over the arches, one: 1: you can look at only one person in every hand, dark: 1: nobody keeps the sheet for you, turn: from this hand on it means the opposite, only: this drawing counts only where the other one has not come.
   mirror: "hide" or "lie": they look at your hands (js/sketch.js, mine). last: 1: it opens when you have said who sends the flowers */
(function (root) {
"use strict";
const S = typeof module !== "undefined" && module.exports ? require("../js/sketch.js") : root.Sketch;
const him = (who, style, own) => ({ he: "he", who, style, own }), her = (who, style, own) => ({ he: "she", who, style, own });

S.words({
  intro: { t: "Thursdays under the third arch", x: `In court nobody may take photographs. That is why there are people like Sebald. For 38 years he sat in the first row and drew murderers, bankers and a man who had stolen 11 cows. The newspapers wanted the faces.
“Faces have been to school,” he says. “They have learned how to look. Nobody has ever taught the hands anything.”
Now he is 69 and has one sketchbook left. The factory that made this paper has closed. 36 sheets, and he wants nothing on them but hands. “People forget their hands when they play cards,” he says. “But whoever draws cannot play, and whoever plays cannot draw. So I need 2 people.”
He pushes a cup of coffee over to you. There is a black fingerprint on it. “You play,” he says. “And you tell me when they do it.”` },
  rules: [["You look.", "Every Thursday somebody else sits at the table whose hands do something of their own. You play cards with them. When a hand is over, everybody turns their cards over, that is the rule here, and Sebald makes a note: what somebody had, and whether they did it."],
    ["You say when.", "With nothing? With a good hand? Or does it have nothing to do with the cards? The answer is on the sheet. If you are wrong, you hear what speaks against it, and you look for a while longer."],
    ["You use it.", "Then come 4 hands that count. Somebody bets, and you know now what their hands are saying. The coach knows it, too."],
    ["3 lines.", "There is one when your first answer was right, one for at least 3 of the 4 hands, and one when you have played like the coach in 80 of 100 cases while you were looking."]],
  marks: [["You saw it at once", "Not at once"], ["You used it", "You hardly used it"], ["You played well, too", "The cards came second"]],
  rows: [
    { t: "Outlines", x: "First only draw what is there. Not what you think." },
    { t: "Shadows", x: "Half of what you see is only shadow. That belongs on the sheet, too." },
    { t: "Movement", x: "Nobody holds still. If somebody does, be careful." },
    { t: "Side by side", x: "As soon as somebody sits next to somebody, they are not alone any more." },
    { t: "Against the light", x: "The light is never right. Draw all the same." },
    { t: "The mirror", x: "At some point somebody draws the one who has been looking the whole time." }],
  people: {
    Sebald: him("69, drew people in court for 38 years. His fingers are black, and he leaves them on every cup.", "station", { glue: 1.1 }),
    Mirela: her("48, the café belongs to her. She hears every order the first time and every secret the second time.", "tag"),
    Traugott: him("72, was with the customs for 40 years. He has a theory about everybody, and he has it early.", "tag", { bold: 1.1 }),
    Reinhild: her("55, has the flower stand at the station. Half of her bouquets are for people who are late.", "station"),
    Oktavia: her("64, tunes pianos. She cannot see, so the cards here have small dots in the corner, and she reads them with her thumb.", "tag", { glue: 1.1 }),
    Vitus: him("37, brings the mail. He knows which dogs mean it.", "lag"),
    Kunigunde: her("74, was a judge. She still waits until everybody has finished talking.", "tag"),
    Kunibert: him("44, a baker. He gets up at 1 in the morning, so the evening is his breakfast.", "lag"),
    Wilhelmine: her("63, sews at the opera. She knows that a tenor has eaten well before he knows it.", "lag", { bold: .9 }),
    Tarek: him("39, moves containers in the harbor, from a crane 60 meters high.", "lag"),
    Hadwig: her("51, a surgeon. She washes her hands before the game.", "lag", { bold: .95 }),
    Luitpold: him("58, an auctioneer. He once sold a lighthouse to somebody who wanted a chair.", "lag"),
    Zacharias: him("47, a magician. Children's birthday parties, and once a wedding that did not take place.", "lag"),
    Jaromir: him("71, was a pickpocket for 41 years. He says it the way others say that they were with the post office.", "lag"),
    Dilara: her("33, keeps goal in the second division. 3 of her fingers do not bend the way they should.", "lag"),
    Edeltraud: her("66, wrote down for 31 years what was said in court. She sat next to Sebald.", "station", { bold: 1.2 }),
    Engelbert: him("61, rings the bells of the church behind the station. By hand, with 3 ropes.", "lag", { glue: 1.1 }),
    Alwine: her("59, has 23 hives. She never wears gloves, not even at work.", "station", { bold: 1.2 }),
    Oleg: him("45, wins at arm wrestling in winter. The rest of the time he works in a kindergarten.", "lag"),
    Friedemann: him("76, married to Clothilde for 51 years.", "lag"),
    Clothilde: her("75, married to Friedemann for 51 years. She says 52.", "lag"),
    Dietlinde: her("42, makes bowls. She says that the bowl is there already, and she only takes something away.", "lag"),
    Baltasar: him("80, conducted for 55 years. Nobody gives him a baton any more, so he takes a teaspoon.", "lag"),
    Kreszenz: her("53, drives freight trains at night. She can hear what is on them.", "lag"),
    Elfriede: her("49, a night nurse on ward 4. She sees that somebody is in pain before they ring.", "station"),
    Berthold: him("56, a lawyer. He knows how often he has won and how often he has lost.", "lag"),
    Rahel: her("29, cuts hair at the station, without an appointment.", "lag"),
    Gebhard: him("62, a butcher. On Sundays he paints birds.", "lag"),
    Irmtraud: her("57, works at the tax office. She finds that people are better than their papers.", "lag"),
    Lucjan: him("34, draws on skin.", "lag"),
    Josepha: her("46, is deaf and teaches sign language. She has brought a notepad for us.", "lag"),
    Heribert: him("68, repairs watches, and he does it in thin white gloves.", "lag"),
    Notburga: her("36, blows glass. She says that glass knows only one word: now.", "lag"),
    Meinrad: him("50, sells brushes. His train leaves in 40 minutes.", "lag", { glue: 1.5, bold: 1.3 }),
    Malwine: her("67, an actress. She has died on stage more than 900 times.", "lag"),
    Sigismund: him("31, has read a book about how to see through people.", "lag")
  },
  sheets: [
    /* ---------- Outlines ---------- */
    { t: "A crumb", fl: ["Magnolia", "star", 8, 1, .42, "#d9a9b9", "#8f6a4a", 1], who: ["Kunibert", "Mirela", "Traugott"], hands: 10,
      a: `The Third Arch is a café under the railway. When a train goes over it, all the cups ring, and nobody looks up. Sebald sits in the corner with a board on his knees. “Not the face,” he says to you. “Look at the hands.”
Tonight they belong to Kunibert, who bakes from 2 in the morning. For him this is breakfast. There is a roll next to his chips, but nobody has ever seen him eat one here. “He does something with it,” says Sebald. “I only want to know when.”`,
      draw: [{ of: "Kunibert", pic: "crumb", q: "roll a crumb", t: ["rolls a crumb between 2 fingers", "picks a crumb off the roll and rolls it", "has a crumb between his fingers again"], is: "air", p: [.93, .18, .04], o: ["air", "good", "none"] }],
      say: `“When there is nothing in his cards, he needs something in his fingers,” says Sebald. So when the crumb is rolling, a small pair is enough to call. When it is not, believe him.`,
      z: `“Do I do that?” asks Kunibert. In front of him lie 9 small gray balls. “My father did that, too,” he says. “When the oven was cold.”
Then Vitus comes in with the mail. There is an envelope for Sebald, without a sender. In it is a pressed flower, and below it somebody has typed: [[Magnolia]]
Sebald turns it over twice. “I am 69,” he says. “Nobody has ever sent me flowers.” Then he wants to know who of us had that idea. Nobody did.` },
    { t: "The hem", fl: ["Yellow star-of-Bethlehem", "star", 6, .82, .2, "#d8c04a", "#b89a2e", 2], who: ["Wilhelmine", "Vitus", "Mirela"], hands: 12,
      a: `Wilhelmine has sewn at the opera for 40 years. “People think that I look at the cloth,” she says. “I look at how they breathe.” Her hands lie on the tablecloth. The tablecloth has a hem, and the hem is crooked. One can see that it bothers her.
“Do not count how often she does it,” says Sebald. “Count what she has when she does it, and what she has when she does not. The second part is what everybody forgets.”`,
      draw: [{ of: "Wilhelmine", pic: "hem", q: "touch the hem of the tablecloth", t: ["runs her thumb along the hem of the tablecloth", "smooths the hem with her thumb", "has the hem between 2 fingers"], is: "good", p: [.92, .2, .05], o: ["good", "air", "none"] }],
      say: `With a good hand she has time for the hem. “When everything fits, one looks at the seams,” says Sebald. So when her thumb is there, let go of everything that is only a pair.`,
      z: `She laughs when you tell her, and pulls her hand back. “In 40 years nobody has looked at me,” she says. “I was always on my knees.” Then she takes a needle out of her collar and sews the hem while the others are counting their chips.
The second envelope is lying next to the coffee machine. [[Yellow star-of-Bethlehem]] “Then it was not a mistake,” says Sebald. He holds the slip against the light. Every e stands a little too high, as if it wanted to see something.` },
    { t: "The levers", fl: ["Hyacinth", "spike", 26, 1, .5, "#7d78b8", "#5a5690", 2], who: ["Tarek", "Traugott", "Reinhild"], hands: 12,
      a: `Tarek sits 60 meters above the harbor all day and moves containers with 2 levers. Up there he hears nothing but himself, he says. At the table his hands push something back and forth that is not there. Left, right, and then down, very slowly.
“He is steering!” says Reinhild. “Now he is putting something down!” Everybody looks at his hands. Traugott has a theory. He had it before Tarek sat down.
“Careful,” says Sebald. “It is the first thing that you see. That does not mean that it says something.”`,
      draw: [{ of: "Tarek", pic: "levers", q: "push his levers", t: ["pushes a lever that is not there", "moves 2 levers in the air", "lets something down very slowly"], is: "none", p: [.5], o: ["air", "good", "none"] }],
      say: `He does it with aces, and he does it with nothing. “Some hands only talk to themselves,” says Sebald. So play as if you had not seen it. That is harder than it sounds.`,
      z: `“I do that?” asks Tarek. “All the time?” “Half of the time,” you say. He thinks about it. “At home, too,” he says then. “My wife says that I unload the baby.”
Sebald shows the hyacinth to Reinhild, who has the flower stand at the station. She does not even put on her glasses. “Not from me,” she says. “Nobody sells one single hyacinth. Somebody has picked that.”` },
    { t: "The ring", fl: ["Anemone", "star", 7, .8, .36, "#e3d9dc", "#8a8a4a", 3], who: ["Hadwig", "Oktavia", "Vitus"], hands: 13,
      a: `Hadwig is a surgeon. On her left hand there is a ring, and she turns it. Once around, and once around. She has been divorced for 9 years.
Next to her sits Oktavia, who tunes pianos. She cannot see. The cards have small dots in the corner, and she reads them with her thumb, and because of her everybody here says out loud which card comes.
“There is also something that somebody stops doing,” says Sebald. “That is harder to see. Nothing happens.”`,
      draw: [{ of: "Hadwig", pic: "ring", q: "turn her ring", t: ["turns the ring on her finger", "turns her ring, once around", "pushes the ring up and down"], is: "calm", p: [.9, 0, .05], o: ["air", "good", "calm", "none"] }],
      say: `When it gets serious, her hands are still. As long as the ring is turning, she has nothing special. When it stops, you should stop, too.`,
      z: `“It is the same in the operating room,” says Hadwig. “As long as I talk about my vacation, everything is fine.” She takes off the ring and puts it next to her cup. When she has gone, it is still lying there. Mirela puts it in the drawer with the lost keys.
“And Oktavia?” you ask later. “Do her hands do something?” “Oktavia!” calls Mirela from behind the counter. “My whole table trembles!” Sebald shakes his head. “The quietest hands in the city,” he says. “I have tried 3 times. There is nothing to draw.”` },
    { t: "Tock", fl: ["Narcissus", "star", 6, .84, .4, "#e9e2c6", "#d2912e", 2], who: ["Luitpold", "Reinhild", "Kunigunde"], hands: 13,
      a: `Luitpold sells things to people who did not want them. Chairs, stamps, once a lighthouse. He talks fast, and while he talks, his knuckle comes down on the table. Tock. After one evening Traugott had written down: tock means aces. After the next one he had written: tock means nothing.
“2 theories, and they contradict each other,” says Sebald. “Then it is mostly a third one. Do not only look at his cards. Look at what else is on the table.” Below the notes you see now how much was in the pot.`,
      draw: [{ of: "Luitpold", pic: "knock", q: "knock on the table", t: ["knocks on the table. Tock", "lets his knuckle fall on the table", "knocks once, as if something had been sold"], is: "pot", p: [.92, 0, .06], o: ["air", "good", "pot", "none"] }],
      say: `He knocks when it gets expensive. What he has in his hand is another matter. So the knock only tells you what you can count yourself. Go by his bets, and not by his knuckle.`,
      z: `“Going once, going twice,” says Luitpold and looks at his hand as if it owed him money. “38 years, and nobody has told me!” He wants to buy the sheet at once. Sebald does not sell. Luitpold goes up to 4 times his first offer before he notices that he is the only one who is bidding.
The narcissus of this week has lost a petal. Sebald glues it on again, with a brush that has 3 hairs.` },
    { t: "In between", fl: ["Dandelion", "star", 40, .62, .07, "#d9b23a", "#c49426", 4], who: ["Reinhild", "Traugott", "Oktavia"], hands: 14,
      a: `Behind Reinhild's ear there is always a flower. When it gets late, it is lying in front of her, and she pulls out the petals. One. And one more. “Only when I am thinking,” she says.
“She thinks with nothing, and she thinks with a lot,” says Traugott. “So it does not mean anything.”
“When do you have to think?” asks Sebald. Traugott opens his mouth and closes it again. That is an answer, too.`,
      draw: [{ of: "Reinhild", pic: "petal", q: "pull out a petal", t: ["pulls a petal out of her flower", "pulls out a petal and puts it down", "counts petals without a sound"], is: "some", p: [.92, 0, .07], o: ["air", "some", "good", "none"] }],
      say: `With nothing she does not have to think, and with a good hand she does not have to, either. The petals mean: something, but nothing good. So with a better pair you can bet again and again. She stays, because she wants to know.`,
      z: `“In between,” says Sebald. “There she is honest.” Reinhild sweeps the petals into her hand. “In between is where I live,” she says. “People who are sure go to the supermarket.”
In the envelope there is a dandelion with all of its yellow. “Now somebody is making fun of me,” says Sebald. Reinhild looks at it for a long time. “No,” she says. “Nobody presses a dandelion for fun. They stick to everything.” There is another postmark on the envelope than last week. And last week it was another one than the week before.` },

    /* ---------- Shadows ---------- */
    { t: "The other hand", fl: ["Sweet woodruff", "umbel", 9, .5, 3, "#e6e6da", "#7d9a5a", 5], who: ["Zacharias", "Vitus", "Mirela"], hands: 13,
      a: `Zacharias is a magician. At birthday parties he pulls coins out of ears, and at the table a coin walks over his fingers, from the first one to the last one and back. Everybody looks at it. He wants that.
“2 drawings tonight,” says Sebald. “With the right hand he shows you something. What is the left one doing?” The left one is not on the table. It is in the pocket of his jacket, or it has just been there.
“And do not be angry with the coin,” says Sebald. “It is only doing its job.”`,
      draw: [{ of: "Zacharias", pic: "coin", q: "let the coin walk", t: ["lets a coin walk over his fingers", "makes the coin disappear, and there it is again", "has the coin between 2 fingers"], is: "none", p: [.55], o: ["air", "good", "none"] },
        { of: "Zacharias", pic: "pocket", q: "put his left hand in his pocket", t: ["puts his left hand in his pocket", "looks for something in his left pocket", "has his left hand in his pocket"], is: "air", p: [.92, .15, .04], o: ["air", "good", "none"] }],
      say: `The coin is there so that you look at it. The other hand goes into the pocket when there is nothing to show. “The big gesture is for the audience,” says Sebald. “The small one is for himself.”`,
      z: `“Damn,” says Zacharias. He takes something out of his left pocket. It is a very small plush rabbit without ears. “From my first show,” he says. “I was 7. It was supposed to disappear, and I could not do it.”
Sebald only draws the edge of the pocket. He leaves out the rabbit. “That is nobody's business,” he says. The sweet woodruff in the envelope smells of hay, and by the end of the evening the whole sketchbook does.` },
    { t: "Clean hands", fl: ["Apple blossom", "star", 5, .78, .52, "#ecd3d6", "#b7a24a", 1], who: ["Jaromir", "Kunigunde", "Traugott"], hands: 12,
      a: `Jaromir was a pickpocket for 41 years. Kunigunde, who was a judge, nods to him. They know each other. “11 months,” she says. “You were strict, but fair,” says he.
Everybody has moved their wallet to the other side. Jaromir sees that, of course. He puts both hands flat on the table, where everybody can see them. “There,” he says. “Nothing.”
Sebald smiles. “I have seen that in court,” he says. “Very often. Find out when.”`,
      draw: [{ of: "Jaromir", pic: "flat", q: "put both hands flat on the table", t: ["puts both hands flat on the table", "shows everybody his empty hands", "lays his hands down very neatly"], is: "air", p: [.92, .2, .05], o: ["air", "good", "lost", "none"] }],
      say: `Whoever shows you clean hands wants you to look at them. He does it when his cards are nothing, and he even says so: there, nothing. So call him. He will not be angry.`,
      z: `“There, nothing,” says Jaromir. “I said it every time, and nobody believed me.” At the door he gives Traugott his watch back. Nobody has noticed that it was gone, and Traugott least of all.
Sebald shows him the apple blossom. “You know people who do not want to be seen,” he says. Jaromir looks at it for a long time without touching it. “Somebody who does not want to be seen does not write,” he says. “This is somebody who hopes that you will look.”` },
    { t: "Gloves", fl: ["Rhododendron", "umbel", 7, 1, 5, "#b06a92", "#6b8a4a", 1], who: ["Dilara", "Vitus", "Reinhild"], hands: 14,
      a: `Dilara keeps goal. When she sits down, she pulls at the fingers of both hands, one after the other, as if she were putting on gloves. “She has a good hand,” whispers Vitus the first time. The second time she has a 7 and a 2, and he is confused.
“You are only looking at her cards,” says Sebald. “But people carry other things around with them, too.” Below the notes there is a new line. It says whether she had lost chips in the hand before.`,
      draw: [{ of: "Dilara", pic: "gloves", q: "pull at her fingers", t: ["pulls at her fingers, one after the other", "puts on gloves that are not there", "claps her hands together once"], is: "lost", p: [.93, 0, .07], o: ["air", "good", "lost", "none"] }],
      say: `She does it after she has lost something, and it has nothing to do with her new cards. “She is putting the last hand away,” says Sebald. After that she plays as well as before. So do not bet on it that she is angry.`,
      z: `“My first coach taught me that,” says Dilara. “The ball is in. You get it out of the net, you pull on your gloves, and it is 0 to 0. In your head, I mean.” She looks at her crooked fingers. “I also do it when I have burned the rice.”
Sebald takes longer with these hands than usual. “They are all looking in different directions,” he says. From him that is praise.` },
    { t: "Shorthand", fl: ["Elderflower", "umbel", 40, .16, 5, "#e8e3cc", "#7d9a5a", 1], who: ["Edeltraud", "Kunigunde", "Traugott"], hands: 14,
      a: `For 31 years Edeltraud wrote down what was said in court, as fast as people talk. She sat next to Sebald. He drew, she wrote, and in the breaks they shared an apple. They have not seen each other for 7 years.
Her finger is still writing, small and quick, at the edge of the table. “I cannot even hear the weather report without taking it down,” she says.
“She did not write down everything,” says Sebald. “Only what counted.”`,
      draw: [{ of: "Edeltraud", pic: "write", q: "write on the table", t: ["writes something on the tablecloth with one finger", "takes something down, very small and quick", "writes a line that nobody can read"], is: "late", p: [.92, 0, .06], o: ["good", "pot", "late", "none"] }],
      say: `When the 4th card is there, she begins to write. Everything before that was small talk. It says nothing about her cards. But she is right: from the 4th card on the bets get big, and so do the mistakes.`,
      z: `“What have you written down?” you ask her. She looks at the tablecloth. “The 8 of clubs. The accused looks at the ceiling.” Everybody looks at Traugott.
She also reads the slip from the envelope. [[Elderflower]] “An old machine,” she says. “Nobody at the court had an e like that. And look: nothing is crossed out. On none of them. Either somebody never makes a mistake, or they do not see it.”` },
    { t: "The rope", fl: ["Ox-eye daisy", "star", 21, .82, .13, "#ece9df", "#d2a52e", 5], who: ["Engelbert", "Mirela", "Vitus"], hands: 13,
      a: `In the church behind the station the bells are rung by hand, and the hands belong to Engelbert. The big rope lifts him off the floor, he says, and he weighs 94 kilos. When he was small, he thought that he was the one who made the time.
Now his hand closes around something in the air and pulls it down. Once. Then it is open again.
“I believe he has aces,” says Vitus. “You always believe that somebody has aces,” says Mirela.`,
      draw: [{ of: "Engelbert", pic: "rope", q: "pull at his rope", t: ["pulls at a rope that nobody sees", "closes his hand and pulls it down", "pulls once and lets go slowly"], is: "act", p: [.93, 0, .05], o: ["air", "good", "act", "none"] }],
      say: `He pulls when he bets or raises. When he only calls, the rope hangs still. So it tells you nothing that his chips have not told you already. “A drawing can also be true and useless,” says Sebald.`,
      z: `“When I ring, everybody hears it,” says Engelbert. “When I do not ring, nobody notices. That is the harder part.” He sits there for a while and listens to the trains. He can tell from the sound of the rails that it is going to rain.
On his way out he looks at the daisy. “Those grow on the slope behind the music school,” he says. “And in 100 other places.”` },
    { t: "A bee", fl: ["Nigella", "star", 9, .7, .34, "#8fa6cf", "#5f7a4a", 6], who: ["Alwine", "Oktavia", "Reinhild"], rig: "Alwine", hands: 14,
      a: `Alwine has brought honey for everybody. Everything about her is slow. Only sometimes her hand stays in the air, above the cup or above the chips, and does not go on.
“Is she waiting for something?” asks Reinhild. “A bee has landed,” says Alwine. “Then you hold still until it knows what it wants.”
There is one more line on the sheet tonight. It is for hands that are nothing yet and could still become something: one more card, and it is a flush or a straight.`,
      draw: [{ of: "Alwine", pic: "bee", q: "keep her hand in the air", t: ["keeps her hand in the air for a moment", "stops above her cup and waits", "holds her hand as if a bee had landed on it"], is: "draw", p: [.95, 0, .05], o: ["air", "some", "good", "draw"] }],
      say: `The hand in the air means: one card is missing. Then make it expensive before that card comes. And if it does not come, she has nothing.`,
      z: `“It flies away by itself,” says Alwine. “You must not help it.” Oktavia asks if she may hold one of the jars. She taps against the glass with her fingernail, at the top, in the middle, at the bottom. “Linden,” she says. “No. Acacia.” It is acacia. Nobody knows how one can hear that.
Sebald puts the nigella under the lamp. 5 thin lines go right across the petals, one below the other. “Ruled paper,” says Traugott at once. “A school. An office. A customs form.” Sebald counts them again. 5.` },

    /* ---------- Movement ---------- */
    { t: "Hand 8", fl: ["Lupin", "spike", 34, 1.1, .42, "#8a6aa8", "#5d4a86", 6], who: ["Traugott", "Mirela", "Vitus"], play: { Traugott: "lag" }, hands: 16,
      a: `For 40 years Traugott looked into other people's suitcases. “You do not find it by looking for it,” he says. “You look at the person, and then you know where it is.” He has been here every Thursday. He knows how Sebald works, and he knows what you do. Tonight he has put on his old uniform jacket.
When he plays, his thumb runs along the edge of the table. “He knows that we are looking,” says Sebald. “So when you are sure, look once more.”`,
      draw: [{ of: "Traugott", pic: "edge", q: "run his thumb along the edge", t: ["runs his thumb along the edge of the table", "feels along the edge, as if something were behind it", "follows the edge with his thumb"], is: "flip", turn: 8, p: [.95, .15, .04], o: ["air", "good", "flip", "none"] }],
      say: `First the thumb meant nothing. Then he noticed that you believed it, and he turned it around: from now on it means a good hand. “A gesture that somebody knows about is not a gesture any more,” says Sebald. “It is a sentence.”`,
      z: `Traugott is very pleased with himself. “Hand 8,” he says. “That is when I saw you looking.” He drinks his tea standing up. He also stands up whenever Sebald comes back from the counter, and he carries his board for him when it rains. You make a small note of that.
“Do you have a typewriter?” you ask him. “Of course,” says Traugott. “At home. For complaints.”` },
    { t: "44 shoes", fl: ["Yarrow", "umbel", 34, .2, 6, "#e3dfd2", "#7f9468", 7], who: ["Oleg", "Mirela", "Reinhild"], hands: 14,
      a: `Oleg has the biggest hands that Sebald has ever drawn. In winter he wins at arm wrestling. The rest of the time he works in a kindergarten and ties 44 shoes a day. He can do it in the dark, he says, and with a child on his back.
At the table his fingers tie a bow in the air, very small and very exact. “That must be something good,” says Reinhild. “Nobody ties a bow when they are unhappy.”
That is not a bad thought. Whether it is right is on the sheet.`,
      draw: [{ of: "Oleg", pic: "bow", q: "tie a bow in the air", t: ["ties a bow in the air", "ties something very small, and it holds", "pulls a bow tight that nobody sees"], is: "won", p: [.93, 0, .06], o: ["good", "some", "won", "none"] }],
      say: `He ties a bow when he has just won something. It belongs to the last hand and not to this one. “Some gestures come late,” says Sebald. “Like thunder.” So do not be afraid of the bow.`,
      z: `“When a shoe is done, I give it a pat,” says Oleg. “I did not know that I do it here, too.” He shows us how one holds the other hand at a tournament: not hard, only awake.
Sebald has to glue a second sheet to the first one. The thumb did not fit on it.` },
    { t: "51 years", fl: ["Queen Anne's lace", "umbel", 60, .13, 7, "#e9e6da", "#7f9468", 7], who: ["Friedemann", "Clothilde", "Mirela"], hands: 15,
      a: `Friedemann and Clothilde have been married for 51 years. They share a pair of glasses, a newspaper and a piece of cake, and they finish each other's sentences, mostly in the wrong way. They also share a gesture: both of them stroke the handle of the cup with one finger.
“Then it means the same,” says Vitus.
“Ask them what they mean by soon,” says Mirela. “He means in 5 minutes. She means that it was his turn yesterday.”`,
      draw: [{ of: "Friedemann", pic: "handle", q: "stroke the handle of his cup", t: ["strokes the handle of his cup", "goes around the handle with one finger"], is: "air", p: [.93, .18, .04], o: ["air", "good", "none"] },
        { of: "Clothilde", pic: "handle", q: "stroke the handle of her cup", t: ["strokes the handle of her cup", "goes around the handle with one finger"], is: "good", p: [.93, .18, .04], o: ["air", "good", "none"] }],
      say: `The same gesture, and it means the opposite. He does it with nothing, she does it with a good hand. “Everybody has their own dictionary,” says Sebald. “You cannot look up one person in the book of another.”`,
      z: `“You do that?” Clothilde asks her husband. “You do that!” says Friedemann. They have it from each other, and they do not know any more who had it first.
They leave at 10, because of the stairs. He helps her into her coat, and she puts his collar straight. Sebald looks after them until the door has closed. Only then does he open the envelope of this week. He says that he has waited because of the light.` },
    { t: "Wax", fl: ["Ursinia", "star", 17, .76, .17, "#d98a3a", "#5a3a24", 6], who: ["Dietlinde", "Kunigunde", "Vitus"], play: { Dietlinde: "station" }, hands: 15,
      a: `Dietlinde makes bowls, and there is clay under her nails that does not come out any more. In front of her stands a candle that has burned down, and now and then she presses her thumb into the soft wax.
“Good wax, good hand?” asks Vitus. “Wait,” says Sebald. “A bowl is made on a wheel. There you have to know where you are sitting.” Below the notes there is something new: whether she was the last one to speak after the flop.`,
      draw: [{ of: "Dietlinde", pic: "wax", q: "press her thumb into the wax", t: ["presses her thumb into the wax", "leaves a print in the soft wax", "turns the candle and presses her thumb into it"], is: "last", p: [.93, 0, .06], o: ["air", "good", "last", "none"] }],
      say: `She presses her thumb into the wax when she is the last one to speak, and her cards do not matter. It is a good moment for her, and she feels it. “It is one for you, too,” says Sebald. “Whoever speaks last has seen all the others.”`,
      z: `Dietlinde takes the wax home with her. 3 weeks later a parcel comes for the café: 6 small bowls, and each of them has the print of a thumb, exactly where one holds it.
[[Ursinia]] Sebald has to look that up. It is orange, it comes from South Africa, and it grows in gardens and not by the road. “So this person also goes into gardens,” says Traugott. “At the border I would have noticed that.”` },
    { t: "The teaspoon", fl: ["Iceland poppy", "star", 4, .8, .92, "#d97a3a", "#c9b23a", 8], who: ["Baltasar", "Oktavia", "Mirela"], hands: 14,
      a: `Baltasar is 80 and conducted for 55 years. Nobody gives him a baton any more, so he takes a teaspoon. “An orchestra does not play what the hand shows,” he says. “It plays what the hand believes.” Oktavia smiles. She cannot see the spoon, but she hears it go through the air.
“2 drawings,” says Sebald. “The spoon is always the same. What it does is not.”`,
      draw: [{ of: "Baltasar", pic: "quick", q: "beat time, quick and small", t: ["beats time with the spoon, quick and small", "lets the spoon hop, very fast"], is: "air", p: [.92, .18, .04], o: ["air", "good", "pot", "none"] },
        { of: "Baltasar", pic: "slow", q: "draw a slow, wide arc", t: ["draws a slow, wide arc with the spoon", "lifts the spoon slowly and lets it sink"], is: "good", p: [.92, .18, .04], o: ["air", "good", "pot", "none"] }],
      say: `Quick and small: nothing. Slow and wide: a good hand. That is true for people without a spoon, too. In a study people who only saw the arms of poker players guessed their hands better than people who saw their faces. Calm arms had the good hands.`,
      z: `“In the slow movement I could never lie,” says Baltasar. He gives the spoon back to Mirela. It is a little bent at the neck.
Oktavia asks him about a concert 30 years ago, in winter, with the old grand piano. “It was out of tune,” he says. “In the high notes. Nobody noticed.” “I noticed,” says Oktavia. “The next morning I tuned it.” He takes her hand and kisses it. Sebald is looking for something in his coat just then. It takes him quite a while.` },
    { t: "The 42 from the coast", fl: ["Evening primrose", "star", 4, .82, .86, "#dcc650", "#a8963a", 2], who: ["Kreszenz", "Traugott", "Mirela"], hands: 14, train: .42,
      a: `Kreszenz drives freight trains at night. When the cups ring, nobody here looks up any more, except for her. “Coal, empty,” she says. Or: “The 42 from the coast. It has a flat wheel.”
Then her hand closes around the edge of the table and opens again. “It looks like fear,” says Traugott. “That is good for us.”
There is a new line below the notes tonight. It is for the trains.`,
      draw: [{ of: "Kreszenz", pic: "hold", q: "hold on to the table", t: ["holds on to the table", "closes her hand around the edge of the table", "has the edge of the table in her hand for a moment"], is: "train", p: [.95, 0, .05], o: ["air", "good", "train", "none"] }],
      say: `It is not fear, and it is not about the cards. She is braking. When a train goes over the arches, her hand brakes with it. Play as if it were not there.`,
      z: `“You never get that out of your hand,” says Kreszenz. “I once braked in the cinema.”
She knows the evening primrose. It grows on the slope next to the tracks, near kilometer 3. “There was somebody,” she says. “3 weeks ago, in the evening. They went along the fence, very slowly, with one hand on the wire. And then they bent down to every flower, as if they were reading it.” “A man or a woman?” asks Sebald. “At 60 kilometers an hour,” says Kreszenz, “you do not see that.”` },

    /* ---------- Side by side ---------- */
    { t: "The neighbor", fl: ["Thistle", "head", 30, 1, .5, "#9a5f9c", "#6f8260", 9], who: ["Elfriede", "Traugott", "Mirela"], play: { Traugott: "lag" }, hands: 15,
      a: `Elfriede is a night nurse, and tonight she sits next to Traugott. He holds his cards in front of his chest like a passport, and a little too far over to her side. She tries not to look. She is a decent person. But she has eyes.
And then her hand goes to the watch that nurses wear on their chest, and holds it.
“Her own cards do not explain that,” says Sebald after a while. “Then ask yourself whose cards do.” On the sheet you see both tonight: what she had, and what he had.`,
      draw: [{ of: "Elfriede", pic: "watch", q: "hold her watch", t: ["holds the watch on her chest", "puts her hand on her watch", "looks at the ceiling and holds her watch"], is: "eye:Traugott", p: [.94, .18, .04], o: ["air", "good", "eye:Traugott", "none"] }],
      say: `She holds her watch when Traugott has a good hand. She cannot help it, she feels sorry for us. So look at her before you answer him.`,
      z: `“I did not say one word!” says Elfriede. She is red up to her ears. “You are the most honest person in this room,” says Sebald. Traugott says nothing. He is holding his cards very close to his jacket now. That is one evening too late.
The thistle has torn the envelope. Vitus has put it in a bag, and he is proud of that. He has a plaster on his thumb.` },
    { t: "The other party", fl: ["Water lily", "star", 22, .86, .24, "#e8dfdf", "#d2a94a", 10], who: ["Berthold", "Kunigunde", "Vitus", "Mirela"], hands: 14,
      a: `Berthold is a lawyer. In Kunigunde's court he won 130 times and lost 112 times. He knows both numbers. She only knows that he always talked too long.
At the table they are very polite. He pushes one chip forward by the width of a finger, and pulls it back again. He used to do that with his files.
“It is not his cards,” says Kunigunde without looking up. “I know what it is. But I may not say it. I am not neutral in this case.”`,
      draw: [{ of: "Berthold", pic: "chip", q: "push a chip back and forth", t: ["pushes a chip forward and pulls it back", "moves one chip back and forth", "puts one chip exactly in line"], is: "with:Kunigunde", p: [.94, 0, .05], o: ["air", "good", "me", "with:Kunigunde"] }],
      say: `He does it as long as Kunigunde is still in the hand. He is not playing against us, he is playing against her. What he has, you will not learn from that chip.`,
      z: `“Objection,” says Berthold. “Overruled,” says Kunigunde. For a moment both of them look 20 years younger. Later they share a taxi. They live in the same street and have never noticed it.
“How does one press a water lily?” asks Mirela. It has come in a very big envelope, and it is as flat as a plate. “With a very heavy book,” says Sebald, “and with patience.”` },
    { t: "The left side", fl: ["Heather", "spike", 40, .7, .24, "#a8709a", "#7a5a72", 11], who: ["Rahel", "Oktavia", "Luitpold"], hands: 14,
      a: `Rahel cuts hair at the station. When you came in, she looked at you once, and then at your ears. “Who does that for you?” she asked. You did not know what to say.
At the table 2 of her fingers open and close like a pair of scissors. “Does she cut when she has something?” asks Luitpold. “Or when she has nothing?”
Sebald looks at Rahel, then at you, and he is having a good time. “Look at the sheet,” he says. “Then tell me.” Below the notes it says whether you were still in the hand.`,
      draw: [{ of: "Rahel", pic: "scissors", q: "cut with 2 fingers", t: ["cuts something in the air with 2 fingers", "opens and closes 2 fingers", "measures something with 2 fingers"], is: "me", p: [.94, 0, .05], o: ["air", "good", "me", "pot"] }],
      say: `She does it when you are still in the hand. It is not about the cards. It is about your hair. So you do not learn anything about her, but something about yourself: they see you, too.`,
      z: `“Only the left side,” says Rahel. “It has been bothering me since 8 o'clock.” After the game you sit next to the coffee machine with a napkin around your neck, and she takes off 2 centimeters. Oktavia listens. “Better,” she says. Nobody laughs, because it is true.
“It is a strange thing to be looked at,” says Sebald. He has his back to you when he says it.` },
    { t: "3 at once", fl: ["Echinacea", "star", 15, .84, .17, "#b9708f", "#8a4a2a", 12], who: ["Gebhard", "Irmtraud", "Lucjan"], hands: 21, one: 1,
      a: `The trains are not running, so there are 3 new people tonight. Gebhard is a butcher, Irmtraud works at the tax office, and Lucjan draws on skin. “A colleague,” says Sebald and moves over a little.
All 3 of them do something. Gebhard wipes his hands on an apron that he is not wearing. Irmtraud pushes her chips into rows. Lucjan rubs his thumb.
“You cannot look at 3 people at the same time,” says Sebald. “Nobody can. So before every hand you say whom you are looking at. The others you will miss.”`,
      draw: [{ of: "Gebhard", pic: "apron", q: "wipe his hands", t: ["wipes his hands on an apron that is not there", "wipes his hands, first one and then the other"], is: "air", p: [.95, .15, .03], o: ["air", "good", "none"] },
        { of: "Irmtraud", pic: "rows", q: "put her chips in rows", t: ["pushes her chips into rows of 5", "puts her chips in order"], is: "good", p: [.95, .15, .03], o: ["air", "good", "none"] },
        { of: "Lucjan", pic: "thumb", q: "rub his thumb", t: ["rubs his thumb", "presses his thumb with the other hand"], is: "none", p: [.5], o: ["air", "good", "none"] }],
      say: `Gebhard wipes his hands when he has nothing. Irmtraud makes rows when everything is in order. And Lucjan's thumb simply hurts. “3 people, 3 languages,” says Sebald, “and one evening.”`,
      z: `The trains run again at half past 11. Lucjan stays a little longer and looks at the sketchbook, from the first sheet to the last. “What do you do when somebody trembles?” he asks. “I wait,” says Sebald. “And you?” “I talk about football.”
He looks at the flowers, too. “They are all lying the same way,” he says. “The stem exactly in the middle. Whoever did that did it with their fingers. With your eyes you would turn them until they look nice.”` },
    { t: "Another language", fl: ["Nasturtium", "star", 5, .84, .56, "#d9742e", "#8f3a1e", 10], who: ["Josepha", "Vitus", "Oktavia"], hands: 14,
      a: `Josepha is deaf and teaches sign language. She has brought a notepad for us. HELLO, it says on the first page. WHO IS THE ONE WHO STARES? Sebald puts down his charcoal and bows.
While she plays, her hands say something, small and low above the table. It is not for us. She is talking to herself, the way other people mumble, and she thinks that nobody here understands it.
“That is not a gesture,” says Sebald. “That is a language, and I have never learned it.” 2 of her signs come again and again.`,
      draw: [{ of: "Josepha", pic: "open", q: "open her closed hand", t: ["opens her closed hand, and it is empty", "lets her fingers open, as if something fell out"], is: "air", p: [.93, .15, .04], o: ["air", "good", "none"] },
        { of: "Josepha", pic: "chin", q: "move her hand down from her chin", t: ["moves her flat hand down from her chin", "touches her chin, and her hand goes forward"], is: "good", p: [.93, .15, .04], o: ["air", "good", "none"] }],
      say: `The hand that opens: nothing. The hand that comes from the chin: thank you. She has said exactly what she had, every time. “It was not hidden,” says Sebald. “We were only too lazy to learn it.”`,
      z: `Josepha laughs without a sound and writes: 2 YEARS IN ANOTHER CAFÉ, AND NOBODY NOTICED. Then she shows us 3 signs: coffee, train and beautiful.
Oktavia wants to know how they go. So Josepha takes Oktavia's hands and puts them into the right shape, one finger after the other. Somebody who cannot hear shows somebody who cannot see what beautiful looks like.
Nobody says anything. Then a train goes over the arches.` },
    { t: "Both gloves", fl: ["Yellow toadflax", "spike", 18, .8, .4, "#dcc85a", "#c98a2e", 11], who: ["Heribert", "Kunigunde", "Mirela"], hands: 17,
      a: `Heribert repairs watches, and he does it in thin white gloves. He also plays in them. Sometimes he takes off one. Sometimes he takes off both.
“One glove is half as much as 2 gloves,” says Traugott, who is only watching. “So it means half as much.”
“For a watchmaker there is no half,” says Sebald. “It runs or it does not run. Make 2 drawings of it.”`,
      draw: [{ of: "Heribert", pic: "glove1", q: "take off only one glove", t: ["takes off one glove", "pulls at one glove until it is off"], is: "none", p: [.5], o: ["air", "good", "none"], only: 1 },
        { of: "Heribert", pic: "glove2", q: "take off both gloves", t: ["takes off both gloves", "takes off one glove and then the other"], is: "air", p: [.9, .1, .03], o: ["air", "good", "none"] }],
      say: `One glove means that his hand is warm. Both gloves mean that he has given this one up: he has nothing. “You only had to keep them apart,” says Sebald. “Together they made no sense.”`,
      z: `“When both are off, I am not working any more,” says Heribert. “Then I am only looking.” He puts the glass into his eye and bends over the slip. [[Yellow toadflax]]
“The e is bent,” he says. “The machine has fallen down once. Somebody bent it back by hand, and very well. But without looking. With the eye one sees that it stands too high. With the finger one does not feel it.”
Traugott says that there is nothing wrong with his e. Nobody has asked him.` },

    /* ---------- Against the light ---------- */
    { t: "No charcoal", fl: ["Orpine", "umbel", 40, .2, 6, "#b8748a", "#7a9470", 10], who: ["Notburga", "Reinhild", "Traugott"], hands: 11, dark: 1,
      a: `Sebald has left his charcoal on the train. He looks in all of his pockets, and then he sits there and does not know where to put his fingers. “Then you have to keep it in your head tonight,” he says. “There is no sheet. I will draw it at home, when you have told me what to draw.”
Notburga blows glass. At the table she blows on her fingertips, as if they were hot. Maybe they are.
“Remember 2 things,” says Sebald. “What did she have when she blew? And what did she have when she did not?”`,
      draw: [{ of: "Notburga", pic: "blow", q: "blow on her fingertips", t: ["blows on her fingertips", "blows on her hand, very lightly"], is: "good", p: [.96, .12, .03], o: ["air", "good", "calm", "none"] }],
      say: `She blows on her fingers when the hand is hot. “So it works without paper,” says Sebald. He almost looks a little hurt.`,
      z: `Notburga has brought a vase for the flowers. But the flowers are flat. So there is only water in it now, and when a train comes, the water draws circles.
Sebald keeps the envelopes in a cigar box, all of them in the right order. He has bought a lamp for it. “For the drawings,” he says, when Mirela looks at the lamp. The drawings are lying on the other table.` },
    { t: "7 hands", fl: ["Ulex", "spike", 14, .7, .5, "#d9b83a", "#6b7f4a", 13], who: ["Meinrad", "Mirela", "Vitus"], hands: 7,
      a: `Meinrad sells brushes, and his train leaves in 40 minutes. He puts his suitcase under the table and keeps his coat on. “7 hands,” he says. “Then I have to go.”
Sebald draws faster than ever. “You will not see much of him,” he says to you. “So be careful. The less you have seen, the clearer it has to be.”
Meinrad's hand goes over his bald head, from the front to the back. He has a brush for everything, only not for that.`,
      draw: [{ of: "Meinrad", pic: "head", q: "stroke his bald head", t: ["strokes his bald head", "runs his hand over his head, from front to back"], is: "air", p: [.98, .08, .02], o: ["air", "good", "none"] }],
      say: `The hand on his head means that there is nothing. You had only a few notes, but all of them pointed in the same direction. That is worth more than 20 that do not.`,
      z: `His train leaves at 9:12. He has forgotten his hat, and nobody knew that he had one. Mirela hangs it on the hook by the door. People who sell something always come by again.
[[Ulex]] “What is that supposed to be?” asks Sebald. Reinhild looks at the small yellow flower. “Gorse,” she says. “The whole world says gorse. Only a botanist says ulex.” “Or somebody who needs a U,” says Edeltraud, who has come by for tea. Everybody laughs.` },
    { t: "3 roles", fl: ["Lavatera", "star", 5, .88, .7, "#c987a6", "#8f5a72", 10], who: ["Malwine", "Kunigunde", "Vitus"], hands: 17,
      a: `Malwine has died on stage more than 900 times. “Mostly of love,” she says, “and once because the scenery fell down.” When she plays, she lays her hand on her heart. When she plays, she also lays the back of her hand on her forehead. The people at the counter have stopped talking.
“3 drawings,” says Sebald. “2 of them are very beautiful.” The third one is a fingernail that scratches at the tablecloth.`,
      draw: [{ of: "Malwine", pic: "heart", q: "lay her hand on her heart", t: ["lays her hand on her heart", "has her hand on her heart"], is: "none", p: [.5], o: ["air", "good", "none"] },
        { of: "Malwine", pic: "forehead", q: "touch her forehead", t: ["lays the back of her hand on her forehead", "touches her forehead and closes her eyes"], is: "none", p: [.5], o: ["air", "good", "none"] },
        { of: "Malwine", pic: "nail", q: "scratch at the tablecloth", t: ["scratches at the tablecloth with one fingernail", "scratches a small line into the tablecloth"], is: "good", p: [.93, .15, .04], o: ["air", "good", "none"] }],
      say: `The heart is theatre, and so is the forehead. But one fingernail scratches at the tablecloth when she has a good hand, and she has never noticed it. “The smallest role,” says Sebald, “and the only one that was never rehearsed.”`,
      z: `“A fingernail!” says Malwine. “50 years on the stage, and I am betrayed by a fingernail.” She is not angry. She has him show her the sheet 3 times.
“And you get flowers?” she asks Sebald. “Every Thursday? My dear, I got flowers for 50 years. The big ones came from people who wanted something. The small ones came from people who had listened.”` },
    { t: "Page 14", fl: ["Obedient plant", "spike", 24, 1, .42, "#c08fb4", "#8f5f86", 2], who: ["Sigismund", "Reinhild", "Dilara"], hands: 14,
      a: `Sigismund has read a book about how to see through people at the card table. He has it with him, and there are yellow notes in it. “Whoever is weak acts strong,” he says, “and whoever is strong acts weak. Page 14.”
So he sighs, and then he sits up straight, and he does both of them very thoroughly.
“The book is right,” says Sebald. “It is an old one and a good one. It only does not say what happens when somebody has read it.”`,
      draw: [{ of: "Sigismund", pic: "sigh", q: "sigh", t: ["sighs so that everybody hears it", "lets his shoulders drop and sighs"], is: "air", p: [.93, .18, .04], o: ["air", "good", "none"] },
        { of: "Sigismund", pic: "upright", q: "sit up straight", t: ["sits up very straight", "pushes his shoulders back"], is: "good", p: [.93, .18, .04], o: ["air", "good", "none"] }],
      say: `He has turned the trick around once more, and now it is simply the truth: he sighs with a bad hand and sits up with a good one. “So much work,” says Sebald, “just to be honest.” Trust your own sheet more than any rule.`,
      z: `“On page 14 it was the other way around,” says Sigismund. He writes that on a yellow note. Dilara asks if the book also says something about penalty kicks. It does not.
Sebald draws the hands, and between them he draws the book. If you look closely, it is upside down.` },
    { t: "19 districts", fl: ["Oxtongue", "star", 26, .6, .11, "#d9b63a", "#b98a26", 4], who: ["Vitus", "Kunigunde", "Mirela"], hands: 14,
      a: `Vitus has brought 28 envelopes to Sebald, and he has written down every postmark. “28 letters,” he says, “and 19 different districts. Whoever that is gets around. A doctor. A chimney sweep. Or somebody who does it on purpose.”
Then he sits down to play, and his hand goes to his shoulder, where the strap of the bag is in the daytime.
“Now you, too,” says Sebald. But he takes a new sheet.`,
      draw: [{ of: "Vitus", pic: "strap", q: "hold the strap of his bag", t: ["feels for the strap on his shoulder", "pulls a strap tight that is not there", "has his hand on his shoulder"], is: "many", p: [.94, 0, .05], o: ["air", "good", "many", "none"] }],
      say: `He holds on to his strap when more than one person is still against him. “I can talk to one dog,” says Vitus. “With 2 it gets difficult.” It says nothing about his cards. But he is right: against 2 people you need a better hand.`,
      z: `He has marked the postmarks on a map of the city. It looks like a handful of thrown peas. “Somebody who goes everywhere,” says Vitus. “Into villas and into back yards. Number 23 was posted next to the prison.”
Kunigunde puts her cup down. “In the prison there is a chapel,” she says, “with a harmonium. I collected the money for it.” Then somebody orders cake, and she does not come back to it. But for the rest of the evening she looks very content.` },
    { t: "Seen already", fl: ["Knapweed", "head", 34, .8, .32, "#8f6fae", "#6a5a3a", 7], who: ["Kunibert", "Dilara", "Hadwig"], hands: 16,
      a: `3 people have come back because they want to see their sheet, and Sebald lets them look. That was a mistake. “I roll crumbs?” says Kunibert. “I pull at my fingers?” says Dilara. Hadwig gets her ring out of the drawer with the lost keys.
Then they sit down to play, and everything is as it was: the crumb, the fingers, the ring. Only that it does not mean the same any more.
“Forget what you know about them,” says Sebald. “Or no. Do not forget it. But look again.”`,
      draw: [{ of: "Kunibert", pic: "crumb", q: "roll a crumb now", t: ["rolls a crumb between 2 fingers", "has a crumb between his fingers again"], is: "good", p: [.94, .15, .04], o: ["air", "good", "none"] },
        { of: "Dilara", pic: "gloves", q: "pull at her fingers now", t: ["pulls at her fingers, one after the other", "puts on gloves that are not there"], is: "air", p: [.94, .15, .04], o: ["air", "good", "lost", "none"] },
        { of: "Hadwig", pic: "ring", q: "turn her ring now", t: ["turns the ring on her finger", "turns her ring, once around"], is: "none", p: [.55], o: ["air", "good", "calm", "none"] }],
      say: `Kunibert rolls the crumb for a good hand now. Dilara pulls at her fingers when she has nothing. And Hadwig only turns the ring because she is glad to have it back. “A sheet is from one evening,” says Sebald. “People are not.”`,
      z: `Hadwig takes the ring along. She does not put it on, she puts it in her purse. Dilara gets the rest of the roll.
“And what do your hands do when nobody is looking?” Kunibert asks Sebald. “They draw,” says Sebald. “And when they are not drawing?” Sebald thinks about it for quite a long time. “I do not know,” he says. “I am never there.”` },

    /* ---------- The mirror ---------- */
    { t: "The other side", fl: ["Aster", "star", 30, .78, .09, "#8a7cc0", "#d2a94a", 6], who: ["Kunigunde", "Traugott", "Vitus"], hands: 14, mirror: "hide", by: "Kunigunde",
      a: `“Fair is fair,” says Kunigunde. “30 sheets about other people. Tonight we draw you.” She has taken the board from Sebald's knees. He does not know what to do with his hands.
So now somebody is looking at how you put your chips down: softly, with a clack, or one by one. You can choose it every time. After the hand the cards are turned over, yours, too, and Kunigunde makes a note.
“I have seen to it that you get cards you can play,” she says. “A witness who always folds is no use to me.” After 14 hands she wants to say what your hands mean. Do not let it come to that.`,
      say: `“The witness gives nothing away,” says Kunigunde. The trick is not to do nothing. The trick is to do everything with everything: the clack with aces and with nothing, and the soft one, too.`,
      z: `Sebald gets his board back and looks at the sheet for a long time. There you are: 3 kinds of notes, all mixed up, and no tune in it. “Mostly people try to hold still for me,” he says. “Holding still is the loudest thing of all.”
There is an aster in the envelope. It has turned cold. Mirela has lit the stove, and the first guests are keeping their coats on.` },
    { t: "3 truths", fl: ["Tansy", "umbel", 14, .34, 6, "#d2b03a", "#7f9468", 7], who: ["Traugott", "Vitus", "Reinhild"], hands: 18, mirror: "lie", by: "Jaromir",
      a: `“Not being seen is the first half,” says Jaromir, who has come in because it is raining. “The second half is that they see what they are supposed to see.” He takes a sugar cube and shows you his empty hands. The sugar cube is in Traugott's breast pocket.
“3 times the truth,” he says, “always with the same movement. Then one lie. Never the other way around.”
After every hand the cards are turned over, and all of them remember how you put your chips down. Teach them something. Then use it. Jaromir deals tonight. You get good cards more often than you should, and you do not ask.`,
      say: `They believed your hand because it had told the truth for so long. “That is all there is to it,” says Jaromir. “But it is expensive. One lie costs 3 truths.”`,
      z: `“And did you never have a bad conscience?” Vitus asks him. “Always,” says Jaromir. “That was the expensive part.” He puts something on the table: an old brown wallet, with a photo of 2 children in it. “From a tram, a long time ago,” he says. “I have been looking for him for years. I only have the first name.”
Vitus looks at the photo. He has been bringing the mail to this quarter for 12 years. “I know him,” he says.` },
    { t: "The quietest hands", fl: ["Toad lily", "star", 6, .72, .24, "#c9b0c9", "#7a3f7a", 1], who: ["Oktavia", "Mirela", "Reinhild"], play: { Oktavia: "station" }, hands: 16, here: [[1, 3], [8, 10], [14, 15]],
      a: `“4 times now,” says Sebald. “I sit down across from Oktavia, and there is nothing. Her hands lie there like 2 gloves.” Mirela puts down a cup, a little too hard. “Nothing?” she says. “I have to hold on to the sugar bowl when she is here!” They look at each other as if one of them were lying.
The stove in the kitchen is smoking tonight, and Sebald knows something about stoves. So he comes and goes. “Look for me when I am not there,” he says. Below the notes it says when he was at the table.`,
      draw: [{ of: "Oktavia", pic: "tune", q: "play a tune on the edge of the table", t: ["plays a small tune on the edge of the table", "lets her fingers run, without a sound", "taps a few notes with 2 fingers"], is: "away", p: [.93, 0, .02], o: ["air", "good", "calm", "away"] }],
      say: `You look at the sheet once more, and then you do not say it out loud. It has nothing to do with her cards. When Sebald is out, her fingers play. As soon as he sits at the table, they are quiet. He has never seen it, because he was always there.`,
      z: `“And?” asks Sebald and wipes the soot off his hands. The stove is burning. “What do they do?”
Oktavia has turned her head to you. She is not breathing. Everything is on the sheet.
“You have to look for yourself,” you say. “That is the problem,” says Sebald. “I always do.”
Later, at the door, Oktavia finds your hand and presses it once. “Do you play an instrument?” she asks. You say no. “A pity,” she says. “You are quiet in the right places.”` },
    { t: "The empty chair", fl: ["Herb Robert", "star", 5, .62, .34, "#c07a92", "#8a4a5a", 6], who: ["Traugott", "Reinhild", "Vitus"], play: { Traugott: "lag" }, hands: 16,
      a: `Sebald is not here. He has a fever, says Mirela. In 33 weeks he has never missed a Thursday. His board is leaning against the wall, and nobody sits down on his chair.
You take the charcoal. It is lighter than you thought. Traugott, Reinhild and Vitus sit there, as always, and tonight the hands of all 3 of them are doing something.
You cannot look at 3 people at the same time, he said once. Nobody can. You try it. And nobody says to you what he would say now.`,
      draw: [{ of: "Traugott", pic: "door", q: "look at the door", t: ["looks at the door", "turns to the door and back again"], is: "none", p: [.5], o: ["air", "good", "none"] },
        { of: "Reinhild", pic: "sugar", q: "build a wall of sugar cubes", t: ["puts one sugar cube on top of another", "builds a small wall of sugar cubes"], is: "none", p: [.55], o: ["air", "good", "none"] },
        { of: "Vitus", pic: "envelope", q: "feel for the envelope", t: ["feels for the envelope in his pocket", "takes out the envelope and puts it back"], is: "none", p: [.45], o: ["air", "good", "none"] }],
      say: `Traugott looks at the door, Reinhild builds a wall of sugar, and Vitus keeps feeling for the envelope. None of it has to do with the cards. They are thinking of the empty chair. So it does mean something. Only not for the game.`,
      z: `On your way home you take the envelope to him. He lives on the 4th floor, and there is not one drawing on his walls, only nails. [[Herb Robert]] “I have thought of everybody called Robert,” he says, and his eyes are shining from the fever. “I know 3. One of them is a dentist.”
You could say something now. You put the tea on the chair next to his bed.
“2 more weeks, then the book is full,” he says. “The last sheet belongs to the one who sends me this. If I only knew whom to draw.”` },
    { t: "Black fingers", fl: ["Erica", "spike", 44, .7, .24, "#c06a86", "#8a4a5e", 11], who: ["Sebald", "Oktavia", "Mirela", "Traugott"], hands: 15,
      a: `“One is missing before the last one,” says Mirela. “You.” Sebald does not want to. Whoever draws does not play, he says. Then he is sitting there all the same, and his board is lying next to your chips.
His fingers leave black prints on the cards. Mirela gives him a napkin. He wipes his fingers and looks at them. Then he wipes them once more.
“What is he doing?” asks Oktavia. “He is cleaning his fingers,” says Mirela. “Oh,” says Oktavia.`,
      draw: [{ of: "Sebald", pic: "napkin", q: "wipe his fingers", t: ["wipes the black off his fingers", "rubs his fingers with the napkin", "looks at his fingers and wipes them again"], is: "with:Oktavia", p: [.95, 0, .04], o: ["air", "good", "me", "with:Oktavia"] }],
      say: `He wipes his fingers clean as long as Oktavia is still in the hand. When she has let go, they may be black. He cannot know that. In 38 years nobody has ever drawn him.`,
      z: `You give him the sheet. He holds it far away from himself, as he does with all of them, and then he brings it closer. There are his notes, and below them the line that says when Oktavia was still there.
He looks at it the way one looks at a word in one's own handwriting that one cannot remember.
“That is a coincidence,” he says. Mirela dries a cup that is dry already. “One sheet is left,” she says. “And you still do not know whom it belongs to.”` },
    { t: "The last sheet", fl: ["Mahonia", "spike", 20, .7, .4, "#dcbf45", "#8f7a26", 14], who: ["Oktavia"], hands: 14, mirror: "last", by: "Oktavia", last: 1,
      a: `The last envelope does not come with the mail. Oktavia puts it on the table herself. [[Mahonia]] “It smells of honey,” she says. “In November! I thought that somebody should know that.”
Sebald says nothing. “Have you read them?” she asks. “The names? All of them.” “Only the first letters,” says Oktavia.
He gets the cigar box and puts the slips next to each other, all 36. He goes along them with one finger, and his lips are moving. It gets so quiet that one hears the stove.
“And now play with me,” Oktavia says to you. “He wants to draw my hands, and they do not know what to do when he looks at them. Do not think that I do not notice you. I hear how you put your chips down.”`,
      say: `She has listened to every chip of yours. Softly, with a clack, one by one. For her it is all the same to look or to listen. She only needs somebody who does the same thing with the same cards.`,
      z: `Sebald has not used the charcoal. He has taken a knitting needle that belongs to Mirela and put the paper on a folded towel. He has drawn from behind, with everything the wrong way around, so that the lines stand up on the front.
He puts the sheet down in front of Oktavia. “You have to read it,” he says. She lays her fingers on the paper. She finds the thumb first, then the back of the hand, and then the place where 2 fingers are lying on the edge of a table and waiting. She goes over it again and again.
“They are quiet,” she says. “Yes,” says Sebald. “Now, too.”
Then the 10:20 goes over the arches, and all the cups ring.` }
  ],
  // before the last sheet: who sends the flowers? no: what comes back when it is somebody else
  ask: { t: "Whose sheet is it?", x: `The last sheet is lying on the table, and it is empty. 35 flowers are in the cigar box, 35 slips with a bent e, from all over the city.
“Whom shall I draw?” asks Sebald. He does not look at you when he asks. He is looking at his fingers. “You have looked at everybody. You must know it.”`,
    is: "Oktavia", who: ["Traugott", "Reinhild", "Oktavia", "Vitus", "Kunigunde", "Edeltraud"],
    no: { Traugott: "“Traugott stands up for me because he stands up for everybody,” says Sebald. “And with his typewriter he writes complaints. I have seen one. The e was straight.”", Reinhild: "“Reinhild would never pick a flower that somebody else could buy,” says Sebald. “And she turns them until they look nice. These here nobody has turned.”", Vitus: "“Vitus puts letters into boxes,” says Sebald. “If they were from him, he would have saved himself the stamps.”", Kunigunde: "“Kunigunde knows something,” says Sebald. “That is true. But she signs what she writes.”", Edeltraud: "“Edeltraud reads every slip as if she had to take it down,” says Sebald. “She did not know that e. And she would have crossed something out, only so that one sees she has checked it.”" },
    hint: "Nobody else has gone along a fence with one hand. Look at the sheets once more: what somebody has said about the slips, about the petals, and about how they lie. And who does something only when Sebald is not there?",
    yes: `You say the name. Sebald does not answer. He looks at his hands, first at the front and then at the back, as if they belonged to somebody he has drawn before.
“She has never seen one of my drawings,” he says at last. “I was always glad about that. I thought, at least there is one person who I cannot disappoint.”` },
  last: { t: "The first Thursday in December", x: `The book is full. It lies in the window of the café, open at another page every day. People stop, look at the hands and then at their own.
Sebald still sits in the corner. He has found new paper. It is not as good, he says. He draws with a needle now, and there is always somebody next to him who says: “Higher. There is something missing.” The whole table trembles until he comes in.
On the first Thursday in December Vitus brings an envelope, and this time it is for you. No sender. In it is something that is hardly there: a thin, round leaf like silver paper. You can see your fingers through it. Below it somebody has typed:
[[Honesty]]
The e is still too high.` }
});
})(typeof window !== "undefined" ? window : globalThis);
