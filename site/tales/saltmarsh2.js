/* Saltmarsh, the second visit: the night train whistles for Piet, and 412 geese think that it means them. What the parts of a second visit mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "saltmarsh2", of: "saltmarsh", shape: "long", after: 18, mid: 3, hints: 4, f: ["night", 18], lesson: "lc-thin",
  line: "The night train whistles for Piet. 412 geese think that it means them.", skill: "Bet so that they still come along",
  how: "The first time it was about what they see of you. Now it is about not losing them. When you have a good hand, you want somebody behind you until the last card. So do not get too fast. Bet an amount that a worse hand still pays, and bet the last card, too, when your hand is only good and not great. When nobody follows you any more, you were too big. And when somebody suddenly overtakes you, let them fly ahead.",
  letter: ["maren", `Geese 412. That is correct, and it is the only thing here that is correct.
Since that Friday with the hole they get up at 10 past 2, when your train whistles for Piet, and fly after it. In the morning they come back, some of them on foot. It is November. They should have been in the south for 5 weeks.
He is so happy about the whistle. None of us dares to tell him.
Please come. We will see on Monday if you do. Maren`],
  now: {
    maren: { style: "lag", own: { bold: 1.1 }, habit: "Maren has not slept properly for months. She flies up at every sound and raises with half of her hands, but she comes down again just as quickly.", beat: "Call her before the flop when you act after her. As soon as she gets quiet, the pot is yours.", first: "Geese 412, visitors 1, sleep 0.", up: "I closed my eyes for a moment. That was the moment.", down: "I am awake. I am always awake." },
    folkert: { style: "rock", own: { glue: .8 }, habit: "Since the night with the hole Folkert believes everything, even Australia. When you tell him a story with your chips, he believes that, too, and he folds.", beat: "Tell him something. He does not come and look any more. But when he puts in chips himself, he has seen it.", first: "I have touched the train. It is really there. And now I do not know where to stop.", up: "You said that you had it. So I thought that you had it.", down: "This time I did look. Only quickly." }
  },
  a: `The geese are asleep. It is noon, and they lie in the meadow like 412 gray stones. “They work nights now,” says Maren. She has dark rings under her eyes.
At 10 past 2 the night train whistles 3 times, long and clear, and Piet stands at the railway and swings his lamp. Then the whole meadow gets up. 412 geese fly over your heads, so low that you can feel the wind, and follow the last carriage into the dark.
“They think that she knows the way,” says Maren.
“Has he noticed it?” you whisper.
“He is blind,” says Piet. “He is not stupid.”`,
  b: `The salt marsh goes by in the dark, and it is quiet. The conductor stands in the open door of the last carriage and holds her lamp. “I always thought that I was doing it for him,” she says.
It is 10 past 2. Then both of you hear it, far away at the railway, through 2 fingers, 3 times.
She swings her lamp. She wants to whistle back. She takes a breath and purses her lips, and only air comes out. She tries it 3 times.
“It does not work,” she says at last. “You cannot whistle while you are smiling.”`,
  parts: [
    { t: "3 o'clock: 824 wings", by: "folkert", a: `The next night the train stops in the middle of the marsh, for the 2nd time in its life. The conductor holds up her lamp. 5 people get on, 1 shovel and 1 eel. “I will whistle every mile,” she says, “and we will go a little slower than usual. Where the line comes close to the sea, there is a bay with 20,000 others. They know the way.”
So you sit in the last carriage with the windows open, and behind you 824 wings beat the air.
Folkert has put his hand flat on the wall. For 66 years he has thought that the train could be painted on. “It is real,” he says. “It is even heated.”`,
      must: { k: "net", n: 0, t: "Do not lose any chips in the first hour." }, aim: { k: "win", n: 1, bets: 1, show: 1, t: "Bet or raise after the flop, still have somebody behind you at the end, and win that hand." },
      ev: [{ h: 6, who: "piet", t: "The whistle comes, 3 times. Piet has never been on the inside of it. He holds his head to one side. “From out there it sounds like somebody who is going away,” he says. “In here it sounds like somebody who is there.”" }, { h: 13, who: "wiebke", t: "“If one of them flies in a hole in the air?” asks Hauke. “There are no holes in the air,” says Wiebke. She has brought her needle all the same." }],
      w: "Maren leans out of the window, with her ear first. She has never counted like that. “412,” she says and is quite surprised. Folkert has tried out every seat in the carriage. Now he sits on the first one again. “Real,” he says and closes his eyes. A moment later he opens one of them, just to be sure.",
      l: "“You were too loud,” says Piet. “In here nobody followed you any more. Out there they do.” Maren leans out of the window, with her ear first. “412,” she says and is quite surprised. Folkert has tried out every seat in the carriage. “Real,” he says and closes his eyes. A moment later he opens one of them, just to be sure." },
    { t: "4 o'clock: At the front", by: "maren", f: ["night", 16], rule: { btn: "maren", turns: [[4, { btn: "hauke" }], [7, { btn: "me" }], [13, { btn: "piet" }]] }, a: `“They take turns,” says Maren. “The one at the front has the wind in its face. When it gets tired, it falls back, and the next one flies ahead. Nobody has to say anything.”
“And now the locomotive is at the front,” says Hauke.
“Exactly. It never gets tired. So they have forgotten how it goes.”
You sit there for a while and listen to somebody forgetting something.
“Then at least we should know it,” says Wiebke. So you practice it at the table. Maren gets the dealer's button for 3 hands, then Hauke for 3 hands, then you for 6, and in the end Piet.
“Why do I get 6?”
“You have slept the most,” says Maren.`,
      must: { k: "net", n: 0, t: "Do not lose any chips in this hour." }, aim: { k: "win", n: 2, from: 7, by: 12, t: "From hand 7 to hand 12 you fly at the front. Win 2 of these 6 hands." },
      ev: [{ h: 3, who: "maren", t: "“Now you,” says Maren and gives the button to Hauke. He weighs it in his hand. “It is light,” he says. “That is what they all think at first,” says Maren and leans back, for the first time in weeks." }, { h: 6, who: "hauke", t: "Hauke pushes the button over to you. “It is strange,” he says. “I always walk 10 steps behind somebody. At the front there is nobody whose back you can look at.”" }, { h: 12, who: "piet", t: "“My turn,” says Piet and holds out his hand. Nobody has told him. “You breathed out,” he says." }],
      w: "“I would fly behind you as far as Africa,” says Hauke. He does not even like to go to the next village. Then Maren raises her hand, and it gets quiet. Outside one of them has called, and another one has answered, farther ahead. “They have changed places,” she whispers. “They still know it.” Her pencil trembles, but that is the train.",
      l: "“At the front you get tired,” says Hauke. “That is no shame. You fall back, and somebody else does it for a while.” Then Maren raises her hand, and it gets quiet. Outside one of them has called, and another one has answered, farther ahead. “They have changed places,” she whispers. “They still know it.” Her pencil trembles, but that is the train." },
    { t: "5 o'clock: 43 are missing", by: "hauke", rule: { blinds: [2, 4] }, a: `“40 are missing,” says Piet suddenly. He sits at the open window. “No. 43.”
“Nobody can hear that,” says Folkert. Then he believes it.
The train has gotten too fast. It is 4 minutes late, as always, and the driver would like to be on time just once. Hauke takes his shovel and walks to the front through all the carriages. Nobody knows what he says up there. But the wheels turn more slowly, and the wings come closer again.
“On my dike nobody has ever gotten lost,” says Hauke when he is back. He puts his chair at the very end of the carriage, facing backward. “And now for twice as much, or I will fall asleep.”`,
      must: { k: "net", n: -20, t: "Do not lose more than 20 chips in this hour, with the high blinds." }, aim: { k: "all", t: "Nobody gets lost: at the end of the hour everybody at the table still has chips, you too." },
      ev: [{ h: 5, who: "folkert", t: "“If the train is real,” says Folkert, “then the towns are real, too, the ones that it comes from. And the people in them.” He looks out into the dark. “There must be hundreds of them,” he says." }, { h: 12, who: "hauke", t: "“The last one limps,” calls Hauke from the end of the carriage. “You cannot limp in the air,” says Wiebke. Hauke looks for a long time. “It does, though,” he says. “I will stay with it.”" }],
      w: "“All of them,” says Piet after a while. You do not ask how he knows. Hauke has fallen asleep on his chair, with his shovel in his arm. He sleeps exactly 10 steps behind the last row of seats. Wiebke has measured it.",
      l: "“You flew too low,” says Piet to you. “It happens in the dark. But out there it is all of them again.” Hauke has fallen asleep on his chair, with his shovel in his arm. He sleeps exactly 10 steps behind the last row of seats. Wiebke has measured it." },
    { t: "6 o'clock: 9 moons", by: "wiebke", rule: { hints: 0 }, a: `Something bangs against the window, and then once more. “It is the light,” says Wiebke. “From out there we look like 9 moons in a row. Nobody can fly past that.”
So the conductor goes through the train and turns off the lamps, one carriage after the other. In the sleeping car they complain. Then somebody opens a window there, and it gets very quiet. In every carriage people in pajamas are standing in the dark and listening.
Now there is only Piet's lamp on the table. You see your cards and 5 pairs of hands. “That is about as much as I see,” says Piet. He sounds like somebody who has invited you to his house.`,
      c: { t: "In the aisle stands a goose. It came in through the window, and it looks at you as if you were sitting on its seat.", o: [{ l: "Give it the seat at the window", mk: "saltgoose", r: "The goose walks past you, jumps onto the seat and looks out. Now and then it says something to the ones outside. “Geese 411, passengers 1,” writes Maren." }, { l: "Put it out again, with both hands", mk: "saltout", r: "It bites you in the thumb, and then it is outside, much faster than you would have thought. “412,” says Maren. Wiebke already has the thread in her hand. “The thumb first or the sleeve?” she asks." }] },
      must: { k: "net", n: -10, t: "Do not lose more than 10 chips in the light of one lamp." }, aim: { k: "read", n: 2, t: "Say twice what somebody holds, and be right." },
      ev: [{ h: 7, who: "wiebke", t: "“I have looked at your hands the whole night,” says Wiebke to Folkert. “You hold on to your cards as if they were a railing.” “I am on a train,” says Folkert. “I do not know how one does that.”" }, { h: 14, who: "maren", t: "“And what do you do when they are gone?” asks Wiebke. “Sleep,” says Maren at once. She thinks about it. “And then count,” she says. “Seals, or something. Until March.”" }],
      w: "“You can do it with your ears by now,” says Piet and pushes your chips over, right to where you are sitting. He is not out by an inch. In the sleeping car somebody starts to clap very quietly when they fly past the window. Somebody else says “Shh”.",
      l: "“You were still looking,” says Piet. “It takes a while. For me it took 2 years, and I had no choice.” In the sleeping car somebody starts to clap very quietly when they fly past the window. Somebody else says “Shh”." },
    { t: "7 o'clock: 20,000", by: "piet", rule: { mute: 1 }, a: `It is getting light. The land is as flat as a plate, and behind it something glitters. You hear them before you see them. It sounds like rain on a very big roof. “20,000,” says Maren. She does not count them. She only puts her hand over her mouth.
“Now you have to be quiet,” says Piet to the door.
There stands the conductor. The next mile has come, and she has already taken a breath. She lets it out again.
It is strange to hear a train that does not whistle. Behind you the wings go on beating, straight ahead, as they have learned it. Nobody at the table says a word. The coach does not, either.`,
      must: { k: "net", n: -10, t: "Do not lose more than 10 chips in this quiet hour." }, aim: { k: "never", what: "call", t: "Fly ahead, or let the others go: do not call a single raise before the flop." },
      ev: [{ h: 6, who: "maren", t: "“There,” whispers Maren. One goose has turned its head to the left. That is all. It goes on flying straight ahead, but it looks to the left." }, { h: 12, who: "piet", t: "“1,” says Piet. A little later he says: “3. 11.” Then he does not say any more numbers. Behind the train it gets quieter and quieter, as if somebody was slowly pulling a cloth off a table." }],
      w: "Then you only hear the wheels. Far out over the water there is a dark line. It bends, and then it has a point, and at the point somebody is flying who has the wind in the face. “They did not even turn around,” says the conductor. “No,” says Piet. “That is how you know that it went well.”",
      l: "“You went along when you should have let go,” says Piet. “I know that.” Then you only hear the wheels. Far out over the water there is a dark line. It bends, and then it has a point, and at the point somebody is flying who has the wind in the face. “They did not even turn around,” says the conductor. “No,” says Piet. “That is how you know that it went well.”" },
    { t: "8 o'clock: 411", by: "maren", a: `The sun is up, and Folkert cuts the eel into 7 pieces, because the conductor gets one, too. Maren has opened her notebook at the last page of the year. She writes: GEESE 411. Then she looks at the number for a good while.
“I was out by one before,” she says. “Last year. I know which one it was.”
{saltgoose?On the seat at the window something wakes up, stretches its neck and looks at all of you with great reproach.|Behind the last row of seats lies Hauke's jacket. It has started to move, and now it has a neck.}
It has overslept. “The loudest one of all,” says Piet. “All night long it told the others where to go. And then it lies down.”`,
      must: { k: "net", n: 10, t: "Win at least 10 chips in the last hour." }, aim: { k: "ahead", of: ["maren", "piet"], n: 2, t: "Win more in this hour than Maren, and more than Piet." },
      ev: [{ h: 6, who: "", t: "The conductor holds a cup of coffee in both hands. “412 passengers without a ticket,” she says. “For months. I always thought that it was the wind.” She drinks. “I did not look back. That is a habit of mine.”" }, { h: 13, who: "wiebke", t: "“And what will you do now at 10 past 2?” Wiebke asks her. The conductor looks at her lamp, as if it was written there. “The same as always,” she says. “Only without a sound. For a week, so that nobody turns around.”" }],
      w: "At the last curve before the line leaves the sea, Hauke stands at the open door with the goose under his arm. “The others are over there,” he explains to it. “You cannot miss them.” It bites him. Then it is gone. “412,” says Maren and closes the book. She is asleep before it is quite shut. Hauke looks at his thumb. “I am going to miss that,” he says.",
      l: "Your chips have flown south, too. At the last curve before the line leaves the sea, Hauke stands at the open door with the goose under his arm. “The others are over there,” he explains to it. “You cannot miss them.” It bites him. Then it is gone. “412,” says Maren and closes the book. She is asleep before it is quite shut. Hauke looks at his thumb. “I am going to miss that,” he says." }
  ],
  match: { t: "Click, click, click", f: ["duel", 1500, 8], a: `It is the night after that. The meadow is empty, and Maren sleeps with her head on notebook number 32. You sit in the hut on 12 legs, and Piet shuffles.
“I told her that she does not have to whistle for me any more,” he says. “She did not say anything. But I heard her face.”
“And how will you know when she goes by?”
“The last carriage has a flat wheel,” says Piet. “Click, click, click. I have known it for 22 years.”
“Then you never needed the whistle.”
“No,” says Piet. “I did not.”
He deals. 1,500 chips each, and it is a quarter past one.`,
    w: "“You were just slow enough,” says Piet. “I followed you the whole way, and I only noticed it when I was there.” Then he lifts his head. Click, click, click. You do not hear anything. He takes his lamp and goes down the 14 steps. At the bottom he hangs it over his arm, because he needs 2 fingers of the other hand.",
    l: "“You were in a hurry,” says Piet. “I stopped following you at the first card, and you flew on alone. It was very nice to listen to.” He puts the deck together again. “10 past 2,” he says and reaches for his lamp. “When I am back, we do it once more. We have time. They only come back in March.”" },
  last: { me: "AsJd", him: "JcTc", run: "Jh7s3d5c2h", t: "Piet sits down across from you without feeling for the chair. “One hand,” he says. “I will stay behind you as long as I can hear you.”", x: "“I was behind you the whole time,” says Piet. Then he turns his head to where somebody in a uniform coat is standing. She turns off her lamp. His is off already. For a while neither of them says anything, and it is the loudest thing in the whole room." },
  chair: ["A seat facing forward", `“The last Saturday of the year,” says Piet. You have told him about the waiting room above platform 1, about 7 cups, and about a chair on which nobody has sat for 23 years. “That is at the very front of the line, isn't it?”
“At the very front.”
“Then I will take the train,” he says. “Now I know what it sounds like from the inside. The same, only warmer.”
Maren wants to know how he is going to find the platform. Hauke happens to have something to do in that direction that day, he says. He will be about 10 steps behind.
Piet feels for the small wheel on his lamp and turns it down and up again. “I would like to stand in front of her once when nobody has to go by,” he says. “With both lamps off. She will know what I mean.”`]
});
})(typeof self !== "undefined" ? self : this);
