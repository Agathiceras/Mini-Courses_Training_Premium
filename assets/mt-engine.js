/* =====================================================================
   MINI-COURSES TRAINING (v2) — ENGINE · same look and flow as the EM training
   No texts here: every visible text lives in <track>/content/<lang>.js (window.MT).
   Pages (hash router):  #/  = home with the 3 modules · #/m1 · #/m2 · #/m3
   - ?region=uk|usa picks the BO course IDs of the region.
   - REVIEW MODE: every module is open. No LMS bridge and no locks yet
     (to be added when the content is final).
   ===================================================================== */
(function(){
  if (!window.MT) return;
  const C = window.MT, U = C.ui;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const fill = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => v[k] !== undefined ? v[k] : m);
  const esc = s => String(s).replace(/"/g, '&quot;');
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- region (UK / USA) ---------- */
  const rm = location.search.match(/[?&]region=(uk|usa)/i);
  if (!rm){ location.replace('../index.html'); return; }
  const REGION = rm[1].toLowerCase(), R = C.regions[REGION];
  const boId = c => c.bo && c.bo[REGION];
  const boUrl = id => 'https://bo.kodland.org/courses/' + id;

  /* ---------- safe storage (memory + localStorage + sessionStorage) ---------- */
  const KEY = 'mt2-training-' + C.track;
  const STORE = {
    mem: null,
    get(){
      let best = this.mem;
      [() => localStorage, () => sessionStorage].forEach(f => {
        try { const v = JSON.parse(f().getItem(KEY) || 'null'); if (v && (!best || (v.t || 0) > (best.t || 0))) best = v; } catch(e){}
      });
      return best;
    },
    set(v){
      v.t = Date.now(); this.mem = JSON.parse(JSON.stringify(v));
      const s = JSON.stringify(v);
      try { localStorage.setItem(KEY, s); } catch(e){}
      try { sessionStorage.setItem(KEY, s); } catch(e){}
    }
  };
  let S = { course:0, lesson:{}, seen:{}, m1:null, m2q:{ ans:[], checked:false, score:0 }, sim:false, tipCourse:0 };
  const saved = STORE.get(); if (saved) S = Object.assign(S, saved);
  const save = () => STORE.set(S);

  document.title = U.pageTitle;
  document.documentElement.lang = C.lang || 'en';
  document.body.classList.add('track-' + C.track);
  $('#app').innerHTML = `<nav class="nav" id="nav"></nav><main id="view"></main><footer class="foot">${U.footer}</footer><canvas id="confetti"></canvas>`;
  const view = $('#view');

  const MODS = C.modules;   // [{id:'m1'|'m2'|'m3', e, color, title, desc, obj}]
  const passed = id => id === 'm1' ? !!(S.m1 && S.m1.ok) : id === 'm2' ? !!(S.m2q.checked && S.m2q.score >= C.passPct) : !!S.sim;
  const nDone = () => MODS.filter(m => passed(m.id)).length;
  const go = path => { location.hash = '#/' + path; };
  const callout = (kind, e, html) => `<div class="callout ${kind}"><span class="ci">${e}</span><div>${html}</div></div>`;

  /* =====================================================================
     NAV + HOME
     ===================================================================== */
  function renderNav(kind){
    $('#nav').innerHTML = `<span class="logo">kodland<small>${U.logoSub}</small></span><span class="sp"></span>
      ${kind === 'home' ? `<span class="npill">${fill(U.navDone, { done:nDone(), total:MODS.length })}</span><a class="nbtn" href="../index.html">${U.changeVersion}</a>` : ''}
      ${kind === 'module' ? `<button class="nbtn" data-go="">${U.navModules}</button>` : ''}
      ${kind === 'quiz' ? `<button class="nbtn" data-go="m1">${U.navBackModule}</button>` : ''}`;
  }
  function renderHome(){
    renderNav('home');
    const done = nDone();
    view.innerHTML = `
      <div class="hero">
        <span class="kicker">${U.kicker}</span>
        <h1>${U.heroTitle}</h1>
        <p class="lead">${U.lead}</p>
        <p class="region">${fill(U.regionLine, { badge:R.badge, region:R.name })}</p>
      </div>
      <div class="prog"><b>${done}/${MODS.length}</b><div class="ptrack"><div class="pfill" style="width:${done / MODS.length * 100}%"></div></div>
        <span style="color:var(--muted);font-size:14px;font-weight:700">${done === MODS.length ? U.progAllDone : U.progLabel}</span></div>
      <div class="mods">${MODS.map((m, i) => `
        <button class="mcard ${passed(m.id) ? 'done' : ''}" data-go="${m.id}" style="border-top:8px solid ${m.color}">
          <span class="mn">${fill(U.moduleN, { n:i + 1 })}</span><span class="me">${m.e}</span><h3>${m.title}</h3><p>${m.desc}</p>
          <span class="badge">${passed(m.id) ? U.badgeDone : U.badgeStart}</span>
        </button>`).join('')}</div>
      ${S.sim ? finalHTML() : ''}`;
  }

  /* =====================================================================
     MODULE PAGE (sections + call to action), like the EM training
     ===================================================================== */
  function renderModule(id){
    renderNav('module');
    const i = MODS.findIndex(m => m.id === id), m = MODS[i];
    const secs = SECTIONS[id]();
    view.innerHTML = `
      <div class="mhead"><span class="eyebrow">${fill(U.eyebrow, { n:i + 1, total:MODS.length })}</span><h1>${m.e} ${m.title}</h1><div class="mobj">${m.obj}</div></div>
      <div class="chips">${secs.map(s => `<button class="chip" data-jump="${s[0]}">${s[1]} ${s[2]}</button>`).join('')}</div>
      ${secs.map(s => `<section class="sec" id="sec-${s[0]}"><div class="sh"><span class="se">${s[1]}</span><h2>${s[2]}</h2></div>${s[3]}</section>`).join('')}
      <div class="mcta" id="mcta">${ctaHTML(id)}</div>`;
    if (id === 'm1') bindTimeline();
  }
  function ctaHTML(id){
    const i = MODS.findIndex(m => m.id === id), next = MODS[i + 1];
    const nextBtn = next ? `<button class="btn-${id === 'm1' ? 'g' : 'y'}" data-go="${next.id}">${fill(U.goModule, { n:i + 2 })}</button>` : '';
    if (id === 'm1') return `<span class="e">${passed('m1') ? '🏅' : '📝'}</span>
      <div class="grow"><h3>${U.ctaQuizTitle}</h3><p>${fill(U.ctaQuizText, { n:C.m1.check.questions.length, pct:C.passPct })}</p>
      ${S.m1 ? `<p style="margin-top:6px;font-weight:800">${fill(U.lastScore, { pct:S.m1.pct })}</p>` : ''}</div>
      <div class="btn-row"><button class="btn-y" data-act="startQuiz">${S.m1 ? U.retake : U.startCheck}</button>${nextBtn}</div>`;
    if (id === 'm2') return `<span class="e">${passed('m2') ? '🏅' : '🎓'}</span><div class="grow"><h3>${U.ctaNextTitle}</h3><p>${U.ctaNextText}</p></div>${nextBtn}`;
    return `<span class="e">${S.sim ? '🏆' : '🏫'}</span><div class="grow"><h3>${S.sim ? C.m3.final.title : U.ctaSimTitle}</h3><p>${S.sim ? U.ctaSimDone : U.ctaSimText}</p></div><button class="btn-g" data-go="">${U.navModules}</button>`;
  }

  /* ---------- Module 1: what mini-courses are + the courses ---------- */
  const SECTIONS = {};
  SECTIONS.m1 = () => {
    const M = C.m1;
    const what = `<p class="p">${M.whatIntro}</p>
      <div class="flips">${M.cards.map(c => `<button class="flip" data-act="flip"><span class="in">
        <span class="fc front"><span class="fe">${c[0]}</span><b>${c[1]}</b><small>${U.flipHint}</small></span>
        <span class="fc back">${c[2]}</span></span></button>`).join('')}</div>
      <p class="lead-in">${M.leadIn}</p>
      <div class="prev">${C.courses.map(c => `<div class="prev-c"><span class="pi">${c.icon}</span><b>${c.name}</b><p>${c.tagline}</p></div>`).join('')}</div>`;
    const courses = `<p class="p">${M.coursesIntro}</p><div id="courses">${coursesHTML()}</div>`;
    return [['what', '🧭', M.whatTitle, what], ['courses', '🗂️', M.coursesTitle, courses]];
  };
  function coursesHTML(){
    const c = C.courses[S.course], L = U.course;
    S.seen[c.id] = true;
    const items = c.lessons.concat(c.bonus ? [Object.assign({ bonus:true }, c.bonus)] : []);
    const li = Math.min(S.lesson[c.id] || 0, items.length - 1), l = items[li];
    const seenL = (S.seen[c.id + ':l'] = S.seen[c.id + ':l'] || {}); seenL[li] = true; save();
    return `
      <div class="ltabs">${C.courses.map((x, i) => `<button class="${i === S.course ? 'on' : ''} ${S.seen[x.id] ? 'seen' : ''}" data-act="course" data-i="${i}">${x.icon} ${x.name}</button>`).join('')}</div>
      <div class="lpanel">
        <div class="lhd"><span class="ci">${c.icon}</span><div><small>${c.label}</small><h3>${c.name}</h3><p>${c.tagline}</p></div></div>
        <div class="metabar">${c.facts.map(f => `<div><small>${f[0]}</small><b>${f[1]}</b></div>`).join('')}</div>
        <p class="tl-h">${L.timeline}</p><p class="tl-hint">${L.timelineHint}</p>
        <div class="tl-track">${items.map((x, i) => `
          <button class="tl-node ${i === li ? 'on' : ''} ${seenL[i] ? 'seen' : ''} ${x.bonus ? 'bonus' : ''}" data-act="lesson" data-i="${i}">
            <span class="tl-dot">${x.bonus ? '★' : i + 1}</span><small>${x.title}</small></button>`).join('')}</div>
        <div class="tl-card">
          <div class="tl-card-h"><span class="ln">${l.bonus ? L.bonus : fill(L.lessonN, { n:li + 1 })}</span><h4>${l.title}</h4>${l.meta ? `<span class="meta">${l.meta}</span>` : ''}</div>
          <div class="tl-rows">
            <div class="tl-row"><b>▶ ${L.happens}</b><p>${l.happens}</p></div>
            <div class="tl-row"><b>🎯 ${L.goal}</b><p>${l.goal}</p></div>
            <div class="tl-row res"><b>🏁 ${L.result}</b><p>${l.result}</p></div>
          </div>
          ${l.note ? `<p class="tl-note">ℹ️ ${l.note}</p>` : ''}
          <div class="tl-nav">
            <button data-act="lesson" data-i="${li - 1}" ${li === 0 ? 'disabled' : ''}>← ${L.prevLesson}</button>
            <button data-act="lesson" data-i="${li + 1}" ${li === items.length - 1 ? 'disabled' : ''}>${L.nextLesson} →</button>
          </div>
        </div>
        <div class="c-end"><span>${fill(L.endText, { name:c.name })}</span>
          ${S.course + 1 < C.courses.length
            ? `<button class="btn-y" data-act="course" data-i="${S.course + 1}">${fill(L.next, { name:C.courses[S.course + 1].name })}</button>`
            : `<button class="btn-y" data-act="startQuiz">${L.toCheck}</button>`}</div>
      </div>`;
  }
  const bindTimeline = () => {};
  const redrawCourses = () => { const el = $('#courses'); if (el) el.innerHTML = coursesHTML(); };

  /* ---------- Module 2: an amazing lesson ---------- */
  SECTIONS.m2 = () => {
    const M = C.m2;
    const videoFrame = v => `<div class="video">${v.url
      ? (/\.mp4($|\?)/i.test(v.url) ? `<video src="${v.url}" controls playsinline preload="metadata"></video>` : `<iframe src="${v.url}" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="${esc(v.title)}"></iframe>`)
      : `<div class="soonc"><span>🎬</span><b>${U.videoSoon}</b><small>${U.videoSoonHint}</small></div>`}</div>`;
    const ids = `<p style="margin:12px 0 0;font-weight:800">${fill(U.yourIds, { region:R.name })}</p>
      <div class="ids">${C.courses.map(c => `<a href="${boUrl(boId(c))}" target="_blank" rel="noopener">${c.icon} ${c.name} <em>ID ${boId(c)}</em></a>`).join('')}</div>`;
    const vbox = (v, extra) => `<div class="vbox2">${videoFrame(v)}<div class="vtext"><h3>${v.title}</h3><p>${v.text}</p>
      ${v.list ? `<ul>${v.list.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${extra || ''}</div></div>`;
    // Interactive activities, short: part of "Study the material"
    const A = M.activities;
    const acts = `<h3 style="font-size:21px;margin:30px 0 6px">${A.title}</h3><p class="p">${A.intro}</p>
      <div class="acts">
        <div class="kind auto"><h4>${A.auto.title}</h4><p>${A.auto.text}</p><div class="pills">${A.auto.items.map(x => `<span>${x}</span>`).join('')}</div></div>
        <div class="kind send"><h4>${A.send.title}</h4><p>${A.send.text}</p><div class="pills">${A.send.items.map(x => `<span>${x}</span>`).join('')}</div></div>
      </div>
      <div class="acts-v">${A.videos.map(v => `<figure><span class="gtag ${v.cls}">${v.tag}</span><video src="${v.src}" controls muted playsinline preload="metadata"></video><figcaption>${v.cap}</figcaption></figure>`).join('')}</div>
      ${callout('tip', '🔗', A.tip)}`;
    const V = M.videos;
    const keys = `<p class="p">${M.keysIntro}</p><div class="keys">${M.keys.map((k, i) => `<div class="key" style="--kc:${k[3]}"><span class="kn">${i + 1}</span><span class="ke">${k[0]}</span><b>${k[1]}</b><p>${k[2]}</p></div>`).join('')}</div>`;
    return [
      ['study', V[0].icon, V[0].section, vbox(V[0], ids) + acts],
      ['sparks', V[1].icon, V[1].section, vbox(V[1])],
      ['excellent', V[2].icon, V[2].section, vbox(V[2])],
      ['keys', '✨', M.keysTitle, keys],
      ['check', '📝', M.check.title, `<div id="m2check">${checkHTML()}</div>`]
    ];
  };
  const tipsHTML = () => C.courses[Math.min(S.tipCourse, C.courses.length - 1)].tips.map(t => `<div class="ctip"><span>${t[0]}</span><div><b>${t[1]}</b><p>${t[2]}</p></div></div>`).join('');

  // Module 2 check: all the questions on one page, so tutors can answer while they look at the BO
  function checkHTML(){
    const Q = C.m2.check, st = S.m2q, total = Q.questions.length;
    const boRow = `<div class="bo-row">${C.courses.map(c => `<a class="bo-c" href="${boUrl(boId(c))}" target="_blank" rel="noopener"><span>${c.icon}</span><div><b>${c.name}</b><small>${fill(U.openBo, { id:boId(c) })}</small></div></a>`).join('')}</div>`;
    const qs = Q.questions.map((q, qi) => {
      const a = st.ans[qi];
      return `<div class="qq2 ${st.checked ? 'checked' : ''}"><p class="qq2-t">${q.tag ? `<small>${q.tag}</small>` : ''}${qi + 1}. ${q.q}</p>
        ${q.o.map((o, oi) => { let cls = a === oi ? 'sel' : ''; if (st.checked){ if (oi === q.a) cls = 'ok'; else if (a === oi) cls = 'ko'; }
          return `<button class="qo ${cls}" data-act="qo" data-qi="${qi}" data-oi="${oi}"><span class="k">${'ABCD'[oi]}</span><span>${o}</span></button>`; }).join('')}
        <div class="qq2-fb">${a === q.a ? '✅' : '❌'} ${q.why || ''}</div></div>`;
    }).join('');
    const answered = st.ans.filter(x => x !== undefined && x !== null).length;
    const res = st.checked
      ? `<span class="quiz-res ${st.score >= C.passPct ? 'pass' : 'fail'}">${fill(st.score >= C.passPct ? U.quiz.pass : U.quiz.fail, { right:Math.round(st.score * total / 100), total, pct:st.score })}</span>
         <button class="btn-g" data-act="qreset">${U.quiz.retry}</button>`
      : `<button class="btn-y" data-act="qcheck" ${answered < total ? 'disabled' : ''}>${U.quiz.check}</button><span class="muted">${fill(U.quiz.answered, { n:answered, total })}</span>`;
    return `<div class="quiz-box"><p>${fill(Q.intro, { region:R.name })}</p>${boRow}${qs}<div class="quiz-act">${res}</div></div>`;
  }
  const redrawCheck = () => { const el = $('#m2check'); if (el) el.innerHTML = checkHTML(); const c = $('#mcta'); if (c) c.innerHTML = ctaHTML('m2'); };

  /* ---------- Module 3: the Classroom simulator ---------- */
  const simUrl = () => C.m3.sim + '&lang=' + encodeURIComponent(C.lang || 'en');
  SECTIONS.m3 = () => {
    const M = C.m3;
    const sim = `<p class="p">${M.intro}</p>
      <div class="how3">${M.how.map(x => `<div><span>${x[0]}</span><div>${x[1]}</div></div>`).join('')}</div>
      <div class="sim-wrap"><div class="sim-inner">
        <div class="sim-frame" id="simFrame"><span class="le">🏫</span><button class="btn-y" data-act="sim">${M.start}</button><small>${M.startHint}</small></div>
        <div class="sim-bar"><a href="${simUrl()}" target="_blank" rel="noopener" class="btn-g">${M.full}</a>
          <span class="sim-badge ${S.sim ? 'on' : ''}" id="simBadge">${S.sim ? M.done : M.todo}</span></div>
      </div></div>
      <div id="finalBox">${S.sim ? finalHTML() : `<div class="final-wait">🔒 ${M.final.wait}</div>`}</div>`;
    return [['sim', '🏫', M.secTitle, sim]];
  };
  const finalHTML = () => `<div class="final-msg"><div class="fi">🎉</div><h2>${C.m3.final.title}</h2>${C.m3.final.text}</div>`;

  // The simulator (in the iframe, or in its own tab) tells us when the guide is finished
  window.addEventListener('message', e => {
    const d = e.data; if (!d || d.type !== 'mc-classroom-done' || S.sim) return;
    S.sim = true; save();
    const fb = $('#finalBox'); if (fb) fb.innerHTML = finalHTML();
    const b = $('#simBadge'); if (b){ b.classList.add('on'); b.textContent = C.m3.done; }
    const c = $('#mcta'); if (c) c.innerHTML = ctaHTML('m3');
    confetti(200);
  });

  /* =====================================================================
     MODULE 1 CHECK — one question at a time, options shuffled (EM quiz engine)
     ===================================================================== */
  let QZ = null;
  function startQuiz(){
    const list = C.m1.check.questions;
    QZ = { i:0, score:0, items:shuffle(list).map(q => { const idx = shuffle(q.o.map((_, k) => k)); return { q:q.q, tag:q.tag, o:idx.map(k => q.o[k]), a:idx.indexOf(q.a), e:q.why }; }) };
    renderQ(); scrollTo(0, 0);
  }
  function renderQ(){
    renderNav('quiz');
    const { items, i } = QZ, q = items[i];
    view.innerHTML = `<div class="quiz">
      <div class="qbar"><i style="width:${i / items.length * 100}%"></i></div>
      <span class="qmeta">${fill(U.qmeta, { i:i + 1, total:items.length })}</span>
      ${q.tag ? `<div class="qctx">${q.tag}</div>` : ''}
      <h2 class="qq">${q.q}</h2>
      <div id="opts">${q.o.map((o, k) => `<button class="qopt" data-o="${k}"><span class="k">${'ABCD'[k]}</span><span>${o}</span></button>`).join('')}</div>
      <div class="qfb" id="qfb"></div>
      <button class="btn-y qnext" id="qnext">${i === items.length - 1 ? U.seeResult : U.nextQuestion}</button>
    </div>`;
    $$('#opts .qopt').forEach(b => b.onclick = () => {
      const k = +b.dataset.o, ok = k === q.a;
      $('#opts').classList.add('answered'); b.classList.add(ok ? 'right' : 'wrong');
      $(`#opts [data-o="${q.a}"]`).classList.add('right');
      if (ok) QZ.score++;
      const fb = $('#qfb'); fb.className = 'qfb show ' + (ok ? 'ok' : 'ko'); fb.innerHTML = (ok ? U.fbRight : U.fbWrong) + q.e;
      $('#qnext').classList.add('show');
    });
    $('#qnext').onclick = () => { QZ.i++; if (QZ.i < QZ.items.length) renderQ(); else finishQuiz(); };
  }
  function finishQuiz(){
    const n = QZ.items.length, pct = Math.round(QZ.score / n * 100), ok = pct >= C.passPct;
    S.m1 = { pct, ok:ok || !!(S.m1 && S.m1.ok) }; save();
    renderNav('module');
    view.innerHTML = `<div class="result">
      <div class="re">${ok ? '🎉' : '😅'}</div><h1>${ok ? U.passedTitle : U.failTitle}</h1>
      <div class="pct ${ok ? 'pass' : 'fail'}">${pct}%</div>
      <p>${fill(U.scoreLine, { score:QZ.score, n })} ${ok ? fill(U.nextUnlocked, { title:MODS[1].title }) : U.failText}</p>
      <div class="btn-row">${ok ? `<button class="btn-y" data-go="m2">${fill(U.goModule, { n:2 })}</button>` : `<button class="btn-y" data-act="startQuiz">${U.retake}</button>`}
        <button class="btn-g" data-go="m1">${U.reviewModule}</button></div></div>`;
    QZ = null; scrollTo(0, 0);
    if (ok) confetti();
  }

  /* ---------- Confetti (no library) ---------- */
  function confetti(count = 160){
    const cv = $('#confetti'), cx = cv.getContext('2d');
    cv.width = innerWidth; cv.height = innerHeight;
    const colors = ['#C4F046', '#F03D9E', '#3E7BFA', '#FFD34D', '#8B5CF6', '#111111'];
    const ps = Array.from({ length:count }, () => ({ x:innerWidth / 2 + (Math.random() - .5) * 200, y:innerHeight * .35,
      vx:(Math.random() - .5) * 16, vy:-Math.random() * 15 - 6, r:Math.random() * 360, vr:(Math.random() - .5) * 18,
      w:6 + Math.random() * 7, h:8 + Math.random() * 10, c:colors[Math.floor(Math.random() * colors.length)] }));
    let f = 0;
    const tick = () => { cx.clearRect(0, 0, cv.width, cv.height);
      ps.forEach(p => { p.vy += .38; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r * Math.PI / 180); cx.fillStyle = p.c; cx.globalAlpha = Math.max(0, 1 - f / 170); cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore(); });
      if (++f < 180) requestAnimationFrame(tick); else cx.clearRect(0, 0, cv.width, cv.height); };
    tick();
  }

  /* =====================================================================
     CLICKS + ROUTER
     ===================================================================== */
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-go]'); if (g){ go(g.dataset.go); return; }
    const j = e.target.closest('[data-jump]'); if (j){ const s = $('#sec-' + j.dataset.jump); if (s) s.scrollIntoView({ behavior:'smooth' }); return; }
    const el = e.target.closest('[data-act]'); if (!el) return;
    const act = el.dataset.act, i = +el.dataset.i;
    if (act === 'flip') el.classList.toggle('on');
    if (act === 'course'){ S.course = i; save(); redrawCourses(); $('#courses').scrollIntoView({ behavior:'smooth', block:'start' }); }
    if (act === 'lesson'){ S.lesson[C.courses[S.course].id] = i; save(); redrawCourses(); }
    if (act === 'startQuiz') startQuiz();
    if (act === 'tipc'){ S.tipCourse = i; save(); $$('.ctips .ltabs button').forEach((b, k) => b.classList.toggle('on', k === i)); $('#ctips').innerHTML = tipsHTML(); }
    if (act === 'qo'){ if (S.m2q.checked) return; S.m2q.ans[+el.dataset.qi] = +el.dataset.oi; save(); redrawCheck(); }
    if (act === 'qcheck'){ const Q = C.m2.check.questions, st = S.m2q; if (st.ans.filter(x => x !== undefined && x !== null).length < Q.length) return;
      const right = Q.filter((q, k) => st.ans[k] === q.a).length; st.checked = true; st.score = Math.round(right * 100 / Q.length); save(); redrawCheck(); if (st.score >= C.passPct) confetti(120); }
    if (act === 'qreset'){ S.m2q = { ans:[], checked:false, score:0 }; save(); redrawCheck(); }
    if (act === 'sim'){ const f = $('#simFrame'); f.innerHTML = `<iframe src="${simUrl()}" title="Classroom simulator" allow="autoplay; fullscreen"></iframe>`; }
  });

  function route(){
    QZ = null;
    const id = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)[0];
    if (MODS.some(m => m.id === id)) renderModule(id); else renderHome();
    scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
