/* The 4 cards with a 4 on them: a night in the dining car with 4 people who have never been guests, and with one who has never been anything else. What the parts mean is written in js/places.js. Whoever wants to play the story should not read on. */
(function (root) {
"use strict";
const Pl = typeof module !== "undefined" && module.exports ? require("../js/places.js") : root.Places;

Pl.add({ id: "four4", four: "4", name: "Back in 5 minutes", shape: "long", hints: 4, f: ["night", 18], lesson: "lc-three-kinds",
  line: "All 4 of them keep a chair free for the nicest guest that they have ever had.", skill: "How a hand ends",
  how: "Jasper always leaves before the end, and many people play their hands like that: they have a plan for the flop, and none for the last card. But at the end the pot is at its biggest. Then there are 3 kinds of hands. With a very good one you bet, and you want something worse to pay for it. With a middling one you check and see the cards cheaply, because what you beat would fold, and what beats you would call. And with one that cannot win any more you either give up or you bet, and then the story has to be right from the beginning. So before the last bet ask yourself who is going to pay it. And look at Jasper's chips. As soon as he is ahead, he is only sitting there to be polite.",
  who: ["walt", "leonie", "kolya", "ferdinand", "jasper"],
  people: {
    jasper: { name: "Jasper", he: "he", style: "tag", own: { bold: 1.1 }, ploys: { score: .95 }, next: ["float", "small", "delay"], temper: 0, who: "43, a guest by profession. He has been to 200 places, and he does not know how a single one of those evenings ended.",
      habit: "As soon as Jasper is ahead, he folds nearly everything, because in his head he has already left. When he is behind, he plays nearly everything.", beat: "When he is ahead, take the blinds and the small pots from him. When he is behind, wait for a good hand. He is going to pay.", first: "Is this chair free? I am only staying for 5 minutes.", up: "It was just getting so nice.", down: "This would be a very good moment to leave.", seen: "You should have left one card earlier. Believe me, I know about that.", ok: "With you I would stay until somebody washes the dishes.",
      face: { skin: "#e6bb98", hair: ["#7a5a34", "messy"], top: ["#c9a13a", "vee"], stubble: 1, jaw: "long", brow: "up", mouth: "smile", back: "#23303a" } }
  },
  a: `You put them on the folding table, 4, 4, 4 and 4. The conductor takes the key from the board. “The long table,” she says. “But tonight they are the guests. Please tell them that. They won't believe me.”
They don't believe you, either. Walt goes straight behind the counter of the dining car and holds the glasses up to the light. Kolya moves the chairs around until the car lies level. Ferdinand looks for a stove that needs wood. Leonie shows you to your seat with a flashlight.
“Sit down,” you say. “All of you.”
They try. It takes them a while. For half of their lives they have said good night to other people, and none of them knows how you do it when you are the one who comes in.
At the end of the table a man is asleep already, with his coat over his face. He is wearing yellow socks. “No luggage,” says the conductor. “He told me that he was only staying for 5 minutes.”`,
  b: `At 5 the train stops for the first time. Jasper carries the bags. He has to say goodbye 4 times, and nobody helps him.
With Leonie it is terrible. “So,” he says. “Well. Then.” “For a first night that was good,” says Leonie. With Ferdinand he gets as far as the wood, the cups and the jokes. Kolya and he only shake hands, for so long that the driver has to whistle, and that is exactly right for both of them.
At Walt's he can do it. “It was nice at your place,” says Jasper. “I'm coming on Thursday.”
“And the ostrich?” asks Walt.
“I'll find out,” says Jasper.
Then he stands at the window and waves until there is nobody left. “How long do you have to do that?” he asks.
“Longer than you think,” says the conductor.`,
  gift: ["The note from under the cup", `Ferdinand has given you a slip of paper. BACK IN 5 MINUTES, it says, in a great hurry. It lay under a cup for 3 winters.
Since this morning something else is written below it, in the same hand, but slowly this time: IT TOOK A LITTLE LONGER.
The cup stays where it is, says Ferdinand. Somebody has to drink out of it now and then, or it gets lonely.`],
  parts: [
    { t: "Midnight, the nicest guest", by: "ferdinand", a: `“I once had one,” says Ferdinand, when the lights of the last village are gone, “3 winters ago. He chopped wood for 2 days. He laughed at my jokes, at all of them. He washed the cups before anybody had asked him.” He turns his hat in his hands. “And on the 2nd evening, when it was at its nicest, he was gone. Under his cup lay a note. BACK IN 5 MINUTES.”
“And then?” asks Leonie.
“On Sundays I dust it,” says Ferdinand. “The cup.”
Nobody says a word. Walt has put down his glass. Kolya looks at the table, and he looks at it very hard. And at the end of the table the coat has stopped moving up and down.`,
      must: { k: "net", n: -20, t: "Do not lose more than 20 chips in this hour." }, aim: { k: "each", of: ["walt", "leonie", "kolya", "ferdinand"], need: 2, n: 4, t: "You have sat at their tables. Win at least 4 chips from 2 of the 4, each time in a hand that you win." },
      ev: [{ h: 5, who: "walt", t: "“Mine told stories,” says Walt. “One was about a man who is stuck in an elevator with an ostrich. The whole bar was holding its breath. And right in the middle he says: Back in 5 minutes.” He looks at his hands. “That was 4 years ago. We have 11 different endings by now. There has been a fight about it.”" }, { h: 12, who: "kolya", t: "“And yours? What was his name?” Leonie asks. Kolya shrugs. “I don't ask,” he says. “He left his harmonica on the boat. I kept the engine running for 2 hours.” For Kolya that is a very long speech. He seems to notice it, too, and looks out of the window, where there is nothing." }],
      w: "“You play against everybody as if you had been to their house,” says Ferdinand, full of respect. Then he stops. “Walt,” he says slowly. “The man with the ostrich. What did he have on his feet?” “Socks,” says Walt. “Yellow ones.” It gets so quiet that you can hear the spoons in the drawer. At the end of the table 2 feet disappear under a chair.",
      l: "“You play against everybody as if you had never met them,” says Ferdinand. “That is polite, but it costs something.” Then he stops. “Walt,” he says slowly. “The man with the ostrich. What did he have on his feet?” “Socks,” says Walt. “Yellow ones.” It gets so quiet that you can hear the spoons in the drawer. At the end of the table 2 feet disappear under a chair." },
    { t: "1 o'clock, 4 names", by: "walt", rule: { jar: 1 }, a: `“Excuse me,” says the man with the yellow socks and stands up. He is wide awake. “I'm only going to get some air. Back in 5.”
“Sandro,” says Walt.
“Armand,” whispers Leonie. “Row 2, on the aisle.”
“Julius,” says Ferdinand. Kolya says nothing. He reaches into his jacket and puts a harmonica on the table.
The man looks at it, then at the door, and then at you. “When do we stop next?” he asks.
“At 5,” you say.
He sits down again, very slowly. “Jasper,” he says. “This time it is the right one.”
Walt puts an empty pickle jar between the glasses. “One chip from every pot,” he says. “Whoever wins the last hand gets it. The LAST one.” He doesn't look at anybody in particular.`,
      c: { t: "“And there is really nothing before 5?” Jasper whispers. “No red light? No cow?”", o: [
        { l: "“There is the emergency brake”", mk: "fivebrake", r: "Jasper looks at the red handle for a long time. “Then all the lights go on, and everybody looks at you,” he says. “I thought about it once, in a cable car.” He puts both hands under his legs, so that they stay where they are. His feet he can't do anything about." },
        { l: "“Nobody here is going to bite you”", mk: "fivestay", r: "Jasper looks along the table. 4 people are looking at him, and not one of them is angry. They only look as if they had found something that they had already stopped looking for. “That is much worse,” he whispers. He puts both hands under his legs, so that they stay where they are." }] },
      must: { k: "brake", n: 60, t: "Do not lose more than 60 chips in any single hand." }, aim: { k: "ahead", of: ["jasper", "walt"], n: 2, t: "In this hour do better than Jasper and better than Walt." },
      ev: [{ h: 6, who: "leonie", t: "“You cried in the 2nd act,” says Leonie. “I saw it from the stage. At the end I looked for you, and there was only your program.” “I wanted to come back for it,” says Jasper. “The seat is still free,” says Leonie. “When we are sold out, Rufus puts a coat on it.”" }, { h: 13, who: "walt", t: "“What HAPPENED to the ostrich?” asks Walt. He can't hold it back any longer. All of them put down their cards, even Kolya. Jasper turns as yellow as his socks. “I don't know,” he says. “I was the man in the elevator. On the 4th floor the door opened, and I left.” “In the MIDDLE?” shouts Walt." }],
      w: "“When he is ahead, he already has his coat on, in here,” says Walt and taps on his forehead. You have seen it, too. Jasper counts his chips and stands up. Everybody looks at him. “I only wanted to stretch my legs,” he says and sits down again. He seems to be more surprised by it than all the others.",
      l: "“When he is behind, he wants to see everything, and when he is ahead, he has already left,” says Walt. “You can live off that. I did, for a whole week.” Jasper counts his chips and stands up. Everybody looks at him. “I only wanted to stretch my legs,” he says and sits down again. He seems to be more surprised by it than all the others." },
    { t: "2 o'clock, whose fault it was", by: "leonie", a: `“I thought that it was me,” says Leonie. Nobody has asked her. “I thought that you couldn't stand the last act.”
“I thought that it was the snoring,” says Ferdinand.
“I thought that it was the beer,” says Walt. “I changed the brewery.”
Everybody looks at Kolya. “I thought that I had talked too much,” says Kolya.
Jasper opens his mouth, and nothing comes out.
“From now on they pay before they sit down,” says Walt. His voice is rough. “I'll give the seat away,” says Leonie. Ferdinand takes off his hat and looks into it. “10 chairs,” he says. “One is enough for me.”
It is the saddest thing that you have ever heard, and they say it very politely.`,
      must: { k: "net", n: -25, t: "Do not lose more than 25 chips in this hour." }, aim: { k: "win", n: 1, show: 1, t: "Go all the way to the end once: win a hand in which the cards are put on the table." },
      ev: [{ h: 6, who: "jasper", t: "“In the end somebody always has to say something,” says Jasper to his cards. “Everybody is standing around in their coats, and I never know what. So I leave when it is nicest. I thought that you would notice it after 5 minutes.” “I did,” says Ferdinand. “After 5 minutes.”" }, { h: 13, who: "kolya", t: "“When?” asks Kolya. Everybody turns around to him. Nobody has ever heard him ask anything. “When what?” asks Jasper. “When are you coming for your harmonica?” It is lying right in front of him. “I could take it now,” says Jasper. “No,” says Kolya." }],
      w: "“You went all the way to the end,” Jasper says to you, “and nothing happened to you.” He thinks about that for a while. Then he turns to Ferdinand. “It wasn't the snoring,” he says. “It was the best evening of the whole winter. That is why I left.” Ferdinand puts his hat back on, rather low, and for a while nobody can see his face.",
      l: "“You like to stop one card before the end,” Jasper says to you. “I know that. It is always so nice there.” He thinks about it for a while. Then he turns to Ferdinand. “It wasn't the snoring,” he says. “It was the best evening of the whole winter. That is why I left.” Ferdinand puts his hat back on, rather low, and for a while nobody can see his face." }
  ],
  match: { t: "Until the end", f: ["duel", 1500, 7], a: `At 4 o'clock the others are asleep. Walt is lying across 3 chairs with a towel in his hand. Leonie has her coat over her knees, and Ferdinand has his hat over everything else. Kolya sleeps sitting up, exactly in the middle.
“I have never seen how a game ends,” says Jasper. He bends down and ties one of his shoelaces to the leg of the table. “So that I don't get up by accident.” He shuffles, and he does it badly. At this point he is usually gone. “1,500 each, until one of us has everything. And then somebody has to say something.” He turns his chair around, so that he can't see the door any more.`,
    w: "“So that is what it looks like,” says Jasper. He has nothing left, and he is still sitting there. “One has everything, one has nothing. And then?” He looks at you for help. You don't help him. “It was nice with you,” says Jasper. He listens to it, as if somebody else had said it. “That is ALL? That is all you have to say?”",
    l: "“I have won,” says Jasper, “and I am still here.” He looks at the chips, and then at you. “And now?” “Now somebody says something,” you say. His feet start walking under the table, but the shoelace holds. “Again!” he says quickly. “Before it gets awkward.”" }
});
})(typeof self !== "undefined" ? self : this);
