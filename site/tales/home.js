/* The home town: 45 nights in five rooms, and the last table. What the parts of a night mean is written in js/nights.js. The order of the nights never changes, because progress is kept by their number.
   Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Nt = typeof module !== "undefined" && module.exports ? require("../js/nights.js") : root.Nights;

Nt.add({ id: "kitchen", who: ["sam", "nico", "edda", "gus", "joy"], card: { id: "2c", no: 13, t: "Between 2 recipes",
  a: `Joy takes a cookbook from the shelf. Between 2 recipes lies a playing card, old and soft like cloth.
“6 of us played with this deck, on the last Saturday of every year. Walt, Magnus, Cleo, Vera, me, and one more. 23 years ago the light went out in the middle of a hand. When it came back on, the money was gone, and the deck, and so was she.”
On the back somebody has written a number in pencil.
“A year later this one lay in my letter box. No letter with it. I don't want it in the house any more. Take it with you, and ask Walt. I only make the coffee.”` }, nights: [
  { t: "Plastic chips", a: `Joy's kitchen smells of onions and coffee. Sam has brought you along, and he explains everything at once. “You only have to know one thing. Nobody in here can let go.”
Joy counts 200 plastic chips onto your place and pushes the crisps over to you. “New people win on their first night,” she says. “That is how we keep them.”`,
    aim: { k: "win", n: 1, show: 1, t: "Win a hand with your cards on the table." },
    ev: [{ h: 6, who: "joy", t: "On Joy's fridge hangs a photo: a boy with a toy watch that is far too big for him. “My boy,” says Joy. “He has a good job now, far away. He does not call.” Then she looks at her cards for longer than she needs to." }],
    w: `All of them lean over the table to see your cards. “That was a real one,” says Nico, almost disappointed.
In this kitchen people pay to see it. Tonight they paid you.`,
    l: "“It comes,” says Joy, and wraps up a piece of cake for you. “The ones who wait for it always get it. The ones who run after it pay for it.”" },
  { t: "Somebody has to bet", a: `The only free chair is the one next to Nico, and he talks into your ear. “I always bet. Somebody has to pay for the light in here.”
Edda does not look up. “He bets when he has something, and he bets when he has nothing. Think about what that means for you.”`,
    rule: { gap: "after:nico" }, aim: { k: "take", who: "nico", n: 15, t: "Win 15 chips from Nico, all hands of the night together." },
    ev: [{ h: 8, who: "gus", t: "“Nico once sold a car that had no engine,” Gus tells you. Edda points at him with her pencil. “He was the one who bought it.”" }],
    w: "“I bet, and you sit there and collect,” says Nico. “That is not poker, that is a job in an office.” He shakes your hand for a little too long. He likes you now.",
    l: "“You let me do what I want,” says Nico on the stairs. “I like that in a person.” From now on he will do it more often." },
  { t: "Edda brings a red pen", a: `Edda taught maths for 40 years, and she cannot look at a mistake without marking it. “Tonight I mark yours. Winning does not interest me. People win with the wildest nonsense.”
Sam kicks you under the table. “I got a D,” he whispers.`,
    aim: { k: "clean", n: 85, t: "Play at least 85% like the coach tonight." },
    ev: [{ h: 7, who: "joy", t: `Joy puts out cups for the coffee. 7 of them. You are 6. “She always puts out one too many,” says Sam. Nobody has ever asked why.
Joy smooths the tablecloth with her thumb, again and again, as if there were a fold in it.` }],
    w: "On the way out Edda gives you a napkin. On it is a number, and under it a red A. “Do not frame it,” she says. “There is another test next week.”",
    l: "Edda gives you a napkin with a few small red crosses. “These hands. Look at them again at home, without any chips. Then they cost nothing.”" },
  { t: "Bread at 3 o'clock", a: `Gus puts his cap on the table. “I have to be in the bakery at 3. After hand 8 I am gone, whatever happens. And whatever you want from me, you have to get it before that.”
He is your opponent tonight. What he takes home after hand 8 is what counts.`,
    rule: { gone: ["gus", 8] }, aim: { k: "win", n: 2, by: 8, t: "Win 2 hands before Gus goes home after hand 8." },
    ev: [{ h: 8, who: "gus", t: "Gus stands up. He puts his chips into straight piles. “They count as they are.” On his chair he leaves a loaf of bread that is still warm." }],
    w: "At 3 o'clock you walk home past the bakery. Gus knocks on the window from inside and holds up 2 fingers, white with flour. “You would be on time in my job,” he says through the glass.",
    l: "“Somebody who knows when it is over,” says Edda, “also knows when to begin.” She looks at the loaf on the empty chair. “He always begins in hand 1.”" },
  { t: "The light flickers", a: `Joy wears her good blouse, and tonight everybody gets twice the chips. “Last night of the round,” she says. “Nobody goes home with anything left.”
Then she looks at you. “Do you know how often I have folded a pair, dear? Once. I was ill.”`,
    rule: { deep: 2 }, aim: { k: "win", n: 1, bets: 3, t: "Bet on the flop, on the turn and on the river in the same hand, and win it." }, pay: .5,
    ev: [{ h: 9, who: "joy", t: "The lamp above the table flickers. The kitchen clock says 23:40. Joy's hand stops in the air above the crisps, and she listens, as if somebody had to come up the stairs now. “Only the lamp, dear,” she says then. “Whose turn is it?”" }],
    w: "“3 times,” says Joy. “You bet 3 times, and 3 times I thought: now it stops.” She takes off her apron and folds it, edge on edge. “Good. Somebody has taught you something. I think it was us.”",
    l: "“You let me off too early tonight,” says Joy. “That's a pity, dear. I would have paid for all 3.”" }
] });

Nt.add({ id: "bar", who: ["lou", "rita", "hart", "otis", "walt"], card: { id: "4c", no: 37, t: "Behind the beer mat",
  a: `Walt pulls the nail out of the wall. Behind the beer mat, stuck to the photo, is a playing card with a small hole in it.
“It came by mail. No name, and a stamp with a lighthouse on it.” He turns his glass. “In the spring after that night an envelope lay under the door. My money. All of it, and the keys. Only mine. The others lost everything, and I have been standing behind this bar for 23 years and have said nothing.”
He presses the card into your hand. “Ask the watchmaker about the time.”` }, nights: [
  { t: "The beer mat", a: `The door to Walt's bar has no handle. You knock, and somebody looks at you through a hole for a long time.
Inside there is a wall full of photos. In one of them 6 people stand around a table and laugh. Over one of the faces somebody has nailed a beer mat. “We don't talk about that one,” says Lou behind the counter. “Here we talk with chips.”`,
    aim: { k: "win", n: 1, calls: 1, t: "Win a hand in which you have called a bet after the flop." },
    ev: [{ h: 5, who: "lou", t: "Lou drops a whole tray of glasses. For a moment nobody says a word, and then all of them talk at once and reach for their chips. “Noise makes them brave,” says Lou, with the broom in his hand. “Keep that in mind.”" }],
    w: "“You just stood there and let them run,” says Lou. He puts a glass down in front of you that you have not ordered. “That's how you do it in here.”",
    l: "“They bet, you fold, they had nothing,” says Lou while he wipes the table. “Not every time. But more often than you think.”" },
  { t: "Band practice", a: `Rita puts a metronome on the table. It ticks. “20 seconds for each move,” she says. “In a band nobody waits until you have thought about it, either.”
Her trumpet leans against the chair next to her, as if it wanted to play along.`,
    rule: { clock: 20 }, aim: { k: "row", n: 12, t: "Make 12 decisions in a row without a mistake." },
    ev: [{ h: 7, who: "rita", t: `In the break Rita plays a few bars of a slow march. Walt comes out of the kitchen with a towel over his shoulder. “Not that one,” he says.
Rita puts the trumpet down. “A lady from the railway always asked for it,” she tells you quietly. “That was before your time.”` }],
    w: "“You have rhythm,” says Rita. She lets the metronome tick on for a moment, although the game is over. “Most people get louder when they have no time. You don't.”",
    l: "“Somewhere in the middle you lost the beat,” says Rita. “It happens. You count to 2, and you come back in.”" },
  { t: "The man with the very good watch", a: `A man in a gray suit is sitting on Walt's best chair. He has put his coat over the back of it as if he meant to stay. “Hart,” he says. “Just Hart.”
He points at the photo with the beer mat. “What do you want for it?”
“It is not for sale,” says Walt.
“Everything is,” says Hart, and asks you whether he is sitting in your light.`,
    rule: { secret: ["hart"] }, aim: { k: "guess", who: "hart", n: 1, t: "Find out how Hart plays. After 8 hands you can say it in the list of players." },
    ev: [{ h: 10, who: "hart", t: `Hart looks at his cards. While he thinks, he smooths the edge of the table with his thumb, again and again, as if there were a tablecloth on it with a fold in it.
You have seen somebody do exactly that.` }],
    w: "“You look at people,” says Hart when he pays for his drink. “I look at people, too. I do it for a living.” At the door he turns around once more. “We will see each other again.”",
    l: "“And?” asks Walt when Hart is gone. “What kind of a player is he?” You do not know. “Me neither,” says Walt. “I don't like that.”" },
  { t: "The net", a: `Otis has brought fish for everybody, and a rule that is older than the bar. “Every 5th hand we throw the net out. Everybody puts in 2 chips, nobody is asked, and nobody gets out before the flop.”
He leans back. “With the net you don't choose. You only choose when to pull.”`,
    rule: { bomb: [5, 2] }, aim: { k: "win", n: 1, bomb: 1, t: "Win one of the 3 hands in which the net is out." },
    ev: [{ h: 6, who: "otis", t: "“At night I'm out on the river,” says Otis. “At a quarter to 12 the train goes over the bridge. The last carriage has one light on, and at the window there is always the same person.” He shows you with his hand how the person waves. “I wave back.”" }],
    w: "“A full net,” says Otis. He gives you the biggest fish, wrapped in yesterday's newspaper. “You pulled at the right moment. Most people pull when they get bored.”",
    l: "“Empty,” says Otis, and shrugs. “That's the river. Tomorrow it brings something, or it doesn't.”" },
  { t: "Last orders", a: `Above the counter hangs a brass bell. “At 1 o'clock I ring it,” says Walt. “After that the drinks cost double, and so do the blinds.”
He puts an empty pickle jar on the table. “One chip from every pot. Whoever wins the last hand takes it home.” Then he sits down, and he bets before you have taken off your coat.`,
    rule: { late: 1, jar: 1 }, aim: { k: "win", n: 1, calls: 1, over: "walt", t: "Win a hand in which Walt has bet after the flop and you have called." },
    ev: [{ h: 10, who: "walt", t: `Walt gets up and rings the bell. For a moment everybody is quiet.
“In the old days they could hear that bell down at the station,” says Rita. “The train waited for her when she was late.”
“For whom?” you ask. Walt is already dealing.` }],
    w: "“You pay to see my cards,” says Walt. “In my own bar.” He tries to look angry, and then he laughs so loudly that the jar shakes. “Nobody has done that since.” He does not say since when.",
    l: "“I bet, and you go,” says Walt. “That is not a game, that is a farewell.” He holds the door open for you. “Come back when you are curious.”" },
  { t: "A broken glass", a: `Something has happened before you came. A glass lies on the floor in many small pieces, and Lou deals the cards as if he wanted to hurt them. “With 3 aces,” he says. “ACES.”
He pulls his chair up to the table. He wants it all back, now, and from anybody.`,
    rule: { hot: ["lou"] }, aim: { k: "win", n: 1, lost: ["lou", 4], t: "Win a pot in which Lou loses 4 chips or more." },
    c: { t: "Nobody else has noticed how his hands shake.", o: [
      { l: "Put a glass of water in front of him", know: "lou", mk: "water", rule: { hot: [], play: { lou: { style: "station" } } }, r: "He drinks it in one go and breathes out. “Thanks,” he says. “You know what's wrong with me? When I've lost big, I play everything. And I bet it. Don't tell anybody.” He is calmer now. He bets less, but he wants to see what everybody has." },
      { l: "Say nothing, and sit down", r: "You say nothing. His first bet comes before he has looked at his cards." }] },
    ev: [{ h: 8, who: "lou", t: "{water?“I'm a good player, you know,” says Lou. “As long as nothing happens.” He pours you a glass of water back.|Lou gets up, opens the back door and stands in the rain for a whole minute. Then he comes back and deals, with wet hair.}" }],
    w: "{water?“Gives me water and takes my money,” says Lou. “I've had worse guests.” From now on your glass is full before you ask.|Lou sits there and stares at his hands. You have his chips, and you do not quite know where to look.}",
    l: "Lou sweeps up the last pieces of the glass. “I hate this game,” he says. And after a while: “Same time tomorrow?”" },
  { t: "The trumpet hand", a: `“7 and 2 is the worst hand there is,” says Rita. “So it needs friends.” Her band has a rule: whoever wins with a 7 and a 2 gets 4 chips from everybody, and the trumpet plays.
“My first trumpet cost $40,” she says. “Everybody told me to leave it in the shop. The worst things are the ones that need somebody.”`,
    rule: { bonus: { card: "72", pay: 4 } }, aim: { k: "win", n: 1, card: "72", t: "Win a hand with a 7 or a 2 in your hand." },
    ev: [{ h: 9, who: "rita", t: "“You know what the worst hand really is?” asks Rita between 2 hands. “The one that you are in love with.” She looks over at Lou, who once lost a bicycle with 2 queens." }],
    w: "Rita plays a fanfare, much too loud. Somewhere in the house a window opens. “For the ugly ones!” she calls out, and this time even Walt laughs.",
    l: "The trumpet stays in its case tonight. “They'll come back,” says Rita about the ugly cards. “They always do. Nobody else wants them.”" },
  { t: "A fair price", a: `Hart is back. This time he does not ask about the photo. He has put an old playing card on the table, in a small glass frame, with its back to the top. You can see a number on it, in pencil.
{2c?“You have the 2 of clubs,” he says. He does not say how he knows.|“Have you ever seen one like it?” he asks.}`,
    aim: { k: "win", n: 1, pot: 50, t: "Win a pot of 50 chips or more." },
    c: { if: "2c", t: "“I give you $300 for it. Now, in cash. For an old card that smells of cooking.”", o: [
      { l: "Sell it to him", m: 6, lose: "2c", mk: "sold", r: "He counts the notes onto the table and puts the card into a small glass frame, as if it could break. “Thank you,” he says. You have the feeling that it was worth more." },
      { l: "Keep it", mk: "kept", r: "“I thought so,” says Hart. He does not look angry. He looks like somebody who has time." }] },
    ev: [{ h: 10, who: "hart", t: `“There are 52 of them,” says Hart. “I have 3. I know where 5 others are.” He turns the watch on his wrist. “Somebody has given them away all over the country, one by one. And I know what kind of woman sends stolen cards to the people she has robbed.”
“What kind?” you ask.
“One who wants to be found,” says Hart.` }],
    w: "“A big pot,” says Hart. “You are not afraid of the middle of the table.” He leaves you a piece of paper with a telephone number and no name.",
    l: "“You wait for the perfect moment,” says Hart. “I know people like that. Most of them are still waiting.” He leaves you a piece of paper with a telephone number and no name." },
  { t: "High water", a: `It has rained for 3 days. The river stands in front of the cellar door, and Otis has come in his boat. He really has, it is tied to the lamp post.
“They think it's empty because it's quiet,” he says, and means the river. Then he looks at his cards and checks.`,
    aim: { k: "guard", who: "otis", n: 0, t: "Do not lose a single chip to Otis, all hands of the night together." },
    ev: [{ h: 6, who: "otis", t: "“It rained like this that night, too,” says Otis, although nobody has asked. “I saw her at the window of the train. She had a bag on her knees, and she was crying.” He looks at his cards for a while. “I know thieves. Thieves don't cry. Thieves count.”" }],
    w: "“You felt the current,” says Otis. He rows you home through the main street. It takes him 4 minutes.",
    l: "“It was quiet, so you went in,” says Otis. He rows you home through the main street, because now you have wet feet, too." },
  { t: "Walt's 2 cards", a: `Walt has sent the other guests home. No music, no noise, only the 6 of you. “In the last hand I deal you something tonight,” he says. “Something that I once had.”
He does not say anything more about it. But he counts the deck twice.`,
    rule: { fix: { h: 15, me: "KsQh", run: "As7sKh2h", with: { walt: "KdKc", hart: "Ad7d", otis: "Ah9h", rita: "6c3d", lou: "QsJs" } } }, aim: { k: "hand", at: 15, n: -20, t: "In hand 15 you get the 2 cards that Walt once had. Do not lose more than 20 chips with them." }, pay: .5,
    ev: [{ h: 14, who: "walt", t: "Walt goes to the door and locks it. He takes the photo off the wall and puts it on the table, face down. “The next hand I deal myself,” he says. “I have dealt it 100 times. You get my cards.”" }],
    w: "“So that is how it goes,” says Walt. He gathers up the cards slowly. “I had the bar on the table that night, you know. The keys lay next to the chips. And I called everything.” He turns the photo around. “Then the light went out.”",
    l: "“You don't let go of a king, either,” says Walt. “I had the bar on the table that night, you know. The keys lay next to the chips. And I called everything.” He turns the photo around. “Then the light went out.”" }
] });

Nt.add({ id: "club", who: ["frank", "priya", "nell", "ivy", "magnus"], card: { id: "7c", no: 17, t: "The clock that stands still",
  a: `Magnus gets a ladder. He opens the back of the clock that stands at 23:40, and takes out a playing card.
“It came in an envelope, without a word. Every card has another number, so it is not a price, and it is not a date. I believe it is an order.” He cleans his glasses, which are already clean. “I had 3 kings that night. I would have won. And in April my money came back, in a box, down to the last cent. Only mine. I have never had the courage to tell the others.”
He closes the clock again. “Cleo knew her best. You will find her in the casino.”` }, nights: [
  { t: "Slippers", a: `You ring twice, as Walt told you. A watchmaker's shop, a staircase, and at the top a row of felt slippers. “For the floor,” says an old man, “and for the ears.” That is Frank. He gives you a pair that is 2 sizes too big.
On the walls hang 40 clocks, and all of them tell the same time. Only the one above the door to the back room stands still, at 23:40.`,
    aim: { k: "win", n: 2, pos: "late", t: "Win 2 hands from the dealer's chair or the one before it." },
    ev: [{ h: 8, who: "frank", t: "“I had a shop down the street,” Frank tells you. “Paper, pens, playing cards. 31 years.” He takes a very small sip of his coffee. “Everybody who played cards in this town bought them from me.”" }],
    w: "“You come when everybody else has spoken,” says Frank. “That is polite. And it is expensive for the rest of us.”",
    l: "“Wait until you are the last one to speak,” says Frank, not unkindly. “Then you know what the others think. In here you even get slippers for it.”" },
  { t: "The new page", a: `Priya opens her notebook at a new page and writes your name on top. “I only write down what I see,” she says. “What you tell me does not count. What you show me does.”
She draws a line down the middle. On the left she writes: true. On the right she writes nothing yet.`,
    aim: { k: "image", t: "First show a pair or better at the end of a hand, whether you win or not. After that take a pot because everybody folds to your bet." },
    ev: [{ h: 6, who: "priya", t: "“May I ask you something?” says Priya. “There are people in this town who all tell me about the same night. I have written it all down. Everybody tells me how much the others lost.” She turns the pen in her fingers. “But nobody says what they lost themselves.”" }],
    w: "Priya puts a dot on your page, on the left, and then, after a moment, a question mark on the right. “First you show me a good hand, and then I believe everything,” she says. “I know that it works like that. And it still works.”",
    l: "“Your page is still thin,” says Priya. “I do not know yet what your bets mean. You don't either, I think.”" },
  { t: "The apprentice", a: `Magnus has an apprentice. Nell is 24, she can put a watch together with her eyes closed, and tonight she plays cards for the first time in her life. With her own money.
“Be nice to her,” says Magnus. He means all of you, but he looks at you.`,
    aim: { k: "keep", who: "nell", n: 200, t: "Nell still has her 200 chips when the night is over." },
    c: { t: "Before the first hand she leans over to you. “What is the most important thing?”", o: [
      { l: "“Do not pay to see everything”", mk: "nellfold", rule: { play: { nell: { style: "rock", own: { glue: .8 } } } }, r: "She writes it on the back of her hand." },
      { l: "“Bet the good ones”", mk: "nellbet", rule: { play: { nell: { style: "tag", own: { glue: 1.15 } } } }, r: "“And how do I know which ones are good?” she asks. Then the cards come." },
      { l: "“Have fun”", mk: "nellfun", r: "“I can do that,” says Nell." }] },
    ev: [{ h: 7, who: "nell", t: `Nell looks up at the wall between 2 hands. “Why does that clock stand still? I could repair it in 10 minutes.”
“That one is not broken,” says Magnus.
It is very quiet for a moment. All the other clocks are ticking.` }],
    w: "Nell counts her chips on the stairs, twice. “I still have something!” she calls back up. Magnus straightens a picture that was not crooked. “Thank you,” he says without turning around.",
    l: "Nell puts her slippers back into the row, very straight. “Now I know what it costs,” she says. “I broke my first watch, too.”" },
  { t: "The worst chair", a: `“In chess there is a word for it,” says Ivy. “Zugzwang. It is your turn, and every move makes it worse.” She moves the dealer's button in front of her chair and leaves it there. “Tonight it stays with me. And you sit right behind it.”
That means: you pay the small blind in every single hand, and after the flop you always speak first.`,
    rule: { btn: "ivy", gap: "after:ivy" }, aim: { k: "net", n: -10, t: "Sit in the worst chair all night and lose no more than 10 chips." },
    ev: [{ h: 8, who: "ivy", t: "“I once lost a game of chess to a woman on a train,” says Ivy. “I was 11. She let me take back every move, and I still lost. At the end she said: you play well, but you never ask yourself what I want.” She sorts her chips. “She wore a uniform.”" }],
    w: "Ivy pushes the button over to you. “The worst chair, and you are still here,” she says. “In chess that is called a defense. People write books about it.”",
    l: "“Now you know what that chair costs,” says Ivy. “Next time you can do the arithmetic before you sit down in it.”" },
  { t: "2 seconds a day", a: `Magnus lays his pocket watch on the table. “A good watch may lose 2 seconds a day,” he says. “Not 3. With 3 it is a nice piece of jewelry.”
He winds it up, holds it to his ear and puts it down between the 2 of you.`,
    aim: { k: "wrong", n: 2, t: "Make no more than 2 mistakes all night." },
    ev: [{ h: 9, who: "magnus", t: "“Why do you have so many rules here?” asks Nell. “Because we used to have none,” says Magnus. “6 people and a lamp. Everybody could put on the table whatever they wanted.” He closes his watch. “It ended badly. So I founded a club.”" }],
    w: "“Within 2 seconds,” says Magnus, and lets the lid of his watch snap shut. From him that is applause.",
    l: "“More than 2,” says Magnus. “Nobody notices it on the first day. After a month you miss the train.”" },
  { t: "2 decks", a: `Frank has brought a price list, more than 20 years old and yellow at the edges. “I found it when I was looking for my glasses,” he says. “Playing cards, linen, $4 a deck.” He pushes it over to you. “I sold those 6 their deck. They never played with another one.”
Then he looks at his cards for a very long time.`,
    aim: { k: "win", n: 2, pos: "blind", t: "Win 2 hands from the blinds." },
    ev: [{ h: 9, who: "frank", t: `“It is strange,” says Frank. “She took 2 of them. Exactly the same ones. I still know it, because she counted out the second $4 in coins. She had flour on her sleeves.”
“Who?” asks Magnus.
Frank shrugs. “At my age the customers all grow together into one.”` }],
    w: "“You take back what you have paid,” says Frank. “Quite right. I have never understood why people give their blinds away. I do it, too, every night.”",
    l: "“The blinds are like the rent,” says Frank. “It hurts less when you live there now and then.” He folds up his price list and gives it to you. “Keep it. I can't read it without my glasses anyway.”" },
  { t: "The experiment", a: `“I have made a bet with one of them,” says Priya. “Tonight one person at this table plays exactly the other way round than usual, all night long. I know who it is. You don't.”
She turns her notebook around so that you can't read it. “Count,” she says. “Don't look at the faces. They have practiced.”`,
    rule: { secret: ["frank", "nell", "ivy", "magnus"], play: { frank: { style: "lag", own: { bold: 1.25 } } } }, aim: { k: "who", of: "frank", among: ["frank", "nell", "ivy", "magnus"], ask: "Who plays the other way round?", t: "Find out who plays the other way round tonight. Say it here before the last hand is over." },
    ev: [{ h: 8, who: "priya", t: "“Nobody can pretend for a whole night,” says Priya. “I have checked that. After a while everybody does what they always do.” She taps on her notebook. “It is the same with stories. I have heard about that night from 5 people. The parts that are the same every time are the ones they have agreed on.”" }],
    w: "“Frank!” calls Priya, and Frank takes a bow in his slippers. “I have raised with a 4 and a 9,” he says, quite pink. “At my age. I should have started earlier.”",
    l: "“It was Frank,” says Priya. Frank takes a bow in his slippers. “I have raised with a 4 and a 9,” he says, quite pink. “And people only see what they expect.”" },
  { t: "Nell has practiced", a: `Nell has not slept much. She has taken 3 books out of Magnus' cupboard and has read all of them.{nellfold? “Do not pay to see everything,” she says to you. “That was good. That was on page 1.”|}{nellbet? “Bet the good ones,” she says to you. “That was good. That was on page 1.”|}{nellfun? “And I still have fun,” she says to you. “That was not in any of them.”|}
She sits up very straight. Be careful with people who have just learned something.`,
    rule: { play: { nell: { style: "tag", mind: 1, own: { bold: 1.25 } } } }, aim: { k: "win", n: 1, lost: ["nell", 10], t: "Win a hand in which Nell loses 10 chips or more." },
    ev: [{ h: 7, who: "nell", t: "“I have looked at it,” whispers Nell when Magnus gets the coffee. “The clock. There is nothing wrong with it. Somebody has stopped it on purpose. And there is something inside. I could feel it, something flat.” Then Magnus comes back, and she sorts her chips." }],
    w: "“That was the hand from chapter 6!” says Nell. “I knew it, and I still walked into it.” She beams as if she had won. “Can we do it again?”",
    l: "“You are careful with me,” says Nell. “Nobody needs to be careful with me any more.” She is right." },
  { t: "The sacrifice", a: `Ivy has set up a chess problem next to the chips. White gives away the queen and wins 3 moves later. “Everybody finds the move,” she says. “Nobody dares to play it. Because it looks like a mistake.”
She looks at you over the board. “You know what I mean. Bet with nothing. Once. At the right moment.”`,
    aim: { k: "win", n: 1, air: 1, t: "Win a pot after the flop with a bluff: you bet with nothing, and everybody folds." },
    ev: [{ h: 9, who: "ivy", t: `“Nobody knocks over the board when they are winning,” says Ivy, without looking up from her problem. “And not when they are losing, either. People do it only when every move is wrong.”
She puts the black king on its side. “I have thought about that night for a long time. I believe somebody was in zugzwang.”` }],
    w: "“There it was,” says Ivy. She turns the white queen in her fingers and puts it back into the box. “It looked like a mistake. That is why nobody said anything.”",
    l: "The white queen stands where she stood. “The moment was there,” says Ivy. “I saw you look at it. Next time you only have to pick her up.”" },
  { t: "23:40", a: `The curtains are closed, and Magnus has wound up all the clocks himself. “You want to know about the time,” he says. “Walt has rung me up.”
He points at the clock above the door. “The light went out at 23:38. At 23:42 it came back on. I am a watchmaker, I looked. The night train leaves at 23:40. 2 minutes to pack up everything, down the stairs and over the platform. That works only if somebody does not think about it for a single second.”
He shuffles. “That is the part I have never understood.”`,
    aim: { k: "top", n: 2, t: "Be one of the 2 with the most chips when the night is over." }, pay: .5,
    ev: [{ h: 10, who: "magnus", t: "“If somebody plans a theft,” says Magnus, “they choose the moment when everything lies in one pile. That would have been one card later. We would have turned over the last card, and somebody would have had it all.” He lines up his chips. “She took it one card too early. Why one card too early?”" }],
    w: "The clocks strike 12, all in the same second, except for one. “Well,” says Magnus, and looks at your chips. “Then we can talk as equals.”",
    l: "The clocks strike 12, all in the same second, except for one. Magnus gets up and turns off the lamps, one by one. “You have patience,” he says. “The rest you can learn.”" }
] });

Nt.add({ id: "casino", who: ["omar", "new", "yuki", "marta", "cleo"], card: { id: "Tc", no: 44, t: "No cigarettes",
  a: `In the cigarette case lies a playing card, the 10 of clubs.
“My sister got her money back,” says Cleo. “All of it, in a shoe box, 5 weeks later. I drove to the station to say thank you. And then I didn't go in. The others had lost everything, and I wanted to say thank you?”
She puts the card into your hand and closes your fingers around it. “I have never told anybody. Least of all Vera. She sits on the top floor of the hotel, and she remembers everything.”` }, nights: [
  { t: "The mirror", a: `Omar drives you to the casino himself. He does not turn on the meter. “I look in the mirror, and I know what they do next,” he says. “Who tips. Who cries. Who forgets an umbrella.”
He holds the door open for you. “Tonight you tell me what people hold. But before the cards are on the table, please.”`,
    aim: { k: "read", n: 2, t: "Say what somebody holds, and be right 2 times. You can say it above the buttons when only one player is left against you." },
    ev: [{ h: 7, who: "omar", t: "“That night I drove the 5 of them home,” says Omar between 2 hands. “One after the other, and nobody said a word. In front of their doors 4 of them asked me whether I had seen a woman with a big bag.” He stacks his chips. “One did not ask.”" }],
    w: "“You look in the mirror, too,” says Omar. He drives you home, again without the meter. “Umbrella,” he calls after you. You have forgotten it.",
    l: "“You look at your own cards for too long,” says Omar on the way home. “They don't change. People do.”" },
  { t: "The guest chair", a: `One chair belongs to nobody. Every night somebody else sits there, and nobody asks for a name. “They come for one night, and they think that nobody knows anything about them,” says Cleo when she walks past your table. “So they play the way they really are.”
The person on the guest chair nods at you and buys 200 chips.`,
    aim: { k: "guess", who: "new", n: 1, t: "Find out how the guest plays. After 8 hands you can say it in the list of players." },
    ev: [{ h: 6, who: "marta", t: "“One of them once came with sunglasses and a false beard,” whispers Marta. “In the middle of a hand he asked the waiter whether the beard was still straight.”" }],
    w: "The guest looks at you for a moment longer than necessary. “One night, and somebody knows me,” says the guest. “I had better go to another town.”",
    l: "The guest gets up, puts on a coat and is gone. You still do not know who that was. Tomorrow somebody else sits there." },
  { t: "Headphones", a: `Yuki has her headphones on. You have never heard her voice. Tonight she pushes a note over to you. “Everybody tells you about their big calls,” it says. “I collect folds. Show me one.”
Then she holds a second pair of headphones out to you. They play the sound of rain.`,
    aim: { k: "lay", n: 1, least: 1, t: "After the flop, fold a pair or a draw when the one who bets really has the better hand." },
    ev: [{ h: 8, who: "yuki", t: `Yuki pushes her telephone over to you. On it is a photo of an old playing card, seen from behind, with a number in pencil: 29. Somebody at the other end of the country has put it online. “Does anybody know what this is?”
Yuki takes the telephone back and types. “I've found 11 of these,” it says on the screen.` }],
    w: "For the first time Yuki takes off her headphones. “That was a good fold,” she says. Her voice is deep and friendly. Then she puts them back on.",
    l: "Yuki gives you a new note. “Next time,” it says. Underneath she has drawn a very small, sad face." },
  { t: "After the late shift", a: `Marta still has her nurse's shoes on. 12 hours on her feet, and now she sits down and calls everything. “What's the worst that can happen in here?” she says. “Somebody loses chips.”
She looks at you like somebody who takes a pulse. “You are in too many hands. I can see it from here. Tonight you rest.”`,
    aim: { k: "few", n: 5, t: "Call or raise before the flop in no more than 5 hands, and still do not lose any chips." },
    ev: [{ h: 9, who: "marta", t: "“I had an old man on my ward,” says Marta. “In his drawer he had a playing card, in an envelope. A woman had taught him to play when he was in the hospital the first time, so that he had something for the nights.” She looks at her chips. “3 times a day he asked me whether it was still there. His granddaughter has it now. She has an inn somewhere in the north.”" }],
    w: "“Pulse is good, chips are good,” says Marta. She pushes her glass of water over to you. “Whoever can sit still for a whole night does not need me.”",
    l: "“You couldn't lie still,” says Marta. “Nobody can, the first time. That is why the beds have rails.”" },
  { t: "The house", a: `Cleo sits down at your table, and the dealer straightens up. “In my house the big blind puts in 2 chips more,” she says. “So that people don't wait until they are old.”
She looks at the chips in the middle, before anybody has bet. “Do you see that? It lies there in every hand, and most people let it lie.”`,
    rule: { ante: 2 }, aim: { k: "win", n: 3, quiet: 1, t: "Take 3 pots because everybody folds to you." },
    ev: [{ h: 10, who: "cleo", t: `“You have been asking the others about her,” says Cleo. “And nobody says her name, do they?” She looks at her cards and puts them down. “Alma. Her name is Alma. She sat next to me when I could not pay for a single chip, and she taught me everything I know. And then she took my sister's money.”
It is the first time that anybody has said the name.` }],
    w: "“3 times,” says Cleo. “And the best thing they saw of you was your face.” She nods to the man at the door. From now on your coat hangs in the front.",
    l: "“It lay there in every hand,” says Cleo. “Nobody gets rich from it. But whoever never picks it up gets poor from it.”" },
  { t: "A short ride", a: `“Tonight everybody has only 100 chips,” says Omar. “A short ride. With a short ride you have to know at the beginning where you are going.”
He pushes his cap back. “When somebody raises, most people get in behind and see where it goes. Take the wheel for once.”`,
    rule: { stack: 100 }, aim: { k: "win", n: 1, again: 1, t: "Raise again before the flop after somebody else has raised, and win the hand." },
    ev: [{ h: 8, who: "omar", t: "“I've thought about it,” says Omar. “The one who did not ask about the woman with the bag. When she got out, she gave me a note and did not wait for the change. She had never done that before.” He hesitates. “Her hands were shaking. I thought: well, she has lost her money. But so had the others.”" }],
    w: "“That's how you drive,” says Omar. He taps on a wheel that is not there. “Nobody gets in your way when you know where you're going.”",
    l: "“You sat in the back tonight,” says Omar. “It's comfortable there. But you end up where the others want to go.”" },
  { t: "The masks", a: `Once a year the casino gives everybody a mask at the door. The fox, the owl, the bear, the cat, the hare. “No names tonight,” says the man at the door. “And the house plays, too.”
One of the 5 is Cleo. She has told you that she will not make it easy for you.`,
    rule: { masks: 1 }, aim: { k: "who", of: "cleo", ask: "Which mask is Cleo?", t: "Find out which mask is Cleo. Say it here before the last hand is over." },
    ev: [{ h: 4, t: "{@marta} laughs, then coughs, then laughs again. After 12 hours in a hospital only one person laughs like that." }, { h: 7, t: "In the break somebody with a mask stands next to you at the window, too close to see which one it is. “Be careful with the man in the gray suit,” says a voice. “He asks everybody for her address. He says that he wants to give something back.” When you turn around, all 5 of them are sitting at the table again." }, { h: 10, t: "{@omar} taps on the table with 2 fingers, the way people do at a red light." }],
    w: "Cleo takes off her mask and puts it on your head. It is warm, and much too big. “10 years at the tables, and you know me after 15 hands,” she says. “What was it? No, don't tell me. I'll work it out.”",
    l: "The masks go back into their box, one after the other. Cleo winks at you over the lid. “I waved at you once,” she says. “With a raise.”" },
  { t: "11 pictures", a: `Yuki has printed out her 11 pictures and laid them in a row on the table. 11 old cards, seen from behind, with 11 numbers. “Nobody who has one knows anything about the others,” she has written under them. “Everybody thinks that theirs is the only one.”
Then she puts a new note in front of you: “I'm going to bluff tonight. Catch me. Or one of the others.”`,
    rule: { play: { yuki: { style: "lag", own: { bold: 1.8, sly: 1.2 } }, omar: { style: "lag", own: { bold: 1.4 } } } }, aim: { k: "win", n: 1, catch: 1, t: "Call or raise a bet that has nothing behind it, and win the hand." },
    ev: [{ h: 9, who: "yuki", t: `A new note. “I've written to all 11 of them, and 9 have answered. A doctor, a ferryman, a girl from a gas station. Every one of them says the same thing: she taught me something. Nobody says: she stole from me.”
Yuki has underlined the last sentence twice.` }],
    w: "“Caught,” says Yuki out loud. She takes off her hood, and for the first time she laughs. The people at the next table turn around.",
    l: "A last note: “You believed us.” You turn it over. On the back it says: “Thank you.”" },
  { t: "2 weeks at the sea", a: `Marta has put an envelope on the table. “2 weeks at the sea,” is written on it. “I've saved for 3 years,” she says. “Tonight I double it, or I go on working.”
You think about telling her that this is a bad idea. She looks at you, and you can see that she knows.`,
    aim: { k: "team", who: "marta", n: 0, t: "You and Marta together do not lose any chips tonight." },
    c: { t: "The envelope lies between the 2 of you.", o: [
      { l: "Tell her to put half of it back", mk: "half", rule: { foe: ["marta", 100] }, r: "She looks at the envelope for quite a while. Then she takes out half of the notes and puts them into her shoe. “Happy?” she asks." },
      { l: "It is her money", r: "You say nothing. “Right,” says Marta, as if you had, and she buys chips for all of it." }] },
    ev: [{ h: 8, who: "marta", t: "“I've written to the granddaughter,” says Marta. “The one with the inn. She says that the card hangs above the bar now, in a frame. And that a man in a gray suit was there and wanted to buy it.” She shrugs. “She says that he was very polite. And very sad.”" }],
    w: "{half?Marta takes the notes out of her shoe and puts them back into the envelope.|Marta puts everything back into the envelope.} “To the sea,” she says. A few weeks later a postcard arrives, with nothing on it but a very bad drawing of a wave.",
    l: "Marta crosses out “2 weeks” and writes “1 week”. Then she thinks about it and crosses that out, too. “The sea is not running away,” she says." },
  { t: "Her chair", a: `Cleo has closed the room. Only one lamp is on, and there is only one chair left for you. “We had the same chairs every year,” she says. “That one was hers.”
She puts a cigarette case next to her chips and does not open it. “A man was here. Gray suit. He offered me $2,000 for a playing card. I said that I would think about it. I haven't slept since.”`,
    aim: { k: "marks", at: [8, 15], t: "Have more chips than at the start after hand 8, and again after hand 15." }, pay: .5,
    ev: [{ h: 10, who: "cleo", t: "“I have been angry with her for 23 years,” says Cleo. “Do you know how hard that is, when somebody has taught you everything? Whenever I win a hand I think: that was hers.” She looks at her cards. “She always said: watch the one who is afraid, not the one who is winning. That night I was only watching the pot.”" }],
    w: "“From the first hand to the last,” says Cleo. “She played like that, too. As if nobody had to help her.” She puts her hand on the cigarette case.",
    l: "“Up and down, up and down,” says Cleo. “I know that. I did it for 10 years and called it a job.” She puts her hand on the cigarette case." }
] });

Nt.add({ id: "big", who: ["theo", "zoe", "hart", "lasse", "vera"], card: { id: "Kc", no: 7, t: "The right question",
  a: `Vera pulls a card out from under the strap of her watch. The king of clubs. It has taken on the shape of her wrist.
“My money came back as well,” she says. “I know what Walt believes, and Magnus, and Cleo. Each of them thinks that they are the only one. I have known it for 20 years, I can read faces. And I have never said a word, because then somebody would have had to ask the question.”
“Which question?”
“If she gave everything back,” says Vera, “why did she take it?”` }, nights: [
  { t: "The top floor", a: `The elevator has a button without a number. Theo holds the door open for you. He owns the hotel, and 2 others. “I don't care about the money,” he says. “But I have to see your cards. It's an illness.”
The window is as wide as the room, and down there lies the town, so small that you could cover Walt's bar with a chip.`,
    aim: { k: "win", n: 1, show: 1, pot: 30, t: "Win a pot of 30 chips or more with your cards on the table." },
    ev: [{ h: 7, who: "theo", t: "“An old lady lived in one of my hotels for a whole winter,” Theo tells you. “She taught the night porter to play cards, and when she moved out, she left him one. One single card! He has it in his wallet. I offered him a month's pay for it.” He laughs. “He said: you have 3 hotels. I have this.”" }],
    w: "“Beautiful!” says Theo, and looks at your cards as if they were paintings. “You see, that's what I come here for. You can't buy that.”",
    l: "“I have seen nothing from you all night,” says Theo. “Everybody folds, everybody is clever. Down in that kitchen they have more fun.” He is probably right." },
  { t: "12 tables at once", a: `Zoe has brought an egg timer. “At 12 tables you have 4 seconds for each hand,” she says. “I give you 15. That's an eternity.”
She turns it over before you have sat down.`,
    rule: { clock: 15 }, aim: { k: "cost", n: 8, t: "Give away no more than 8 chips with your mistakes after the flop." },
    ev: [{ h: 8, who: "zoe", t: `Zoe opens a map on her telephone. There are 46 pins in it. “Yuki sent me her list, and I've built something,” she says. “Whenever somebody somewhere writes about an old card with a number on the back, it finds it. They are all over the place. Coast, mountains, desert.”
She zooms out until the country is as small as a stamp. “Do you see it? All the pins lie on the railway line.”` }],
    w: "“Not bad for somebody with only one table,” says Zoe. She turns the egg timer over once more, although the game is over. She can't stop.",
    l: "“Thinking is not the problem,” says Zoe. “You start thinking too late. I begin when the others are still looking at their cards.”" },
  { t: "The collector", a: `Hart sits by the window. He has laid 4 glass frames in a row in front of his chips. In 3 of them lies an old playing card.{sold? In the 4th lies your 2 of clubs.| The 4th is empty.} “I said that we would see each other again,” he says. “I have brought twice the chips. I hope that doesn't disturb you.”`,
    rule: { foe: ["hart", 400] }, aim: { k: "take", who: "hart", n: 25, t: "Win 25 chips from Hart, all hands of the night together." },
    ev: [{ h: 6, who: "hart", t: "“You want to know why I do this,” says Hart, although you have not asked. “My mother sat at that table. She lost everything that night. I was 15. I left school and went to work in another town, so that there was one mouth less to feed.” He straightens a frame. “I am going to find the woman who did that. And then I will ask her for the rest.”" }],
    w: "Hart pays without moving a muscle. “You play well,” he says. “She must have been like that, too. Everybody says that she was the best of them.” He packs up his frames, one after the other, very carefully.",
    l: "“You were nice to me tonight,” says Hart. He does not say it like a compliment. “I always think that people who are nice are hiding something.”" },
  { t: "One line", a: `Lasse sits with his leg stretched out. His knee has 11 screws in it. “On the ice there is only one line,” he says. “Full speed, or you don't start. The ones who brake a little are the ones who fall.”
He looks at your chips. “Play like that tonight. Before the flop: raise, or let it be. Do not just call. Not once.”`,
    aim: { k: "never", what: "any", net: 0, t: "Before the flop only raise or fold, never just call, and do not lose any chips." },
    ev: [{ h: 9, who: "lasse", t: "“I have a hut,” says Lasse. “Up at the end of the line, where the train turns around. After the knee I spent a winter there. A woman brought me wood and taught me to play cards. She said: you can't ski any more, but you can still read a slope.” He rubs his knee. “When she left, she put a card on the window sill. It is still there. I have never touched it.”" }],
    w: "“No braking,” says Lasse. He gets up, which takes him a moment, and gives you his hand. “I would have taken you along in my team.”",
    l: "“There it was,” says Lasse. “The little brake. You heard it yourself, didn't you?”" },
  { t: "A good story", a: `Vera has let the others wait for 20 minutes. Then she comes, sits down and looks only at you. “I know what they have told you,” she says. “That I bet the most that night. That's right. I had 2 aces.”
Nobody at the table says a word.
“Up here a good story is worth more than good cards,” says Vera. “Tell me one.”`,
    aim: { k: "win", n: 1, air: 2, t: "Win a pot with a bluff on the turn or on the river." },
    ev: [{ h: 10, who: "vera", t: "“You ask everybody where she is,” says Vera. “You should ask why nobody has looked for her. 5 people are robbed, and not one of us went to the police.” She looks at her nails. “Don't you think that is strange? I have always thought so. I have just never said it out loud.”" }],
    w: "“You had nothing,” says Vera. It is not a question. “I knew it, and I still believed you.” She turns a chip between her fingers. “That is exactly how I did it, back then.”",
    l: "“You tell the truth too often,” says Vera. “That is an expensive habit up here.”" },
  { t: "Oysters", a: `Theo has decided that somebody should win something from him tonight. “Whoever takes my last chip gets 40 on top,” he says, and has oysters brought up. “I've been lucky all week. It's getting boring.”`,
    rule: { price: ["theo", 40], play: { theo: { style: "station", own: { glue: 1.7, big: 1.3, bold: 1.3 } } } }, aim: { k: "win", n: 1, lost: ["theo", 20], t: "Win a hand in which Theo loses 20 chips or more." },
    ev: [{ h: 8, who: "theo", t: "“I have bought the old station, did you know that?” says Theo. “It comes down in spring. Apartments. Only the waiting room above platform 1 gives me trouble. Somebody has rented it, for 23 years, for the last Saturday of every year. Paid in advance, in cash. I can't find out who.”" }],
    w: "“Finally!” says Theo. He pushes the oysters over to you. “You have no idea how nice it is to lose to somebody who is happy about it.”",
    l: "“Everybody is so careful with me,” says Theo. “As if I could break.” He eats the last oyster himself." },
  { t: "46 pins", a: `Zoe has not slept. “46 pins,” she says. “I've asked all of them when they got their card, and everybody remembers the day. It was always the same. It had snowed, or the engine was broken, or there was a tree on the line. She didn't live in any of these places. She was only passing through.”
She puts her telephone away. “And tonight you play without your coach. I learned it without one, too.”`,
    rule: { mute: 1 }, aim: { k: "clean", n: 82, t: "Play without the coach, and still at least 82% like the coach." },
    ev: [{ h: 9, who: "zoe", t: "“Do you know what I don't understand?” says Zoe. “Somebody has a deck of cards that could give them away. They could burn it. It takes 5 minutes. And what does she do? She carries it through the whole country and gives it to people who will keep it for ever.” She shakes her head. “That's not hiding something. That's a backup.”" }],
    w: "“So it's in your head now, and not only on the screen,” says Zoe. She sends you the map. 46 pins, and under the first one she has written: go.",
    l: "“That's what it's like without a net,” says Zoe. She sends you the map anyway. 46 pins. “You'll have a lot of time to practice.”" },
  { t: "Vanilla", a: `Hart has brought only one frame tonight. In it lies an old card, soft like cloth. “Smell it,” he says. “I have had it for 6 years, and I noticed it only today. Vanilla. I know that smell, and I don't know from where.”{sold? Then he takes your 2 of clubs out of his pocket. “This one smells of it even more. I would like to give you the chance to win it back.”|}`,
    aim: { k: "win", n: 1, lost: ["hart", 10], t: "Win a hand in which Hart loses 10 chips or more." }, back: "2c",
    ev: [{ h: 10, who: "hart", t: `Hart looks for his telephone in his coat and puts things on the table: keys, a train ticket, a toy watch made of yellow plastic. He sees that you are looking at it. “My first one,” he says. “I was 6. It has never told the right time.”
On a fridge not far from here hangs a photo of a boy with a watch that is far too big for him.` }],
    w: "{sold?Hart gives you the 2 of clubs. “Won is won,” he says. |}He smooths the edge of the table with his thumb. “Do you know what is funny? I collect cards, and I don't even like to play. My mother does. She never lets go of a pair.”",
    l: "“Another time,” says Hart. He smooths the edge of the table with his thumb. “Do you know what is funny? I collect cards, and I don't even like to play. My mother does. She never lets go of a pair.”" },
  { t: "The big slope", a: `Lasse has put out 600 chips for everybody. “This is the big slope,” he says. “3 times as high. Down there a mistake costs you a hand. Up here it costs you the winter.”`,
    rule: { stack: 600 }, aim: { k: "cost", n: 12, t: "Give away no more than 12 chips with your mistakes after the flop, with 600 chips in front of you." },
    ev: [{ h: 8, who: "lasse", t: "“Last week somebody came up to the hut,” says Lasse. “Gray suit, leather shoes, in the snow. He wanted to buy the card from my window sill. I said no. So he sat down, and we played until it got light.” He thinks about it. “He did not fold a single pair. I gave him soup.”" }],
    w: "“All the way down, and you're still standing,” says Lasse. He takes a photo of you. “For the wall in the hut. There is still some space next to the card.”",
    l: "“You caught an edge,” says Lasse. “It happens to everybody on that slope. The only question is whether you go up again.”" },
  { t: "The key", a: `Vera has put a key on the table. It is as long as a hand and has a wooden tag on it: waiting room, platform 1. “On the last Saturday of the year we meet there,” she says. “5 people, 6 chairs. We play until it gets light, and nobody says a word about that night. For 23 years.”
She pushes the key a little way in your direction. “I'm tired of it. Come and ask us something.”`,
    aim: { k: "ahead", of: ["vera", "zoe", "lasse"], n: 2, t: "Finish ahead of at least 2 of the 3 thinkers: Vera, Zoe and Lasse." }, pay: .5,
    ev: [{ h: 10, who: "vera", t: "“I didn't have 2 aces,” says Vera suddenly. She says it to the window. “I had nothing. A 6 and a 3. I bet my name on a 6 and a 3, because I thought that Alma would fold. She always folded when I looked at her like that.” She turns around. “She was the only one who knew that I was bluffing. And she has never told anybody.”" }],
    w: "“Ahead of us,” says Vera. “That is new. Then you may have the key, too.” It is heavier than it looks.",
    l: "Vera picks up the key and weighs it in her hand. “Not tonight,” she says. And then: “Take it anyway. You will need it before I do.”" }
] });

// the last table is no season, only one evening a year. The card has been lying on it all the time
Nt.add({ id: "last", who: ["walt", "magnus", "cleo", "vera", "joy"], from: "The waiting room above platform 1", card: { id: "Ac", no: 20, t: "The card that never came",
  a: `In the middle of the table, right under the lamp, a card has been lying face down for 23 years. “It is the one that would have come next,” says Walt. “Nobody has ever turned it over.”
You have won. So you turn it over. The ace of clubs. And on its back is a number in pencil.
“That was not there last year,” says Magnus.
It is very quiet. Then you say it. “She sent everybody their money back.”
Walt looks at Magnus. Magnus looks at Cleo. “You, too?” And then all of them talk at the same time, for the first time in 23 years. Only Joy says nothing. She smooths the tablecloth with her thumb, as if there were a fold in it.
“But then,” says Cleo, “why did she turn off the light?”
Down on platform 1 stands the night train. The conductor looks up at the lit window, and then at you. “Where to?” she asks.
There are 46 pins in the map.` }, nights: [] });
})(typeof self !== "undefined" ? self : this);
