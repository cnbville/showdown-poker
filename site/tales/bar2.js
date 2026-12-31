/* The second season of the back room: 10 more nights with Lou, Rita, Hart, Otis and Walt, right after the ones in home.js. One small story: the city writes that the door needs a handle, and Walt does not want one.
   Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Nt = typeof module !== "undefined" && module.exports ? require("../js/nights.js") : root.Nights; if (typeof module !== "undefined" && module.exports) require("./home.js");

Nt.more("bar", [
  { t: "A letter from the city", a: `Walt's door has a handle. It is an old beer tap, and it hangs a little crooked.
Inside Walt reads out a letter. The door of a bar needs a handle, writes the city, and in 10 nights somebody will come and look at it. He folds the letter until it is very small and pushes it under the short leg of the table.
“Good for something after all,” he says.
Lou polishes a glass that is clean already. “I only wanted to help,” he says. “It drips a little.” So does the table tonight: 1 more chip in every hand.`,
    rule: { ante: 1 }, aim: { k: "win", n: 1, trap: 1, t: "Let it run a little first: check a pair or better after the flop, and win that hand." },
    ev: [{ h: 6, who: "lou", t: `Somebody rattles at the door. Lou looks through the hole. Outside stands a man with an empty glass. He holds it under the handle and pulls.
“Nothing is coming out,” he says.
“It's a door,” says Lou.
“Then why does it have a tap?”
Lou closes the hole. He has no answer to that.` }],
    w: `“First you let it run a little,” says Lou. “It's the same with beer. Whoever is in a hurry gets a glass full of foam.” He looks over at his door, and he is proud of it. “With a tap everybody knows where they are.”`,
    l: `“All foam,” says Lou, and he means your best hand. “You have to let it run a little first.” He looks over at his door, and he is proud of it. “With a tap everybody knows where they are.”` },

  { t: "A door in B flat", a: `The tap lies on the counter again. Now the slide of a trombone is screwed to the door.
You pull. The handle gets longer. You pull again, and it gets longer still. When you are standing on the other side of the street, the door is still shut.
“A handle is a handle,” says Rita when she lets you in. Walt looks at her the way people look at a wet dog.
“I've looked at small screws all day,” says Rita, and she puts her cards under her hat. “Tonight I don't look at anything.”`,
    rule: { play: { rita: { style: "lag", own: { blind: 1 } } } }, aim: { k: "win", n: 1, again: 1, t: "When somebody has raised before the flop, raise again, and win the hand." },
    ev: [{ h: 7, who: "rita", t: `A long, low note comes in from the street, like a ship. Somebody is pulling at the door.
“A big man,” says Walt, without turning around. “And he pulls with his left hand.”
Lou looks through the hole. The man outside is as big as a wardrobe, and his right arm is in a cast.
“How do you do that?” asks Lou.
“Your move,” says Walt.` }],
    w: `“One raises, the other raises back,” says Rita. “That's a duet.” She looks at you as if there were a free chair in her band. “What do you play?”
“Cards,” you say.
“Everybody starts somewhere,” says Rita.`,
    l: `“I raise, and it goes quiet,” says Rita. “Then it's a solo. I have enough of those.” Walt unscrews the slide and gives it back to her. It is 9 feet long now, and it does not get any shorter.` },

  { t: "2 silver lions", a: `Today there are lions on the door, 2 of them, made of silver. Between them hangs a price tag: $2,400.
“From a bank that does not exist any more,” says Hart. “I lend them to you.”
“And what do you want for them?” asks Walt.
“Nothing.”
It gets very quiet. Nobody in this room has ever heard that word from Hart.
From his own sleeve hangs a price tag, too. “You should know what something is worth to you before you touch it,” he says. “It is the same with every hand.”`,
    rule: { price: ["hart", 40] }, aim: { k: "brake", n: 30, t: "Know your price: no single hand costs you more than 30 chips." },
    ev: [{ h: 8, who: "hart", t: `Every few minutes somebody pulls at the door, and every time Lou looks through the hole.
“Do they want to come in?” you ask.
“No,” says Lou. “They want the lions.”
Hart nods. “That is the trouble with expensive things,” he says. “You always have to sit next to them.” He moves his chair closer to the door.` }],
    w: `“You know your price,” says Hart. “Most people find it out when they have paid it.” Then he takes the lions off himself, with a tiny screwdriver from his inside pocket. He has had it with him all evening.`,
    l: `“That hand was too expensive,” says Hart, in the voice in which other people say that it is raining. Then he takes the lions off himself, with a tiny screwdriver from his inside pocket. He has had it with him all evening.` },

  { t: "With both hands", a: `An oar is nailed across the door. It is longer than the door is wide, and whoever comes along the street has to duck.
“That is not a handle,” says Walt.
“You hold on to it, and it takes you somewhere,” says Otis. “What else is a handle?”
Nobody knows an answer to that.
Tonight you sit right behind him, like in a boat. “Don't pull at everything,” he says over his shoulder. “Some things pull back.”`,
    rule: { gap: "after:otis" }, aim: { k: "lay", n: 1, least: 1, t: "Let go in time: after the flop, fold a pair or a draw when the one who bets really has the better hand." },
    ev: [{ h: 6, who: "otis", t: `Otis knocks on the table. That means that he checks. “I do it like that at your door, too,” he says to Walt. “I knock once. Then I wait until somebody comes.”
“And when nobody comes?” asks Rita.
Otis looks at her as if she had asked what he does when the river does not come. “Somebody always comes,” he says.` }],
    w: `“You let go,” says Otis. “That's the hard part about an oar. Anybody can pull.” Later he takes it down from the door and goes. He needs it to get home.`,
    l: `“You held on,” says Otis. “Then the river has the oar, and the oar has you.” Later he takes it down from the door and goes. He needs it to get home.` },

  { t: "Because of the draft", a: `Tonight there is nothing on the door. It all lies on the table: the tap, the trombone, the lions, and a drawing of an oar.
“I say this once,” says Walt. “No handle.”
“Why not?” asks Rita.
“Because of the draft.”
You have seen a lot of bluffs at this table. Nobody believes this one, and nobody calls it.
“And I don't want to hear another word about it,” says Walt. “Or about anything else.” So tonight nobody tells you how you play, either.`,
    rule: { mute: 1 }, aim: { k: "win", n: 1, air: 1, t: "Win a pot after the flop with a bluff: you bet with nothing, and everybody folds." },
    c: { t: `“And you?” Walt asks you. “Everybody has brought one. Where is yours?”`, o: [
      { l: "Put the bottle opener from your keys next to the lions", mk: "opener", r: `Walt turns it over, twice. “With this one you can at least open something,” he says. He does not give it back.` },
      { l: "Say that you like to knock", r: `Walt looks up. He does not say anything. But he fills your glass himself, right to the top, and nobody can remember when he last did that for somebody.` }] },
    ev: [{ h: 9, who: "walt", t: `For a whole hand only the refrigerator has something to say.
“I can hear all of you think,” says Rita at last.
“Rita,” says Walt.
Outside somebody walks past. Walt listens until the steps are gone. “New shoes,” he says, to nobody.` }],
    w: `“You had nothing,” says Walt. “You looked at me, and you had nothing.”
“And you?” you ask. “With your draft?”
He wipes the table in a place where it has been clean for a while. “It isn't the draft,” he says.`,
    l: `“You never bluff,” says Walt. “It isn't hard. You say it's the draft, and everybody nods.”
Then he hears what he has just said, and he goes to wash a glass.` },

  { t: "Everybody comes in", a: `“For one evening,” Lou has said, and Walt has said neither yes nor no. So now there is a handle from the hardware store on the door. It cost $9, and it works.
A man comes in and looks for the dentist. 2 women ask if this is the opera. A boy only wants to use the bathroom, and behind him comes his whole class.
Lou pours and deals and pours. “A full house!” he says.
Walt sits with his back to the door, and he folds. Walt never folds.`,
    rule: { play: { walt: { style: "rock", own: { bold: .4, glue: .6 } } } }, aim: { k: "often", n: 4, raise: 1, t: "Tonight everybody comes in, and so do you: raise before the flop in 4 hands." },
    ev: [{ h: 8, who: "walt", t: `“Are you ill?” Rita asks Walt.
“I'm listening.”
“To what?”
The door opens and closes, and opens again. Walt does not turn around. “That's just it,” he says. “I don't know who it is.”` }],
    w: `“63 beers, 28 glasses of water and 1 tooth,” says Lou. Then he looks over at Walt, who is sitting alone at the big table. “I thought he would like it,” he says. He gets the screwdriver and takes the handle off the door again. Nobody has asked him to.`,
    l: `“Everybody came in tonight,” says Lou. “Only you didn't.” Then he looks over at Walt, who is sitting alone at the big table. “I thought he would like it,” he says. He gets the screwdriver and takes the handle off the door again. Nobody has asked him to.` },

  { t: "Nobody has ever heard him knock", a: `“He hears it,” says Rita. “Before Lou has even looked through the hole.” So now everybody has to go out and knock, one after the other, and Walt sits with his back to the door.
“Lou, with a tray,” says Walt. “Hart. Otis. Rita, and stop that.” All of them right.
“Nobody has ever heard Walt knock,” says Lou. “Not on a door, and hardly ever on the table.”
“Then find him,” Rita says to you, and hands out paper bags with holes in them: a fox, an owl, a bear, a cat and a hare.`,
    rule: { masks: 1 }, aim: { k: "who", of: "walt", ask: "Which paper bag is Walt?", t: "Find out who under the paper bags is Walt. Say it here before the last hand is over." },
    c: { t: `But first it is your turn. You stand in front of the door in the dark. How do you knock?`, o: [
      { l: "2 times, and then a small one", mk: "knocksmall", r: `“2, and then a small one,” says Walt inside. “As if the first 2 had been too loud.” You stand there in the dark and feel caught.` },
      { l: "3 times, and loud", mk: "knockloud", r: `“Somebody who wants money,” says Walt inside. Lou opens the door, and Walt turns around and sees you. “So I was right,” he says.` },
      { l: "Once, and then you wait", mk: "knockonce", r: `“Otis,” says Walt inside. Then for a long time nothing. “No,” he says. “Otis doesn't move his feet.”` }] },
    ev: [{ h: 4, t: `{@lou} carries 6 full glasses around the table and does not spill a drop, although there are only 2 small holes in the bag.` }, { h: 9, t: `{@rita} drums a march on the edge of the table. “Stop that,” says somebody from under one of the other bags.` }],
    w: `Walt pulls the bag off his head. “How did you know?”
“You never knock,” you say.
He laughs so hard that the bag in his hand rustles. Then he looks at the door for a while. “That's all I want,” he says. “I want to know who it is.”`,
    l: `Walt pulls the bag off his head. “I knew you after 3 hands,” he says, and that surprises nobody. Then he looks at the door for a while. “That's all I want,” he says. “I want to know who it is.”` },

  { t: "The small print", a: `Hart would like to see the letter. So Lou lifts the table and pulls it out from under the leg. Now the table slopes, and everything that is round rolls over to Hart.
He reads for 20 minutes, with a magnifying glass: the front, the back, and the stamp. “People write down what they want,” he says. “But you have to read what is really there.” He looks at you over the edge of the glass. “It is the same with cards.”`,
    rule: { foe: ["hart", 300] }, aim: { k: "read", n: 1, t: "Say what somebody holds, and be right. You can say it above the buttons when only one player is left against you." },
    ev: [{ h: 9, who: "hart", t: `“Here,” says Hart, and puts his finger on a line. “The door needs a handle.”
“We know,” says Walt.
“It does not say on which side.”
Nobody moves. You can hear how all of them think the same thing at the same time. Then Lou goes and gets the screwdriver.` }],
    w: `“You read what is there,” says Hart. He folds the letter, and Lou pushes it back under the table. On the inside of the door there are 4 handles now{opener? and a bottle opener}, one below the other. “With an office,” says Hart, “more is always better.”`,
    l: `“You read what you wanted to read,” says Hart. “Most people do that with letters, too.” On the inside of the door there are 4 handles now{opener? and a bottle opener}, one below the other. “With an office,” says Hart, “more is always better.”` },

  { t: "Otis knocks once", a: `It rains so hard that Lou has to shout. “Nobody goes out in this weather,” says Walt. “Whoever is in stays in.” He means the pots, too.
Otis' chair is empty.
“He is never late,” says Rita.
“I'll hear him when he comes,” says Walt. A little later he says it again.`,
    rule: { come: ["otis", 6] }, aim: { k: "stay", n: 50, min: 2, t: "Whoever is in stays in: when somebody bets after the flop, call or raise at least every 2nd time. At least 2 bets have to come." },
    ev: [{ h: 5, who: "otis", t: `Lou opens the door to put out the empty bottles. Otis is standing there. The water runs out of his sleeves.
“How long have you been here?” asks Lou.
Otis looks up at the sky. “An hour.”
“And why didn't you knock?”
“I knocked,” says Otis.` }, { h: 10, who: "walt", t: `“It was the rain,” says Rita. “Nobody could have heard that.”
“Last year it rained just as loud,” says Walt. “And I heard him.”
Nobody knows what to say. Otis looks from Walt to the door, and from the door to the ceiling, for a long time.` }],
    w: `“You stayed,” says Otis. Then he takes a fishing line and a red float out of his pocket. He ties one end to the tap on the door and leads the line over a nail in the ceiling, until the float hangs above Walt's chair. “When it dances, somebody is there,” he says. “You have good eyes.”`,
    l: `“You were outside a lot, too,” Otis says to you. Then he takes a fishing line and a red float out of his pocket. He ties one end to the tap on the door and leads the line over a nail in the ceiling, until the float hangs above Walt's chair. “When it dances, somebody is there,” he says. “You have good eyes.”` },

  { t: "The man from the city", a: `Walt is wearing a tie. Lou has combed his hair, Rita has tuned the trombone, Hart has polished the lions, and Otis has come on foot, because his oar is needed here.
“An evening like any other,” says Walt, and he gives everybody twice as many chips as usual, so that it looks like something.
The red float hangs above his chair and does not move. Everybody pretends not to look at it.
“People from an office want to see something,” says Walt. “So show something.”`,
    rule: { deep: 2 }, aim: { k: "win", n: 1, show: 1, pot: 30, t: "Show the city something: win a pot of 30 chips or more with your cards on the table." },
    ev: [{ h: 6, who: "walt", t: `Nobody has heard anything. But the float is dancing.
Walt gets up and goes to the door himself. Outside stands a thin man with a folder, and his hand is still in the air.
“You open?” he asks. “I always knock very quietly. Most of the time nobody comes, and then I can go home.”` }, { h: 11, who: "walt", t: `The man looks at the door from the outside. Nothing. Then he looks at it from the inside, and he counts. “5,” he says. {opener?“And a bottle opener.”|“And a fishing line.”} He writes it down. “A door needs only one.”
“We didn't want to take a risk,” says Walt.
The man closes his folder and looks at the table. “Is that chair free?”
“The chair is free,” says Walt. “Everything after that costs something.”` }],
    w: `“The city has seen something tonight,” says Walt. He holds the door open for you. “And your knock, I know it now.”
The next evening you stand outside.{knocksmall? You knock 2 times, and then a small one.}{knockloud? You knock 3 times, and loud.}{knockonce? You knock once, and then you wait.} Nobody looks through the hole. The door just opens.`,
    l: `“The city has not seen much of you tonight,” says Walt. He holds the door open for you. “But your knock, I know it now.”
The next evening you stand outside.{knocksmall? You knock 2 times, and then a small one.}{knockloud? You knock 3 times, and loud.}{knockonce? You knock once, and then you wait.} Nobody looks through the hole. The door just opens.` }
]);
})(typeof self !== "undefined" ? self : this);
