/* ============================================================
   Mini-courses Classroom simulator · VIBE CODING · Lesson 1 · ENGLISH
   Source: Mini Cursos/Vibe Coding.txt (Lesson 1 “Your first runner with AI”).
   The Teacher notes are shortened and the parallel-format lines were removed.
   Translate only the text inside quotes / backticks. Keep HTML tags, ${...} placeholders,
   keys, ids, file names and URLs unchanged.
   ============================================================ */
window.CONTENT = { lang: 'en' };

/* =========================================================
   INTERFACE STRINGS
   ========================================================= */
CONTENT.ui = {
  title: 'Classroom Simulator · Vibe Coding',
  headerTitle: 'Vibe Coding · Lesson 1',
  online: '2 online',
  guideChip: 'Lesson guide',
  freeChip: 'Free exploration',
  leave: 'Leave',
  classroom: 'Classroom',
  assignments: 'Assignments',
  prevTask: 'Previous task',
  nextTask: 'Next task',
  leadGroup: 'Lead the group',
  endSession: 'End session',
  student: 'Sofia',
  tutorInitial: 'T',
  tutorYou: 'Tutor (you)',
  following: 'Following the teacher',
  platformLang: 'EN ˅',
  platformUser: 'Tutor',
  teacherNotes: 'Teacher notes',
  submit: '✔ Submit',
  check: '✔ Check',
  sent: '✓ Sent',
  choose: 'Choose…',
  upload: 'Drop a file here or click to upload',
  coachStep: (n, total) => `Lesson guide · ${n}/${total}`,
  next: 'Next →',
  skip: 'Next →',
  back: '← Back',
  replay: '↺ Replay the guide',
  clickHint: '👆 Click the highlighted element (or use Next)',
  openSections: (opened, total) => `Open every section (${opened}/${total})`,
  scrollEndNotes: 'Scroll to the end of the notes',
  scrollEndCard: 'Scroll to the end of the card'
};

/* Start card (the introduction is in the training, above the simulator) */
CONTENT.start = {
  kicker: 'Classroom simulator',
  title: 'Vibe Coding · Lesson 1',
  text: 'Sofia has joined the first lesson of Vibe Coding: <b>Your First Runner with AI</b>. Follow the guide to see the lesson from the tutor’s view. When it ends, you can explore the whole lesson freely.',
  btn: 'START THE GUIDE →'
};

/* =========================================================
   LESSON CARDS — Vibe Coding, Lesson 1 “Your first runner with AI”
   ========================================================= */
