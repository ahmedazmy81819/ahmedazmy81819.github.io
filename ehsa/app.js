/* ============ STATE ============ */
const STORAGE_KEY = "ehsa_state_v1";
const DEFAULT_STATE = {
  lessons: {},
  cards: {},
  plan: {},
  quiz: { best: 0, lastScore: null, lastTotal: null, lastWrong: [], lastCats: {}, session: null },
  currentLesson: 0
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      lessons: { ...(parsed.lessons || {}) },
      cards: { ...(parsed.cards || {}) },
      plan: { ...(parsed.plan || {}) },
      quiz: { ...structuredClone(DEFAULT_STATE.quiz), ...(parsed.quiz || {}) }
    };
  } catch (e) {
    return structuredClone(DEFAULT_STATE);
  }
}
let state = loadState();
function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/* ============ TOAST ============ */
let toastTimer;
function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

/* ============ COUNTDOWN ============ */
function getExamDate() {
  const now = new Date();
  const target = new Date(now);
  const diff = (6 - now.getDay() + 7) % 7;
  target.setDate(now.getDate() + diff);
  target.setHours(9, 0, 0, 0);
  if (target.getTime() < now.getTime()) target.setDate(target.getDate() + 7);
  return target;
}
const EXAM_DATE = getExamDate();
function tickCountdown() {
  const diff = Math.max(0, EXAM_DATE.getTime() - Date.now());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff / 3600000) % 24;
  const m = Math.floor(diff / 60000) % 60;
  const s = Math.floor(diff / 1000) % 60;
  const pad = (x) => String(x).padStart(2, "0");
  const set = (id, v) => { const el = $(id); if (el) el.textContent = v; };
  set("#cdDays", d); set("#cdHours", pad(h)); set("#cdMins", pad(m)); set("#cdSecs", pad(s));
  set("#topDays", d);
  const dateTxt = new Intl.DateTimeFormat("ar-EG", { weekday: "long", day: "numeric", month: "long" }).format(EXAM_DATE);
  set("#examDateLabel", dateTxt + " · 9:00 صباحًا");
  set("#sideDate", dateTxt);
}

/* ============ PROGRESS / HOME ============ */
function readiness() {
  const l = LESSONS.filter(x => state.lessons[x.id]).length / LESSONS.length;
  const c = FLASHCARDS.filter(x => state.cards[x.id]).length / FLASHCARDS.length;
  const q = (state.quiz.best || 0) / 100;
  return Math.round((l * 0.45 + c * 0.25 + q * 0.30) * 100);
}
function updateProgress() {
  const doneLessons = LESSONS.filter(x => state.lessons[x.id]).length;
  const knownCards = FLASHCARDS.filter(x => state.cards[x.id]).length;
  const best = state.quiz.best || 0;
  const ready = readiness();

  const ring = $("#readyRing");
  if (ring) ring.style.setProperty("--p", ready);
  $("#readyNum").textContent = ready + "%";
  const tr = $("#topReady"); if (tr) tr.textContent = ready + "%";
  $("#sumLessons").textContent = `${doneLessons}/${LESSONS.length}`;
  $("#sumCards").textContent = `${knownCards}/${FLASHCARDS.length}`;
  $("#sumQuiz").textContent = `${best}%`;
  $("#barLessons").style.width = (doneLessons / LESSONS.length * 100) + "%";
  $("#barCards").style.width = (knownCards / FLASHCARDS.length * 100) + "%";
  $("#barQuiz").style.width = best + "%";
  const lp = $("#lessonProgressText"); if (lp) lp.textContent = `${doneLessons} / ${LESSONS.length}`;
  const cp = $("#cardsProgressText"); if (cp) cp.textContent = `${knownCards} / ${FLASHCARDS.length}`;
  const qt = $("#quizBestTop"); if (qt) qt.textContent = best + "%";
  if (!state.currentLesson || !LESSONS[state.currentLesson]) {
    const firstOpen = LESSONS.findIndex(x => !state.lessons[x.id]);
    state.currentLesson = firstOpen === -1 ? 0 : firstOpen;
  }
}

function renderHomePlan() {
  const wrap = $("#homePlan");
  if (!wrap) return;
  wrap.innerHTML = PLAN.map((day, i) => {
    const done = day.tasks.filter(t => state.plan[t.id]).length;
    return `<div class="mini-day">
      <span class="mini-day-num">${String(i + 1).padStart(2, "0")}</span>
      <div><b>${day.title}</b><span>${day.tasks.length} مهام · ${day.time}</span></div>
      <span class="mini-day-prog">${done}/${day.tasks.length}</span>
    </div>`;
  }).join("");
}

