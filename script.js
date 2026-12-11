/* =========================================================
   Claude AI — Interaktywny Quiz (Anthropic Edition 2026)
   12 pytań | 5 typów zadań | Automatyczne sprawdzanie
   ========================================================= */

const QUIZ_QUESTIONS = [
  {
    id: 1,
    type: "single",
    category: "Historia",
    question: "Na cześć którego wybitnego naukowca została nazwana rodzina modeli AI Claude firmy Anthropic?",
    instruction: "Wybierz jedną poprawną odpowiedź.",
    options: [
      "Claude Shannon — amerykański matematyk i ojciec teorii informacji",
      "Claude Monet — francuski malarz i współtwórca impresjonizmu",
      "Claude Lévi-Strauss — francuski antropolog i twórca strukturalizmu",
      "Claude Bernard — pionier fizjologii eksperymentalnej"
    ],
    correctIndex: 0,
    explanation:
      "Nazwa „Claude” stanowi hołd dla Claude’a Shannona, amerykańskiego matematyka i inżyniera nazywanego ojcem teorii informacji. Mimo francusko brzmiącego imienia, Claude jest rozwijany przez amerykańską firmę Anthropic z siedzibą w San Francisco."
  },
  {
    id: 2,
    type: "single",
    category: "Historia",
    question: "Kto stanął na czele grupy byłych badaczy OpenAI, zakładając Anthropic w styczniu 2021 roku?",
    instruction: "Wybierz jedną poprawną odpowiedź.",
    options: [
      "Sam Altman i Greg Brockman",
      "Rodzeństwo Dario Amodei (CEO) i Daniela Amodei (President)",
      "Demis Hassabis i Shane Legg",
      "Arthur Mensch i Guillaume Lample"
    ],
    correctIndex: 1,
    explanation:
      "Anthropic powstało w styczniu 2021 roku z inicjatywy siedmiorga byłych pracowników OpenAI, na czele z rodzeństwem Dario Amodei (wcześniej wiceprezesem ds. badań w OpenAI) oraz Danielą Amodei. Firma działa jako Public Benefit Corporation (PBC) skupiona na bezpieczeństwie AI."
  },
  {
    id: 3,
    type: "boolean",
    category: "Bezpieczeństwo AI",
    question: "Technika „Constitutional AI” opracowana przez Anthropic wykorzystuje jawnie spisany zbiór zasad (Konstytucję Claude’a), dzięki czemu model może samodzielnie oceniać i korygować własne odpowiedzi w trakcie treningu.",
    instruction: "Oceń, czy powyższe stwierdzenie jest prawdziwe, czy fałszywe.",
    correctAnswer: true,
    explanation:
      "Prawda! Constitutional AI (CAI) to flagowe podejście Anthropic do bezpiecznego wyrównywania modeli (alignment). Zamiast opierać się wyłącznie na ręcznym ocenianiu przez ludzi (RLHF), model korzysta z jawnej Konstytucji wyjaśniającej zasady i stojące za nimi powody, aby generować syntetyczne dane treningowe i lepiej generalizować osąd w nowych sytuacjach."
  },
  {
    id: 4,
    type: "multiple",
    category: "Rodzina modeli",
    question: "Które z poniższych nazw należą do oficjalnych półek (serii) modeli Claude firmy Anthropic?",
    instruction: "Zaznacz WSZYSTKIE poprawne odpowiedzi (więcej niż jedną).",
    options: [
      "Haiku",
      "Sonnet",
      "Opus",
      "Fable",
      "Flash",
      "Nova"
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      "Anthropic korzysta z literackich nazw półek modeli: Haiku (najszybszy i najtańszy), Sonnet (zbalansowany), Opus (zaawansowane programowanie i złożone analizy) oraz wprowadzony w 2026 roku Fable (wraz z wariantem badawczym Mythos) do najtrudniejszych wielogodzinnych zadań. „Flash” to linia Google Gemini, a „Nova” to modele Amazona."
  },
  {
    id: 5,
    type: "matching",
    category: "Rodzina modeli",
    question: "Dopasuj każdą półkę modeli Claude do jej głównego zastosowania i charakterystyki:",
    instruction: "Wybierz pasujący opis z listy rozwijanej dla każdej z czterech linii modeli.",
    pairs: [
      {
        term: "Claude Haiku",
        match: "Najszybszy i najtańszy model do masowych zadań (klasyfikacja, ekstrakcja, chatboty)"
      },
      {
        term: "Claude Sonnet",
        match: "Optymalny balans szybkości, kosztów i jakości w codziennej pracy i pisaniu treści"
      },
      {
        term: "Claude Opus",
        match: "Domyślny wybór do zaawansowanego kodowania agentowego i złożonej analizy"
      },
      {
        term: "Claude Fable",
        match: "Najpotężniejsza półka przeznaczona do wielogodzinnych, najtrudniejszych zadań badawczych"
      }
    ],
    explanation:
      "Dobór właściwej półki pozwala zoptymalizować relację jakości do kosztu. W generacji 5 / 5.5 różnice cenowe w API sięgają kilkudziesięciu razy — od 0,10 USD/MTok wejścia w Haiku 5.5, przez 2 USD w Sonnet 5.5 i 4 USD w Opus 5.5, aż po 8 USD w Fable 5.2."
  },
  {
    id: 6,
    type: "text",
    category: "Protokół MCP",
    question: "Jak brzmi trzyliterowy skrót otwartego standardu ogłoszonego przez Anthropic w listopadzie 2024 roku, który ujednolica łączenie modeli AI z zewnętrznymi bazami danych i narzędziami (rozwiązując problem „N×M”)?",
    instruction: "Wpisz 3-literowy skrót lub pełną nazwę po angielsku (wielkość liter nie ma znaczenia).",
    placeholder: "np. skrót trzyliterowy...",
    acceptedAnswers: ["mcp", "model context protocol"],
    displayAnswer: "MCP (Model Context Protocol)",
    explanation:
      "Chodzi o MCP — Model Context Protocol. Został udostępniony 25 listopada 2024 roku jako otwarty standard komunikacji oparty na JSON-RPC 2.0. Zyskał powszechną adopcję w branży (m.in. OpenAI, Google, Microsoft, VS Code), a w grudniu 2025 roku Anthropic przekazał go pod opiekę Agentic AI Foundation w ramach Linux Foundation."
  },
  {
    id: 7,
    type: "single",
    category: "Ekosystem i funkcje",
    question: "Jakie jest główne zadanie funkcji Artifacts dostępnej w Claude oraz w Claude Code?",
    instruction: "Wybierz jedną poprawną odpowiedź.",
    options: [
      "Renderowanie na żywo samodzielnych, interaktywnych treści (stron HTML, aplikacji, wykresów SVG, dokumentów) obok rozmowy lub jako żywej strony",
      "Automatyczne usuwanie starszych wątków z konta użytkownika po upływie 7 dni",
      "Trenowanie lokalnych wag sieci neuronowej na karcie graficznej użytkownika",
      "Tłumaczenie strumieni audio na żywo wyłącznie dla rozmów telefonicznych"
    ],
    correctIndex: 0,
    explanation:
      "Artifacts przenoszą złożone wyniki pracy (kod, wizualizacje, interaktywne prototypy, dokumenty) do dedykowanego widoku na żywo. Od 2026 roku Artifacts działają także w Claude Code, umożliwiając publikowanie prywatnych, interaktywnych stron z postępami sesji zespołu bezpośrednio z terminala."
  },
  {
    id: 8,
    type: "boolean",
    category: "Specyfikacja",
    question: "Aktualne modele z rodziny Claude 5 / 5.5 (Fable 5.2, Opus 5.5, Sonnet 5.5 oraz Haiku 5.5) dysponują oknem kontekstowym o wielkości 1 miliona tokenów.",
    instruction: "Oceń, czy powyższe stwierdzenie jest prawdziwe, czy fałszywe.",
    correctAnswer: true,
    explanation:
      "Prawda! Starsze generacje (jak Claude 3.5 czy wcześniejsze warianty 4.x) pracowały domyślnie na oknie 200 tys. tokenów. Obecna generacja (Fable 5.2, Opus 5.5, Sonnet 5.5 i Haiku 5.5) oferuje standardowe okno kontekstowe 1M tokenów oraz do 128 tys. tokenów wyjściowych."
  },
  {
    id: 9,
    type: "multiple",
    category: "Protokół MCP",
    question: "Które trzy podstawowe prymitywy (capabilities) może udostępniać serwer w architekturze Model Context Protocol (MCP)?",
    instruction: "Zaznacz WSZYSTKIE poprawne odpowiedzi.",
    options: [
      "Tools (narzędzia / funkcje wykonywane przez serwer)",
      "Resources (zasoby danych do odczytu, np. pliki lub rekordy baz)",
      "Prompts (wielokrotnego użytku szablony promptów)",
      "GPU Shaders (kod uruchamiany na jednostkach renderujących)",
      "Kernel Drivers (sterowniki jądra systemu operacyjnego)"
    ],
    correctIndices: [0, 1, 2],
    explanation:
      "Specyfikacja MCP wyróżnia trzy podstawowe możliwości serwerowe: Tools (akcje, które agent może wywołać, np. wysłanie zapytania lub stworzenie PR), Resources (strukturalny kontekst do odczytu) oraz Prompts (predefiniowane szablony interakcji)."
  },
  {
    id: 10,
    type: "matching",
    category: "Ekosystem i funkcje",
    question: "Dopasuj narzędzia i mechanizmy ekosystemu Claude do ich właściwych definicji:",
    instruction: "Wybierz pasującą definicję dla każdego z czterech pojęć.",
    pairs: [
      {
        term: "Claude Code",
        match: "Agentowe narzędzie programistyczne w terminalu i IDE, analizujące całe repozytorium"
      },
      {
        term: "Computer Use",
        match: "Zdolność modelu do odczytu ekranu, poruszania kursorem i obsługi interfejsu GUI"
      },
      {
        term: "Constitutional AI",
        match: "Metoda wyrównywania (alignment) oparta na jawnej konstytucji zasad i wartości"
      },
      {
        term: "Adaptive Thinking",
        match: "Dynamiczne dostosowywanie głębokości rozumowania (effort) do trudności zadania"
      }
    ],
    explanation:
      "Te cztery filary pokazują kierunek rozwoju Anthropic: bezpieczne podstawy (Constitutional AI), elastyczne rozumowanie (Adaptive Thinking) oraz praktyczne zdolności agentowe w pracy programistycznej (Claude Code) i obsłudze oprogramowania (Computer Use)."
  },
  {
    id: 11,
    type: "single",
    category: "Ekosystem i funkcje",
    question: "Czym jest Claude Code w ofercie firmy Anthropic?",
    instruction: "Wybierz jedną poprawną odpowiedź.",
    options: [
      "Nowym, autorskim językiem programowania zastępującym TypeScript",
      "Agentowym narzędziem dla programistów (CLI / IDE), które czyta całą bazę kodu, edytuje pliki, uruchamia testy i obsługuje Git",
      "Wtyczką do szyfrowania poczty e-mail w przeglądarce",
      "Systemem operacyjnym stworzonym specjalnie dla centrów danych"
    ],
    correctIndex: 1,
    explanation:
      "Claude Code (zainicjowany w Anthropic m.in. przez Borisa Chernego) to agentowy asystent programistyczny działający bezpośrednio w środowisku developerskim. Potrafi przeszukiwać repozytorium, planować zmiany w wielu plikach, uruchamiać komendy powłoki i korzystać z subagentów oraz serwerów MCP."
  },
  {
    id: 12,
    type: "text",
    category: "Historia",
    question: "Jak nazywa się firma (Public Benefit Corporation z San Francisco), której nazwa nawiązuje do zasady antropicznej w fizyce i która tworzy modele Claude?",
    instruction: "Wpisz nazwę firmy (wielkość liter nie ma znaczenia).",
    placeholder: "Wpisz nazwę firmy...",
    acceptedAnswers: ["anthropic", "anthropic pbc", "anthropic ai"],
    displayAnswer: "Anthropic",
    explanation:
      "Twórcą Claude’a jest amerykańska firma Anthropic (Anthropic, PBC). Nazwa nawiązuje do zasady antropicznej w fizyce i kosmologii, podkreślając skupienie na tym, by zaawansowane systemy AI pozostawały w zgodzie z ludzkimi wartościami i dobrem człowieka."
  }
];

const TYPE_LABELS = {
  single: "Jednokrotny wybór",
  multiple: "Wielokrotny wybór",
  boolean: "Prawda / Fałsz",
  matching: "Dopasowanie par",
  text: "Odpowiedź tekstowa"
};

const STORAGE_KEYS = {
  THEME: "claude_quiz_theme",
  BEST_SCORE: "claude_quiz_best_score"
};

/* =========================================================
   State
   ========================================================= */

const state = {
  questions: [],
  currentIndex: 0,
  score: 0,
  checked: false,
  selectedSingle: null,
  selectedMultiple: new Set(),
  selectedBoolean: null,
  matchingSelections: {},
  matchingOptionPool: [],
  textValue: "",
  history: [],
  timerSeconds: 0,
  timerInterval: null,
  activeFilter: "all"
};

/* =========================================================
   DOM Elements
   ========================================================= */

const dom = {
  brandHome: document.getElementById("brand-home"),
  themeToggleBtn: document.getElementById("theme-toggle-btn"),
  restartHeaderBtn: document.getElementById("restart-header-btn"),

  startScreen: document.getElementById("start-screen"),
  quizScreen: document.getElementById("quiz-screen"),
  resultScreen: document.getElementById("result-screen"),

  shuffleToggle: document.getElementById("shuffle-toggle"),
  bestScoreChip: document.getElementById("best-score-chip"),
  bestScoreValue: document.getElementById("best-score-value"),
  startBtn: document.getElementById("start-btn"),

  questionCounter: document.getElementById("question-counter"),
  questionCategory: document.getElementById("question-category"),
  timerDisplay: document.getElementById("timer-display"),
  liveScore: document.getElementById("live-score"),
  progressBarContainer: document.getElementById("progress-bar-container"),
  progressFill: document.getElementById("progress-fill"),

  questionCard: document.getElementById("question-card"),
  questionTypeBadge: document.getElementById("question-type-badge"),
  keyboardHint: document.getElementById("keyboard-hint"),
  questionText: document.getElementById("question-text"),
  questionInstruction: document.getElementById("question-instruction"),
  answerArea: document.getElementById("answer-area"),

  feedbackBox: document.getElementById("feedback-box"),
  feedbackIcon: document.getElementById("feedback-icon"),
  feedbackTitle: document.getElementById("feedback-title"),
  feedbackExplanation: document.getElementById("feedback-explanation"),

  checkBtn: document.getElementById("check-btn"),
  nextBtn: document.getElementById("next-btn"),
  nextBtnLabel: document.getElementById("next-btn-label"),

  scoreRingProgress: document.getElementById("score-ring-progress"),
  resultPercent: document.getElementById("result-percent"),
  resultFraction: document.getElementById("result-fraction"),
  resultRank: document.getElementById("result-rank"),
  resultTitle: document.getElementById("result-heading"),
  resultMessage: document.getElementById("result-message"),
  metricCorrect: document.getElementById("metric-correct"),
  metricWrong: document.getElementById("metric-wrong"),
  metricTime: document.getElementById("metric-time"),
  metricBest: document.getElementById("metric-best"),
  categoryBreakdown: document.getElementById("category-breakdown"),

  retryBtn: document.getElementById("retry-btn"),
  homeBtn: document.getElementById("home-btn"),
  filterPills: document.querySelectorAll(".filter-pill"),
  reviewList: document.getElementById("review-list"),
  confettiCanvas: document.getElementById("confetti-canvas")
};

/* =========================================================
   Utilities
   ========================================================= */

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function normalizeText(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:"'()]/g, "")
    .replace(/\s+/g, " ");
}

function getBestScore() {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.BEST_SCORE);
    return stored ? parseInt(stored, 10) : null;
  } catch {
    return null;
  }
}

