/* =====================================================================
   MINI-COURSES TRAINING · CODING & TECHNOLOGY COURSES — CONTENT FILE (English · UK + USA)
   ---------------------------------------------------------------------
   All the texts of this training. The engine is ../../assets/mt-engine.js
   - Translate ONLY the text inside quotes. Keep key names, ids, {placeholders},
     HTML tags, emojis, links, file names and the numbers after  a:
     (index of the right answer, 0 = first).
   - Inside the texts, never use straight quotes or apostrophes: use ’ “ ” instead.
   - VIDEOS: paste the links in m3.videos[].url (Google Drive /preview, YouTube /embed or an .mp4).
   ===================================================================== */
window.MT = {

  lang: "en",
  track: "coding",
  passPct: 75,

  regions: {
    uk:  { badge: "UK", name: "United Kingdom" },
    usa: { badge: "US", name: "United States" }
  },

  ui: {
    pageTitle: "Coding & Technology Mini-courses",
    logoSub: "Coding & Technology Mini-courses",
    footer: "kodland · Mini-courses training · Coding & Technology Courses",
    kicker: "💻 Tutor training · Mini-courses",
    heroTitle: "Get ready for the <span class=\"hl\">coding & technology</span> mini-courses",
    lead: "A short, practical training for your first lessons of <b>Vibe Coding</b> and <b>Science via Minecraft</b>. Three modules — go through them in order.",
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
    ctaQuizText: "{n} questions about the two courses, one at a time. You need {pct}% to pass, and you can try again as many times as you want.",
    lastScore: "Your last result: {pct}%",
    startCheck: "Start the module check →",
    retake: "↺ Take the check again",
    ctaNextTitle: "Ready for the lesson in Classroom?",
    ctaNextText: "The last module is the simulator: see the first lesson from the tutor’s view.",
    ctaSimTitle: "Finish the simulator guide",
    ctaSimText: "The training is complete when you finish the guide of the simulator.",
    ctaSimDone: "Now go back to the LMS platform and complete the short final test below the training.",
    qmeta: "📝 Module 1 · Question {i} of {total}",
    nextQuestion: "Next question →",
    seeResult: "See my result →",
    fbRight: "<b>✅ Correct!</b> ",
    fbWrong: "<b>❌ Not quite.</b> ",
    passedTitle: "Module 1 passed!",
    failTitle: "Almost there!",
    scoreLine: "{score} of {n} correct.",
    nextUnlocked: "Next: <b>{title}</b>.",
    failText: "Review the courses and try again.",
    reviewModule: "Review the module",
    flipHint: "Tap to flip",
    videoSoon: "Video coming soon",
    videoSoonHint: "The link will be added here.",
    yourIds: "Your course IDs in the BO ({region}):",
    openBo: "Open course {id} in the BO ↗",
    quiz: {
      check: "Check my answers",
      retry: "↺ Try again",
      answered: "{n}/{total} answered",
      pass: "✅ {right}/{total} correct ({pct}%). Well done!",
      fail: "❌ {right}/{total} correct ({pct}%). Read the explanations and try again."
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
      toCheck: "Go to the module check ↓"
    }
  },

  /* The 3 modules: id (don’t change), emoji, colour, title, card text (home) and goal (top of the module page) */
  modules: [
    { id: "m1", e: "💻", color: "#3E7BFA", title: "Meet the coding & technology mini-courses",
      desc: "What mini-courses are and what happens in each lesson of Vibe Coding and Science via Minecraft.",
      obj: "🎯 <b>Goal:</b> know the two courses lesson by lesson: what happens, the goal and what each student achieves." },
    { id: "m2", e: "🌟", color: "#C4F046", title: "How to deliver an amazing lesson",
      desc: "Study the material, know Kodland Sparks, watch an excellent lesson and keep the keys in mind.",
      obj: "🎯 <b>Goal:</b> an amazing lesson starts before the lesson. Learn where the material is, how the platform works and what makes the difference." },
    { id: "m3", e: "🏫", color: "#F03D9E", title: "The lesson in Classroom",
      desc: "A simulator of the first lesson of Vibe Coding, from the tutor’s view.",
      obj: "🎯 <b>Goal:</b> see how the first lesson looks in Classroom before you teach it." }
  ],

  /* ================= MODULE 1 ================= */
  m1: {
    whatTitle: "What are mini-courses?",
    whatIntro: "<b>Mini-courses</b> give students the chance to explore different subjects through <b>shorter, topic-focused courses</b>, instead of committing to one long educational programme. Flip the cards:",
    cards: [
      ["⏱️", "Shorter", "Each course is short and focused on one topic, so students reach a finished, real project quickly."],
      ["🧭", "Explore", "Students can try different subjects — coding, science, video, music, pixel art — and discover what they enjoy most."],
      ["🧩", "Connected", "Some courses work together: the runner game students build in Vibe Coding can get the graphics they draw in Pixel Art and the sounds they make in Sound Design."]
    ],
    leadIn: "Next, we’ll introduce you to the <span>two short courses</span> coding and technology students can take:",
    coursesTitle: "The courses",
    coursesIntro: "Open each course and follow its timeline: what happens in every lesson, its goal and what each student achieves.",

    check: {
      title: "📝 Module check",
      intro: "4 questions about the two courses. You need 75% to pass, and you can try again as many times as you want.",
      questions: [
        { tag: "Vibe Coding", q: "What does each student have at the end of <b>Lesson 1</b> of Vibe Coding?",
          o: ["A finished game page with a cover, a description and rules, tested on Easy and Hard and played by other students",
              "A working runner game, published as V1",
              "A project split into HTML, CSS and JavaScript tabs, with their own drawn hero running in the game"],
          a: 1, why: "Lesson 1: a runner that works (jump, obstacles, score, Game Over, Restart), one bug fixed with AI, published as V1. The tabs come in Lesson 3 and the game page in Lesson 5." },
        { tag: "Vibe Coding", q: "When do students split their code into HTML, CSS and JavaScript?",
          o: ["In Lesson 1, before they write the first prompt, so that Aiko gets the code already organised from the start",
              "In Lesson 5, when they polish the game page, write the rules and prepare the final version to publish",
              "In Lesson 3, with their own hero"],
          a: 2, why: "Lesson 3 “Style, Structure and Your Hero”: the code goes into three tabs, the student changes a colour in CSS and puts their own hero.png in the game." },
        { tag: "Science via Minecraft", q: "How does every test in Science via Minecraft work?",
          o: ["Guess first, then test and conclude",
              "The tutor shows the result on screen first, and the students copy the experiment step by step in their worlds",
              "Students read the explanation of the science in the card and then answer a test before they open the game"],
          a: 0, why: "Every test follows the loop “💭 I think… 👀 I saw… 💡 So…”: the guess is written before the test, then the student compares and concludes." },
        { tag: "Science via Minecraft", q: "What do students publish in Sparks at the end of <b>Lesson 1</b>?",
          o: ["A datapack artifact made from a template, with a full experiment report and a description of the rule it changes",
              "A video of their whole Minecraft world, recorded with the camera and uploaded with a voiceover and captions",
              "A lab album with three captioned tests"],
          a: 2, why: "Lesson 1 “The Science Lab”: the scientist in the lab plus three tests, each photo captioned “I think… I saw… So…”. The artifact comes in the last lesson." }
      ]
    }
  },

  /* ================= MODULE 2 ================= */
  m2: {
    videos: [
      { icon: "📚", section: "Study the material before the lesson",
        title: "Where the lesson material is and how to read it",
        text: "Before every lesson, study it in the BO: open the course with the <b>correct ID for your region</b>, go to the lesson’s assignments and read the <b>Teacher notes</b> of every card. This video shows you the whole path.",
        list: ["The course in the BO and its ID for your region.", "The lesson’s cards (assignments): they are the lesson content.", "The Teacher notes inside each card — only you see them. The first card has the notes for the whole lesson."],
        showIds: true,
        url: "" },
      { icon: "⚡", section: "Know Kodland Sparks",
        title: "How Kodland Sparks works",
        text: "To deliver an excellent lesson you need to know <b>Kodland Sparks</b>: the platform where students build in the Studio, talk to the AI helpers, publish their work and build their project page. In this short video you’ll learn how to use it.",
        url: "" },
      { icon: "🌟", section: "An excellent lesson in action",
        title: "Watch an excellent lesson",
        text: "To deliver an excellent lesson, watch one. Here you’ll see everything from this training in action: the structure of the lesson, the questions, the feedback and the activities on the platform.",
        url: "" }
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
      tip: "<b>Publishing in Sparks and pasting the link are two different steps.</b> Students publish their game or album, then paste the link in the card and click <b>Submit</b> — from <b>their own</b> platform."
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
    tipsTitle: "🎯 Course by course",
    tipsIntro: "What makes the difference in each course, from its lessons:",
    check: {
      title: "Module check: Lesson 1",
      intro: "To prove you know how to access the content, open the BO of each course ({region}) and go to <b>Lesson 1</b>. Answer the 6 questions with the cards in front of you: all of them are about the <b>first lesson</b>.",
      questions: [
        { tag: "Vibe Coding · L1", q: "First lesson, card <b>“Open the Studio”</b>: which AI writes the code for the student?",
          o: ["The AI helper Aiko, in a separate tab", "The AI mentor panel inside the Studio", "ChatGPT, opened in a new browser tab", "The tutor, pasting it in the HTML tab"],
          a: 0, why: "Aiko writes code but doesn’t see the project (the student copies code in and pastes the answer back). The AI mentor in the Studio sees the code and explains, but doesn’t write it. No outside AI in this course." },
        { tag: "Vibe Coding · L1", q: "First lesson, card <b>“Parts of a prompt”</b>: which are the five parts of a good prompt?",
          o: ["Idea, code, test, fix and publish", "Hero, world, obstacles, style, score", "Role, task, style, limits and format", "Title, rules, cover, page and link"],
          a: 2, why: "Role (who the AI is), task, style, limits (what not to do) and format (what the answer looks like). The student uses all five in “Plan your game”." },
        { tag: "Vibe Coding · L1", q: "First lesson, card <b>“Find and fix a bug”</b>: which template does the student send to Aiko?",
          o: ["I did → I expected → What happened", "Hello → please → thank you → code", "Role → task → style → limits", "Bug → line → number → new code"],
          a: 0, why: "“I did… I expected… What happened…”, plus “Fix only this bug. Don’t change anything else.” This step is never cut." },
        { tag: "Science via Minecraft · L1", q: "First lesson, card <b>“Open your lab”</b>: what does the student create in Minecraft?",
          o: ["A survival world shared with a friend", "A creative world called Science Lab", "A mine to find rocks at every depth", "A farm to grow plants in the dark"],
          a: 1, why: "The student wears the scientist skin, makes a creative world called “Science Lab” and takes the first photo. Without the world, nothing else works: help with this first." },
        { tag: "Science via Minecraft · L1", q: "First lesson, card <b>“Lab: three tests”</b>: which three tests does the student run?",
          o: ["Ice, slime and a powered minecart", "Plants in light, darkness and water", "Concrete powder, lava + water, sand", "Jumps on the Earth, Moon and Mars"],
          a: 2, why: "Concrete powder in water, lava meets water and sand in a furnace. Slime, ice and minecarts come in Lesson 2 (Forces and Motion)." },
        { tag: "Science via Minecraft · L1", q: "First lesson, card <b>“Your lab book”</b>: what does each test photo caption include?",
          o: ["The date, the place and the score", "The lines I think… I saw… So…", "Only the name of the block used", "A question for the other students"],
          a: 1, why: "Each test photo has “💭 I think… 👀 I saw… 💡 So…” (up to 120 characters). The album is published in Sparks and the link goes in the card." }
      ]
    }
  },

  /* ================= MODULE 3 ================= */
  m3: {
    sim: "../classroom-sim/Classroom_Sim.html?course=vibe",
    secTitle: "Classroom simulator",
    intro: "To finish the training, we’ve prepared a simulator where you can see how the lesson looks in Classroom from the tutor’s view. There’s a guide to walk you through it, but you can also click the basic options yourself.",
    how: [
      ["🧭", "<b>Follow the guide.</b> Click the highlighted elements: the guide shows you each part of the lesson."],
      ["↔️", "<b>Go back or forward</b> at any time with the buttons of the guide card."],
      ["🖱️", "<b>Explore freely.</b> When the guide ends, you can click through the whole lesson on your own."]
    ],
    start: "▶ Start the simulator",
    startHint: "Vibe Coding · Lesson 1 · Your First Runner with AI",
    full: "Open the simulator in full screen ↗",
    todo: "Guide not finished yet",
    done: "✓ Guide completed",
    final: {
      wait: "Finish the simulator guide to complete the training.",
      title: "You’ve completed the training!",
      text: "<p>You’re ready for your first coding and technology mini-course lessons. 💙</p><p>Now go back to the <b>LMS platform</b> to finish the training: complete the <b>short final test</b> that appears below the training.</p>"
    }
  },

  /* ================= THE COURSES ================= */
  courses: [

    /* ---------- VIBE CODING ---------- */
    {
      id: "vibe", icon: "🤖", name: "Vibe Coding", label: "Coding & Technology course",
      tagline: "Build a runner game with AI — and learn how coding with AI works.",
      facts: [["Lessons", "5 × 60 min + bonus"], ["Level", "Beginner — no coding experience"], ["Tools", "Studio in Kodland Sparks · AI helper Aiko · AI mentor"], ["Code", "HTML · CSS · JavaScript"]],
      bo: { uk: "2149", usa: "2192" },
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
        result: "The runner with their own graphics, music and sounds, all mechanics working, published with a description of which course gave what." },
      tips: [
        ["🤖", "Two kinds of AI", "Aiko (separate tab) writes code but doesn’t see the project. The AI mentor (Studio panel) sees the code and explains, but doesn’t write it. No outside AI services."],
        ["🐞", "Never cut the bug fix", "“I did → I expected → What happened.” Fixing the first bug with AI is the promise of the course."],
        ["🧪", "Test every change", "Before the next prompt, test the game with the list. Ask: “What did you expect, and what happened?”"],
        ["🌍", "Publish as V1, Only me", "Sparks picks Public first: the student changes it to Only me. Every lesson ends with a published version."],
        ["🧯", "Aiko’s limit is over?", "Card “Your first runner” has ready code in a toggle: the student pastes it and goes on like everybody."]
      ]
    },

    /* ---------- SCIENCE VIA MINECRAFT ---------- */
    {
      id: "minecraft", icon: "🧪", name: "Science via Minecraft", label: "Coding & Technology course",
      tagline: "Ask a question, guess the answer, run an experiment and check the result — in Minecraft.",
      facts: [["Age", "8–9"], ["Lessons", "5 × 60 min"], ["Level", "Beginner"], ["Tools", "Minecraft Java Edition (Kodland launcher) · Kodland Sparks"]],
      bo: { uk: "2187", usa: "2195" },
      lessons: [
        { title: "The Science Lab", meta: "60 min · 6 cards + homework",
          happens: "The game download starts in the opening, with you. Students draw a scientist skin, write three guesses, make their own creative world “Science Lab” and run three tests: concrete powder in water, lava meets water and sand in a furnace.",
          goal: "Use the scientific loop: I think… → I saw… → So…",
          result: "A published lab album in Sparks: the scientist in the lab and three tests, each photo captioned “💭 I think… 👀 I saw… 💡 So…”." },
        { title: "Forces and Motion", meta: "60 min · 6 cards + homework",
          happens: "Students guess first, then test: a boat on ice, a fall onto slime and a powered minecart — and photograph each test.",
          goal: "Explain which force changes the motion.",
          result: "A published album “…’s Forces Lab” with three captioned tests." },
        { title: "The Living World",
          happens: "Students grow plants in light and in darkness, with water and without it. The time artifact speeds up time, so they see the result within one lesson. Then they look at short food chains.",
          goal: "Explain what plants need to grow and how animals in a food chain depend on each other.",
          result: "A plant-growth experiment and food-chain observations, recorded with the same scientific loop.",
          note: "Summary from the course programme: the detailed cards of this lesson are not published yet." },
        { title: "Space and Earth",
          happens: "Students use the gravity artifact to jump on the Earth, the Moon and Mars and compare how high they go. Then they go down a mine and find which rocks and ores lie at which depth.",
          goal: "Compare gravity on different worlds and explore the layers of the Earth.",
          result: "Gravity measurements on three worlds and a map of what lies at each depth.",
          note: "Summary from the course programme: the detailed cards of this lesson are not published yet." },
        { title: "The Grand Science Project",
          happens: "Students choose a topic from lessons 1–4, make their own artifact from a template and run their own experiment.",
          goal: "Plan and run an experiment of their own.",
          result: "Their own artifact and an experiment report on a project page in Sparks.",
          note: "Summary from the course programme: the detailed cards of this lesson are not published yet." }
      ],
      tips: [
        ["⬇️", "Start the download in the opening", "Start the launcher together: sign in, then Download the game. The skin and the guesses don’t need the game, so nobody waits."],
        ["🌍", "The world comes first", "Making the “Science Lab” world is the main technical point: without it nothing else works. Help with this first."],
        ["💭", "Guess before testing", "Never give the result. Ask: “What do you think will happen? Why?” — the surprise is the point (lava + water)."],
        ["📒", "Captions with the loop", "Each photo: “I think… I saw… So…”. Then the album is published and the link goes in the card."],
        ["💻", "Computers only", "Windows or macOS with a keyboard and mouse: tablets, phones and Chromebooks are not supported."]
      ]
    }
  ]
};
