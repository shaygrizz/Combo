/**
 * app.js
 * -----------------------------------------------------------------------
 * Логика квиза. Обычно этот файл менять не нужно — все тексты, вопросы
 * и картинки настраиваются в js/data.js.
 * -----------------------------------------------------------------------
 */

const QUESTIONS_PER_CHAPTER = 10;

/** SVG-заглушки, показываемые пока не подложена настоящая картинка главы */
const FALLBACK_SVG = {
  moon: `<svg viewBox="0 0 100 100" fill="none"><path d="M60 15 A35 35 0 1 0 60 85 A28 28 0 1 1 60 15 Z" fill="#ffd77a"/><circle cx="25" cy="20" r="1.6" fill="#fff"/><circle cx="80" cy="30" r="1.2" fill="#fff"/></svg>`,
  ice: `<svg viewBox="0 0 100 100" fill="none" stroke="#8fe3ff" stroke-width="2.2" stroke-linecap="round"><path d="M50 10 V90 M15 50 H85 M23 23 L77 77 M77 23 L23 77"/><circle cx="50" cy="50" r="6" fill="#e8c47a" stroke="none"/></svg>`,
  turf: `<svg viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="34" stroke="#5ee38a" stroke-width="2"/><path d="M50 20 L38 55 L58 55 L46 82 L70 42 L54 42 Z" fill="#ffd23f"/></svg>`,
};

const EMBLEM_SVG = `
<svg viewBox="0 0 120 120" fill="none">
  <path d="M70 20 A40 40 0 1 0 70 100 A32 32 0 1 1 70 20 Z" fill="#ffd77a" opacity="0.9"/>
    <path d="M60 8 v14 M60 98 v14 M8 60 h14 M98 60 h14"/>
  </g>
</svg>`;

const SKY_ITEMS = {
  moon: [
    { symbol: "🪄", color: "#ffd77a" }, // Moon Stick
    { symbol: "💎", color: "#ffb6d9" }, // Silver Crystal
    { symbol: "🌙", color: "#ffd77a" }, // Crescent Moon
    { symbol: "⭐", color: "#ffe9a8" }, // stars
    { symbol: "✨", color: "#ffb6d9" }, // stars
  ],
  ice: [
    { symbol: "💠", color: "#8fe3ff" }, // Primogem
    { symbol: "❄", color: "#eaf6ff" }, // snowflake
    { symbol: "🧊", color: "#8fe3ff" }, // Cryo Crystal
  ],
  turf: [
    { symbol: "⚽", color: "#5ee38a" }, // football
    { symbol: "👕", color: "#5ee38a" }, // kit
    { symbol: "🏆", color: "#ffd23f" }, // trophy
    { symbol: "⚡", color: "#887435" }, // thunder
  ],
};
const ALL_SKY_ITEMS = [...SKY_ITEMS.moon, ...SKY_ITEMS.ice, ...SKY_ITEMS.turf];

let idx = 0;
let score = 0;
const total = QUESTIONS.length;
let pendingChapter = null;

// ---------- DOM references ----------
const el = {
  startScreen: document.getElementById("startScreen"),
  startBtn: document.getElementById("startBtn"),
  emblem: document.getElementById("emblem"),
  progressShell: document.getElementById("progressShell"),
  progressFill: document.getElementById("progressFill"),
  progressLabel: document.getElementById("progressLabel"),
  chapterCard: document.getElementById("chapterCard"),
  chapterEyebrow: document.getElementById("chapterEyebrow"),
  chapterTitle: document.getElementById("chapterTitle"),
  chapterBanner: document.getElementById("chapterBanner"),
  chapterImg: document.getElementById("chapterImg"),
  chapterFallback: document.getElementById("chapterFallback"),
  chapterContinueBtn: document.getElementById("chapterContinueBtn"),
  quizCard: document.getElementById("quizCard"),
  finalCard: document.getElementById("finalCard"),
  themeTag: document.getElementById("themeTag"),
  qNum: document.getElementById("qNum"),
  qText: document.getElementById("qText"),
  optionsEl: document.getElementById("options"),
  factEl: document.getElementById("fact"),
  nextBtn: document.getElementById("nextBtn"),
  scoreText: document.getElementById("scoreText"),
  prizeBtn: document.getElementById("prizeBtn"),
  prizeReveal: document.getElementById("prizeReveal"),
};

// ---------- static text from CONFIG ----------
document.getElementById("forTitle").textContent = CONFIG.title;
document.getElementById("forSub").textContent = CONFIG.subtitle;
document.getElementById("footerSignature").textContent = CONFIG.footerSignature;
document.getElementById("finalTitle").textContent = CONFIG.finalTitle;
document.getElementById("finalSubtitle").textContent = CONFIG.finalSubtitle;
el.prizeBtn.textContent = CONFIG.prizeButtonLabel;
el.prizeReveal.textContent = CONFIG.prizeText;
el.progressLabel.textContent = `0 / ${total}`;
el.emblem.innerHTML = EMBLEM_SVG;

// ---------- decorative sky (stars + falling flakes) ----------
function buildSky() {
  const sky = document.getElementById("sky");

  for (let i = 0; i < 60; i++) {
    const s = document.createElement("div");
    s.className = "star";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.animationDelay = Math.random() * 3 + "s";
    sky.appendChild(s);
  }

  renderFlakes(ALL_SKY_ITEMS);
}
/** Перерисовывает падающие предметы фона заданным набором (обычное медленное
 *  падение сверху вниз — без сложной физики, просто CSS-анимация). */
