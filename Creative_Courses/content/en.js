/* =====================================================================
   MINI-COURSES TRAINING · CREATIVE COURSES — CONTENT FILE (English · UK + USA)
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
  track: "creative",
  passPct: 75,

  regions: {
    uk:  { badge: "UK", name: "United Kingdom" },
    usa: { badge: "US", name: "United States" }
  },

  ui: {
    pageTitle: "Creative Mini-courses",
    logoSub: "Creative Mini-courses",
    footer: "kodland · Mini-courses training · Creative Courses",
    kicker: "🎨 Tutor training · Mini-courses",
    heroTitle: "Get ready for the <span class=\"hl\">creative</span> mini-courses",
    lead: "A short, practical training for your first lessons of <b>Video Creation</b>, <b>Sound Design</b> and <b>Pixel Art</b>. Three modules — go through them in order.",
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
    ctaQuizText: "{n} questions about the three courses, one at a time. You need {pct}% to pass, and you can try again as many times as you want.",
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
    { id: "m1", e: "🎨", color: "#F03D9E", title: "Meet the creative mini-courses",
      desc: "What mini-courses are and what happens in each lesson of Video Creation, Sound Design and Pixel Art.",
      obj: "🎯 <b>Goal:</b> know the three courses lesson by lesson: what happens, the goal and what each student achieves." },
    { id: "m2", e: "🌟", color: "#C4F046", title: "How to deliver an amazing lesson",
      desc: "Study the material, know Kodland Sparks, watch an excellent lesson and keep the keys in mind.",
      obj: "🎯 <b>Goal:</b> an amazing lesson starts before the lesson. Learn where the material is, how the platform works and what makes the difference." },
    { id: "m3", e: "🏫", color: "#3E7BFA", title: "The lesson in Classroom",
      desc: "A simulator of the first lesson of Pixel Art, from the tutor’s view.",
      obj: "🎯 <b>Goal:</b> see how the first lesson looks in Classroom before you teach it." }
  ],

  /* ================= MODULE 1 ================= */
  m1: {
    whatTitle: "What are mini-courses?",
    whatIntro: "<b>Mini-courses</b> give students the chance to explore different subjects through <b>shorter, topic-focused courses</b>, instead of committing to one long educational programme. Flip the cards:",
    cards: [
      ["⏱️", "Shorter", "Each course is short and focused on one topic, so students reach a finished, real project quickly."],
      ["🧭", "Explore", "Students can try different subjects — video, music, pixel art, coding, science — and discover what they enjoy most."],
      ["🧩", "Connected", "Some courses work together: the graphics students draw in Pixel Art and the sounds they make in Sound Design can go into the game they build in Vibe Coding."]
    ],
    leadIn: "Next, we’ll introduce you to the <span>three short courses</span> creative students can take:",
    coursesTitle: "The courses",
    coursesIntro: "Open each course and follow its timeline: what happens in every lesson, its goal and what each student achieves.",

    check: {
      title: "📝 Module check",
      intro: "4 questions about the three courses. You need 75% to pass, and you can try again as many times as you want.",
      questions: [
        { tag: "Video Creation", q: "What does each student make in <b>Lesson 1</b> of Video Creation?",
          o: ["A complete 45-second final video, planned and edited alone, with a cover, a voiceover, captions and an ending",
              "A short video that starts with a hook",
              "A “3 facts about…” script improved by the AI helper and turned into a voiceover with captions in CapCut"],
          a: 1, why: "Lesson 1 is “My Channel and the Hook”: the channel intro plus a 10–15-second video that starts with a hook. The script comes in Lesson 2 and the final video in Lesson 5." },
        { tag: "Sound Design", q: "In <b>Lesson 4</b> of Sound Design (horror and fantasy), what changes between the two versions of the theme?",
          o: ["Everything: students start a brand-new track for each world, with new instruments, a new rhythm and a new tempo",
              "Only the volume: the dark version is played more quietly and the fantasy version louder, so the player feels the change",
              "The scale, the chords and the bass"],
          a: 2, why: "The instruments and the rhythm stay the same; the scale, the chords and the bass change the mood (minor and lower for horror, major and brighter for fantasy)." },
        { tag: "Pixel Art", q: "What is the rule for light in every lesson of Pixel Art?",
          o: ["It always comes from the top left",
              "Each student chooses a new light direction for every drawing, so that the game graphics look varied and more interesting",
              "Light is only added in the last lesson, when students check one palette and one scale for the project page"],
          a: 0, why: "Light always comes from the top left — on the coin, the hero, the enemies and the background — so all the graphics look like one game." },
        { tag: "Bonus lesson", q: "What is the bonus lesson “Assemble your game” about?",
          o: ["A free lesson where students repeat their favourite activity from any course and publish it again with a new name",
              "Putting their own graphics and sounds into the runner",
              "A final exam about all the creative courses, which students must pass to receive their course certificate"],
          a: 1, why: "It’s for students who took Pixel Art, Sound Design and Vibe Coding: they put their own graphics, music and sounds into their Vibe Coding runner and publish it." }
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
        text: "To deliver an excellent lesson you need to know <b>Kodland Sparks</b>: the platform where students create in the Studio, publish their work and build their project page. In this short video you’ll learn how to use it.",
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
    tipsTitle: "🎯 Course by course",
    tipsIntro: "What makes the difference in each course, from its lessons:",
    check: {
      title: "Module check: Lesson 1",
      intro: "To prove you know how to access the content, open the BO of each course ({region}) and go to <b>Lesson 1</b>. Answer the 8 questions with the cards in front of you: all of them are about the <b>first lesson</b>.",
      questions: [
        { tag: "Video Creation · L1", q: "First lesson, card <b>“Your channel and intro”</b>: what does the student make in this activity?",
          o: ["A moving 4–6-frame intro in Animation Studio", "A ten-second voiceover recorded inside CapCut", "A cover image with a big title for the channel", "A short script with three facts about the topic"],
          a: 0, why: "The student names the channel and draws a 4–6-frame intro on a tall canvas, publishes it in Sparks and downloads the GIF. No CapCut is needed in this card." },
        { tag: "Video Creation · L1", q: "First lesson, card <b>“Export and hand in”</b>: which codec does the student choose when exporting?",
          o: ["HEVC, the default codec", "H.264, plays everywhere", "ProRes, the top quality", "AV1, the smallest file"],
          a: 1, why: "H.264: HEVC is the default, and some computers can’t play it. Then the student uploads the file to the task." },
        { tag: "Sound Design · L1", q: "First lesson, card <b>“Settings and a calm tempo”</b>: which tempo is right for menu_loop?",
          o: ["About 160 BPM, for a run", "About 60 BPM, very slow", "About 105 BPM (95–110)", "About 200 BPM, very fast"],
          a: 2, why: "The menu music is calm: about 105 BPM (95–110). The fast ~160 BPM loop is the main level theme of Lesson 3." },
        { tag: "Sound Design · L1", q: "First lesson, card <b>“A loop with no break”</b>: what does the student listen to closely?",
          o: ["The seam from bar 4 back to bar 1", "The volume of the melody and drums", "The first note of the short melody", "The tempo of the sparkles at the end"],
          a: 0, why: "The promise of the lesson is a loop with no break: the student listens to 3 repeats and checks the seam where bar 4 leads back into bar 1." },
        { tag: "Pixel Art · L1", q: "First lesson, card <b>“Light and depth”</b>: where do the highlight and the shadow go?",
          o: ["Highlight bottom right, shadow top left", "Highlight in the centre, shadow all round", "Highlight top left, shadow bottom right", "The student chooses a new side each time"],
          a: 2, why: "Light always comes from the top left: 2–3 light pixels at the top left, a darker shade on the bottom and right sides." },
        { tag: "Pixel Art · L1", q: "First lesson, card <b>“Save and publish”</b>: why does the student also save the GIF on the computer?",
          o: ["Sparks only accepts files from Downloads", "A published coin doesn’t reopen in Studio", "The tutor marks the GIF file, not the link", "The GIF is the homework of the next lesson"],
          a: 1, why: "A published Pixel Studio drawing doesn’t open in the Studio again: to change it later, the student imports the saved file into a new canvas." },
        { tag: "All three · L1", q: "Last card of the first lesson (the show): which formula do you use to give feedback?",
          o: ["A score out of ten for the work", "A comparison with the best student", "Name + what worked + one tip", "Only praise, with no tips at all"],
          a: 2, why: "Name + what worked + one tip, and never compare students. For example: “Alex, your symbol is clear even when small. Tip: make the shadow one shade darker.”" },
        { tag: "Sound Design + Pixel Art · L1", q: "First lesson of Sound Design and Pixel Art: what does the student do after publishing in Sparks?",
          o: ["Sends the file to the tutor by email", "Pastes the link and clicks Submit", "Shares the screen to show the work", "Nothing: Sparks sends it to the tutor"],
          a: 1, why: "Publishing in Sparks and handing in are two steps: the student copies the link, pastes it in the card and clicks Submit." }
      ]
    }
  },

  /* ================= MODULE 3 ================= */
  m3: {
    sim: "../classroom-sim/Classroom_Sim.html?course=pixel",
    secTitle: "Classroom simulator",
    intro: "To finish the training, we’ve prepared a simulator where you can see how the lesson looks in Classroom from the tutor’s view. There’s a guide to walk you through it, but you can also click the basic options yourself.",
    how: [
      ["🧭", "<b>Follow the guide.</b> Click the highlighted elements: the guide shows you each part of the lesson."],
      ["↔️", "<b>Go back or forward</b> at any time with the buttons of the guide card."],
      ["🖱️", "<b>Explore freely.</b> When the guide ends, you can click through the whole lesson on your own."]
    ],
    start: "▶ Start the simulator",
    startHint: "Pixel Art · Lesson 1 · Animating a Reward Coin",
    full: "Open the simulator in full screen ↗",
    todo: "Guide not finished yet",
    done: "✓ Guide completed",
    final: {
      wait: "Finish the simulator guide to complete the training.",
      title: "You’ve completed the training!",
      text: "<p>You’re ready for your first creative mini-course lessons. 💜</p><p>Now go back to the <b>LMS platform</b> to finish the training: complete the <b>short final test</b> that appears below the training.</p>"
    }
  },

  /* ================= THE COURSES ================= */
  courses: [

    /* ---------- VIDEO CREATION ---------- */
    {
      id: "video", icon: "🎬", name: "Video Creation", label: "Creative course",
      tagline: "Short videos people want to watch to the end — about something students love, without showing their face.",
      facts: [["Age", "10–13"], ["Lessons", "5 × 60 min"], ["Level", "Beginner"], ["Tools", "CapCut Desktop · Animation Studio in Sparks"]],
      bo: { uk: "2190", usa: "2194" },
      lessons: [
        { title: "My Channel and the Hook", meta: "60 min · 6 cards + homework",
          happens: "Students choose the topic of their channel, draw a moving intro in Animation Studio and publish it in Sparks. They learn that viewers decide in the first 2 seconds, download a clip and make their first video in CapCut.",
          goal: "Start a video with a hook that keeps the viewer in the first seconds.",
          result: "A tall 10–15-second video: the channel intro, a clip that starts with its best moment and a hook text from second 0. The file is handed in; the intro is published in Sparks." },
        { title: "The Script", meta: "60 min · 6 cards + homework",
          happens: "Students write a “3 facts about…” script about their topic, ask the AI helper Aiko where it gets boring, decide what to keep and rewrite it. Then they turn each line into a CapCut voice with captions.",
          goal: "Write a short script and improve it with AI feedback — the student decides.",
          result: "A tall 20–30-second video: the intro, three clips, a CapCut voice that reads the script and the lines on screen as captions." },
        { title: "Pacing", meta: "60 min · 7 cards + homework",
          happens: "Students record their own gameplay (or use stock clips), find where it gets boring, cut the slow parts, speed one part up and put sounds on three key moments.",
          goal: "Edit for pacing: nothing slow, energy on the key moments.",
          result: "A tall 20–30-second highlights video with the slow parts cut, one part sped up and sounds on three key moments." },
        { title: "Storytime", meta: "60 min · 7 cards + homework",
          happens: "Students plan a short story about their hobby in three parts — beginning, problem, ending — get two AI pictures and questions from Aiko, voice it in CapCut and build it with stock clips.",
          goal: "Tell a short story with a beginning, a problem and an ending, without showing their face.",
          result: "A tall 15–25-second story video told by a CapCut voice, with stock clips, two AI pictures from Sparks and captions." },
        { title: "Final Project: My Best Video", meta: "60 min · 7 cards + homework",
          happens: "Students plan and edit a new video on their own, using everything from lessons 1–4, and make a cover in CapCut.",
          goal: "Make a complete video alone: hook, voice or captions, pacing, sound and an ending.",
          result: "A new 30–45-second video with the intro, a hook in the first 2 seconds, no slow parts, sounds, an ending and a cover." }
      ],
      tips: [
        ["⬇️", "Start CapCut in the opening", "CapCut can take a while to download. Start it in the first card — the intro in Animation Studio doesn’t need CapCut, so nobody waits."],
        ["🪝", "Test the hook together", "Watch the first 2 seconds with the student and ask: “Would you keep watching?”"],
        ["💾", "Export in H.264", "Not HEVC (the default): some computers can’t play it. Then the student uploads the file to the task."],
        ["🙈", "No face needed", "Students use stock clips, their own gameplay and AI images. Check camera and microphone only for the lesson itself."],
        ["🔗", "Links, not files, in Sparks", "Sparks takes links: the homework video goes on YouTube, Vimeo or Canva (a parent’s account for young students), then the link goes in Sparks."]
      ]
    },

    /* ---------- SOUND DESIGN ---------- */
    {
      id: "music", icon: "🎶", name: "Sound Design", label: "Creative course",
      tagline: "All the audio for a runner game — menu music, event sounds and level themes — without reading music.",
      facts: [["Lessons", "5 × 60 min + bonus"], ["Level", "Beginner"], ["Tool", "Music Studio in Kodland Sparks"], ["Music skills", "Not needed"]],
      bo: { uk: "2151", usa: "2191" },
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
        result: "The runner with their own graphics, music and sounds, all mechanics working, published with a description of which course gave what." },
      tips: [
        ["🔊", "Check the sound both ways", "In the opening, check that you can hear the student’s sound and they can hear you: they listen to their tracks all lesson."],
        ["🔁", "Listen to the seam together", "Bar 4 → bar 1. Ask: “Where does the loop start again?” If you can’t hear it, the seam is good."],
        ["🐢", "Menu music is calm", "About 105 BPM (95–110), a rhythm with pauses. Menu music is not chase music."],
        ["💾", "WAV + publish + link", "Every track is saved as WAV — the files are needed in the bonus lesson — published in Sparks and pasted in the card."],
        ["🗂️", "Slots: one rule", "A published work can leave its slot. Never clear a work that is not published."]
      ]
    },

    /* ---------- PIXEL ART ---------- */
    {
      id: "pixel", icon: "👾", name: "Pixel Art", label: "Creative course",
      tagline: "The graphics for a runner game: a reward, a hero, obstacles and enemies — pixel by pixel.",
      facts: [["Lessons", "5 × 60 min + bonus"], ["Level", "Beginner"], ["Tool", "Pixel Studio in Kodland Sparks"], ["Drawing skills", "Not needed"]],
      bo: { uk: "2150", usa: "2193" },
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
        result: "The runner with their own graphics, music and sounds, all mechanics working, published with a description of which course gave what." },
      tips: [
        ["☀️", "Light from the top left", "In every lesson: highlight at the top left, shadow at the bottom right. Ask: “Show me where your light comes from.”"],
        ["🔍", "Zoom out to check", "A good pixel shape is clear from far away. Ask the student to zoom out: “Would a friend know it without a label?”"],
        ["💾", "Save the file, then publish", "A published drawing doesn’t reopen in the Studio: the GIF or PNG on the computer is the way to edit it later."],
        ["🔒", "Private is fine", "When publishing, Private is fine — you can still see the work."],
        ["🤖", "The AI mentor explains", "Stuck? The AI mentor in the Studio sees the drawing and gives tips, but it doesn’t draw for the student."]
      ]
    }
  ]
};