CONTENT.activities = ({ M, tnotes, spoiler, media, banner, ul, ol, test, group, essay, checklist, order, choice, input, cols, purple, code, table }) => {
  const cn = (title, time, goal, ask, calls, worked, behind) => tnotes(
    `<h2>Card “${title}”</h2><p><strong>⏱ ${time}</strong></p><p><strong>🎯</strong> ${goal}</p><p><strong>👀 Check-in question:</strong> ${ask}</p>` +
    spoiler('🤝 If a student asks for help', table(['What the student sees', 'What to do'], calls)) +
    spoiler('✅ How to know it worked', `<p>${worked}</p>`) +
    spoiler('⏩ If a student is behind', `<p>${behind}</p>`));
  const H = M('42ce10cb-3ab1-43a4-b69d-7358cd2f504b.png');
  const stuck = extra => spoiler('Something doesn’t work?', extra + '<p>Still stuck? Raise your hand and call your tutor.</p>');
  const waiting = txt => purple(`⏳ ${txt}`);
  const aiko = '<p style="text-align:center"><span class="link-btn2">AI helper Aiko</span></p>';
  const paste = media(M('6f01aa24-0c43-4769-9764-075837614be5.gif'), '<p>Click <strong>Copy</strong> on the code. In the Studio, click in the <strong>HTML</strong> tab, select all (🪟 Ctrl + A, 🍎 Cmd + A) and paste (🪟 Ctrl + V, 🍎 Cmd + V).</p>');

  return [
  /* ---------- 1 ---------- */
  { title:'Ready to go? Your first game with AI! 🚀', html:
    tnotes(`
      <h1>Before the lesson: Your first runner with AI</h1>
      <p><strong>Lesson 1 of 5 · 60 minutes · 11 cards and homework</strong></p>
      <p><strong>How the lesson goes:</strong></p>
      ${ol(['<b>Opening (00–05):</b> hello, the goal, students sign in to Sparks.','<b>Main work:</b> an empty web project in the Studio → a short quiz → a bad and a good prompt → parts of a prompt → the game plan → the first runner 🏁 → test and fix one bug → one improvement → publish, link.','<b>Closing (55–60):</b> the show, coins, homework.'])}
      <p><strong>🏁 Main result:</strong> the student’s own runner game in Sparks (Web page — JavaScript, all code in the HTML tab): the hero jumps, obstacles move, the score goes up, Game Over and Restart work. The prompt is built from parts: role, task, style, limits, format. One bug is found by a test and fixed with a request to the AI. The game is published in Sparks (Only me is fine) as V1, and the link is in card 10. Lesson 2 opens this V1 and changes it.</p>
      <p><strong>Two kinds of AI:</strong> the <strong>AI helper Aiko</strong> is a separate tab (portfolio.kodland.org/ai-helper). It writes code but does not see the project, so the student copies the code into the request and pastes the answer back. The <strong>AI mentor</strong> is the panel in the Studio. It sees the code and explains where an error is, but does not write the code for the student. No outside AI services (ChatGPT, Gemini and others) in this course.</p>
      ${spoiler('🗺 Lesson route', table(['Time','Card'], [['00–05','1 · Your first game with AI'],['05–08','2 · Open the Studio'],['08–11','3 · What is vibe coding?'],['11–18','4 · A bad and a good prompt'],['18–21','5 · Parts of a prompt'],['21–26','6 · Plan your game'],['26–36','7 · Your first runner 🏁'],['36–44','8 · Find and fix a bug'],['44–48','9 · Make it better'],['48–55','10 · Publish V1'],['55–60','11 · Coins and next time']]) + '<p>Students check their work with check lists, short tests and the game itself. The minutes are for a beginner.</p>')}
      ${spoiler('⏳ Short on time: one rule for the whole lesson', '<p>In card 1, say a clock time: the start + 44 minutes. At that time students finish the card they are on, then go to card 10 with the game as it is. Card 9 goes first, the short prompt in card 4 goes second. <b>Never cut:</b> the bug fix in card 8, publishing, the homework.</p>')}
      ${spoiler('🧑‍💻 While a student waits', table(['Where','What the student does'], [['Aiko writes code (cards 4, 7, 8, 9)','Reads the test list in card 8 and decides what to check first.'],['Sparks does not let them in (cards 1–2)','Chooses the hero, the world and the obstacles in card 6.'],['You are helping another student (cards 3–10)','Plays the game, beats their own record, notes one idea to make it better.'],['Finished early (cards 9–10)','⭐ A start screen with the name of the game.']]))}
      ${spoiler('📋 Before the lesson', ul(['Sign in to Sparks with the test student. Open the Studio and make an empty Web page — JavaScript project once. Open the AI helper Aiko and send one short request.','A student has 3 Studio slots for all programs plus the Draft. The runner lives in one slot for the whole course. Each lesson ends with a published version, and the next lesson opens it again.','Never clear a slot with a work that is not published.']))}
      ${spoiler('🛠 If the tech fails', table(['What happened','What to do'], [['Sparks shows the sign-in page again','Refresh once, then <b>Sign in with Kodland</b>. Still a loop? The student plans the game in card 6 while you fix the sign-in.'],['All Studio slots are full','The student clears the slot of a work that is published.'],['Aiko does not answer, or the daily AI limit is over','The ready runner code in the toggle of card 7. The student pastes it into the HTML tab and goes on with cards 8–10.'],['Sparks does not open at all','The student writes the game plan and the prompt in card 6 and pastes them into the field of card 10 instead of the link.']]))}`, 'tn-first') +
    tnotes(`<h2>Card “Your first game with AI”</h2><p><strong>⏱ 00–05 · opening, with you</strong></p>${ol(['Check sound and video. Ask the mood number.','Say the goal: “Today you make your own runner game with AI and publish it.”','Say how the lesson goes: students work through the cards step by step, and they raise their hand when they need you.','Say the clock time for the last cards: the start + 44 minutes. “At 17:44, go to card 10 with what you have.”','Students sign in to Sparks with the button.'])}<p>Sparks still not open after 5 minutes? The student plans the game in card 6, and you help as soon as you can.</p>`) +
    banner(H) +
    `<h1>Ready to go? Your first game with AI! 🚀</h1><p>Today you make your own runner game with AI.</p>
     <h2>1. Say hi</h2><p>Turn on your camera and microphone. Tell your tutor a number: <strong>1</strong> 🚀 ready · <strong>2</strong> 👀 curious · <strong>3</strong> 🤔 a bit nervous.</p>
     <h2>2. How the lesson works</h2><p>You work with these cards, step by step. Raise your hand when you need your tutor.</p><p>⏰ Remember the time your tutor gives you for the last cards.</p>
     <h2>3. What you’ll make in this course</h2>` +
    cols(['<strong>Lessons 1–2</strong> · the game works', '<strong>Lessons 3–4</strong> · your hero and world', '<strong>Lesson 5</strong> · other kids play it']) +
    `<img class="center-img" src="${M('0a79b2fb-b626-470a-90c8-63eee00ff2d9.png')}" alt="">
     <h2>4. Sign in to Sparks</h2><p style="text-align:center"><span class="link-btn2">Kodland Sparks</span></p>` +
    media(M('ce908ed9-53f0-467e-85c5-0e3ca4c0a908.gif'), '<p>Click <strong>Sign in</strong> at the top right, then <strong>Sign in with Kodland</strong>. Then come back here.</p>') +
    purple('⏳ <strong>Sparks doesn’t let you in?</strong> Plan your game in card 6.') +
    stuck(`<p><strong>Sparks shows the sign-in page again.</strong> Refresh the page once. Click <strong>Sign in with Kodland</strong>. Meanwhile, plan your game in card 6.</p><p><strong>I can’t find the microphone or camera.</strong> Look at the bottom bar of the lesson window. Click the 🎙️ or 🎥 icon.</p><img src="${M('1021f4a8-1f6e-48fd-ac1c-1fc18847ab9a.png')}" alt="" style="max-width:50%">`)
  },

  /* ---------- 2 ---------- */
  { title:'Open the Studio 🧰', html:
    cn('Open the Studio', '05–08 · students on their own',
      'The student makes an empty Web page — JavaScript project in a free slot and opens the AI helper Aiko in a second tab. The student knows three places: the game window, the code tabs, the AI mentor panel.',
      '“Which AI writes code for you, and which one sees your code?”',
      [['Slot 1 is busy','Clear it if that work is published. Never clear a work that is not published: then the runner goes to another slot, and the student remembers its number.'],['A project with code opened, not an empty one','Go back and choose <strong>Empty project</strong>. Or select all code in the HTML tab and delete it.'],['Aiko asks to sign in','Sign in with Kodland, like in card 1.'],['Sparks does not open','The student goes on with cards 3–6.']],
      'The Studio shows an empty web project. Aiko is open in a second browser tab.',
      'The tour of the Studio can wait. The project and the Aiko tab are enough.') +
    banner(H) +
    `<h1>Open the Studio 🧰</h1><p class="lead-line">⏱ 3 minutes · 🤖 Vibe path: 1 of 9</p>
     <h2>1. Make an empty web project</h2>` +
    media(M('527dbfdd-6c8c-409c-8221-0d93bd277829.gif'), '<p>In Sparks, click <strong>Studio</strong> at the top.</p><p>Choose <strong>Creative mode</strong>. In <strong>Slot 1</strong>, click <strong>Start here</strong>. Your runner lives in Slot 1 for the whole course.</p><p>Choose <strong>Game or web app</strong>. Under <strong>Web App JS</strong>, choose <strong>Empty project</strong>.</p>') +
    `<h2>2. Find three places</h2>` +
    media(M('12201468-25d9-4b1f-bd9d-a22c5f0d8300.png'), '<p><strong>Preview:</strong> your game runs here. ⤢ makes it big.</p><p><strong>Code tabs:</strong> today all code goes into <strong>HTML</strong>.</p><p><strong>AI mentor:</strong> the AI tutor panel on the right, tab <strong>Chat</strong>. It sees your code and explains, but doesn’t write it.</p>') +
    `<h2>3. Open Aiko in a new tab</h2>` + aiko +
    `<p><strong>Aiko</strong> writes code but can’t see your project. You copy code in and paste the answer back.</p><p>Switch tabs: 🪟 Ctrl + Tab, 🍎 Cmd + Option + →.</p>` +
    waiting('<strong>Waiting for your tutor?</strong> Go to card 6 and choose your hero.') +
    stuck('<p><strong>Slot 1 is busy.</strong> Is that work published? Then click 🗑 on the slot and <strong>Clear slot</strong>. Not published? Call your tutor.</p><p><strong>I see code, not an empty project.</strong> Go back and choose <strong>Empty project</strong> under <strong>Web App JS</strong>, not under Web App Python.</p>')
  },

  /* ---------- 3 ---------- */
  { title:'What is vibe coding? 💡', html:
    cn('What is vibe coding?', '08–11 · students on their own',
      'Vibe coding: you give the idea and the task, the AI writes the code, you test and make it better. HTML, CSS and JavaScript are the three parts of a web game.',
      '“Who has the idea in vibe coding, you or the AI?”',
      [['The order test says “wrong”','Ask: “Can you test a game before the AI writes it?”']],
      'The tests are done. The order: idea → AI writes code → you test → you make it better.',
      'One minute: the picture and the order test.') +
    banner(H) +
    `<h1>What is vibe coding? 💡</h1><p class="lead-line">⏱ 3 minutes · 🤖 Vibe path: 2 of 9</p>
     <p><strong>Vibe coding:</strong> you have the idea, the AI writes the code, you test it and make it better.</p>
     <p><strong>A web game has three parts:</strong> HTML puts things on the page, CSS colours them, JavaScript makes them move.</p>
     <img class="center-img" src="${M('4fc00d02-7b47-42be-8037-031a7fb96598.png')}" alt="">
     <h2>✅ Check yourself</h2>` +
    test('What is vibe coding?', ['Writing all code by hand','Working with AI like with a team developer','Making only pictures','Playing games without code']) +
    test('What does JavaScript do in a web game?', ['It sets the colours','It puts things on the page','It makes things move and react','It draws pictures']) +
    `<p>Put the steps of vibe coding in order.</p>` +
    order(['You test the game.','You tell the AI your idea.','You make the game better.','The AI writes the code.']) +
    stuck('<p><strong>The order test says “wrong”.</strong> Think: can you test a game before the AI writes it? Try again.</p>')
  },

  /* ---------- 4 ---------- */
  { title:'A bad and a good prompt 🆚', html:
    cn('A bad and a good prompt', '11–18 · students on their own',
      'The student sends Aiko a short prompt, then a detailed one, and sees the difference in the game window. The point: a clear prompt gives a result you can predict.',
      '“Which page is closer to what you wanted? Why?”',
      [['Aiko drew a picture for prompt 1','That is the point: a short prompt gives a surprise. A picture costs more of the daily AI credits than code; one is fine.'],['Aiko answers with text and code mixed','Copy only the code block, with the copy button on the code.'],['The game window is empty after the paste','The code is not complete. Copy it again, from the first line to the last.'],['Aiko does not answer','Skip prompt 1. The student reads both prompts and answers the test. Card 7 has ready code.']],
      'The student saw two pages in the game window and chose the answer in the test.',
      'Only prompt 2 and the test. This is the second thing the short-on-time rule cuts.') +
    banner(H) +
    `<h1>A bad and a good prompt 🆚</h1><p class="lead-line">⏱ 7 minutes · 🤖 Vibe path: 3 of 9</p><p>A <strong>prompt</strong> is your request to the AI. Compare two.</p>
     <h2>1. Send Aiko a short prompt</h2>` + code('Make a page about Minecraft.') +
    media(M('407312f3-93a0-4502-9e8c-a7e42e694aec.gif'), '<p>Look at the answer. Did you get a page you can use? Sometimes Aiko even draws a picture.</p>') +
    `<h2>2. Send Aiko a better prompt</h2>` +
    code('You are a web designer.\nMake a simple HTML page about Minecraft.\nUse a dark green style.\nAdd a big title, a Start button, a character card and a short description.\nDon’t use hard JavaScript.\nPut everything in one HTML file.') + paste +
    waiting('<strong>Aiko is writing?</strong> Read the test list in card 8. What will you check first?') +
    `<h2>✅ Compare</h2>` +
    test('Why is the second answer closer to what you wanted?', ['The AI tried harder the second time','The prompt said what to add and how it should look','The second prompt was in English']) +
    `<p>No time left? Skip step 1 and send only the better prompt.</p>` +
    stuck('<p><strong>The answer has text and code.</strong> Use the <strong>Copy</strong> button on the code.</p><p><strong>Aiko says “Save this as index.html”.</strong> You don’t need to. Paste the code into the HTML tab.</p><p><strong>The game window is empty.</strong> Copy the code again, from the first line to the last.</p><p><strong>Aiko doesn’t answer.</strong> Read both prompts and do the test. In card 7 you get ready code.</p>')
  },

  /* ---------- 5 ---------- */
  { title:'Parts of a prompt 🧩', html:
    cn('Parts of a prompt', '18–21 · students on their own',
      'The five parts of a good prompt: role, task, style, limits, format. The student will use all five in card 6.',
      '“Which part of the Minecraft prompt was the limit?”',
      [['The matching test says “wrong”','Show the better prompt in card 4: “Which line says who the AI is? Which line says what not to do?”']],
      'Both tests are done.',
      'The matching test only. One minute.') +
    banner(H) +
    `<h1>Parts of a prompt 🧩</h1><p class="lead-line">⏱ 3 minutes · 🤖 Vibe path: 4 of 9</p><p>The better prompt in card 4 had five parts. Match each with its job.</p>` +
    group([['Role','who the AI should be'],['Task','what the AI should make'],['Style','how it should look'],['Limits','what the AI must not do'],['Format','what the answer should look like']]) +
    test('Why is “Make a nice website” a bad prompt?', ['The AI can’t make websites','The AI doesn’t know the word “nice”','It has too little information']) +
    stuck('<p><strong>The test says “wrong”.</strong> Look at the better prompt in card 4 line by line. Try again.</p>')
  },

  /* ---------- 6 ---------- */
  { title:'Plan your game 🗺️', html:
    cn('Plan your game', '21–26 · students on their own',
      'The student chooses a hero, a world, obstacles and a style, and fills the prompt template. The prompt goes to Aiko in card 7.',
      'read the prompt and ask: “Which line is the limit? Which line is the format?”',
      [['Can’t choose a hero','Take one from the table and change one thing: a colour, a hat, a name.'],['Doesn’t know what to write in the brackets','One or two words in each bracket are enough.']],
      'The field has the template with all brackets filled.',
      'Take the hero, the world and the obstacles from one row of the table. Two minutes.') +
    banner(H) +
    `<h1>Plan your game 🗺️</h1><p class="lead-line">⏱ 5 minutes · 🤖 Vibe path: 5 of 9</p>
     <h2>1. Choose your game</h2><p>One idea from each column, or your own.</p>` +
    table(['Hero','World','Obstacles','Style'], [['🐱 a cat','night roofs','chimneys','dark blue and yellow'],['🤖 a robot','a space station','boxes and lasers','neon on black'],['🦖 a dinosaur','a desert','cactuses','sand and green'],['🐧 a penguin','an ice field','snowballs','white and light blue']]) +
    `<img class="center-img" src="${M('9a64e082-4e8f-435a-8cda-3f370f7b968b.png')}" alt="" style="max-width:320px">
     <h2>2. Fill the template</h2><p>Copy the template into the field. Change every <strong>[bracket]</strong> to your words.</p>` +
    code('You are a game developer.\nMake a runner game for the browser.\nHero: [hero]. World: [world]. Obstacles: [obstacles].\nStyle: [colours and mood].\nSpace makes the hero jump. The score grows with distance.\nIf the hero hits an obstacle: Game Over and a Restart button.\nUse simple shapes, no pictures.\nPut all code in one HTML file. Send the full code.') +
    essay('My game prompt', 'Paste the template here and fill the brackets') +
    waiting('<strong>Waiting for your tutor?</strong> Think of a name for your game.') +
    stuck('<p><strong>I can’t choose.</strong> Take one row of the table and change one thing: a colour, a hat, a name.</p><p><strong>What do I write in the brackets?</strong> One or two words are enough.</p>')
  },

  /* ---------- 7 ---------- */
  { title:'Your first runner 🏁', html:
    cn('Your first runner 🏁', '26–36 · the main work, students on their own',
      'The student sends the prompt from card 6 to Aiko, pastes the code into the HTML tab and plays. The first “wow”: the student’s own game runs, at about minute 32.',
      'play one round with the student: “What works? What will you test first in card 8?”',
      [['The game window is empty','The code is not complete, or the old code is still there. Delete all code in the HTML tab and paste again.'],['Aiko’s answer stops in the middle','Write to Aiko: “Your answer stopped. Send the full code again in one block.”'],['Space does nothing','Click inside the game window first, then press Space.'],['Aiko does not answer','The ready code in the toggle of the card. The student pastes it and goes on with card 8.']],
      'The game runs in the game window: a hero, obstacles, a score. It may have bugs: card 8 is about them.',
      'After two tries with Aiko, the student takes the ready code from the toggle.') +
    banner(H) +
    `<h1>Your first runner 🏁</h1><p class="lead-line">⏱ 10 minutes · 🤖 Vibe path: 6 of 9</p>
     <h2>1. Send your prompt to Aiko</h2>` + aiko +
    media(M('c9d21248-4c5a-4361-8259-e1166039197b.gif'), '<p>Copy your prompt from card 6. Send it to Aiko.</p>') +
    waiting('<strong>Aiko is writing?</strong> Read the test list in card 8. What will you check first?') +
    `<h2>2. Paste the code</h2>` + paste +
    `<h2>3. Play</h2>` +
    media(M('70bbff91-520a-4c90-9c30-981ff0d68162.gif'), '<p>Click ⤢ on the <strong>Preview</strong> to make the game big. Click inside the game and press <strong>Space</strong> to jump. The game may start at once: Game Over? Click <strong>Restart</strong>.</p>') +
    `<img class="center-img" src="${M('adbc65fd-9ab1-4690-b89a-9cb4058657fe.png')}" alt="">
     <h2>✅ Check yourself</h2>` + checklist(['My game opens in the game window','I see my hero and obstacles','I played one round']) +
    spoiler('🧯 Aiko doesn’t answer or says the AI limit is over? Take the ready code', '<p>Copy all this code. Paste it into the <strong>HTML</strong> tab. Then go on with card 8.</p>' +
      code('&lt;!DOCTYPE html&gt;\n&lt;html&gt;\n&lt;head&gt;\n&lt;style&gt;\nbody { margin: 0; height: 100vh; display: flex; justify-content: center; align-items: center; background: #1b1f3b; font-family: Arial, sans-serif; color: #fff; }\ncanvas { background: #2b3a67; border-radius: 8px; }\n#over { position: absolute; text-align: center; display: none; }\nbutton { font-size: 20px; padding: 8px 20px; border: none; border-radius: 8px; background: #ffcc33; cursor: pointer; }\n&lt;/style&gt;\n&lt;/head&gt;\n&lt;body&gt;\n&lt;canvas id="game" width="600" height="250"&gt;&lt;/canvas&gt;\n&lt;div id="over"&gt;&lt;h1&gt;Game Over&lt;/h1&gt;&lt;p id="final"&gt;&lt;/p&gt;&lt;button id="restart"&gt;Restart&lt;/button&gt;&lt;/div&gt;\n&lt;script&gt;\nconst canvas = document.getElementById("game");\nconst ctx = canvas.getContext("2d");\nconst ground = 210;\nlet hero, obstacles, score, timer, nextGap, running;\nfunction start() { … }\nfunction jump() { … }\n…\nstart();\nloop();\n&lt;/script&gt;\n&lt;/body&gt;\n&lt;/html&gt;')) +
    stuck('<p><strong>The game window is empty.</strong> Delete all code in the HTML tab. Paste the code again, from the first line to the last.</p><p><strong>Aiko’s answer stops in the middle.</strong> Write to Aiko: “Your answer stopped. Send the full code again in one block.”</p><p><strong>Space does nothing.</strong> Click inside the game window first.</p>')
  },

  /* ---------- 8 ---------- */
  { title:'Find and fix a bug 🐞', html:
    cn('Find and fix a bug', '36–44 · students on their own',
      'The student tests the game with the list and finds one bug. The AI mentor in the Studio explains where it is. Aiko fixes it with the template “I did → I expected → What happened”. This step keeps the promise of the course: the student fixes the first bugs with AI. <strong>Never cut it.</strong> Common bugs: the score does not reset after Restart; the hero jumps in the air again and again; obstacles stop after Restart.',
      '“What did you expect, and what happened?”',
      [['Everything works, no bug','The card’s toggle: ask Aiko to remove Restart, then fix it with the template.'],['The mentor writes no code','That is how it works: the mentor explains, Aiko writes.'],['After the fix, something else broke','Undo the paste (🪟 Ctrl + Z, 🍎 Cmd + Z) or paste the code from the request. Then write to Aiko what broke.']],
      'The bug from the field is gone, and the test list is all ticked.',
      'One bug, one request. The mentor step can be skipped.') +
    banner(H) +
    `<h1>Find and fix a bug 🐞</h1><p class="lead-line">⏱ 8 minutes · 🤖 Vibe path: 7 of 9</p><p>Bugs are normal. Developers test every game.</p>
     <h2>1. Test your game</h2>` +
    checklist(['The hero jumps when I press Space','Obstacles come from the right','The score goes up','I hit an obstacle and see Game Over','Restart starts a new game with score 0']) +
    `<p>All ticked? Open “No bugs? Make one on purpose” below.</p><h2>2. Ask the AI mentor where the bug is</h2>` +
    media(M('0395b1a0-b71c-4fd9-a35f-0ac103e95d28.gif'), '<p>A point is not ticked? In the Studio, open the <strong>Chat</strong> (the AI mentor). Ask: “Restart does not reset the score. Where in my code is this?”</p>') +
    `<h2>3. Fix it with Aiko</h2><p>Copy the request, fill the brackets, add all code from the <strong>HTML</strong> tab.</p>` +
    code('My runner game has a bug.\nI did: [what you did]\nI expected: [what should happen]\nWhat happened: [what really happened]\nFix only this bug. Don’t change anything else. Send the full code.\nHere is my code:') +
    media(M('6f01aa24-0c43-4769-9764-075837614be5.gif'), '<p>Send it to Aiko. Paste the answer into the <strong>HTML</strong> tab. Test again.</p>') +
    input('My bug: I did …, I expected …, but …') +
    waiting('<strong>Aiko is writing?</strong> Play your game and beat your record.') +
    spoiler('🔧 No bugs? Make one on purpose', '<p>Ask Aiko: “Remove the Restart button. Send the full code.” Paste it. Now fix it with the template above.</p>') +
    stuck('<p><strong>The mentor doesn’t write code.</strong> Right: the mentor explains, Aiko writes.</p><p><strong>After the fix, something else broke.</strong> Undo (🪟 Ctrl + Z, 🍎 Cmd + Z). Write to Aiko what broke.</p><p><strong>Aiko doesn’t answer.</strong> Ask the mentor which line it is. Change one number by hand, or write the problem in the field and go on.</p>')
  },

  /* ---------- 9 ---------- */
  { title:'Make it better ✨', html:
    cn('Make it better', '44–48 · students on their own',
      'One idea of the student’s own. 🟢 skips this card and goes to card 10. 🟡 one change. 🔴 two changes, a test after each.',
      '“What did you change? Does everything from card 8 still work?”',
      [['The change broke the game','Undo the paste, or ask Aiko with the bug template from card 8.'],['Aiko changed many things','Add to the request: “Change only this. Don’t change anything else.”']],
      '🟡 one change is in the game, 🔴 two. The test list of card 8 still works.',
      'This card goes first when time is short. At the clock time, the student goes to card 10.') +
    banner(H) +
    `<h1>Make it better ✨</h1><p class="lead-line">⏱ 4 minutes · 🤖 Vibe path: 8 of 9</p><p>⏰ Is it the time your tutor gave you? Skip this card, go to card 10.</p>
     <h2>Choose your level</h2>` +
    choice([['🟢 Go on','Your game works. Go to card 10.'],['🟡 One change','Make one change. Test the game with the list in card 8.'],['🔴 Two changes','Make two changes, one request each. Test after each one.']]) +
    `<h2>1. Ask Aiko for your change</h2>` +
    code('Change my runner game: [your idea].\nChange only this. Don’t change anything else. Send the full code.\nHere is my code:') +
    `<p>Hard to think of one? Change the colour of the hero, make the jump higher, or add clouds in the sky.</p>` +
    waiting('<strong>Aiko is writing?</strong> Think: which part of your game do you like most?') +
    spoiler('⭐ Finished early?', '<p>Add a start screen with the name of your game and a Play button.</p>') +
    stuck('<p><strong>The change broke the game.</strong> Undo (🪟 Ctrl + Z, 🍎 Cmd + Z), or use the bug template from card 8.</p><p><strong>Aiko changed too much.</strong> Keep the line “Change only this” in your request.</p>')
  },

  /* ---------- 10 ---------- */
  { title:'Publish V1 🌍', html:
    cn('Publish V1', '48–55 · students on their own',
      'The student publishes the game in Sparks as “… V1” (Only me is fine) and pastes the link here. Lesson 2 opens this V1 in the Studio and changes it. Publishing is also a backup.',
      'open the link the student pasted and play one round.',
      [['Doesn’t know which visibility to choose','<strong>Only me</strong>. Sparks picks <strong>Public</strong> first: then the game goes to the feed. You see it anyway.'],['Can’t find the link','Open the game in Sparks and copy the address from the browser.'],['No game, Sparks never opened','The student pastes the prompt from card 6 into the field.']],
      'The link opens the game in Sparks, and the name ends with V1.',
      'Publishing is never cut. If time is out, finish publishing in the show, card 11.') +
    banner(H) +
    `<h1>Publish V1 🌍</h1><p class="lead-line">⏱ 7 minutes · 🤖 Vibe path: 9 of 9</p>
     <h2>1. Publish in Sparks</h2>` +
    media(M('a3361f65-87f3-4a2a-9274-0d19d0d5dcbc.gif'), '<p>Click <strong>Publish</strong> at the top right. A new page opens. In <strong>Title</strong>, write the name and <strong>V1</strong>: “Cat on the Roofs V1”. In <strong>Visibility</strong>, choose <strong>Only me</strong>: Sparks picks <strong>Public</strong> first. Click <strong>Save</strong> at the bottom.</p>') +
    `<p>Next lesson you open this V1 and make it better.</p><h2>2. Paste the link to your game</h2>` +
    media(M('609fb365-ebe8-4766-ba27-76db23278ba6.png'), '<p>After <strong>Save</strong> you see the page of your game. Copy the address from the browser.</p>') +
    input('Paste the link to your game in Sparks') + `<p>Click <strong>Submit</strong>!</p><p>🧯 <strong>No game today?</strong> Paste your prompt from card 6 instead of the link.</p>` +
    spoiler('⭐ Finished early?', '<p>Play your published game like a new player and beat your record. Then read the homework in card 12.</p>') +
    stuck('<p><strong>Which visibility?</strong> Choose <strong>Only me</strong>. Your tutor can still see it.</p><p><strong>I can’t find the link.</strong> Open your game in Sparks. Copy the address from the browser.</p>')
  },

  /* ---------- 11 ---------- */
  { title:'Coins and next time 🪙', html:
    tnotes(`<h2>Card “Coins and next time”</h2><p><strong>⏱ 55–60 · closing, with you</strong></p>${ol(['<strong>55–57 · The show.</strong> Play the game with the student. Feedback: name + what worked + one tip. “Alex, your robot jumps very clearly. Tip: try to make the lasers come faster.” Don’t compare students.','<strong>57–58 · Coins.</strong> Ask how many coins the student has.','<strong>58–59 · Reflection.</strong> “What did the AI do well? Where did you have to help it?”','<strong>59–60 · Homework and next time</strong> in one sentence each.'])}<p><strong>Success:</strong> the game runs, one bug is fixed, V1 is published and the link is in card 10.</p>`) +
    banner(H) +
    `<h1>Coins and next time 🪙</h1><p>Show your tutor your game.</p><h2>Take a coin for each step you did</h2>` +
    checklist(['🪙 I made a prompt with five parts','🪙 My runner game works in the browser','🪙 I found a bug and fixed it with AI','🪙 I published V1']) +
    `<p>💬 Tell your tutor: what did the AI do well? Where did you have to help it?</p><h2>🚀 What’s next?</h2>` +
    cols(['<h3>🔭 Next time</h3>New mechanics, harder levels and a start screen for your game.', '<h3>⚡ Homework</h3>A friend plays your game and gives you one wish. You make it real. About 20 minutes.'])
  },

  /* ---------- 12 ---------- */
  { title:'Homework: a player’s wish 🎮', html:
    tnotes(`<h2>Card “Homework”</h2><p><strong>🎯</strong> A parent or a friend plays the game and gives one wish. The student makes it a request to Aiko, tests the game and publishes it again as “… V1.1”. Lesson 2 opens the newest version.</p><p><strong>Check:</strong> the link opens. The wish is in the field and in the game. The test list from card 8 works. 🔴 two wishes.</p><p><strong>Feedback:</strong> name + what worked + one tip.</p>`) +
    banner(H) +
    `<h1>Homework: a player’s wish 🎮</h1><p>Real game developers ask players what to change. Now you do it too.</p>
     <h2>1. Let someone play</h2><p>Open your V1 in Sparks. Give it to a parent or a friend. Ask: “What one thing would you change?”</p>` +
    input('The wish of my player') +
    `<h2>2. Choose your level</h2>` + choice([['🟢 One wish','Make one wish real.'],['🔴 Two wishes','Ask a second player. Make both wishes real, one request each.']]) +
    `<h2>3. Make it real</h2>` +
    media(M('3262912a-a4e9-4cc3-b3dd-7615534ac80b.gif'), '<p>On the page of your V1, click <strong>Open in Studio</strong>. Save it to <strong>Slot 1</strong>: <strong>Save here</strong> → <strong>Overwrite</strong>. Use the request from card 9: “Change my runner game: [the wish]”. Add your code, send it to Aiko, paste the answer.</p>') +
    `<h2>4. Test and publish</h2><p>Test with the list from card 8. Then <strong>Publish</strong> → <strong>Publish as a new project</strong>, name “… V1.1”. In <strong>Visibility</strong>, choose <strong>Only me</strong>, then <strong>Save</strong>.</p>` +
    input('Paste the link to your game in Sparks') + `<p>Click <strong>Submit</strong>!</p>`
  }
  ];
};

