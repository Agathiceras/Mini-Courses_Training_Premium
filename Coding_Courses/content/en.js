/* =====================================================================
   MINI-COURSES TRAINING · CODING & TECHNOLOGY — CONTENT FILE (English · UK + USA)
   ---------------------------------------------------------------------
   All the texts of this training. The engine is ../../assets/mt-engine.js
   - Translate ONLY the text inside quotes. Keep key names, ids, {placeholders},
     HTML tags, emojis, links, file names and the numbers after  a:
     (index of the right answer, 0 = first).
   - Inside the texts, never use straight quotes or apostrophes: use ’ “ ” instead.
   - VIDEOS: m2.videos[].url (Google Drive /preview links). Empty = “Video coming soon”.
   ===================================================================== */
window.MT = {

  lang: "en",
  track: "coding",
  passPct: 75,

  regions: {
    uk:  { badge: "UK", name: "United Kingdom" },
    usa: { badge: "US", name: "United States" },
    apac: { badge: "APAC", name: "Asia-Pacific" }
  },

  ui: {
    pageTitle: "Coding & Technology Mini-courses",
    logoSub: "Coding & Technology Mini-courses",
    footer: "kodland · Mini-courses training · Coding & Technology",
    kicker: "💻 Tutor training · Mini-courses",
    heroTitle: "Get ready for the <span class=\"hl\">Vibe Coding</span> mini-course",
    lead: "A short, practical training for your first lessons of <b>Vibe Coding</b>. Two modules — go through them in order.",
    regionLine: "Version: {badge} · {region}",
    changeVersion: "Change version",
    navDone: "{done}/{total} modules",
    navModules: "← Modules",
    navBackModule: "← Back to the module",
    progLabel: "modules completed",
    progAllDone: "All modules completed 🎉",
    moduleN: "Module {n}",
    eyebrow: "Module {n} of {total}",
    badgeStart: "Start →",
    badgeDone: "✓ Done",
    goModule: "Go to Module {n} →",
    ctaQuizTitle: "Module check",
    ctaQuizText: "{n} questions about the course, one at a time. You need {pct}% to pass, and you can try again as many times as you want.",
    lastScore: "Your last result: {pct}%",
    startCheck: "Start the module check →",
    retake: "↺ Take the check again",
    ctaCheckTitle: "Complete the module check",
    ctaCheckText: "Answer the Lesson 1 questions above to complete the training. You need {pct}%.",
    qmeta: "📝 Module 1 · Question {i} of {total}",
    nextQuestion: "Next question →",
    seeResult: "See my result →",
    fbRight: "<b>✅ Correct!</b> ",
    fbWrong: "<b>❌ Not quite.</b> Review the module to find the right answer.",
    passedTitle: "Module 1 passed!",
    failTitle: "Almost there!",
    scoreLine: "{score} of {n} correct.",
    nextUnlocked: "Next: <b>{title}</b>.",
    failText: "Review the course and try again.",
    reviewModule: "Review the module",
    flipHint: "Tap to flip",
    videoSoon: "Video coming soon",
    videoSoonHint: "The link will be added here.",
    idsTitle: "⚠️ The video shows an <u>example</u> course",
    idsText: "In your real lessons, this is the course ID you’ll use ({region}):",
    idsNote: "🔎 Remember to <b>compare it with the ID of your groups</b> before you study a lesson.",
    openBo: "Open course {id} in the BO ↗",
    idSoon: "ID coming soon",
    quiz: {
      check: "Check my answers",
      retry: "↺ Try again",
      answered: "{n}/{total} answered",
      pass: "✅ {right}/{total} correct ({pct}%). Well done!",
      fail: "❌ {right}/{total} correct ({pct}%). Look for the answers in Lesson 1 and try again.",
      wrong: "❌ Incorrect. Look for it in Lesson 1."
    },
    final: {
      title: "You’ve completed the training!",
      close: "Close",
      text: "<p>You’re ready for your first Vibe Coding lessons. 💙</p><p>Now go back to the <b>LMS platform</b> to finish the training: complete the <b>short final test</b> that appears below the training.</p>"
    },
    course: {
      timeline: "🗓️ The course, lesson by lesson",
      timelineHint: "Tap a lesson on the line to see what happens in it.",
      lessonN: "Lesson {n}",
      bonus: "Bonus lesson",
      happens: "What happens",
      goal: "Lesson goal",
      result: "Each student leaves with",
      prevLesson: "Previous lesson",
      nextLesson: "Next lesson",
      endText: "That’s {name}.",
      next: "Next course: {name} →",
      toCheck: "Go to the module check →"
    }
  },

  /* The modules: id (don’t change), emoji, colour, title, card text (home) and goal (top of the module page) */
  modules: [
    { id: "m1", e: "💻", color: "#3E7BFA", time: "⏱ 8 min of reading + the test", title: "Meet the Vibe Coding mini-course",
      desc: "What mini-courses are and what happens in each lesson of Vibe Coding.",
      obj: "🎯 <b>Goal:</b> know the course lesson by lesson: what happens, the goal and what each student achieves." },
    { id: "m2", e: "🌟", color: "#C4F046", time: "⏱ 1 hour, including first lesson self-study", title: "How to deliver an amazing lesson",
      desc: "Study the material, know Kodland Sparks, watch an excellent lesson and check that you know Lesson 1.",
      obj: "🎯 <b>Goal:</b> an amazing lesson starts before the lesson. Learn where the material is, how the platform works and what makes the difference." }
  ],

  /* ================= MODULE 1 ================= */
  m1: {
    whatTitle: "What are mini-courses?",
    whatIntro: "<b>Mini-courses</b> give students the chance to explore different subjects through <b>shorter, topic-focused courses</b>, instead of committing to one long educational programme. Flip the cards:",
    cards: [
      ["⏱️", "Shorter", "Each course is short and focused on one topic, so students reach a finished, real project quickly."],
      ["🧭", "Explore", "Students can try different subjects — coding, music, pixel art — and discover what they enjoy most."],
      ["🧩", "Connected", "Some courses work together: the runner game students build in Vibe Coding can get the graphics they draw in Pixel Art and the sounds they make in Sound Design."]
    ],
    leadIn: "Next, we’ll introduce you to the <span>short coding course</span> students can take:",
    coursesTitle: "The course",
    coursesIntro: "Follow the timeline of the course: what happens in every lesson, its goal and what each student achieves.",

    check: {
      questions: [
        { tag: "Vibe Coding", q: "What does each student have at the end of <b>Lesson 1</b>?",
          o: ["A runner split into HTML, CSS and JavaScript tabs",
              "A working runner game, published in Sparks as V1",
              "A finished game page with a cover and its rules",
              "A runner with their own background and obstacles"],
          a: 1, why: "Lesson 1: a runner that works (jump, obstacles, score, Game Over, Restart), one bug fixed with AI, published as V1." },
        { tag: "Vibe Coding", q: "In which lesson do students split the code into HTML, CSS and JavaScript?",
          o: ["Lesson 1, before the first prompt to the AI helper",
              "Lesson 2, together with the new start screen",
              "Lesson 3, together with their own drawn hero",
              "Lesson 5, while preparing the final game page"],
          a: 2, why: "Lesson 3 “Style, Structure and Your Hero”: three tabs, a colour changed by hand in CSS and their own hero.png in the game." },
        { tag: "Vibe Coding", q: "What do students add to their runner in <b>Lesson 2</b>?",
          o: ["A new mechanic, growing speed and a start screen",
              "Their own drawn background and picture obstacles",
              "A cover, a description and the rules of the game",
              "Their own graphics, music and sound effects too"],
          a: 0, why: "Lesson 2 “Prompts and New Features”: one new mechanic, a speed that grows and an interface — V2 is published as a new project." },
        { tag: "Vibe Coding", q: "What is the bonus lesson “Assemble your game” for?",
          o: ["Repeating the favourite lesson of the whole course",
              "A final exam that students must pass to finish",
              "Playing and rating the games of other students",
              "Adding their own graphics and sounds to the game"],
          a: 3, why: "For students who also took Pixel Art and Sound Design: their own graphics, music and sounds go into their runner." }
      ]
    }
  },

  /* ================= MODULE 2 ================= */
  m2: {
    videos: [
      { icon: "📚", section: "Study the material before the lesson",
        title: "Where the lesson material is and how to read it",
        text: "Before every lesson, study it in the BO: open the course, go to the lesson’s assignments and read the <b>Teacher notes</b> of every card. This video shows you the whole path.",
        list: ["The course in the BO and its ID.", "The lesson’s cards (assignments): they are the lesson content.", "The Teacher notes inside each card — only you see them. The first card has the notes for the whole lesson."],
        showIds: true,
        url: "https://drive.google.com/file/d/1J5o9lLyBX-5wH3kHU5VeR70XREA_YDKr/preview" },
      { icon: "⚡", section: "Know Kodland Sparks",
        title: "How Kodland Sparks works",
        text: "To deliver an excellent lesson you need to know <b>Kodland Sparks</b>: the platform where students build in the Studio, talk to the AI helpers, publish their work and build their project page. In this short video you’ll learn how to use it.",
        url: "https://drive.google.com/file/d/1u5o_igOwtIGBLedXGWH4eNktCBqx7Onf/preview" },
      { icon: "🌟", section: "An excellent lesson in action",
        title: "Watch an excellent lesson",
        text: "To deliver an excellent lesson, watch one. Here you’ll see everything from this training in action: the structure of the lesson, the questions, the feedback and the activities on the platform.",
        /* [title, Google Drive /preview link] */
        note: "⏩ You don’t need to watch the whole lesson: review the parts that help you understand its <b>structure</b> — the opening, an activity, the closing.",
        examples: [["🤖 A Vibe Coding lesson", ""]] }
    ],
    /* Interactive activities (short), shown inside “Study the material before the lesson” */
    activities: {
      title: "🧩 The interactive activities of the cards",
      intro: "Each student works in <b>their own copy</b> of every card. Some activities save the result on their own; others reach you only when the student clicks <b>Submit</b>.",
      auto: { title: "✅ Saved automatically", text: "The score is recorded as soon as the student answers. A mistake? The ↻ Redo icon.", items: ["🔘 Choice questions", "🔢 Put in order", "🔗 Match the pairs", "🖐️ Drag and drop", "☑️ Check lists"] },
      send: { title: "📤 Needs Submit", text: "If the student leaves the card without clicking Submit, the work is not handed in.", items: ["🔗 Links to Sparks", "✍️ Prompts and texts", "📎 Files"] },
      videos: [
        { src: "../images/result_good_EM.mp4", tag: "✅ Saved automatically", cls: "ok", cap: "The result appears in the top-right corner." },
        { src: "../images/result_bad_EM.mp4", tag: "🔁 A wrong answer", cls: "ok", cap: "The student clicks ↻ Redo and tries again." },
        { src: "../images/send_bottom.mp4", tag: "📤 Submit", cls: "ko", cap: "Links, texts and files: always click Submit." }
      ],
      tip: "<b>Publishing in Sparks and pasting the link are two different steps.</b> Students publish their game, then paste the link in the card and click <b>Submit</b> — from <b>their own</b> platform."
    },
    keysTitle: "Keys to an amazing lesson",
    keysIntro: "Keep these in mind in every lesson:",
    keys: [
      ["🧱", "Don’t skip parts of the lesson", "Opening, every card, closing and homework. The structure is what takes students to the result.", "#cdf24a"],
      ["❓", "Ask before you move on", "Before each activity, ask a confirmation question: “What will you test first?”, “What do you think will happen?”", "#62d9ff"],
      ["💬", "Give constructive feedback", "Name + what worked + one tip. Specific, never comparing students: “Alex, your robot jumps clearly. Tip: faster lasers.”", "#ff8fd0"],
      ["📤", "Students submit from their platform", "Students complete the interactive activities and click Submit from their own platform — not only from yours.", "#ffd34d"],
      ["🚀", "Get them excited for next time", "Close with a teaser of the next lesson: what they’ll build and why it’s cool.", "#4ade80"]
    ],
    check: {
      title: "Module check: Lesson 1",
      intro: "To prove you know how to access the content, open the BO of the course ({region}) and go to <b>Lesson 1</b>. Answer the 5 questions while you read it: all of them are about the <b>first lesson</b>.",
      questions: [
        { tag: "Vibe Coding · Lesson 1", q: "Which AI writes the code of the game for the student?",
          o: ["The AI mentor panel inside the Studio", "The AI helper Aiko, in a separate tab", "ChatGPT, opened in a new browser tab", "The tutor, pasting it in the HTML tab"],
          a: 1, why: "Aiko writes code but doesn’t see the project: the student copies code in and pastes the answer back. The AI mentor sees the code and explains, but doesn’t write it. No outside AI in this course." },
        { tag: "Vibe Coding · Lesson 1", q: "Which are the five parts of a good prompt, and what does each one say?",
          o: ["Role: who the AI is · Task: what to make · Style: how it looks · Limits: what not to do · Format: what the answer looks like",
              "Role: who plays it · Task: how hard it is · Style: which hero · Limits: how long it is · Format: which device it runs on",
              "Idea: what game it is · Task: what to code · Style: the colours · Rules: how to win · Test: which bug to look for first",
              "Role: who the AI is · Goal: what to learn · Design: the music · Limits: how many lines · Format: which language to use"],
          a: 0, why: "Role (who the AI should be), task (what to make), style (how it should look), limits (what the AI must not do) and format (what the answer should look like)." },
        { tag: "Vibe Coding · Lesson 1", q: "The game has a bug. Which request does the student send to Aiko?",
          o: ["<code class=\"tpl\">My runner game has a bug.<br>I did: [what you did]<br>I want: [a new feature]<br>What I see: [what is on the screen]<br>Fix all you can and change what you need. Send only the new part.<br>Here is my code:</code>",
              "<code class=\"tpl\">My runner game has a bug.<br>I did: [what you did]<br>I expected: [what should happen]<br>What happened: [what really happened]<br>Fix only this bug. Don’t change anything else. Send the full code.<br>Here is my code:</code>",
              "<code class=\"tpl\">My runner game is broken.<br>The problem: [what is wrong]<br>The cause: [which line is wrong]<br>What I tried: [what you changed]<br>Rewrite the whole game in a new style. Send the full code.<br>Here is my code:</code>",
              "<code class=\"tpl\">Fix my runner game, please.<br>What I like: [what works well]<br>What I hate: [what doesn’t work]<br>What I want: [how it should look]<br>Add two new features too. Change anything you want.<br>Here is my code:</code>"],
          a: 1, why: "“I did… I expected… What happened…”, then “Fix only this bug. Don’t change anything else. Send the full code.” and the code. Fixing the first bug is never cut." },
        { tag: "Vibe Coding · Lesson 1", q: "Which visibility does the student choose when publishing V1?",
          o: ["Public, so the game goes to the main feed", "Friends only, so classmates can play it", "Only me, as Sparks picks Public first", "Private link, shared only with the tutor"],
          a: 2, why: "Only me. Sparks picks Public first, so the student changes it. The name ends with V1 and the link goes in the card." },
        { tag: "Vibe Coding · Lesson 1", q: "Aiko doesn’t answer, or the daily AI limit is over. What does the student do?",
          o: ["Asks ChatGPT to write the code of the game", "Pastes the ready runner code from a toggle", "Waits for the tutor to write the whole game", "Skips to the homework and plays other games"],
          a: 1, why: "The ready runner code is in a toggle of the main card: the student pastes it into the HTML tab and goes on like everybody." }
      ]
    }
  },

  /* ================= THE COURSE ================= */
  courses: [
    {
      id: "vibe", icon: "🤖", name: "Vibe Coding", label: "Coding & Technology course",
      tagline: "Build a runner game with AI — and learn how coding with AI works.",
      facts: [["Lessons", "5 × 60 min + bonus"], ["Level", "Beginner — no coding experience"], ["Tools", "Studio in Kodland Sparks · AI helper Aiko · AI mentor"], ["Code", "HTML · CSS · JavaScript"]],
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
  ]
};