function renderFlakes(items, count = 24) {
  const sky = document.getElementById("sky");
  sky.querySelectorAll(".flake").forEach((el) => el.remove());

  for (let i = 0; i < count; i++) {
    const item = items[Math.floor(Math.random() * items.length)];
    const f = document.createElement("div");
    f.className = "flake";
    f.textContent = item.symbol;
    f.style.left = Math.random() * 100 + "%";
    f.style.animationDuration = 8 + Math.random() * 10 + "s";
    f.style.animationDelay = Math.random() * 10 + "s";
    f.style.fontSize = 12 + Math.random() * 11 + "px";
    f.style.filter = `drop-shadow(0 0 5px ${item.color})`;
    sky.appendChild(f);
  }
}

// ---------- chapter interstitial ----------
function showChapter(themeKey) {
  pendingChapter = themeKey;
  const meta = CHAPTER_META[themeKey];

  document.body.dataset.theme = themeKey;
  el.chapterEyebrow.textContent = meta.label;
  el.chapterTitle.textContent = meta.title;
  el.chapterImg.style.display = "block";
  el.chapterImg.src = CHAPTER_IMAGES[themeKey];
  el.chapterFallback.style.display = "none";
  el.chapterFallback.innerHTML = FALLBACK_SVG[themeKey];
  el.chapterBanner.className = "banner " + themeKey;

  el.chapterCard.style.display = "block";
  el.quizCard.style.display = "none";
  el.finalCard.style.display = "none";
   renderFlakes(SKY_ITEMS[themeKey]);
}

// ---------- quiz question rendering ----------
function renderQuestion() {
  const item = QUESTIONS[idx];
  el.factEl.classList.remove("show");
  el.factEl.textContent = "";
  el.nextBtn.classList.remove("show");

  const meta = CHAPTER_META[item.theme];
  document.body.dataset.theme = item.theme;
  el.themeTag.textContent = meta.tagLabel;
  el.themeTag.className = "theme-tag " + meta.tagClass;

  const chapterIndex = Math.floor(idx / QUESTIONS_PER_CHAPTER);
  const questionInChapter = idx - chapterIndex * QUESTIONS_PER_CHAPTER;
  el.qNum.textContent = `Question ${questionInChapter + 1} of ${QUESTIONS_PER_CHAPTER} — ${meta.title}`;
  el.qText.textContent = item.q;

  el.optionsEl.innerHTML = "";
  item.opts.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "opt";
    btn.textContent = opt;
    btn.addEventListener("click", () => selectAnswer(i));
    el.optionsEl.appendChild(btn);
  });

  el.progressFill.style.width = (idx / total) * 100 + "%";
  el.progressLabel.textContent = `${idx} / ${total}`;
}

function selectAnswer(i) {
  const item = QUESTIONS[idx];
  const buttons = el.optionsEl.querySelectorAll(".opt");

  buttons.forEach((b, bi) => {
    b.disabled = true;
    if (bi === item.a) b.classList.add("correct");
    else if (bi === i) b.classList.add("wrong");
  });

  if (i === item.a) score++;

  if (window.YevaCrystals) YevaCrystals.award("quiz-q" + idx, 1);

  el.factEl.textContent = item.fact;
  el.factEl.classList.add("show");
  el.nextBtn.classList.add("show");
}

function goToNextQuestion() {
  idx++;

  // Показываем интерлюдию главы на границах глав (после каждых 10 вопросов),
  // кроме самой последней главы — там сразу переходим к финалу.
  const themeKeys = Object.keys(CHAPTER_META);
  const nextChapterStart = themeKeys
    .slice(1)
    .map((_, i) => (i + 1) * QUESTIONS_PER_CHAPTER);

  if (nextChapterStart.includes(idx)) {
    const chapterIndex = idx / QUESTIONS_PER_CHAPTER;
    showChapter(themeKeys[chapterIndex]);
    return;
  }

  if (idx < total) {
    renderQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  document.body.dataset.theme = "final";
  el.progressFill.style.width = "100%";
  el.progressLabel.textContent = `${total} / ${total}`;
  el.quizCard.style.display = "none";
  el.finalCard.style.display = "flex";
  el.scoreText.textContent = `Correct answers: ${score} / ${total}`;
  launchConfetti();
}

// ---------- confetti ----------
function launchConfetti() {
  const symbols = ["✦", "❄", "💫", "🦆", "✧", "🌙", "⚡"];
  for (let i = 0; i < 40; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    c.style.left = Math.random() * 100 + "vw";
    c.style.animationDuration = 2.5 + Math.random() * 2.5 + "s";
    c.style.fontSize = 12 + Math.random() * 14 + "px";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 5200);
  }
}

// ---------- event wiring ----------
el.startBtn.addEventListener("click", () => {
  el.startScreen.style.display = "none";
  el.progressShell.style.display = "flex";
  showChapter(Object.keys(CHAPTER_META)[0]);
});

el.chapterContinueBtn.addEventListener("click", () => {
  el.chapterCard.style.display = "none";
  el.quizCard.style.display = "block";
  renderQuestion();
});

el.nextBtn.addEventListener("click", goToNextQuestion);

el.prizeBtn.addEventListener("click", () => {
  el.prizeReveal.classList.add("show");
  launchConfetti();
});

buildSky();