function saveBestScore(score) {
  try {
    const currentBest = getBestScore();
    if (currentBest === null || score > currentBest) {
      localStorage.setItem(STORAGE_KEYS.BEST_SCORE, String(score));
      return score;
    }
    return currentBest;
  } catch {
    return score;
  }
}

function refreshBestScoreUI() {
  const best = getBestScore();
  if (best !== null && !Number.isNaN(best)) {
    dom.bestScoreValue.textContent = `${best}/${QUIZ_QUESTIONS.length}`;
    dom.bestScoreChip.classList.remove("hidden");
  } else {
    dom.bestScoreChip.classList.add("hidden");
  }
}

/* =========================================================
   Theme Management
   ========================================================= */

function initTheme() {
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
  } catch {
    savedTheme = null;
  }
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = savedTheme || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, next);
  } catch {
    // Ignore storage quota / private mode issues
  }
}

/* =========================================================
   Navigation & Timer
   ========================================================= */

function showScreen(screenName) {
  dom.startScreen.classList.toggle("active", screenName === "start");
  dom.quizScreen.classList.toggle("active", screenName === "quiz");
  dom.resultScreen.classList.toggle("active", screenName === "result");
  dom.restartHeaderBtn.classList.toggle("hidden", screenName === "start");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startTimer() {
  stopTimer();
  state.timerSeconds = 0;
  dom.timerDisplay.textContent = "00:00";
  state.timerInterval = window.setInterval(() => {
    state.timerSeconds += 1;
    dom.timerDisplay.textContent = formatTime(state.timerSeconds);
  }, 1000);
}

function stopTimer() {
  if (state.timerInterval !== null) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

/* =========================================================
   Quiz Flow
   ========================================================= */

function startQuiz() {
  state.questions = dom.shuffleToggle.checked
    ? shuffleArray(QUIZ_QUESTIONS)
    : [...QUIZ_QUESTIONS];
  state.currentIndex = 0;
  state.score = 0;
  state.history = [];
  state.activeFilter = "all";

  dom.liveScore.textContent = "0";
  showScreen("quiz");
  startTimer();
  renderCurrentQuestion();
}

function resetQuestionSelectionState() {
  state.checked = false;
  state.selectedSingle = null;
  state.selectedMultiple = new Set();
  state.selectedBoolean = null;
  state.matchingSelections = {};
  state.matchingOptionPool = [];
  state.textValue = "";
}

function renderCurrentQuestion() {
  resetQuestionSelectionState();
  const q = state.questions[state.currentIndex];
  const total = state.questions.length;
  const num = state.currentIndex + 1;

  // Update HUD
  dom.questionCounter.textContent = `Pytanie ${num} z ${total}`;
  dom.questionCategory.textContent = q.category;
  dom.progressBarContainer.setAttribute("aria-valuemax", String(total));
  dom.progressBarContainer.setAttribute("aria-valuenow", String(num));
  dom.progressFill.style.width = `${((num - 1) / total) * 100}%`;

  // Update card header & prompt
  dom.questionTypeBadge.textContent = TYPE_LABELS[q.type];
  dom.questionText.textContent = q.question;
  dom.questionInstruction.textContent = q.instruction;

  const hints = {
    single: "Skróty: 1–4 wybór, Enter zatwierdź",
    multiple: "Zaznacz kilka opcji, Enter zatwierdź",
    boolean: "Skróty: 1 Prawda, 2 Fałsz, Enter zatwierdź",
    matching: "Dopasuj wszystkie pary, Enter zatwierdź",
    text: "Wpisz odpowiedź i naciśnij Enter"
  };
  dom.keyboardHint.textContent = hints[q.type] || "";

  // Reset feedback & buttons
  dom.feedbackBox.className = "feedback-box hidden";
  dom.checkBtn.classList.remove("hidden");
  dom.checkBtn.disabled = true;
  dom.nextBtn.classList.add("hidden");
  dom.nextBtnLabel.textContent =
    num === total ? "Zobacz wynik" : "Następne pytanie";

  // Subtle card re-entry animation
  dom.questionCard.style.animation = "none";
  void dom.questionCard.offsetHeight;
  dom.questionCard.style.animation = "fadeSlideUp 260ms cubic-bezier(0.22, 1, 0.36, 1)";

  // Render answers by type
  dom.answerArea.innerHTML = "";
  if (q.type === "single") {
    renderSingleChoice(q);
  } else if (q.type === "multiple") {
    renderMultipleChoice(q);
  } else if (q.type === "boolean") {
    renderBooleanChoice();
  } else if (q.type === "matching") {
    renderMatching(q);
  } else if (q.type === "text") {
    renderTextInput(q);
  }
}

function renderSingleChoice(q) {
  const letters = ["A", "B", "C", "D", "E", "F"];
  q.options.forEach((optionText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.dataset.index = String(idx);
    btn.innerHTML = `
      <span class="option-key">${letters[idx]}</span>
      <span class="option-content"></span>
      <span class="option-status-tag"></span>
    `;
    btn.querySelector(".option-content").textContent = optionText;

    btn.addEventListener("click", () => {
      if (state.checked) return;
      state.selectedSingle = idx;
      dom.answerArea.querySelectorAll(".option-btn").forEach((el, i) => {
        el.classList.toggle("selected", i === idx);
      });
      dom.checkBtn.disabled = false;
    });

    dom.answerArea.appendChild(btn);
  });
}

function renderMultipleChoice(q) {
  q.options.forEach((optionText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn is-checkbox";
    btn.dataset.index = String(idx);
    btn.setAttribute("aria-pressed", "false");
    btn.innerHTML = `
      <span class="option-key"></span>
      <span class="option-content"></span>
      <span class="option-status-tag"></span>
    `;
    btn.querySelector(".option-content").textContent = optionText;

    btn.addEventListener("click", () => {
      if (state.checked) return;
      if (state.selectedMultiple.has(idx)) {
        state.selectedMultiple.delete(idx);
        btn.classList.remove("selected");
        btn.setAttribute("aria-pressed", "false");
        btn.querySelector(".option-key").textContent = "";
      } else {
        state.selectedMultiple.add(idx);
        btn.classList.add("selected");
        btn.setAttribute("aria-pressed", "true");
        btn.querySelector(".option-key").textContent = "✓";
      }
      dom.checkBtn.disabled = state.selectedMultiple.size === 0;
    });

    dom.answerArea.appendChild(btn);
  });
}

function renderBooleanChoice() {
  const grid = document.createElement("div");
  grid.className = "boolean-grid";

  const choices = [
    { value: true, label: "Prawda", symbol: "✓" },
    { value: false, label: "Fałsz", symbol: "✕" }
  ];

  choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn boolean-btn";
    btn.dataset.value = String(choice.value);
    btn.innerHTML = `
      <span class="boolean-symbol" aria-hidden="true">${choice.symbol}</span>
      <span class="boolean-label">${choice.label}</span>
      <span class="option-status-tag"></span>
    `;

    btn.addEventListener("click", () => {
      if (state.checked) return;
      state.selectedBoolean = choice.value;
      grid.querySelectorAll(".boolean-btn").forEach((el) => {
        el.classList.toggle("selected", el.dataset.value === String(choice.value));
      });
      dom.checkBtn.disabled = false;
    });

    grid.appendChild(btn);
  });

  dom.answerArea.appendChild(grid);
}

