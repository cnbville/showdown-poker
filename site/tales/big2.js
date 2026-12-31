/* The second season of the big game: 10 nights about 6 breakfast cards with a line for other wishes. Read home.js and js/nights.js first. The order never changes, and nothing in here is about the night 23 years ago.
   Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Nt = typeof module !== "undefined" && module.exports ? require("../js/nights.js") : root.Nights;

Nt.more("big", [
  { t: "Other wishes", a: `Theo puts a pile of breakfast cards on the table, the kind that people hang on their door at night. Coffee or tea, an egg for 4 or for 6 minutes, and at the very bottom one line: other wishes.
“Money is boring,” he says. “I have enough for all of us. Everybody writes down something that I can't buy. No names. And then we make sure that it happens.”
“Vera knows every handwriting,” says Zoe.
“Then with the left hand,” says Vera.
“And now show me something,” says Theo and rubs his hands. “At least your cards.”
“Not tonight,” says Vera. “Tonight all of us keep our secrets.”`,
    aim: { k: "win", n: 2, quiet: 1, t: "Keep your secret: take 2 pots because everybody folds to you." },
    ev: [{ h: 5, who: "zoe", t: "6 cards hang on the window handle, with the writing to the glass. “On one of them somebody has ticked the egg, too,” says Zoe, who has peeked. “6 minutes. Who has a wish and orders an egg with it?”" },
      { h: 10, who: "theo", t: "“I once bought a restaurant because it was closed and I was hungry,” Theo tells you. “They cooked for me that same evening. 40 tables, and I was the only one there.” He laughs. “It was very quiet.”" }],
    w: "“You take the chips, and I don't even see a 4,” says Theo. He is really suffering. Then he takes the first card from the handle and reads it out loud. “A letter. A real one, with a stamp.” Everybody looks at Zoe. “It wasn't me!” says Zoe. “What does a stamp even look like?”",
    l: "“At least I got to see something of you,” says Theo gratefully. Then he takes the first card from the handle and reads it out loud. “A letter. A real one, with a stamp.” Everybody looks at Zoe. “It wasn't me!” says Zoe. “What does a stamp even look like?”" },

  { t: "With a stamp", a: `Nobody knows who wants the letter. So everybody has to write to everybody, and that makes 5 each. Zoe has been writing since noon. She has ink on her chin. “How do you delete something?” she asks.
“You cross it out,” says Lasse.
“But then people can still read it!”
“Yes,” says Vera.
Zoe screws the cap back onto the pen. “And then it takes 2 days,” she says. “In 2 days I play 9,000 hands. How did you people stand it?” She turns the egg timer around, and then she puts it away. “Tonight I would like to see somebody wait.”`,
    aim: { k: "win", n: 1, trap: 1, t: "Wait for once: check a pair or better after the flop, and win that hand." },
    ev: [{ h: 5, who: "hart", t: "“What do you write to people who sit across from you 3 times a week?” asks Zoe. “What you do not tell them 3 times a week,” says Hart, very politely, and goes on writing." },
      { h: 10, who: "theo", t: "“I have always dictated,” says Theo and shakes out his hand. Then he holds his letter up against the lamp. “Look at that. I make an L like my father. I didn't know that.”" }],
    w: "“You really waited,” says Zoe. “It was awful. I nearly said something.” 2 days later there are 5 letters in your mailbox. The one from Lasse has only one sentence. In the one from Zoe so much is crossed out that you read those parts first.",
    l: "“You can't do it, either,” says Zoe, and she sounds relieved. 2 days later there are 5 letters in your mailbox. The one from Lasse has only one sentence. In the one from Zoe so much is crossed out that you read those parts first." },

  { t: "The one with the egg", a: `“A snowball fight,” reads Theo. “And an egg, 6 minutes.” Everybody looks at Lasse. “I have seen enough snow in my life,” says Lasse.
So at midnight all of you are standing on the roof terrace in your good shoes, 3 against 2. Hart stays at the door. “Please begin,” he says. “I will hold the coats.”
The first ball from Zoe hits him right in the middle of his tie. Nobody breathes.
Hart lays the coats over a chair, one after the other, very carefully. Then he bends down.
An hour later all of you sit at the table with wet hair. “Everybody throws at the same time,” says Theo. “We will keep that!”`,
    rule: { bomb: [3, 5] }, aim: { k: "win", n: 1, bomb: 1, t: "Win a hand in which everybody has thrown in 5 chips before the deal." },
    ev: [{ h: 5, who: "hart", t: "“Where did you learn that?” asks Zoe and shakes snow out of her hood. “In the yard behind the school,” says Hart. “I always aim a little to the left. Nobody expects it from me.” It almost looks as if he was smiling." },
      { h: 10, who: "theo", t: "“I was hit 14 times!” says Theo. He is still holding a piece of a deck chair. “By everybody! Nobody has ever thrown anything at me.”" }],
    w: "“A good throw,” says Hart. When he leaves, he puts his hands into the pockets of his coat and stops. Somebody has filled both of them with snow. You can see that he is thinking about it. Then he says good night and leaves it in there.",
    l: "“You waited until the others had thrown,” says Hart. When he leaves, he puts his hands into the pockets of his coat and stops. Somebody has filled both of them with snow. You can see that he is thinking about it. Then he says good night and leaves it in there." },

  { t: "Not a word", a: `“One evening on which nobody asks about my knee,” reads Theo, and he puts the card away very quickly. This time nobody looks at anybody.
Lasse sits down. It cracks. There are 11 screws in it, and you can hear every one of them.
“Nice weather,” says Zoe.
“Very stiff,” says Theo. “I mean dry! Dry.”
“Would you like to put your leg up?” asks Zoe. “Your glass. I mean your glass.”
Lasse looks at his cards. “It is an art,” he says, “to leave something alone.” You think that he is talking about poker. You are not quite sure.`,
    aim: { k: "few", n: 5, t: "Leave them alone: call or raise before the flop in no more than 5 hands, and still do not lose any chips." },
    ev: [{ h: 4, who: "lasse", t: "Lasse gets up for a glass of water. Crack. Theo starts to cough, so that nobody has to have heard it. Zoe coughs along. Then Vera, too, and she does it best." },
      { h: 9, who: "theo", t: "The coughing has got around in the hotel. At midnight they send up the doctor. He looks down 4 healthy throats. Then he sees Lasse getting up. “And what have you done to your knee?” he asks." }],
    w: "“So that is what it's like,” says Lasse. “Quiet.” He gets up. Crack. “It hurts when it snows,” he says, all by himself. “And on stairs. Stairs are the worst.” Then he tells you everything about it, for 40 minutes. It is the most that anybody has ever heard from him.",
    l: "“You can leave nothing alone,” says Lasse. “But you did not ask.” He gets up. Crack. “It hurts when it snows,” he says, all by himself. “And on stairs. Stairs are the worst.” Then he tells you everything about it, for 40 minutes. It is the most that anybody has ever heard from him." },

  { t: "Without a face", a: `Vera has laid out 5 letters in front of her, all opened with a knife. “The first card was mine,” she says, before anybody can ask. “I look into faces the whole day, and in every face I see what it wants from me. A letter does not have one. I had to believe what it says.” She looks at Zoe. “I have read yours 3 times. Above all what is crossed out.”
Then she turns the lamp around, and all of you sit in the dark. Only the cards have light.
“Tonight there are no faces for you, either,” says Vera. “Read.”`,
    rule: { secret: 1 }, aim: { k: "read", n: 1, t: "Say what somebody holds, and be right. You can say it above the buttons when only one player is left against you." },
    ev: [{ h: 5, who: "vera", t: "“Yours was the shortest,” says Vera into the dark, in the direction in which Lasse is sitting. “I needed a whole evening for it.” It cracks. “That is what I wanted,” says Lasse." },
      { h: 10, who: "theo", t: "“And mine?” asks Theo. “You write the way you bet,” says Vera. “Much too big.” For a while you hear nothing. “But you mean it,” she says." }],
    w: "“You can read,” says Vera. Before you go, she gives you an envelope. It has a stamp on it, although she could just have said it to you. You open it at home. “You look at the window when you have nothing,” it says. “I tell you that because I like you.”",
    l: "“It takes practice,” says Vera. Before you go, she gives you an envelope. It has a stamp on it, although she could just have said it to you. You open it at home. “You look at the window when you have nothing,” it says. “I tell you that because I like you.”" },

  { t: "2 fingers", a: `“Something that does not work right away,” reads Theo. Zoe turns red up to her ears.
“That's mine,” she says. “Everything I start works after 3 days. It is terrible. Afterward there is nothing left to do.”
Theo is delighted. He can whistle with 2 fingers, so loudly that the doormen of 3 hotels stand up straight. He shows it to her. Somewhere on the 4th floor a light goes on.
Then it is Zoe's turn. It sounds like a bicycle tire.
“At last,” says Zoe.
“You must not be shy,” says Theo. “Half a whistle is only wind.”`,
    aim: { k: "win", n: 1, big: 1, t: "Do not be shy: after the flop bet more than there is in the pot, and win that hand." },
    ev: [{ h: 5, who: "zoe", t: "“Was that better?” asks Zoe. “No,” says the whole table. She beams and writes it down." },
      { h: 10, who: "theo", t: "“I learned it when I had one hotel and no money for a doorman,” says Theo. “I whistled for the taxis myself. Nobody knew that the house was mine. They gave me tips!” He looks into his glass. “I have never been so proud of money again.”" }],
    w: "“That was loud,” says Theo with respect. In the elevator Zoe practices all the way down, with 2 fingers in her mouth. When the door opens on the ground floor, everybody in it wipes their face. “Tomorrow again,” says Zoe happily.",
    l: "“For that nobody gets up,” says Theo. In the elevator Zoe practices all the way down, with 2 fingers in her mouth. When the door opens on the ground floor, everybody in it wipes their face. “Tomorrow again,” says Zoe happily." },

  { t: "7 and 2", a: `It still doesn't work. Zoe has been practicing for 8 days, and nobody has ever seen her in such a good mood. “I am really bad at it,” she tells everybody who comes in. “Not average. Bad!”
Her spreadsheet has a new page. At the top is the whistle, and right below it a 7 and a 2, the worst hand that there is.
“Whoever wins with those 2 tonight gets 12 chips from everybody,” says Zoe. “I would like to see you do something badly for once. And today I don't count the chips. I only count how often.”`,
    rule: { bonus: { card: "72", pay: 12 } }, aim: { k: "most", n: 3, t: "Zoe only counts hands: be one of the 3 who win the most." },
    ev: [{ h: 5, who: "hart", t: "“May I?” asks Hart and puts 2 fingers into his mouth, very politely. Nothing comes out at all. Zoe pats him on the shoulder. “That's good,” she says. “Keep going like that.”" },
      { h: 10, who: "theo", t: "Theo takes the next card from the handle and laughs a little too loudly. “An invitation,” he reads. “Just like that. To whatever there is.” He looks around. “Now who of you never gets invited?” Nobody says anything. Vera looks at him, and then out of the window." }],
    w: "“Often is a number, too,” says Zoe and enters you. In the elevator Vera says: “He has 900 beds and 3 dining rooms. For 20 years nobody has asked him if he has eaten. Everybody thinks that he has.” Zoe takes the fingers out of her mouth. “Then we invite him,” she says. “Who of us can cook?” For 11 floors nobody says a word.",
    l: "“Rarely is a number, too,” says Zoe and enters you. In the elevator Vera says: “He has 900 beds and 3 dining rooms. For 20 years nobody has asked him if he has eaten. Everybody thinks that he has.” Zoe takes the fingers out of her mouth. “Then we invite him,” she says. “Who of us can cook?” For 11 floors nobody says a word." },

  { t: "The tablecloth", a: `Nobody can cook. Vera has lived in hotels for 20 years, Zoe keeps her cables in the oven, and Lasse knows one recipe. And Theo must not find out anything. When he comes in, everybody stops talking. By now he looks into every mirror, in case he has something on his face.
Hart has taken on the tablecloth. He is ironing it in the corridor, in his jacket, and he does it better than the hotel. “I travel a lot,” he says. “You learn that on the way.”
He holds it up against the light. “Not one spot,” he says. “Let us see how long.”`,
    aim: { k: "guard", who: "hart", n: 8, t: "Not one spot: do not lose more than 8 chips to Hart, all hands together." },
    ev: [{ h: 5, who: "theo", t: "Theo comes back from the telephone, and it gets quiet. “Were you talking about me?” he asks. “About the weather,” says Zoe. “It is stiff,” says Lasse." },
      { h: 10, who: "hart", t: "“What do people bring along today when they are invited?” Hart asks you quietly. “Is it still flowers?” He thinks about it. “Or do you say that you did not know what to bring, and then you bring it anyway?” He writes down your answer." }],
    w: "“Not one spot,” says Hart. Then he pushes an envelope under Theo's door, a real one, with a stamp. “Saturday at 8,” it says. “Whatever there is.” For a long time you hear nothing from behind the door. And then somebody whistles, with 2 fingers.",
    l: "“One spot,” says Hart. “But at the back. Nobody will see it.” Then he pushes an envelope under Theo's door, a real one, with a stamp. “Saturday at 8,” it says. “Whatever there is.” For a long time you hear nothing from behind the door. And then somebody whistles, with 2 fingers." },

  { t: "For 400 people", a: `Lasse knows one recipe, and the smallest pot in the hotel kitchen is for 400 people. “Then it is soup for 400,” says Lasse.
At 8 somebody knocks. The owner of 3 hotels stands at the door of his own kitchen, with flowers and with wet, combed hair. “Am I too early?” asks Theo.
He gets the good chair. He is not allowed to help. He eats 3 plates, and he does not reach for his wallet once, although you can see how hard it is.
“And the rest?” asks Zoe and looks into the pot.
“Everybody gets something,” says Lasse. “At cards, too.”`,
    rule: { stack: 400 }, aim: { k: "all", t: "Everybody gets something: at the end all 6 of you still have chips." },
    ev: [{ h: 5, who: "theo", t: "Theo looks around in his kitchen like a tourist. “What is that?” he asks. “A dishwasher,” says Zoe. “And it is mine?” asks Theo." },
      { h: 10, who: "theo", t: "“Do you know what's missing here?” asks Theo. Everybody stops chewing. “Nobody is standing behind my chair,” says Theo, and he sounds so happy that Zoe has to look into the pot again." }],
    w: "“Everybody has something left,” says Lasse. That leaves the soup. So at midnight you go from door to door with it, through the whole hotel. On the 3rd floor a woman in a bathrobe asks who the man with the ladle is. “I'm new here,” says Theo.",
    l: "“One of us has nothing left,” says Lasse. “Then at least soup.” There is enough of it. So at midnight you go from door to door with it, through the whole hotel. On the 3rd floor a woman in a bathrobe asks who the man with the ladle is. “I'm new here,” says Theo." },

  { t: "The last card", a: `Vera gives the cards back tonight, and nobody has told her which one belongs to whom. The knee to Lasse, the whistle to Zoe, the invitation to Theo, who turns as red as a lobster. She lays the snowball fight in front of Hart. It gets quiet.
“And the egg?” asks Vera.
“I was hungry,” says Hart.
The last card is yours. Coffee is ticked on it, and next to other wishes there is nothing at all.
“I can see in everybody what they want,” says Vera. “Not in you. So let us play. Whoever wants something shows it.”`,
    aim: { k: "net", n: 20, t: "Go home with at least 20 chips more than you came with." },
    ev: [{ h: 5, who: "hart", t: "At 2 the elevator opens, and a waiter carries a silver dome to the table. Hart lifts it himself. An egg, 6 minutes. He looks at it for a long time, and then he taps on it, 3 times, very carefully. “Perfect,” he says." },
      { h: 10, who: "zoe", t: "In the middle of a hand Zoe whistles, with 2 fingers, loud and clear. Down in the street 5 taxis stop. Everybody claps, only Zoe looks sad. “And now I need something new,” she says. “Cooking,” say 5 people at the same time." }],
    w: `“You have won, and you look exactly the way you did before,” says Vera. “So it isn't chips.” She hangs your card back on the window handle. “It is the only one in this hotel without a time. When you know it, write it down, and then we make sure that it happens.”
At 7 there is a cup of coffee in front of you. You did tick that one.`,
    l: `“It doesn't bother you at all,” says Vera. “So it isn't chips.” She hangs your card back on the window handle. “It is the only one in this hotel without a time. When you know it, write it down, and then we make sure that it happens.”
At 7 there is a cup of coffee in front of you. You did tick that one.` }
]);
})(typeof self !== "undefined" ? self : this);
