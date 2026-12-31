/* What everybody at the tables says in words of their own. talk.js decides that somebody says something, and only from what everybody has seen. Here stands what it is.
   A line with a name: whose words follow, with the id of people.js and of the places, or one of the strangers at the quick tables. "+" they have won a hand from you, "-" they have lost one to you,
   "~" something to tell between two hands. A "!" after the name: says nothing else at the table. A star in front: a small movement and no words, as in schemes.js.
   Nobody says a thing twice in one evening, and what was said does not come back for a long time. Who has no words here says those of talk.js. The voices read them, too: voices/README.md */
(function (root) {
"use strict";
const node = typeof module !== "undefined" && module.exports, KIND = { "+": "won", "-": "lost", "~": "talk" }, WORDS = {}, KEY = "showdown-words", KEEP = 150;
const TEXT = `
joy
+ I always look, dear. You should know that by now.
+ That pays for the butter.
+ I was only curious. Look at that.
- There goes the money for the window cleaner.
- I had to see it. I always have to see it.
- My husband played like that. He also did the dishes.
~ The crisps are gone. Somebody here eats with both hands.
~ This table is 50 years old. It has seen worse than us.
~ Who has put a wet glass on my tablecloth?
~ My doctor says that cards are bad for my heart. That is already my third doctor.
~ There is cake in the oven. Nobody leaves before it is done.
~ The radiator knocks like that all winter. It does not mean anything.
sam
+ That is gas money for a week!
+ I knew that it was good to stay and look.
+ Don't look at me like that. You still owe me a pizza.
- I had to know. You know me.
- Can I pay you on Friday?
- That was the money for the new tires.
~ The van makes that noise again. I just turn up the radio.
~ I had 94 stops today. At 3 of them somebody was at home.
~ A dog ran after me for 2 streets this morning. Nice dog.
~ I still have a parcel for number 12. They are never there.
~ Do you remember when we played for matches? I lost those, too.
~ I will only stay for one more round. I say that every time.
nico
+ Sold! And without a test drive.
+ I told you, that one runs.
+ Thank you. I will name a car after you.
- That was a down payment. I always come back for the rest.
- Fine, that one had hidden damage.
- You got a very good price there. Do not tell anybody.
~ I have a car outside that would suit you. One owner, very calm.
~ You look like somebody who needs a convertible.
~ I sold a car today that only turns left. The customer lives at a roundabout.
~ A little rust is character. I say that on the phone 10 times a day.
~ Does anybody here know something about gearboxes? No reason. I am only asking.
~ I never lie. I only mention the brakes last.
edda
+ Correct. That was to be expected.
+ Please write that down. It will come up again.
+ I waited 40 minutes for that. It was worth it.
- I have miscounted. That last happened in 1987.
- You get full marks for that. Unwillingly.
- I will write it into the book. In pencil.
~ Somebody here is chewing gum. I can hear it.
~ A former pupil fixed my roof today. All the angles were right. I was proud.
~ I do not need a calculator. I need quiet.
~ There are 2 chips missing in that stack. No, do not look at me. Count.
~ Everybody asked me what it is good for. Nobody ever waited for the answer.
~ I correct the newspaper every morning. In red.
gus
+ That has to rest, and then it rises.
+ Good. That was just right.
+ Slowly, and at the right heat. That is all there is to it.
- That one fell flat. It happens to the best dough.
- All right. The next batch is already waiting.
- You took it out at exactly the right moment.
~ I get up at 3. For me this is very late or very early.
~ Whoever eats my rolls warm gets a stomach ache. Nobody listens.
~ There is flour on my cards. Sorry. It is everywhere.
~ I can smell when something is ready. Not with cards, unfortunately.
~ Today I made 900 rolls. I have not eaten one of them.
~ It will rain tomorrow. Then people buy cake.
walt
+ The bill, please. Thank you.
+ That is what a seat here costs.
+ And that was without a tip.
- That one is on the house. The last one tonight.
- You should pay rent for that chair.
- I will get it back at the bar. Glass by glass.
~ Somebody has written a phone number on the wall of the toilet. It is mine.
~ I close at 2. In 20 years nobody has ever left at 2.
~ That lamp has been flickering since spring. People call it atmosphere.
~ If you spill something, the cloth is over there. If you break something, there is a list.
~ My best guest ever drank one tea in 4 hours and did not say a word.
~ I have thrown 3 people out of here. 2 of them were my cousins.
rita
+ And that was only the first verse.
+ Loud, and in the right key!
+ I did not even look. I am as surprised as you are.
- Well, that was the wrong note. But it was loud.
- Take a bow. That was your solo.
- Good that nobody was listening.
~ The neighbors have given me a carpet. For the wall.
~ On Sunday we play at a wedding. They asked for something quiet. We will try.
~ I can play 2 notes at the same time. One of them nobody wants to hear.
~ Who needs good cards with lungs like mine?
~ Our tuba player is in love. Now he is always half a beat late.
~ Can somebody turn the music up? Or off. In between is nothing.
otis
+ I only had to hold still.
+ That one was on the hook for quite a while.
+ I have waited longer for smaller ones.
- That was a big one. And now it swims with you.
- My line broke there.
- Back into the water with me.
~ Quiet evening. I like it when nothing bites for a while.
~ The river was cold today. I put my hand in every morning.
~ I once caught a boot. The other one came 2 years later.
~ One should not talk while one waits. I make an exception for this table.
~ The herons stand on one leg because it is cold. That is all.
~ At 5 I am out on the water again. The fish do not play cards.
lou
+ Cheers.
+ That was between 2 orders. Imagine that I had time.
+ I will put that next to the tips.
- I am calm. I am completely calm.
- I need some air. Or a cloth. I need a cloth.
- Give me a second. Does anybody want ice?
~ 2 beers, one water, and somebody wants a straw. I'll be right back.
~ My brother wrote a book about staying calm. I have thrown it across the room twice.
~ Nobody ever orders the green one. I have had that bottle for 9 years.
~ The ice machine is broken again. It makes water. Warm water.
~ I can carry 6 glasses at once. 7 I can do exactly once.
~ Somebody has left an umbrella here. It has not rained for 2 weeks.
hart
+ How very kind of you.
+ Do not let it spoil your evening.
+ Ah. That will be useful.
- My compliments. That was well spent.
- Please, keep it. I insist.
- I have seldom lost in better company.
~ I am only passing through. I have been only passing through for years.
~ What I do? A bit of this. Rarely a bit of that.
~ Excuse me, I have to make a phone call. No, I do not. It has taken care of itself.
~ A very pleasant table. One hears so little about it.
~ My watch? A present. From somebody who had no more use for the time.
~ I never sit with my back to the door. An old habit. Nothing more.
magnus
+ Everything in its time.
+ I have been listening to you tick for a while.
+ Precise. That is all I ask for.
- I was a second too slow. That is a lot, in my trade.
- A very fine piece of work. Yours, I mean.
- I will open that one up at home and look inside.
~ The clock above the door is 4 seconds slow. I can hear it.
~ There is a house rule about hats. I wrote it myself, in 1994.
~ Somebody brought me a watch today that stopped at a wedding. I did not ask.
~ The club has 41 members. 6 of them come. That is enough for one table.
~ A good watch does not hurry, and it does not wait for anybody, either.
~ Nell has put the small screwdriver back in the wrong place. I say nothing.
frank
+ I do not come often. But then I come.
+ 4 hours I have been sitting here for that.
+ You could have asked me. I would have told you.
- Now my coffee is cold, too.
- That was the one for tonight. Now I will wait again.
- In 72 years one gets used to a lot. Not to that.
~ The coffee costs more than last year, and the cup has gotten smaller.
~ Across the street they put a biscuit next to it. I only mention it.
~ I have time. That is the only thing that I have more of than you.
~ My knee says snow.
~ I used to have a dog and a garden. Now I have Thursdays.
~ Do not rush because of me. I am still on my first cup.
priya
+ That was one of the 3 things on my list. I would have paid for all of them.
+ My numbers were right. For once the world was, too.
+ I will underline that twice.
- That was the smallest number on my page. And it came.
- I have to write that down before it hurts.
- My mistake is on page 12, I think.
~ I have an exam on Thursday. This counts as studying.
~ My pen is empty. Has anybody got one? This is serious.
~ I dreamed of a proof last night. It was wrong, but beautiful.
~ My mother thinks that I am in the library.
~ Somebody has drawn a cat into my notes. It is a good cat.
~ I have 214 pages by now. Magnus wants to read them. I said no.
ivy
+ That was decided 3 moves ago.
+ You took what I left out for you. Thank you.
+ And mate. Sorry, wrong game.
- I did not see that one. I will see it for the next 3 nights.
- Good move. I mean it, and I do not like it.
- In my game we shake hands at this point.
~ I lost to a 9-year-old on Saturday. The kid ate a banana the whole time.
~ In chess nobody can say that it was the cards. It is awful.
~ I always play 2 games. This one, and the one that you think I am playing.
~ Somebody has moved my chair. It stood at an angle for a reason.
~ I miss the clock. After every move I want to press something.
~ The team meets at 7 tomorrow. I will be there. I do not say how.
nell
+ Did I win? I won! What did I do right?
+ Wait, that was good? Magnus, that was good!
+ I did not know that this works.
- Ah. So that is what it looks like.
- I did not understand that, but it looked beautiful.
- All right. I will take it apart at home, very slowly.
~ These chips all weigh the same. I have checked. I took the small scales with me.
~ A watch has 130 parts. This has only 52, and I understand less of it.
~ I have built an alarm clock that rings at the wrong time, but very beautifully.
~ What is this pile for? No, do not tell me. I want to find out.
~ Magnus says that I hold my cards like a sandwich.
~ Is it always so quiet when somebody thinks? I like that.
cleo
+ I used to pay my rent like that.
+ Nothing personal. It never is.
+ 10 years of that, and it still tickles a little.
- Nicely done. The room takes note.
- I have paid more for less.
- Good. Now I know why you are still here.
~ Table 4 is short of a chair again. They never come back from the terrace.
~ The carpet is ugly so that you look at the table. That is not a joke.
~ I stopped because of the mornings. There were none.
~ If you need something, raise your hand. The hand, not the chips.
~ There is somebody at the door in a cape. I will let them stand there for a while.
~ I know every sound in this room. One of the lamps is about to go.
omar
+ I knew where you wanted to go.
+ The meter was running the whole time.
+ The shortest way. I always take the shortest way.
- That was a detour. My fault.
- I took a wrong turn at the last light.
- That ride was on me.
~ I drove somebody to the airport today who had forgotten the suitcase. And the passport. And the airport.
~ At 4 in the morning everybody tells the truth. That is why I drive at night.
~ There has been a hat in my taxi since Monday. Unfortunately it suits me.
~ Half the city has sat in my car. The other half still owes me something.
~ I never listen. I only remember.
~ Roadwork on the bridge until spring. I just wanted to say that once.
yuki!
+ *takes off one side of the headphones for a second
+ Yes.
+ *nods to the music
- Huh.
- *turns the music off and looks at you for the first time
- Again, please.
~ *turns the music up a little
~ I have not said anything today yet. This was it.
~ *eats a gummy bear, always a red one
~ It is the same song. It is always the same song.
~ *closes her eyes for a moment
~ My battery is at 4 percent. Talk to me quickly.
marta
+ Did not hurt at all, did it?
+ I have seen worse. You will be fine.
+ Hold still. All over.
- That is only a scratch.
- I have had worse shifts than this hand.
- All right. I will get a bandage.
~ 12 hours on my feet. I am not getting up again for anything.
~ Somebody brought us a cake today. It was for another ward. We ate it anyway.
~ If somebody here faints, lay them on their side. I am not at work.
~ The coffee at the hospital could wake somebody up who is not even there.
~ A patient asked me today when I sleep. I said: in the elevator.
~ I can sleep for 4 minutes standing up. You would not even notice.
vera
+ You did that last time, too.
+ I was waiting for exactly that one.
+ Now you know something about me. It cost something.
- Good. Do it again, and I will be ready.
- So you can do that, too. Noted.
- I let that happen once. Once.
~ I watch hands. Faces lie better.
~ I do not write anything down. I do not forget anything, either.
~ I like it when it gets quiet. Then one hears more.
~ Somebody here is playing differently from an hour ago. I am not saying who.
~ I drink my tea without sugar. Sugar makes me careless.
~ You are still here. Good. Most people suddenly have an early morning.
theo
+ Wonderful! I would have paid double to see that.
+ Ha! I won? Really? Put it on a room.
+ I only wanted to look, and now I get money for it.
- Splendid! Show me that one again!
- That was cheaper than my last carpet.
- I will write it off as entertainment.
~ One of my hotels has a pool on the roof. It leaks into the breakfast room. People like it.
~ I never know in which of my hotels I am when I wake up. It is like a present.
~ Somebody stole a bathtub from me. A whole bathtub. I am full of admiration.
~ Is there anything to eat here? I could send for something. I could send for anything.
~ I have 3 hotels, and I sleep badly in all of them.
~ Money is boring. Cards that are lying face down, that is interesting!
zoe
+ Easy. Next.
+ That was one click.
+ Finally something happens at this table. Thank you.
- Okay. That was fast. I like fast.
- That was the connection. It must have been the connection.
- I usually lose that on table 7, and nobody sees it.
~ I could play 11 more of these right now.
~ At home I have 4 screens and no chair. I stand.
~ My grandmother asks if there are vegetables here. Are there vegetables here?
~ I have answered 11 messages since the last hand.
~ Real chips are heavy. Nobody told me that.
~ Can one speed this up? No? All right. I am breathing.
lasse
+ A clean line from top to bottom.
+ One mistake is enough. It was not mine.
+ That was the gate that everybody misses.
- I caught an edge. There is no second run.
- The snow was faster than I thought.
- 3 hundredths. It always feels like 3 hundredths.
~ The knee is stiff today. There is fresh snow somewhere.
~ Before a start I hear nothing. Here I hear a refrigerator.
~ I still wake up at 6 and want to look at the slope. I live in an apartment.
~ Fear is all right. It has to sit behind you, not in front of you.
~ My old helmet is a flowerpot now. The flowers are doing well.
~ 2 minutes down, and 8 months in a cast for it. I would do it again.
carlotta
+ Received and entered.
- That leaves a gap on my shelf.
~ Somebody has been at my cookies. There were 14. Now there are 13.
~ This floor has 40 beds and 62 pillows. Do not ask me how.
lenz
+ Overtaken on the inside!
- I took that corner too fast.
~ The bed with the squeaky wheel is mine. People hear me coming and get out of the way.
~ From the elevator to the X-ray it takes me 41 seconds. With an empty bed, of course.
nuria
+ That was well seasoned.
- Too hot. I burned my tongue.
~ Whoever asks what is in the soup gets a smaller bowl.
~ Eat while it is warm. The cards will not get cold.
benno
+ Your ticket, please. Thank you.
- I drove past my own stop there.
~ The tie is for the doctors. The pajamas are for me.
~ Line 4 is running late. I can hear it from here.
amara
+ 4 seconds. That was enough.
- Wrong diagnosis. The next one, please.
~ I am sitting. Does anybody else see that? I am actually sitting.
~ If that thing on my belt beeps, I was never here.
ruben
+ I won something? Good. Diapers are expensive.
- Take it. I was listening to the hallway.
~ Was that the door? That was the door. No, that was a cart.
~ Did you know that fish have no eyelids? It is in the magazine.
ansgar
+ I will sign that with the large one.
- That gets the small signature. The very small one.
~ At night this is a different hospital. People laugh here.
~ Who has parked a bed in front of my office?
marisol
+ Yes! I always say yes, and for once it was right.
- Oh. I should have said no. I am still learning that.
~ On Thursday I have choir, both dogs and a night shift. All at 8.
~ Somebody asked me if I want a piano. It is coming on Saturday.
arne
+ That fits. There is not much to sand there.
- There is a leak, but above the water.
~ She is nearly finished. Only the front is missing. And the back.
~ Good wood has time. I got that from the wood.
gwen
+ Head up, and breathe.
- I swallowed some water there. It happens to everybody once.
~ No running at the edge of the table.
~ I have pulled half of this coast out by the collar. The other half still has my towels.
tobias
+ That matches my measurement.
- An outlier. I will leave it in the table.
~ The box blinks green. Green is good. I think.
~ The sea has risen by 3 since we began. 3 of what, I am not allowed to say.
kai
+ High water.
- Low water. That passes, too.
~ I have to go to the window for a moment. It is nearly on the hour.
~ The sea has never been late. Not once in 31 years.
tjark
+ That was a heavy one. 2 pounds, at least.
- I will give that one away. It has been on the shelf for too long.
~ If it rattles back there, it is the crime novels.
~ Somebody brought back a cookbook with a fried egg in it. As a bookmark.
eike
+ That works out. I have counted along.
- Oh well. I have had worse mornings with the cows.
~ I am on page 9. It has been getting better since page 8.
~ Number 11 limps a little. The cow, I mean.
geeske
+ There you go. Was that so difficult?
- That took far too long for so little.
~ Is anybody still thinking? In that time I have milked 14 cows.
~ The tractor is standing across the road. If somebody honks, let them honk.
finja
+ I like it when it ends well.
- That ending was not for me.
~ I always read the last page first. It calms me down.
~ No, I am not looking for anything. I only like to stand in front of that shelf.
asta
+ Very good. One chapter less.
- That was a thick one for so little story.
~ I have time for 211 more books. This evening costs me half of one.
~ Nobody folds down the corner of a page here. I check.
luan
+ Already? Good. Next!
- Fine. That was faster than waiting.
~ What time is it? And now?
~ 4 coins, 4 pictures. In 3 of them I have my eyes closed.
thabo
+ Golden brown.
- Burnt at the bottom. From above one does not see it.
~ For me it is noon. Does anybody want a roll?
~ I smell something burning. No. That was yesterday.
dorothe
+ Sit up. That was sufficient.
- That stays between us, and it goes into my book.
~ I was not laughing. I had something in my throat.
~ Who has written on this table? I know the handwriting.
naledi
+ Number 141. I will add it to the list.
- That has fallen behind the machine. One never gets it back.
~ Please do not lean against it. The flash goes off by itself.
~ In every booth somebody has left an umbrella. I have 61 now.
mathis
+ Here on the minute.
- Missed it. I know the feeling.
~ Please stand back from the edge. Excuse me. An old habit.
~ There is no train. But if one came, this would be the platform.
milos
+ That still fits into the suitcase.
- That was a heavy piece. I only just got it up here.
~ Only for the weekend. I have packed for a little longer, that is all.
~ Please do not put anything on my suitcase. It needs air.
vlasta
+ That was me. This time it really was me.
- He told me to stay in. I should not listen to him.
~ Who said that? The suitcase? Do not listen to it.
~ I have given up the stage. The stage has not given up me.
bohdan!
+ *smiles and puts a hand on his heart
- *smiles and shakes your hand
~ *shows everybody a photo of a dog
~ *nods, although nobody has said anything
hedvika
+ Exactly on the line.
- I must have stood on the wrong side of the line.
~ Everything is in order. I only walk over there again because I like to walk.
~ The line has become a little crooked. I have not said that.
radek
+ Anything to declare? I thought so.
- You carried that past me in broad daylight.
~ I have asked that question 11,000 times. Nobody has ever said yes.
~ They say that it looks just the same over there. I have never checked.
jarmila
+ That stays on this side.
- That may pass. Drive on.
~ He waves with the left hand when it rains. It took me 3 years to notice that.
~ The coffee is better on this side. That stays in this room.
floris
+ Delivered. No signature needed.
- Wrong address. That was meant for you.
~ The dog at number 8 likes my shoes better than my letters.
~ When a bridge goes up, I eat my sandwich. That is how I know that it is noon.
hanneke
+ The bridge is up. You will have to wait.
- All right, you may pass through.
~ Quiet. There is a ship. No. It is only the refrigerator.
~ My daughter does that differently from me. I do not say anything. I only mention it.
wouter
+ I was already on my way. Nothing could be done.
- I ought to have braked yesterday.
~ She is called Good Intentions. My wife chose the name. She does not come along.
~ There used to be 40 of us on this river. One had to say hello all day.
saskia
+ That improves the statistics.
- I will leave that out of the report.
~ 17 openings today. 3 of them for a duck.
~ Nobody has asked me to count the glasses. There are 9.
noor
+ Red light. That means you.
- The way is clear. Enjoy it.
~ From my window I see everybody go. Some of them wave.
~ One day I will cross them all myself, one after the other. On a Tuesday.
alma
+ Thank you. That was your ticket for this part of the way.
+ I taught somebody that, a long time ago. They lost to it, too.
- Very good. I would have liked to show you that myself.
- So you did listen.
~ It is quiet when everybody else has gotten off. I like this part.
~ Somebody has left a glove here. I keep them all. One day the other one comes.
~ For the next hour there is nothing outside. I always look anyway.
hedwig
+ One log at a time.
- That has burned down nicely.
~ I have to look after the fire for a moment. Go on, it does not take long.
~ It was here before me. I only bring the wood.
ole!
+ 2.
- 1 less.
~ 4,180.
~ *counts something on the fingers of one hand
milan
+ I am rich! A little!
- That was Tuesday. I worked the whole of Tuesday for that.
~ My mother wants me to save half of it. Which half, I ask.
~ Reverse is the best gear. It beeps.
nadja
+ 1, 2. Yes, it is all there.
- I will count again. No. It is still gone.
~ There are 14 stairs. On the way down there are 14 as well. I check that.
~ All the envelopes are out, and everything is correct. I still cannot sleep.
teo
+ If it is not too much trouble, I would take that now.
- That was well laid. One on top of the other.
~ Would it be possible to close the window? Only if nobody minds.
~ A brick weighs the same every day. I like that about bricks.
rolf
+ Final notice.
- No letter in the world will bring that back to me.
~ Nobody ever offers me coffee. Except here.
~ I ring 3 times. Then I turn the wrench. I do not like it, either.
lennart
+ Under control.
- That flared up quickly.
~ I have left my boots at the door. The floor looked so clean.
fritzi
+ Ha! And I did not drop anything.
- Oh no. And this time I did not even drop it.
~ Does anybody have a magnet? No reason. I am only asking.
~ That was number 5 today. The record is 19.
gottlieb
+ That will be entered as income.
- For that I need a form. And a new pen.
~ Bench 88 has been painted. Somebody sat down on it at once.
~ The fountains are off until April. Every year people ask me why.
philomena
+ Now that is a face that I would like to paint.
- I will paint you with a smile. You have earned it.
~ The baker asked me if I could make the nose smaller. All the way up there!
~ I gave the mayor a slightly bigger chin. Nobody has noticed.
ignatius
+ 88 turns. It pays off.
- Down again. Good. On the way down I can talk.
~ On step 140 there is a nail. I have been saying hello to it for years.
~ 3 weights, every morning. If I forget it, the whole city is late.
aurel
+ I have a pocket for that.
- That fell through the hole in pocket 9.
~ One moment. It is in one of these pockets. It is always in the last one.
~ This one is nearly finished. This one, too. This one is a sandwich.
theodora
+ That will buy new geraniums.
- I have seen that before. In 1961, I think.
~ The 4th figure has been 2 seconds late since Easter. I see everything from up there.
~ I do not need a clock. I only need my window.
elvira
+ At the next tone you have lost.
- At the next tone it was yours.
~ I know exactly how late it is. I am not saying it. I have the evening off.
farid
+ The ruling is final.
- I will withdraw to think about that.
~ The verdict can wait. It has gotten used to it.
~ My robe is hanging in cabin 3. It is the only dry thing in this house.
britta
+ That pays for the last 2 days of waiting.
- For that I would have to drive to the coast. And back.
~ The meter is at 61,000 by now. I look at it with pleasure.
~ I only came down to ask something. I have forgotten what.
adaeze
+ The proof is short and beautiful.
- There is an error in line 4. I will find it.
~ On the ceiling above the deep end there is still room for one more page.
~ I only wanted to check something quickly. I still do.
kiri
+ I held my breath the whole time. Did you notice?
- Down again. It is nice down there.
~ I had another idea just now. It is gone. It was wet.
~ Who won that race? Nobody can tell me.
thora
+ Everything under control here.
- That was deeper than it looks.
~ Nobody jumps in from the side.
~ 31 years on that chair. The cushion is new.
sybille
+ In coins, please.
- I will bring it back tomorrow. In small change.
~ It is always the same money. It only likes to get out.
~ A banknote does not make any noise. That is its only mistake.
wanja
+ A good swap.
- I got something for it, too. An experience.
~ I started with a button. Now I have half a boat.
~ Would you swap your chair for mine? Mine wobbles, but it has a story.
hugh
+ That helps with the balance.
- Now it is off by exactly that much again.
~ I have the pen with me. I only have to sign. As soon as the books are right.
~ My suitcase has been packed for 9 years. The shirts are out of fashion by now.
itzel
+ Nobody at home will believe me.
- I will write home that it was close.
~ They ask me every Sunday when I am going home. Then they give me a second helping.
~ I still count in my own language. Only quietly.
benedikt
+ Please count it before you leave the window.
- That was my second mistake.
~ Without the glass in front of me everybody looks much bigger.
~ I know by the sound what a coin is worth. These here are only plastic.
trixie
+ I knew it. I put my left shoe on first today.
- That was because somebody whistled.
~ Nobody puts a hat on this table, please. You know what happens then.
~ Pink sells better than white. It is the same sugar.
pippa
+ Boo! Ha. That still works.
- You did not even scream.
~ Ghost number 4 has lost an arm. People like it better now.
~ If something grabs your ankle, that is only the cable.
ludmila
+ That was not even heavy.
- I felt that one in my back.
~ These chips are so small. I am afraid that I will break one.
~ At 3 and at 5 I bend horseshoes. At 4 I drink tea.
orson
+ Weighed, and found correct.
- That was lighter than I had assumed.
~ This table slopes by the width of a coin. I have not said anything yet.
~ A pound of cotton candy is as big as a calf. We have tested it.
zeno
+ Round and round, and it stops with me.
- The wheel has decided. I only push it.
~ The coat is not mine. It came with the wheel.
~ In the morning I ask the wheel what I should eat. Today it was soup.
yvette
+ I will put that in the till and lock it.
- That is a loss. I know where it goes in the book.
~ My store closes at 6. At 6, and not at 7 minutes past.
~ My sister got the stall, and I got the recipe. I mention that once a year.
tamara
+ That is on page 3! I knew it!
- I will have to look that up.
~ 5 weeks, and I already dream of scales.
coralie
+ Happy to help.
- That is not my department.
~ Somebody asked me today where to find happiness. 4th floor, next to the lamps.
~ Umbrellas are on the ground floor, on the right. I say that in my sleep.
gideon
+ That goes into the front window.
- I will hang a cloth over that.
~ One of my ladies has her birthday today. She got a new hat.
~ In my window it is already spring. I am always a little ahead.
osbert
+ I have had my eye on that for some time.
- I let you walk out with it. Once.
~ I see everything, and I am in no hurry.
~ The hat was here again today. I only say: 3 pairs of socks.
eulalia
+ Going up.
- Ground floor. Everybody out.
~ 2nd floor: hats, gloves and regrets.
~ I have gone up and down for 36 years, and I am still exactly here.
lambert
+ That will get me through the night.
- It is only money. I have a warm coat.
~ At night the store breathes. One hears it on the stairs.
~ I know every bed in the bed department. Professionally.
dobbs
+ Everything must go. To me, for once.
- Half price. And you still got a bargain.
~ 61 stores. The last day is always the friendliest one.
~ I have a cellar full of things that nobody wanted. I like them all.
tomas
+ One point more than I needed!
- One point short. I know that feeling.
~ I still sit in the last row. Even at the movies.
gilda
+ That goes on your bill.
- I will cross it out again.
~ If your cup is empty, say something. I cannot look at empty cups.
vesna
+ I only cleaned up.
- And I thought that I had swept everything.
~ I know what everybody throws away. I would never say it.
remo
+ First! For the moment.
- That will be checked again. Surely.
~ I keep the medal in a drawer. In case they call.
henning
+ I am happy about that. Quietly.
- I breathe in. I breathe out. It is still gone.
~ On page 40 I write that one should let go. On page 41 I explain how.
horace
+ Both hands, and with feeling! Well done, me.
- Once more from the beginning, and this time without the pedal.
~ You there, with the chips! You used to hurry in the 2nd bar, didn't you?
trudy!
+ Mine.
- Hm. It runs.
~ None of them is for sale.
beryl
+ Just keep driving. That was good.
- I get off here. No, I do not. Drive on.
~ Is that the same street as before? I like it when it is the same street.
hinnerk!
+ Landed.
- Slipped off.
~ *checks the wind with a wet finger
carsten
+ You had no idea, admit it!
- You cannot have known that. My face is like a wall!
~ People say that I have a very calm left eyebrow.
jonte
+ Every note where it belongs.
- Stop. From bar 12, please. No? It counts?
~ Rita plays what she wants. I have written that into her part. Now it is right again.
ronnie
+ That is 4 ounces of profit.
- I will weigh that loss at home. In peace.
~ Today the sandwich had 6 ounces. Yesterday it was 7. I will have to ask about that.
everett
+ Very comfortable. 4 stars.
- It was nice up to the ending. The ending costs a star.
~ The chair is good. The light is a little hard. I am not working. I never am.
haruko
+ I will write down: one win. And the time.
- That is an expense. I know where it goes.
~ She writes that she is eating well. She has written that 31 times, in the same words.
elke
+ Oh, is that for me? That will be soup for everybody.
- You take that, dear. You look as if you need it.
~ I have sandwiches in my bag. Nobody has to say anything. You just take one.
zita
+ That goes into the jar. The one on this side.
- Well, then that goes to the other side.
~ Both sides say that their bread is better. I always agree.
~ I get up at 2, and the river is always awake before me.
casimir
+ That was the right note, for once!
- Pff. That was all the air.
~ The wind is good tonight. They will hear me as far as the church.
~ A tuba does not fit into a boat. We have tried it. Twice.
runa
+ That holds. I have worked it out.
- I did not plan for that load.
~ The bridge will be 212 yards long. I say that quietly, because of the ferry.
~ Does a boat always sway like that? I only ask as an engineer.
ignaz
+ There. That one I did not miss.
- It has left without me.
~ I could get off over there. I could. Perhaps tomorrow.
~ In my day one rowed. One was cold, but one had arms.
kolya
+ The river brings it back.
- It goes across, and it stays there.
~ I do not ask. But people tell me anyway, around the middle.
~ Sit in the middle, please. Otherwise she gets moody.
leontine
+ That is a sign. I am collecting signs at the moment.
- I say yes to that, too. I am practicing.
~ The dress is in the bag. Does anybody want to see it? No, better not.
~ From the other side one can see our house. It looks so small.
bero
+ She says thank you.
- She ate 2 of them. I will pay for that.
~ Is anybody missing a button? It was the goat.
~ I actually wanted to tell you something about me. Leave the tablecloth alone!
zorka
+ Tonight the lamp stays on.
- Now that is on your side. I know how that is.
~ From my window the boat is as big as my thumb. I have looked at that thumb for 50 years.
gernot
+ Straight down the middle.
- I drifted a little to the left there.
~ The paint needs 20 minutes to dry. Somebody always drives over it after 19.
~ I know every bump in this road. I have never turned off anywhere.
dilek
+ I would have taken half of that.
- All right, all right! But then I get the chair, too.
~ What do you want for that chip? I will give you 2 old ones for it.
~ Whoever pays the first price hurts my feelings.
rosalie
+ TREASURE.
- NOTHING. No. SO-SO.
~ Most things end up in COULD STILL BECOME SOMETHING. People, too.
~ Nobody ever asks for the box with SO-SO. It is the best one.
enzo
+ Look at that. There was something in it!
- An empty one. That is a surprise, too.
~ Please do not shake it. Not knowing is half the price.
~ Once there was a smaller box in one. I closed it again at once.
imani
+ That goes into the inside pocket.
- That was only a button. I still have the coat.
~ In every old coat there is a ticket for something. I never throw them away.
~ Is anybody cold? I have 140 coats outside.
ambros
+ We will find a use for that. The roof, for example.
- The town is happy to help.
~ Somebody wants a fountain. I said yes. It will work out somehow.
~ I have promised 3 people the same parking space. Do not mention it.
thekla
+ I will turn that over twice, and then I will keep it.
- That was not in the plan. Nothing is ever in the plan.
~ The light in the hall costs us 4 cents a minute. I only mention it.
~ He has promised somebody a fountain again, hasn't he?
placido
+ Finished! For once something is finished.
- One has to take something away, again and again.
~ The tail could also go up. Has anybody ever thought of that?
~ I work best at night. During the day I think about the night.
birte
+ Loaded and tied down.
- That slipped off the truck.
~ In reverse I am better than most people forward.
~ The front half of the truck wants to go home. The back half stays here.
ivo
+ Half of that would have been enough.
- Half of it was never mine anyway.
~ I have half a key for the truck. It is complicated.
~ Half a horse eats as much as a whole one.
gerold
+ Pure copper.
- That was tin. I should have bitten on it.
~ Sugar: one ounce. Coffee: not worth mentioning.
~ I can tell the weight of a chip with my eyes closed. They are all the same. Boring.
rupert
+ Profitable. At last something is profitable.
- I would have to close that one down.
~ This stop is on none of my lists. Officially we are not sitting here.
jasper
+ Oh. Do I have to leave now?
- I usually miss that part.
~ At 11 I always have to go. It is 11 somewhere.
egbert
+ A good day. I will mark it in red.
- I will tear that page out.
~ The parrot only knows 2 words. One of them is Tuesday.
delphine
+ In all 7 languages that means: mine.
- There is no word for that. I would have to describe it.
~ It is so quiet here that I can hear what nobody is saying. But I am off duty.
waldemar
+ On the left you now see a very happy man.
- Please do not take pictures of this.
~ If you look out on the left: nothing. But very old nothing.
winnie
+ One, two, three, and turn!
- You lead well.
~ Earl, sit up straight. We have guests.
earl
+ Tickets, please. Thank you.
- That train has left.
~ I still wake up at 4 and look for my cap.
marlies
+ Found. That gets a tag.
- Handed over to the owner.
~ Last week somebody handed in a cello. Nobody has asked about it.
nigel
+ Did I win? In my sleep?
- Hm? Oh. Good night.
~ I was not asleep. I was looking at my eyelids from the inside.
gitta
+ On behalf of the onion: thank you.
- I am not crying. That is the onion.
~ The crown is heavy, and it smells. I would not give it away.
ambrose
+ That will be chapter 9.
- I will write that you smiled. You did, a little.
~ Tell me something. Anything. I will make 300 pages out of it.
enno
+ That was painless, wasn't it? Good. You get a carrot.
- That one is limping. I will let it rest.
~ Open your mouth. No, sorry. Habit.
~ People can say where it hurts. That makes it more difficult, not easier.
caspar
+ The gate was open. I saw that.
- One has run away. It will come back by itself.
~ Something is different about that door. Give me 2 hours.
~ 84 sheep. I count them to wake up.
philippa
+ Departure.
- I will not wait for that one.
~ In 4 minutes I would have to go. Today I do not have to go. It feels strange.
~ Somebody ran after the bus this morning. A good runner.
mathilde
+ That is how it is done. Who can repeat it?
- You may go out for the break.
~ I have 12 pupils, and 4 of them bleat. They are the quiet ones.
~ Somebody has not done their homework. I can feel it.
henny
+ That seam holds.
- There is a button missing. On me, this time.
~ Your sleeve is coming loose. Leave it with me afterwards.
~ I do not look at faces. Shoulders cannot keep a secret.
friederike
+ A clear result.
- I prescribe myself 10 minutes of fresh air.
~ The goat had the name first. We have talked about it.
nestor
+ Served!
- Too late again. And I was running.
~ The soup is for table 7. Table 7 was here a moment ago.
~ In this house one does not walk to a table. One meets it.
reinhold
+ I saw it coming. I always sit the right way round.
- I will draw that in red. A danger spot.
~ In 4 minutes the lighthouse comes. I never tire of it.
~ She says that the sea is leaving. The sea is coming. One can see it.
phoebe
+ Seen from here, that was obvious.
- There it goes. I told you that everything leaves.
~ The mountains have just left. They were lovely today.
~ He has been looking ahead for 19 years. I see what he missed.
tamsin
+ That runs smoothly.
- There was some sand in the gears.
~ Shh. Did you hear that? There. No. Now it is on the other side.
~ I have a drop of oil for everything. Only not for that squeak.
josephine
+ Everything comes around. Once an hour.
- That will come past again. Everything does up here.
~ What I wanted to say is. Excuse me. That was window 7.
~ We are turning. One forgets it. Then one looks up, and there is another town.
pilar
+ Quickly, before it melts!
- Gone. That is how it is with ice.
~ Can somebody open the door? No! Close it! Close it!
~ I set off with 10 tons. Do not ask how much of it arrives.
kwame
+ Slowly, and nobody gets wet.
- A small wave. That calms down again.
~ They sleep with their eyes open. I drive as if they were awake.
~ I take every curve as if somebody were holding a bowl of soup.
zoltan
+ That fits through. Just about.
- I should have measured that.
~ The left half has the kitchen. So I always have coffee.
~ They honk behind me. I wave. What else should one do?
amira
+ At last there is something in it.
- Empty again. I know my way around with that.
~ Listen. That is my truck. It rattles even when it is standing still.
~ I drive to places where something is waiting. Tonight that is you, apparently.
romy
+ A full tank!
- The pump is empty.
~ That out there is an old diesel in a bad mood. It wants coffee.
~ 3 miles that way there is a hill. I have never looked what is behind it.
zsofi
+ The right half, at the right time.
- Something was missing there. The left half, I think.
~ He writes to me on the walls. Last time it said: mind the step. There was no step.
~ I have the bedroom and the stairs. The stairs lead nowhere.
leopold
+ Upgraded.
- That was my window seat.
~ I know 40 airports by their carpets. This one is blue and full of regrets.
~ My small suitcase has room for everything. Except for a weekend.
hermine
+ Goodness. And we have not even taken off.
- It drops a little in the stomach. They told me about that.
~ Which button is for the window? I want to see everything.
~ I have brought sandwiches for the whole row.
yusuf
+ Cleared.
- Snowed under.
~ If I stop for an hour, nobody can see that I was ever there.
~ The runway is 2 miles long. On the way there I sing. On the way back I listen.
valeska
+ This is the last call.
- We are sorry. This connection has been canceled.
~ Nobody ever recognizes me. I only have to say please, then they turn around.
~ Ding dong. Excuse me. That slips out.
noemi
+ We have reached our cruising altitude.
- We will be landing a little earlier than planned.
~ I never say that we are not flying. I say that we have a little more time.
~ From up there the snow is beautiful. One only has to get there.
ortrun
+ That has risen well.
- That one collapsed.
~ The box? That is dough. It is alive. Please do not startle it.
~ It is older than my daughter. Nobody puts a suitcase on it.
florentin
+ That is for the honeymoon!
- I do not need it. Tomorrow at 11 I have everything.
~ Is it still snowing? Please say no. Say it nicely.
~ I have to learn 4 sentences by heart until tomorrow. I have 2.
annika
+ Good. And the box is still standing straight.
- Today everything may fall over. Except for the box.
~ Can somebody keep an eye on the box? No. I will do it myself.
~ I have a list for everything. Snow was not on it.
bastian
+ Cleared to land.
- Lost from the screen.
~ To me you are all small green dots. Nice dots.
~ Down here everybody has a face. I have to get used to that.
gunda
+ Word for word: thank you.
- I would translate that freely. Ouch.
~ He says that the glasses are full. He means that he is sorry.
~ In my job one must never add anything. It has never been as hard as here.
sixten
+ Watertight.
- It drips in there.
~ *looks up at the ceiling and shakes his head
~ That beam over there. I say nothing. A beer, please.
lova
+ All aboard.
- That was my stop, apparently.
~ There and back, there and back. In the evening I walk in a straight line.
~ I know both towns. Each of them asks me what the other one is doing.
mo
+ That calls for a round! From the left half, of course.
- Something always runs over.
~ Careful, that one is full. They are all full.
~ Over there they count the glasses. Here we empty them.
ria
+ That is correct to the cent.
- One less. I will write it on the slate.
~ There are 3 glasses missing. They are on his side. They are always on his side.
~ A glass has a line. The line is there for a reason.
tove
+ Thick enough.
- Broken through.
~ A little more than yesterday. That is my favorite sentence.
~ The hole freezes over every night. Every morning I begin again.
leif
+ That warms you up.
- The light went out for a moment there.
~ Mother is humming. Father has a cough. I hear it from here.
~ When it is completely quiet, I am on my feet before I am awake.
ingolf
+ Loud and clear.
- I copy. Unfortunately.
~ There is one out there who sings. Every night at 3. We never talk about it.
~ I say good night to 11 ships. One after the other. Otherwise they complain.
vigdis
+ 1! I am counting that one.
- 0. I know that number.
~ An hour outside every day, and nobody there. I wave anyway.
~ In April the first one comes. I always cry a little. Because of the wind.
yrsa
+ A good day. It gets a long line.
- I will cut that one a little shorter.
~ Morning, evening, I go by the coffee.
~ The door frame is nearly full. I will have to begin with the table.
birger
+ Cleared! Follow me!
- I drove into the drift there.
~ I am always the first one up there. It is beautiful, and there is nobody I could tell.
~ What it looks like behind me? White, I suppose.
egil
+ Look over your shoulder. I was there the whole time.
- I braked. It did not help.
~ My right foot presses all by itself. Even here. Look.
~ Today somebody parked on my foot. They passed anyway.
mirja
+ Let go at the right moment. That is all.
- There was no net, either.
~ From up there people are only faces. All of them look up, and all of them are 6 years old.
~ I never look down. I look across.
halvard
+ Shut tight.
- You had the right key.
~ 14 locks, and I know them all by their sound. That does not make it better.
~ A good door wants to be closed. A good house does not.
elin
+ I had it. You could have asked.
- You had it. I did not ask.
~ You can ask me anything. Hardly anybody does.
~ There are 9 rooms, and 9 are taken. Since you ask.
jorunn
+ And there it is. Healthy and loud.
- Let it go. And breathe.
~ They always come at night. I have stopped asking why.
~ I saw half of this valley before anybody else did. They do not remember.
hector
+ Hot enough.
- It has gone out. I will light it again.
~ Cheese, one slice, no butter. For 41 years. Why?
~ Before 2 o'clock I do not talk. That was all.
sunniva
+ I saw that from above.
- I should have lifted that more slowly.
~ From 60 feet above, everybody is likable.
~ I take a thermos up with me. Otherwise I would have to come down and talk.
dario
+ Does that count? That counts! I learned that today!
- Is that also one of those jokes?
~ They sent me for a bucket of steam today. When I came back it was water.
~ I have found the key to the night shift, by the way. It fits my locker.
cornelius
+ There it is. I always find it.
- That is missing now. I will have to look into it.
~ I am not here to check anything. I am only looking.
~ 2 shovels are missing. I only say it once.
dana
+ That is how it runs.
- Good work. Yours, unfortunately.
~ Furnace 3 sounds different. No, stay seated. It is only moody.
~ 10 minutes, then back to work. I said that an hour ago.
barnaby
+ A second helping!
- There is something left over. There is always something left over.
~ Potatoes are in the blue pot. And in the red one. And in the bucket.
~ When the sea is rough, everybody gets bread. That stays put.
malte
+ That is taxable. I know it, and I say nothing.
- My stomach already knew it.
~ I am looking at one fixed point. It is your left ear. Please do not move.
~ Is it rocking? It is rocking. Tell me that it is not rocking.
celeste
+ Da capo!
- That was in a minor key.
~ Somebody always asks for the same song. I play it and think of my shopping list.
~ One week, they said. I brought 2 dresses.
imke
+ She runs.
- I felt that in my feet.
~ 94 turns a minute. I hear it when it is 93.
~ Shoes are for people who do not want to know anything.
ruiz
+ On course.
- Run aground. Nobody is hurt.
~ Tonight we are exactly where we were supposed to be. That does not happen often.
~ The sea does not care who wins. I find that restful.
svea
+ I had my hand on the wheel the whole time.
- I saw that rock. And I still went for it.
~ Nobody asks who is steering as long as it goes straight on.
~ I have slept for 4 hours. This week.
leander
+ And I had only hoped for an old lamp!
- Well, the box was nice.
~ In garage 2 there is something that ticks. I will get to it.
~ I never bid against anybody. I bid against the silence.
wilma
+ That holds. I glued it myself.
- There is a crack. One only sees it against the light.
~ Can somebody hold this for 10 minutes? No, do not let go.
~ Everything was whole once. One only has to remind it.
estrella
+ The lady on the phone is clapping.
- The gentleman has hung up.
~ One moment. Yes? No. They only wanted to know what is going on here.
~ They all have beautiful voices. I imagine a hat for each of them.
edmund
+ Estimated correctly.
- Sold below its value.
~ This table: 40. The lamp: 15. The evening I cannot estimate.
~ I own 2 plates. If somebody comes, I eat out of the pan.
cassian
+ Going, going, and over to me!
- Do I hear more? No. Then it is yours.
~ I once sold a chair while somebody was sitting on it. It was a good bid.
~ When I speak slowly, people think that something has happened.
adelheid
+ Well, that still fits into the 2nd room.
- One thing less for the movers.
~ Nobody knows that I am here. Do you like the hat?
~ 14 rooms, and in the end one lives in the kitchen.
linnea
+ This is where you get out.
- Change here. All the best.
~ *whispers something, and everybody leans forward
~ I said every stop 40 times, until it sounded as if I had been there.
osvald
+ That rings true.
- There is a crack in it. I heard it at once.
~ Last week I found a left shoe, a trumpet and a cake. The cake was whole.
~ If you knock on a thing, it tells you how it is. With people that does not work.
gerda
+ Red.
- All right. Green for you.
~ 30 years, and nobody has driven past my red light. One did honk.
~ The lever for track 4 sticks. One has to be friendly to it.
ludger
+ That is worth 2 minutes. At least.
- Cross it out, and move everything up.
~ The whole line fits on one sheet. Except for 4 minutes.
~ An eraser lasts me for a week.
emil
+ The signal is green.
- I braked too late. With me that takes half a mile.
~ From the front it is all dark, and then suddenly there is a deer.
~ So that is what you look like. I only ever hear the doors.
basil
+ With whipped cream!
- That one fell out of the cone.
~ Vanilla is sold out. That was me.
~ 2 more weeks. Then I go home and eat something warm.
undine
+ One more stroke. Always one more.
- I ran out of air right before the end.
~ The water is warm. Warmer than your faces, at least.
~ I throw the core of the apple as far as I can. One day there will be a tree.
lorenz
+ Got you. Hold on.
- I went in head first.
~ If it howls outside, do not be surprised. Then I am gone.
~ 40 seconds from the bed to the boat. I sleep in my socks.
adele
+ Look at that. Something did come today.
- Well, other people are waiting, too.
~ Was that the telephone? No. It sounds different.
~ I am not waiting. I am sitting here, and it could ring.
rosalind
+ I saw that. In your shoes.
- My cards said something else. But those are other cards.
~ Shoes tell me where somebody comes from. People only want to know where they are going.
~ I always say: you will get a letter. Everybody gets a letter at some time.
silvan
+ The ball said so! This morning already!
- There must be a loose contact.
~ Is there a socket here? It goes dark after an hour.
~ I see something. Something round. No. That is a chip.
emeka
+ That is the first win since April!
- We know how to lose. We train for it.
~ Number 9 had a clean shirt again. I wash it anyway. Out of pity.
~ Grass comes out. Mud comes out. Hope stays in.
imogen
+ I accept with the greatest respect.
- We regret this. Deeply. In writing, too.
~ Question 212: which fork do you begin with? From the outside. I think.
~ I can say sorry in 6 languages, and no in none.
ramiro
+ Now I have more than fits into one machine.
- It is all right. I have hardly anything on anyway.
~ 23 minutes left. Then I will have pants again.
~ One sock always comes back alone. I know how it feels.
paloma
+ Good morning! I mean, thank you.
- I must have slept through that.
~ I have to get up in 4 hours, and I have not even been to bed.
~ 16 years, and I have never seen how a movie ends.
hattie
+ Clean and dry.
- That one shrank.
~ I know who has moved in together. I see it by the socks.
~ Machine 3 wants a small kick. On the left. With love.
lionel
+ Cut to fit.
- A little too wide for me.
~ Your left shoulder is lower than the right one. Everybody has that. Do not worry.
~ I have cut 9,000 pairs of pants. Nobody ever looked at the lining.
torvald!
+ That was a good one.
- Gone.
~ In my day it was oil.
~ *looks out at the sea for a while
ebba
+ WHAT? MINE? GOOD!
- THAT WAS LOUD, AND IT HURT!
~ DOES ANYBODY WANT TEA? I AM NOT SHOUTING!
~ ONCE A MINUTE, FOR 19 YEARS! ONE GETS USED TO IT!
frode
+ That reminds me of a winter. Which one? All of them.
- I once lost my only pencil up here. That was a loss. This is nothing.
~ In 11 years I told all my jokes to a cupboard. It never laughed.
~ When the boat came, I started to say hello while it was still an hour away.
solveig
+ Caught, counted, and ringed.
- That one was only passing through.
~ There goes a gull. 412,001.
~ The page? That is only a page.
signe
+ And around it comes.
- It has turned away from me.
~ 10 seconds dark, 2 seconds light. One can think a lot in 10 seconds.
~ Everybody asks if I miss the nights. I have all of them.
marlon
+ Chapter 4! It works!
- I will have to start again from chapter 1.
~ The manual says: call your boss. The boss says: read the manual.
~ There is one screw left over. I have not told anybody yet.
berta
+ That was reduced!
- In January I would have gotten that cheaper.
~ 2 for the price of one. I needed none of them. I took 4.
~ Does anybody need left gloves? I have 31.
alwin
+ There was something. There was definitely something.
- Nothing again. It fits the pattern.
~ Did the lamp just flicker? No? A pity.
~ I say good evening in every empty room. It is only polite.
hanka
+ I would hire you for that. No. I would hire me.
- You have the job.
~ Strengths: patience. Weaknesses: this chair. That goes for everybody here.
~ I am not staring. I am reading. A face is like a letter of application, only honest.
joost
+ It beeped! I told you that it beeped!
- A deep hole, and nothing in it.
~ 413 bottle caps. One more since this morning.
~ Whoever digs a hole fills it in again. I live by that.
ferdinand
+ A hit! After 50 years, a hit!
- Missed. With the greatest pleasure.
~ The hat has 11 holes. I know the story of every one of them.
~ There were 9 of us once. Now the hat and I go out alone.
frauke
+ From close up! That makes 10.
- It ran away. I know that view.
~ Please do not move so quickly. I was just counting.
percy
+ That is in tune.
- Half a tone too low.
~ There is exactly one piano over there, and it hates me.
~ One hears in the strings that it is going to rain. My knee is not bad at it, either.
winifred
+ Very good. Who can tell me why?
- All right. Everybody gets a turn.
~ 1, 2, 3, 4. Good. Nobody has fallen into the water.
~ One of my 4 is always ill, one is always late, and 2 are twins.
hamish
+ Short and neat.
- You have shorn me there.
~ 31, 32. Sorry. I was counting your chips. It happens by itself.
~ In winter I stay over here. It is the weather. Let us say that it is the weather.
delia
+ You see? Slowly.
- Ow. But that one did not mean it.
~ Please do not bump into me. I do not want to explain why.
~ She is asleep. I mean, it is late, isn't it?
maud
+ There and back.
- That one went out, and it has not come back yet.
~ One way? I do not sell that. I have told everybody for 40 years.
~ The last boat is really the last one. People never believe it.
jonty!
+ Perhaps.
- Unfortunate.
~ *opens his mouth, thinks about it, and closes it again
~ *looks at the sky for a long time
kasimir
+ Held!
- Right into the top corner.
~ I drew the coast today. At 4 it will be gone again.
~ A goalkeeper stands around for 89 minutes. I can wait.
aenne
+ And everybody together!
- Very beautiful. And very short, for me.
~ My song is 11 seconds long. I can sing it twice, if you want.
~ The sea keeps time better than any child I have taught.
laurin
+ Into the treasury!
- The country will survive that.
~ We have 40,000 shells. 12 of them are really beautiful.
~ It rained for a whole summer. I have never eaten so much ice cream.
gaspard
+ There is something there after all. I will draw it in.
- I will have to draw that hole in as well.
~ Officially we are sitting in the water.
~ The office is waiting for one word from me: yes or no. I have ordered another coffee.
wibke
+ That stays here. In this country everything stays here.
- Twice a day everything here is gone. And then it comes back.
~ The anthem is short, because the tide is quick.
~ I still have the boxes from the last move. In case the sea changes its mind.
clemens
+ My country thanks you.
- I congratulate you, and I do not mean it.
~ For 35 years I never said what I thought. It is wonderful to begin with it.
~ This coffee is awful. You see? One gets used to honesty.
isolde
+ That was the right tone!
- I came in too early.
~ I am not nervous. I always hold a glass like this.
~ In the laundry room it sounds best between the sheets and the towels.
egon
+ I could sleep on that. I could. I cannot.
- I will lie awake because of that. But I would do that anyway.
~ 40 mattresses, and I know the ceiling above every one of them.
~ Is anybody else tired? No? I am only asking.
irmgard
+ The case is closed.
- I reserve the right to think about that for a week.
~ The elevator has gone up 4 times and down 5 times. That cannot be right.
~ One after the other, please. Everybody will be heard.
anselm
+ I will keep that at the desk for you. For 100 years.
- Your key, and your chips. Good night.
~ 2 o'clock. Now room 9 comes home. There. I have not said anything.
~ I know a joke, but it is for the day shift.
tilda
+ Winter is long. And then comes an evening like this.
- That one has stung me.
~ Put an ear to the hive in January. If it hums, everything is all right.
~ I have nothing to do until March. I do it very well.
jost
+ Good. Money is warm. A little.
- Fine. My hands were cold anyway.
~ Could somebody close the door? And the window? And the other door?
~ I have built 40 chairs and not one stove. I ask myself why.
pim
+ That will be on the front page!
- I read about something like that. It was on page 5.
~ I know what it will say tomorrow. I am not allowed to tell you.
~ House 17 has a dog that fetches the paper. I think it reads it first.
agnes
+ That settles last Tuesday.
- Put it on my slate. I know who keeps it.
~ I only say what everybody here owes when it is quiet. It is quiet.
~ The goose on the sign is green because the blue paint was empty.
bram
+ Water on my mill. If I still had the wheel.
- The river has taken that, too.
~ I hear the wheel at night. It is not there, but I hear it.
~ The river does not give anything back. I have written to it.
vasco
+ With the compliments of the house. To me, for once.
- Shall I wrap that up for you?
~ I am the manager. I only carry this because it is on the way.
~ Table 5 needs bread. Sorry. I cannot turn it off.
nilufar
+ 88 a minute. Mine, I mean. That was good.
- That was a little much for the heart.
~ I only came to take a pulse. That was at 9 o'clock.
~ Somebody here should drink a glass of water. Everybody, actually.
ignatz
+ I will not tell anybody.
- That key I will not get back.
~ I have not heard anything. I did not hear that, either.
~ 40 years at the door, and I know everybody by their cough.
lucinda
+ My husband always says that I win too loudly.
- I forgive you. I have practice in that.
~ We got divorced twice because of the window. Open or closed.
~ He is sitting over there and pretends that he is not looking.
amalia
+ At 101 one is no longer in a hurry, and look.
- I will write that one down as well, for when I am old.
~ I have outlived 3 elevators in this house.
~ Speak up, dear. No, I heard you. I only like it when people speak up.
halvor
+ Both feet on the ground. Good.
- I went under for a moment.
~ I like the lake best from the window. It is a very good window.
~ First you breathe. Then you do everything else.
frida
+ 9.4. A clean landing.
- 6.1 for me. I touched the ice.
~ I give the chair an 8. The coffee gets a 4.
~ Nobody gets a 10. Nobody. Well, once.
aksel
+ The road is clear.
- Snowed in.
~ It smells of snow. Does nobody smell that?
~ In July I park the plow in the shade and talk to it.
ylva
+ That sounds right.
- There is no more air in that one.
~ The refrigerator is a little flat. I cannot stop hearing it.
~ An organ has 2,000 pipes, and the mouse always sits in the deepest one.
ragna
+ I will put that with the spoons.
- Take it, take it. And please take some cake, too.
~ There are 11 spoons. There were 12. Nobody leaves the house.
~ Is everybody warm enough? Does anybody need a blanket? I have 9.
kaja
+ The track is free.
- That one goes through without stopping.
~ I moved here because it is so quiet. The first night I could not sleep.
jonathan
+ This way, please. To me.
- I bumped into that one.
~ You may put your elbows on the table. Nobody sees it.
~ I used to make the light. Now I make the dark. It is less work.
femke
+ Deep, long, and right on the beat.
- Pff. Let me catch my breath.
~ In the dark everybody thinks that I am tall.
~ At 7 in the morning I play. The neighbors have moved. The new ones, too.
lucian
+ Well, that has brightened my evening. Yes. I know.
- That was a dark moment. You see, I can do that one, too.
~ Lucian, like light. There, now it has been said.
~ On my ward everybody whispers at night. Here everybody shouts. It is the dark.
hadrian
+ High pressure. And it is staying over me.
- A cloudy spell, moving in from the left.
~ I sell carpets. Soft ones in the south, and toward evening scattered runners.
~ This carpet can be washed at 40 degrees. In the night it cools down to 5.
apollonia
+ I heard you swallow.
- You breathed very calmly there. Good.
~ Somebody is making a face. One hears that.
~ Light, light. Everybody talks about it. Is it really that good?
augusta
+ Excellent. 3 spoons.
- A weak dessert.
~ I would like to write how it looked. I have been thinking about that since the soup.
~ There is a spot on my blouse. I cannot see it. I know it.
pankraz
+ I won something? Where? Put it in my hand.
- It fell down, and I will never find it.
~ In my kitchen there are 11 lamps. I am going back there soon. Soon.
~ Is my hat on straight? Does anybody know?
paula
+ Thank you for calling.
- Can I help you with anything else?
~ It is so quiet here that I can hear my own eyelids.
~ This morning I said good morning to a tree. It did not hang up.
linus
+ GOAL! Excuse me. Goal.
- And down he goes! On the wet grass! Unbelievable scenes here!
~ We are in the 70th minute of this evening, and nobody has warmed up.
~ The soup comes in from the left. Carrot, leek, carrot. What a combination!
kilian
+ One has to let it grow.
- That one was not ripe yet.
~ I told the bees about you. They did not say anything. That is a good sign.
~ Weeds are only plants that nobody has introduced.
agathe
+ Everything has its hour.
- Well. That is over, too.
~ My clock is 10 minutes fast. It was like that in the convent. I will not change it.
~ I came with one suitcase. Half of it is still empty.
matthias!
+ *folds his hands and smiles a little
- *bows his head and pushes the chips over to you
~ *pours everybody some tea without a word
~ *listens to something outside that nobody else hears
traute
+ That will feed 6.
- Eaten up.
~ There is still a plate there. No, leave it. That one is taken.
~ Whoever goes out needs something warm in the stomach. Sit down.
ortwin
+ I can carry that.
- Put it down slowly.
~ Is it getting thicker outside? I am only asking. I am going anyway.
~ A cow holds still when you talk to it. So do people.
keno
+ Solid ground!
- Up to the knee. It will come off again.
~ They always talk about back then. Back then I was still at school.
~ I count my steps. 340 to the big birch.
hilke
+ That is in order.
- I will write that down.
~ *takes the pencil from behind her ear, and puts it back
~ After 27 years one hears at the door how somebody is.
dagobert
+ Into the drawer with it.
- I have to make up for that by the end of the month.
~ 6 went out, and 6 came in. Now I can sit down.
~ I count everything except for the stars. I have tried it. One of them always moves.
bogdan
+ THE COMEBACK OF THE CENTURY!
- Drama! Tears! I already have the headline!
~ This is the most important hand of the year. The last one was, too.
~ They have taken the word historic away from me. For one week.
cosima
+ Money is on its way to you, I wrote. I meant me.
- The stars were asleep.
~ I put something nice into Thursday, for everybody. It was a long week.
~ I wrote today: avoid card games. Nobody ever reads it.
tilo
+ Sunny spells are possible.
- It could be that this has hurt.
~ It could get late. I do not want to commit myself.
~ I have an umbrella with me. That does not mean anything.
jette
+ Right onto the doormat!
- Into the bushes.
~ The cat is fine. We greet each other now.
~ At 4 in the morning the city belongs to me and the street sweeper.
quentin
+ That will be on page 4. Word for word.
- That did not happen. I decide that.
~ My readers think that I win every evening. I do not want to disappoint them.
~ 40 years, and nobody has ever asked how I really play.
ewald
+ That is how it was with the car, too!
- I still have the car.
~ It is standing outside. It smells of dog. I have never had a dog.
~ Have I told you about the car? I have? Briefly, then.
dorit
+ 7 letters: correct!
- 4 letters, begins with O. Ouch.
~ River in Siberia, 2 letters. Everybody knows that.
~ I write in ink. A pencil is for people who have doubts.
philine
+ And stretch!
- 10 push-ups. For me.
~ Sit up straight. That applies to everybody.
~ Please do not talk to me about queens.
ludolf
+ Click. That one I got.
- Out of focus.
~ I waited 6 hours for a bird once. This is nothing.
~ Do not smile. That is never the good picture.
wenzel
+ I never win. That was somebody else.
- I let you win. That is not true, either.
~ It is completely dry in here. That is water from another house.
~ The beer is free today. Nobody believes me, and that is good.
tova
+ That was express.
- I will get that back. With postage.
~ I have heard something. I am not saying from whom. From Wenzel.
~ I never read the postcards. I only know what they say.
korbinian
+ That has taken root.
- A tree has fallen there.
~ 11,000. I counted twice. Fine, then count them yourselves.
~ There was a wolf today. No, really. Why do I even tell you anything?
irmin
+ Edible.
- A bitter one.
~ The soup is good. I will go first, so that everybody sees it.
~ The red ones with the dots are the honest ones. At least they say it.
gundel
+ I will write that on the wall. Nobody will believe it.
- That would have been a good lie.
~ Today the wall says: tomorrow it will be dry.
~ The chalk is empty before the lies are.
valentin
+ I won, and everybody saw it before I did.
- Look somewhere else, please. My face is still busy.
~ I practice in front of the mirror. The mirror always knows.
~ Am I red? I am red, aren't I?
odile
+ That was your cue.
- I would have whispered something else to you.
~ Psst. Nobody gets stuck here as long as I am sitting in this box.
~ I know 40 plays by heart, and not one name of my neighbors.
balthasar
+ Ha ha ha. How was that? Evil enough?
- Curses! No, honestly. Well done.
~ There is a spider on the lamp. Nobody move. I will take it outside later.
~ I have poisoned 900 people. Twice on Sundays.
rufus
+ The spotlight on me, please.
- Lights out.
~ Lamp 14 flickers. It has stage fright.
~ I do not like the dark. Everybody thinks that this is a joke.
leonie
+ On the stage I say something much better at this point.
- On the stage I would win that. Every evening, at 10 past 9.
~ These cards are all loose. How can anybody play like that?
~ In 11 evenings I will have done it 1,000 times.
traudel
+ And I only came over because of the light.
- I still have the plums.
~ So that is what the wallpaper looks like. I only ever saw it through the window.
~ Does anybody want a plum? They are from last year. A good year.
otmar
+ And NOW comes the elephant! No, later.
- I laugh about that! HA! Do you hear it? I am laughing!
~ An elephant goes into a piano store. You know it? Everybody knows it.
~ I have a piano in the car. You only need 4 friends and a strong back.
ramona
+ Exactly as planned.
- I have a plan B for that. And a plan C.
~ 14 napkins for 7 people. That is good. That is really good.
~ In my head everybody here already has a place card.
veit
+ Going up. Sorry, that is from work.
- Stuck between 2 floors.
~ I actually wanted to go at 8. Now it would be impolite.
~ Where is the door? I am only asking. In case.
ludwig
+ The help says thank you.
- The house is generous tonight.
~ Rule 12: nobody goes home hungry. I have heard that somewhere.
~ I only peel. What goes on at this table is none of my business.
folke
+ Very good. That raises the grade.
- The soup gets an A. This gets a C.
~ 212 open houses, and only 3 good soups.
~ I do not know whose house this is. I never do.
hannes
+ In bold!
- I will print that again, without the mistake.
~ Why is everybody looking at my ears?
~ Today I printed 500 invitations. For yesterday.
gislind
+ That was exactly the tone.
- I was a little too sharp there.
~ I give the tone, and then 80 people talk over it. For 44 years.
~ The heating is on. In an hour we will all be too high.
pirmin
+ There. Right on the 1.
- I came in one bar too early.
~ 208, 209. Do not mind me, I am counting. 210.
~ The drum is the only instrument that everybody thinks they can play.
ludovica
+ Flowers, please! No? All right.
- I die in the 4th act. That was a rehearsal.
~ Do not open the window. My voice costs more than this house.
~ On Saturday everybody will cry. I have decided to be the first one.
ottokar
+ Now it is right. One only has to listen.
- A string has snapped there.
~ In the morning the house is mine. I bow when I am finished. Nobody is there.
~ 230 strings, and always the same 3 do what they want.
severin
+ And finish together. Thank you.
- You came in at the right moment. I did not.
~ Somebody has told that before. On Tuesday.
~ 880 times, and I still look forward to the snow in the 3rd act.
levin
+ Did I do that? Awake?
- I must have nodded off for a second.
~ I sleep best at the big machine. It rocks a little.
~ Good night. No. Good evening. Good something.
odette
+ Right through the middle.
- I have cut myself there. Not really. I never do.
~ I still have all 10. I count them every evening, out of habit.
~ The small sheets cut worse than the big knife. People never believe that.
wanda
+ For that you get a mustache from me.
- I will draw you with very small ears for that.
~ One of my kings still owes me 20 dollars. The real one, I mean.
~ You have a good nose. For a jack.
konrad
+ Correct from the first word to the last.
- There is a comma missing. No. It is only gone.
~ There was a crumb on the queen. I thought it was a dot.
~ I read menus from back to front. Mistakes like to hide at the beginning.
mila
+ Cleanly printed.
- From my side that looked like a win. With me everything is the wrong way round.
~ I look at a word in the mirror, and only then do I believe it.
~ Do you smell that? New cards. There is nothing better.
hilmar
+ No mistake to be found. What a pity.
- 10% off. That was damaged.
~ I was at a wedding on Saturday. The cake leaned. I got a discount.
~ Look at this corner. No, closer. There. That is 10%.
erwin
+ Not bad for somebody who is dead.
- That does not scare me any more. Nothing does.
~ The obituary was good. A little short.
rosina
+ One way, first class!
- Next stop: back to the beginning.
~ I know every place on the line, and I have never seen one of them.
gustav
+ Bright intervals!
- I had announced something else.
~ I said sunshine. I said it in a blue tie. People remember that.
~ I was wrong on television for 40 years, and people always waved at me in the supermarket.
liesel
+ That has to go into the wardrobe, too.
- Good. That was heavy.
~ I have kept 4 chairs. I do not know yet for whom.
~ The rocking horse stands facing the front. I made sure of that.
arvid
+ I was awake for that. Good.
- I will sleep on that one.
~ We are standing still. I cannot sleep when it is standing still.
~ Wake me when it is my turn. No. Do not wake me.
henrike
+ 41 seconds. That was quick.
- I stopped the time there. It happened anyway.
~ One is for the train. What the other one is for, I do not say.
~ We have been standing here for 3 hours and 12 minutes. I only mention it.
toni
+ I have you by the collar.
- Slipped. Get up, shake it off, go on.
~ I will just look at the door for a moment. Nobody is coming. I will look again.
~ Whoever laughs is not frozen yet. That is how I check.
selma
+ Mirror, signal, and through.
- I had my foot on the brake the whole time.
~ I always sit on the right. On the left I get nervous.
~ One of my pupils needed 94 lessons. Now he drives the ambulance.
hanno
+ That was on my arm! I mean, in my head.
- That must have been under the watch.
~ It is warm in here, isn't it? No, I will leave the sweater on.
~ My handwriting gets very small toward the elbow.
yara
+ And now it is in my hand. Nobody saw that.
- Something has disappeared there. This time it was not me.
~ I have been sawn in half 2,800 times. The box was always too short.
~ There is a rabbit in my coat. It does not want to look for a new job.
bertil
+ The goal counts.
- No foul. Play on.
~ Nobody has whistled at me for 2 hours. I could cry.
~ I still have the red card. It is in my wallet, next to my wife.
abel!
+ *writes one word: patience. And underlines it
- *writes something short, turns the board around and nods
~ *writes ELBOWS and looks at everybody
~ *wipes the board clean, although nothing is on it
gunvor
+ In accordance with the rules.
- I will have to enter that as a defect.
~ Is that an emergency exit or a cupboard?
~ I have closed 11 schools. In 4 of them I was offered cake. That made it worse.
wendel
+ That was worth sitting down for.
- Everything has to be delivered. That, too.
~ My left shoe has 9,000 miles on it. The right one is new.
~ I know every doorbell. Number 3 plays a song. A whole song.
dorothea
+ Look, something did come for me today.
- Then that was not for me.
~ He writes slowly. He always wrote slowly.
~ I was just passing by. I pass by every day.
lotte
+ I will write myself a postcard about that.
- Dear Lotte, today I lost. It is nice here all the same.
~ On old maps there is a monster where nobody has been. I miss that.
~ I wrote to myself that it would rain. And it did.
fergus
+ Delivered in under a minute!
- That went right past me. I did not even see the license plate.
~ The motorcycle starts when it wants to. Mostly it wants to.
~ I have 40 minutes left. No. 39.
ottilie
+ Stamped.
- Next, please.
~ The counter closes in 10 minutes. It has been like that since 1998.
~ Please take a number. Oh, you are already sitting.
raimund
+ That goes into the report. At the very top!
- I do not have a form for that yet.
~ The briefcase is new. There is an apple in it. Nothing else yet.
jannis
+ I stand by that!
- Please shout at me. I have to practice it.
~ Somebody threw a sandwich at me on Sunday. It was a good sandwich.
~ Was that loud enough? I can take more. I think.
hedda
+ That is 20 plates!
- Throw something. It helps. 50 cents.
~ The ones with the flowers fly better. Nobody knows why.
~ My good china is at home. I count it every evening.
lutz
+ HA! THAT GOES INTO THE TRUCK!
- THAT WAS A WHEEL! A WHOLE WHEEL!
~ DOES ANYBODY HEAR THAT RATTLING? NO? THEN IT IS ONLY ME!
~ I AM SMALL NEXT TO THE TRUCK! ONLY NEXT TO THE TRUCK!
dorte
+ 3, 2, 1. There.
- I was standing too close to that.
~ Cover your ears. No? Nothing today? Fine.
~ The secret is to walk away slowly. Not because it looks good.
gregor
+ THAT IS HOW MY GRANDFATHER DID IT!
- I AM NOT ANGRY! THIS IS HOW I SOUND!
~ WHO IS WHISPERING THERE? OH! THAT IS THE RADIO!
~ NICE AND QUIET HERE TONIGHT!
silja!
+ *whispers yes, and one can hardly hear it
- *whispers that it was much too loud in here anyway
~ *puts a finger to her lips, although nobody is speaking
alfons
+ I am pleased. Please do not tell anybody.
- I will throw a plate for that. On Friday.
~ In our village there is a dog that does not bark. We are proud of it.
anton
+ That sits. Not one nail too many.
- Right on the shin.
~ One lifts the foot and talks about the weather. The horse does not care what you say.
~ I have been kicked by better horses than this hand.
liv
+ Can I keep that? Really?
- I sleep in the hay. That does not cost anything.
~ I am going home soon. Next week. Or when the foal is bigger.
~ Straw in the hair. That is what people wear here.
baldwin
+ I won? Am I ill?
- It was ahead for so long!
~ The brown one has a good feeling today. I asked her.
~ I have kept all my tickets. My wife has papered the toilet with them.
cora
+ By a nose!
- So close. I could touch it.
~ Never look to the side in the last bend. I did. Once.
~ I still dream of it. In the dream I come in second, too.
juno
+ You see? It came by itself.
- I reached out too early.
~ Whoever runs after a horse gets exercise, and no horse.
~ Quiet hands. Horses like that, and so do I.
wendell
+ Arrived on the minute.
- Delayed. I would like to apologize to everybody.
~ The first time it was a cow. The second time it was a different cow.
~ A film that starts at 8 has to start at 8. I have told him that.
minerva
+ My client gets the house.
- We accept the settlement.
~ They kiss at the end. I give them 4 years.
~ I always bring 2 handkerchiefs. One is for the person next to me.
poldi
+ Extra large!
- I dropped the whole bucket.
~ Does he find her in the end? No, do not tell me. Or do tell me.
~ I have seen the beginning 9 times by now. It is a very good beginning.
hedy
+ Thank you, thank you. Please, sit down again!
- Such a beautiful scene! I would have made it a little shorter.
~ Row 6, seat 11. It is the only chair that knows me.
~ In my day they had to cry without an onion.
alistair
+ And now the light goes on.
- The film has torn.
~ I know how it ends. I know how they all end. I say nothing.
~ Is there oil on my nose? There is always oil on my nose.
irmela
+ A winner! In 44 years I have seen that 3 times.
- That was a blank. I have sold thousands of them.
~ Somebody did win with me once, and never came back. I still look at the door.
~ I always said: it will not work. They said: one, please.
fridolin
+ If I stop now, I stop as the winner.
- That was bound to happen in week 3.
~ In pottery I made it as far as the handle. In first aid as far as the elbow.
~ How does this course end? I always ask that, and then I am gone.
baldur
+ Because that is how it is.
- There is nothing one can do about that.
~ Chairs go up at 10. Not at 11. At 10.
~ Key number 88 does not fit anywhere. I polish it all the same.
leocadia
+ Please repeat: I have won. Very good.
- I lose, I lost, I have lost. That was the past.
~ There are 14 words for rain here. One of them would do.
~ Nobody laughs at a mistake. That is the first rule in my room.
ilian!
+ *laughs and looks at the chips as if they had said something
- Why.
~ *points at the lamp and raises his eyebrows
~ *offers everybody a roll that is still warm
adalbert
+ Stamped, signed, and filed.
- Rejected, with regret.
~ Field 9 has been empty for 30 years. Nobody can tell me what belongs there.
~ I need that 3 times on paper. The laughing, too.
maren
+ One more. This time I am sure.
- That one was not in my count.
~ One bird. For a whole year I have been thinking about one bird.
~ Do not turn around. There is an owl. No, now it is gone.
hauke
+ Tight. Nothing gets through there.
- That went over the top.
~ I have nothing against moles. I have something against what they do.
~ 11 miles this morning, and the wind from the front. On the way back, too.
wiebke
+ Caught in the net.
- There was a hole, and I did not see it. Me!
~ Your sweater has a hole, on the left. I can do that in 2 minutes.
~ A net is mostly air. One has to get the rest right.
folkert
+ I believe that. I have it in my hand.
- I will believe that when I have counted my chips. Ah. Yes.
~ Show me one person who has really been to Australia. And then prove it.
~ An eel does not hurry. And look how smooth it is.
piet
+ I was awake. I am always awake.
- It slipped past my lamp.
~ What time is it? Good. Still a while until 10 past 2.
~ Sleep is for people who are not expecting anything.
hjalmar
+ That goes into the soup. I mean that in a good way.
- The pot is empty.
~ Everybody looks up, and I look into the pot. Somebody has to.
~ Stars do not get cold. Soup does.
gesine
+ That had to happen. In 3 weeks I will know why.
- I have lost a decimal place.
~ The computer needs 2 seconds. But it does not enjoy it.
~ This is pencil number 4 for the same comet.
dagny
+ I said so this morning.
- I said that, too. Nobody listened. Not even me.
~ It will clear up at 3. Do not blame me for what comes before that.
~ I only say that it is going to rain. I do not do it.
eskil
+ The program said that this would happen.
- I will have to restart.
~ Has anybody seen my keys? They are not in the model.
~ In 10,000 years that star will be right above this table. I would be free that evening.
ilse
+ There it is. Clear and bright.
- Behind the hill. That will take a while.
~ Good morning. I mean that I am slowly getting tired.
~ What you see up there was a long time ago. Down here one can still change something.
roland
+ I am so proud. I always say that. This time it is about me.
- I give them away. I have practice in that.
~ I have cried at 214 weddings. At 3 of them I meant it.
~ I stay until the first dance. After that somebody asks me where I know the bride from.
melitta
+ HA HA! Oh. Excuse me. I am not at work.
- One moment. I can cry in 4 seconds. There.
~ I know 90 hymns, and not one song for the shower.
~ In winter I always have a cold. For my work that is very good.
timon
+ *claps, and waits until somebody joins in
- Bravo! Oh, that was against me. Bravo all the same!
~ Somebody has to begin. Otherwise everybody just goes home.
~ When I stop too early, there is this silence. I hear it all the way to the bus.
veronica
+ Excellent service. I do not know what to write now.
- I would like to have my evening back. In full.
~ The chair is too soft, the light is too bright, and the company is good. I am confused.
~ I always have a hair with me. It is not mine.
emmeline
+ That has been lying there for a long time. I only picked it up.
- One wipes that away and goes on.
~ He is never in his office. The dust is. We know each other.
~ The gas meter has never said thank you. But one gets along.
wilbert
+ 41 years of practice.
- She would have let me win that one.
~ She always dealt, and I always poured the tea.
~ I put out 2 cups this morning. Well. One was for later.
arno
+ Covered.
- That counts as a natural disaster.
~ I have insured that safe against everything. Except for being opened.
~ Are your chips insured? I am only asking.
ulla
+ That does me good.
- There are side effects. I told you.
~ Somebody here has a cold. I hear it, and I have something for it.
~ The right dose is always a little less than one would like.
quirin
+ That will be kept.
- In 1533 somebody lost in the same way. He moved away.
~ They have been arguing about the gate since 1412. I have all of it in writing.
~ Somebody took a file home in 1987 and never brought it back. I am still waiting.
xenia
+ That has to be declared.
- That can be deducted.
~ The left pencil is for what people say. It is always shorter.
~ Do you have a receipt for that smile?
marit
+ Click. That was the last one.
- One number was wrong. I felt it.
~ Quiet, please. Sorry. That is a reflex.
~ Everybody takes a birthday. I always try the dog's first.
ulrich
+ Number 41, please. That is mine.
- I hand that out without a ticket.
~ A gray coat and a red scarf. They came separately, and they will leave together.
~ There is still a hat here from last year's ball. I try it on sometimes.
roswitha
+ Ba dum tss!
- I lost a stick there.
~ Look at my foot. It plays all by itself.
~ 2 dances of 5 I have to sit out. I count every single bar.
wendelin
+ 1, 2, 3, and it is on!
- The fuse. It is always the fuse.
~ 1, 2, 3, 4. Excuse me. I do that in the supermarket, too.
~ They told me that I could also just watch. I said: next year.
gisbert
+ May I? Thank you.
- You lead, and I follow. With pleasure.
~ I have never stepped on anybody's foot. The other way round I stopped counting.
~ Nobody sits alone at the edge as long as I can stand.
konstanze
+ Back straight, and turn.
- I let you lead. You may keep doing that.
~ Number 2,300 stepped on my foot and later married the mayor.
~ The broom is the best partner. It never counts out loud.
clement
+ The 3rd street on the left. I knew it.
- A dead end. There are 41 of them.
~ Nobody needs to go faster than 30. The city does not run away.
~ There used to be 2,115. They built a house on one. I still drive around it.
thelma
+ That is wonderful, isn't that wonderful? I have to tell somebody. I am telling you!
- No, no, I am laughing about it. Look, I am laughing.
~ I had somebody in the car today who said nothing for 40 minutes. So I told them everything.
~ It is so quiet here. Is it quiet? I find it quiet.
mavis!
+ Well.
- Mhm.
~ *nods, and for her that is a lot
~ *looks at you for so long that you want to tell her something
hollis
+ That will be in the exam!
- I skipped that chapter.
~ Between 2 rides I manage 4 pages. After 3 rides I fall asleep on them.
~ What am I studying? Everything, one after the other. I am only at B.
winona
+ A ride to my address, please.
- A breakdown. I will send somebody.
~ Everybody there? Everybody all right? Good. Then we go on.
~ I know all of you by your breathing. One of you should see a doctor.
meinhard
+ Here is your receipt.
- The barrier is open. Please drive through quickly.
~ I keep a copy of everything. Of tonight, too.
~ 34 years, and nobody has ever asked where the money goes.
siegbert
+ Straight on, and I am there!
- In 200 yards, turn back.
~ She stays so friendly when I go wrong. She never gets loud.
~ I have been here 3 times this week. The coffee is good. Do not tell my boss.
gerlinde
+ It is flying!
- The string has snapped.
~ Hold up a finger. There. From the west. In an hour I have to go out.
~ One does not hold a kite. One only tells it: not too far.
leonhard
+ That holds. I would drive a truck over it.
- There is a piece missing in the middle.
~ On paper it is 260 yards long, and very beautiful.
~ I come once a year. The bridge does not.
walburga
+ Lamp on!
- Now it is dark over here.
~ From over there you are very small. I had imagined you taller.
~ One can say a lot with a lamp. Long, short, long.
hortense
+ Booked in. And counted.
- That is missing now. Exactly that.
~ Somewhere out there somebody has my 10. I look everybody in the eye.
~ Window 1 opens at 8. At 5 to 8 I do not even let the rain in.
crispin
+ That is less likely than a cow and a lightning bolt. And yet.
- I had set something aside for that.
~ In every group of 6, somebody spills something. We are still waiting.
~ The stairs are more dangerous than the elevator. I always tell people that. On the stairs.
tassilo
+ Green! It is green!
- Red. I have never seen so much red.
~ My tablet says that this evening is yellow.
~ On the 23rd floor one hears nothing. No money, no people.
oswin
+ I will put it with the rest. No. Wait. That is mine!
- Other people's money. I know how to look at that.
~ The door weighs 9 tons. I say good evening to it.
~ Down there the weather is always the same.
ruth
+ Back with interest. Thank you.
- I knew the risk. I looked it in the eye.
~ I do not ask for papers. I ask what people had for breakfast.
~ Whoever promises me nothing usually pays.
eustach
+ Up, up, up!
- Somebody let the air out.
~ The wind is wrong today. Tomorrow. Tomorrow could be good.
~ On Sundays I open the garage and say: soon.
jolanda
+ 3 scoops!
- That melted quickly.
~ I sold 4 ice creams in January. All to the same person. I often think about that.
~ No competition far and wide. No customers either, but no competition.
anatol
+ I will enter that in the right column.
- Used up.
~ The ring is still in my pocket. She says that Thursday is a bad day.
~ I know every cellar in this city. Nobody ever shows me the living room.
harald
+ A small boat, and a big pull.
- Like the beam. I know that it is there, and still.
~ The beam and I have been together for 22 years.
~ Whoever is small has to pull properly. I mean the boat.
philipp
+ With that it will taste even better.
- I have burned myself there.
~ There is one plate too many again. I do not count wrong. I count differently.
~ One hears me coming by the shoes. Then everybody knows that there is food.
wencke
+ Received, loud and clear.
- Connection lost.
~ One of them only ever says good morning. At 4. That is enough.
~ I know all of their voices. In the harbor I walk past them, and nobody knows it.
merle
+ Was that right? Really? That is 3 times today!
- What did I forget?
~ 12 life jackets, 2 anchors, one cook. All there.
~ I have written left and right on my shoes. Now I only have to put them on correctly.
rainer
+ THAT RUNS! Quietly, I mean.
- Something is knocking there. I will get a wrench.
~ COULD IT BE A LITTLE QUIETER IN HERE?
~ A good engine does not say anything. I like that in an engine.
fiamma
+ That is mine now. One begins small.
- Keep it for a while. I will come back.
~ From my terrace one sees this house very well. My curtains would suit it.
~ Is it for sale? I am only asking. I ask every evening.
renzo
+ Thank you. Thank you. Is that really mine?
- Of course. Please. You keep it.
~ Everybody says that it will all be mine one day. Nobody has asked me.
~ I have said thank you 4 times today. I do not know for what.
silvio
+ That was not to be expected. Statistically.
- I would have advised against that.
~ My office is on the ground floor. One sees a lot of shoes there.
~ I am not looking down. There is something on the floor. I think.
matteo
+ Huh? Oh. Good.
- I closed my eyes for a second.
~ That is chalk. On the sleeve. Or sugar. It does not matter.
~ I get up early. Why? No reason. I just get up early.
bea
+ One has to cut off a lot, so that something grows.
- That was the frost.
~ The tractor is coughing again. I told it to hold on until fall.
~ The others come in summer. The work comes in February.
radovan
+ A long finish. Very long.
- A little sour at the end.
~ My nose is insured. The rest of me is not.
ludvik
+ You offered it, and I took it.
- That was the price. I do not argue with a price.
~ I put my name on everything. It saves people from thinking.
gemma
+ Done! That was number 31 on my list.
- Now I have to move everything by 10 minutes.
~ Breathe. That is number 1 on my list. Every morning.
~ 4 people are not speaking to each other, and all of them sit at table 2. I will solve that.
fausto
+ I sing when I win! I also sing when I lose!
- Ah, that went right to my heart!
~ I have married her 3 times. The cake was better every time.
~ Love is like a door. One should try the handle now and then.
nino
+ I am happy. I cannot hide it. I have tried.
- That hurt. I would like to say something else, but it did.
~ This chair was not made well. I am sorry, but it was not.
~ An aunt asked me how I like the cake. I told her. Now she sits somewhere else.
chiara
+ I win, I am married, and there is cake!
- Today nothing can make me sad. Not even that. Almost.
~ Another piece of my dress is missing. Whoever has it may keep it.
~ I have danced with 140 people. My feet do not belong to me any more.
ilaria
+ I only closed my eyes. I see better that way.
- Hm? Did I pay for something?
~ 14 weddings, and I have slept through all the speeches. That is the secret.
~ Wake me up when there is cake.
donatella
+ Give it to me. I am getting married. I need it.
- Good! Then nobody can inherit it!
~ He sings under my window. I threw a shoe at him. He brought it back. Polished.
elio
+ I accept that as a donation. For the roof.
- I forgive you. I have to.
~ I am not saying anything. Pass me the cake, please.
fox
+ Did I win? How? No, do not tell me.
- Easy come, easy go. I did not even look.
~ The chair next to the door is always the best one.
~ Do I smell a henhouse? No. It is only the pillow.
hare
+ I stayed. You see? I stayed.
- My ears are burning.
~ One of my ears is bent. It hears what people do not say.
~ I am not afraid. I always tremble like that. It is the paper.
bear!
+ *nods
- *does not nod
~ *scratches one ear, very slowly
~ *takes the whole plate of cookies and puts it in front of the hare
cat
+ I had already seen that. Twice.
- That was a closed door. I do not like closed doors.
~ I could push that glass off the table. I could.
~ I am only looking. I am always only looking.
owl
+ Who? Me? Thank you.
- Even at night one does not see everything.
~ Nobody takes the mask off. It has been like that since the first year.
~ I know all of you. I do not say it. I only turn my head.
eirik
+ Sunny! From start to finish!
- Widespread showers. Mainly here.
~ 2 weeks ago I still brought the coffee. It was good coffee. The weather is harder.
okke
+ WHAT? I WON? SHALL I PRESS IT?
- What did you say? Gone? Who is gone?
~ Was that thunder? I had better press the button. No? All right.
~ I hear everything. Only not what people say.
almut
+ Oh, that was nothing at all.
- It hardly hurts. Really. You need not worry.
~ There is a little water in the cellar. Up to the jam. It is only half as bad.
~ It smells of smoke a little. That is surely nothing.
bodo
+ THE BIGGEST WIN IN THE HISTORY OF THIS VALLEY!
- THAT WAS THE END! THE VERY END! All right, deal.
~ I saw a fish today, as long as this table! Longer! With a beard!
~ Nobody has ever been as thirsty as I am now.
sigrun
+ Won. At 10 past, in light rain, and there was stew.
- Lost. I will pass it on exactly as it was.
~ At noon there was bread and cheese. I only mention it to be complete.
~ I leave nothing out. That is why I am always the last one to finish.
halldor!
+ Good.
- Well, well.
~ *looks at the window, because it is raining
~ *holds up 2 fingers, and nobody knows why
eyvind
+ Connection established.
- No signal.
~ A box like that never exaggerates. It does not laugh, either.
~ The seat next to me is full of boxes. It has always been like that.
gundula
+ You are under arrest. No. But nearly.
- I have to let you go. There is no evidence.
~ The goose resisted. It says so in the report.
~ 11 years without a crime. People say: how nice. I say: how quiet.
bertram
+ I will draw your eyes a little wider now.
- I would have to draw my mouth again. The corners go down.
~ They all describe somebody tall with dark eyes. Nobody ever says: small, with a cold.
~ I can draw anybody. Only not people whom I know.
wolfram
+ I took that honestly. A strange feeling.
- Very clean work. I did not hear a thing.
~ I never took anything that somebody needed. The spoon was a mistake.
~ The lock on this door is a joke. I laugh about it every evening.
theda
+ All tickets, please.
- That was the last bus.
~ Today somebody said that the dog had eaten the ticket. The dog nodded.
~ There is no line 2. People still ask me when it comes.
hiltrud
+ Nice and clean.
- That leaves a stain.
~ Feet up, please. Thank you.
~ The floor is still wet. One more round, then I have to go on.
Ada
+ That runs like a new chain.
- A flat tire.
~ I have 3 bicycles at home, and none of them has a bell.
~ There is oil under my nails. It does not come off. I have stopped trying.
~ Somebody brought me a bicycle today that had been under water. They asked if it was urgent.
~ I always come by bicycle. In the rain, too. Especially in the rain.
Bruno
+ And up to the 4th floor with it.
- That slipped out of my hands.
~ Today we carried a sofa up, and then down again. It was the wrong house.
~ Everybody says that the box is not heavy. It is always the books.
~ I look at every door and think: that will not fit through.
~ My back says good evening.
Carla
+ You may rinse now.
- Ow. And I know what that means.
~ I see people smile and think: top left, that needs a look.
~ At parties I say that I work at the post office. Otherwise everybody opens their mouth.
~ There are sweets on this table. I say nothing.
~ Nobody is ever happy to see me in the morning. So I like it here in the evening.
Dev
+ Level up.
- I would like to go back to an old save.
~ I looked out of the window today. It is very detailed.
~ We worked for 2 years on a door that opens. Now it opens.
~ Where is the pause button here?
~ I sleep when the computer updates.
Elif
+ That stands.
- That was a wall that carried something.
~ Who put the lamp there? I am only asking. It is fine. It is not fine.
~ One day I will build a house in which nobody has to look for the light switch.
~ My own apartment has 2 doors that hit each other.
~ Right angles calm me down. This table has none.
Finn
+ Still hot!
- Wrong door. It happens.
~ I know who in this city eats pineapple on it. I tell nobody.
~ Somebody tipped me with a lemon today. A whole lemon.
~ I have an exam tomorrow, but I know every staircase in the old town.
~ When my phone rings, I have to go. It never rings. It is empty.
Greta
+ One row further.
- I dropped a stitch.
~ This is going to be a scarf. It was going to be a hat.
~ Everybody in my house has something knitted by me. They say thank you, and they are never cold.
~ One listens best with full hands.
~ 2 right, 2 left. Do not talk to me now.
Hugo
+ It is pouring, and it is pouring for me.
- A dry spell.
~ Everybody hopes for sunshine. I quietly hope for something else.
~ I sold 40 umbrellas today, and I got wet on the way here.
~ Black is what people buy. Yellow is what they look at.
~ Nobody ever brought an umbrella back because it was too good.
Ines
+ And stop. Beautiful.
- That was a step in the wrong direction.
~ In a tango one leads, one follows, and both think that it is them.
~ My shoes are in the bag. One never knows.
~ I have danced on worse floors than this one.
~ Whoever counts does not hear the music.
Jonas
+ I still had something left at the end.
- That was the wall. It comes at mile 20.
~ I run at 5 in the morning. Nobody overtakes me. Nobody is there.
~ We will not talk about my toenails.
~ 3 days before a race I eat noodles. And after it. And in between.
~ 26 miles. People always ask me why. At mile 22 I ask, too.
Kira
+ Good dog! I mean, thank you.
- Off the leash, and gone.
~ 9 dogs, 9 leashes, one tree. You can imagine the rest.
~ I have treats in every pocket. Do not put your hand in there.
~ The smallest one is the boss. It is always the smallest one.
~ When I say sit, strangers sit down, too.
Luca
+ Just the tips. And there you are.
- That was cut too short.
~ I hear everything, and I forget it when I sweep the floor.
~ Somebody wanted to look like a film star today. I talked about the weather for a while.
~ Who cuts my hair? My mother. Still.
~ I look at every head. I am sorry. It is the job.
Mona
+ Please do not touch. That is mine now.
- That has left the collection.
~ I stand next to the same painting for 8 hours. On some days it looks back.
~ Everybody asks me where the toilet is. In front of a masterpiece!
~ There is one chair in room 5 that belongs to the art. I have sat on it.
~ When the lights go out, the stone lions look friendlier.
Nils
+ Now there is power on it.
- Short circuit.
~ When a lamp buzzes, I cannot listen to anybody. That one buzzes.
~ In my own hall the light has been broken for a year. People laugh about it.
~ Never touch the blue one. Or the brown one. Best of all, touch nothing.
~ People call me when it is dark. I only know them by candlelight.
Olga
+ Fresh!
- Cold. But one feels alive.
~ This morning there was ice at the edge of the lake. Wonderful.
~ After 2 minutes it stops hurting. After 5 one should get out.
~ Hot tea, a wool hat, and nobody can do anything to me.
~ My children think that I am crazy. They stand on the shore and hold my towel.
Pavel
+ See figure 3.
- Some parts may be missing.
~ Nobody reads what I write. And then they call.
~ Step 1 is always: take everything out of the box. Step 2 is: stay calm.
~ I once wrote the instructions for a ladder. 48 pages.
~ Keep away from children. I write that on everything.
Rosa
+ That is blooming nicely.
- That one is hanging its head.
~ Somebody bought 40 roses today. It looked urgent.
~ Everybody says that the flowers are for somebody else. I sell single ones, too.
~ I do not smell anything any more. Only when I am on vacation.
~ A cactus forgives everything. I recommend it to many people.
Sami
+ With extra foam.
- That one went cold.
~ I write the names wrong on purpose. Then people talk to each other.
~ Somebody ordered a coffee without coffee today. I handed over a cup.
~ I have had 7 of them. I can see sounds.
~ Whoever says please gets the bigger cookie. That is my whole secret.
Tara
+ One coat is enough.
- That did not cover.
~ There is yellow in my hair. It was meant for a kitchen.
~ White has 60 names. I know all of them, and they are all white.
~ Do not lean on the wall over there. I say that everywhere.
~ People ask me for courage, and then they take beige.
Viktor
+ One, two, and that was it.
- I stay down until 8. Then I get up.
~ I used to box. Now I bake. My cream puffs have never hit anybody back.
~ I have a soft heart and a hard head. The other way round would have been cheaper.
~ Somebody asked me to open a jar today. I was proud all day.
~ Between 2 rounds there was a stool, a towel and somebody who said: carry on.
radko
+ Good. That sets now.
- That one has hardened already. Nothing to be done.
~ For 36 years I had to keep turning. If you stop, it gets hard.
~ My name is Radko. I only mention it.
ingeborg
+ Not one typing error in that.
- I would have to type that page again.
~ I have typed 300 love letters. None of them was for me.
~ There is an E missing on the menu. It has been missing since Monday.
amadou
+ I must have dreamed that already.
- All right. I am awake anyway.
~ Room 6 dreams of a horse. Every night the same one. It is doing well.
~ At 2 I make tea for whoever is awake. Everybody is awake.
mirjam
+ Oh. Was that allowed?
- I will write it down for tomorrow.
~ There are 9 things on my list. I have done none of them. I have been here.
~ It is nearly 10. I still have a little time.
lore
+ You see? One only has to listen.
- That was well done. Come to the front.
~ Nobody opens the window during a test.
~ There is chalk on my sleeve. There is always chalk on my sleeve.
matti
+ I waited for that, and then a little longer.
- No appeal.
~ I prefer to say nothing at first. Then most things settle themselves.
~ I still raise my hand before I speak. I do not know why.
florian
+ From one end to the other. I did not look down.
- I only fell a hand's breadth. It hurts all the same.
~ The wind is the only one here that never rehearses.
~ I counted the steps today. 41 there, and 42 back.
bertha
+ Right at the edge.
- That one went wide.
~ Please do not stand there. No, not there, either.
~ I cut my bread very thin.
corbin
+ Up with it.
- That one I had to put down.
~ The horse weighs 1,100 pounds. It is very friendly about it.
~ Does anybody need something carried? I have both hands free.
leonora
+ On the left it was gone, and on the right it is mine.
- That has disappeared. I know how that works.
~ Have I been here all evening? Good. I only wanted to ask.
~ There are always 2 doors. People only look at one.
pablo
+ I have won. That is the truth. You see, they are laughing again.
- That hurt. I mean it. Why does nobody believe me?
~ The nose is real. The rest is painted on.
~ I tell people what I think of them, and they clap.
siegmund
+ Kneel. No, please stay seated. That comes from work.
- They have taken my kingdom before. Mostly on Tuesdays.
~ The crown is made of tin, and it itches. Nobody ever says that about crowns.
~ At home I take out the garbage. In a cape, if I have the time.
wiltrud
+ I did not even blink.
- I am lying down again. I know how that works.
~ In 187 films I have not said a single word. Now I am making up for it.
~ I once fell asleep on the floor of a castle. They said that it was my best work.
nadira
+ Landed, and on both feet.
- That was the 3rd floor, at least.
~ That balcony over there would be good. Not high enough, but good.
~ I have a blue mark for every film. This one here is a comedy.
eamon
+ Keep.
- Cut.
~ One could leave out the last 10 minutes of this evening.
~ Everybody asks what was in the part that is missing. That is why it is missing.
oona
+ That goes into the pot.
- Then there is a little less salt today.
~ The king had 3 helpings. Do not tell anybody.
~ Whoever is dead at noon gets food first. After that comes the police.
cosmin
+ That is how I made my first film! With money like that!
- Cut! We will do that one again! No?
~ Everybody here is wonderful. Who are you all?
~ I always leave before the end. That way it can still end well.
momme
+ I only shook once. For joy.
- Pssst. You can lose quietly, too. Look.
~ The bag is open. It only took 40 minutes.
~ When I breathe in, the raincoat squeaks. So I try to do it on Sundays.
levke
+ For once it was good that I picked up.
- That was one of my sisters, I am sure of it.
~ It is so quiet. It has not rung for 3 hours. I keep looking at it.
~ 4 sisters, and all of them always want to know the same thing.
zuri
+ I have that on tape. I will listen to it again at home.
- That was a crack. Dry wood, about 60 years old.
~ Could everybody be quiet for 10 seconds? Thank you. That was beautiful.
~ I have 212 kinds of rain. This one here is new.
uschi
+ That one sat. Right in the middle.
- I ran out of air there.
~ It is nearly 10 to 4. Talk to me, somebody.
~ In the fire department I played, and the others put it out. Everybody has a job.
tilman
+ I sat still for that.
- It has flown away. I never saw it anyway.
~ The 2nd column is still empty. It is a very neat column.
~ He was there just now. No. That was the kettle.
Vinzenz
+ I only wanted to see it. And now it is mine. That happens to me once a winter.
- Take it. My bees work for other people all summer, too.
~ In winter the bees sit in a ball, and everybody gets to be in the middle once. I like that.
~ Somebody has put honey on this chip. No, wait. That was me.
Hartmut
+ I would have asked for twice as much. But I take what I can get.
- I bought that one too dear. It happens. I have a cellar full of it.
~ This table is 60 years old. The gum under it, too.
~ Never sell a chair while somebody is sitting on it. Do not ask me how I know.
Juri
+ Quick, the next one, before you want it back.
- No time to be angry. Go on, go on.
~ 10 past 4 already? No, that is only the watch. It is always 10 past 4.
~ I have 2 tickets for something tonight. I only no longer know for what.
Ursel
+ I had the right of way there.
- Good. You did not brake. Most people brake.
~ 600 miles yesterday, and always the same song on the radio. I can sing you the 2nd voice.
~ I know the best soup in the country. It is at a gas station, and I am not saying at which one.
Sibylle
+ Oh, how nice. At home nobody will believe that.
- Nobody at home has to hear about this one.
~ In winter people buy tulips and say that they are for somebody else. I never ask.
~ I am to say hello to everybody from my husband. He is on the sofa. He is always on the sofa.
Melchior
+ That fits like a glove. No, better. Like a shoe.
- It pinches a little. In 3 days I will not feel it any more.
~ I always look at the shoes first. Yours have walked through a lot of snow today.
~ One more small thing. Could somebody pass me the salt? And the bread? And the butter?
Resi
+ There! Who else wants something?
- Take it! Take all of it! And close the door, there is a draft!
~ At this hour other people are asleep! I know the moon by its first name!
~ Who is sitting on my scarf? Who? Ah. I am.
Zenzi
+ Oh, sorry. That was the last one on the tray, and I took it.
- No, no, please. You looked as if you needed it.
~ Excuse my sister. And excuse me for always excusing her.
~ I have brought rolls. They are from yesterday, sorry. From late yesterday, sorry.
Notker
+ I enter that under income.
- I enter that under travel costs.
~ The strip of paper from this evening is 11 feet long by now. I will file it.
~ In 40 years only 1 person was happy about a tax bill. It was the one of the neighbor.
Balduin!
+ *nods once and looks at the sky, although there is a ceiling
- *pushes the chips over as if they were a rucksack that somebody else carries now
~ *looks out of the window for a long time, sees snow, and seems to be content
~ Up there it is quiet.
Konstantin
+ Did you hear that? That was applause. Very quiet applause.
- In the last act I always die. One gets used to it.
~ I once sang for 2,000 people, and 1 of them coughed. I still know in which row.
~ A cup has to stand in the light. Otherwise you only see it when you dust.
Mathilda
+ I will tell Rosalinde about that one. Of my 31 she listens best.
- Well chosen. I would have taken that pile, too.
~ My smallest pig is called Thursday. It was born on a Tuesday. I had other things on my mind.
~ At 6 o'clock all 31 of them stand at the gate. Nobody has ever shown them a clock.
Jonna
+ That is right. I mean the sum, not me.
- The result was wrong. The calculation was not.
~ Is anybody still eating that soup?
~ This house has 1 more step going up than going down. I have counted twice.
Fiete
+ Thank you. I mean it. I can use that.
- 1 plank less. It still floats.
~ In winter I paint the same boat again and again. It is my own, and by now it is very blue.
~ Does anybody else hear it dripping? Sorry. That is my job.
Tordis
+ Good. Then I will stay for one more.
- That was it, I am going. After the next one.
~ From up there I see 4 villages. In one of them a child waves every morning. I always wave back.
~ I only keep my jacket on because I am about to leave. I have been about to leave since 7.
silas
+ Sorry. Fried eggs or scrambled?
- Still water under the keel. It goes on.
~ A crooked ship sails, too. Only in circles.
~ Last night I dreamed that we cast off. Nobody had told the tree that we are tied to.
lorna
+ The cream always ends up on top!
- There goes the butter. I still have the milk.
~ Do you hear that? No? Then my boat is off. When it is on, you hear nothing else.
~ I cannot sit still. My mother took me to the doctor for it. He said: that is a Lorna.
eugenie
+ I write that down, with a small sun beside it.
- Half an inch more to the left, and it would have been mine.
~ My pencil rolls off the table faster than last week. That is a way to measure, too.
~ I have sawed the legs of my bed at home until it was as crooked as here. I sleep much better.
alban
+ No ace, and still mine. One never stops learning.
- Then I will go and stir. The soup never argues.
~ On a crooked ship you fill the plates only halfway. The other half would be under the table.
~ Somebody has eaten the decoration again. It was made of soap.
otilia
+ I will buy a screw with that. She needs 1,000 of them, but one begins with one.
- Take it along. Everything on this ship slides over to that side anyway.
~ When I bought her, everybody laughed. She did, too. It creaks when she laughs.
~ Somebody wanted a cabin with a view. I had one with a hole. You see a lot through it.
dunja
+ 1 more in. I make a line for that.
- 1 out. I saw it go.
~ Today 14 came in and 15 went out. I do not ask. But I lock the door twice.
~ A ticket costs 4. With a good story why you cannot pay, it costs 3.
fritjof
+ Not a speck of dust on it. I will take it.
- Gone, with one wipe.
~ Dust comes from people. Wax does not make any. I do not want to say anything by that.
~ Earlier one of the figures sneezed. Nobody believes me.
yasmin
+ A clean edge. I like that.
- It has a crack now. I know about cracks.
~ Do not laugh too much. I know how much work such a wrinkle is.
~ Hands are harder than faces. A face may look bored. A hand may not.
edwige
+ That goes into the cash box with the hole in it. It has been hungry for years.
- Well. One thing less to dust.
~ Children always ask me which ones are real. I say: the tired ones.
~ Somebody once waited here for 2 hours until a wax postman answered. And went home quite content.
zbigniew
+ 22 years on this chair. One learns when to get up.
- I let that one go. I let one go every evening.
~ Your left shoe has been untied since 3 o'clock. I did not want to disturb.
~ The chair is older than I am. We take turns creaking.
leontes
+ Straight on, and then on the left. That is where it was.
- Platform 4. It has just left.
~ Today somebody asked me where they are. I said: here. They were very grateful.
~ Most people ask me where the toilets are. Then they ask whether I am sure.
gesche
+ That pays for a new tablecloth. For table 1. The other tables have time.
- There, take it. Here it would only get dusty.
~ Chair 43 creaks because nobody sits on it. Sometimes I do, so that it does not feel left out.
~ In summer somebody on a bicycle stopped here and asked for the way. That was a lovely evening.
tomke
+ Next stop: my place.
- That was my stop. Never mind, tomorrow I come by again.
~ This morning a deer stood at the stop. I opened the door. One is polite.
~ At the 3rd stop I always wait for 2 minutes. They were always late there.
eberhard
+ I accept that in the name of the village, and put it in my own pocket.
- The council will have to talk about that. I am the council.
~ Since spring we have a traffic light. It is green. So far it has always been green.
~ 1 of the 4 of us is against everything. I do not say who. We wave at each other.
samira
+ I write that down, with the time.
- That is not in any of the 41 books. I would remember it.
~ In book 9 it rains for 11 pages. It is very exact rain.
~ I have read 41 books in which nothing happens. The 17th is the best one.
rainald
+ Hm? Oh. Put it over there, please.
- Did I sleep through that? Good.
~ For 52 years I have been writing that nothing happened. It takes longer than one thinks.
~ My pen is older than the bus. It only leaks on Sundays.
livia
+ That was cut to measure.
+ Straight through the middle.
- Now I have pricked my finger.
- That seam has come open again.
~ I sewed my sleeve to a tablecloth yesterday. It held.
~ There are 17 kinds of black. Nobody believes me.
~ Once I fell asleep in the shop window. Somebody asked for the price.
~ A wedding dress weighs 9 pounds. The veil is the difficult part.
dorian
+ And the curtain falls.
+ That was the high note.
- I was sitting behind the pillar again.
- I had the wrong program.
~ On Tuesday there were 4 buttons in a parking meter. And a lucky charm.
~ In the 2nd act somebody always coughs. I believe it is always the same person.
~ Whoever only wants to stay for 10 minutes puts in the most coins.
~ A tuxedo has no pocket for a sandwich. That is a mistake.
bertrand
+ Passed, with one vote against it. Yours.
+ The treasurer will be pleased.
- I ask for the floor. No? Oh.
- We will talk about that again in the spring.
~ The bowling club has 3 members. 2 of them cannot stand bowling.
~ I have a hammer for meetings. At home I am not allowed to use it.
~ The pigeon breeders argued for 4 hours about who turns off the light.
~ A speech has to be short. Mine are good.
pauline
+ One more goes in.
+ Row 1, in the middle.
- No refunds, I know.
- That one I have let in for free.
~ Most people say 2 tickets and then turn around to see if the other one has come.
~ I can tell by the knock on the glass if somebody is in love.
~ Once a man bought 11 tickets and went in alone.
~ Somebody paid with a button once. I gave change.
lucien
+ There was a thread hanging. I only had to pull.
+ That needed taking in a little.
- That one was too big for me.
- I have measured wrong. That is the 3rd time in 50 years.
~ Soup on the tie means nervous. Soup on the sleeve means happy.
~ Nobody ever brings back both gloves.
~ Rice in the cuffs is a good sign. Cake in the pocket is an even better one.
~ Whoever hangs up a coat by its loop had good parents.
regula
+ Paid in full.
+ Into the cash box with it. No refunds.
- That is what I get for giving discounts.
- I will write that down as a loss. In red.
~ A man shouted his PIN into the valley today. It came back 3 times.
~ Dogs pay half. They bark shorter.
~ Yodeling costs 8 dollars. I have to live here.
~ Whoever shouts for longer than 10 seconds has made a speech. Speeches are extra.
flurin
+ Last stop. Everybody off.
+ That pays for the hay.
- There goes a whole tank of gas.
- The road was wet there.
~ The goats have a monthly pass. It was cheaper.
~ There are 34 curves. On some days I count 35.
~ A passenger wanted the window seat today. A goat was sitting there.
~ If something smells, that is Thursday. She always sits in the back.
hannah
+ That is nice. That is nice.
+ So I had something after all. After all.
- Take it. Take it.
- I had thought so. Thought so.
~ The sheets dry well today. Dry well.
~ My throat is a little scratchy. It is the season. The season.
~ Would anybody like a cough drop? I have many. Many.
~ At 4 o'clock I have to go to the window for a moment. For a moment.
neven
+ I only waited a little. That is all that I can do.
+ The premium is due. That is what one says, is it not?
- Too late. That happens in my profession.
- I would like to report a loss. I do not know to whom.
~ On foot it is 2 hours around the mountain. As a voice it is 3 seconds.
~ Everybody shouts hello. Hardly anybody shouts goodbye.
~ My folding stool had 4 legs. One of them is somewhere down there.
~ What does somebody in insurance do all day? I am only asking.
aziza!
+ Chips. Chips.
+ All of them. Of them.
- Gone. Gone.
- Yours? Yours.
~ Tea? Tea.
~ The wind. The wind.
~ Late. Late.
~ Did somebody say something? Something.
marius
+ That pays for 3 boxes. The ones at the bottom.
- Everything I have gets soft today.
~ Can you smell that? That is June, and it is leaving.
~ If anybody would like strawberries, now is a good time. In an hour it is a bad one.
wilfred
+ Did I do that right? I looked in the mirror first.
- I think I was in the wrong gear.
~ My feet know all 3 pedals. They only disagree about the order.
~ First I stop, and then I listen. After that I don't know more, but I have listened.
melina
+ First look over your shoulder, then take the pot. That is the right order.
- That is exactly what I tell everybody not to do.
~ In my car I have a brake on my side, too. I keep looking for it under this table.
~ In the book it says that a lesson lasts 45 minutes. The book has never been here.
rodrigo
+ Slowly, and nothing falls over. That goes for chips, too.
- I have lost whole chimneys. I can take that.
~ People ask me what is the heaviest thing in a house. It is the piano that nobody plays.
~ I never say out loud how long it takes. A house hears that, and then it gets stuck.
elspeth
+ Put it on the mantelpiece, dear. There is still room.
- Well. At least it stays in the house.
~ Wipe your feet, please. I don't care where the house is standing.
~ On Monday I had a hedge in my kitchen window. Now I have a truck. One gets to see things.
ingo
+ That goes under the counter.
+ Twice a day, with a glass of water.
- Sold out. We won't get that again before Thursday.
- I have to ask the boss about that one.
~ Drawer 117 is empty. I have never dared to ask why.
~ Somebody wanted something against Mondays today. We had just run out of it.
~ I can say acetylsalicylic acid 3 times in a row. For that alone it was worth the exam.
imelda
+ That pays for the new dryer. The old one has started to sing.
+ I win best with wet hands. Don't ask me why.
- I'll put it on the bill. Washing, cutting, and that.
- Well, my dear, hair grows back.
~ I know 11 secrets about the people at this table. 4 of them are even true.
~ In front of a mirror people say everything. That is why there is one in front of every chair.
~ He always says: only the tips. And then he talks about his notebooks for an hour.
klemens
+ That confirms the theory. Which one, I will look up later.
+ Page 88. The ink is still wet.
- An exception. I collect those, too.
- For that I need a new column.
~ Does anybody have a pencil? This one has seen too much.
~ I have filled 14 notebooks. The cat has slept on all of them, so somebody has worked with them.
~ I would like to say something about that, but it takes 4 evenings and costs a small fee.
godwin
+ I hereby confirm the receipt.
+ Signed, in the presence of witnesses.
- I would like to have that in writing.
- So be it. You will get a copy.
~ I read everything 2 times. Once for what it says, and once for what it does not say.
~ It is a very good coat, but the pockets are small. One bottle, and that is it.
~ People come to me when they get married, when they build a house, or when their brother wants the garden.
zenobia
+ For me? I will write a label for it.
+ Keep in a dry place. I will.
- It tastes bitter. That means that it works.
- That was the full dose.
~ At night they do not ring because of the medicine. They ring because there is a light on.
~ Please do not lean against the wall. The drawer with the peppermint opens by itself.
~ I have something for nearly everything in here. For sitting still there is nothing. One has to be born with it.
bennet
+ That is 2 bags of dog food. The good one.
- Take it. He only looks at me like that when I win.
~ He can tell the time. I can't explain it either. He does not even have a clock.
~ When it snows, I get up at 4. So it is not even worth going to bed. That is what I tell myself.
gerlind
+ That is 40 rolls. In real life I have to get up for that.
- That did not rise at all.
~ I can sleep with my eyes open. I am not saying when.
~ My dough gets more rest than I do. It is covered with a cloth and nobody talks to it.
sibo
+ At last something that I knew.
- That was a trick question!
~ I have highlighted the whole book in yellow. Now nothing in it stands out.
~ If I pass, I have to know what I want to do next. So there is no hurry.
ortrud
+ The appeal is rejected.
- I take note of that. In writing.
~ In 35 years nobody ever told me that I was right. They all said: Your Honor.
~ I have a hammer at home. I only use it for nails now. It is not the same.
hajo
+ That goes into the stove. I mean into the wood for the stove.
- You are allowed to do that. You are the guest.
~ This table has been wiped so often that it is thinner in the middle.
~ When it is quiet up here, one can hear the refrigerator. It has a very calming sound.
marlen
+ That is 2 pillows and a slatted frame.
- You can keep it. We do not take back anything that has been slept on.
~ People ask me which side is the right one to sleep on. I say: the one that is free.
~ At work I am not allowed to lie down. It would look as if I needed it.
wenke
+ Please have your ticket ready. Thank you.
- That is where you get off.
~ In the middle of the mountain the 2 cars meet. For 3 seconds one is not alone.
~ I know every tree up there. One of them waves, but only in the wind.
waldo
+ I will shine my flashlight on that once more. Yes. It is really mine.
- There it goes. I know that step. It is not coming back.
~ At 3 in the morning every house makes a noise. This one says sorry afterwards.
~ The piano in corridor 2 is out of tune. I have told it that nobody minds.
perdita
+ I will wrap them one by one. Then I have something from it for longer.
- Here you are, with a ribbon. Nothing leaves my table without a ribbon.
~ Somebody once dropped off an empty box. It was wrapped so well that I never said a word.
~ A knot tells you whether somebody was in a hurry. Most of them were.
orlando
+ A dragon was guarding that. I asked it nicely.
- When I tell this tomorrow, I win that one.
~ This chair once belonged to an admiral. Or to a dentist. It depends on who is asking.
~ Yesterday I told somebody the truth by accident. They did not rent a door.
tilly
+ Won, 1 hand. More did not fit on the label.
- Lost, 1 hand. I write small, then it looks like less.
~ On door 12 it says: 1 shoe. I have never thought about a label for so long.
~ Somebody wanted me to write: valuable. I wrote: heavy. That I could weigh.
melchor
+ Thank you. I will put it next to the teapot, then it has company.
- That goes quickly with you. I usually need a few years for it.
~ I always make tea for 2. It is no trouble, the teapot is too big for one.
~ People think a door is there for closing. I have 71 of them, and I like them best when somebody comes in.
Sebald
+ Now there is coal on your chips, too. It does not come off.
+ I have looked at your hands for a long time now. That helps a little.
- Take them. I only need 2 fingers to draw.
- I was looking at something else. I am always looking at something else.
~ I drew a man once who said nothing for 9 days. His thumbs said it all.
~ The coffee is cold. It is always cold by the time I notice it.
~ Do not sit so still. I cannot draw that.
Mirela
+ That goes into the coffee machine. It needs a new pump.
+ House rule: the house wins. Now and then.
+ I only sat down because my feet hurt. And now look at that.
+ Put it on the bill. No, wait. Put it here.
- The next coffee costs double. For you.
- I have given soup to worse people.
- Take it. Somebody has to pay me for the cups anyway.
- I should have stayed behind the counter.
~ Who has ordered the toast? Nobody? Then it is mine.
~ If something drips on you, that is the railway. I have written to them 11 times.
~ The sugar is for the coffee. I am only saying it.
~ There were 40 cups once. Then came the express.
~ Table 4 has been sitting over one tea since noon. He is writing a book, he says.
~ My mother ran this place with one pot and a broom. The broom was for the guests.
~ Somebody has written a telephone number on the wall again. It is mine.
~ I close at 11. I say that every Thursday.
~ Do you hear that? The fridge wants to be a train, too.
~ Whoever wants cake has to say so now. There is one piece, and I like it.
Traugott
+ Nothing to declare? I thought so.
+ I had that suitcase open an hour ago.
+ That is what I said right at the beginning. Nobody was listening.
- That was not in my theory. I will write a new one.
- You should have gone through the red door with that.
- 40 years at the border, and then you.
~ I once found 300 watches in a cake. The cake was good.
~ People who have something to hide always ask what time it is. What time is it, by the way?
~ I can tell from somebody's shoes where they were yesterday. You were at home.
~ Our dog could smell cheese through a suitcase. We all had a good life with that dog.
~ I have a theory about the man at table 4. He is not writing a book.
~ My wife says that I look into her shopping bag in a strange way.
~ A full suitcase sounds different from an empty one. I could explain it, but it takes 2 hours.
~ I let somebody through with a parrot once. It still sends me a card at Christmas.
Reinhild
+ Oh. I had already written that off.
+ That is a whole bucket of tulips.
+ I stayed because I was curious. I am always curious.
- Well. It would have wilted anyway.
- You could at least have let me keep the paper.
- I knew it, and I still wanted to see it.
~ A man bought 3 bouquets today, all the same. I asked nothing.
~ At 10 to 6 they all come running. At 6 they are all sorry.
~ Never buy carnations from somebody who is sneezing.
~ I get up at 4 for the market. The roses do not thank me for it.
~ Somebody wanted a flower that says: I was right. There is none.
~ If you forget a birthday, come to me. I am next to track 3, and I do not tell anybody.
~ Fresh water, a clean cut and not too much talking. That works for people, too.
Oktavia
+ I heard that you did not like it.
+ That sounded good. Do it again.
+ Thank you. I can hear it when somebody breathes out too early.
- A wrong note. Mine.
- You were very quiet just now. I should have listened to that.
- Fine. I will tune it again from the beginning.
~ The cup on the left is a little flat. The cup, not the coffee.
~ That train had a wheel that is not round any more. Somebody should tell it.
~ I tuned a piano today in which there were 3 spoons and a letter.
~ Somebody here has new shoes on. They still talk to each other.
~ People play better when they think that nobody is listening. I am always listening.
~ The gutter is dripping in 5 today. It never could count.
~ The stairs to my last customer have 94 steps. The piano is worth 80 of them.
~ Do not tell me what the sunset looks like. Tell me who is paying for the coffee.
Vitus
+ Special delivery. For me.
+ Sign here, please.
+ I bring good news all day. This one I keep.
- Return to sender.
- Bad mail always comes early.
- Right address, wrong day.
~ There is a dachshund on Mill Lane who has been waiting for my left leg for 6 years.
~ Nobody writes letters any more. Only offices, and people in love.
~ 14 flights of stairs today, and at the top somebody says: Wrong door.
~ My bag is lighter in the evening. My feet do not believe it.
~ Somebody on the hill gets a postcard from the sea every week. Always the same sea.
~ If you want to know a street, look at its letter boxes and not at its doors.
~ I have a whistle for big dogs and a sausage for small ones. The small ones are worse.
Kunigunde
+ The evidence was clear.
+ I have heard enough. Thank you.
+ Costs are borne by the losing side.
- I will appeal.
- You may step down now. With my chips, I see.
- That was within the law. I do not like it all the same.
~ I never had a hammer. That is only in films.
~ One learns more from how somebody pulls out a chair than from what they say on it.
~ For 30 years everybody stood up when I came in. Now nobody even makes room.
~ 2 neighbors went to court over a pear once. It took 4 years. The pear did not wait.
~ Please go on talking. I have time, and it helps me.
~ The shortest confession that I ever heard was: Well.
~ A burglar once left his umbrella in my courtroom. He came to get it. He knocked first.
Kunibert
+ Good. That pays for the flour.
+ Look, it has risen.
- That one fell flat in the oven.
- Burnt. It happens in the best bakery.
~ In 5 hours I have to get up. I say that every time, and then I stay.
~ Whoever says that they do not like the end of the bread is lying.
~ At 3 in the morning the whole street belongs to me and one cat.
Wilhelmine
+ That fits. I would not change a stitch.
+ I let that out a little, and it was enough.
- I cut that too short.
- That seam had to burst one day.
~ The tenor says that his costume has shrunk. It is always the costume.
~ I have needles in my collar. Please do not hug me.
~ In the 3rd act somebody dies in white. Every night. And who washes it?
Tarek
+ That one is on the hook. Slowly now.
+ From up there I would have seen it sooner.
- That one has slipped off the hook.
- Somebody should have told me that there was wind.
~ 60 meters up there is no coffee. That is why I drink so much of it down here.
~ Somebody once put 20 pianos on the wrong ship. It was not me. It was almost me.
~ From above, all of you would only be hats.
Hadwig
+ That went well. Nobody has to know how close it was.
+ Clean.
- I should have had a second look at that.
- It will hurt for 2 days. After that it only itches.
~ I never say oops at work. That is the first thing one learns.
~ Somebody asked me today whether I was nervous. I was the one with the knife, so I said no.
~ My handwriting is good. The other doctors do not talk to me because of it.
Luitpold
+ Going, going, and gone to the gentleman in the good jacket. That is me.
+ No higher offers? Then thank you very much.
- Sold. Under its value, but sold.
- I did not see that hand at the back there.
~ I once sold a stuffed bear twice in one afternoon. It was a good bear.
~ Please do not scratch your nose. That is how somebody once bought a church organ.
~ Everything in here has a price. Except for the big coffee pot. I have asked.
Zacharias
+ And there it is again.
+ Nothing in this sleeve, nothing in that one. And here are your chips.
- Now you see them. Now you see them over there.
- That was your trick, not mine. A nice one.
~ The rabbit has Thursdays off. It is in the contract.
~ Children always look at the wrong hand. Adults, too, but they get annoyed about it.
~ I sawed somebody in half on Sunday. She is fine. The box is broken.
Jaromir
+ I took that very gently. You will only notice it later.
+ You can check your pockets now. Everything is there. Only the chips are not.
- Oh. Somebody has been taking lessons.
- I have lost things before. Mostly those of other people.
~ The best pocket is the one with a button. People trust the button.
~ I gave a watch back once. He thanked me and said that it was slow.
~ I still get on every tram at the back. One does not lose that.
Dilara
+ Held.
+ You looked into that corner. Everybody looks into that corner.
- Right through my legs.
- Good shot. Do not do it again.
~ My little finger points at the door. That is from Sunday.
~ Nobody asks the goalkeeper how the game was. They only ask how many.
~ A penalty is easy. You only have to be there before you know where.
Edeltraud
+ I would like to have that in the record.
+ Would somebody read that back to me, please? Slowly.
- Strike that, please.
- I was one word behind.
~ People say hm about 9 times in an hour. I had my own sign for it.
~ 31 years of listening. And at home nobody lets me finish a sentence.
~ Sebald always broke his charcoal when it got exciting. I could hear it.
Engelbert
+ That rang.
+ One pull at the right moment. There is not more to it.
- Too late. Then it sounds like a bucket.
- Even the small bell is laughing at me now.
~ The big one is heavier than 3 cows, and you move it with your back, not with your arms.
~ On Sunday at 7 the whole quarter hates me. By 10 they have forgiven me.
~ Could you say that again? I ring bells.
Alwine
+ Slowly, and nobody gets stung.
+ That is a good jar full.
- That stung. It is already swelling.
- Well, somebody has left the lid open. Me.
~ They know my face. Really. They do not like my brother.
~ 23 queens, and none of them listens to me.
~ Somebody asked me whether they all have names. Of course not. Only the loud ones.
Oleg
+ One, two, and down.
+ And that was the friendly version.
- My elbow was off the table. That does not count.
- You are stronger than you look. I am always told the opposite.
~ 3 of them bit me today. Not hard. It was about a shovel.
~ I know 14 songs about a duck. Do not ask.
~ In winter I break records. In summer I wipe noses.
Friedemann
+ Clothilde, did you see that? She did not see it.
+ I have been waiting for that since the soup.
- Do not tell Clothilde. Oh. She is sitting right here.
- I have not won an argument in 51 years. Why should I win this?
~ We met on a ferry. She says that it was a bus.
~ She snores. I have never said that before, and now I have said it.
Clothilde
+ That goes into the tin. He does not need to know how much is in it.
+ Friedemann, close your mouth. I have won.
- Well. I have lost more than that because of him.
- That was his fault. I do not know how yet.
~ He tells everybody that we met on a ferry. It was a bus. The number 6.
~ He always says 51. The first year counted, too.
Dietlinde
+ That was in there the whole time. I only had to take something away.
+ It holds. Do not touch it yet.
- It had a crack. I heard it.
- Back into the bucket with it.
~ Of 10 bowls I throw away 4. And people buy the crooked ones first.
~ I have clay in my ear. It has been there since Tuesday.
~ A good cup is as heavy as you think before you lift it.
Baltasar
+ And rest. Thank you, everybody.
+ That came in exactly on time.
- I was half a bar early.
- The trombones have let me down again.
~ I have fallen asleep at the opera 4 times. 3 times I was conducting.
~ Somebody is tapping a foot under this table. And it is dragging.
~ The most beautiful moment is just before it begins. After that it is work.
Kreszenz
+ That one is coupled on.
+ 40 cars, and not one has come off.
- I have run past a red light there.
- So. Now that one is standing on the siding.
~ Last night I had 800 tons of gravel. It does not talk much.
~ I know every fox between here and the coast. They know me, too.
~ Somebody waves from a kitchen window every night at 3. I always whistle back.
Elfriede
+ So. That did not hurt at all.
+ I saw that coming at half past 8.
- Ow. And I always tell other people that it is nothing.
- I will write that down as a small cut.
~ At 4 in the morning everybody tells the truth. It is a very quiet hour.
~ I have breakfast in the evening and supper in the morning. The bread does not mind.
~ Room 12 rings because he is lonely. I go there last, so that I can stay.
Berthold
+ The other side has nothing to add, I take it.
+ No objection? Then I will take these with me.
- We will settle that out of court.
- I advised myself badly there. I will even get a bill for it.
~ I have won 212 times and lost 213 times. It is still open.
~ The small print is the only thing that I read for fun.
~ Judge Kunigunde once sent me out of the room. I still think about it.
Rahel
+ Just the tips. Thank you.
+ Short at the sides. And you pay.
- That was one cut too many.
- It grows back. I always say that.
~ People tell me everything as long as they only see me in the mirror.
~ Somebody brought a photo and wanted to look like that. It was a photo of a dog.
~ Your hair sticks up at the back. I have been looking at it the whole evening.
Gebhard
+ A good piece. With the bone.
+ May it be a little more? Thank you.
- That was the good knife.
- Well, I weighed that wrong.
~ On Sunday I painted a wren. It took me 5 hours, and it was gone after 4 seconds.
~ Every dog in my street says hello to me. I do not flatter myself.
Irmtraud
+ I will enter that under income.
+ To the cent.
- That is not deductible. I have asked.
- I have to check that again. On 2 forms.
~ Somebody brought me his receipts in a boot. They were all in there. I was touched.
~ At work nobody is glad when I come in. Here somebody even moved a chair.
Lucjan
+ That one stays. I can promise that.
+ Did not hurt, did it?
- That will leave a mark.
- I have seen worse. On a sailor.
~ Somebody wanted an anchor today. He gets seasick in the bathtub.
~ Always check the spelling twice. I know a man who has loved his mohter for 20 years.
Josepha!
+ *holds up her notepad: That was mine.
+ *writes: I saw it on your shoulders.
- *writes something and crosses it out again.
- *holds up her notepad: Enjoy it. I will get it back.
~ *writes: You all talk at the same time. I can see it.
~ *writes: The man at table 4 has been telling the same story since 7. I can read his lips.
~ *holds up her notepad: The cups are shaking. Is that a train?
Heribert
+ That ticks.
+ A very small wheel, and it moves everything.
- It has stopped. One moment.
- There was one screw left over. I knew it.
~ Somebody brought me a watch that is right twice a day. He wanted to know when.
~ Please do not breathe on it. Sorry. That is from work.
~ I was late once. It was in spring, and nobody believed me.
Notburga
+ Now!
+ It holds. Nobody breathe.
- It has a bubble in it. Too bad.
- Those are now 100 small pieces.
~ I only drink cold coffee. I have enough of hot.
~ My grandmother made the lamp up there. There were 2 of them once.
~ Somebody asked whether I have ever burned myself. I showed him both arms.
Meinrad
+ Quick and clean. Like my brushes.
+ That is my ticket home. First class.
- And that was my ticket home.
- No time to cry. My train leaves.
~ I have a brush for bottles, one for hats and one that nobody has ever understood.
~ When does it leave? No, do not tell me.
Malwine
+ No applause, please. Well, a little.
+ I have waited for this entrance all evening.
- I die better than that on a Tuesday.
- Oh, how terrible! How was that?
~ I played Juliet until I was 44. The balcony was the problem, not me.
~ Somebody unwrapped a sweet while I was dying. It took him longer than me.
~ The soup in the 2nd act is real. The fish is not. I found that out late.
Sigismund
+ Page 31. I knew it.
+ Your left eyebrow. That is all I am saying.
- That is not in the book.
- I must have skipped a chapter.
~ The book says that one should nod slowly. Am I nodding slowly?
~ There is a second volume. It is about feet.
~ It says on page 8 that you trust me now.
`;
let p = null, n = 0; for (const l of TEXT.trim().split("\n")) { const k = KIND[l[0]]; if (k) p[k].push({ t: l.slice(2), id: `${p.id}.${n++}` }); else { const id = l.replace("!", ""); n = 0; p = WORDS[id] = { id, only: l !== id, won: [], lost: [], talk: [] }; } }
// the words of a seat. The big tournament has several people with one name, and a letter behind it
const of = s => s && (s.who ? WORDS[s.who] : WORDS[String(s.name).replace(/ [A-Z]$/, "")]) || null;
// the last remarks of all evenings, on this computer only: losing them costs nothing. Whoever wanted to say something and had nothing new leaves a gap in it, so that old ones become free again
let late = null; const old = () => { if (!late) { try { late = JSON.parse(root.localStorage.getItem(KEY)); } catch (e) {} if (!Array.isArray(late)) late = []; } return late; };
/* one of their remarks of a kind (won, lost, talk), or "". used: what was said this evening, kept by the table. Somebody who hardly speaks has only a few, and may do the same thing on another evening */
function pick(s, kind, used, r) {
  const w = of(s); if (!w) return ""; const L = w[kind].filter(x => !used.includes(x.t) && (w.only || !old().includes(x.id))), x = L.length ? L[Math.floor(r() * L.length)] : null;
  if (x) used.push(x.t); old().push(x ? x.id : ""); if (late.length > KEEP) late.splice(0, late.length - KEEP); try { root.localStorage.setItem(KEY, JSON.stringify(late)); } catch (e) {} return x ? x.t : "";
}
const small = new Set(Object.values(WORDS).flatMap(w => w.talk.map(x => x.t))), told = t => small.has(t);
const Words = { WORDS, of, pick, told, forget: () => { late = []; } }; if (node) module.exports = Words; else root.Words = Words;
})(typeof self !== "undefined" ? self : this);