function renderMatching(q) {
  state.matchingOptionPool = shuffleArray(q.pairs.map((p) => p.match));

  const list = document.createElement("div");
  list.className = "matching-list";

  q.pairs.forEach((pair, idx) => {
    const row = document.createElement("div");
    row.className = "matching-row";
    row.dataset.index = String(idx);

    const termEl = document.createElement("div");
    termEl.className = "matching-term";
    termEl.textContent = pair.term;

    const selectWrap = document.createElement("div");
    selectWrap.className = "matching-select-wrap";

    const select = document.createElement("select");
    select.className = "matching-select";
    select.setAttribute("aria-label", `Dopasowanie dla: ${pair.term}`);

    const placeholderOpt = document.createElement("option");
    placeholderOpt.value = "";
    placeholderOpt.textContent = "— Wybierz dopasowanie —";
    select.appendChild(placeholderOpt);

    state.matchingOptionPool.forEach((matchText) => {
      const opt = document.createElement("option");
      opt.value = matchText;
      opt.textContent = matchText;
      select.appendChild(opt);
    });

    select.addEventListener("change", () => {
      if (state.checked) return;
      state.matchingSelections[idx] = select.value;
      const allSelected = q.pairs.every(
        (_, i) => Boolean(state.matchingSelections[i])
      );
      dom.checkBtn.disabled = !allSelected;
    });

    selectWrap.appendChild(select);
    row.appendChild(termEl);
    row.appendChild(selectWrap);
    list.appendChild(row);
  });

  dom.answerArea.appendChild(list);
}

