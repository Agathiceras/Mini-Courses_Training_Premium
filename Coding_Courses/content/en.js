/* =====================================================================
   MINI-COURSES TRAINING · CODING & TECHNOLOGY — CONTENT (English · UK / USA / APAC)
   Engine: ../../assets/engine.js · real lesson material: ../../assets/lessons-vibe.js
   - Translate ONLY the text inside quotes. Keep keys, ids, {placeholders}, links,
     file names, HTML tags and the numbers after  a:  (0 = first option).
   - Module checks: the tutor answers every question first, then checks. Only the score
     is shown: no answer is marked right or wrong. Pass: passPct (80%).
   - Each step has three parts: exp (Explanation) · ex (Example) · you (Your turn).
     Each step opens only when "Your turn" of the step before is solved.
   - ?region=uk|usa|apac|it|pl changes the course ID and the BO simulator link.
   - ?review=1 : review mode for the team (everything open, checks completed, nothing saved).
   ===================================================================== */
window.EM2 = {
  id: "mini-courses-coding",          // LMS training id
  lang: "en",
  title: "Coding & Technology Mini-courses",
  chip: "Tutor training · Mini-courses",
  footer: "kodland · Mini-courses training · Coding & Technology",
  passPct: 80,

  regions: {
    uk:   { badge: "UK", name: "United Kingdom" },
    usa:  { badge: "US", name: "United States" },
    apac: { badge: "APAC", name: "Asia-Pacific" },
    it:   { badge: "IT", name: "Italy" },
    pl:   { badge: "PL", name: "Poland" }
  },

  ui: {
    stepOf: "Step {n} of {total}",
    nextUp: "Next up",
    finish: "Finish the training",
    back: "← Back",
    next: "Continue →",
    start: "Let’s start →",
    welcome: "Welcome",
    done: "Done",
    keyTakeaway: "Key takeaway:",
    howTitle: "Every step works the same way",
    outcomesTitle: "We want your lessons to be excellent and everything to go well for you. By the end of this training:",
    secs: {
      exp: ["💡", "Explanation", "What you need to know"],
      ex:  ["👀", "Example", "See it for real"],
      you: ["✍️", "Your turn", "Try it yourself"]
    },
    regionLine: "{badge} · {name}",
    changeVersion: "Change version",
    menu: "Menu",
    menuHide: "Hide the menu: the content uses the whole screen",
    menuShow: "Show the menu",
    reviewMode: "Review mode",
    reviewTip: "Every step is open and every check is already completed with its right answers, so you can review the content freely. Nothing is saved or sent to the LMS.",
    viewTutor: "👩‍🏫 What you see",
    viewStudent: "🧒 What the student sees",
    tnLabel: "Teacher notes",
    cardN: "Card {n}",
    lessonN: "Lesson {n}",
    bonus: "Bonus lesson",
    timelineHint: "Tap a lesson to see what happens in it, its goal and what every student leaves with.",
    happens: "What happens",
    goal: "Lesson goal",
    result: "Each student leaves with",
    openProject: "Open and play",
    fileBox: "Drop a file here or click to upload",
    choose: "Choose…",
    openBo: "Open {name} in the BO · course {id}",
    idSoon: "ID coming soon",
    boRegion: "Course ID for your version ({badge} · {region}): {id}. Compare it with the course ID of your group.",
    idsTitle: "The video shows an example course.",
    idsText: "In your real lessons, use the course ID of your version ({region}):",
    idsNote: "🔎 Always compare it with the course ID of your group before you study a lesson.",
    videoSoon: "Video coming soon: the link will be added here.",
    quizRight: "✅ Correct! ",
    quizWrong: "❌ Not yet. Review the content above and try again.",
    wrongMark: "",
    checkAnswers: "Check my answers",
    answered: "{n}/{total} answered",
    retry: "↺ Try again",
    checkPass: "✅ {right}/{total} correct. Well done!",
    checkFail: "❌ {right}/{total} correct. You need {pct}%. Review the content above and try again.",
    checkLocked: "🔒 Complete the step above first.",
    checksHint: "Tick every line to finish the training.",
    surveyTag: "Your opinion · no wrong answer",
    lockRule: "Each step opens when you solve “Your turn” of the step before.",
    lockedNext: "Solve “Your turn” to open the next step.",
    lockedStep: "🔒 This step opens when you solve “Your turn” of the step before.",
    startLocked: "",
    finalTitle: "You’ve completed the training! 🎉",
    finalText: "Now go back to the <b>LMS platform</b> and continue with the next step.",
    close: "Close",
    videoOpen: "Open in a new tab ↗",
    zoom: "Zoom",
    devLink: "🛠 Developer",
    devAll: "Mark all done"
  },

  intro: {
    kicker: "Coding & Technology stream",
    title: "Get ready to teach Vibe Coding",
    lead: "If you’re here, you already know how the new course format works: you’ve taught it before, or you’ve just finished the EM core training. In this short training we get you ready to know everything about <b>Vibe Coding</b>, so your first lesson is a wonderful one.",
    meta: ["⏱ About 50 min, with Lesson 1 self-study", "6 steps", "5 module checks", "After the EM core training"],
    outcomes: [
      "You’ll know what the Vibe Coding mini-course is about and what it aims for",
      "You’ll be ready to teach your first lesson",
      "You’ll know exactly what to focus on to get an amazing quality score"
    ]
  },

  /* ================= THE COURSE ================= */
  courses: {
    vibe: {
      icon: "🤖", name: "Vibe Coding",
      bo: { uk: "2328", usa: "2329", apac: "2323", it: "2330", pl: "2331" },
      lessons: [
        { title: "Your First Runner with AI", meta: "60 min · 11 cards + homework",
          happens: "Here you teach your students to create their first project in Kodland Sparks, compare a bad prompt with a good one, learn the parts of a prompt and plan their own video game.",
          goal: "Turn a clear prompt into a working game, and fix the first bug with AI.",
          result: "Their own runner game (jump, obstacles, score, Game Over and Restart), published in Sparks as <b>V1</b>, that is, <b>version 1</b> of their game, with the link in the card." },
        { title: "Prompts and New Features", meta: "60 min · homework",
          happens: "You show your students how to work in small steps and what makes a prompt really good. They ask the AI for a plan and add a new mechanic, a speed that grows and a start screen.",
          goal: "Add features one prompt at a time, and test every change.",
          result: "<b>V2</b> (version 2) of the runner, with a new mechanic, a growing speed and a start screen. V1 stays in their portfolio." },
        { title: "Style, Structure and Your Hero", meta: "60 min · homework",
          happens: "Your students discover what HTML, CSS and JavaScript each do: they split the code into three tabs, change a colour by hand in CSS, restyle the game and bring in a hero they drew themselves.",
          goal: "Understand what HTML, CSS and JavaScript each do.",
          result: "<b>V3</b> (version 3): the runner in three tabs, with their own hero running in the game." },
        { title: "The World of Your Game", meta: "60 min · homework",
          happens: "Your students create the world of their game: they draw a background and obstacles, connect them to the project and test the mechanics after every change.",
          goal: "Add a game world without breaking the mechanics.",
          result: "<b>V4</b> (version 4), with their own background and picture obstacles, published in Sparks." },
        { title: "The Page of Your Game", meta: "60 min · homework",
          happens: "Time to polish and present! Your students test the game like a real player, fix bugs, try Easy and Hard, write a description with the rules, make a cover and play their classmates’ games.",
          goal: "Polish and present a finished game.",
          result: "The finished game with its own page in Sparks: a cover and a description with the rules." }
      ],
      bonus: { title: "Assemble your game", meta: "Self-study · at home",
        happens: "This is a <b>bonus lesson</b> for your students, where they bring together everything they learned in the mini-courses. It’s a <b>self-study lesson</b>, so <b>you don’t teach it</b>: students take it at home. Those who also took Pixel Art and Sound Design open their runner and add their own graphics, music and sound effects.",
        goal: "Bring three courses together in one game.",
        result: "The runner with their own graphics, music and sounds, all mechanics working, published with a description of what each course added." }
    }
  },

  steps: [
    /* ================= 1 ================= */
    { id: "vibe-meet", g: "🤖 Vibe Coding", t: "Meet the course", k: "5 min",
      bridge: "Let’s meet <b>Vibe Coding</b>: what it is about, and what every student has in their hands at the end.",
      exp: [
        { t: "html", html: "<div class=\"goal\">🏁 By the end: their own runner game, built with AI and published with its own page in Kodland Sparks.</div>" },
        { t: "facts", items: ["Ages 8–17", "5 lessons × 60 min + a bonus lesson", "No coding experience needed", "Group lessons, led by you", "Kodland Sparks Studio", "AI helper Aiko · AI mentor", "HTML · CSS · JavaScript"] },
        { t: "html", html: "<p>The Vibe Coding mini-course is designed for students aged <b>8 to 17</b> to experiment with code and AI, and build their very <b>first runner game</b>. Along the way they learn what coding with AI is really like: how to write <b>clear prompts</b>, how to add new features to a video game, and how to test it and fix bugs by talking to the AI. No syntax to memorise!</p><p>By the end, every student has a game with <b>their own style, hero and world</b>, split into <b>HTML, CSS and JavaScript</b>, and its own <b>project page in Kodland Sparks</b>.</p>" }
      ],
      ex: [
        { t: "html", html: "<p>These are examples of projects students create by the end of the course. Open them, play them, and get familiar with what a great result looks like.</p>" },
        { t: "projects", items: [
          { title: "Crystal Dash — 16-bit Runner", img: "../media/vibe-crystal-dash.jpg", href: "https://portfolio.kodland.org/DeBohpodast/cmrn729cf004mqv3fp20b1em3" },
          { title: "Game 3 Web", img: "../media/vibe-game3web.jpg", href: "https://portfolio.kodland.org/DeBohpodast/cmrn7ywpd007yqv3fvuanrprs" }
        ]}
      ],
      sub: { ex: "What your students will build" },
      you: [
        { t: "check", id: "vibe-course", title: "Module check: meet Vibe Coding",
          intro: "Four quick questions about the course. Answer all of them, then check. You need {pct}%.",
          questions: [
            { q: "Who is Vibe Coding designed for?",
              o: ["Students aged 8 to 17, with no coding experience needed",
                  "Students aged 14 to 17 who already know JavaScript",
                  "Students aged 6 to 8 who are learning to read",
                  "Only students who finished another coding course"],
              a: 0 },
            { q: "What does every student build during the course?",
              o: ["A set of pixel graphics for a game, on one page",
                  "A website about their favourite hobby",
                  "Their own runner game, built with AI",
                  "A video that explains how a runner game works"],
              a: 2 },
            { q: "How do students get the code of their game?",
              o: ["They copy it line by line from the tutor’s screen",
                  "They write clear prompts, the AI turns them into code, and they test it",
                  "They memorise the syntax first, then type the whole game",
                  "They download a ready-made game and only change its name"],
              a: 1 },
            { q: "What does the finished game look like?",
              o: ["The same game for every student, with the same hero",
                  "Only the code, shared in the chat with the tutor",
                  "A printed list of the prompts the student wrote",
                  "Their own style, hero and world, in HTML, CSS and JavaScript, with a page in Sparks"],
              a: 3 }
          ]}
      ],
      key: "One game that grows every lesson, from the first prompt to a finished game page in Sparks." },

    /* ================= 2 ================= */
    { id: "vibe-lessons", g: "🤖 Vibe Coding", t: "The course, lesson by lesson", k: "8 min",
      bridge: "Now walk through the lessons, so you always know where your students are and where they’re going.",
      exp: [
        { t: "timeline", c: "vibe" }
      ],
      you: [
        { t: "check", id: "vibe-lessons", title: "Module check: the lessons",
          intro: "Four questions about the journey of the course. Answer all of them, then check. You need {pct}%.",
          questions: [
            { q: "At the end of Lesson 1, your students publish their game as <b>V1</b>. What does V1 mean?",
              o: ["Version 1: the first working version of their own game",
                  "Visibility 1: only the tutor can see the game",
                  "Video 1: a recording of the student playing",
                  "Level 1: the easiest level of a ready-made game"],
              a: 0 },
            { q: "What do your students add to their runner in <b>Lesson 2</b>?",
              o: ["Their own drawn background and picture obstacles",
                  "A new mechanic, a growing speed and a start screen",
                  "A cover, a description and the rules of the game",
                  "Their own graphics, music and sound effects"],
              a: 1 },
            { q: "In which lesson do your students split the code into HTML, CSS and JavaScript and add a hero they drew?",
              o: ["Lesson 1", "Lesson 2", "Lesson 3", "Lesson 5"],
              a: 2 },
            { q: "What happens in <b>Lesson 5</b>?",
              o: ["Students start a brand-new game from zero",
                  "Students learn the five parts of a prompt",
                  "Students only play other students’ games",
                  "Students polish the game, make a cover and a description with the rules, and play classmates’ games"],
              a: 3 }
          ]}
      ],
      key: "Each lesson adds one piece to the same game: you always know what comes next." },

    /* ================= 3 ================= */
    { id: "vibe-tools", g: "🤖 Vibe Coding", t: "Tools and platform", k: "6 min",
      bridge: "A quick, friendly reminder of two things you already know from the EM core training.",
      exp: [
        { t: "callout", kind: "tip", e: "🎓", html: "Here we remind you how <b>Kodland Sparks</b> works and how to find the <b>lesson manuals</b> of the courses in the new format. Remember: lessons are no longer in the Wiki. Your guide is in the <b>Teacher notes</b> of each card in the BO.<br><br>Below you have two short videos. Feeling confident, and you remember how to find the content? Go straight to the module check." },
        { t: "html", html: "<p><b>Kodland Sparks tools you’ll use in Vibe Coding</b></p><p>Your students can use two kinds of AI:</p>" },
        { t: "qa", cols: 2, items: [
          ["🧑‍🏫 AI mentor", "It’s in the panel of the Studio. It <b>sees the student’s code</b> and explains errors and bugs, but it <b>doesn’t write code</b>."],
          ["🤖 AI helper Aiko", "It always opens in <b>a separate tab</b>. Aiko <b>writes code</b>, but it doesn’t see the student’s project directly, the way the AI mentor does."]
        ]},
        { t: "callout", kind: "warn", e: "🚫", html: "Other AI tools (<b>ChatGPT, Gemini</b> and others) can’t be used in this course." }
      ],
      ex: [
        { t: "video", src: "https://drive.google.com/file/d/1J5o9lLyBX-5wH3kHU5VeR70XREA_YDKr/preview", title: "Where the lesson material is and how to read it" },
        { t: "ids", cs: ["vibe"] },
        { t: "video", src: "https://drive.google.com/file/d/1u5o_igOwtIGBLedXGWH4eNktCBqx7Onf/preview", title: "How Kodland Sparks works" }
      ],
      sub: { ex: "Two short reminders" },
      you: [
        { t: "check", id: "vibe-prep", sort: true, title: "Do it, or not?",
          intro: "Which of these do you do to prepare a Vibe Coding lesson and use Kodland Sparks, and which do you never do? Sort every item, then check: you only see your score. You need {pct}%.",
          o: ["✅ I do it", "❌ I don’t do it"],
          fail: "❌ {right}/{total} correct. Review the reminders above and try again.",
          questions: [
            { q: "Check the course ID of my group before I study the lesson", a: 0 },
            { q: "Look for the lesson manual in the Wiki", a: 1 },
            { q: "Read the Teacher notes of every card in the BO, starting with card 1", a: 0 },
            { q: "Prepare slides to present the lesson", a: 1 },
            { q: "Sign in to Sparks with the test student and make an empty web project in the Studio", a: 0 },
            { q: "Give my own tutor credentials to a student who can’t sign in", a: 1 },
            { q: "Open Aiko and send one short request before the lesson", a: 0 },
            { q: "Let a student use ChatGPT when Aiko doesn’t answer", a: 1 },
            { q: "Share my screen from the lesson in the BO, to lead the group from the cards", a: 0 },
            { q: "Ask the AI mentor to write the code of the game", a: 1 }
          ]}
      ],
      key: "The lesson is in the Teacher notes in the BO, the game is built in Sparks: Aiko writes, the AI mentor explains." },

    /* ================= 4 ================= */
    { id: "vibe-teach", g: "🤖 Vibe Coding", t: "Teaching it well", k: "10 min",
      bridge: "This is how you lead a Vibe Coding lesson, and the habits that make your lessons great.",
      exp: [
        { t: "html", html: "<p><b>You lead the whole group.</b> Everybody starts each card together: first <b>you explain and show it on your screen</b>, then your students do it on their computers. During the practice you check screens and help.</p><p><b>Your lesson in four stages</b> (Lesson 1):</p>" },
        { t: "cycle", items: [
          ["1 · Start · 00–05", "Card 1. Names and mood, the goal of the day, everybody signs in to Sparks."],
          ["2 · Explain and show · 05–20", "Cards 2–5. You show each step on your screen, then the group does it."],
          ["3 · Practice · 20–50", "Cards 6–10. Your students build their own game; you check screens and help."],
          ["4 · Show and feedback · 50–60", "Card 11. Students show their games, take their coins, and you present the homework."]
        ]},
        { t: "qa", cols: 2, items: [
          ["✋ Two rules from minute 1", "Agree on them in card 1: stuck → raise your hand or write in the chat. When you ask for “<b>+ in the chat</b>”, students write + when their step works. Use it at every check point."],
          ["🎉 Celebrate the first “wow”", "At about minute 30 each student’s own game runs for the first time. Say it out loud: “Alex’s robot is running!”"],
          ["⏳ Short on time?", "At minute 46, tell the whole group to go to card 10 and publish the game as it is. Card 9 goes first."],
          ["🚫 Never cut", "The bug fix in card 8, publishing, and the homework."],
          ["💬 Feedback in the show", "<b>Name + what worked + one tip</b>: “Alex, your robot jumps very clearly. Tip: make the lasers come faster.” Never compare students."],
          ["🧯 If Aiko doesn’t answer", "Or the daily AI limit is over? The ready runner code is in the toggle of card 7: the student pastes it and goes on with the group."]
        ]},
        { t: "html", html: "<p><b>Habits you, as a future Vibe Coding tutor, should have</b></p><ul><li>When a student says “the AI broke my game”, don’t fix the code for them: ask <b>what prompt they wrote</b>, and help them make it clearer or split the task into smaller steps.</li><li>Remind your students to <b>test every change</b> before they ask for the next one: it’s the core habit of the course.</li><li><b>Show first, then let them do it.</b> Open the lesson in the BO and share your screen from it: you lead the group from the cards.</li><li>Remember: <b>Aiko writes, the AI mentor explains.</b></li></ul>" },
        { t: "keys", items: [
          ["🧱", "Don’t skip parts of the lesson", "Start, every card, the show and the homework: the structure takes your students to the result."],
          ["💬", "Give specific feedback", "Name + what worked + one tip. Never compare students."],
          ["📤", "Students submit from their platform", "They paste the link in the card and click Submit themselves."],
          ["🚀", "Get them excited for next time", "Close with one sentence about what they’ll build next lesson."]
        ]}
      ],
      ex: [
        { t: "video", src: "https://drive.google.com/file/d/1QrPlEUcj9wA8em6ieCYkoTu_R1Oo8VSo/preview", title: "A Vibe Coding lesson in action" }
      ],
      sub: { ex: "A real lesson of the course" },
      you: [
        { t: "check", id: "vibe-teach", title: "Module check: leading your lesson",
          intro: "Four situations from your own lessons. Answer all of them, then check. You need {pct}%.",
          questions: [
            { q: "You start a new card with your group. How do you lead it?",
              o: ["I let every student read the card alone and wait for questions",
                  "I explain and show it on my screen first, then the students do it while I check screens",
                  "I do the whole task myself and the students only watch",
                  "I skip the explanation so there’s more time for the practice"],
              a: 1 },
            { q: "A student writes in the chat: “The AI broke my game!” What do you do?",
              o: ["I fix the code for them so they don’t fall behind",
                  "I tell them to start a new project from the beginning",
                  "I ask what prompt they wrote and help them make it clearer",
                  "I let them ask ChatGPT for a better version"],
              a: 2 },
            { q: "How do you know that the group is ready to move on?",
              o: ["I ask for “+ in the chat” when their step works",
                  "I wait until every student finishes the whole lesson",
                  "I move on every 5 minutes, no matter what",
                  "I ask one student and move on if they’re ready"],
              a: 0 },
            { q: "In the show, Mia plays her game. What feedback do you give?",
              o: ["“Great job, everybody did well today.”",
                  "“Your game is better than Leo’s.”",
                  "“It’s fine, but there are many bugs.”",
                  "“Mia, your penguin jumps really smoothly. Tip: make the snowballs come faster.”"],
              a: 3 }
          ]}
      ],
      key: "Show first, then they do it: check screens, ask for “+ in the chat”, and give feedback with a name and one tip." },

    /* ================= 5 ================= */
    { id: "vibe-prepare", g: "🤖 Vibe Coding", t: "Prepare Lesson 1", k: "20 min",
      bridge: "You know the course. Now get ready for your first lesson: study Lesson 1 in the BO, just like you will before every lesson.",
      exp: [
        { t: "boLink", c: "vibe", sim: "https://agathiceras.github.io/BO_Simulation_EM_Courses/index.html?lang=en#/course/{id}", btn: "Open {name} in the BO · course {id}" },
        { t: "html", html: "<ol class=\"do\"><li>Open the course with the button above: the BO opens in full screen. To come back to the questions, close it with the <b>✕</b> on the right.</li><li>Open <b>Lesson 1</b> and read the Teacher notes of <b>card 1</b>: the plan of the whole lesson.</li><li>Go through every card with its Teacher notes, and answer the questions below.</li><li><b>Record yourself</b> teaching part of Lesson 1 as if your students were there: a video of about <b>5 minutes</b>. Upload it (for example to Google Drive, with access for anyone with the link) and paste the link in <b>question 6</b>.</li></ol>" }
      ],
      you: [
        { t: "check", id: "vibe-l1", title: "Module check: your Lesson 1",
          intro: "Answer while you study Lesson 1 in the BO: all the questions are about what <b>you</b> do in the first lesson. You need {pct}%.",
          fail: "❌ {right}/{total} correct. Look for the answers in Lesson 1 in the BO and try again.",
          questions: [
            { q: "In card 5 you go through the better prompt line by line with the group. Which five parts do you name?",
              o: ["Role: who the AI is · Task: what to make · Style: how it looks · Limits: what not to do · Format: what the answer looks like",
                  "Role: who plays it · Task: how hard it is · Style: which hero · Limits: how long it is · Format: which device it runs on",
                  "Idea: what game it is · Task: what to code · Style: the colours · Rules: how to win · Test: which bug to look for first",
                  "Role: who the AI is · Goal: what to learn · Design: the music · Limits: how many lines · Format: which language to use"],
              a: 0 },
            { q: "In card 8 you show how to fix a bug with Aiko. Which request do you fill in with the group?",
              o: ["<code class=\"tpl\">My runner game has a bug.<br>I did: [what you did]<br>I want: [a new feature]<br>What I see: [what is on the screen]<br>Fix all you can and change what you need. Send only the new part.<br>Here is my code:</code>",
                  "<code class=\"tpl\">My runner game has a bug.<br>I did: [what you did]<br>I expected: [what should happen]<br>What happened: [what really happened]<br>Fix only this bug. Don’t change anything else. Send the full code.<br>Here is my code:</code>",
                  "<code class=\"tpl\">My runner game is broken.<br>The problem: [what is wrong]<br>The cause: [which line is wrong]<br>What I tried: [what you changed]<br>Rewrite the whole game in a new style. Send the full code.<br>Here is my code:</code>",
                  "<code class=\"tpl\">Fix my runner game, please.<br>What I like: [what works well]<br>What I hate: [what doesn’t work]<br>What I want: [how it should look]<br>Add two new features too. Change anything you want.<br>Here is my code:</code>"],
              a: 1 },
            { q: "It’s minute 46 and some students are still working on their game. What do you tell the group?",
              o: ["Keep working until the game is perfect, we’ll publish next lesson",
                  "Skip publishing and do it as homework",
                  "Go to card 10 and publish your game as it is",
                  "Start card 9 together, then publish if there’s time"],
              a: 2 },
            { q: "A student’s Aiko doesn’t answer, or the daily AI limit is over. What do you do?",
              o: ["The student pastes the ready runner code from the toggle of card 7 and goes on with the group",
                  "The student asks ChatGPT to write the code of the game",
                  "I write the whole game for the student in the chat",
                  "The student skips to the homework and plays other games"],
              a: 0 },
            { q: "In card 10 you show how to publish V1. What do you show the group?",
              o: ["Save the project in the Studio: the tutor sees it there",
                  "Publish with Visibility “Only me”, then send the code in the chat",
                  "Take a screenshot of the game and paste it into the card",
                  "Publish with the name and V1, Visibility stays Public, then copy the link into the card and click Submit"],
              a: 3 },
            { q: "🎥 Paste the link to your 5-minute video teaching part of Lesson 1.", input: true, ph: "https://drive.google.com/…", sample: "https://drive.google.com/… (the tutor’s video link)" }
          ]}
      ],
      key: "You don’t need to remember everything: you need to know <b>where it is</b> in the Teacher notes." },

    /* ================= 6 ================= */
    { id: "quality", t: "Your quality checklist", k: "2 min",
      bridge: "Last step! Keep this checklist for every lesson: it’s what keeps the quality of your lessons high.",
      exp: [
        { t: "html", html: "<p>Before <b>every</b> lesson, not only Lesson 1, follow the same routine. Tick each line when it’s true for you.</p>" }
      ],
      you: [
        { t: "checks", items: [
          "📚 I study every lesson in the BO before I teach it: card 1 first, then the Teacher notes of every card",
          "🔎 I check that the course ID is the one of my group",
          "🤖 Before the lesson I sign in to Sparks with the test student, make an empty project and send one request to Aiko",
          "🖥 I share my screen from the lesson in the BO and lead the group card by card: I show first, then they do it",
          "✋ During the practice I check screens and ask for “+ in the chat” at every check point",
          "🚫 I never cut the bug fix, publishing or the homework",
          "💬 In the show: name + what worked + one tip, never comparing students",
          "📤 Every student pastes the link in the card and clicks Submit"
        ]}
      ],
      key: "Same routine, every lesson: that’s how the quality stays high." }
  ],

  end: {
    title: "Training complete. You’re ready! 🎉",
    lead: "You know Vibe Coding lesson by lesson, and Lesson 1 is studied. Before every next lesson: the course ID, card 1, every card, and Sparks ready with the test student."
  }
};
