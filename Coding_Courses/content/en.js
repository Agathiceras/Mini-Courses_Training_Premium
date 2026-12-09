/* =====================================================================
   MINI-COURSES TRAINING · CODING & TECHNOLOGY — CONTENT (English · UK / USA / APAC)
   Engine: ../../assets/engine.js · real lesson material: ../../assets/lessons-vibe.js
   - Translate ONLY the text inside quotes. Keep keys, ids, {placeholders}, links,
     file names, HTML tags and the numbers after  a:  (0 = first option).
   - Quizzes and checks: a wrong answer is only marked wrong; the right answer is never shown.
   - Each step has three parts: exp (Explanation) · ex (Example) · you (Your turn).
     Each step opens only when "Your turn" of the step before is solved.
   - ?region=uk|usa|apac only changes the BO course IDs (courses.<id>.bo).
   ===================================================================== */
window.EM2 = {
  id: "mini-courses-coding",          // LMS training id
  lang: "en",
  title: "Coding & Technology Mini-courses",
  chip: "Tutor training · Mini-courses",
  footer: "kodland · Mini-courses training · Coding & Technology",
  passPct: 75,

  regions: {
    uk:   { badge: "UK", name: "United Kingdom" },
    usa:  { badge: "US", name: "United States" },
    apac: { badge: "APAC", name: "Asia-Pacific" }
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
    outcomesTitle: "By the end you will:",
    secs: {
      exp: ["💡", "Explanation", "What you need to know"],
      ex:  ["👀", "Example", "See it in the real lesson"],
      you: ["✍️", "Your turn", "Try it yourself"]
    },
    regionLine: "{badge} · {name}",
    changeVersion: "Change version",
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
    openProject: "Open the project",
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
    quizWrong: "❌ Incorrect. Review the content above and try again.",
    wrongMark: "❌ Incorrect",
    checkAnswers: "Check my answers",
    answered: "{n}/{total} answered",
    retry: "↺ Try again",
    checkPass: "✅ {right}/{total} correct. Well done!",
    checkFail: "❌ {right}/{total} correct. Review the content above and try again.",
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
    lead: "You already know how a lesson in the BO works and how Kodland Sparks works: you learned it in the EM core training. Here you get to know the <b>Vibe Coding</b> mini-course lesson by lesson, see its real lesson material, and prepare Lesson 1 directly in the BO.",
    meta: ["⏱ About 60 min, with Lesson 1 self-study", "6 steps", "2 module checks", "After the EM core training"],
    outcomes: [
      "Know what students build in Vibe Coding and their final project",
      "Know every lesson: what happens, its goal and what students leave with",
      "Remember where the lesson material is and how students use Kodland Sparks",
      "Know how a parallel Vibe Coding lesson is led",
      "Have Lesson 1 studied in the BO, and a checklist to keep the quality of every lesson"
    ]
  },

  /* ================= THE COURSE ================= */
  courses: {
    vibe: {
      icon: "🤖", name: "Vibe Coding",
      bo: { uk: "2149", usa: "2192", apac: "" /* APAC: ID pending */ },
      lessons: [
        { title: "Your First Runner with AI", meta: "60 min · 11 cards + homework",
          happens: "Students open an empty web project in the Studio, compare a bad and a good prompt, learn the five parts of a prompt and plan their game. Aiko writes the runner, the student tests it, fixes one bug with AI and publishes V1.",
          goal: "Turn a clear prompt into a working game — and fix the first bug with AI.",
          result: "Their own runner (jump, obstacles, score, Game Over and Restart), published in Sparks as V1, with the link in the card." },
        { title: "Prompts and New Features", meta: "60 min · 11 cards + homework",
          happens: "Students learn to work in small steps and the five rules of a good prompt, ask Aiko for a plan and add a new mechanic, a speed that grows and a start screen.",
          goal: "Add features one prompt at a time, and test every change.",
          result: "Runner V2 with a new mechanic, growing speed and an interface, published as a new project (V1 stays in the portfolio)." },
        { title: "Style, Structure and Your Hero", meta: "60 min · 10 cards + homework",
          happens: "Students split the code into HTML, CSS and JavaScript tabs, change a colour by hand in CSS, restyle the game with Aiko and replace the square with their own drawn hero.",
          goal: "Understand what HTML, CSS and JavaScript each do.",
          result: "Runner V3 in three tabs, with their own hero.png running in the game." },
        { title: "The World of Your Game", meta: "60 min · 11 cards + homework",
          happens: "Students draw a background and obstacle pictures, connect them to the project and test the mechanics after each change.",
          goal: "Add a game world without breaking the mechanics.",
          result: "Runner V4 with their own background and picture obstacles, published in Sparks." },
        { title: "The Page of Your Game", meta: "60 min · 11 cards + homework",
          happens: "Students run a player’s test, fix up to two bugs, test Easy and Hard, write a description with rules, make a cover and play other students’ games.",
          goal: "Polish and present a finished game.",
          result: "The final game with its own page in Sparks: a cover, a description with rules, visible to friends or public." }
      ],
      bonus: { title: "Assemble your game", meta: "60 min · 11 cards + homework",
        happens: "For students who took Vibe Coding, Pixel Art and Sound Design: they open their runner and put in their own graphics, music and sound effects.",
        goal: "Bring three courses together in one game.",
        result: "The runner with their own graphics, music and sounds, all mechanics working, published with a description of which course gave what." }
    }
  },

  steps: [
    /* ================= 1 ================= */
    { id: "vibe-meet", g: "🤖 Vibe Coding", t: "Meet the course", k: "6 min",
      bridge: "Let’s meet <b>Vibe Coding</b>: what it is about, and what every student has at the end.",
      exp: [
        { t: "html", html: "<div class=\"goal\">🏁 By the end: their own runner game, built with AI and published on a project page in Kodland Sparks.</div>" },
        { t: "facts", items: ["5 × 60 min + bonus", "Beginner — no coding experience", "Parallel lessons", "Studio in Kodland Sparks", "AI helper Aiko · AI mentor", "HTML · CSS · JavaScript"] },
        { t: "html", html: "<p>Students build their <b>first runner game with AI</b> and learn how coding with AI works. They learn to write <b>clear prompts</b> that the AI turns into code, and they add new features to the game.</p><p>There is <b>no need to learn syntax</b>: students test the result, describe the bug and ask the AI to fix it. Everything happens in the <b>Studio of Kodland Sparks</b>. By the end, each student has a game with their own style, hero and world, split into <b>HTML, CSS and JavaScript</b>, and a project page in Sparks.</p><p><b>By the end of the course, students can:</b></p><ul><li>Write clear prompts and split a big task into small ones.</li><li>Build a working browser game with AI: jump, obstacles, score, Game Over and Restart.</li><li>Find bugs and fix them by talking to the AI.</li><li>Understand what HTML, CSS and JavaScript do.</li><li>Publish the game and build a project page in Sparks.</li></ul>" }
      ],
      ex: [
        { t: "html", html: "<p><b>What students make:</b> one big project that grows every lesson — <b>their own runner game</b>. It is published as a new version after each lesson (V1, V2, V3, V4), gets <b>their own hero and game world</b>, and ends as <b>a finished game with its own page in Sparks</b>. In the bonus lesson, students who also took Pixel Art and Sound Design put <b>their own graphics and sounds</b> into the same game.</p><p><b>Real student projects</b> — open them to see what your students can reach:</p>" },
        { t: "projects", items: [
          { title: "Crystal Dash — 16-bit Runner", desc: "A retro runner with coins, obstacles, difficulty levels and new worlds to unlock.", href: "https://portfolio.kodland.org/DeBohpodast/cmrn729cf004mqv3fp20b1em3" },
          { title: "Game 3 Web", desc: "A runner built around clear menus, that can even switch between languages.", href: "https://portfolio.kodland.org/DeBohpodast/cmrn7ywpd007yqv3fvuanrprs" }
        ]}
      ],
      sub: { ex: "What students make" },
      you: [
        { t: "check", id: "vibe-course", title: "Module check: the course and its final project",
          intro: "Five questions about the course and what students make. You need {pct}%.",
          questions: [
            { q: "What is the final project of Vibe Coding?",
              o: ["A set of pixel graphics for a game, on one page",
                  "Their own runner game, with a page in Sparks",
                  "A website about the student’s favourite hobby",
                  "A video that explains how a runner game works"],
              a: 1 },
            { q: "Who writes the code of the game?",
              o: ["The student, line by line, after learning the syntax",
                  "The tutor, who shares the code in the chat",
                  "The AI, from the student’s prompts; the student tests it",
                  "Nobody: students only change a ready-made game"],
              a: 2 },
            { q: "How does the runner grow during the course?",
              o: ["A new version after each lesson: V1, V2, V3, V4",
                  "Students start a new game in every lesson",
                  "It stays the same: only the music changes",
                  "It is only built in the last two lessons"],
              a: 0 },
            { q: "What is on the page of the final game in Sparks?",
              o: ["Only the code, for the tutor to check it",
                  "A video of the student playing the game",
                  "The prompts the student wrote in class",
                  "A cover and a description with the rules"],
              a: 3 },
            { q: "What do students add in the bonus lesson “Assemble your game”?",
              o: ["Their own graphics and sounds from the other courses",
                  "A second game, built from zero with the AI",
                  "A multiplayer mode to play with friends",
                  "A final exam about HTML, CSS and JavaScript"],
              a: 0 }
          ]}
      ],
      key: "One game that grows every lesson, from V1 to a finished game page in Sparks." },

    /* ================= 2 ================= */
    { id: "vibe-lessons", g: "🤖 Vibe Coding", t: "The course, lesson by lesson", k: "12 min",
      bridge: "Now walk through the lessons, so you always know where your students are and where they are going.",
      exp: [
        { t: "timeline", c: "vibe" }
      ],
      ex: [
        { t: "html", html: "<p>This is the <b>real material</b> of every lesson, as it is in the BO. Choose a lesson, move card by card with ‹ ›, and switch between <b>your view</b> (with the Teacher notes) and <b>the student’s view</b>.</p>" },
        { t: "lessons", c: "vibe", cap: "Card 1 of every lesson has the notes for the whole lesson: the main result, the lesson route, “Short on time” and “If the tech fails”." }
      ],
      sub: { ex: "The real material of every lesson" },
      you: [
        { t: "quiz", qs: [
          { q: "What does each student have at the end of <b>Lesson 1</b>?",
            o: ["A runner split into HTML, CSS and JavaScript tabs",
                "A working runner game, published in Sparks as V1",
                "A finished game page with a cover and its rules",
                "A runner with their own background and obstacles"],
            a: 1, why: "A runner that works (jump, obstacles, score, Game Over, Restart), one bug fixed with AI, published as V1." },
          { q: "What do students add to their runner in <b>Lesson 2</b>?",
            o: ["A new mechanic, growing speed and a start screen",
                "Their own drawn background and picture obstacles",
                "A cover, a description and the rules of the game",
                "Their own graphics, music and sound effects too"],
            a: 0, why: "V2 is published as a new project; V1 stays in the portfolio." },
          { q: "In which lesson do students split the code into HTML, CSS and JavaScript?",
            o: ["Lesson 1, before the first prompt to the AI helper",
                "Lesson 2, together with the new start screen",
                "Lesson 3, together with their own drawn hero",
                "Lesson 5, while preparing the final game page"],
            a: 2, why: "“Style, Structure and Your Hero”: three tabs, a colour changed by hand in CSS and their own hero.png." },
          { q: "What is the goal of <b>Lesson 4</b>, “The World of Your Game”?",
            o: ["Add a game world without breaking the mechanics",
                "Write the rules of the game on its Sparks page",
                "Learn the five parts of a good prompt for the AI",
                "Play and review the games of other students"],
            a: 0, why: "A background and picture obstacles, and the mechanics tested after each change." }
        ]}
      ],
      key: "Each lesson adds one piece to the same game: you always know what comes next." },

    /* ================= 3 ================= */
    { id: "vibe-tools", g: "🤖 Vibe Coding", t: "Tools and platform", k: "8 min",
      bridge: "You learned both tools in the EM core training. Here is a short reminder, with the videos, before you teach Vibe Coding.",
      exp: [
        { t: "callout", kind: "tip", e: "🎓", html: "<b>Already covered in the EM core training.</b> The lesson material lives in the BO, and students create in Kodland Sparks. This is only a quick reminder: watch the videos again if you don’t remember how to get in." },
        { t: "qa", cols: 2, items: [
          ["📚 The lesson manual is in the BO", "No Wiki and no slides. Open the course of your group in the BO, then the lesson: its cards <b>are</b> the lesson. Your guide is in the <b>Teacher notes</b> of each card, and card 1 has the notes for the whole lesson. Always check the <b>course ID</b> of your group."],
          ["⚡ Students build in Kodland Sparks", "The game is made in the <b>Studio</b>, in a <b>Web page — JavaScript</b> project. Students sign in with <b>Sign in with Kodland</b>; you use your own tutor credentials. Publishing is <b>not</b> handing in: the link goes in the card, then <b>Submit</b>."]
        ]},
        { t: "html", html: "<p><b>Only in Vibe Coding:</b></p><ul><li><b>Two kinds of AI.</b> The <b>AI helper Aiko</b> is a separate tab: it writes code but doesn’t see the project, so the student copies the code into the request and pastes the answer back. The <b>AI mentor</b> is the panel in the Studio: it sees the code and explains where the error is, but doesn’t write it.</li><li><b>No outside AI</b> (ChatGPT, Gemini and others) in this course.</li><li>A student has <b>3 Studio slots</b> for all programs, plus the Draft. The runner lives in one slot for the whole course. Never clear a slot with a work that is not published.</li></ul>" }
      ],
      ex: [
        { t: "video", src: "https://drive.google.com/file/d/1J5o9lLyBX-5wH3kHU5VeR70XREA_YDKr/preview", title: "Where the lesson material is and how to read it" },
        { t: "ids", cs: ["vibe"] },
        { t: "video", src: "https://drive.google.com/file/d/1u5o_igOwtIGBLedXGWH4eNktCBqx7Onf/preview", title: "How Kodland Sparks works" }
      ],
      sub: { ex: "Two short reminders" },
      you: [
        { t: "check", id: "vibe-prep", sort: true, title: "To do, or not to do?",
          intro: "Which of these do you do to prepare a Vibe Coding lesson and to use Kodland Sparks, and which do you never do? Sort every item, then check: you see the result at the end. You need {pct}%.",
          o: ["✅ I do it", "❌ I don’t do it"],
          fail: "❌ {right}/{total} correct. Review the reminders above and try again.",
          questions: [
            { q: "Check the course ID of my group before I study the lesson", a: 0 },
            { q: "Look for the lesson manual in the Wiki", a: 1 },
            { q: "Read card 1 and the Teacher notes of every card in the BO", a: 0 },
            { q: "Prepare slides to present the lesson", a: 1 },
            { q: "Sign in to Sparks with the test student and make an empty Web page — JavaScript project", a: 0 },
            { q: "Give my own tutor credentials to a student who can’t sign in", a: 1 },
            { q: "Open Aiko and send one short request before the lesson", a: 0 },
            { q: "Let a student use ChatGPT when Aiko doesn’t answer", a: 1 },
            { q: "Remind students: publish, paste the link in the card, Submit", a: 0 },
            { q: "Clear a student’s slot that has a work that is not published", a: 1 }
          ]}
      ],
      key: "The lesson is in the BO, the game is built in Sparks — and publishing is not handing in." },

    /* ================= 4 ================= */
    { id: "vibe-teach", g: "🤖 Vibe Coding", t: "Teaching it well", k: "8 min",
      bridge: "Vibe Coding lessons are <b>parallel</b>. Here is how you lead one, and the habits that make the difference.",
      exp: [
        { t: "html", html: "<p><b>A parallel lesson.</b> You work with several students at once, and they don’t see each other. For the student, it is a self-paced lesson with you: the cards guide the work, and you come to them.</p>" },
        { t: "qa", cols: 2, items: [
          ["⏱ Up to 5 minutes with you", "Hello, the goal, the student signs in to Sparks. Give each student <b>a clock time</b>: their start + 44 minutes. At that time the student goes to the never-cut cards and to card 10 with the game as it is."],
          ["🧒 The student alone", "The cards take the student from the empty project to the published V1. There are no checkpoints where the student waits for you: they check their work with check lists, short tests and the game itself."],
          ["📞 A call comes first", "A student called you: go as soon as you are free. Several need you at once? A call first, then the student who waited longest."],
          ["👀 Visit every ~10 minutes", "Even if nobody called: look at the screen, say their name, give <b>one specific piece of praise</b>."],
          ["🚫 Never cut", "The bug fix in card 8, publishing and the homework. When time runs out, card 9 goes first."],
          ["🏁 The last 5 minutes with you", "The show: play the game with the student. Feedback: <b>name + what worked + one tip</b>. Don’t compare with other students. Then the coins and the homework."]
        ]},
        { t: "html", html: "<p><b>Habits of a Vibe Coding tutor</b></p><ul><li>When a student says “the AI broke the game”, don’t fix the code for them: ask <b>what prompt they wrote</b>, and help them make it clearer or split the task into smaller steps.</li><li>Remind them to <b>test every change</b> before asking for the next one — it is the core habit of the course.</li><li><b>Aiko writes, the AI mentor explains.</b> Aiko doesn’t answer, or the daily AI limit is over? The ready runner code is in a toggle of card 7.</li></ul>" },
        { t: "keys", items: [
          ["🧱", "Don’t skip parts of the lesson", "Opening, every card, closing and homework: the structure takes students to the result."],
          ["💬", "Give specific feedback", "Name + what worked + one tip. Never compare students."],
          ["📤", "Students submit from their platform", "They do the activities and click Submit themselves."],
          ["🚀", "Get them excited for next time", "Close with one sentence about what they’ll build next lesson."]
        ]}
      ],
      ex: [
        { t: "soon", title: "A Vibe Coding lesson in action" }
      ],
      sub: { ex: "A real lesson of the course" },
      you: [
        { t: "quiz", qs: [
          { q: "You are about to visit Ana when Leo calls you. What do you do?",
            o: ["Visit Ana first: the visit was planned",
                "Go to Leo: a call comes before a visit",
                "Tell Leo to wait until the closing"],
            a: 1, why: "A call comes before a visit. Then the student who waited longest." },
          { q: "A student says: “The AI broke the game!” What do you do?",
            o: ["Fix the code for them so they don’t fall behind",
                "Ask what prompt they wrote and help make it clearer",
                "Tell them to start a new project from the beginning"],
            a: 1, why: "The course teaches clear prompts and small steps, not syntax." },
          { q: "It is the student’s clock time and the game isn’t finished. What happens?",
            o: ["They go to the never-cut cards and publish what they have",
                "They stay on the card until the game is perfect",
                "They skip publishing and do it as homework"],
            a: 0, why: "Never cut: the bug fix, publishing and the homework." }
        ]}
      ],
      key: "Calls first, a visit every 10 minutes, and feedback with a name and one tip." },

    /* ================= 5 ================= */
    { id: "vibe-prepare", g: "🤖 Vibe Coding", t: "Prepare Lesson 1", k: "20 min",
      bridge: "You know the course. Now study Lesson 1 in the real BO, exactly as you will before every lesson.",
      exp: [
        { t: "boLink", c: "vibe" },
        { t: "html", html: "<ol class=\"do\"><li>Open the course in the BO, with the button above.</li><li>Open <b>Lesson 1</b> and read <b>card 1</b>: the plan of the whole lesson.</li><li>Go through every card with its Teacher notes.</li><li>Sign in to Sparks with the test student and do the main task once, as a student would.</li></ol>" }
      ],
      you: [
        { t: "check", id: "vibe-l1", title: "Module check: Lesson 1",
          intro: "Answer while you read Lesson 1 in the BO: all the questions are about the <b>first lesson</b>. You need {pct}%.",
          fail: "❌ {right}/{total} correct. Look for the answers in Lesson 1 in the BO and try again.",
          questions: [
            { q: "Which AI writes the code of the game for the student?",
              o: ["The AI mentor panel inside the Studio", "The AI helper Aiko, in a separate tab", "ChatGPT, opened in a new browser tab", "The tutor, pasting it in the HTML tab"],
              a: 1 },
            { q: "Which are the five parts of a good prompt, and what does each one say?",
              o: ["Role: who the AI is · Task: what to make · Style: how it looks · Limits: what not to do · Format: what the answer looks like",
                  "Role: who plays it · Task: how hard it is · Style: which hero · Limits: how long it is · Format: which device it runs on",
                  "Idea: what game it is · Task: what to code · Style: the colours · Rules: how to win · Test: which bug to look for first",
                  "Role: who the AI is · Goal: what to learn · Design: the music · Limits: how many lines · Format: which language to use"],
              a: 0 },
            { q: "The game has a bug. Which request does the student send to Aiko?",
              o: ["<code class=\"tpl\">My runner game has a bug.<br>I did: [what you did]<br>I want: [a new feature]<br>What I see: [what is on the screen]<br>Fix all you can and change what you need. Send only the new part.<br>Here is my code:</code>",
                  "<code class=\"tpl\">My runner game has a bug.<br>I did: [what you did]<br>I expected: [what should happen]<br>What happened: [what really happened]<br>Fix only this bug. Don’t change anything else. Send the full code.<br>Here is my code:</code>",
                  "<code class=\"tpl\">My runner game is broken.<br>The problem: [what is wrong]<br>The cause: [which line is wrong]<br>What I tried: [what you changed]<br>Rewrite the whole game in a new style. Send the full code.<br>Here is my code:</code>",
                  "<code class=\"tpl\">Fix my runner game, please.<br>What I like: [what works well]<br>What I hate: [what doesn’t work]<br>What I want: [how it should look]<br>Add two new features too. Change anything you want.<br>Here is my code:</code>"],
              a: 1 },
            { q: "Which visibility does the student choose when publishing V1?",
              o: ["Public, so the game goes to the main feed", "Friends only, so classmates can play it", "Only me, as Sparks picks Public first", "Private link, shared only with the tutor"],
              a: 2 },
            { q: "Aiko doesn’t answer, or the daily AI limit is over. What does the student do?",
              o: ["Asks ChatGPT to write the code of the game", "Pastes the ready runner code from a toggle", "Waits for the tutor to write the whole game", "Skips to the homework and plays other games"],
              a: 1 }
          ]}
      ],
      key: "You don’t need to remember everything: you need to know <b>where it is</b> in the notes." },

    /* ================= 6 ================= */
    { id: "quality", t: "Your quality checklist", k: "2 min",
      bridge: "Last step! Keep this checklist for every lesson: it is what keeps the quality of your lessons high.",
      exp: [
        { t: "html", html: "<p>Before <b>every</b> lesson, not only Lesson 1, do the same routine: the course ID, card 1, every card, the main task yourself. Tick each line when it is true for you.</p>" }
      ],
      you: [
        { t: "checks", items: [
          "📚 I study every lesson in the BO before I teach it: card 1 first, then the Teacher notes of every card",
          "🔎 I check that the course ID is the one of my group",
          "🤖 I do the main task myself once, in Sparks, with the test student",
          "⏰ In the opening I give each student their clock time",
          "📞 I answer calls first and visit every student about every 10 minutes",
          "🚫 I never cut the bug fix, publishing or the homework",
          "💬 In the closing: name + what worked + one tip, never comparing students",
          "📤 Every student pastes the link in the card and clicks Submit"
        ]}
      ],
      key: "Same routine, every lesson: that is how the quality stays high." }
  ],

  end: {
    title: "Training complete. You’re ready! 🎉",
    lead: "You know Vibe Coding lesson by lesson, and Lesson 1 is studied. Before every next lesson: the course ID, card 1, every card, the main task yourself."
  }
};