function renderTextInput(q) {
  const wrap = document.createElement("div");
  wrap.className = "text-input-wrap";

  const input = document.createElement("input");
  input.type = "text";
  input.id = "text-answer-input";
  input.className = "text-answer-input";
  input.placeholder = q.placeholder || "Wpisz swoją odpowiedź...";
  input.autocomplete = "off";
  input.spellcheck = false;

  input.addEventListener("input", () => {
    if (state.checked) return;
    state.textValue = input.value;
    dom.checkBtn.disabled = input.value.trim().length === 0;
  });

  const hintRow = document.createElement("div");
  hintRow.className = "text-hint-row";
  hintRow.innerHTML = `<span>Wielkość liter i znaki interpunkcyjne są ignorowane.</span>`;

  wrap.appendChild(input);
  wrap.appendChild(hintRow);
  dom.answerArea.appendChild(wrap);

  window.setTimeout(() => input.focus(), 60);
}

/* =========================================================
   Automatic Grading & Feedback
   ========================================================= */

function checkAnswer() {
  if (state.checked || dom.checkBtn.disabled) return;
  state.checked = true;

  const q = state.questions[state.currentIndex];
  let isCorrect = false;
  let userAnswerSummary = "";
  let correctAnswerSummary = "";

  if (q.type === "single") {
    isCorrect = state.selectedSingle === q.correctIndex;
    userAnswerSummary = q.options[state.selectedSingle];
    correctAnswerSummary = q.options[q.correctIndex];

    dom.answerArea.querySelectorAll(".option-btn").forEach((btn, idx) => {
      btn.disabled = true;
      btn.classList.remove("selected");
      const tag = btn.querySelector(".option-status-tag");
      if (idx === q.correctIndex) {
        btn.classList.add("correct");
        tag.textContent = "Poprawna";
      } else if (idx === state.selectedSingle && !isCorrect) {
        btn.classList.add("wrong");
        tag.textContent = "Twój wybór";
      }
    });
  } else if (q.type === "multiple") {
    const selectedSorted = Array.from(state.selectedMultiple).sort((a, b) => a - b);
    const correctSorted = [...q.correctIndices].sort((a, b) => a - b);

    isCorrect =
      selectedSorted.length === correctSorted.length &&
      selectedSorted.every((val, i) => val === correctSorted[i]);

    userAnswerSummary = selectedSorted.map((i) => q.options[i]).join(", ");
    correctAnswerSummary = correctSorted.map((i) => q.options[i]).join(", ");

    const correctSet = new Set(q.correctIndices);
    dom.answerArea.querySelectorAll(".option-btn").forEach((btn, idx) => {
      btn.disabled = true;
      btn.classList.remove("selected");
      const tag = btn.querySelector(".option-status-tag");
      const wasSelected = state.selectedMultiple.has(idx);
      const shouldBeSelected = correctSet.has(idx);

      if (wasSelected && shouldBeSelected) {
        btn.classList.add("correct");
        tag.textContent = "Dobrze";
      } else if (wasSelected && !shouldBeSelected) {
        btn.classList.add("wrong");
        tag.textContent = "Błędna";
      } else if (!wasSelected && shouldBeSelected) {
        btn.classList.add("missed");
        btn.querySelector(".option-key").textContent = "✓";
        tag.textContent = "Brakowało";
      }
    });
  } else if (q.type === "boolean") {
    isCorrect = state.selectedBoolean === q.correctAnswer;
    userAnswerSummary = state.selectedBoolean ? "Prawda" : "Fałsz";
    correctAnswerSummary = q.correctAnswer ? "Prawda" : "Fałsz";

    dom.answerArea.querySelectorAll(".boolean-btn").forEach((btn) => {
      btn.disabled = true;
      btn.classList.remove("selected");
      const val = btn.dataset.value === "true";
      const tag = btn.querySelector(".option-status-tag");
      if (val === q.correctAnswer) {
        btn.classList.add("correct");
        tag.textContent = "Poprawna";
      } else if (val === state.selectedBoolean && !isCorrect) {
        btn.classList.add("wrong");
        tag.textContent = "Twój wybór";
      }
    });
  } else if (q.type === "matching") {
    let correctPairsCount = 0;
    const userPairs = [];
    const correctPairs = [];

    dom.answerArea.querySelectorAll(".matching-row").forEach((row, idx) => {
      const pair = q.pairs[idx];
      const chosen = state.matchingSelections[idx] || "";
      const select = row.querySelector(".matching-select");
      select.disabled = true;

      userPairs.push(`${pair.term} → ${chosen}`);
      correctPairs.push(`${pair.term} → ${pair.match}`);

      if (chosen === pair.match) {
        correctPairsCount += 1;
        row.classList.add("correct");
      } else {
        row.classList.add("wrong");
        const correction = document.createElement("div");
        correction.className = "matching-correction";
        correction.textContent = `Poprawnie: ${pair.match}`;
        row.querySelector(".matching-select-wrap").appendChild(correction);
      }
    });

    isCorrect = correctPairsCount === q.pairs.length;
    userAnswerSummary = userPairs.join(" | ");
    correctAnswerSummary = correctPairs.join(" | ");
  } else if (q.type === "text") {
    const normalized = normalizeText(state.textValue);
    isCorrect = q.acceptedAnswers.some((ans) => normalizeText(ans) === normalized);
    userAnswerSummary = state.textValue.trim();
    correctAnswerSummary = q.displayAnswer;

    const input = document.getElementById("text-answer-input");
    if (input) {
      input.disabled = true;
      input.classList.add(isCorrect ? "correct" : "wrong");
      if (!isCorrect) {
        const correctEl = document.createElement("div");
        correctEl.className = "text-correct-answer";
        correctEl.textContent = `Poprawna odpowiedź: ${q.displayAnswer}`;
        dom.answerArea.querySelector(".text-input-wrap").appendChild(correctEl);
      }
    }
  }

  // Update score and progress
  if (isCorrect) {
    state.score += 1;
    dom.liveScore.textContent = String(state.score);
  }

  const total = state.questions.length;
  dom.progressFill.style.width = `${((state.currentIndex + 1) / total) * 100}%`;

  // Save to history for final review
  state.history.push({
    question: q,
    isCorrect,
    userAnswerSummary,
    correctAnswerSummary
  });

  // Render feedback box
  dom.feedbackBox.className = `feedback-box ${isCorrect ? "is-correct" : "is-wrong"}`;
  dom.feedbackIcon.textContent = isCorrect ? "✓" : "✕";
  dom.feedbackTitle.textContent = isCorrect
    ? "Świetnie! Poprawna odpowiedź."
    : "Nie tym razem — zobacz wyjaśnienie poniżej.";
  dom.feedbackExplanation.textContent = q.explanation;

  // Toggle action buttons
  dom.checkBtn.classList.add("hidden");
  dom.nextBtn.classList.remove("hidden");
  dom.nextBtn.focus();
}

