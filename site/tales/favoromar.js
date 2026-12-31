/* A favor for Omar: a passenger who does not say where to, and a street that somebody always leaves out. What the parts of a favor mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "favoromar", favor: "omar", name: "Just drive", shape: "evenings", hints: 4, f: ["night", 16], lesson: "af-they-checked",
  line: "Omar has had a passenger for 3 days, and she doesn't say where to.", skill: "Look at what somebody leaves out",
  how: "Everybody looks at what people do. Look at what they leave out, too. Somebody who bets every good hand and now checks mostly does not have one. So when they have checked behind you, the next bet is yours, even with very little. It works the other way around as well: somebody who never raises, and now does it, has something very good. Beryl takes the small change. On the last card she bets about half the pot with a hand that is only quite good, and with nothing she checks. So do not pay her with your weakest pairs. And when you have more than one pair, raise, because her hand can't stand that.",
  who: ["yuki", "marta", "cleo", "omar", "beryl"],
  people: {
    beryl: { name: "Beryl", he: "she", style: "station", own: { glue: 1.05, bold: .9 }, ploys: { thin: .95 }, next: ["block", "delay", "semi"], temper: 0, who: "63. A gray coat and a small bag. She has been sitting in Omar's taxi since Friday and looks out of the window as if she had to check something.",
      habit: "Beryl goes along nearly everywhere and hardly ever raises. On the last card she asks for a little something, with a hand that is only quite good.", beat: "Bet your good hands on every street. When she bets the last card herself, let go of the weakest pairs, and raise with the good ones.", first: "I like to sit at the front, on the left.", up: "You got off at the right time.", down: "Thank you. Move down to the back, please.", seen: "You looked at me like somebody without a ticket.", ok: "You may talk to me during the ride. I don't allow everybody to do that.",
      face: { skin: "#e6bfa2", hair: ["#9a9994", "bob"], top: ["#7b7f86", "blazer"], glasses: "half", age: 2, jaw: "long", brow: "up", mouth: "flat", back: "#28323c" } }
  },
  a: `Down in the street somebody honks. Omar is standing next to his taxi, and his cap is on the wrong way around. “3 minutes,” he says. “I never need more. The hat, the hands, how somebody shuts the door. Then I know where they want to go before they do.”
The whole town knows that.
“On Friday at noon she got in,” says Omar. “I say: where to? She says: just drive. In the evening she pays, and in the morning she is back. 3 days! I look in the mirror, and what do I see? A coat.” He turns his cap around, and then around again. “You see people when they play. Come with us.”
On the back seat somebody looks at the clock.`,
  b: `Omar does not say a word until Quince Street. In front of number 14 he turns off the engine. “9 years ago an old man ordered me for 4 o'clock,” he says. “With a cake. And I forgot him. Me! Since then I drive around this street.”
“At 20 past 4 he got on my bus,” says Beryl. “He asked if a cake needs a ticket.”
The door is open already. “You are late,” says the old man. A woman looks over his shoulder. “Is that the one who forgot you?” she calls. “I had to hold the cake! For 14 stops! Come in, finally!” They have been married for 8 years.
It is dark when the taxi drives on. “Where to?” asks Omar.
Beryl thinks about it for a long time. “Straight ahead,” she says. “I was never allowed to.”`,
  gift: ["The red button", `“It was loose,” says Beryl. It is the only thing that she has ever taken home from her bus.
STOP, it says on it, in white letters that 38 years of thumbs have nearly rubbed off. You screw it to the wall next to your front door. When you press it, it goes ding, and nothing stops.
But for a moment you know exactly what you want.`],
  parts: [
    { t: "A coat in the mirror", by: "omar", rule: { secret: ["beryl"] }, a: `She is called Beryl. That is all that they know about her, up in Cleo's card room. She sits down at the front, on the left, puts her bag on her knees and folds her hands on top of it.
“And?” whispers Omar after a minute. After 2 minutes he whispers it again.
Then he pulls his chair closer to yours. “I always look at what is missing,” he says. “Somebody gets in without a bag. Somebody doesn't ask what it costs. What people do, they can fake. What they leave out, nobody thinks of that.” He pushes his cap back. “I'll ask you a few questions. So that I don't always have to ask myself.”`,
      must: { k: "quiz", n: 2, t: "Give Omar the right answer to 2 of his 3 questions." }, aim: { k: "guess", who: "beryl", n: 1, t: "Find out how Beryl plays. After 8 hands you can say it in the list of players." },
      ev: [{ h: 6, who: "beryl", t: "Down in the street a bus goes by. Beryl lifts her head and looks at the clock above the bar. “2 minutes,” she says. Nobody knows what she means. Omar writes it on the back of his hand." }, { h: 14, who: "omar", t: "“The sea is nice at this time of the year,” says Omar to his cards. Nothing. “Or the mountains,” he says. “Or a sister. Everybody has a sister somewhere.” Beryl looks at him kindly. “I call,” she says." }],
      quiz: [{ h: 4, who: "omar", t: "“Yuki takes every pot that nobody wants,” whispers Omar. “Now nobody wants it, and Yuki checks, too. What does that tell you?”", o: [["That I should be careful now", 1, "“There you go,” whispers Omar. “When the dog doesn't bark, I don't go into the yard, either.”"], ["That she has lost her courage", 0, "“Yuki?” whispers Omar. “She has that at home in boxes. If she doesn't bark, there is a reason.”"], ["Nothing. That can happen", 0, "“Somebody always does something, and then they don't do it,” whispers Omar. “In my car that is the news of the day.”"]] },
        { h: 8, who: "omar", t: "“Marta calls everything, and she never raises,” whispers Omar. “Say she raises you. What then?”", o: [["Then my pair is not enough any more", 1, "“She has raised her voice only once in 20 years, too,” whispers Omar. “That time it was really burning.”"], ["Then she wants to scare me", 0, "“Marta spends the whole day telling people not to be scared,” whispers Omar. “She has no time for that in the evening.”"], ["Then she is bored", 0, "“After 11 hours in the hospital?” whispers Omar. “She is tired. Tired people don't raise for fun.”"]] },
        { h: 12, who: "omar", t: "“Somebody bets on the flop, you call,” whispers Omar. “On the turn they check, and you check, too. On the river they check again. What is missing?”", o: [["2 bets. With a good hand they would have asked for more", 1, "“So the pot is lying in the street,” whispers Omar, “with the engine running. Get in.”"], ["2 cards", 0, "“That was a joke, I hope,” whispers Omar, and counts the cards on the table to be on the safe side."], ["Nothing. They are waiting for me with something very good", 0, "“Once they wait, perhaps,” whispers Omar. “But 2 times in a row? Nobody waits that long for a taxi.”"]] }],
      w: "“You see what is missing,” says Omar on the stairs. “Most people only see what is there.” He nearly sounds happy. Then he holds the car door open for Beryl. “Where to?” he asks, as if it had only just crossed his mind. “Just drive,” says Beryl.",
      l: "“Don't take it to heart,” says Omar on the stairs. “I have had 3 days, and I know less than you.” Then he holds the car door open for Beryl. “Where to?” he asks, as if it had only just crossed his mind. “Just drive,” says Beryl." },
    { t: "6 drivers, 6 theories", by: "omar", who: ["omar", "+wild", "+callers", "+solid", "beryl"], rule: { jar: 1 }, a: `Behind the station the taxi drivers have a hut. It is as big as a wardrobe, and it has a stove, a telephone, and a table that somebody left in a trunk once. By now all of them have heard about it.
“She wants to go to the sea,” says one of them. “To a man,” says the next. “Away from a man,” says the 3rd. “She is from the tax office,” says the 4th, and then it is quiet for a while.
Beryl sits in the middle of them and drinks tea.
One chip of every pot goes into Omar's cap, for whoever finds out. And because nobody in this hut has ever found out anything, the winner of the last hand gets it.`,
      must: { k: "win", n: 2, t: "Win 2 hands, so that the drivers listen to you." }, aim: { k: "win", n: 1, from: 14, t: "Be awake when the cap is full: win one of the last 3 hands." },
      ev: [{ h: 5, who: "beryl", t: "Outside a bus goes by, and all the cups rattle. “The 7,” says Beryl. She has not even turned her head. “It is 3 minutes late.” The drivers look at each other. One of them looks out of the door. “It was the 7,” he says." }, { h: 11, who: "omar", t: `The telephone rings. Omar listens, and his mouth stays open. “The bus depot,” he says, with his hand over it. “They are looking for somebody. 63, gray coat. Since Friday a cake has been waiting there.”
Everybody looks at Beryl. The oldest of the drivers takes off his cap. “The 4,” he says. “You are the 4!”
“For 38 years,” says Beryl.` }],
      w: "“26 years I have been driving behind you!” says Omar. He has to sit down. “I only know you from behind. You brake when the light is yellow!” “That is what it is there for,” says Beryl. “And I have had you in my mirror for 26 years.” She takes a sip of tea. “You never signal.”",
      l: "“You were quiet tonight,” says Omar to you. “I would be quiet, too, if I could.” Then he looks at Beryl. “26 years I have been driving behind you! You brake when the light is yellow!” “That is what it is there for,” says Beryl. “And I have had you in my mirror for 26 years. You never signal.”" },
    { t: "A cake for the 4", by: "beryl", who: ["+callers", "omar", "+wild", "+solid", "beryl"], f: ["night", 18], a: `In the big hall of the depot there are paper garlands, and 40 bus drivers are standing around a cake that looks like a bus. It is 4 days old. On Friday Beryl drove her last round. They were all waiting at the front door with candles. She hung up the key, went out at the back, and got into a taxi.
Omar beams. “So here is where you wanted to go,” he says. “You only didn't dare. I knew it!”
“No,” says Beryl. “I did not want to come here at all.” Then she looks at the cake for a while. “But it is nice.”
Somebody pulls out a chair for her, at the front, on the left.`,
      c: { t: "“They want a speech,” Beryl whispers to you. “I have only ever said the names of the stops.”", o: [
        { l: "“Then say the stops”", mk: "berylstops", r: "Beryl gets up. “Station,” she says. “Market. Hospital, please use both doors.” She says all 22 of them, in the right order. At “Swimming pool” the first ones are crying. When she says “Station” again, they clap for 5 minutes." },
        { l: "“Then say nothing, and deal”", mk: "beryldeal", coin: 1, r: "Beryl shuffles. After a while she looks up. “Move down to the back, please,” she says. 40 bus drivers take a step back. Everybody agrees that there has never been a better speech in this hall." }] },
      must: { k: "net", n: -20, t: "Do not lose more than 20 chips tonight." }, aim: { k: "take", who: "beryl", n: 10, t: "Win 10 chips from Beryl, all hands of the evening together." },
      ev: [{ h: 6, who: "beryl", t: "“Do you see him?” Beryl asks you quietly. She means Omar. “We have been everywhere since Friday. 2 times at the lake, 4 times at the hospital. Only not in Quince Street. Just before it he turns off, and every time he starts to talk about the weather.”" }, { h: 13, who: "omar", t: `“And how is the weather in Quince Street?” Beryl asks, quite loud.
Omar drops his chips. “They are digging it up,” he says.
“Since when?” asks one of the bus drivers. “I drive through there 9 times a day.”
Omar crawls under the table, and he looks for his chips down there for a very long time.` }],
      w: "Beryl cuts the cake. Everybody gets a window, and Omar gets the steering wheel. He does not eat it. “I look in the mirror for 3 days, and I see a coat,” he says to you. “And what did she see?” You know it by now. And he can see that you know it.",
      l: "Beryl cuts the cake. Everybody gets a window, and Omar gets the steering wheel. “You have lost a lot of small change tonight,” he says to you, and he does not eat. “I look in the mirror for 3 days, and I see a coat. And what did she see?” You know it by now. And he can see that you know it." }
  ],
  match: { t: "Next stop", f: ["duel", 1000, 7], hints: 3, a: `The hall is empty. Only the 4 is still standing there, with the light on inside. Beryl sits at the front, on the left, you sit next to her, and Omar sits in the last row and looks out of the window, although there is only a wall.
She takes a screwdriver out of her bag and unscrews something red from the pole. She puts it down between the cards. STOP, it says on it.
“For 38 years I have stopped when somebody wanted to get off,” says Beryl. “He wants to get off. He only can't find the button.” In the last row it is very quiet. “We play for it. If you win, I say where to.”`,
    w: "Beryl presses the button. It goes ding, and in the empty bus that is very loud. “Quince Street 14,” she says. “Please.” In the last row somebody takes a deep breath. Omar looks for his car key for a long time. He has it in his hand.",
    l: "“Then we'll drive one more round,” says Beryl, and leaves the button where it is. “I have time. I am retired.” In the last row somebody groans. “Once more,” Omar says to you. “Please. I can't look at that lake any more.”" }
});
})(typeof self !== "undefined" ? self : this);