/* ============ PLAN ============ */
function renderPlan() {
  const board = $("#planBoard");
  if (!board) return;
  board.innerHTML = PLAN.map(day => {
    const done = day.tasks.filter(t => state.plan[t.id]).length;
    return `<article class="day-card" data-day="${day.id}">
      <div class="day-card-head">
        <span class="day-badge">${day.badge}</span>
        <span>${done}/${day.tasks.length} · ${day.time}</span>
      </div>
      <h2>${day.title}</h2>
      <p class="day-focus">${day.focus}</p>
      <ul class="task-list">
        ${day.tasks.map(t => `<li><label class="task ${state.plan[t.id] ? "done" : ""}">
          <input type="checkbox" data-task="${t.id}" ${state.plan[t.id] ? "checked" : ""}>
          <span>${t.text}</span>
        </label></li>`).join("")}
      </ul>
    </article>`;
  }).join("");
  const total = PLAN.reduce((a, d) => a + d.tasks.length, 0);
  const done = PLAN.reduce((a, d) => a + d.tasks.filter(t => state.plan[t.id]).length, 0);
  const pc = $("#planCount"); if (pc) pc.textContent = `${done}/${total}`;
}
function bindPlanEvents() {
  const board = $("#planBoard");
  if (!board) return;
  board.addEventListener("change", (e) => {
    const cb = e.target.closest("input[data-task]");
    if (!cb) return;
    state.plan[cb.dataset.task] = cb.checked;
    save();
    renderPlan();
    updateProgress();
    if (cb.checked) toast("تمام، مهمة خلصت ✓");
  });
}

/* ============ LESSONS ============ */
function renderLessonNav() {
  const nav = $("#lessonNav");
  if (!nav) return;
  nav.innerHTML = LESSONS.map((l, i) => `
    <button class="lesson-tab ${i === state.currentLesson ? "active" : ""} ${state.lessons[l.id] ? "done" : ""}" data-lesson-tab="${i}">
      <span class="lt-num">${state.lessons[l.id] ? "✓" : String(i + 1).padStart(2, "0")}</span>
      <span class="lt-text">${l.short}</span>
      <span class="lt-check">${state.lessons[l.id] ? "تم" : ""}</span>
    </button>`).join("");
}
function renderLessonContent() {
  const wrap = $("#lessonContent");
  if (!wrap) return;
  const idx = Math.min(Math.max(state.currentLesson || 0, 0), LESSONS.length - 1);
  state.currentLesson = idx;
  const l = LESSONS[idx];
  const done = !!state.lessons[l.id];
  wrap.innerHTML = `
    <div class="lesson-meta">
      <span class="tag tag-orange">${l.kicker}</span>
      <span class="tag">⏱ ${l.mins} دقيقة</span>
      ${l.tags.map(t => `<span class="tag tag-yellow">${t}</span>`).join("")}
    </div>
    <h2>${l.title}</h2>
    <div class="lesson-body">${l.html}</div>
    <div class="lesson-foot">
      <button class="btn ${done ? "lesson-complete-btn done" : "lesson-complete-btn btn-primary"}" id="lessonComplete">
        ${done ? "✓ الدرس مكتمل — اضغط للإلغاء" : "خلصت الدرس ده ✓"}
      </button>
      <div class="lesson-nav-btns">
        <button class="btn btn-ghost btn-sm" id="lessonPrev" ${idx === 0 ? "disabled" : ""}>الدرس السابق →</button>
        <button class="btn btn-ghost btn-sm" id="lessonNext" ${idx === LESSONS.length - 1 ? "disabled" : ""}>الدرس اللي بعده ←</button>
      </div>
    </div>`;

  $("#lessonComplete").addEventListener("click", () => {
    state.lessons[l.id] = !state.lessons[l.id];
    save();
    if (state.lessons[l.id]) {
      toast("تمام! الدرس خلص ✓");
      const nextOpen = LESSONS.findIndex(x => !state.lessons[x.id]);
      if (nextOpen !== -1 && idx === nextOpen) state.currentLesson = nextOpen;
    }
    save();
    renderLessonNav();
    renderLessonContent();
    updateProgress();
    renderHomePlan();
  });
  $("#lessonPrev").addEventListener("click", () => {
    if (idx === 0) return;
    state.currentLesson = idx - 1; save();
    renderLessonNav(); renderLessonContent(); scrollContentTop();
  });
  $("#lessonNext").addEventListener("click", () => {
    if (idx === LESSONS.length - 1) return;
    state.currentLesson = idx + 1; save();
    renderLessonNav(); renderLessonContent(); scrollContentTop();
  });
}
function scrollContentTop() {
  const el = $("#view-lessons");
  if (el) window.scrollTo({ top: Math.max(0, el.offsetTop - 80), behavior: "smooth" });
}

/* ============ FLASHCARDS ============ */
let cardQueue = [];
let cardPos = 0;
let cardFlipped = false;
let cardFilter = "الكل";