function goToNextQuestion() {
  if (!state.checked) return;
  if (state.currentIndex < state.questions.length - 1) {
    state.currentIndex += 1;
    renderCurrentQuestion();
  } else {
    finishQuiz();
  }
}

/* =========================================================
   Results & Review
   ========================================================= */

function getRankInfo(percent) {
  if (percent === 100) {
    return {
      rank: "Architekt Constitutional AI",
      title: "Perfekcyjny wynik!",
      message:
        "Bezbłędnie znasz historię Anthropic, rodzinę modeli Claude, protokół MCP oraz narzędzia agentowe."
    };
  }
  if (percent >= 80) {
    return {
      rank: "Ekspert Ekosystemu Claude",
      title: "Znakomity wynik!",
      message:
        "Bardzo dobrze orientujesz się w modelach Claude i nowoczesnych narzędziach AI. Niewiele brakowało do kompletu!"
    };
  }
  if (percent >= 55) {
    return {
      rank: "Praktyk MCP & Promptingu",
      title: "Solidna wiedza!",
      message:
        "Znasz kluczowe elementy ekosystemu Anthropic. Przejrzyj wyjaśnienia poniżej, aby uzupełnić pozostałe szczegóły."
    };
  }
  return {
    rank: "Odkrywca Claude AI",
    title: "Dobry start na rozgrzewkę!",
    message:
      "Sprawdź szczegółowy przegląd odpowiedzi z wyjaśnieniami poniżej i spróbuj ponownie — za drugim razem pójdzie znacznie lepiej."
  };
}

