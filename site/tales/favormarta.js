/* A favor for Marta: a patient who is perfectly healthy and does not go home, a machine that beeps, and a wrong note. What the parts of a favor mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "favormarta", favor: "marta", name: "The wrong note", shape: "evenings", hints: 4, f: ["night", 16], lesson: "read-tells",
  line: "Marta has a patient who is perfectly healthy, and he does not go home.", skill: "A fast heart is not a bluff",
  how: "Horace is connected to a machine that beeps with every beat of his heart, and everybody at the table can hear it. When it gets faster, most people think: now he is making something up. But a heart gets faster when something is important. It does not say what. With Horace it is a good hand. So let go when it gets fast and he bets, and stay when he bets and it beeps on quietly. And 2 cards of the same suit sound so good together to him that he pays nearly any price for them. Only don't forget the order: first look at what somebody bets, then at how long they take, and at the rest last of all.",
  who: ["omar", "edda", "rita", "marta", "horace"],
  people: {
    horace: { name: "Horace", he: "he", style: "tag", own: { bold: 1.1 }, ploys: { suits: .95 }, next: ["block", "delay", "early"], temper: 0, who: "72, gave piano lessons for 44 years. He forgets every name, but he knows half the city by its mistakes.",
      sign: { on: "good", p: .9, noise: .05, did: "beeped faster", t: ["Beep. Beep. Beep beep beep beep.", "The green line next to Horace suddenly has mountains.", "“118,” says Marta, without looking up.", "The machine gets faster. Horace smiles at it, as if it belonged to somebody else."] },
      habit: "When Horace has a good hand, his heart beats faster, and the machine next to him tells everybody.", beat: "Let go when it gets faster and he bets. When it stays calm, he has less than he says.", first: "Don't mind the beeping. That is only me.", up: "Lovely! Did you hear that? That was you!", down: "I was completely calm. You could all hear it.", seen: "You listened to the machine. I do that, too. I only don't understand it.", ok: "Your hands are late, but they are honest. We could do something with that.",
      face: { skin: "#e6bea1", hair: ["#d3cec6", "bald"], top: ["#86a0bd", "shirt"], beard: "tash", age: 2, jaw: "long", brow: "up", mouth: "smile", cheeks: 1, back: "#1f3d47" } }
  },
  a: `Marta has not sat down yet, and that has never happened before. “I need people who can be quiet,” she says. “And chips. At 1 o'clock, up the back stairs.”
It is about a patient. 2 weeks ago he fell over in a stairwell. “We have looked at everything,” says Marta. “He is as healthy as a horse. Then the doctor says: you can go home tomorrow. And his heart goes up to 140. Every time! We have been sending him home for 9 days, and he is still there.”
“Is he afraid?” asks Omar.
“He says that he isn't.” Marta looks at her hands. “You know me. I call, because I have to see it. And you only see what somebody has when it is about something.”`,
  b: `On the 3rd floor it smells of coffee. Horace rings the bell. The rest of you are standing one floor down and hold your breath.
“It is a B,” says Horace when the door opens. “In bar 9. Not a B flat.”
“I know,” says Mabel. “I have been able to play that piece since I was 9. I thought: at some point somebody has to come and complain.” It is quiet for a while. “It took you 3 months.”
Then the door closes, and both of them are inside.
Marta does not come to the casino that night, and not on the next one, either. On the 3rd she has the pattern of a pillow on her cheek. Horace's metronome stands next to her bed now. It beats 60 times a minute, all night long.
“11 hours,” says Marta. Then she sits down and calls everything.`,
  gift: ["20 minutes of a heart", `It is a strip of paper out of the machine, as long as your arm. A thin line runs across it, up and down, quite evenly.
In one place it gets steep. “Your raise,” somebody has written next to it, in very neat handwriting. A little later there is a whole mountain range. “3rd floor,” it says there.
And at the very end: “Here I took it off.” After that there is only paper.`],
  parts: [
    { t: "No excitement", by: "horace", a: `You go up the back stairs in your socks. Behind the last door on the left sits a man in striped pajamas. There is a clip on his finger, and next to him stands a machine that beeps, once for every beat of his heart. “Don't mind that,” says Horace. “That is only me.”
He gave piano lessons for 44 years. He has never been able to remember a name. But then he sees Omar's hands, and he beams. “The left one is always late!” he says. Omar puts it into his pocket.
Edda pulls her chair closer. She taught maths for 40 years. They had the same children.
“There is one rule in here,” says Marta and pushes the table over the bed. “No excitement. So keep the pots small, please.”`,
      must: { k: "brake", n: 30, t: "No excitement: do not lose more than 30 chips in any single hand." }, aim: { k: "win", n: 2, under: 20, t: "Keep it quiet: win 2 hands with no more than 20 chips in the pot." },
      ev: [{ h: 4, who: "edda", t: "“The boy from the bakery,” says Edda. “He never got to the end of an exercise.” “With me he always started again from the beginning,” says Horace. “The girl with the braids?” “Much too fast.” “And she never checked it,” says Edda. They look at each other as if they had met on another continent." }, { h: 9, who: "omar", t: "“Stairs,” says Omar, as if by chance. Beep. Beep. “Being alone in the evening,” says Omar. “Cooking. Laundry. The mailbox.” Beep. Beep. “What are you doing there?” asks Horace. “I am making conversation,” says Omar. “The 3rd floor.” Beep beep beep beep beep." }, { h: 14, who: "rita", t: "Rita has never been quiet for such a long time. She looks at the green line. “He has a really nice beat,” she whispers. “I could play something to that.” Marta only lifts one eyebrow. “In my head,” whispers Rita." }],
      w: "“You were so quiet that I nearly put a blanket over you,” says Marta on the stairs. She does not say that to everybody. “So he lives on the 4th floor, and he fell over on the 3rd,” she says. “What is there on the 3rd floor?” Nobody knows. “Then we ask him,” says Marta. “You ask. When I ask, he sticks out his tongue.”",
      l: "“Do you know how loud chips are when they fall over?” asks Marta on the stairs. 3 patients have rung for her, because they wanted to join in. “So he lives on the 4th floor, and he fell over on the 3rd,” she says. “What is there on the 3rd floor?” Nobody knows. “Then we ask him,” says Marta. “You ask. When I ask, he sticks out his tongue.”" },
    { t: "Bar 9", by: "horace", a: `“The 3rd floor?” says Horace. “There is nothing there. Somebody moved in 3 months ago. Mabel something.” Beep beep beep. “She plays the piano. Every evening at 6. Always the same piece, and in bar 9 always the same wrong note. A B flat!” Beep beep beep beep beep. “You can hear what that does to me! So I went down to tell her that it is a B. I rang the bell, the door opened, and then I woke up in here.”
“The excitement,” says Omar.
“The stairs,” says Edda.
“I simply can't stand her,” says Horace. His ears are red.
Marta has put her fingers on his wrist, as if she had to count. But she is not counting at all.`,
      c: { t: "Marta pulls you over to the window. “He says that he can't stand it,” she says quietly. “And what do you say?”", o: [
        { l: "“That is fear”", mk: "martafear", r: "“I have seen fear for 20 years,” says Marta. “It has cold hands, and it asks when the doctor is coming.” She shakes her head. “His hands are warm. And every evening he asks if it is 6 yet.”" },
        { l: "“That is not fear at all”", mk: "martajoy", r: "“No,” says Marta. “Fear has cold hands. I have held enough of them.” She looks at her fingers, as if they had told her something. “His are warm. And every evening he asks if it is 6 yet.”" },
        { l: "“Ask the machine”", mk: "martamachine", r: "“It only says how fast,” says Marta. “It does not say why. If it could do that, they would not need me.” She looks over at the bed. “He has warm hands. Somebody who is afraid has cold ones. And every evening he asks if it is 6 yet.”" }] },
      must: { k: "net", n: -20, t: "Do not lose more than 20 chips tonight." }, aim: { k: "read", n: 1, t: "Look at the person and not at the machine: when only one player is left against you, say what they are holding, and be right." },
      ev: [{ h: 5, who: "horace", t: "Horace plays the piece on his blanket, with 9 fingers, because the clip is on the 10th. At bar 9 all of you hold your breath. His finger stays in the air. “There,” he says. “Exactly there.” Beep beep beep. “A B flat is a wonderful note,” says Rita. She is a little hurt. Her whole trumpet is in B flat." }, { h: 10, who: "edda", t: "“The same wrong note every day?” asks Edda. “In the same place?” “For 3 months!” says Horace. Edda takes off her glasses and wipes them. It looks as if she wanted to say something. Then she looks at the green line, and she puts her chips in order. They were in order." }, { h: 14, who: "rita", t: "“So you fell over because of the stairs,” says Rita. “Yes,” says Horace. “You live on the 4th floor, and she lives on the 3rd.” “Yes.” “That is one floor,” says Rita. “Down.” For once nobody says anything to that, except for the machine." }],
      w: "“Now I know what he has,” says Marta on the stairs. She sits down on a step. “It is not in my books, and there is no pill for it.” “He knew her name,” says Omar. “He has asked me for mine 4 times.” “And does he know?” asks Rita. “The patient is always the last one to know,” says Marta. She stays sitting there for a while. It is 5 in the morning. Everybody else is looking for their coats.",
      l: "“You only listened to the beeping,” says Marta on the stairs. “You have to look at the person.” She sits down on a step. “But I know now what he has. It is not in my books, and there is no pill for it.” “He knew her name,” says Omar. “He has asked me for mine 4 times.” “And does he know?” asks Rita. “The patient is always the last one to know,” says Marta. She stays sitting there for a while. It is 5 in the morning. Everybody else is looking for their coats." },
    { t: "The clip", by: "marta", who: ["omar", "edda", "rita", "+solid", "marta"], a: `Tonight Horace does not want to play. His bag is packed. It has been packed for 9 days. So the doctor of the night shift gets his chair.
“At 8 you are going home,” says Marta. “It is not the stairs. And it is not your heart.” She thinks about it. “That is, it is.”
Horace looks at the machine, as if it had known all along. “Oh,” he says. “OH.” Beep beep beep beep beep.
Then he looks at Marta. “You are here when I fall asleep, and you are here when I wake up. And in between you play cards, they say. When do you go home?”
“When I am tired,” says Marta.
Horace takes the clip off his finger and puts it on hers. “Home,” he says.
Beep beep beep beep. Nobody says anything. Nothing scares Marta. Everybody knows that.`,
      must: { k: "net", n: -25, t: "Do not lose more than 25 chips tonight." }, aim: { k: "win", n: 1, pot: 40, t: "Excitement is allowed tonight: win a pot of at least 40 chips." },
      ev: [{ h: 4, who: "marta", t: "“It is only the quiet,” says Marta to her cards after a while. “In here something always beeps. For 20 years. At home there is nothing. So I get up and look if somebody is still breathing, and it is only me.” She calls. “The casino is nice and loud,” she says." }, { h: 9, who: "edda", t: "“A real mistake does not sit still,” says Edda suddenly. “I have marked them for 40 years. Today it is the 3, tomorrow it is the 5.” “What do you mean?” asks Omar. “Nothing,” says Edda and looks at Horace for a long time. “It only crossed my mind.”" }, { h: 14, who: "rita", t: "Horace sits on the edge of the bed and listens to the machine with his eyes closed. “You have a lovely beat,” he says to Marta. “A little too fast. I always told the children: nobody is chasing you.” The machine gets slower. All of you act as if you had not noticed." }],
      w: "“62,” says Horace at 5. Marta looks at the number as if it belonged to another patient. “You did not say a word all evening,” she says to you. “That was good.” Then she looks at the last card, which is still lying there. “I always stay for that one,” she says. “I thought that I wanted to know how it ends.” She takes off the clip. “I think that I only did not want it to be over.”",
      l: "“You have to let go of something sometimes,” says Marta to you at 5. “Look who is talking,” says Horace. “62,” he adds. Marta looks at the number as if it belonged to another patient. She looks at the last card, which is still lying there. “I always stay for that one,” she says. “I thought that I wanted to know how it ends.” She takes off the clip. “I think that I only did not want it to be over.”" }
  ],
  match: { t: "Nobody wants to be first", f: ["duel", 1000, 7], hints: 3, a: `At 6 the first streetcar goes by. Horace has put his hat on, but he is still sitting on the bed.
“We both don't dare,” he says to Marta. “So somebody else has to decide it.” He puts the clip back on his own finger, so that everything is fair.
“1,000 chips each,” he says to you. “If you win, I am going home. And then she is going home, too. Not to her card game. Home.”
“And if you win?” asks Marta.
“Then we both stay here,” says Horace, “and we are sensible.”
It sounds so sad that even the machine gets slower.`,
    w: `“Well, then,” says Horace and takes the clip off his finger. The machine lets out one long, high note, and everybody jumps.
“It does that,” says Marta, “when somebody goes home.” She turns it off. It is quiet in the room, for the first time in 2 weeks. Both of them listen to it for a while. Then they look for their shoes.`,
    l: "“Then we stay,” says Horace. Down in the street people are going to work. The machine beeps very evenly. “So that is what it sounds like when somebody is disappointed,” says Marta. “20 years, and I did not know that it has a sound of its own.” Horace is already shuffling. “That was only the first movement,” he says." }
});
})(typeof self !== "undefined" ? self : this);