function cardCats() {
  return ["الكل", ...Array.from(new Set(FLASHCARDS.map(c => c.cat)))];
}
function renderCardFilters() {
  const row = $("#cardFilters");
  if (!row) return;
  row.innerHTML = cardCats().map(cat =>
    `<button class="filter-chip ${cardFilter === cat ? "active" : ""}" data-cat="${cat}">${cat}</button>`
  ).join("");
}
function buildCardQueue(onlyUnknown = false) {
  let pool = FLASHCARDS.filter(c => cardFilter === "الكل" || c.cat === cardFilter);
  if (onlyUnknown) pool = pool.filter(c => !state.cards[c.id]);
  cardQueue = pool.slice();
  cardPos = 0;
  cardFlipped = false;
  showCard();
}
function showCard() {
  const card = $("#flashCard");
  const controls = $(".flash-controls");
  const donePanel = $("#flashDone");
  if (cardPos >= cardQueue.length) {
    card.style.display = "none";
    controls.style.display = "none";
    donePanel.hidden = false;
    const knownInFilter = FLASHCARDS.filter(c => (cardFilter === "الكل" || c.cat === cardFilter) && state.cards[c.id]).length;
    const totalInFilter = FLASHCARDS.filter(c => cardFilter === "الكل" || c.cat === cardFilter).length;
    $("#flashDoneText").textContent = `خلّصت كل بطاقات "${cardFilter}". عارف ${knownInFilter} من ${totalInFilter}.`;
    return;
  }
  card.style.display = "";
  controls.style.display = "";
  donePanel.hidden = true;
  const c = cardQueue[cardPos];
  card.classList.remove("flipped");
  cardFlipped = false;
  $("#flashCat").textContent = c.cat;
  $("#flashCatBack").textContent = c.cat;
  $("#flashFront").innerHTML = c.q;
  $("#flashBack").innerHTML = c.a;
  $("#flashPos").textContent = cardPos + 1;
  $("#flashTotal").textContent = cardQueue.length;
}
function advanceCard() {
  cardPos++;
  showCard();
}
function bindCardEvents() {
  const card = $("#flashCard");
  card.addEventListener("click", () => {
    cardFlipped = !cardFlipped;
    card.classList.toggle("flipped", cardFlipped);
  });
  $("#cardKnow").addEventListener("click", () => {
    if (cardPos >= cardQueue.length) return;
    const c = cardQueue[cardPos];
    state.cards[c.id] = true;
    save();
    updateProgress();
    advanceCard();
  });
  $("#cardAgain").addEventListener("click", () => {
    if (cardPos >= cardQueue.length) return;
    const c = cardQueue[cardPos];
    state.cards[c.id] = false;
    save();
    updateProgress();
    cardQueue.push(c);
    advanceCard();
  });
  $("#cardFilters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    cardFilter = b.dataset.cat;
    renderCardFilters();
    buildCardQueue(false);
  });
  $("#flashRestart").addEventListener("click", () => {
    const rest = FLASHCARDS.filter(c => (cardFilter === "الكل" || c.cat === cardFilter) && !state.cards[c.id]);
    if (!rest.length) {
      toast("كله محفوظ! جرّب تكرار الفلتر أو امتحان نفسك");
      buildCardQueue(false);
    } else {
      buildCardQueue(true);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.code !== "Space" && e.code !== "Enter") return;
    const cardsView = $("#view-cards");
    if (!cardsView || !cardsView.classList.contains("active")) return;
    const active = document.activeElement;
    const tag = (active && active.tagName) || "";
    if (active !== card && active !== document.body) return;
    if (tag === "BUTTON" || tag === "TEXTAREA" || tag === "INPUT") return;
    e.preventDefault();
    card.click();
  });
}

/* ============ QUIZ ============ */
function quizBest() { return state.quiz.best || 0; }
function quizCategories() { return Array.from(new Set(QUIZ.map(q => q.cat))); }

function renderQuizIntro() {
  $("#quizIntro").hidden = false;
  $("#quizRunner").hidden = true;
  $("#quizResult").hidden = true;
  const s = state.quiz.session;
  const canResume = s && s.ids && s.idx < s.ids.length;
  const resumeBtn = $("#quizResume");
  resumeBtn.hidden = !canResume;
  const reviewBtn = $("#quizReviewBest");
  reviewBtn.hidden = state.quiz.lastScore === null || state.quiz.lastScore === undefined;
  if (s && canResume) {
    resumeBtn.textContent = `كمّل المحاولة (${s.idx + 1} / ${s.ids.length})`;
  }
  const top = $("#quizBestTop"); if (top) top.textContent = quizBest() + "%";
}

function startQuizSession(ids, mode = "all") {
  state.quiz.session = { ids: ids.slice(), idx: 0, answers: {}, correctCount: 0, mode };
  save();
  $("#quizIntro").hidden = true;
  $("#quizResult").hidden = true;
  $("#quizRunner").hidden = false;
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const s = state.quiz.session;
  if (!s) { renderQuizIntro(); return; }
  if (s.idx >= s.ids.length) { finishQuiz(); return; }
  const q = QUIZ.find(x => x.id === s.ids[s.idx]);
  const total = s.ids.length;
  $("#quizIndex").textContent = s.idx + 1;
  $("#quizTotal").textContent = total;
  $("#quizCat").textContent = q.cat;
  $("#quizCorrectSoFar").textContent = s.correctCount;
  $("#quizProgressBar").style.width = (s.idx / total * 100) + "%";
  $("#quizQuestion").innerHTML = q.q;
  $("#quizFeedback").hidden = true;
  $("#quizNext").hidden = true;
  const letters = ["A", "B", "C", "D", "E"];
  const opts = $("#quizOptions");
  opts.innerHTML = q.options.map((opt, i) =>
    `<button class="option" data-opt="${i}" type="button">
      <span class="opt-letter">${letters[i]}</span>
      <span class="opt-text">${opt}</span>
      <span class="opt-mark"></span>
    </button>`
  ).join("");

  const existing = s.answers[q.id];
  if (existing) paintAnswered(q, existing.selected, true);
}