function finishQuiz() {
  stopTimer();

  const total = state.questions.length;
  const correct = state.score;
  const wrong = total - correct;
  const percent = Math.round((correct / total) * 100);
  const best = saveBestScore(correct);

  refreshBestScoreUI();
  showScreen("result");

  const rankInfo = getRankInfo(percent);
  dom.resultRank.textContent = rankInfo.rank;
  dom.resultTitle.textContent = rankInfo.title;
  dom.resultMessage.textContent = rankInfo.message;

  dom.resultPercent.textContent = `${percent}%`;
  dom.resultFraction.textContent = `${correct} / ${total}`;
  dom.metricCorrect.textContent = String(correct);
  dom.metricWrong.textContent = String(wrong);
  dom.metricTime.textContent = formatTime(state.timerSeconds);
  dom.metricBest.textContent = `${best}/${total}`;

  // Animate circular ring
  const circumference = 2 * Math.PI * 58;
  dom.scoreRingProgress.style.strokeDasharray = String(circumference);
  dom.scoreRingProgress.style.strokeDashoffset = String(circumference);
  window.requestAnimationFrame(() => {
    const offset = circumference - (percent / 100) * circumference;
    dom.scoreRingProgress.style.strokeDashoffset = String(offset);
  });

  renderCategoryBreakdown();
  setReviewFilter("all");

  if (percent >= 75) {
    launchConfetti();
  }
}

