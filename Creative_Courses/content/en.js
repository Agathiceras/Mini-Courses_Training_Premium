/* =====================================================================
   MINI-COURSES TRAINING · CREATIVE — CONTENT (English · UK / USA / APAC)
   Engine: ../../assets/engine.js · real lesson material: ../../assets/lessons-sound.js, lessons-pixel.js
   - Translate ONLY the text inside quotes. Keep keys, ids, {placeholders}, links,
     file names, HTML tags and the numbers after  a:  (0 = first option).
   - Quizzes and checks: a wrong answer is only marked wrong; the right answer is never shown.
   - Each step has three parts: exp (Explanation) · ex (Example) · you (Your turn).
     Each step opens only when "Your turn" of the step before is solved.
   - ?region=uk|usa|apac only changes the BO course IDs (courses.<id>.bo).
   ===================================================================== */
window.EM2 = {
  id: "mini-courses-creative",        // LMS training id
  lang: "en",
  title: "Creative Mini-courses",
  chip: "Tutor training · Mini-courses",
  footer: "kodland · Mini-courses training · Creative courses",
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
    openProject: "Open the project",
    fileBox: "Drop a file here or click to upload",
    choose: "Choose…",
    openBo: "Open {name} in the BO · course {id}",
    idSoon: "ID coming soon",
    boRegion: "Course ID for your version ({badge} · {region}): {id}. Compare it with the course ID of your group.",
    idsTitle: "The video shows an example course.",
    idsText: "In your real lessons, use the course IDs of your version ({region}):",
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
    kicker: "Creative stream",
    title: "Get ready to teach Sound Design and Pixel Art",
    lead: "You already know how a lesson in the BO works and how Kodland Sparks works: you learned it in the EM core training. Here you get to know the <b>Sound Design</b> and <b>Pixel Art</b> mini-courses lesson by lesson, see their real lesson material, and prepare Lesson 1 of each directly in the BO.",
    meta: ["⏱ About 90 min, with Lesson 1 self-study", "2 courses · 11 steps", "4 module checks", "After the EM core training"],
    outcomes: [
      "Know what students make in each course and their final project",
      "Know every lesson: what happens, its goal and what students leave with",
      "Remember where the lesson material is and how students use Kodland Sparks",
      "Know how a parallel Sound Design or Pixel Art lesson is led",
      "Have Lesson 1 of each course studied in the BO, and a checklist to keep the quality of every lesson"
    ]
  },

  /* ================= THE COURSES ================= */
  courses: {
    sound: {
      icon: "🎶", name: "Sound Design",
      bo: { uk: "2151", usa: "2191", apac: "" /* APAC: ID pending */ },
      bonusSplit: [4, 11],   // the bonus lesson is at the end of the Lesson 5 material (from card 12)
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
      bonus: { title: "Assemble your game", meta: "Self-study · at home",
        happens: "This is a <b>bonus lesson</b> for your students, where they bring together everything they learned in the mini-courses. It is a <b>self-study lesson</b>, so <b>you don’t teach it</b>: students take it at home. Those who took Pixel Art, Sound Design and Vibe Coding open their Vibe Coding runner and put in their own graphics, music and sound effects.",
        goal: "Bring three courses together in one game.",
        result: "The runner with their own graphics, music and sounds, all mechanics working, published with a description of which course gave what." }
    },
    pixel: {
      icon: "👾", name: "Pixel Art",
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
      bonus: { title: "Assemble your game", meta: "Self-study · at home",
        happens: "This is a <b>bonus lesson</b> for your students, where they bring together everything they learned in the mini-courses. It is a <b>self-study lesson</b>, so <b>you don’t teach it</b>: students take it at home. Those who took Pixel Art, Sound Design and Vibe Coding open their Vibe Coding runner and put in their own graphics, music and sound effects.",
        goal: "Bring three courses together in one game.",
        result: "The runner with their own graphics, music and sounds, all mechanics working, published with a description of which course gave what." }
    }
  },

  steps: [
    /* =========================== SOUND DESIGN =========================== */
    { id: "sound-meet", g: "🎶 Sound Design", t: "Meet the course", k: "6 min",
      bridge: "Let’s meet <b>Sound Design</b>: what it is about, and what every student has at the end.",
      exp: [
        { t: "html", html: "<div class=\"goal\">🏁 By the end: all the audio for a runner game — a complete audio pack on a project page in Kodland Sparks.</div>" },
        { t: "facts", items: ["5 × 60 min + bonus", "Beginner", "Parallel lessons", "Music Studio in Kodland Sparks", "No music reading needed"] },
        { t: "html", html: "<p>Students learn <b>sound design</b> by making all the audio for a <b>runner game</b>: menu music, event sounds, the main level theme and themes with different moods.</p><p>They <b>create first and learn the theory along the way</b>: they try rhythm, melody and chords themselves in <b>Music Studio</b>, right in the browser. <b>No music reading or instrument skills</b> are needed.</p><p><b>By the end of the course, students can:</b></p><ul><li>Build rhythm and melody in Music Studio without reading music.</li><li>Make short sounds that tell the player what happened: a jump, a reward, a mistake.</li><li>Change the mood of a track with chords and bass.</li><li>Polish a track: listen, compare versions, remove what is extra.</li><li>Publish the audio pack and build a project page in Sparks.</li></ul>" }
      ],
      ex: [
        { t: "html", html: "<p><b>What students make:</b> one big project, built lesson by lesson — <b>the audio pack of their runner game</b>. It has <b>the menu music</b>, <b>four event sounds</b>, <b>the main level theme</b> and <b>two moods of that theme</b> (dark and bright). It ends as an <b>“Audio pack” section in Sparks</b>, and in the bonus lesson the music and sounds go into <b>their own Vibe Coding game</b>.</p>" },
        { t: "callout", kind: "tip", e: "🔗", html: "Real student projects of Sound Design will be added here as links." }
      ],
      sub: { ex: "What students make" },
      you: [
        { t: "check", id: "sound-course", title: "Module check: the course and its final project",
          intro: "Five questions about the course and what students make. You need {pct}%.",
          questions: [
            { q: "What is the final project of Sound Design?",
              o: ["A song with lyrics, recorded with a microphone",
                  "The audio pack of a runner game, on a page in Sparks",
                  "A playlist of famous game music the student likes",
                  "A video that explains how game music is made"],
              a: 1 },
            { q: "Do students need to read music to take the course?",
              o: ["Yes, they learn to read notes in Lesson 1",
                  "Only if they want to write the melodies",
                  "No: they create first, the theory comes along",
                  "No, because the AI writes the music for them"],
              a: 2 },
            { q: "Which works are in the audio pack?",
              o: ["Menu music, four event sounds, the main theme and two moods",
                  "Only one long track that plays during the whole game",
                  "The voice of the hero and the sounds of the menu buttons",
                  "Ten famous songs, remixed with new drums and a bass"],
              a: 0 },
            { q: "Where does the final audio pack live?",
              o: ["In a folder the student sends to the tutor",
                  "In the chat of the last lesson in Classroom",
                  "On a music website the student signs up to",
                  "In an “Audio pack” section of their Sparks page"],
              a: 3 },
            { q: "What happens to the music in the bonus lesson “Assemble your game”?",
              o: ["It goes into their own Vibe Coding runner game",
                  "It is played in a concert for the whole school",
                  "It is mixed again with new instruments and tempo",
                  "It is sent to a contest of game music online"],
              a: 0 }
          ]}
      ],
      key: "Every lesson adds tracks to the same audio pack for one runner game." },

    { id: "sound-lessons", g: "🎶 Sound Design", t: "The course, lesson by lesson", k: "12 min",
      bridge: "Now walk through the lessons, so you always know where your students are and where they are going.",
      exp: [ { t: "timeline", c: "sound" } ],
      ex: [
        { t: "html", html: "<p>This is the <b>real material</b> of every lesson, as it is in the BO. Choose a lesson, move card by card with ‹ ›, and switch between <b>your view</b> (with the Teacher notes) and <b>the student’s view</b>.</p>" },
        { t: "lessons", c: "sound", cap: "Card 1 of every lesson has the notes for the whole lesson: the main result, the lesson route, “Short on time” and “If the tech fails”." }
      ],
      sub: { ex: "The real material of every lesson" },
      you: [
        { t: "quiz", qs: [
          { q: "What does each student make in <b>Lesson 1</b>?",
            o: ["A calm loop for the menu that repeats with no break",
                "Four short sounds for a coin, a jump, a hit and a boost",
                "A fast running theme at about 160 BPM with a bass line",
                "Two moods of the same theme: a dark and a bright one"],
            a: 0, why: "menu_loop: bar 4 leads back into bar 1 with no break." },
          { q: "What is the goal of the event sounds of <b>Lesson 2</b>?",
            o: ["They are easy to tell apart, even without the picture",
                "They all last longer than ten seconds each",
                "They all sound the same, so the game feels calm",
                "They are copied from a famous game of the student"],
            a: 0, why: "coin, jump, hit and boost: each one tells the player what happened." },
          { q: "What is special about the main level theme of <b>Lesson 3</b>?",
            o: ["It is very slow, so the player can relax",
                "It is fast, about 160 BPM, but not overloaded",
                "It has no rhythm, only a long background sound",
                "It is recorded with the student’s own voice"],
            a: 1, why: "A feeling of speed, with pauses so it isn’t overloaded." },
          { q: "In <b>Lesson 4</b>, what changes between the horror and the fantasy versions?",
            o: ["The instruments, the rhythm and the tempo of the track",
                "The scale, the chords and the bass, with the same instruments",
                "Only the volume: the horror one is quieter than the other",
                "Only the melody, which the student writes again from zero"],
            a: 1, why: "The instruments and the rhythm stay the same; chords and bass change the mood." }
        ]}
      ],
      key: "Each lesson adds one piece to the same audio pack." },

    { id: "sound-tools", g: "🎶 Sound Design", t: "Tools and platform", k: "8 min",
      bridge: "You learned both tools in the EM core training. Here is a short reminder, with the videos, before you teach.",
      exp: [
        { t: "callout", kind: "tip", e: "🎓", html: "<b>Already covered in the EM core training.</b> The lesson material lives in the BO, and students create in Kodland Sparks. This is only a quick reminder: watch the videos again if you don’t remember how to get in." },
        { t: "qa", cols: 2, items: [
          ["📚 The lesson manual is in the BO", "No Wiki and no slides. Open the course of your group in the BO, then the lesson: its cards <b>are</b> the lesson. Your guide is in the <b>Teacher notes</b> of each card, and card 1 has the notes for the whole lesson. Always check the <b>course ID</b> of your group."],
          ["⚡ Students create in Kodland Sparks", "Students sign in with <b>Sign in with Kodland</b>; you use your own tutor credentials. Publishing is <b>not</b> handing in: the link goes in the card, then <b>Submit</b>."]
        ]},
        { t: "html", html: "<p><b>Only in Sound Design:</b></p><ul><li><b>Music Studio:</b> Studio / Creative mode → a slot → <b>Music</b> → <b>New track</b>.</li><li>Every work is saved as a <b>WAV</b> file too: the bonus lesson needs it.</li><li>A published track opens in the Studio again, but a change after publishing is a <b>new work</b> with a version in its name: “menu_loop v2”.</li><li>The <b>AI mentor</b> sees the track settings and how many notes each track has. It doesn’t hear the music and doesn’t write it.</li><li>A student has <b>3 Studio slots</b> for all programs, plus the Draft. A published work can leave its slot; never clear a work that is not published.</li></ul>" }
      ],
      ex: [
        { t: "video", src: "https://drive.google.com/file/d/15FygE2GD1DvcpDvNTQdJsFP9LQry-q15/preview", title: "Where the lesson material is and how to read it" },
        { t: "ids", cs: ["sound", "pixel"] },
        { t: "video", src: "https://drive.google.com/file/d/1u5o_igOwtIGBLedXGWH4eNktCBqx7Onf/preview", title: "How Kodland Sparks works" }
      ],
      sub: { ex: "Two short reminders" },
      you: [
        { t: "check", id: "sound-prep", sort: true, title: "To do, or not to do?",
          intro: "Which of these do you do to prepare a Sound Design lesson and to use Kodland Sparks, and which do you never do? Sort every item, then check: you see the result at the end. You need {pct}%.",
          o: ["✅ I do it", "❌ I don’t do it"],
          fail: "❌ {right}/{total} correct. Review the reminders above and try again.",
          questions: [
            { q: "Check the course ID of my group before I study the lesson", a: 0 },
            { q: "Look for the lesson manual in the Wiki", a: 1 },
            { q: "Read card 1 and the Teacher notes of every card in the BO", a: 0 },
            { q: "Prepare slides to present the lesson", a: 1 },
            { q: "Open Music Studio once with the test student: a slot, Music, New track", a: 0 },
            { q: "Give my own tutor credentials to a student who can’t sign in", a: 1 },
            { q: "Remind students: save the WAV, publish, paste the link, Submit", a: 0 },
            { q: "Ask the AI mentor to write the melody for a student", a: 1 },
            { q: "Check that I hear the student’s sound in the opening", a: 0 },
            { q: "Clear a student’s slot that has a work that is not published", a: 1 }
          ]}
      ],
      key: "The lesson is in the BO, the music is made in Sparks — WAV saved, published, link, Submit." },

    { id: "sound-teach", g: "🎶 Sound Design", t: "Teaching it well", k: "8 min",
      bridge: "Sound Design lessons are <b>parallel</b>. Here is how you lead one, and the habits that make the difference.",
      exp: [
        { t: "html", html: "<p><b>A parallel lesson.</b> You work with several students at once, and they don’t see each other. For the student, it is a self-paced lesson: the cards guide the work, and you come to them.</p>" },
        { t: "qa", cols: 2, items: [
          ["🎧 The student starts without you", "Card 1 has a short question the student answers alone. You join when you are free: up to 3 minutes with you for sound, camera, screen, the goal and <b>the clock time</b> (their start + 44 minutes)."],
          ["🧒 The student alone", "The cards take the student from Music Studio to the published menu_loop. There are no checkpoints where the student waits for you: they check their work with tests and check lists."],
          ["📞 A call comes first", "A student called you: go as soon as you are free. A call comes before a visit."],
          ["👂 Visit every ~10 minutes", "Even if nobody called: <b>listen for 20 seconds</b>, say their name, give one specific piece of praise."],
          ["🚫 Never cut", "The melody, the seam check, publishing and the homework. When time runs out, the sparkles go first, then the background becomes one sound per bar."],
          ["🏁 The last 5 minutes with you", "The show: the student plays the track from Sparks and says why it fits. Feedback: <b>name + what worked + one tip</b>, never comparing students."]
        ]},
        { t: "html", html: "<p><b>Habits of a Sound Design tutor</b></p><ul><li>Students <b>create first</b>: don’t start with theory. The cards guide the production.</li><li>In Lesson 2, check that the event sounds <b>can be told apart without the picture</b>. In Lesson 3, remind students not to overload the track.</li><li>Give feedback on what you hear — the rhythm, the melody, the mood — with one clear next step.</li></ul>" },
        { t: "keys", items: [
          ["🧱", "Don’t skip parts of the lesson", "Opening, every card, closing and homework: the structure takes students to the result."],
          ["💬", "Give specific feedback", "Name + what worked + one tip. Never compare students."],
          ["📤", "Students submit from their platform", "They do the activities and click Submit themselves."],
          ["🚀", "Get them excited for next time", "Close with one sentence about what they’ll create next lesson."]
        ]}
      ],
      ex: [
        { t: "video", src: "https://drive.google.com/file/d/19lmD5drfCsvbXDvtanSNWH14bH0Fd0-9/preview", title: "A Sound Design lesson in action",
          note: "You don’t need to watch all of it: look at the opening, one card and the closing." }
      ],
      sub: { ex: "A real lesson of the course" },
      you: [
        { t: "quiz", qs: [
          { q: "On your visit to a student, what do you do first?",
            o: ["Listen for 20 seconds, then name and one praise",
                "Play your own example track for the student",
                "Explain the music theory of the next card"],
            a: 0, why: "Listen first, then the student’s name and one specific praise." },
          { q: "Time is running out. What goes first?",
            o: ["The melody of card 8",
                "The sparkles of card 9",
                "Publishing the track"],
            a: 1, why: "First the sparkles, then a simpler background. The melody and publishing are never cut." },
          { q: "How do you start the main work of a Sound Design lesson?",
            o: ["With ten minutes of music theory",
                "Students create first; theory comes along the way",
                "By playing a famous song for the group"],
            a: 1, why: "Students create first; the cards guide the production." }
        ]}
      ],
      key: "Listen on every visit, never cut the melody or publishing, and give feedback with a name and one tip." },

    { id: "sound-prepare", g: "🎶 Sound Design", t: "Prepare Lesson 1", k: "20 min",
      bridge: "You know the course. Now study Lesson 1 in the real BO, exactly as you will before every lesson.",
      exp: [
        { t: "boLink", c: "sound" },
        { t: "html", html: "<ol class=\"do\"><li>Open the course in the BO, with the button above.</li><li>Open <b>Lesson 1</b> and read <b>card 1</b>: the plan of the whole lesson.</li><li>Go through every card with its Teacher notes.</li><li>Open Music Studio once with the test student and listen to the example menu_loop.</li></ol>" }
      ],
      you: [
        { t: "check", id: "sound-l1", title: "Module check: Lesson 1 of Sound Design",
          intro: "Answer while you read Lesson 1 in the BO: all the questions are about the <b>first lesson</b>. You need {pct}%.",
          fail: "❌ {right}/{total} correct. Look for the answers in Lesson 1 in the BO and try again.",
          questions: [
            { q: "What tempo should menu_loop have?",
              o: ["150–170 BPM, a running tempo", "95–110 BPM, a calm tempo", "60–70 BPM, a very slow tempo", "180–200 BPM, a racing tempo"],
              a: 1 },
            { q: "What must happen when menu_loop plays again and again?",
              o: ["The melody gets louder on every new repeat", "A new instrument joins on every new repeat", "Bar 4 leads back into bar 1 with no break", "The tempo goes up a little on every repeat"],
              a: 2 },
            { q: "Which scale do the settings of menu_loop use, and why?",
              o: ["Pentatonic, so any notes sound good together", "Chromatic, so the music sounds dark and tense", "Major, so every chord sounds bright and happy", "Minor, so the menu sounds calm and a bit sad"],
              a: 0 },
            { q: "How does the student hand in menu_loop at the end of the lesson?",
              o: ["Records the screen and uploads the video file", "Sends the MP3 file to the tutor in the chat", "Shares the screen and plays it for the tutor", "Saves a WAV, publishes it and pastes the link"],
              a: 3 }
          ]}
      ],
      key: "You don’t need to remember everything: you need to know <b>where it is</b> in the notes." },

    /* =========================== PIXEL ART =========================== */
    { id: "pixel-meet", g: "👾 Pixel Art", t: "Meet the course", k: "6 min",
      bridge: "Great, one course done. Now let’s meet <b>Pixel Art</b>.",
      exp: [
        { t: "html", html: "<div class=\"goal\">🏁 By the end: the graphics for a runner game — a reward, a hero, obstacles and enemies — on a project page in Kodland Sparks.</div>" },
        { t: "facts", items: ["5 × 60 min + bonus", "Beginner", "Parallel lessons", "Pixel Studio in Kodland Sparks", "No drawing skills needed"] },
        { t: "html", html: "<p>Students learn <b>pixel art</b> by making graphics for a <b>runner game</b>. They start with a simple animation of a reward coin. Then they design an <b>anime-style hero</b>, draw it and make it move. Next they draw obstacles and enemies, and at the end they put all the graphics on a project page in Sparks.</p><p>They work in <b>Pixel Studio</b>, right in the browser. <b>No drawing experience is needed.</b></p><p><b>By the end of the course, students can:</b></p><ul><li>Draw pixel objects from simple shapes and work with a limited palette.</li><li>Add shadows, highlights and dithering.</li><li>Design an anime-style hero whose look shows their character and abilities.</li><li>Make frame-by-frame animation and export it as a GIF.</li><li>Publish a set of game graphics and build a project page in Sparks.</li></ul>" }
      ],
      ex: [
        { t: "html", html: "<p><b>What students make:</b> one big project, built lesson by lesson — <b>the graphics of their runner game</b>: <b>a spinning reward coin</b>, <b>an anime hero</b> that breathes and walks, <b>an obstacle and an enemy</b> in the hero’s style, and <b>the world</b> (ground, background, decor). It ends as a <b>“Runner graphics” section in Sparks</b>, and in the bonus lesson the graphics go into <b>their own Vibe Coding game</b>.</p><p><b>Real student projects</b> — open them to see what your students can reach:</p>" },
        { t: "projects", items: [
          { title: "Ruuun", desc: "An anime-style pixel hero with an expressive face and a walking animation.", href: "https://portfolio-service-production-9e98.up.railway.app/Toska/cmrlwkvqc03ohnw3fkv2hz6gn" },
          { title: "monster", desc: "A ghost monster for the game, in three frames: its changing expressions give it personality.", href: "https://portfolio-service-production-9e98.up.railway.app/Toska/cmrkfuvg70i3jp13f688lhyfs" }
        ]}
      ],
      sub: { ex: "What students make" },
      you: [
        { t: "check", id: "pixel-course", title: "Module check: the course and its final project",
          intro: "Five questions about the course and what students make. You need {pct}%.",
          questions: [
            { q: "What is the final project of Pixel Art?",
              o: ["A comic strip about the student’s favourite game",
                  "A poster of the hero, printed for the classroom",
                  "The graphics of a runner game, on a page in Sparks",
                  "A video that shows how pixel art is drawn"],
              a: 2 },
            { q: "Do students need drawing skills to take the course?",
              o: ["No: they start from simple shapes, pixel by pixel",
                  "Yes, they must draw well on paper before",
                  "Only for the hero, the rest is ready-made",
                  "No, because the AI draws the graphics for them"],
              a: 0 },
            { q: "Which graphics does a student make in the course?",
              o: ["Only one big background for the whole game",
                  "A coin, a hero with animations, an obstacle, an enemy and the world",
                  "The logo of the game and the buttons of the menu",
                  "Ten heroes, one for each level of the runner"],
              a: 1 },
            { q: "How do all the graphics look like one game?",
              o: ["Each work uses a new palette and new light",
                  "The tutor redraws them in the same style",
                  "All of them are drawn on the same canvas",
                  "One palette, one scale and light from the top left"],
              a: 3 },
            { q: "What happens to the graphics in the bonus lesson “Assemble your game”?",
              o: ["They go into their own Vibe Coding runner game",
                  "They are printed and shown in a school exhibition",
                  "They are drawn again on a bigger canvas",
                  "They are sent to a pixel art contest online"],
              a: 0 }
          ]}
      ],
      key: "Every lesson adds graphics to the same runner game, in one style." },

    { id: "pixel-lessons", g: "👾 Pixel Art", t: "The course, lesson by lesson", k: "12 min",
      bridge: "Now walk through the lessons, so you always know where your students are and where they are going.",
      exp: [ { t: "timeline", c: "pixel" } ],
      ex: [
        { t: "html", html: "<p>This is the <b>real material</b> of every lesson, as it is in the BO. Choose a lesson, move card by card with ‹ ›, and switch between <b>your view</b> (with the Teacher notes) and <b>the student’s view</b>.</p>" },
        { t: "lessons", c: "pixel", cap: "Card 1 of every lesson has the notes for the whole lesson: the main result, the lesson route, “Short on time” and “If the tech fails”." }
      ],
      sub: { ex: "The real material of every lesson" },
      you: [
        { t: "quiz", qs: [
          { q: "What does each student make in <b>Lesson 1</b>?",
            o: ["A spinning 16×16 coin, saved as a GIF and published",
                "An anime hero on a 64×64 canvas, saved as PNG",
                "An obstacle and an enemy in the hero’s style",
                "A ground tile, a background and some decor"],
            a: 0, why: "The reward coin: outline, gold, symbol, shadow and highlight — and it spins." },
          { q: "In which lesson does the hero breathe and walk?",
            o: ["Lesson 2, as soon as the hero is drawn",
                "Lesson 3, frame by frame: idle and walk",
                "Lesson 5, on the page of the project",
                "Only in the bonus lesson, in the game"],
            a: 1, why: "“Hero Animation”: idle (2 frames) and walk (2 or 4 frames)." },
          { q: "In which lesson do students draw obstacles and enemies in their hero’s style?",
            o: ["Lesson 1, right after the reward coin starts to spin",
                "Lesson 2, together with the palette of the anime hero",
                "Lesson 5, as the very last part of the project page",
                "Lesson 4, after the hero has been drawn and animated"],
            a: 3, why: "The same outline colour, the same light and the right size next to the hero." },
          { q: "What do students check in <b>Lesson 5</b> before building the page?",
            o: ["That every work has a different palette",
                "One palette and one scale for all the graphics",
                "That every drawing is bigger than 128 pixels",
                "That the hero has at least ten animations"],
            a: 1, why: "A consistent set: one palette, one scale." }
        ]}
      ],
      key: "Each lesson adds one piece to the same set of graphics." },

    { id: "pixel-tools", g: "👾 Pixel Art", t: "Tools and platform", k: "5 min",
      bridge: "The BO and Sparks work the same as in Sound Design. Here is what is special about Pixel Studio.",
      exp: [
        { t: "callout", kind: "tip", e: "🎓", html: "<b>The same reminder as in Sound Design</b> (step 3): the lesson material is in the BO, students create in Kodland Sparks, and publishing is not handing in. The videos are in step 3 if you want to watch them again." },
        { t: "html", html: "<p><b>Only in Pixel Art:</b></p><ul><li><b>Pixel Studio:</b> in Sparks, <b>Studio</b> → an empty slot → <b>Pixel Art</b> → the canvas size (16 × 16 for the coin, 64 × 64 for the hero).</li><li>Light always comes from the <b>top left</b>, in every lesson.</li><li>Animations are saved as <b>GIF</b>, still pictures as <b>PNG</b> — always saved on the computer too: a published drawing doesn’t open in the Studio again.</li><li>The <b>AI mentor</b> sees the drawing and explains, but it doesn’t draw for the student.</li><li>A student has <b>3 Studio slots</b> for all programs, plus the Draft. A work that is published <b>and downloaded</b> can leave its slot; never clear a work that is not published.</li><li>Pixel Studio doesn’t open? The student draws on <b>squared paper</b> and uploads a photo instead of the link.</li></ul>" }
      ],
      you: [
        { t: "check", id: "pixel-prep", sort: true, title: "To do, or not to do?",
          intro: "Which of these do you do to prepare a Pixel Art lesson and to use Kodland Sparks, and which do you never do? Sort every item, then check: you see the result at the end. You need {pct}%.",
          o: ["✅ I do it", "❌ I don’t do it"],
          fail: "❌ {right}/{total} correct. Review the reminders above and try again.",
          questions: [
            { q: "Check the course ID of my group before I study the lesson", a: 0 },
            { q: "Look for the lesson manual in the Wiki", a: 1 },
            { q: "Sign in with the test student and check that a 16 × 16 canvas can be made", a: 0 },
            { q: "Give my own tutor credentials to a student who can’t sign in", a: 1 },
            { q: "Remind students: save the GIF on the computer, publish, paste the link, Submit", a: 0 },
            { q: "Tell a student to clear a slot with a work that is not published", a: 1 },
            { q: "Know the paper plan B if Pixel Studio doesn’t open", a: 0 },
            { q: "Draw the coin for a student who is behind", a: 1 },
            { q: "Read card 1 and the Teacher notes of every card in the BO", a: 0 },
            { q: "Prepare slides to present the lesson", a: 1 }
          ]}
      ],
      key: "Light from the top left, GIF or PNG saved on the computer, then publish, link and Submit." },

    { id: "pixel-teach", g: "👾 Pixel Art", t: "Teaching it well", k: "8 min",
      bridge: "Pixel Art lessons are <b>parallel</b> too. Here is how you lead one, and the habits that make the difference.",
      exp: [
        { t: "qa", cols: 2, items: [
          ["⏱ Up to 5 minutes with you", "Hello, the goal, the student signs in to Sparks. Give each student <b>a clock time</b>: their start + 45 minutes. At that time the student finishes the frame they are drawing and goes to card 8."],
          ["🧒 The student alone", "The cards take the student from the warm-up to the published coin. They check their work with check lists, a picture to compare with and short tests."],
          ["📞 A call comes first", "A student called you: go as soon as you are free. A call comes before a visit."],
          ["👀 Visit every ~10 minutes", "Even if nobody called: look at the screen, say their name, give one specific piece of praise."],
          ["🚫 Never cut", "Frame 2 of the spin, publishing, the coins and the homework. Only one frame? The student publishes a PNG instead of a GIF."],
          ["🏁 The last 5 minutes with you", "The show: look at the work together. Feedback: <b>name + what worked + one tip</b>, never comparing students. Then the coins and the homework."]
        ]},
        { t: "html", html: "<p><b>Habits of a Pixel Art tutor</b></p><ul><li>Students choose their own design and palette. When they call you, <b>ask about their choices</b> before suggesting anything: it is their character.</li><li>Ask about the light: “Where is your light coming from? Show me with your finger.”</li><li>Fast students? The cards have <b>extra challenges</b> (⭐): point them there.</li></ul>" },
        { t: "keys", items: [
          ["🧱", "Don’t skip parts of the lesson", "Opening, every card, closing and homework: the structure takes students to the result."],
          ["💬", "Give specific feedback", "Name + what worked + one tip. Never compare students."],
          ["📤", "Students submit from their platform", "They do the activities and click Submit themselves."],
          ["🚀", "Get them excited for next time", "Close with one sentence about what they’ll create next lesson."]
        ]}
      ],
      ex: [
        { t: "video", src: "https://drive.google.com/file/d/1wPmDvH54l1XkEESdONjISY_rzv2iMbr9/preview", title: "A Pixel Art lesson in action",
          note: "You don’t need to watch all of it: look at the opening, one card and the closing." }
      ],
      sub: { ex: "A real lesson of the course" },
      you: [
        { t: "quiz", qs: [
          { q: "A student asks: “Is my hero good?” What do you do first?",
            o: ["Tell them how to redraw it",
                "Ask about their choices: it is their character",
                "Show them another student’s hero"],
            a: 1, why: "Students choose their own design and palette." },
          { q: "It is the student’s clock time and the spin has only two frames. What happens?",
            o: ["They finish the frame and go to card 8: two frames already turn",
                "They stay on card 7 until all frames are done",
                "They skip publishing and finish at home"],
            a: 0, why: "Frame 2 is never cut: two frames already play as a turn." },
          { q: "How do you give feedback in the show?",
            o: ["“Good job, everyone!”",
                "Name + what worked + one tip",
                "Compare it with the best coin"],
            a: 1, why: "Specific, and never comparing students." }
        ]}
      ],
      key: "Ask about their choices, never cut frame 2 or publishing, and give feedback with a name and one tip." },

    { id: "pixel-prepare", g: "👾 Pixel Art", t: "Prepare Lesson 1", k: "20 min",
      bridge: "You know the course. Now study Lesson 1 in the real BO, exactly as you will before every lesson.",
      exp: [
        { t: "boLink", c: "pixel" },
        { t: "html", html: "<ol class=\"do\"><li>Open the course in the BO, with the button above.</li><li>Open <b>Lesson 1</b> and read <b>card 1</b>: the plan of the whole lesson.</li><li>Go through every card with its Teacher notes.</li><li>Sign in to Sparks with the test student, open Pixel Studio and draw the coin once, as a student would.</li></ol>" }
      ],
      you: [
        { t: "check", id: "pixel-l1", title: "Module check: Lesson 1 of Pixel Art",
          intro: "Answer while you read Lesson 1 in the BO: all the questions are about the <b>first lesson</b>. You need {pct}%.",
          fail: "❌ {right}/{total} correct. Look for the answers in Lesson 1 in the BO and try again.",
          questions: [
            { q: "What size is the canvas of the student’s coin?",
              o: ["32 × 32 pixels", "64 × 64 pixels", "16 × 16 pixels", "48 × 48 pixels"],
              a: 2 },
            { q: "Where do the highlight and the shadow of the coin go?",
              o: ["Highlight top left, shadow bottom right", "Highlight bottom right, shadow top left", "Highlight in the centre, shadow all round", "The student chooses a new side each time"],
              a: 0 },
            { q: "How does the student draw the highlight of the coin?",
              o: ["A big white spot of light", "A light line all round it", "2 or 3 small light pixels", "Light pixels on every edge"],
              a: 2 },
            { q: "Why does the student also save the GIF on the computer?",
              o: ["Sparks only accepts files from the Downloads", "Only the saved file can be edited again later", "The tutor marks the GIF file and not the link", "The GIF file is the homework for next lesson"],
              a: 1 }
          ]}
      ],
      key: "You don’t need to remember everything: you need to know <b>where it is</b> in the notes." },

    /* =========================== FINAL =========================== */
    { id: "quality", t: "Your quality checklist", k: "2 min",
      bridge: "Last step! Keep this checklist for every lesson: it is what keeps the quality of your lessons high.",
      exp: [
        { t: "html", html: "<p>Before <b>every</b> lesson, not only Lesson 1, do the same routine: the course ID, card 1, every card, the main task yourself. Tick each line when it is true for you.</p>" }
      ],
      you: [
        { t: "checks", items: [
          "📚 I study every lesson in the BO before I teach it: card 1 first, then the Teacher notes of every card",
          "🔎 I check that the course ID is the one of my group",
          "🎨 I do the main task myself once, in Sparks, with the test student",
          "⏰ In the opening I give each student their clock time",
          "📞 I answer calls first and visit every student about every 10 minutes",
          "🚫 I never cut what card 1 says is never cut: the main work, publishing, the homework",
          "💬 In the closing: name + what worked + one tip, never comparing students",
          "📤 Every student saves the file, pastes the link in the card and clicks Submit"
        ]}
      ],
      key: "Same routine, every lesson: that is how the quality stays high." }
  ],

  end: {
    title: "Training complete. You’re ready! 🎉",
    lead: "You know Sound Design and Pixel Art lesson by lesson, and Lesson 1 of each is studied. Before every next lesson: the course ID, card 1, every card, the main task yourself."
  }
};