function onOptionClick(e) {
  const btn = e.target.closest(".option");
  if (!btn || btn.disabled) return;
  const s = state.quiz.session;
  if (!s) return;
  const q = QUIZ.find(x => x.id === s.ids[s.idx]);
  const selected = Number(btn.dataset.opt);
  const correct = selected === q.answer;
  if (s.answers[q.id]) return;
  s.answers[q.id] = { selected, correct };
  if (correct) s.correctCount++;
  save();
  paintAnswered(q, selected, false);
}

function paintAnswered(q, selected, fromRestore) {
  const s = state.quiz.session;
  const opts = $$("#quizOptions .option");
  const letters = ["A", "B", "C", "D", "E"];
  opts.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) {
      btn.classList.add("correct");
      btn.querySelector(".opt-mark").textContent = "✓";
    } else if (i === selected && i !== q.answer) {
      btn.classList.add("wrong");
      btn.querySelector(".opt-mark").textContent = "✕";
    } else {
      btn.classList.add("dim");
    }
  });
  const correct = selected === q.answer;
  const fb = $("#quizFeedback");
  fb.hidden = false;
  fb.classList.toggle("bad", !correct);
  $("#quizFeedbackTitle").textContent = correct ? "إجابة صحيحة ✓" : `الإجابة الصح: ${letters[q.answer]}) ${q.options[q.answer]}`;
  $("#quizExplanation").innerHTML = q.explain;
  $("#quizCorrectSoFar").textContent = s.correctCount;
  const nextBtn = $("#quizNext");
  nextBtn.hidden = false;
  nextBtn.textContent = s.idx >= s.ids.length - 1 ? "شوف النتيجة ←" : "السؤال اللي بعده ←";
}