function renderCategoryBreakdown() {
  const statsByCategory = {};
  state.history.forEach((entry) => {
    const cat = entry.question.category;
    if (!statsByCategory[cat]) {
      statsByCategory[cat] = { correct: 0, total: 0 };
    }
    statsByCategory[cat].total += 1;
    if (entry.isCorrect) statsByCategory[cat].correct += 1;
  });

  dom.categoryBreakdown.innerHTML = "";
  Object.entries(statsByCategory).forEach(([cat, data]) => {
    const pct = Math.round((data.correct / data.total) * 100);
    const item = document.createElement("div");
    item.className = "category-item";
    item.innerHTML = `
      <div class="category-item-top">
        <span></span>
        <span>${data.correct}/${data.total} (${pct}%)</span>
      </div>
      <div class="category-bar">
        <div class="category-bar-fill" style="width: ${pct}%"></div>
      </div>
    `;
    item.querySelector(".category-item-top span").textContent = cat;
    dom.categoryBreakdown.appendChild(item);
  });
}

function setReviewFilter(filter) {
  state.activeFilter = filter;
  dom.filterPills.forEach((pill) => {
    const isActive = pill.dataset.filter === filter;
    pill.classList.toggle("active", isActive);
    pill.setAttribute("aria-selected", String(isActive));
  });
  renderReviewList();
}