/* =========================================================
   GUIDED TOUR STEPS
   Translate title, text and btn. Keep target / accept / read / side / wide / next / last as they are.
   ========================================================= */
CONTENT.guide = [
  { title:'Welcome to the classroom', next:true,
    text:'This is <b>Classroom</b>, from your view as the tutor. Sofia has joined <b>Lesson 1 of Vibe Coding</b>.<br><br>Everything you need to teach the lesson lives <b>inside the lesson cards</b>. Let’s open them.<br><br><small>Use <b>← Back</b> and <b>Next →</b> to move through the guide at any time.</small>' },
  { title:'Open the lesson materials', target:'.tb-group', accept:['openTasks','toggleDropdown'],
    text:'The lesson materials are in <b>Assignments</b>. Click <b>Assignments</b>.' },
  { title:'Choose the first card', target:'#dd-0', accept:['pickActivity:0'],
    text:'This is the list of cards of the lesson, in order: 11 cards and the homework.<br><br>Click the first one: <b>“Ready to go? Your first game with AI!”</b>' },
  { title:'Two views of the same card', next:true, wide:true,
    text:'Before you go on: you and Sofia are on the same card, but you don’t see the same thing.' +
      `<div class="views">
        <div class="view"><div class="vh">👩‍🏫 What <b>you</b> see</div>
          <div class="mock"><div class="m-tn">Teacher notes<small>only for you</small></div><div class="mk-c">Card content</div></div></div>
        <div class="view"><div class="vh">👧 What <b>Sofia</b> sees</div>
          <div class="mock"><div class="mk-c">Card content</div></div></div>
      </div>` +
      '<ul class="c-list"><li>The boxes with the <b>orange dashed border</b> are the <b>Teacher notes</b>. In this course they are at the <b>top</b> of each card.</li><li>Only you see them. Sofia sees only the card content.</li><li>Every card has its own notes: read them before the lesson.</li></ul>' },
  { title:'The notes for the whole lesson', target:'#taskScroll', side:true, read:{ scope:'#tn-first' },
    text:'The first card starts with the notes for the <b>whole lesson</b>: how it goes, the <b>main result 🏁</b>, the <b>two kinds of AI</b> (Aiko writes code; the AI mentor explains) and five sections — the <b>lesson route</b>, <b>short on time</b>, <b>while a student waits</b>, <b>before the lesson</b> and <b>if the tech fails</b>.<br><br><b>Open every section</b> and <b>scroll to the end of the notes</b>.' },
  { title:'The opening and what Sofia sees', target:'#taskScroll', side:true, read:{},
    text:'Next come the notes of <b>this card</b>: the opening, step by step — sound and video, the goal, the clock time and the sign-in to Sparks.<br><br>Below is the card as <b>Sofia</b> sees it. Scroll through the <b>whole card</b>.' },
  { title:'Lead the group', target:'#leadToggle', accept:['toggleLead'],
    text:'Now turn on <b>Lead the group</b>. Only you have this switch.' +
      `<div class="lead-demo">
        <div><span class="ld-sw"></span><b>OFF</b> — you move to another card, and Sofia stays where she was.</div>
        <div><span class="ld-sw on"></span><b>ON</b> — every card you open and every scroll you make, Sofia sees at the same time.</div>
      </div>` +
      'Click the switch.' },
  { title:'Sofia is following you', target:'.vt.student', next:true,
    text:'<b>Lead the group</b> is on ✅ Sofia’s picture now says <b>Following the teacher</b>.<br><br>Use it for the <b>opening</b> and the <b>closing</b>, when you go through a card together. While students work on their own, they move through the cards at their own pace.' },
  { title:'Next card', target:'#btnNext', accept:['nextTask'],
    text:'The arrow pointing right takes you to the <b>next card</b>. Click it.' },
  { title:'Notes in every card', target:'#taskScroll', side:true, read:{},
    text:'Every card’s notes have the same shape:<ul class="c-list"><li>⏱ the <b>time</b> of the card,</li><li>🎯 its <b>goal</b>,</li><li>👀 a <b>check-in question</b> to ask,</li><li>and three sections: <b>If a student asks for help</b> · <b>How to know it worked</b> · <b>If a student is behind</b>.</li></ul>Read the card to the end.' },
  { title:'Keep going', target:'#btnNext', accept:['nextTask'],
    text:'Click <b>Next task</b> to go to the next card.' },
  { title:'Interactive activities', target:'#taskScroll', side:true, read:{},
    text:'This card has interactive activities: two <b>choice questions</b> and <b>putting the steps in order</b>. Activities like these <b>save the result automatically</b> on Sofia’s platform.<br><br>Remember: Sofia must do them on <b>her own</b> platform. Scroll to the end of the card.' },
  { title:'Jump to any card', target:'#btnList', accept:['toggleDropdown'],
    text:'You can jump straight to any card. Click the <b>list icon</b> next to Assignments.' },
  { title:'Open “Publish V1”', target:'#dd-9', accept:['pickActivity:9'],
    text:'Click <b>“Publish V1”</b>, card 10.' },
  { title:'Publish, paste the link, Submit', target:'#taskScroll', side:true, read:{}, last:true, btn:'Finish ✓',
    text:'Here Sofia publishes her game as <b>V1</b> with visibility <b>Only me</b> (Sparks picks Public first) and pastes the link.<br><br>A <b>link field needs Submit</b>: if Sofia doesn’t click it, the link never reaches you. Publishing in Sparks and pasting the link are <b>two different steps</b> — remind her of both.<br><br>Scroll to the end of the card to finish the guide.' }
];

/* =========================================================
   FINISH SCREEN
   ========================================================= */
CONTENT.finish = {
  kicker: 'Guide complete',
  title: '🎓 This is a Vibe Coding lesson in Classroom',
  intro: 'You’ve seen how the first lesson looks from the tutor’s view:',
  steps: [
    'The lesson is a series of <b>cards</b> in <b>Assignments</b>.',
    'The <b>Teacher notes</b> are inside each card and only <b>you</b> see them. The first card has the notes for the whole lesson.',
    'Every card’s notes: ⏱ time, 🎯 goal, 👀 a check-in question, and what to do if a student needs help or is behind.',
    '<b>Lead the group</b> makes the students follow the card you open.',
    'Interactive activities save automatically; <b>links and texts need Submit</b>.'
  ],
  tip: '<b>Now explore freely:</b> open any card, try the activities and read the notes of the whole lesson.',
  explore: 'Explore the classroom freely →'
};