function finishQuiz() {
  const s = state.quiz.session;
  if (!s) return;
  const total = s.ids.length;
  const correct = s.correctCount;
  const pct = Math.round((correct / total) * 100);
  const wrong = s.ids.filter(id => !(s.answers[id] && s.answers[id].correct));
  const cats = {};
  s.ids.forEach(id => {
    const q = QUIZ.find(x => x.id === id);
    if (!q) return;
    if (!cats[q.cat]) cats[q.cat] = { correct: 0, total: 0 };
    cats[q.cat].total++;
    if (s.answers[id] && s.answers[id].correct) cats[q.cat].correct++;
  });
  if (pct > state.quiz.best) state.quiz.best = pct;
  state.quiz.lastScore = pct;
  state.quiz.lastTotal = total;
  state.quiz.lastCorrect = correct;
  state.quiz.lastWrong = wrong;
  state.quiz.lastCats = cats;
  state.quiz.session = null;
  save();
  updateProgress();
  renderQuizIntro();
  renderQuizResult(pct, correct, total, cats, wrong);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuizResult(pct, correct, total, cats = state.quiz.lastCats, wrong = state.quiz.lastWrong) {
  $("#quizIntro").hidden = true;
  $("#quizRunner").hidden = true;
  const res = $("#quizResult");
  res.hidden = false;
  $("#resultScore").textContent = pct + "%";
  $("#resultRing").style.setProperty("--p", pct);
  let title, sub;
  if (pct >= 85) { title = "أسطورة! جاهز للامتحان 🏆"; sub = `جاوبت ${correct} من ${total} صح. حافظ على مستواك وراجع الغلط بس.`; }
  else if (pct >= 70) { title = "حلو جدًا — لسه مراجعة صغيرة"; sub = `جاوبت ${correct} من ${total} صح. ركّز على المحاور اللي تحت.`; }
  else if (pct >= 50) { title = "متوسط… محتاج تراجع"; sub = `جاوبت ${correct} من ${total} صح. ارجع للدروس الضعيفة وحل تاني.`; }
  else { title = "لازم نرجع للدروس"; sub = `جاوبت ${correct} من ${total} صح. ابدأ بالأساسيات وبعدين رجّع الامتحان.`; }
  $("#resultTitle").textContent = title;
  $("#resultSub").textContent = sub;
  const catMap = cats && Object.keys(cats).length ? cats : {};
  $("#resultBreakdown").innerHTML = Object.entries(catMap).map(([cat, v]) => {
    const p = Math.round(v.correct / v.total * 100);
    return `<div class="cat-res">
      <div class="cat-res-top"><span>${cat}</span><b>${v.correct}/${v.total} · ${p}%</b></div>
      <div class="bar"><i style="width:${p}%"></i></div>
    </div>`;
  }).join("");
  const rw = $("#quizRetryWrong");
  rw.disabled = !wrong.length;
  rw.style.opacity = wrong.length ? "1" : ".45";
  rw.textContent = wrong.length ? `إعادة الغلط بس (${wrong.length})` : "لا يوجد غلط 🎉";
}

function bindQuizEvents() {
  $("#quizOptions").addEventListener("click", onOptionClick);
  $("#quizStart").addEventListener("click", () => {
    startQuizSession(shuffle(QUIZ.map(q => q.id)), "all");
  });
  $("#quizResume").addEventListener("click", () => {
    if (!state.quiz.session) return;
    $("#quizIntro").hidden = true;
    $("#quizResult").hidden = true;
    $("#quizRunner").hidden = false;
    renderQuestion();
  });
  $("#quizReviewBest").addEventListener("click", () => {
    if (state.quiz.lastScore === null || state.quiz.lastScore === undefined) return;
    renderQuizResult(state.quiz.lastScore, state.quiz.lastCorrect ?? 0, state.quiz.lastTotal ?? 0);
  });
  $("#quizNext").addEventListener("click", () => {
    const s = state.quiz.session;
    if (!s) return;
    if (s.idx >= s.ids.length - 1) { finishQuiz(); return; }
    s.idx++;
    save();
    renderQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  $("#quizQuit").addEventListener("click", () => {
    save();
    renderQuizIntro();
    toast("المحاولة محفوظة — كمّلها في أي وقت");
  });
  $("#quizRetry").addEventListener("click", () => {
    startQuizSession(shuffle(QUIZ.map(q => q.id)), "all");
  });
  $("#quizRetryWrong").addEventListener("click", () => {
    const wrong = state.quiz.lastWrong || [];
    if (!wrong.length) { toast("مفيش أسئلة غلط — جرب امتحان جديد"); return; }
    startQuizSession(shuffle(wrong), "wrong");
  });
  $("#quizBackToIntro").addEventListener("click", () => renderQuizIntro());
}

/* ============ STAT LAB ============ */
function toLatinDigits(str) {
  return str.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
            .replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
}
function percentile(sorted, p) {
  const n = sorted.length;
  const loc = (n + 1) * p / 100;
  if (loc <= 1) return sorted[0];
  if (loc >= n) return sorted[n - 1];
  if (Number.isInteger(loc)) return sorted[loc - 1];
  const lo = Math.floor(loc);
  const hi = Math.ceil(loc);
  // زي المحاضرة: لو الموقع بين رتبتين، متوسط القيمة عند الرتبتين المحيطتين
  return (sorted[lo - 1] + sorted[hi - 1]) / 2;
}
function fmtNum(x, digits = 2) {
  if (!isFinite(x)) return "—";
  const r = Math.round(x * Math.pow(10, digits)) / Math.pow(10, digits);
  return String(r);
}
function computeStats(values) {
  const n = values.length;
  const sorted = values.slice().sort((a, b) => a - b);
  const sum = values.reduce((a, b) => a + b, 0);
  const mean = sum / n;
  const median = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
  const freq = new Map();
  values.forEach(v => freq.set(v, (freq.get(v) || 0) + 1));
  let maxFreq = 0;
  freq.forEach(f => { if (f > maxFreq) maxFreq = f; });
  let modes = [];
  if (maxFreq > 1) freq.forEach((f, v) => { if (f === maxFreq) modes.push(v); });
  const min = sorted[0], max = sorted[n - 1];
  const q1 = percentile(sorted, 25);
  const q3 = percentile(sorted, 75);
  const iqr = q3 - q1;
  const ss = values.reduce((a, v) => a + Math.pow(v - mean, 2), 0);
  const popVar = ss / n;
  const popSD = Math.sqrt(popVar);
  const sampleVar = n > 1 ? ss / (n - 1) : 0;
  const sampleSD = Math.sqrt(sampleVar);
  const cv = mean !== 0 ? (sampleSD / mean) * 100 : NaN;
  const sk = sampleSD > 0 ? 3 * (mean - median) / sampleSD : 0;
  const modeText = modes.length ? modes.map(v => fmtNum(v, 4)).join("، ") : "لا يوجد";
  const modeType = !modes.length ? "No mode" : modes.length === 1 ? "Unimodal" : modes.length === 2 ? "Bimodal" : "Multimodal";
  const shape = sk > 0.01 ? "موجب / يمين" : sk < -0.01 ? "سالب / يسار" : "متماثل";
  return {
    n, sum, mean, median, modes, modeText, modeType, min, max, range: max - min,
    q1, q3, iqr, popVar, popSD, sampleVar, sampleSD, cv, sk, shape, sorted
  };
}

function renderBoxPlot(st) {
  const wrap = $("#boxplotWrap");
  const lo = st.min, hi = st.max;
  const span = (hi - lo) || 1;
  const pad = span * 0.06;
  const dMin = lo - pad, dMax = hi + pad;
  const W = 440, xL = 30, xR = 410;
  const x = v => xL + ((v - dMin) / (dMax - dMin)) * (xR - xL);
  const sx = (v, pad = 38) => Math.min(Math.max(x(v), pad), W - pad);
  const lowerInner = st.q1 - 1.5 * st.iqr;
  const upperInner = st.q3 + 1.5 * st.iqr;
  const lowerOuter = st.q1 - 3 * st.iqr;
  const upperOuter = st.q3 + 3 * st.iqr;
  const inRange = st.sorted.filter(v => v >= lowerInner && v <= upperInner);
  const whiskerLow = inRange.length ? Math.min(...inRange) : st.q1;
  const whiskerHigh = inRange.length ? Math.max(...inRange) : st.q3;
  const outliers = st.sorted.filter(v => v < lowerInner || v > upperInner);
  const yAxis = 172, yBoxTop = 88, yBoxH = 62, yMid = yBoxTop + yBoxH / 2;

  let svg = `<svg viewBox="0 0 ${W} 206" role="img" aria-label="Box plot للبيانات">
    <line x1="${xL - 14}" y1="${yAxis}" x2="${xR + 14}" y2="${yAxis}" stroke="#191a17" stroke-width="2"/>
    <line x1="${x(whiskerLow)}" y1="${yMid}" x2="${x(st.q1)}" y2="${yMid}" stroke="#191a17" stroke-width="3"/>
    <line x1="${x(st.q3)}" y1="${yMid}" x2="${x(whiskerHigh)}" y2="${yMid}" stroke="#191a17" stroke-width="3"/>
    <line x1="${x(whiskerLow)}" y1="${yMid - 14}" x2="${x(whiskerLow)}" y2="${yMid + 14}" stroke="#191a17" stroke-width="3"/>
    <line x1="${x(whiskerHigh)}" y1="${yMid - 14}" x2="${x(whiskerHigh)}" y2="${yMid + 14}" stroke="#191a17" stroke-width="3"/>
    <rect x="${x(st.q1)}" y="${yBoxTop}" width="${Math.max(3, x(st.q3) - x(st.q1))}" height="${yBoxH}" fill="#ffc83d" stroke="#191a17" stroke-width="2.5" rx="3"/>
    <line x1="${x(st.median)}" y1="${yBoxTop}" x2="${x(st.median)}" y2="${yBoxTop + yBoxH}" stroke="#191a17" stroke-width="3.5"/>
    <text x="${sx(st.median)}" y="${yBoxTop - 10}" text-anchor="middle" font-family="Inter,Arial" font-size="12" font-weight="700" fill="#191a17">Median ${fmtNum(st.median)}</text>
    <text x="${sx(st.q1)}" y="${yBoxTop + yBoxH + 18}" text-anchor="middle" font-family="Inter,Arial" font-size="12" font-weight="700" fill="#191a17">Q1 ${fmtNum(st.q1)}</text>
    <text x="${sx(st.q3)}" y="${yBoxTop + yBoxH + 18}" text-anchor="middle" font-family="Inter,Arial" font-size="12" font-weight="700" fill="#191a17">Q3 ${fmtNum(st.q3)}</text>
    <text x="${sx(whiskerLow)}" y="${yAxis + 22}" text-anchor="middle" font-family="Inter,Arial" font-size="11.5" font-weight="600" fill="#6b695f">Min ${fmtNum(whiskerLow)}</text>
    <text x="${sx(whiskerHigh)}" y="${yAxis + 22}" text-anchor="middle" font-family="Inter,Arial" font-size="11.5" font-weight="600" fill="#6b695f">Max ${fmtNum(whiskerHigh)}</text>`;

  // inner fence dashed lines if within data range
  const drawFence = (val, label) => {
    if (val >= dMin && val <= dMax) {
      const fx = x(val);
      svg += `<line x1="${fx}" y1="24" x2="${fx}" y2="${yAxis}" stroke="#ff5b35" stroke-width="1.5" stroke-dasharray="5 5" opacity=".8"/>
        <text x="${sx(val, 52)}" y="16" text-anchor="middle" font-family="Inter,Arial" font-size="10.5" font-weight="700" fill="#ff5b35">${label} ${fmtNum(val)}</text>`;
    }
  };
  drawFence(lowerInner, "Lower fence");
  drawFence(upperInner, "Upper fence");

  // outliers
  outliers.forEach((v, i) => {
    const ox = x(v);
    const isExtreme = v < lowerOuter || v > upperOuter;
    const oy = 66 - (i % 2) * 15;
    if (isExtreme) {
      svg += `<circle cx="${ox}" cy="${oy}" r="5.5" fill="#ff5b35" stroke="#191a17" stroke-width="1.5"/>
        <text x="${ox}" y="${oy - 9}" text-anchor="middle" font-family="Inter,Arial" font-size="10" font-weight="700" fill="#191a17">${fmtNum(v)}</text>`;
    } else {
      svg += `<circle cx="${ox}" cy="${oy}" r="5.5" fill="#fffdf8" stroke="#191a17" stroke-width="2"/>
        <text x="${ox}" y="${oy - 9}" text-anchor="middle" font-family="Inter,Arial" font-size="10" font-weight="700" fill="#191a17">${fmtNum(v)}</text>`;
    }
  });
  if (!outliers.length) {
    svg += `<text x="${W / 2}" y="42" text-anchor="middle" font-family="Inter,Arial" font-size="11.5" font-weight="600" fill="#1c7a57">No outliers ✓</text>`;
  }
  svg += `</svg><div class="five-strip">
      <span><b>Min</b> ${fmtNum(st.min)}</span>
      <span><b>Q1</b> ${fmtNum(st.q1)}</span>
      <span><b>Median</b> ${fmtNum(st.median)}</span>
      <span><b>Q3</b> ${fmtNum(st.q3)}</span>
      <span><b>Max</b> ${fmtNum(st.max)}</span>
    </div>`;
  wrap.innerHTML = svg;
}

function runLab() {
  const raw = $("#labInput").value;
  const errEl = $("#labError");
  errEl.hidden = true;
  const tokens = toLatinDigits(raw).split(/[\s,;،]+/).filter(Boolean);
  const nums = [];
  for (const t of tokens) {
    const v = Number(t);
    if (!isFinite(v)) {
      errEl.textContent = `القيمة "${t}" مش رقم صحيح. اكتب أرقام مفصولة بمسافة أو فاصلة.`;
      errEl.hidden = false;
      return;
    }
    nums.push(v);
  }
  if (nums.length < 2) {
    errEl.textContent = "اكتب رقمين على الأقل عشان نحسب الإحصاءات.";
    errEl.hidden = false;
    return;
  }
  if (nums.length > 2000) {
    errEl.textContent = "الحد الأقصى 2000 قيمة في الحاسبة.";
    errEl.hidden = false;
    return;
  }
  const st = computeStats(nums);
  const shapeTag = $("#labShapeTag");
  shapeTag.textContent = st.shape;
  shapeTag.className = "tag " + (st.sk > 0.01 ? "tag-orange" : st.sk < -0.01 ? "tag-blue" : "tag-green");
  renderBoxPlot(st);

  const cards = [
    { label: "n", ar: "عدد القيم", value: st.n, sub: "Sample size" },
    { label: "Mean", ar: "المتوسط", value: fmtNum(st.mean, 3), sub: `Σx / n = ${fmtNum(st.sum)} / ${st.n}`, dark: true },
    { label: "Median", ar: "الوسيط", value: fmtNum(st.median, 3), sub: "القيمة الوسطى", accent: true },
    { label: "Mode", ar: "المنوال", value: st.modeText, sub: st.modeType, small: st.modeText.length > 8 },
    { label: "Range", ar: "المدى", value: fmtNum(st.range, 3), sub: `Max − Min = ${fmtNum(st.max)} − ${fmtNum(st.min)}` },
    { label: "IQR", ar: "المدى الربيعي", value: fmtNum(st.iqr, 3), sub: `Q3 − Q1 = ${fmtNum(st.q3)} − ${fmtNum(st.q1)}`, accent: true },
    { label: "Q1", ar: "الربيع الأول", value: fmtNum(st.q1, 3), sub: "P25" },
    { label: "Q3", ar: "الربيع الثالث", value: fmtNum(st.q3, 3), sub: "P75" },
    { label: "Sample SD", ar: "انحراف العينة", value: fmtNum(st.sampleSD, 3), sub: "s = √s²" },
    { label: "Sample Var", ar: "تباين العينة", value: fmtNum(st.sampleVar, 3), sub: "÷ (n − 1)" },
    { label: "Pop. SD", ar: "انحراف المجتمع", value: fmtNum(st.popSD, 3), sub: "σ = √σ²" },
    { label: "Pop. Var", ar: "تباين المجتمع", value: fmtNum(st.popVar, 3), sub: "÷ N" },
    { label: "CV", ar: "معامل الاختلاف", value: isFinite(st.cv) ? fmtNum(st.cv, 2) + "%" : "—", sub: "(s / x̄) × 100" },
    { label: "Skewness", ar: "معامل الالتواء", value: fmtNum(st.sk, 3), sub: st.shape, highlight: true }
  ];
  $("#labResults").innerHTML = cards.map(c => `
    <div class="res-card ${c.dark ? "dark" : ""} ${c.accent ? "accent" : ""}">
      <div class="rc-label"><span>${c.label}</span><span class="ar">${c.ar}</span></div>
      <div class="rc-value" ${c.small ? 'style="font-size:15px"' : ""}>${c.value}</div>
      <div class="rc-sub">${c.sub}</div>
    </div>`).join("") + `
    <div class="lab-extra" style="grid-column:1/-1">
      <b>قوانين الحاسبة:</b>
      <code>Q1 = P25 at rank (n+1)×0.25</code> ·
      <code>Q3 = P75 at rank (n+1)×0.75</code> ·
      <code>s² = Σ(x−x̄)²/(n−1)</code> ·
      <code>SK = 3(x̄ − median)/s</code><br>
      <span style="color:var(--muted);font-size:11.5px">الـ Box plot بيستخدم قاعدة 1.5×IQR للـ outliers و3×IQR للـ extremes. النقاط الملوّنة البرتقالي = extreme، والدواير الفاضية = outliers.</span>
    </div>`;
}

function bindLabEvents() {
  const input = $("#labInput");
  let debounce;
  input.addEventListener("input", () => {
    clearTimeout(debounce);
    debounce = setTimeout(runLab, 250);
  });
  $("#labPresets").innerHTML = LAB_PRESETS.map(p => `<button class="preset-chip" data-preset="${p.label}">${p.label}</button>`).join("");
  $("#labPresets").addEventListener("click", (e) => {
    const b = e.target.closest("[data-preset]");
    if (!b) return;
    const p = LAB_PRESETS.find(x => x.label === b.dataset.preset);
    if (!p) return;
    input.value = p.data;
    runLab();
  });
}

/* ============ FORMULAS ============ */
function renderFormulas() {
  const grid = $("#formulaGrid");
  if (!grid) return;
  grid.innerHTML = FORMULAS.map(f => `
    <article class="fml">
      <h3><span class="fml-tag">${f.tag}</span> ${f.title}</h3>
      <p>${f.desc}</p>
      <div class="formula-box">${f.formula}</div>
      <div class="fml-note">${f.note}</div>
    </article>`).join("");
}

/* ============ NAVIGATION ============ */
const VIEWS = ["home", "plan", "lessons", "cards", "quiz", "lab", "formulas"];

function buildMobileNav() {
  const nav = $("#mobileNav");
  if (!nav) return;
  nav.innerHTML = $$("#mainNav .nav-item").map(btn =>
    `<button class="mnav-item" data-view="${btn.dataset.view}">${btn.querySelector("svg").outerHTML}<span>${btn.querySelector("span").textContent}</span></button>`
  ).join("");
}

function applyView(view) {
  if (!VIEWS.includes(view)) view = "home";
  $$(".view").forEach(v => v.classList.toggle("active", v.id === "view-" + view));
  $$("[data-view]").forEach(b => {
    if (b.closest(".nav, .mobile-nav")) b.classList.toggle("active", b.dataset.view === view);
  });
  if (view === "plan") renderPlan();
  if (view === "lessons") { renderLessonNav(); renderLessonContent(); }
  if (view === "cards") { renderCardFilters(); if (!cardQueue.length) buildCardQueue(false); else showCard(); }
  if (view === "quiz") {
    if (state.quiz.session && state.quiz.session.ids) {
      $("#quizIntro").hidden = true;
      $("#quizResult").hidden = true;
      $("#quizRunner").hidden = false;
      renderQuestion();
    } else {
      renderQuizIntro();
    }
  }
  if (view === "lab") runLab();
  if (view === "home") { renderHomePlan(); updateProgress(); }
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}
function navigate(view) {
  if (location.hash.slice(1) === view) applyView(view);
  else location.hash = view;
}

/* ============ INIT ============ */
function init() {
  buildMobileNav();
  tickCountdown();
  setInterval(tickCountdown, 1000);
  updateProgress();
  renderHomePlan();
  renderPlan();
  bindPlanEvents();
  renderLessonNav();
  renderCardFilters();
  bindCardEvents();
  bindQuizEvents();
  bindLabEvents();
  renderFormulas();
  $("#printBtn").addEventListener("click", () => window.print());

  // global nav clicks
  document.addEventListener("click", (e) => {
    const navBtn = e.target.closest("[data-view]");
    if (navBtn && !navBtn.closest(".view")) { navigate(navBtn.dataset.view); return; }
    const goto = e.target.closest("[data-goto]");
    if (goto) { navigate(goto.dataset.goto); return; }
    const goLesson = e.target.closest("[data-lesson]");
    if (goLesson) {
      const idx = LESSONS.findIndex(l => l.id === goLesson.dataset.lesson);
      if (idx !== -1) { state.currentLesson = idx; save(); navigate("lessons"); }
    }
  });
  $("#heroStart").addEventListener("click", () => navigate("lessons"));
  $("#continueBtn").addEventListener("click", () => {
    const next = LESSONS.findIndex(x => !state.lessons[x.id]);
    state.currentLesson = next === -1 ? 0 : next;
    save();
    navigate("lessons");
  });

  window.addEventListener("hashchange", () => applyView(location.hash.slice(1) || "home"));
  applyView(location.hash.slice(1) || "home");
  // initial route may be quiz with session etc.
  if (location.hash.slice(1) === "quiz") applyView("quiz");
}
document.addEventListener("DOMContentLoaded", init);