function renderReviewList() {
  const filtered = state.history.filter((entry) => {
    if (state.activeFilter === "correct") return entry.isCorrect;
    if (state.activeFilter === "wrong") return !entry.isCorrect;
    return true;
  });

  dom.reviewList.innerHTML = "";

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "review-empty";
    empty.textContent =
      state.activeFilter === "wrong"
        ? "Brak błędnych odpowiedzi — świetna robota!"
        : "Brak pytań pasujących do wybranego filtra.";
    dom.reviewList.appendChild(empty);
    return;
  }

  filtered.forEach((entry) => {
    const qIndex = state.history.indexOf(entry) + 1;
    const item = document.createElement("div");
    item.className = `review-item ${entry.isCorrect ? "is-correct" : "is-wrong"}`;

    const head = document.createElement("div");
    head.className = "review-item-head";
    head.innerHTML = `
      <span>Pytanie ${qIndex} &bull; ${entry.question.category} &bull; ${TYPE_LABELS[entry.question.type]}</span>
      <span class="review-badge">${entry.isCorrect ? "Poprawna" : "Błędna"}</span>
    `;

    const qText = document.createElement("p");
    qText.className = "review-question";
    qText.textContent = entry.question.question;

    const answers = document.createElement("div");
    answers.className = "review-answers";

    const userLine = document.createElement("div");
    userLine.className = "review-answer-line";
    userLine.innerHTML = `<strong>Twoja odpowiedź:</strong> <span></span>`;
    userLine.querySelector("span").textContent = entry.userAnswerSummary;
    answers.appendChild(userLine);

    if (!entry.isCorrect) {
      const correctLine = document.createElement("div");
      correctLine.className = "review-answer-line";
      correctLine.innerHTML = `<strong>Poprawna odpowiedź:</strong> <span class="text-success"></span>`;
      correctLine.querySelector("span").textContent = entry.correctAnswerSummary;
      answers.appendChild(correctLine);
    }

    const explanation = document.createElement("p");
    explanation.className = "review-explanation";
    explanation.textContent = entry.question.explanation;

    item.appendChild(head);
    item.appendChild(qText);
    item.appendChild(answers);
    item.appendChild(explanation);
    dom.reviewList.appendChild(item);
  });
}

/* =========================================================
   Lightweight Celebration Confetti
   ========================================================= */

function launchConfetti() {
  const canvas = dom.confettiCanvas;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#d97757", "#e8a87c", "#247a4d", "#f0c987", "#c56241"];
  const particles = Array.from({ length: 70 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 140,
    size: 5 + Math.random() * 6,
    speedY: 2.6 + Math.random() * 3.4,
    speedX: (Math.random() - 0.5) * 2.4,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.14,
    color: colors[Math.floor(Math.random() * colors.length)],
    opacity: 1
  }));

  let frame = 0;
  function animate() {
    frame += 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let alive = false;
    particles.forEach((p) => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.rotation += p.rotationSpeed;
      if (frame > 95) {
        p.opacity = Math.max(0, p.opacity - 0.025);
      }
      if (p.opacity > 0 && p.y < canvas.height + 30) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
    });

    if (alive && frame < 180) {
      window.requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  window.requestAnimationFrame(animate);
}

/* =========================================================
   Keyboard Shortcuts & Event Listeners
   ========================================================= */

function handleKeyboard(event) {
  if (!dom.quizScreen.classList.contains("active")) return;

  const q = state.questions[state.currentIndex];
  const isTyping =
    document.activeElement &&
    (document.activeElement.tagName === "INPUT" ||
      document.activeElement.tagName === "SELECT");

  if (event.key === "Enter") {
    if (!state.checked && !dom.checkBtn.disabled) {
      event.preventDefault();
      checkAnswer();
    } else if (state.checked) {
      event.preventDefault();
      goToNextQuestion();
    }
    return;
  }

  if (isTyping || state.checked) return;

  if (q.type === "single") {
    const num = parseInt(event.key, 10);
    if (num >= 1 && num <= q.options.length) {
      const btn = dom.answerArea.querySelector(`.option-btn[data-index="${num - 1}"]`);
      if (btn) btn.click();
    }
  } else if (q.type === "boolean") {
    if (event.key === "1") {
      const btn = dom.answerArea.querySelector('.boolean-btn[data-value="true"]');
      if (btn) btn.click();
    } else if (event.key === "2") {
      const btn = dom.answerArea.querySelector('.boolean-btn[data-value="false"]');
      if (btn) btn.click();
    }
  }
}

function goHome() {
  stopTimer();
  refreshBestScoreUI();
  showScreen("start");
}

function init() {
  initTheme();
  refreshBestScoreUI();

  dom.themeToggleBtn.addEventListener("click", toggleTheme);
  dom.startBtn.addEventListener("click", startQuiz);
  dom.checkBtn.addEventListener("click", checkAnswer);
  dom.nextBtn.addEventListener("click", goToNextQuestion);
  dom.retryBtn.addEventListener("click", startQuiz);
  dom.homeBtn.addEventListener("click", goHome);

  dom.restartHeaderBtn.addEventListener("click", () => {
    if (dom.quizScreen.classList.contains("active") && state.currentIndex > 0) {
      const confirmed = window.confirm("Czy na pewno chcesz rozpocząć quiz od nowa?");
      if (!confirmed) return;
    }
    startQuiz();
  });

  dom.brandHome.addEventListener("click", goHome);
  dom.brandHome.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      goHome();
    }
  });

  dom.filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      setReviewFilter(pill.dataset.filter);
    });
  });

  document.addEventListener("keydown", handleKeyboard);
}

init();
