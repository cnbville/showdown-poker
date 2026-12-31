/* New in the school: a row of cards on the home page until it is put away. For the next version: new cards at the top, and another ID. */
(function () {
"use strict";
const { esc, fan } = window.UI, KEY = "showdown-news", ID = "4.7";
const NEW = [
  ["big", "The big tournament", "120 people at 20 tables, and one of them gets all the chips. Every hand at every table is really played: tables break up, you move to strangers, and shortly before the prizes everybody gets careful. Each of its 6 parts has tasks of its own, and the same 180 people come every time, so what you saw of somebody still helps you. Also with 18 or 60 people", "#1e3a8a", ["Ad", "Kc"]],
  ["handshake", "The Handshake", "At a final table somebody stops the clock, and everybody wants to divide the prize money. One winter long you do the talking, because Loni has to rest her voice: what are my chips worth, what are they doing with me, which number do I say, or do we play on? 24 last tables, a pig, a piano and 15 people who all bargain in their own way", "#5a2f22", ["Ah", "Kd"]],
  ["place-studio", "Studio 5", "The canteen of a film studio with 40 tables, and nobody tells you where to sit. So you watch every table for 30 hands first: how many stay in, how often somebody raises, how big the pots get. Then you choose, and in the end you see what each table was worth. 8 written evenings and a match. For everybody with 9 cards of the torn deck", "#2c4a5a", ["Ks", "Qh"]],
  ["place-wintercamp", "The Winter Camp", "A circus waits for spring and rehearses the same 12 hands every evening. The deck is never shuffled, and every evening you sit in another chair. So everything you remember is worth something, and now and then you know better than the coach. 8 written evenings and a match. For everybody with 14 cards of the torn deck", "#7a2f3a", ["Kd", "Jd"]],
  ["place-smallblind", "The Small Blind", "A hut for watching birds has 3 seats, and 6 people want one. You turn the crank, so you say when the blinds go up. 9 written evenings and a match. For everybody with 11 cards of the torn deck", "#3f4f2c", ["3h", "3s"]],
  ["map", "26 stops without a card", "A school where you begin in grade 1 again and a teacher calls you by the wrong name, a laundry with a tablecloth that belongs to nobody, a lady of 101 with 24 old hands in a shoebox: was it a mistake, or only bad luck? They have no card of the torn deck for you, only a story and a game of their own", "#2d5a8a", ["6c", "9d"]],
  ["place-mole", "The Mole", "A restaurant 14 steps down in which it is completely dark. After dessert they play cards, and you do not see your own 2: only what the others do. For a bean you may feel them, but you do not have many. 10 written evenings and a match. For everybody with 8 cards of the torn deck", "#33294a", ["9s", "Ad"]],
  ["place-openhouse", "The Open House", "You only want to ask for the way, but everybody gives you their coats and takes you for the host. So you run the evening: who sits where, who gets chips from your pile when somebody is out early, and when the last hand is. One long night with 8 hours and a match. For everybody with 6 cards of the torn deck", "#a8642a", ["6d", "Kh"]],
  ["table-mixed", "Everybody talks their own way", "More than 2,000 remarks, and each of them belongs to one person: for a hand that they win from you, for one that they lose, and for the time in between. Nobody repeats a line in one evening, and a few hardly say a word. The Mac app reads them aloud", "#5a2f4a", ["Qs", "8d"]],
  ["table-mixed", "Everybody has a face at the table", "In a large window the portraits sit at the table, too, and what somebody says comes out of theirs. Whoever wins smiles, a big loss hurts, and when it is your turn, everybody looks at you. Only in the dark of The Mole you still see nobody", "#3a2a5f", ["Kc", "Qd"]],
  ["play", "The whole screen", "On a computer every page now lies on its side, like the screen does: its name and its menu on the left, everything else beside it. A lesson opens like a book, the tables are much bigger, and the cards of a question lie next to its answers", "#1f3a5f", ["Kh", "Ac"]],
  ["place-roomseven", "They ask you why", "When a hand is over, somebody wants to know it now: why have you bet? How often does a call have to work? Which of 3 hands was it? Only the right reason counts, and nobody looks at the pot", "#1f4739", ["7s", "7h"]],
  ["career", "They ask you for a favor", "Whoever trusts you at home needs your help now: with a van that is lost, a page that is missing, one single night of sleep. 16 small chapters, each with 3 evenings and a match", "#0e6b45", ["Js", "Jd"]],
  ["map", "The dining car", "When all 4 cards of a rank are yours, their 4 people get on the night train on the same night. The long table is set, and somebody sits down with them who changes everything: 13 long nights", "#7a3b1f", ["Kh", "Kc"]],
  ["career", "A second season at home", "50 new nights in the kitchen, the back room, the card club, the casino and the big game. The fridge has stopped humming, and a clock strikes that nobody has", "#5b3a12", ["3c", "3d"]],
  ["place-swan", "The Swan", "A dance hall where everybody gets 4 cards, and exactly 2 of them may dance: 10 written evenings, an exam with hands chosen by the teacher, and a match. For everybody who has passed the exam of the Omaha course or has 20 cards of the torn deck", "#b0447a", ["Qh", "Jh"]],
  ["envelopes", "The envelope", "Now you are the one with a plan. 24 evenings in Wanda's kitchen: win with what stands in your envelope, while the whole table takes notes about you and guesses what it is", "#7a3d12", ["Ts", "5h"]],
  ["floor", "Floor!", "The last night of the year, and you wear the black jacket. When people argue about chips and rules, they shout for you, and you decide: 36 calls, a book in your pocket, and somebody in the room who is not what they seem to be", "#6b1a2a", ["Js", "Tc"]],
  ["place-somebody", "Somebody Else", "An office that lends out people, and a cabinet with 52 parts. Every evening somebody at the table plays one of them, and you say who plays which. 10 written evenings, and in the end somebody plays you. For everybody with 7 cards of the torn deck", "#2f5a45", ["5s", "Jc"]],
  ["backroom", "Vera remembers you", "470 lines instead of 67. She knows how your last evening ended, tells small stories while she shuffles, and asks you things. Whoever answers will hear about it", "#5a2a12", ["Qs", "Qh"]],
  ["map", "Every place has its own table and its own light", "Planks in the hut, bricks at the clay pit, ice on the lake. The fire flickers on the table, the water glitters, and when a train goes by you see its windows. A chip sounds different in a hall of marble, too. Whoever likes the green felt better can have it everywhere, under Settings", "#5b3a1e", ["Jd", "Th"]],
  ["settings", "All settings, and a controller", "How loud each part of the sound is, the speed, the coach and the keys, all on one page. And whoever has a game controller connects it, presses a button, and plays the whole school with it", "#1f4fbf", ["Th", "9h"]],
  ["map", "Music for the big moments", "An evening that you win ends with three chords. A card of the torn deck comes with an old music box", "#3b2f6b", ["Ah", "Kd"]],
  ["settings", "A deck in four colors", "Blue diamonds and green clubs, for whoever wants to tell the suits apart at a glance. Choose it under Settings, or beside a table", "#1e3a8a", ["7d", "7c"]],
  ["table-home", "Somebody behind your chair", "The coach is a person now, with 30 years at the cards. Play a few hands and wait for a hello. From then on you talk between hands, about this one and about older ones", "#3b2f6b", ["Ah", "8h"]],
  ["table-mixed", "Everybody has a voice", "450 people speak when you sit down with them, when they win and when they lose. The coach speaks, too, and Vera is easier to understand. How loud they are, you choose in the table settings", "#7a1f5c", ["Qc", "Kc"], "app"],
  ["map", "Every place can be heard", "Wind around the hut, a fire at the inn, the sea under the pier: each place of the journey and each room has its own sound. It steps back when somebody speaks", "#155e75", ["Tc", "9d"], "app"],
  ["table-home", "Music for the table", "The 9 beats of the back room play at every table, if you want them. Switch on Music in the table settings. When everybody is all in, they go behind a door", "#5a2a12", ["Jd", "Jh"], "app"],
  ["map", "All 52 cards of the torn deck", "The journey is complete: 46 places, 267 people and 700 evenings, each written by itself. Whoever has every card gets one more letter, and then somebody opens a door above platform 1", "#2f6b57", ["Jc", "Qc"]],
  ["map", "They write to you", "44 places ask you to come once more. There is another story, another kind of game, and people who have changed since then: a hotel that sells every room twice, a clock that has to stop for an hour, a balloon with too few seats", "#8a4b1f", ["Kd", "Ad"]],
  ["course-omaha", "Omaha, card by card", "10 lessons for the game with 4 cards: which hands to raise, draws with 20 cards, who bets and how many, and when even the best hand is a fold. Every move in them has a price", "#8a3b12", ["Js", "Td"]],
  ["table-omaha", "Omaha", "A second game: 4 cards for everybody, exactly 2 of them count, and bets up to the size of the pot. With players of its own and a coach who plays every move out before saying anything", "#8a3b12", ["As", "Ks"]],
  ["week", "The last week", "A casino was lost at its own poker table, in 7 nights and in front of 16 cameras. 28 tapes, a wall full of notes, and at the end a chair across from the man who won it", "#1c2a52", ["6s", "6d"]],
  ["tapes", "Wanda's tapes", "60 recorded evenings, each with a letter. Watch the hands, say who is up to what, and then take a chair at that table. The letters are not always right", "#4c1d95", ["9h", "9s"]],
  ["file", "Your file", "The habits that cost you the most, each with its price. One of them is the next to work on, and your own hands come back to be played again", "#0f766e", ["Kh", "9h"]],
  ["course-raised-twice", "Expert", "4 new courses and 26 lessons for after Advanced: raises before the flop, acting first, the fourth card and the last card. New tools show what the others can hold after every move", "#5b21b6", ["Qs", "Qh"]],
  ["play", "What could they hold?", "Open Review after a hand: all the hands that the others could have, move by move, and what each of your moves gave away. Now also before the flop", "#0e5a6b", ["Kd", "9s"]],
  ["schemes", "A whole deck of schemes", "17 new ones: somebody who has not looked at the cards, somebody who always says the opposite, a lucky number, and people who play in waves. Now there is one for every card", "#1e4d7a", ["Qd", "3h"]],
  ["backroom", "The back room", "A table in 3D under one lamp, and Vera across from you. She talks, she has her own music, and all of it works without internet", "#5a2a12", ["As", "Jh"]],
  ["table-home", "The table moves", "Cards fly, chips slide, and you hear every move. The speaker at the table or the key M turns the sound off", "#155e75", ["Td", "Tc"]],
  ["career", "Your story begins", "$100, a free chair in a kitchen, and 5 doors that lead up. 95 nights, each with its own story, rule and task", "#0e6b45", ["2c", "2d"]],
  ["schemes", "What are they up to?", "52 schemes from real poker, from the slow trap to two who play together. Notice one, give it its name, and beat it", "#4c1d95", ["Jc", "9c"]],
  ["schemes", "Now it is your turn", "What you have found out, you can use yourself: 21 tasks for your own play. And whoever notices that you see through them comes back with something new", "#5b21b6", ["9s", "4d"]],
  ["torn-deck", "The torn deck", "52 cards, 52 people, and one night 23 years ago. The first card is closer than you think", "#3a1420", ["Ah", "7d"]],
  ["people", "21 people who remember you", "They want something from you, they tell you things about the others, and they speak up for you. Or they don't", "#5b21b6", ["Qd", "Jc"]],
  ["night-train", "The night train", "28 stops with other rules, 14 things to find, and a conductor who knows more than she says", "#23306b", ["9s", "9h"]],
  ["circuit", "All 12 tournaments are open", "Nothing has to be won first any more. Your trophies are still there", "#8a6a12", ["Kc", "Ks"]],
  ["table-tough", "Players who think", "They work out what you can hold from every move you make. Tell them a story they believe", "#7a1f5c", ["Ac", "Qs"]],
  ["hard", "Difficult hands", "Eleven situations that cost the most chips, and a price for every move you make", "#1e4d7a", ["Qh", "Qd"]],
  ["circuit", "Harder at the top", "Players who think sit at the upper levels. At the Grand final all five of them do", "#8a6a12", ["Kc", "Kh"]],
  ["circuit", "They fight back", "More raises back, more bets of their own, and your good hands get paid", "#a71930", ["Jh", "Td"]],
  ["table-home", "No two are alike", "Each player has small habits, and says something now and then", "#155e75", ["Kc", "Qd"]],
  ["table-mixed", "Good bluffs count", "The coach says how often they fold, and when a bluff wins chips", "#7c2d12", ["Ad", "4d"]],
  ["table-tough", "They remember you", "Show good hands, then bluff. Get caught, and they pay you more", "#5b21b6", ["Ks", "7h"]],
  ["table-mixed", "Who had what", "When a hand is over, all cards open, and you see who bluffed", "#1f4fbf", ["Qh", "Js"]],
  ["circuit", "Season 2", "Six more tournament levels with twists, a rival who adapts to you, and a new special every day", "#8a6a12", ["As", "Ac"]],
  ["table-night", "Tonight's table", "A new theme every day: a table full of maniacs, hotheads or shape-shifters", "#5b21b6", ["Js", "Jh"]],
  ["table-wild", "Mystery table", "A new mix every game, and players who change while you watch", "#155e75", ["7d", "2c"]],
  ["table-home", "Win the table", "Whoever has no chips left leaves. Take all the chips and the table is yours", "#0e6b45", ["Ks", "Kd"]],
  ["drill-table", "Around the table", "Nine steps, from your cards to your moves. Press Show me around", "#0e6b45", ["Qs", "Qh"]],
  ["lesson-start-ten-hands", "The ten hands", "The new first lesson. The button Hand rankings opens the list next to every page and every table", "#1f4fbf", ["Kd", "Qd", "Jd"]],
  ["course-other-games", "Dealer's choice", "A new course: Omaha, short deck, five-card draw, stud and more", "#155e75", ["Ah", "Kh", "Qd"]],
  ["choice", "Rule cards", "Eleven games for your next evening. Pick one, or let the deck decide", "#7c2d12", ["As", "Kh"]],
  ["listen", "Listen to a lesson", "A voice reads it to you and waits at every question. The button is at the top of each lesson", "#1d4ed8", ["Js", "Jd"]],
  ["drill-words", "Know the words", "One meaning, four words. A drill with the whole word list", "#9d174d", ["Qc", "Jc"]],
  ["check", "Check a hand", `A hand from your real game night: put it in${window.claude ? " or tell it to Claude" : ""}, and the coach grades every move`, "#0e6b45", ["Ad", "Qs"]],
  ["climb", "The climb", "A year as a poker player: from the kitchen table to the big game", "#8a3b12", ["Kh", "Qh"]],
];
const off = () => { try { return localStorage.getItem(KEY) === ID; } catch (e) { return false; } };
// a card only leads to something that is there. The back room is only in the Mac app, and so are the cards with "app" at the end
const there = h => { const m = h.match(/^(course|drill)-(.+)$/); return h.startsWith("lesson-") ? true : h === "backroom" ? !!window.Update : !m ? (window.PAGES || []).some(p => p.re.test(h)) : m[1] === "course" ? window.School.courses.some(c => c.id === m[2]) : window.Drills.LIST.some(d => d.id === m[2]); };
// the lesson that comes next, if there is a voice to read it
const nextLesson = () => { const L = window.Page.LESSONS; return window.Voice.kind ? "lesson-" + (L.find(l => !window.Store.passed(l.id)) || L[0]).id : ""; };
const shelf = () => {
  const L = off() ? [] : NEW.map(x => x[0] === "listen" ? [nextLesson(), ...x.slice(1)] : x).filter(x => x[0] && (!x[5] || window.Update) && there(x[0])); if (!L.length) return "";
  return window.Page.shelf("New in the school", '<button type="button" class="linkish" id="news-off">Put away</button>', L.map(([h, t, s, color, art]) => `<a class="drillcard" style="--accent:${color}" href="#${h}">${fan(art)}<span class="dc-text"><b>${esc(t)}</b><small>${esc(s)}</small></span><span class="st-pill">New</span></a>`).join(""), "rail-news");
};
document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("#news-off"); if (!b) return; try { localStorage.setItem(KEY, ID); } catch (x) {} const s = b.closest(".st-shelf"); if (s) s.remove(); });
window.News = { shelf };
})();
