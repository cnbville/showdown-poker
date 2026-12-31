/* Wanda's tapes: 60 recorded evenings, each with a letter. The words are written here by hand. The hands are found by tools/tapes.js and lie in _tapes.json; tools/build-tapes.js puts both together.
   b: the box, 1 to 6. id: the scheme (schemes.js), "" when nobody is up to anything, 2 of them for 2 people or for 2 halves of an evening (half). ask: what is asked first. "what": the letter names the right person, "name": the letter names somebody, right or wrong, "who": it names nobody, "duel": no tape, you play.
   t: who sits there and how they play, who: who is up to something, me: whose chair you get, alt: wrong answers to choose from (tools/tapes.js takes others when the evening does not speak against one of these), her: the women, for the faces.
   bb: big blinds at the start (100), H: hands of the evening (30), big: the first person of who starts with so many times the chips, sng: a tournament, luck: somebody has to win a lot, idle: a movement that means nothing, you: who gets teased, blame: whom the anger goes to, again: somebody you know from tape like.
   title, from, at: the label. letter: 50 to 80 words. w: what Wanda says before the tape. no: her own words to one wrong answer (a scheme, or a seat from 0). end: what came of it, by the writer or by whoever is in by. pen: who writes, when it is not the person in the chair. sit: why it is another chair. after: what comes before the question of the duel.
   Rules for the words: what a letter says about the evening has to fit the tape, and what it believes may be wrong. No sentence gives the answer away before the question. No number that is not on the tape or plain fiction of the writer's life. */
