/* =====================================================================
   MINI-COURSES TRAINING · CREATIVE COURSES — CONTENT FILE (English · UK + USA)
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
  track: "creative",
  passPct: 75,

  regions: {
    uk:  { badge: "UK", name: "United Kingdom" },
    usa: { badge: "US", name: "United States" },
    apac: { badge: "APAC", name: "Asia-Pacific" }
  },

  ui: {
    pageTitle: "Creative Mini-courses",
    logoSub: "Creative Mini-courses",
    footer: "kodland · Mini-courses training · Creative Courses",
    kicker: "🎨 Tutor training · Mini-courses",
    heroTitle: "Get ready for the <span class=\"hl\">creative</span> mini-courses",
    lead: "A short, practical training for your first lessons of <b>Sound Design</b> and <b>Pixel Art</b>. Two modules — go through them in order.",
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
    failText: "Review the courses and try again.",
    reviewModule: "Review the module",
    flipHint: "Tap to flip",
    videoSoon: "Video coming soon",
    videoSoonHint: "The link will be added here.",
    idsTitle: "⚠️ The video shows an <u>example</u> course",
    idsText: "In your real lessons, these are the course IDs you’ll use ({region}):",
    idsNote: "🔎 Remember to <b>compare them with the ID of your groups</b> before you study a lesson.",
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
      text: "<p>You’re ready for your first creative mini-course lessons. 💜</p><p>Now go back to the <b>LMS platform</b> to finish the training: complete the <b>short final test</b> that appears below the training.</p>"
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
    { id: "m1", e: "🎨", color: "#F03D9E", time: "⏱ 8 min of reading + the test", title: "Meet the creative mini-courses",
      desc: "What mini-courses are and what happens in each lesson of Sound Design and Pixel Art.",
      obj: "🎯 <b>Goal:</b> know the two courses lesson by lesson: what happens, the goal and what each student achieves." },
    { id: "m2", e: "🌟", color: "#C4F046", time: "⏱ 1 hour, including first lesson self-study", title: "How to deliver an amazing lesson",
      desc: "Study the material, know Kodland Sparks, watch excellent lessons and check that you know Lesson 1.",
      obj: "🎯 <b>Goal:</b> an amazing lesson starts before the lesson. Learn where the material is, how the platform works and what makes the difference." }
  ],

  /* ================= MODULE 1 ================= */
  m1: {
    whatTitle: "What are mini-courses?",
    whatIntro: "<b>Mini-courses</b> give students the chance to explore different subjects through <b>shorter, topic-focused courses</b>, instead of committing to one long educational programme. Flip the cards:",
    cards: [
      ["⏱️", "Shorter", "Each course is short and focused on one topic, so students reach a finished, real project quickly."],
      ["🧭", "Explore", "Students can try different subjects — music, pixel art, coding — and discover what they enjoy most."],
      ["🧩", "Connected", "Some courses work together: the graphics students draw in Pixel Art and the sounds they make in Sound Design can go into the game they build in Vibe Coding."]
    ],
    leadIn: "Next, we’ll introduce you to the <span>two short courses</span> creative students can take:",
    coursesTitle: "The courses",
    coursesIntro: "Open each course and follow its timeline: what happens in every lesson, its goal and what each student achieves.",

    check: {
      questions: [
        { tag: "Sound Design", q: "What does each student make in <b>Lesson 1</b> of Sound Design?",
          o: ["A calm loop for the menu that repeats with no break",
              "Four short sounds for a coin, a jump, a hit and a boost",
              "A fast running theme at about 160 BPM with a bass line",
              "Two moods of the same theme: a dark and a bright one"],
          a: 0, why: "Lesson 1 is “Menu Music”: menu_loop, a calm loop where bar 4 leads back into bar 1 with no break." },
        { tag: "Sound Design", q: "In <b>Lesson 4</b> of Sound Design, what changes between the horror and the fantasy versions of the theme?",
          o: ["The instruments, the rhythm and the tempo of the track",
              "The scale, the chords and the bass, with the same instruments",
              "Only the volume: the horror one is quieter than the other",
              "Only the melody, which the student writes again from zero"],
          a: 1, why: "The instruments and the rhythm stay the same; the scale, the chords and the bass change the mood." },
        { tag: "Pixel Art", q: "Which rule about light do students follow in <b>every</b> lesson of Pixel Art?",
          o: ["Light always comes from the bottom right of the drawing",
              "Each student picks a new light direction for every work",
              "Light always comes from the top left of the drawing",
              "Light is only added at the end, on the project page"],
          a: 2, why: "Light always comes from the top left — the coin, the hero, the enemies and the background — so all the graphics look like one game." },
        { tag: "Pixel Art", q: "In which lesson of Pixel Art do students draw obstacles and enemies in their hero’s style?",
          o: ["Lesson 1, right after the reward coin starts to spin",
              "Lesson 2, together with the palette of the anime hero",
              "Lesson 5, as the very last part of the project page",
              "Lesson 4, after the hero has been drawn and animated"],
          a: 3, why: "Lesson 4 “Obstacles and Enemies”: the same outline colour, the same light and the right size next to the hero." }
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
        url: "https://drive.google.com/file/d/15FygE2GD1DvcpDvNTQdJsFP9LQry-q15/preview" },
      { icon: "⚡", section: "Know Kodland Sparks",
        title: "How Kodland Sparks works",
        text: "To deliver an excellent lesson you need to know <b>Kodland Sparks</b>: the platform where students create in the Studio, publish their work and build their project page. In this short video you’ll learn how to use it.",
        url: "https://drive.google.com/file/d/1u5o_igOwtIGBLedXGWH4eNktCBqx7Onf/preview" },
      { icon: "🌟", section: "Excellent lessons in action",
        title: "Watch excellent lessons",
        text: "To deliver an excellent lesson, watch one. Here you’ll see everything from this training in action: the structure of the lesson, the questions, the feedback and the activities on the platform.",
        /* One video per course: [title, Google Drive /preview link] */
        note: "⏩ You don’t need to watch the whole lesson: review the parts that help you understand its <b>structure</b> — the opening, an activity, the closing.",
        examples: [["🎶 A Sound Design lesson", "https://drive.google.com/file/d/19lmD5drfCsvbXDvtanSNWH14bH0Fd0-9/preview"], ["👾 A Pixel Art lesson", "https://drive.google.com/file/d/1wPmDvH54l1XkEESdONjISY_rzv2iMbr9/preview"]] }
    ],
    /* Interactive activities (short), shown inside “Study the material before the lesson” */
    activities: {
      title: "🧩 The interactive activities of the cards",
      intro: "Each student works in <b>their own copy</b> of every card. Some activities save the result on their own; others reach you only when the student clicks <b>Submit</b>.",
      auto: { title: "✅ Saved automatically", text: "The score is recorded as soon as the student answers. A mistake? The ↻ Redo icon.", items: ["🔘 Choice questions", "🔢 Put in order", "🔗 Match the pairs", "🖐️ Drag and drop", "☑️ Check lists"] },
      send: { title: "📤 Needs Submit", text: "If the student leaves the card without clicking Submit, the work is not handed in.", items: ["🔗 Links to Sparks", "✍️ Text answers", "📎 Files"] },
      videos: [
        { src: "../images/result_good_EM.mp4", tag: "✅ Saved automatically", cls: "ok", cap: "The result appears in the top-right corner." },
        { src: "../images/result_bad_EM.mp4", tag: "🔁 A wrong answer", cls: "ok", cap: "The student clicks ↻ Redo and tries again." },
        { src: "../images/send_bottom.mp4", tag: "📤 Submit", cls: "ko", cap: "Links, texts and files: always click Submit." }
      ],
      tip: "<b>Publishing in Sparks and pasting the link are two different steps.</b> Students publish their work, then paste the link in the card and click <b>Submit</b> — from <b>their own</b> platform."
    },
    keysTitle: "Keys to an amazing lesson",
    keysIntro: "Keep these in mind in every lesson:",
    keys: [
      ["🧱", "Don’t skip parts of the lesson", "Opening, every card, closing and homework. The structure is what takes students to the result.", "#cdf24a"],
      ["❓", "Ask before you move on", "Before each activity, ask a confirmation question: “What will you do first?”, “Where does the light come from?”", "#62d9ff"],
      ["💬", "Give constructive feedback", "Name + what worked + one tip. Specific, never comparing students: “Mia, your loop has no jump. Tip: a quieter background.”", "#ff8fd0"],
      ["📤", "Students submit from their platform", "Students complete the interactive activities and click Submit from their own platform — not only from yours.", "#ffd34d"],
      ["🚀", "Get them excited for next time", "Close with a teaser of the next lesson: what they’ll create and why it’s cool.", "#4ade80"]
    ],
    check: {
      title: "Module check: Lesson 1",
      intro: "To prove you know how to access the content, open the BO of each course ({region}) and go to <b>Lesson 1</b>. Answer the 8 questions while you read it: all of them are about the <b>first lesson</b>.",
      questions: [
        { tag: "Sound Design · Lesson 1", q: "What tempo should menu_loop have?",
          o: ["150–170 BPM, a running tempo", "95–110 BPM, a calm tempo", "60–70 BPM, a very slow tempo", "180–200 BPM, a racing tempo"],
          a: 1, why: "Menu music is calm: about 105 BPM (95–110). The fast ~160 BPM loop is the main theme of Lesson 3." },
        { tag: "Sound Design · Lesson 1", q: "What must happen when menu_loop plays again and again?",
          o: ["The melody gets louder on every new repeat", "A new instrument joins on every new repeat", "Bar 4 leads back into bar 1 with no break", "The tempo goes up a little on every repeat"],
          a: 2, why: "The promise of the lesson is a loop with no break: the student listens to 3 repeats and checks the seam from bar 4 to bar 1." },
        { tag: "Sound Design · Lesson 1", q: "Which scale do the settings of menu_loop use, and why?",
          o: ["Pentatonic, so any notes sound good together", "Chromatic, so the music sounds dark and tense", "Major, so every chord sounds bright and happy", "Minor, so the menu sounds calm and a bit sad"],
          a: 0, why: "Settings: 4 bars, 4 beats, Division 2, 3 octaves, Pentatonic, note C. The pentatonic scale makes any notes sound good together." },
        { tag: "Sound Design · Lesson 1", q: "How does the student hand in menu_loop at the end of the lesson?",
          o: ["Records the screen and uploads the video file", "Sends the MP3 file to the tutor in the chat", "Shares the screen and plays it for the tutor", "Saves a WAV, publishes it and pastes the link"],
          a: 3, why: "menu_loop.wav is saved (it’s needed in the bonus lesson), the track is published in Sparks (private is fine) and the link is pasted in the card." },
        { tag: "Pixel Art · Lesson 1", q: "What size is the canvas of the student’s coin?",
          o: ["32 × 32 pixels", "64 × 64 pixels", "16 × 16 pixels", "48 × 48 pixels"],
          a: 2, why: "The coin is drawn on a 16 × 16 canvas. 64 × 64 is the hero’s canvas in Lesson 2." },
        { tag: "Pixel Art · Lesson 1", q: "Where do the highlight and the shadow of the coin go?",
          o: ["Highlight top left, shadow bottom right", "Highlight bottom right, shadow top left", "Highlight in the centre, shadow all round", "The student chooses a new side each time"],
          a: 0, why: "Light always comes from the top left: 2–3 light pixels at the top left, a darker shade on the bottom and right sides." },
        { tag: "Pixel Art · Lesson 1", q: "How does the student draw the highlight of the coin?",
          o: ["A big white spot of light", "A light line all round it", "2 or 3 small light pixels", "Light pixels on every edge"],
          a: 2, why: "2–3 light pixels at the top left, not a big white spot. The shadow goes on the bottom and right sides." },
        { tag: "Pixel Art · Lesson 1", q: "Why does the student also save the GIF on the computer?",
          o: ["Sparks only accepts files from the Downloads", "Only the saved file can be edited again later", "The tutor marks the GIF file and not the link", "The GIF file is the homework for next lesson"],
          a: 1, why: "A published Pixel Studio drawing doesn’t open in the Studio again: to change it later, the student imports the saved file into a new canvas." }
      ]
    }
  },

  /* ================= THE COURSES ================= */
  courses: [

    /* ---------- SOUND DESIGN ---------- */
    {
      id: "music", icon: "🎶", name: "Sound Design", label: "Creative course",
      tagline: "All the audio for a runner game — menu music, event sounds and level themes — without reading music.",
      facts: [["Lessons", "5 × 60 min + bonus"], ["Level", "Beginner"], ["Tool", "Music Studio in Kodland Sparks"], ["Music skills", "Not needed"]],
      bo: { uk: "2151", usa: "2191", apac: "" /* APAC: ID pending */ },
      lessons: [
        { title: "Menu Music", meta: "60 min · 12 cards + homework",
          happens: "Students open Music Studio and explore it, choose the mood of their runner and build a calm loop for the menu layer by layer: rhythm, background, melody and sparkles.",
          goal: "A calm loop that repeats with no break: bar 4 leads back into bar 1.",
          result: "menu_loop: 4 bars at a calm 95–110 BPM, saved as WAV and published in Sparks, with the link in the card." },
        { title: "Event Sounds", meta: "60 min · 12 cards + homework",
          happens: "Students learn pitch and timbre and make four short signals for the game: a coin, a jump, a hit and a speed boost — each one a separate work.",
          goal: "Short sounds that tell the player what happened — easy to tell apart without the picture.",
          result: "coin_sfx, jump_sfx, hit_sfx and boost_sfx, each saved as WAV and published: four links in the card." },
        { title: "Main Level Theme", meta: "60 min · 13 cards + homework",
          happens: "Students build a fast loop for running, at about 160 BPM: a running rhythm, drum accents, a bass and a melody — and leave pauses so it isn’t overloaded.",
          goal: "Give a feeling of speed without overloading the track.",
          result: "main_runner_loop (4, 6 or 8 bars, by level) with the same instruments as the menu music and the sounds, published in Sparks." },
        { title: "Level Mood: Horror and Fantasy", meta: "60 min · 12 cards + homework",
          happens: "From the main theme, students make two versions. The instruments and the rhythm stay the same; the scale, the chords and the bass change the mood.",
          goal: "Change the mood of a track with chords and bass.",
          result: "dark_loop (minor chords, lower bass) and village_loop (major chords, brighter bass), both published." },
        { title: "Final Project: Project Page", meta: "60 min · 11 cards + homework",
          happens: "Students balance the volume of the music and the sounds against a reference track, caption every work and build an “Audio pack” section in Sparks.",
          goal: "Polish and present a complete audio pack.",
          result: "An “Audio pack” section in Sparks — music first, then sounds — each work with a one-line caption, visible to friends or public." }
      ],
      bonus: { title: "Assemble your game", meta: "60 min · 11 cards + homework",
        happens: "For students who took Pixel Art, Sound Design and Vibe Coding: they open their Vibe Coding runner and put in their own graphics, music and sound effects.",
        goal: "Bring three courses together in one game.",
        result: "The runner with their own graphics, music and sounds, all mechanics working, published with a description of which course gave what." }
    },

    /* ---------- PIXEL ART ---------- */
    {
      id: "pixel", icon: "👾", name: "Pixel Art", label: "Creative course",
      tagline: "The graphics for a runner game: a reward, a hero, obstacles and enemies — pixel by pixel.",
      facts: [["Lessons", "5 × 60 min + bonus"], ["Level", "Beginner"], ["Tool", "Pixel Studio in Kodland Sparks"], ["Drawing skills", "Not needed"]],
      bo: { uk: "2150", usa: "2193", apac: "" /* APAC: ID pending */ },
      lessons: [
        { title: "Animating a Reward Coin", meta: "60 min · 10 cards + homework",
          happens: "Students sign in to Sparks, warm up in Pixel Studio drawing a star and an apple, then build their own 16×16 coin step by step — outline, gold and a symbol, shadow and highlight — and make it spin.",
          goal: "A simple shape with a clear character, with light from the top left.",
          result: "Their own spinning coin (4 or 6 frames), saved as a GIF and published in Sparks, with the link in the card." },
        { title: "Anime Hero", meta: "60 min · 11 cards + homework",
          happens: "Students create a hero on a 64×64 canvas, from a base or from scratch: a readable silhouette, a palette, light and shadow, and dithering.",
          goal: "A hero whose role and ability are clear from the silhouette.",
          result: "An anime hero about 48 px tall, saved as PNG and published in Sparks." },
        { title: "Hero Animation", meta: "60 min · 11 cards + homework",
          happens: "Students make their hero breathe (idle) and walk, frame by frame, and compare which walk reads better.",
          goal: "Frame-by-frame animation that loops smoothly.",
          result: "Two published works: the idle animation (2 frames) and the walk (2 or 4 frames)." },
        { title: "Obstacles and Enemies", meta: "60 min · 11 cards + homework",
          happens: "Students draw an obstacle and an enemy in their hero’s style — the same outline colour, the same light, the right size — and animate the enemy.",
          goal: "Keep one style across all the game graphics.",
          result: "An obstacle (PNG) and an animated enemy (GIF, at least 2 frames), both published in Sparks." },
        { title: "Final Project: Project Page", meta: "60 min · 11 cards + homework",
          happens: "Students draw a ground tile, a background and decor, check one palette and one scale, and build a “Runner graphics” section in Sparks.",
          goal: "Present a consistent set of game graphics.",
          result: "A “Runner graphics” section in Sparks with all their works, each visible to friends or public, with a short description." }
      ],
      bonus: { title: "Assemble your game", meta: "60 min · 11 cards + homework",
        happens: "For students who took Pixel Art, Sound Design and Vibe Coding: they open their Vibe Coding runner and put in their own graphics, music and sound effects.",
        goal: "Bring three courses together in one game.",
        result: "The runner with their own graphics, music and sounds, all mechanics working, published with a description of which course gave what." }
    }
  ]
};