module.exports = { boxes: [
  { name: "The kitchen table", note: "These come from people who play at home. Nobody here is a crook. But everybody has something." },
  { name: "Wrong letters", note: "People write down what they are afraid of, not what they have seen. Read the letter, and then look for yourself." },
  { name: "Somebody, but who?", note: "They feel that something is wrong, and they can't say who it is. Now and then it is nobody." },
  { name: "Small things", note: "Here you need your ears, too. What somebody says, how long they think, what their hands do. Some of it means nothing at all." },
  { name: "Long evenings", note: "A single hand tells you nothing here. Look at the whole evening first." },
  { name: "The bottom drawer", note: "My own reports, from the room below the casino. I have never shown them to anybody. One of them is wrong." }
], tapes: [
  // 1
  { b: 1, id: "steal", ask: "what", t: "Timo tag, Halina rock, Jarek station, Erna station, Bogdan lag", who: "Timo", me: "Halina", alt: "bully early isolate once", her: "Halina Erna",
    title: "The chair by the oven", from: "Halina, who sells the bread", at: "A bakery, 4 in the morning",
    letter: `Dear Mrs. Krol,
we play while the dough rises, for rolls and small change. Timo is our apprentice. He always sits by the oven. When he puts in his chips, I give up, night after night, and he says that the chair is lucky. In our bakery nobody laughs about that any more.
I am sending you one night. Is it the chair?`,
    w: "A chair has never won a pot, not once in 35 years. When does he raise, and who still has to speak after him?",
    end: "We moved the chairs, and it made no difference at all. So last night I looked at my cards and not at the oven. I had 2 jacks, he raised from the last seat again, and I raised back. Timo looked at me as if the bread had talked. Since then he pays for the coffee." },
  // 2
  { b: 1, id: "visit", ask: "what", t: "Gerda rock, Wilma tag, Inga lag, Ulla station, Beata rock", who: "Gerda", me: "Wilma", alt: "guard sheriff price suits", her: "Gerda Wilma Inga Ulla Beata",
    title: "Only looking", from: "Wilma, who owns the shop", at: "A wool shop, after closing time",
    letter: `Dear Mrs. Krol,
on Thursdays we knit, and when the tea is gone, we play. Gerda is in nearly every hand. She puts in her coin, smiles and says that she is only looking. She says the same in my shop, and in 6 years she has not bought one ball of wool.
By 10 o'clock she has seen more cards than the rest of us. What does she want?`,
    w: "Somebody who only looks would rather not pay. Watch what she does when the price goes up.",
    end: "I raised every time she only wanted to look, and she put her cards down as if they were hot. At 10 she stood up and bought a ball of wool, the red one. She says that looking has become too expensive at my place." },
  // 3
  { b: 1, id: "checkraise", ask: "what", t: "Norbert tag, Fatma lag, Leon lag, Celia station, Udo rock", who: "Norbert", me: "Fatma", alt: "trap float block sheriff", her: "Fatma Celia",
    title: "After you", from: "Fatma, who teaches the night drives", at: "A driving school, Friday evening",
    letter: `Dear Mrs. Krol,
Norbert is the most polite man in our school. At a crossing he waves everybody through. At cards he does it, too: he knocks on the table, smiles and lets me go first. So I go. And a moment later I am in the ditch.
For 20 years I have been teaching people to expect the mistakes of others. What is it that I don't see?`,
    w: "On the road that is politeness. At the table, somebody who lets you go first would like to see where you are going.",
    end: "When Norbert knocks now, I knock as well, unless I really have something. So we sit there and wave each other through, like 2 cars at a crossing at night. He has stopped smiling. But he bets his good hands himself now, and I can see him coming." },
  // 4
  { b: 1, id: "sheriff", ask: "what", t: "Holger rock, Dilan lag, Petra tag, Malte station, Sonja lag", who: "Holger", me: "Dilan", alt: "visit trap price guard", her: "Dilan Petra Sonja",
    title: "The sergeant has heard it all", from: "Dilan, who has the second key", at: "A village police station, night duty",
    letter: `Dear Mrs. Krol,
nothing ever happens here at night, so we play for parking coins. Holger has been in the police for 31 years. He does not believe anybody. Not the man with the goat in his car, and not me.
I have tried everything with him. I bet small, I bet big, I looked him straight in the eye. What am I doing wrong?`,
    w: "31 years of excuses leave something behind. Count how often he lets somebody go.",
    end: "I have stopped telling Holger stories. When I have nothing, I knock. When I have something, I bet, he pays, and then he nods, because he was right to look. We are both happier. The man with the goat came back, by the way. It was not his goat." },
  // 5
  { b: 1, id: "jam", ask: "what", t: "Ronja rock, Sven station, Emre tag, Klaus rock, Nabil lag", who: "Ronja", me: "Sven", alt: "rush bully stopgo squeeze", bb: 12, H: 36, her: "Ronja",
    title: "All of it", from: "Sven, who drives the engine", at: "A fire station, between 2 alarms",
    letter: `Dear Mrs. Krol,
half of our chips fell into the stove, so everybody starts with very few. Ronja is new here. She sits still for half an hour, then she says “all of it” and pushes her whole pile into the middle. On the job she is the calmest of us all.
I am worried about her. Is she losing her nerve?`,
    w: "Before you count her nerves, count her chips.",
    end: "She is not losing anything. She says that with so few chips there are only 2 good words, all and nothing, and everything in between is water from the wrong hose. So I worked out which hands are good enough to call her. We have ordered new chips. Ronja was against it." },
  // 6
  { b: 1, id: "isolate", ask: "what", t: "Ramon tag, Clara station, Heinz station, Sigrid rock, Paolo lag", who: "Ramon", me: "Clara", alt: "steal squeeze hunter bully", her: "Clara Sigrid",
    title: "May I have this dance?", from: "Clara, at the piano", at: "A dance school, after the last waltz",
    letter: `Dear Mrs. Krol,
Ramon is our teacher, and he is kind to everybody who can't dance. At cards I hardly know him. Heinz puts in a coin, only to be there, and at once Ramon puts in 6 times as much. I would understand it if he had the cards for it. I have seen some of them. He does not.
What does he have against Heinz?`,
    w: "Nothing at all. Look at who is still on the floor after he has raised.",
    end: "So he has nothing against Heinz. He wants to be alone with whoever dances worst. I told Heinz, and now he stays in his chair, or he leads himself. And when I have a good hand, I cut in. Ramon says that a lady does not do that. This one does." },
  // 7
  { b: 1, id: "lead", ask: "what", t: "Esther station, Lorenz tag, Dagny rock, Oskar lag, Irma station", who: "Esther", me: "Lorenz", alt: "block stab small checkraise", her: "Esther Dagny Irma",
    title: "The second violin comes in early", from: "Lorenz, first cello", at: "An orchestra on the road, the back of the bus",
    letter: `Dear Mrs. Krol,
between 2 concerts we play in the back of the bus. Esther has been our second violin for 19 years, and for 19 years she has waited for others to begin. At cards Oskar begins. He raises, and then we all wait to hear what he does next. Only Esther does not wait.
Is that allowed? And does it mean anything?`,
    w: "It is allowed. The interesting part is what she has in her hand when she does not wait.",
    end: "Sometimes she has something, sometimes she has next to nothing, and it always sounds the same. So I have stopped being shocked. I raise her, and most of the time she puts down her bow. The conductor says that she comes in too early. He has said that for 19 years." },
  // 8
  { b: 1, id: "barrel", ask: "what", t: "Rocco lag, Flora station, Edwin rock, Zora tag, Basil station", who: "Rocco", me: "Flora", alt: "once over scare stab", her: "Flora Zora",
    title: "3 knocks", from: "Flora, who does the costumes", at: "A theater cellar, during the second act",
    letter: `Dear Mrs. Krol,
we play under the stage while they die above us. Rocco gives the signal for the curtain: 3 knocks with the stick, each one louder than the last. He plays cards like that, too. The third one goes right through me, and every time I want to run.
My nerves are made for sewing. What does he have when he knocks like that?`,
    w: "In the theater the third knock means that it begins. At the table it means that somebody wants it to be over. Look at the cards behind it.",
    end: "There is nothing behind the curtain! And I was the one who trembled. When I have a fair pair now, I keep it, sew on a button and count along with him: 1, 2, 3. Last week he stopped after 2, and upstairs they waited 4 minutes for the third act." },
  // 9
  { b: 1, id: "over", ask: "what", t: "Kurt tag, Margot station, Mirko lag, Renate rock, Silvio station", who: "Kurt", me: "Margot", alt: "barrel scale jam thin", her: "Margot Renate",
    title: "May it be a little more?", from: "Margot, behind the counter", at: "A butcher's shop, after closing time",
    letter: `Dear Mrs. Krol,
“May it be a little more?” Kurt asks that 90 times a day, and everybody says yes. In the evening we play on the big table. At the end of a hand he puts in an amount that makes me dizzy, more than there is to win. Mirko lost nearly everything that way.
Does Kurt not know what he is doing, or does he know it very well?`,
    w: "A price that is too high is also a question. Find out what he has when he asks it.",
    end: "Sometimes he has the best hand in the shop, sometimes only bones. So I don't look at the number any more. I look at my own cards, and with one pair I say no, thank you. Yesterday I had 3 kings. I said: yes, please, and wrap it up." },
  // 10
  { b: 1, id: "bully", ask: "what", t: "Regina rock, Thilo station, Heike tag, Marek station, Sabine rock", who: "Regina", me: "Thilo", alt: "steal hunter gears isolate", big: 2.2, her: "Regina Heike Sabine",
    title: "Nobody raises the boss", from: "Thilo, from accounting", at: "A company party, the small meeting room",
    letter: `Dear Mrs. Krol,
once a year the company plays cards, and once a year it goes the same way. Regina, our boss, raises, and we give in. My colleagues say that nobody raises back at the person who signs their holidays. I work with numbers, and I'm not so sure that it is about holidays.
Would she play like this if she worked in the mail room?`,
    w: "Forget the sign on her door. What lies in front of her, and what lies in front of the others?",
    end: "It was the pile and not the office. As soon as Heike had the biggest one, the boss sat there as quiet as a mouse. Next year I'll wait for a good hand and put everything in. She signed my holidays the next morning. Below it she had written: “If you need chips, ask Heike.”" },
  // 11
  { b: 2, id: "guard", ask: "name", t: "Egon rock, Herta tag, Ismet lag, Uwe station, Josefa rock", who: "Egon", me: "Herta", alt: "visit sheriff resteal price", her: "Herta Josefa",
    title: "The man with the hedge", from: "Herta, plot 14", at: "An allotment garden, the club hut",
    letter: `Dear Mrs. Krol,
we have a gambler in the club. Egon looks harmless, he grows radishes. But then somebody raises, and he stays in with cards that I would not put on my compost. I have seen it again and again. A man like that will lose his garden one day, and I'm the treasurer.
Please tell me how bad it is, before I speak to his wife.`,
    w: "The treasurer has seen his cards. Has she also seen where he sits when he does it?",
    end: "Only where he has already paid! I could have known. His hedge is 4 centimeters too high, and whoever comes near it gets to know him. I raise his blind with good hands now, and he defends it with bad ones. I did not speak to his wife. I bought a lawn mower." },
  // 12
  { b: 2, id: "rush", ask: "name", t: "Karim rock, Moritz tag, Zlata station, Jochen lag, Ida rock", who: "Karim", me: "Moritz", alt: "gears visit score suits", H: 40, her: "Zlata Ida",
    title: "Karim has a system", from: "Moritz, car 7", at: "A taxi rank, between 2 trains",
    letter: `Dear Mrs. Krol,
Karim has a system. He says that he doesn't, so I'm sure. Most of the time he sits there like a parked car. Then he suddenly drives off, with any cards at all, and then he is parked again. I have written down the minutes, the seats and the cards. Nothing fits.
I think he is counting something. What does he count?`,
    w: "Moritz has written down everything except for one thing: what happened just before.",
    end: "He doesn't count anything. He has just won, and so he thinks that he will win again. With passengers it is the same, he says that good fares come in twos. So when he has taken a pot, I play my good hands and let him come. He calls it bad luck. I call it a timetable." },
  // 13
  { b: 2, id: "click", ask: "name", t: "Adela station, Gunnar lag, Pia tag, Felix rock, Tamar station", who: "Adela", me: "Gunnar", alt: "small checkraise trap semi", her: "Adela Pia Tamar",
    title: "Quiet, please", from: "Gunnar, from the reading room", at: "A library, after closing time",
    letter: `Dear Mrs. Krol,
I lost everything twice that evening, so one of them must be up to something. I think it's Pia, because she laughs when she wins. Or it's Tamar, she never says a word. You can forget about Adela. Adela says sorry to a book when she drops it.
Who is it?`,
    w: "He tells us who it can't be. In 35 years that was always the first one I looked at.",
    end: "Adela! The big pots I lost all by myself, and that hurts more. But she raises by the smallest coin there is, so softly that I took it for politeness, and each time she has something wonderful. Now I believe her and put my cards away. I told her that it was well played. She whispered that she was sorry." },
  // 14
  { b: 2, id: "stab", ask: "name", t: "Samir tag, Jana station, Linus rock, Grace lag, Arvid station", who: "Samir", me: "Jana", alt: "float delay scare barrel", her: "Jana Grace",
    title: "The glass door", from: "Jana, night nurse, third floor", at: "A hospital, 3 in the morning",
    letter: `Dear Mrs. Krol,
Samir is a very good surgeon, and I think he can see our cards. When one of us has something, he is careful. When nobody has anything, he bets, at once. How does he know? There is a glass door behind us. We have moved the table twice, and now a bed sheet hangs on it.
Please take a good look at the door.`,
    w: "I have looked at it. It is a door. How else could somebody find out that nobody has anything?",
    end: "We told him ourselves, by knocking! The sheet is gone, the head nurse had asked questions. When I have a pair now, I knock all the same and wait. Samir bets, I call, and he looks at the door behind him. Yesterday he wanted to move the table." },
  // 15
  { b: 2, id: "once", ask: "name", t: "Birk station, Simone tag, Goran lag, Astrid rock, Urs station", who: "Birk", me: "Simone", alt: "barrel delay float early", H: 40, her: "Simone Astrid",
    title: "The fearless one", from: "Simone, who runs the hut", at: "A climbing hut, snowed in",
    letter: `Dear Mrs. Krol,
Birk climbs every wall first. He is fearless, the whole valley knows that, and at the table he is no different. He raises, he bets, and we others hold on to the bench. When somebody like that has started, nobody gets in his way.
I only want to know whether there is any way around him.`,
    w: "The whole valley knows it. Then probably nobody has looked. What does he do when somebody comes along?",
    end: "One card later our hero looks down, and that is it! Now I call his first bet, wait for the next card and bet myself. He gives up nearly every time. Then he told me about his wall. He has never been higher than the first ledge. The photos are of his sister." },
  // 16
  { b: 2, id: "resteal", ask: "name", t: "Paula tag, Fabio lag, Heino station, Rania rock, Egbert station", who: "Paula", me: "Rania", pen: "Fabio", sit: "In Fabio's chair it hardly ever happens. Rania sits where it does.", alt: "guard squeeze revenge hunter", H: 40, her: "Paula Rania",
    title: "The judge has something against me", from: "Fabio, trainee, room 12", at: "A court building, lunch break",
    letter: `Dear Mrs. Krol,
Judge Paula has something against me. I raise, nicely, the way I learned it, and she puts 3 times as much on the table. That can't be about cards. I once lost one of her files, and she has not forgotten it.
I'd like to apologize. But first I want to be sure that it is only me.`,
    w: "A grudge has one name on it. Write down who had raised each time, and from where.",
    no: { revenge: "It hits Rania, Egbert, and Rania again. A grudge has only one name on it.", hunter: "It hits Rania, Egbert, and Rania again. She has not picked anybody. Look at where they sit when they raise." },
    end: "It's not only me! It's everybody who raises from the last seats, because she thinks that we do it there with any 2 cards. I have to plead guilty. I raise less often from there now, and when I do, I have something. And the file has turned up. It was under the coffee machine." },
  // 17
  { b: 2, id: "squeeze", ask: "name", t: "Svea rock, Xaver lag, Nele station, Alois tag, Maja station", who: "Svea", me: "Xaver", alt: "resteal isolate limptrap jam", H: 40, her: "Svea Nele Maja",
    title: "She always has aces", from: "Xaver, who runs the lift", at: "A ski lift, closed because of the wind",
    letter: `Dear Mrs. Krol,
Svea plays one hand in an hour, and then she has aces. Always! When she puts in 50, we throw our cards away, because we know her. I have never seen anybody who gets so many aces, and I have seen a lot of snow.
Could it be that something is wrong with our cards?`,
    w: "How does he know that they were aces? Did anybody look?",
    end: "A 6 and a 7! A queen and a 4! And I have carried her skis. She waits until I raise and somebody else comes along, and then she knows that neither of us likes it. Last night I looked at my cards and not at her face, and I called. She says that the lift is out of order again. It isn't." },
  // 18
  { b: 2, id: "early", ask: "name", t: "Otto rock, Birgit tag, Conor station, Halil lag, Lena rock", who: "Otto", me: "Birgit", alt: "steal gears bully limptrap", her: "Birgit Lena",
    title: "The most careful man in the house", from: "Birgit, from claims", at: "An insurance office, Thursday evening",
    letter: `Dear Mrs. Krol,
one of us bluffs, and I think it's Halil. He has a loud laugh and a red car. The others are above suspicion. Otto, for example, has insured his umbrella. When Otto raises, we know that it is serious, and we run.
Please tell me what Halil is up to. I like to be careful.`,
    w: "A red car is not evidence. When everybody runs, I always look at the one they are running from.",
    end: "A 5 and a 4! Otto! He says that he has worked it out: the earlier he raises, the more we believe him, and we have believed him for 22 years. Now I raise back. I said sorry to Halil, who didn't know what for. Otto has insured the second umbrella." },
  // 19
  { b: 2, id: "", ask: "name", t: "Lucia tag, Denise station, Kasia rock, Jurij lag, Marlene station", who: "Lucia", me: "Denise", alt: "over steal tell bully", luck: 1, her: "Lucia Denise Kasia Marlene",
    title: "That woman", from: "Denise, first chair by the window", at: "A hair salon, Monday, closed",
    letter: `Dear Mrs. Krol,
Lucia cheats. I'll say it as it is. She sits there all evening and does nothing, then she plays 5 hands and goes home with a mountain of chips. Nobody is that lucky. The other girls say so, too.
I don't need to know whether she does it. I need to know how.`,
    w: "Don't be angry on somebody else's behalf. Look at her cards, and ask yourself what you would have done with them.",
    end: "Good cards, and nothing else. I was ashamed, so I did her hair for free. She told me that she had lost every Monday since spring, and that nobody had written a letter about that. She's right. Marlene is learning to fold now. We all are." },
  // 20
  { b: 2, id: "revenge", ask: "name", t: "Edgar tag, Jelena lag, Ansgar station, Mira rock, Bosko station", who: "Edgar", me: "Ansgar", alt: "hunter needle resteal rush", H: 44, blame: "Jelena", her: "Jelena Mira", pen: "Edgar", by: "Ansgar",
    title: "I only want justice", from: "Edgar, who keeps the score", at: "A model railway club, Wednesday",
    letter: `Dear Mrs. Krol,
I'm a calm man, ask anybody. But Jelena is after me. She raises when I'm weak, she bets when I'm tired, and she smiles. The others do it, too, but she started it. I have written down every hand, with names and dates.
Please tell me what she is up to. I don't want much. I only want justice.`,
    w: "Look at all 5 of them. A letter is written by somebody, too.",
    end: "Edgar read your answer to us, aloud. He got as far as “wants it back”, then he went out to the trains. After 10 minutes he came in again and gave me his list. When he loses a big pot now, one of us says “even?”, and he has to laugh. I still play my good hands against him right then. I didn't tell him that." },
  // 21
  { b: 3, id: "suits", ask: "who", t: "Delia rock, Cyrus tag, Berta station, Aydin lag, Rudi rock", who: "Rudi", me: "Cyrus", alt: "lucky visit price semi", H: 40, her: "Delia Berta",
    title: "An error in the print", from: "Cyrus, who mixes the ink", at: "A printing shop, while the big press cools down",
    letter: `Dear Mrs. Krol,
I am paid for seeing when one color is off by a hair. At our table something is off, and I can't say what it is. One of us isn't really playing cards. It looks like it, but nobody who wants to win plays like that.
5 people, one error in the print. Can you find it?`,
    w: "That is the hardest kind of letter: he sees it and has no name for it. Lay the hands side by side. What do they have in common?",
    end: "Rudi, of course! He has set colors for 40 years, and 2 cards of the same suit look right to him. I told him that they only become a flush about 6 times in 100. He said that a thing can be rare and still be beautiful. I had no answer to that. But I bet when he is waiting for it." },
  // 22
  { b: 3, id: "lucky", ask: "who", t: "Hilde rock, Dario rock, Annika tag, Benno lag, Soraya station", who: "Dario", me: "Annika", alt: "suits rush gears visit", H: 44, her: "Hilde Annika Soraya",
    title: "A good feeling", from: "Annika, lane 6", at: "A bowling alley, after midnight",
    letter: `Dear Mrs. Krol,
we have been a team for 9 years. We know everything about each other, even the shoe sizes. And still one of us has a secret. Somebody folds for an hour and then plays a hand that my dog would throw away. Then it's quiet again, until the next one. We have tried it with the clock and with the score. We give up.
Is there a reason for it?`,
    w: "There is always a reason. Nobody says that it has to be a good one.",
    end: "It's the 3! His daughter was born on the third of the third, and since then Dario has played every 3 he gets. I could have cried. Then I took 12 chips from him with 2 jacks. He says that is all right. He only wants to be able to tell her that he never threw her away." },
  // 23
  { b: 3, id: "float", ask: "who", t: "Tarik station, Inge rock, Stella tag, Olaf lag, Ragna rock", who: "Stella", me: "Olaf", alt: "stab delay sheriff trap", H: 44, her: "Inge Stella Ragna",
    title: "Things disappear at night", from: "Olaf, second engineer", at: "A night ferry, below the car deck",
    letter: `Dear Mrs. Krol,
things disappear on this ship. First a wrench, then the captain's umbrella, and since winter my pots. I raise, I bet, somebody comes along and says nothing. The next card falls, I think for a moment, and the pot is gone. When I look up, all 4 of them are looking out at the sea. We have no window down here.
Who is it?`,
    w: "A pot doesn't disappear. Somebody takes it, and always at the same moment.",
    end: "Stella! She helped me look for the wrench! She comes along with nothing and waits until I stop. So I don't stop any more when I have something. And now and then I stop on purpose, she bets, and I call. The wrench was in the umbrella, by the way. And the umbrella was in my locker." },
  // 24
  { b: 3, id: "delay", ask: "who", t: "Manuel station, Sunniva tag, Detlef lag, Yvonne rock, Hamid station", who: "Sunniva", me: "Detlef", alt: "trap stab once checkraise", her: "Sunniva Yvonne",
    title: "Somebody is awake", from: "Detlef, who watches the curves", at: "A sleep laboratory, 4 in the morning",
    letter: `Dear Mrs. Krol,
upstairs 8 people sleep with wires on their heads, and down here we try to stay awake. I look at curves all night, and I can tell when somebody only pretends to sleep. At our table somebody does. I bet into the silence, and the silence bites.
Which of the 4 is it? And when do they wake up?`,
    w: "I watched screens all night, too. Don't look at the line that jumps. Look at the one that should have jumped and didn't.",
    end: "Sunniva! She raises, sleeps for one card, and on the next one she is wide awake. When she is asleep now, I sometimes wake up first and bet. It works about as often as our coffee machine, every second time, and that is enough. Upstairs all 8 slept through. I was the only one with a pulse of 120." },
  // 25
  { b: 3, id: "trap", ask: "who", t: "Zdenka tag, Igor lag, Friedel rock, Pascal station, Marisol tag", who: "Marisol", me: "Igor", alt: "checkraise limptrap delay sheriff", H: 40, her: "Zdenka Marisol",
    title: "One of the bears is alive", from: "Igor, night watchman", at: "A natural history museum, between the bears",
    letter: `Dear Mrs. Krol,
after midnight we sit between the bears. They are stuffed, I'm used to that. But one of us looks stuffed, too. It doesn't move, it doesn't bet, it looks at me with glass eyes. And when I reach for the pot, it has teeth.
I'm not afraid of bears. I'd only like to know which one is alive.`,
    w: "The ones that growl are harmless. They tell me that this is true for bears, too.",
    end: "Marisol doesn't growl. She has the best hand in the building and looks at the ceiling. So when she is quiet for too long, I'm quiet as well, and then she has to do the work herself. Last night we turned the big bear around. He is looking at her now. Nobody has noticed yet." },
  // 26
  { b: 3, id: "price", ask: "who", t: "Ewald station, Tove station, Murat lag, Corinna tag, Sepp rock", who: "Tove", me: "Murat", alt: "sheriff guard visit thin", H: 44, her: "Tove Corinna",
    title: "What does the lamp cost?", from: "Murat, lamps and clocks", at: "A flea market, under the tarpaulin",
    letter: `Dear Mrs. Krol,
when it rains, nobody buys lamps, and we play. I can tell within a minute what somebody will pay for one. But there is one person at this table I can't read. I bluff, and I get paid without a blink. An hour later I bluff again, and it works. I'm not going to tell you who it is. I want to know whether you see it, too.
What am I missing?`,
    w: "A man who sells lamps should know this one. Don't look at the cards. Look at the amounts.",
    no: { sheriff: "A sheriff never lets go. Tove did, in 2 of 4 big moments." },
    end: "The price! With Tove it's only the price. 5 chips are nothing, 40 are a disaster, and what she holds hardly matters. I have been selling lamps like that for 20 years. So my good hands are cheap now, and my bluffs are expensive. Yesterday she bought a lamp from me. For 5." },
  // 27
  { b: 3, id: "block", ask: "who", t: "Kjell tag, Radka station, Domenico lag, Hanne rock, Yusuf tag", who: "Kjell", me: "Domenico", alt: "lead small thin stab", H: 40, her: "Radka Hanne",
    title: "The first price", from: "Domenico, stall 3", at: "A fish market, 5 in the morning",
    letter: `Dear Mrs. Krol,
my father taught me that whoever names the first price has already won. At cards I'm the loud one, I like big numbers. But when I finally have a good hand, I hardly win anything with it. Somebody takes the big number out of my mouth before I can say it. And they are so friendly about it that I say thank you.
Who is it?`,
    w: "His father was a clever man. Listen for the smallest number at the table.",
    end: "Kjell! He puts in 3 chips, quick and friendly, and I was glad that it was so cheap. My father would have thrown a herring at me. Now I answer with a big number, and Kjell puts his cards away. He also has the stall next to mine. His prices are the next thing I'll look into." },
  // 28
  { b: 3, id: "scare", ask: "who", t: "Rune rock, Milena station, Albin lag, Tessa tag, Horst station", who: "Tessa", me: "Albin", alt: "barrel over stab semi", H: 40, her: "Milena Tessa",
    title: "Storm warning", from: "Albin, who reads the instruments", at: "A weather station, wind force 9",
    letter: `Dear Mrs. Krol,
up here you learn to read the signs. Falling pressure, low birds, my left knee. But at our table there is a storm that I never see coming. Everything is calm, everybody knocks, then there is thunder, and we all run inside. Later the sun is out, and I ask myself whether it has rained at all.
Who makes the weather here?`,
    w: "When it thunders, don't look at the sky. Look at the card that fell just before.",
    end: "Tessa loves bad news. An ace falls, a king falls, and she stands at the window and shouts storm, with nothing in her hand. So I look at my own cards now. If they were good before that card, they are mostly good after it. We stay outside. It hardly ever rains." },
  // 29
  { b: 3, id: "limptrap", ask: "who", t: "Titus rock, Clemens station, Lukas lag, Benedikt tag, Rufus lag", who: "Titus", me: "Lukas", alt: "trap squeeze visit checkraise", H: 44,
    title: "Silence until 8", from: "Brother Lukas, who keeps the bees", at: "A monastery, the old kitchen",
    letter: `Dear Mrs. Krol,
we may not speak before 8, but nobody has forbidden cards. We play for candles. I raise too often, I have confessed that. And then it happens: I'm happy with my raise, and out of the deepest peace somebody hits me on the head with a second one. That is not very Christian.
So far nobody has confessed. Who is it?`,
    w: "The deeper the peace, the better the cards. Look at how such a hand begins.",
    end: "Brother Titus! He puts in his one candle like an old widow, and in his sleeve he has 2 jacks. When he only comes along now, I leave him in peace and think about my pride. He has won so many candles that he reads all night. The abbot thinks that he is praying." },
  // 30
  { b: 3, id: "", ask: "who", t: "Elsbeth rock, Werner station, Jutta tag, Armin lag, Kerstin station", who: "", me: "Kerstin", alt: "pair scale checkraise steal", her: "Elsbeth Jutta Kerstin",
    title: "The day after Christmas", from: "Kerstin, the youngest", at: "A family, all in one room",
    letter: `Dear Mrs. Krol,
in our family everybody suspects everybody. Father says that Armin marks the cards. Armin says that Mother and Jutta help each other. Jutta says that Father only pretends to be bad at it. Since Christmas nobody has spoken to anybody.
I had put the camera in the tree. Please tell us who it was, so that we can drink coffee together again.`,
    w: "Before you ask who it is, ask whether it is anybody. Write down what you see, not what you expect.",
    end: "I read your answer aloud at the table. Nobody! It was very quiet. Then Father said that in that case he was simply bad at cards, and Mother said that she had known that since their honeymoon. We laughed until the coffee was cold. Next year there will be only a star in the tree." },
  // 31
  { b: 4, id: "actor", ask: "name", t: "Leopold station, Vanja lag, Hubert rock, Silke tag, Momo station", who: "Leopold", me: "Silke", alt: "truth scale trap tell", H: 34, her: "Vanja Silke",
    title: "My condolences", from: "Silke, who does the flowers", at: "A funeral home, after the last service",
    letter: `Dear Mrs. Krol,
Leopold has the saddest face in town. That is why he walks in front of the coffin. At cards he sighs, too. He shrugs, he looks unhappy, and we all want to comfort him. I often let him have the pot cheaply. Poor man, with such cards!
He is sad, isn't he? Or should I look more closely?`,
    w: "Real sadness doesn't care about cards. Write down when he sighs, and next to it what he had.",
    end: "He sighs when he is happy! 30 years in front of the coffin, and nobody has noticed. When Leopold sighs now, I put my cards away and wish him all the best. When he looks content, I bet. Yesterday he shook my hand and said: my condolences. He meant my last hand." },
  // 32
  { b: 4, id: "clock", ask: "name", t: "Ingolf station, Farida tag, Steffen lag, Mette rock, Gerd station", who: "Ingolf", me: "Farida", alt: "tell sheriff actor reach", H: 34, her: "Farida Mette",
    title: "Time-out", from: "Farida, left wing", at: "A sports hall, after the last whistle",
    letter: `Dear Mrs. Krol,
Ingolf is a referee. On the court he decides within half a second. At cards he sometimes takes longer than a time-out, he looks at the ceiling and moves his lips, and we go and get something to drink. The others say that he can't count. But sometimes he is so quick that I haven't even looked at my cards yet.
Is there a rule?`,
    w: "Referees always have a rule, even when they don't know it. Make 2 lists, the quick moves and the slow ones.",
    end: "Quick means nothing, slow means trouble. I told him, and he was offended for exactly one time-out. Now he counts to 5 before every move, out loud. It is terrible. But when he has a really good hand, he forgets to count, and thinks." },
  // 33
  { b: 4, id: "tell", ask: "name", t: "Doris station, Jesper tag, Ottmar rock, Chiara lag, Niklas station", who: "Doris", me: "Jesper", alt: "actor clock lucky dark", H: 34, her: "Doris Chiara",
    title: "Where does it hurt?", from: "Jesper, who makes the crowns", at: "A dentist's waiting room, after hours",
    letter: `Dear Mrs. Krol,
Doris looks into open mouths all day, and nobody ever looks at her. So she thinks that nobody does. I do. There is something she does with her hands. Not always, only sometimes. My colleague says that it's nerves. People who wait in here count the tiles on the ceiling, and some of them hum.
I think that it means something. But what?`,
    w: "What somebody does all the time is a habit. What somebody does only sometimes is a message.",
    end: "She straightens her cards when she likes them. Like the instruments on her tray! I haven't told her, and I know that this is not nice. When she straightens them, I get up and make coffee. When she doesn't, I bet. Doris says that I make very much coffee lately." },
  // 34
  { b: 4, id: "truth", ask: "name", t: "Cyril station, Magda tag, Eugen lag, Trude rock, Ivana station", who: "Cyril", me: "Magda", alt: "liar actor needle tell", H: 34, her: "Magda Trude Ivana",
    title: "Father Cyril can't lie", from: "Magda, who plays the organ", at: "A parish hall, after choir practice",
    letter: `Dear Mrs. Krol,
Father Cyril tells us what he has, out loud, in the middle of a hand! Everybody knows that people lie at cards, so we do the opposite of what he says. That is how he won half of the new church roof from us. I lost everything I had in one hand.
My sister says that a priest can't lie. But surely at cards he can?`,
    w: "Her sister may have a point. Write down what he says, and next to it what he turns over.",
    no: { liar: "Put what he says next to what he turns over. It fits every time, and that is what is so strange." },
    end: "Every word was true. He said “fold, I mean it”, and he meant it, and I paid for the chimney. Now we do what he says. He hardly wins anything any more, and he is happier than before, because at last somebody listens to him. On Sunday the church was full." },
  // 35
  { b: 4, id: "liar", ask: "name", t: "Stig station, Gudrun tag, Arne rock, Pekka lag, Solveig station", who: "Stig", me: "Gudrun", alt: "truth actor needle mirror", H: 34, her: "Gudrun Solveig",
    title: "This big", from: "Gudrun, who looks after the boats", at: "An angling club, out of season",
    letter: `Dear Mrs. Krol,
in an angling club everybody lies, that is what it is for. Stig once had a pike on the hook that was 2 meters long, and it got away. But at cards he is honest, and that confuses us. “Pure bluff”, he says, “call me.” Who would say such a thing if it wasn't true? So we call.
Can somebody change that much between the water and the table?`,
    w: "No. But do look at it yourself. I have been wrong before.",
    no: { truth: "Put what he says next to what he turns over. It doesn't fit, not once." },
    end: "The pike was 40 centimeters, I asked his wife. And when Stig says that he has nothing, he has something very good. So I fold when he begs me to call, and I'm the only one here who still has money for bait. I haven't told the others. It is an angling club, after all." },
  // 36
  { b: 4, id: "dark", ask: "name", t: "Ludo station, Franka tag, Valerie rock, Henrik lag, Osman station", who: "Ludo", me: "Franka", alt: "rush liar advert lucky", her: "Franka Valerie",
    title: "Eyes closed", from: "Franka, who packs the parachutes", at: "A small airfield, too much wind",
    letter: `Dear Mrs. Krol,
when there is too much wind, we play. Ludo jumps out of airplanes. Every now and then he says that he hasn't looked at his cards, and puts in his chips. Of course he has looked! He wants us to think that he has rubbish, and then he turns over 2 aces.
I pack his parachute. I'd like to know what kind of man he is.`,
    w: "Franka says that it is a lie. That is easy to check: what does he hold when he says it?",
    no: { liar: "If it were a lie, he would have looked, and then he would only do it with good cards. See what he holds when he says it." },
    end: "He really doesn't look! He isn't a liar, he is crazy. For somebody who packs his parachute that is good news. When he plays without looking, I play every good hand against him, because he could have anything. And I asked him about the jumping. Before he pulls the cord, he looks. Twice." },
  // 37
  { b: 4, id: "reach", ask: "name", t: "Dunja station, Bettina tag, Ralf lag, Corvin rock, Lilo station", who: "Dunja", me: "Bettina", alt: "tell actor stab clock", her: "Dunja Bettina Lilo",
    title: "Wait until it's your turn", from: "Bettina, the ladybug group", at: "A kindergarten, on very small chairs",
    letter: `Dear Mrs. Krol,
all day we tell the children to wait until it's their turn. In the evening we play cards, and then Dunja can't wait. I'm still thinking, and she already has a handful of chips in her hand. Of course I don't bet then. I'm not stupid. She obviously has something wonderful.
Shouldn't somebody tell her that we can all see it?`,
    w: "She knows very well that everybody can see it. What does she do when it really is her turn?",
    end: "Nothing! When it's her turn, she puts the chips back and knocks. She only wanted me to be quiet, just as we do it with the ladybugs. So when Dunja reaches for her chips now, I bet. She says that I have become very lively. I have given myself a gold star." },
  // 38
  { b: 4, id: "needle", ask: "name", t: "Vito lag, Albert station, Senta rock, Kemal tag, Gitte station", who: "Vito", me: "Albert", alt: "revenge actor truth hunter", H: 44, you: 1, her: "Senta Gitte",
    title: "A remark with every haircut", from: "Albert, Tuesdays at 10", at: "A barber's shop, the chairs turned around",
    letter: `Dear Mrs. Krol,
Vito has a remark for everybody, it comes with the haircut. I don't mind. Really, I don't. But when he asks me in front of everybody whether I have looked at my cards at all, I show him, and then I stay in until he stops laughing. It's not about the money.
The others say that he is only joking. Is he?`,
    w: "He says 2 times that he doesn't mind. Look at what comes after a remark, and who pays for it.",
    end: "He isn't joking, he is fishing, and I was the fish. When Vito makes a remark now, I count to 10, look at my cards and do what I would have done without him. Yesterday I said “nice cut” and took his chips with 2 queens. He had no remark for that. The haircut was free." },
  // 39
  { b: 4, id: "pair", ask: "who", t: "Carmen lag, Gisela tag, Pedro lag, Volker station, Hatice rock", who: "Carmen Pedro", me: "Gisela", alt: "revenge hunter trap squeeze", H: 44, her: "Carmen Gisela Hatice",
    title: "Not a single word", from: "Gisela, registry office, room 3", at: "A town hall, after work",
    letter: `Dear Mrs. Krol,
2 of the people at our table are divorced. I know it, I did the papers. They don't speak to each other, they don't look at each other, and each of them brings their own cookies. I always thought that the bad mood comes from that.
But lately I have the feeling that I'm losing against more than one person at a time. Can that be?`,
    w: "People who can't stand each other fight over every pot. Look for 2 who don't.",
    end: "They leave each other in peace, and they put a chip on their cards as a sign! 2 people who don't speak. I told them that this isn't allowed at my table, and both of them turned red. On Monday they stood in room 3, holding hands. They want to try it again. I gave them a date in May." },
  // 40
  { b: 4, id: "", ask: "name", t: "Arno station, Lydia tag, Detmar lag, Ute rock, Rasmus station", who: "Arno", me: "Lydia", alt: "tell clock actor reach", idle: 1, H: 34, her: "Lydia Ute",
    title: "The watch", from: "Lydia, first floor, left", at: "An apartment house, the laundry room",
    letter: `Dear Mrs. Krol,
I've got him! Arno touches his watch. I have seen it again and again. He touches it, and then he wins. At the end he had nearly everything that was on the table. It's a signal, or there is a machine in it. You read about such things.
I haven't told anybody in the house yet. You only have to tell me what it means.`,
    w: "Good eyes. That is the first half of the work. The second half is to write down what he had each time.",
    no: { 0: "He touches it when he wins and when he loses, with a flush and with nothing at all. A sign that is always there tells you nothing. So ask yourself the question once more." },
    end: "It means that he has a watch. It was his father's, and it stops when he doesn't move it. I'm so glad that I asked you first and not the whole house. That evening he simply had the cards. He has repaired my doorbell now. He doesn't know why I'm suddenly so friendly." },
  // 41
  { b: 5, id: "gears", ask: "name", t: "Bernd station, Olivia tag, Hasan lag, Greti rock, Tom station", who: "Bernd", me: "Olivia", alt: "rush score sleeper revenge", H: 48, her: "Olivia Greti",
    title: "Of course it's the cards", from: "Olivia, control room", at: "A power station, night shift",
    letter: `Dear Mrs. Krol,
I have written 3 letters about Bernd and thrown them all away. In the first one I wrote that he plays everything. In the second one I wrote that he plays nothing. In the third one I wrote that I don't know. He says: of course it's the cards.
At work I look at curves all night. With this man I can't find one.`,
    w: "You can't see a curve through a keyhole. Put the single hands aside and look at the whole evening.",
    end: "6 hands off, 6 hands on, like turbine number 2. I drew it on graph paper and put it next to his plate. He turned white. When the wave comes now, I play my good hands against him, and when it is over, I believe him. He is trying to change it. At the moment it's 5." },
  // 42
  { b: 5, id: "score", ask: "name", t: "Waldemar station, Monika tag, Rico lag, Else rock, Dimitri station", who: "Waldemar", me: "Monika", alt: "gears bully price ladder", H: 40, her: "Monika Else",
    title: "What happens at 8?", from: "Monika, who makes the sandwiches", at: "A community center, Saturday until 10",
    letter: `Dear Mrs. Krol,
Waldemar is good company until about 8. He plays, he laughs, he calls with anything. Then something happens to him, and for the rest of the evening we could hang our coats on him. It isn't my sandwiches, I have asked. Last week it was already over at half past 7, and once he was cheerful until the end.
What happens to that man?`,
    w: "Not the clock, then, and not the sandwiches. What else has changed on the table when he stops?",
    end: "He is ahead! As soon as he has clearly more than he brought, he sits on it like a hen. The evening when he was cheerful until the end was the one when he lost. From that moment on I take his blinds, and he lets me. His wife says hello. I am to leave him exactly as he is." },
  // 43
  { b: 5, id: "shows", ask: "name", t: "Casimir tag, Ayla station, Jobst lag, Nina rock, Volkan station", who: "Casimir", me: "Ayla", alt: "advert scale truth sleeper", H: 48, her: "Ayla Nina",
    title: "Nothing up my sleeve", from: "Ayla, who gets sawn in half", at: "A magicians' club, the back room",
    letter: `Dear Mrs. Krol,
magicians never show how it's done. Casimir does. When nobody pays him, he turns his cards over, and there they are: good ones, every time. So honest! That is why I always believe him when he bets.
But I have been lying in his box for 6 years, and this man has never given anything away for free. What is it that I am supposed to look at?`,
    w: "In a trick everybody looks at the hand that is shown. Look at the other one.",
    end: "He shows me the good ones, so that I believe him when he has nothing. It is the oldest trick there is, and I lie in the box! Now I know when he has just shown me something, and in the hands after that I call more often. He asked me how I do it. I said that a magician never tells." },
  // 44
  { b: 5, id: "advert", ask: "name", t: "Pippo lag, Rosita station, Grigor tag, Amelie rock, Tibor station", who: "Pippo", me: "Rosita", alt: "shows gears role semi", H: 44, her: "Rosita Amelie",
    title: "The clown shows his cards", from: "Rosita, trapeze", at: "A circus in its winter camp",
    letter: `Dear Mrs. Krol,
Pippo is our clown, and at cards he is one, too. He bets with nothing, turns it over and laughs, and we all laugh with him. What a fool, says Tibor, and pays him. Tibor was broke before the soup was warm.
I have worked with clowns all my life. The stupid ones don't get old, and Pippo is 64. What am I missing?`,
    w: "When a clown falls, he has measured the floor before. Look at what he holds after the laugh.",
    end: "He shows us the rubbish so that we pay for the good ones. I should have known. He falls off the ladder every evening, and he has never hurt himself. So I laugh with him, and when he bets afterwards, I fold. I explained it to Tibor. Tibor said: come on, he's only a clown." },
  // 45
  { b: 5, id: "sleeper", ask: "name", t: "Valentin tag, Hanna lag, Ulf station, Carina tag, Pepe lag", who: "Valentin", me: "Hanna", alt: "gears score advert limptrap", H: 48, her: "Hanna Carina",
    title: "Do not disturb", from: "Hanna, night porter", at: "A hotel, 2 in the morning, the breakfast room",
    letter: `Dear Mrs. Krol,
at the end Pepe had nearly all the chips, so it must be Pepe. Ulf went broke 4 times, he is the victim. Carina is new. And Valentin doesn't play at all. He polishes his glasses and puts his cards away, and sometimes I forget that he is there.
Please tell me how Pepe does it.`,
    w: "Pepe makes the most noise. In 35 years I have never learned anything from noise.",
    end: "Valentin! He sleeps until we all believe that he only gets up for aces. And then he gets up for an ace and an 8! I folded, and I was even proud of it. Now I count his quiet hands. The longer he has slept, the less I believe him. And Pepe has the chips because he has the chips. He gave me a very good tip." },
  // 46
  { b: 5, id: "role", ask: "name", t: "Mandy tag, Eckart tag, Sina station, Roland lag, Traudl rock", who: "Mandy", me: "Eckart", alt: "gears rush advert score", H: 48, her: "Mandy Sina Traudl",
    title: "Is it my turn?", from: "Eckart, number 8", at: "A row of houses, the garage of number 8",
    letter: `Dear Mrs. Krol,
we have a new neighbor. Mandy is charming, and it seems that she has never played before. She asks whose turn it is. She asks whether 2 pairs are good. We explained everything to her and were very patient. At about half past 9 I noticed that nobody had asked anything for a while.
Is that what they call beginner's luck? My wife says that I should write to you.`,
    w: "Look at the beginning of the evening, and then at the end. Is that the same person?",
    end: "My wife went over with a cake and simply asked her. Mandy learned it from her grandmother when she was 5, for matches. She never lied to us. We had never asked. Now I look at her last 10 hands and not at what she says. She still wants to know whether it's her turn. It is always her turn." },
  // 47
  { b: 5, id: "hunter", ask: "name", t: "Alina tag, Hein station, Ruprecht rock, Gesa lag, Veit tag", who: "Alina", me: "Hein", pen: "Veit", sit: "Today you are Uncle Hein.", alt: "revenge isolate bully steal", H: 44, her: "Alina Gesa",
    title: "Poor Uncle Hein", from: "Veit, the nephew", at: "A family party, the children are in bed",
    letter: `Dear Mrs. Krol,
at every family party somebody is after Uncle Hein's money. He likes to see what the others have, he can't help it, and he always brings cash. My mother thinks that it's Gesa, because she is in every pot. But that evening Gesa lost more than anybody.
It isn't about much, and he doesn't complain. I'd only like to know who in my family does such a thing.`,
    w: "In a family nobody says it out loud. But they look. Watch where the eyes go before a hand begins.",
    end: "Alina looks at him before she looks at her cards! When he is in, she is there, with nearly anything. So I come along with my good hands now, and that has become expensive for her. I told Uncle Hein. He said that he has known it for years. She is his favorite niece, and somebody has to pay for her driving lessons." },
  // 48
  { b: 5, id: "ladder", ask: "name", t: "Ludmila station, Wim lag, Jorge tag, Annegret rock, Bastian lag", who: "Ludmila", me: "Bastian", pen: "Wim", sit: "Wim is out by then, so you get another chair, and you raise right in front of her.", alt: "score sleeper guard gears", sng: 1, H: 60, her: "Ludmila Annegret",
    title: "The ham", from: "Wim, who was out first", at: "A village hall, the big ham tournament",
    letter: `Dear Mrs. Krol,
once a year we play for a ham. I was out first, because I play. Ludmila played 3 hands in the whole evening and got further than I did. Last year she came second with 5 hands, and there is a sausage for that. She says that she just never gets any cards.
Is she unlucky, or is she clever?`,
    w: "The others are playing for the ham. I ask myself what she is playing for.",
    end: "For the sausage! She waits until others fall, and lets us fight over the ham. This time Bastian got her before it was worth anything. Next year I'll raise whenever she sits in the blinds, every single time. My wife says that I could also just buy a ham." },
  // 49
  { b: 5, id: "steal", ask: "name", t: "Tim tag, Leila rock, Achim station, Dorit station, Marco lag", who: "Tim", me: "Leila", alt: "bully gears early hunter", again: 1, her: "Leila Dorit", like: 1, others: [5, 14, 16],
    title: "Somebody new in town", from: "Leila, who delivers the mail", at: "A small town, the room above the post office",
    letter: `Dear Mrs. Krol,
a man moved here in the fall. He calls himself Tim. He is friendly, he is up at 3 every morning, although his work begins at 8, and there is flour on his shoes. He always wants the chair next to the stove. That evening I didn't play a single hand, and he thanked me for it.
Who is he?`,
    w: "I know this letter. No, that is wrong. I know this man. Do you?",
    end: "I raised back, for the first time in my life, and he began to laugh. His name is Timo, he comes from a bakery, and at home everybody raised back in the end. That is why he moved on. He bakes for the whole street now, on Sundays. I still raise back. The rolls are very good." },
  // 50
  { b: 5, id: "price over", ask: "name", t: "Lisbeth station, Dirk tag, Moira station, Ferdi lag, Hamza rock", who: "Lisbeth Dirk", me: "Moira", alt: "scale sheriff barrel thin", H: 44, her: "Lisbeth Moira",
    title: "The night program", from: "Moira, who reads the news", at: "A radio station, during the long records",
    letter: `Dear Mrs. Krol,
we play while the long records are on. I went broke twice that night, and I say it was Ferdi, because he raises all the time. But our sound engineer says: Moira, you lose in 2 completely different ways. Once I paid far too much. And when I wanted to be paid for once, nobody was there.
The next record is 22 minutes long. Can you hurry?`,
    w: "2 ways to lose, that can be 2 people. When you have found one, don't stop.",
    end: "Dirk asks for far too much, and Lisbeth only pays when it's cheap. 2 different locks, and I had tried the same key on both! Now I sell Lisbeth my good hands in small pieces, and when Dirk shouts a big number, I put on another record. Good night, and thank you. You are on the air, by the way." },
  // 51
  { b: 6, id: "scale", ask: "who", t: "Hatter station, Ruby tag, Vincent lag, Pearl rock, Desmond station", who: "Hatter", me: "Ruby", alt: "mirror small over actor", H: 44, her: "Ruby Pearl", pen: "Wanda", by: "Wanda",
    title: "The man with the hat", from: "Wanda Krol, screens 5 to 8", at: "Report, 14 March, 3:10 a.m., table 7",
    letter: `One of the guests at table 7 wears a hat and won't take it off. The floor manager wants him out. He says that something must be hidden in it. I have looked at the hat for 4 hours. There is nothing in it.
But something at this table is as clear as a bell, and I seem to be the only one who hears it. The others look at faces and hats. Nobody listens to the chips.
No action taken.`,
    w: "I was young, and I was very proud of this one. Listen to the chips.",
    end: "He bet big when he had it and small when he didn't, all night long. I could have read his cards with my eyes closed. I reported that the hat was only a hat. By the summer he had lost everything, and nobody had ever told him why. Today I would write him a letter." },
  // 52
  { b: 6, id: "mirror", ask: "who", t: "Prof tag, Bianca station, Axel lag, Gloria rock, Ilja station", who: "Prof", me: "Bianca", alt: "scale block over thin", H: 44, her: "Bianca Gloria", pen: "Wanda", by: "Wanda",
    title: "The professor", from: "Wanda Krol, screens 5 to 8", at: "Report, 2 May, 1:45 a.m., table 3",
    letter: `I have explained it to the whole shift: watch how much they bet. Big is strong, small is weak. You don't need more than that.
Tonight I wanted to show it to the new colleague, on table 3. I named the cards before they were turned over. I was wrong. I was wrong again. By half past 1 he had stopped writing things down.
Either I am getting old, or somebody at this table knows what we think.`,
    w: "The first time that I was wrong out loud. He was very polite about it, the new colleague.",
    end: "The Prof did it the other way around: small with a very good hand, big with nothing. He had asked himself what everybody believes, and then he sold it to them. No rule broken. That night I wrote a sentence into my own notebook: a rule that everybody knows is bait." },
  // 53
  { b: 6, id: "small", ask: "who", t: "Beat tag, Yolanda station, Ernst rock, Gaston lag, Mireille station", who: "Beat", me: "Gaston", alt: "block lead click price", H: 40, her: "Yolanda Mireille", pen: "Wanda", by: "Wanda",
    title: "As good as nothing", from: "Wanda Krol, screens 1 to 4", at: "Report, 19 August, 11:30 p.m., table 2",
    letter: `The cashier has noticed something. One of the guests from table 2 takes a little money home every night. Never much. Never less than nothing. For 4 months now.
The floor manager asked me what this person is doing. I said: as good as nothing. I have given that answer for a week, and I am not happy with it. Nothing can't be done so regularly.`,
    w: "As good as nothing, every night, for 4 months. Add that up.",
    end: "Beat never let a pot get big unless he could hardly lose it. A little here, a little there, and when somebody wanted to play for more, he wished them a good evening. I wrote one word into the report: patient. The floor manager asked me whether that was forbidden. I said that it was only rare." },
  // 54
  { b: 6, id: "semi", ask: "who", t: "Justus tag, Renee station, Cosima rock, Kornel lag, Lioba station", who: "Justus", me: "Kornel", alt: "suits stab trap checkraise", H: 44, her: "Renee Cosima Lioba", pen: "Wanda", by: "Wanda",
    title: "The chemist", from: "Wanda Krol, screens 5 to 8", at: "Report, 30 October, 2:20 a.m., table 5",
    letter: `Somebody at table 5 is mixing something. When there is smoke, nothing is finished. When it is quiet, I would rather leave the room. That is exactly how I would like to write it into the report.
But the form has a box for “cards marked”, a box for “chips stolen” and a box for “other”. I ticked “other”.`,
    w: "That form never had enough boxes. When there is smoke, look at what is still missing in that hand.",
    no: { suits: "Somebody who loves 2 cards of one suit throws none of them away. Justus threw away every 2nd one." },
    end: "Justus, a chemist, as I learned later. He bet hard as long as he needed one more card, and when it had come, he only called. He explained it to me at the coat check: either they fold, or the card comes, so I have 2 chances. I asked for a better form. They sent me one with 2 boxes for “other”." },
  // 55
  { b: 6, id: "thin", ask: "who", t: "Aurelia rock, Hagen lag, Constanze station, Ivar tag, Dolores station", who: "Aurelia", me: "Constanze", alt: "block small scale sheriff", H: 44, her: "Aurelia Constanze Dolores", pen: "Wanda", by: "Wanda",
    title: "20 a night", from: "Wanda Krol, screens 1 to 4", at: "Report, 6 January, 10:05 p.m., table 1",
    letter: `Nothing happened tonight, so I did some arithmetic. One of the guests at table 1 has been coming for 11 years and wins about 20 a night. Not tonight, but on most nights. Nobody has ever complained about it. Nobody has ever noticed it.
I have been watching thieves for 20 years, and not one of them took that much. I would like to know where it comes from.`,
    w: "I liked this one very much. That is why I looked twice.",
    end: "It was Aurelia, and it was the last bet. Where others would have turned their cards over and been glad, she asked for a few chips more with a middling hand, and somebody with a worse one always paid. No crime. When she stopped coming, there was an envelope at the desk, for the screens. In it were 20." },
  // 56
  { b: 6, id: "stopgo", ask: "who", t: "Kilian tag, Viola lag, Torben station, Nadine tag, Mladen lag", who: "Kilian", me: "Viola", alt: "jam limptrap float lead", bb: 13, H: 60, her: "Viola Nadine", pen: "Wanda", by: "Wanda",
    title: "The last chips", from: "Wanda Krol, screens 9 to 12", at: "Report, 11 November, 4:50 a.m., table 9",
    letter: `Table 9 is where they go when there is hardly anything left. Nobody watches table 9. I do. People with few chips tell you more than people with many.
They all do the same: somebody raises, they throw everything in, and then they are gone. Only one of them is still there at 5 in the morning. Same number of chips, same bad cards. I have seen it 3 times tonight, and I still don't know why it works.`,
    w: "It took me 2 nights. The chips are the same. Something else is different.",
    end: "Kilian called first and pushed afterwards, when the 3 cards lay there and had helped nobody. The same chips, one breath later, and suddenly it was easy for the others to fold. I wrote: “One breath later.” The report came back with a question mark. I have kept it. It is the best sentence I ever wrote." },
  // 57
  { b: 6, id: "trap barrel", ask: "name", t: "Victor lag, Sidonie station, Elmar rock, Bruna tag, Lazar station", who: "Victor", me: "Sidonie", alt: "gears role checkraise scare", half: 1, H: 48, her: "Sidonie Bruna", pen: "Wanda", by: "Wanda",
    title: "After the break", from: "Wanda Krol, screens 5 to 8", at: "Report, 24 June, 2:00 a.m., table 4",
    letter: `Table 4, a guest by the name of Victor. At half past midnight he went out for a cigarette and came back after 6 minutes. Same jacket, same brand, same seat. I can't explain it, so I only write down this much: the screen shows the same man. I don't believe the screen.
I asked for the pictures from the back door. That camera was broken.`,
    w: "Cut the evening in half in your head. And don't let the jacket fool you.",
    end: "Twins. One of them waits, the other one fires. In the break they changed places, so that nothing anybody had learned about Victor was still true an hour later. I reported it, and they were never seen again, at least not together. I am still proud that I noticed it by the cards. The other one parted his hair on the left." },
  // 58
  { b: 6, id: "", ask: "name", t: "Leander tag, Philine station, Gottfried rock, Florin lag, Editha station", who: "Leander", me: "Philine", alt: "mirror sleeper small semi", luck: 1, her: "Philine Editha", pen: "Wanda", by: "Wanda",
    title: "I have him", from: "Wanda Krol, screens 5 to 8", at: "Report, 8 September, 0:40 a.m., table 6",
    letter: `I have him. Leander, table 6. He sits there like a choirboy and does nothing, and then, in one single hand, he takes everything that 3 people have. With a 5 and a 7! Nobody stays in against 3 people with a 5 and a 7, unless he knows what is coming.
I have informed the floor manager. They are taking him out now.
I have never been so sure.`,
    w: "I don't want to say anything about this one. Please look at it very carefully.",
    no: { 0: "That is what I said, too. Look at that hand once more. What did it cost him to see the first 3 cards, and what lay there then?" },
    end: "He had already paid the big blind, he put in a few chips more, and the right cards fell. That was all. They threw him out in front of everybody, and he never came back. I watched this tape 40 times until I was able to see it. That is where my third rule comes from. I have never told anybody. Now you know." },
  // 59
  { b: 6, id: "resteal", ask: "name", t: "Johanna tag, Marcel lag, Bertram lag, Ellen station, Karsten rock", who: "Johanna", me: "Bertram", alt: "squeeze guard steal hunter", H: 40, her: "Johanna Ellen", pen: "Wanda", by: "Wanda",
    title: "Write that", from: "Wanda Krol, screens 5 to 8", at: "Report, 3 December, 3:35 a.m., table 8",
    letter: `The floor manager wants a reason to ban Johanna. She comes once a week, she takes money from gentlemen who are not used to that, and she laughs while she does it. “She knows what they have”, he says. “Write that.”
I have watched her for 5 nights. She does know something. Nobody has shown her any cards. They tell her themselves, every time, and they have no idea that they do.`,
    w: "I had learned something since Leander. How do they tell her? Look at where they sit.",
    end: "The gentlemen raised from the last seats with anything, and she raised back. I wrote: “She plays better than they do. That is not forbidden.” After that I watched the parking garage for 3 months. It was worth it. Johanna has sent me a card every Christmas since then. The machine you see these tapes on is from her, too." },
  // 60
  { b: 6, id: "study", ask: "duel", t: "Wanda tag", who: "Wanda", me: "", alt: "mirror sleeper gears hunter", her: "Wanda",
    title: "An empty tape", from: "Wanda", at: "No date, no table",
    letter: `There is nothing on this one. I wanted to see your face.
I have watched about 4 million hands, and I have never held 2 cards of my own. In the first years we weren't allowed to. Later I didn't dare. Then they closed the house, and my eyes went bad, and that was that.
You know how I look at people by now. Would you sit down with me? 24 hands. And please don't go easy on me. I would notice.`,
    w: "I'll do with you what I have always done. Only this time I'm allowed to bet on it.",
    no: { hunter: "A target? There were only the 2 of us. I had no choice.", mirror: "My bets told you the truth. I'm too old to play games with the size.", gears: "No waves. I was awake from the first hand to the last.", sleeper: "Asleep? I have never been so awake in my life.", "": "Nothing? I have waited for this evening for 35 years. Of course I had a plan." },
    after: `That was it. Look at my hands, they are shaking.
So that is what it's like. From above everything is so easy to see, and as soon as you hold 2 cards of your own, it's gone.
One question, as always. I had a plan, from the first hand to the last. What was it?`,
    end: `Yes. I learned you by heart. It's the only thing I have ever been able to do. When you folded a lot, I became cheeky, and when you called a lot, I waited. There is only one thing that helps against people like me: don't be the same person twice.
The tapes stay on the shelf. And this chair is free whenever you like. I had to turn 71 to find out that I enjoy this.` }
] };
