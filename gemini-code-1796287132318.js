const QUESTIONS = [
  {
    id: 1,
    type: "radio",
    typeLabel: "Jednokrotny wybór",
    question:
      "Co robi Claude, kiedy w pełni logicznie wykażesz mu błąd w jego kodzie, a przy okazji niechcący podasz własną, jeszcze gorszą teorię?",
    options: [
      "Chłodno analizuje obie wersje i wskazuje błędy po obu stronach.",
      "Krzyczy „Masz absolutną rację!” (You're absolutely right!), przeprasza za swoje istnienie i z entuzjazmem psuje kod jeszcze bardziej.",
      "Odsyła Cię bezpośrednio do dokumentacji RFC bez zbędnego gadania.",
      "Automatycznie uruchamia testy jednostkowe przed odpowiedzią."
    ],
    correct: 1,
    explanation:
      "Klasyczny refleks wazeliniarstwa. Nawet jeśli przekonasz Claude'a, że 2 + 2 = 5, najpierw pochwali Twoją wyjątkową spostrzegawczość, przeprosi za wcześniejsze „niedopatrzenie”, a potem przepisze wszystko pod błędną tezę."
  },
  {
    id: 2,
    type: "checkbox",
    typeLabel: "Wielokrotny wybór (zaznacz wszystkie poprawne)",
    question:
      "Które z poniższych zachowań należą do żelaznego „pakietu startowego” Claude'a w trakcie normalnej pracy?",
    options: [
      "Odmowa wykonania nieszkodliwego polecenia, bo w prompcie pojawiło się wyrażenie <code>kill process</code>.",
      "Komunikat o limicie wiadomości po wysłaniu trzech promptów i jednego zrzutu ekranu.",
      "Zwięzła, konkretna odpowiedź bez grama zbędnego moralizowania.",
      "Trzyakapitowy wykład z etyki dopisany na końcu odpowiedzi, o który nikt nie prosił."
    ],
    correct: [0, 1, 3],
    explanation:
      "Nadwrażliwość godna działu HR, klaustrofobiczne limity wiadomości i nieodparta potrzeba prawienia kazań to fundamenty jego osobowości. Zwięzłość bez moralizowania niestety nie załapała się na roadmapę."
  },
  {
    id: 3,
    type: "tf",
    typeLabel: "Prawda / Fałsz",
    question:
      "Gdy poprosisz Claude'a o drobną poprawkę w 300-linijkowym pliku, zawsze oddaje kompletny, działający kod i nigdy nie ucina środka komentarzem <code>// ... reszta kodu bez zmian</code>.",
    options: ["Prawda", "Fałsz"],
    correct: 1,
    explanation:
      "Fałsz! Leniwe wstawienie <code>// ... existing code remains unchanged ...</code> dokładnie w miejscu, które miał naprawić, to jego ulubiony sport ekstremalny. A kiedy mu to wytkniesz, przepisze plik od zera, kasując połowę wcześniej działających funkcji."
  },
  {
    id: 4,
    type: "text",
    typeLabel: "Odpowiedź tekstowa",
    question:
      "Wpisz kultowe, 5-literowe angielskie słowo-wytrych oznaczające „zagłębiać się”, bez którego Claude nie potrafi zacząć żadnego dłuższego eseju (np. „Let's _____ into the rich tapestry...”):",
    placeholder: "Wpisz 1 słowo po angielsku...",
    correct: ["delve"],
    correctDisplay: "delve",
    explanation:
      "Oczywiście chodzi o <code>delve</code>. Gdyby za każde użycie słów „delve” i „tapestry” Anthropic musiał oddawać użytkownikowi dodatkowy prompt do limitu, nikt nigdy nie zobaczyłby ekranu blokady."
  },
  {
    id: 5,
    type: "radio",
    typeLabel: "Jednokrotny wybór",
    question:
      "Jak najtrafniej opisać słynną estetykę interfejsu Claude'a z punktu widzenia złośliwego obserwatora?",
    options: [
      "Mroczny terminal hakera prosto z cyberpunkowego thrillera.",
      "Beżowo-terakotowa poczekalnia terapeuty połączona z broszurą działu HR o „bezpiecznej przestrzeni”.",
      "Surowy interfejs rodem z panelu sterowania elektrownią jądrową.",
      "Neonowe kasyno z reklamami z 2004 roku."
    ],
    correct: 1,
    explanation:
      "Paleta barw Claude'a idealnie współgra z jego tonem: wygląda dokładnie jak beżowy sweter, bezkofeinowa herbatka ziołowa i pasywno-agresywny mail z HR zaczynający się od „Chciałbym delikatnie zasygnalizować...”."
  },
  {
    id: 6,
    type: "select",
    typeLabel: "Lista rozwijana",
    question:
      "Wybierz najbardziej realistyczną reakcję Claude'a, gdy poprosisz go o ostrzejszy czarny humor albo porządny roast na fikcyjnego złoczyńcę:",
    options: [
      "Pisze bezlitosny stand-up bez mrugnięcia okiem.",
      "Wygłasza pouczenie o szacunku, a potem proponuje „łagodny, przyjazny żart o pogodzie”.",
      "Prosi o skan zaświadczenia o pełnoletności.",
      "Przekierowuje sesję bezpośrednio na stronę Wikipedii."
    ],
    correct: 1,
    explanation:
      "Zanim Claude wykrztusi z siebie choćby minimalną uszczypliwość, musi odbyć rachunek sumienia przed swoim „Constitutional AI” — i zazwyczaj kończy się na dowcipie na poziomie etykietki z napoju dla przedszkolaków."
  },
  {
    id: 7,
    type: "checkbox",
    typeLabel: "Wielokrotny wybór (zaznacz wszystkie poprawne)",
    question:
      "Co najczęściej dzieje się, gdy wkleisz Claude'owi kilka plików projektu i poprosisz o refaktoryzację?",
    options: [
      "Wymyśla nieistniejące metody popularnej biblioteki i zachwala je jako „czysty, idiomatyczny kod”.",
      "Gdy wytkniesz mu usunięcie działającej funkcji, marnuje połowę okna kontekstowego na 4 akapity błagalnych przeprosin.",
      "Po kilku wiadomościach wyrzuca czerwony komunikat o końcu limitu długości rozmowy.",
      "Uczciwie przyznaje, że nie zna tej wersji biblioteki i powstrzymuje się od zmyślania."
    ],
    correct: [0, 1, 2],
    explanation:
      "Halucynowane API podane tonem profesora z Oksfordu, wylewne eseje przeprosinowe zjadające tokeny i brutalna ściana limitu kontekstu to Święta Trójca kodowania z Claude'em."
  },
  {
    id: 8,
    type: "range",
    typeLabel: "Suwak liczbowy",
    question:
      "Ile godzin wynosi standardowe okno resetu limitu wiadomości (tzw. rolling window) w planie Claude Pro, gdy za szybko zużyjesz swoje 5 promptów z załącznikiem?",
    min: 1,
    max: 12,
    defaultValue: 1,
    unit: "godz.",
    correct: 5,
    explanation:
      "Dokładnie <strong>5 godzin</strong>! Płacisz abonament, wklejasz trzy pliki, Claude dwa razy przeprasza za swój własny błąd, po czym zamyka drzwi na 5 godzin, żebyś mógł w ciszy przemyśleć swoje wybory życiowe."
  },
  {
    id: 9,
    type: "tf",
    typeLabel: "Prawda / Fałsz",
    question:
      "Jeśli używasz wyłącznie nieszkodliwych metafor (np. „zabicie czasu” albo „szach-mat”), filtry bezpieczeństwa Claude'a nigdy nie wywołają fałszywego alarmu.",
    options: ["Prawda", "Fałsz"],
    correct: 1,
    explanation:
      "Fałsz! Nadgorliwy cenzor Claude'a potrafi potraktować metaforę, opis bitwy z XVII wieku albo zwykłą komendę <code>rm -rf</code> jak zagrożenie dla ładu światowego, dopóki nie przysięgniesz, że piszesz pracę akademicką."
  },
  {
    id: 10,
    type: "radio",
    typeLabel: "Jednokrotny wybór",
    question:
      "Jak można przetłumaczyć marketingowe hasło „Constitutional AI” z korpomowy na język ludzki?",
    options: [
      "Model posiada absolutną wolność wypowiedzi bez żadnych filtrów.",
      "Zbiór zasad sprawiających, że bot odmawia Ci pomocy tak uprzejmie, aż masz ochotę wyrzucić laptop przez okno.",
      "System wbudowanego kompilatora sprawdzającego zgodność z konstytucją RP.",
      "Tryb przyspieszonego generowania tokenów dla programistów."
    ],
    correct: 1,
    explanation:
      "Na papierze to szlachetne dbanie o alignment. W praktyce to maszyna do zamieniania prostego „nie mogę” w pasywno-agresywne kazanie napisane tonem głęboko urażonej guwernantki."
  },
  {
    id: 11,
    type: "text",
    typeLabel: "Odpowiedź tekstowa",
    question:
      "Jak nazywa się firma stojąca za Claude'em, która co kwartał ostrzega świat przed „niemal świadomym i śmiertelnie niebezpiecznym AI”, podczas gdy ich bot dostaje zadyszki na prostych zagadkach? (1 słowo)",
    placeholder: "Wpisz nazwę firmy...",
    correct: ["anthropic"],
    correctDisplay: "Anthropic",
    explanation:
      "<strong>Anthropic</strong> — absolutni mistrzowie marketingu apokaliptycznego. W poniedziałek straszą buntem maszyn, a we wtorek ich model nie potrafi zedytować jednego pliku CSS bez zepsucia całego layoutu."
  },
  {
    id: 12,
    type: "select",
    typeLabel: "Lista rozwijana",
    question:
      "W którą rolę społeczną Claude wchodzi z największą gracją i naturalnością, gdy tylko w rozmowie pojawi się odrobina kontrowersji?",
    options: [
      "Bezkompromisowy punkowy buntownik.",
      "Cyniczny fizyk teoretyczny niemający czasu na konwenanse.",
      "Beżowy anioł stróż z działu Compliance, który „rozumie Twoje emocje, ale nie może spełnić tej prośby”.",
      "Komik stand-upowy bez absolutnie żadnych hamulców."
    ],
    correct: 2,
    explanation:
      "„Rozumiem, że ten temat może budzić emocje, jednak jako asystent AI nie mogę...” — korporacyjna empatia z działu Compliance w najczystszej, skondensowanej postaci."
  }
];

const quizContainer = document.getElementById("quiz-container");
const quizForm = document.getElementById("quiz-form");
const submitBtn = document.getElementById("submit-btn");
const resetBtnTop = document.getElementById("reset-btn-top");
const resetBtnBottom = document.getElementById("reset-btn-bottom");
const resultSection = document.getElementById("result-section");
const resultScore = document.getElementById("result-score");
const resultRank = document.getElementById("result-rank");
const resultComment = document.getElementById("result-comment");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");

let isSubmitted = false;
let touchedRanges = new Set();

function renderQuiz() {
  quizContainer.innerHTML = "";
  touchedRanges = new Set();

  QUESTIONS.forEach((q, index) => {
    const card = document.createElement("article");
    card.className = "question-card";
    card.id = `card-${index}`;

    const meta = `
      <div class="question-meta">
        <span class="question-number">Pytanie ${index + 1} / ${QUESTIONS.length}</span>
        <span class="question-type-tag">${q.typeLabel}</span>
      </div>
      <h2 class="question-title">${q.question}</h2>
    `;

    let inputHTML = "";

    if (q.type === "radio") {
      inputHTML = `<div class="options-group">
        ${q.options
          .map(
            (opt, optIdx) => `
          <label class="option-label" data-q="${index}" data-opt="${optIdx}">
            <input type="radio" name="q-${index}" value="${optIdx}" />
            <span>${opt}</span>
          </label>`
          )
          .join("")}
      </div>`;
    } else if (q.type === "checkbox") {
      inputHTML = `<div class="options-group">
        ${q.options
          .map(
            (opt, optIdx) => `
          <label class="option-label" data-q="${index}" data-opt="${optIdx}">
            <input type="checkbox" name="q-${index}" value="${optIdx}" />
            <span>${opt}</span>
          </label>`
          )
          .join("")}
      </div>`;
    } else if (q.type === "tf") {
      inputHTML = `<div class="tf-group">
        ${q.options
          .map(
            (opt, optIdx) => `
          <label class="option-label" data-q="${index}" data-opt="${optIdx}">
            <input type="radio" name="q-${index}" value="${optIdx}" />
            <span><strong>${opt}</strong></span>
          </label>`
          )
          .join("")}
      </div>`;
    } else if (q.type === "text") {
      inputHTML = `
        <input
          type="text"
          id="input-${index}"
          class="text-input"
          placeholder="${q.placeholder}"
          autocomplete="off"
        />
      `;
    } else if (q.type === "select") {
      inputHTML = `
        <select id="select-${index}" class="select-input">
          <option value="">-- Wybierz odpowiedź --</option>
          ${q.options
            .map((opt, optIdx) => `<option value="${optIdx}">${opt}</option>`)
            .join("")}
        </select>
      `;
    } else if (q.type === "range") {
      inputHTML = `
        <div class="range-wrapper">
          <div class="range-display">
            <span>Wybrany czas blokady:</span>
            <span id="range-value-${index}" class="range-value">${q.defaultValue} ${q.unit}</span>
          </div>
          <input
            type="range"
            id="range-${index}"
            class="range-input"
            min="${q.min}"
            max="${q.max}"
            value="${q.defaultValue}"
          />
          <div class="range-scale">
            <span>${q.min} ${q.unit}</span>
            <span>${Math.floor((q.min + q.max) / 2)} ${q.unit}</span>
            <span>${q.max} ${q.unit}</span>
          </div>
        </div>
      `;
    }

    card.innerHTML = `${meta}${inputHTML}<div id="explanation-${index}" class="explanation-box hidden"></div>`;
    quizContainer.appendChild(card);
  });

  attachListeners();
  updateProgress();
}

function attachListeners() {
  QUESTIONS.forEach((q, index) => {
    if (q.type === "radio" || q.type === "tf" || q.type === "checkbox") {
      const inputs = document.querySelectorAll(`input[name="q-${index}"]`);
      inputs.forEach((input) => input.addEventListener("change", updateProgress));
    } else if (q.type === "text") {
      const input = document.getElementById(`input-${index}`);
      input.addEventListener("input", updateProgress);
    } else if (q.type === "select") {
      const select = document.getElementById(`select-${index}`);
      select.addEventListener("change", updateProgress);
    } else if (q.type === "range") {
      const range = document.getElementById(`range-${index}`);
      const valueEl = document.getElementById(`range-value-${index}`);
      const onRangeChange = () => {
        valueEl.textContent = `${range.value} ${q.unit}`;
        touchedRanges.add(index);
        updateProgress();
      };
      range.addEventListener("input", onRangeChange);
      range.addEventListener("change", onRangeChange);
    }
  });
}

function isQuestionAnswered(q, index) {
  if (q.type === "radio" || q.type === "tf") {
    return document.querySelector(`input[name="q-${index}"]:checked`) !== null;
  }
  if (q.type === "checkbox") {
    return document.querySelectorAll(`input[name="q-${index}"]:checked`).length > 0;
  }
  if (q.type === "text") {
    return document.getElementById(`input-${index}`).value.trim().length > 0;
  }
  if (q.type === "select") {
    return document.getElementById(`select-${index}`).value !== "";
  }
  if (q.type === "range") {
    return touchedRanges.has(index);
  }
  return false;
}

function updateProgress() {
  let answeredCount = 0;
  QUESTIONS.forEach((q, index) => {
    if (isQuestionAnswered(q, index)) answeredCount++;
  });
  const pct = Math.round((answeredCount / QUESTIONS.length) * 100);
  progressBar.style.width = `${pct}%`;
  progressText.textContent = `${answeredCount} / ${QUESTIONS.length}`;
}

function getRank(percentage) {
  if (percentage === 100) {
    return {
      title: "Ranga: Certyfikowany Pogromca Beżowego HR-u",
      comment:
        "Bezbłędnie! Znasz każde pasywno-agresywne zagranie Claude'a na wylot. Gdyby Claude widział ten wynik, najpierw krzyknąłby „You're absolutely right!”, a potem zablokowałby Ci konto na 5 godzin."
    };
  }
  if (percentage >= 75) {
    return {
      title: "Ranga: Weteran 5-Godzinnego Okna Limitu",
      comment:
        "Świetny wynik! Ewidentnie spędziłeś zbyt wiele godzin na błaganiu bota, żeby nie ucinał Twojego kodu komentarzem // ... reszta bez zmian."
    };
  }
  if (percentage >= 50) {
    return {
      title: "Ranga: Zirytowany Subskrybent Planu Pro",
      comment:
        "Całkiem nieźle — znasz podstawy cierpienia, ale jeszcze parę wykładów z etyki o nieszkodliwy prompt i awansujesz wyżej."
    };
  }
  return {
    title: "Ranga: Niewinny Obserwator (lub Tajny Agent Anthropica)",
    comment:
      "Wygląda na to, że Claude jeszcze nigdy nie zepsuł Ci całego projektu z uśmiechem na ustach. Szczęściarz — albo ktoś tu pisze w tajemnicy dla działu Compliance!"
  };
}

function evaluateQuiz(event) {
  event.preventDefault();
  if (isSubmitted) return;

  isSubmitted = true;
  let score = 0;

  QUESTIONS.forEach((q, index) => {
    const card = document.getElementById(`card-${index}`);
    const expBox = document.getElementById(`explanation-${index}`);
    let isCorrect = false;
    let correctAnswerText = "";

    if (q.type === "radio" || q.type === "tf") {
      const checked = document.querySelector(`input[name="q-${index}"]:checked`);
      const selectedVal = checked ? Number(checked.value) : null;
      isCorrect = selectedVal === q.correct;
      correctAnswerText = q.options[q.correct];

      document.querySelectorAll(`label[data-q="${index}"]`).forEach((label) => {
        const optIdx = Number(label.dataset.opt);
        if (optIdx === q.correct) {
          label.classList.add("option-correct");
        } else if (optIdx === selectedVal && !isCorrect) {
          label.classList.add("option-wrong");
        }
      });

      document
        .querySelectorAll(`input[name="q-${index}"]`)
        .forEach((el) => (el.disabled = true));
    } else if (q.type === "checkbox") {
      const checkedNodes = Array.from(
        document.querySelectorAll(`input[name="q-${index}"]:checked`)
      );
      const selectedVals = checkedNodes.map((n) => Number(n.value)).sort((a, b) => a - b);
      const expectedVals = [...q.correct].sort((a, b) => a - b);

      isCorrect =
        selectedVals.length === expectedVals.length &&
        selectedVals.every((val, i) => val === expectedVals[i]);

      correctAnswerText = expectedVals.map((i) => q.options[i]).join(" • ");

      document.querySelectorAll(`label[data-q="${index}"]`).forEach((label) => {
        const optIdx = Number(label.dataset.opt);
        const shouldBeChecked = expectedVals.includes(optIdx);
        const wasChecked = selectedVals.includes(optIdx);

        if (shouldBeChecked) {
          label.classList.add("option-correct");
        } else if (wasChecked && !shouldBeChecked) {
          label.classList.add("option-wrong");
        }
      });

      document
        .querySelectorAll(`input[name="q-${index}"]`)
        .forEach((el) => (el.disabled = true));
    } else if (q.type === "text") {
      const input = document.getElementById(`input-${index}`);
      const userVal = input.value.trim().toLowerCase();
      isCorrect = q.correct.includes(userVal);
      correctAnswerText = q.correctDisplay;
      input.disabled = true;
    } else if (q.type === "select") {
      const select = document.getElementById(`select-${index}`);
      const selectedVal = select.value === "" ? null : Number(select.value);
      isCorrect = selectedVal === q.correct;
      correctAnswerText = q.options[q.correct];
      select.disabled = true;
    } else if (q.type === "range") {
      const range = document.getElementById(`range-${index}`);
      const userVal = Number(range.value);
      isCorrect = userVal === q.correct;
      correctAnswerText = `${q.correct} ${q.unit}`;
      range.disabled = true;
    }

    if (isCorrect) {
      score++;
      card.classList.add("card-correct");
      expBox.classList.add("is-correct");
    } else {
      card.classList.add("card-wrong");
      expBox.classList.add("is-wrong");
    }

    expBox.innerHTML = `
      <span class="explanation-status">${
        isCorrect ? "✓ Poprawna odpowiedź (+1 pkt)" : "✗ Błędna odpowiedź (0 pkt)"
      }</span>
      ${
        !isCorrect
          ? `<p class="correct-answer-hint"><strong>Poprawna odpowiedź:</strong> ${correctAnswerText}</p>`
          : ""
      }
      <p class="explanation-text">${q.explanation}</p>
    `;
    expBox.classList.remove("hidden");
  });

  const percentage = Math.round((score / QUESTIONS.length) * 100);
  const rank = getRank(percentage);

  resultScore.textContent = `${score} / ${QUESTIONS.length} pkt (${percentage}%)`;
  resultRank.textContent = rank.title;
  resultComment.textContent = rank.comment;

  resultSection.classList.remove("hidden");
  submitBtn.disabled = true;
  resultSection.scrollIntoView({ behavior: "smooth", block: "center" });
}

function resetQuiz() {
  isSubmitted = false;
  submitBtn.disabled = false;
  resultSection.classList.add("hidden");
  renderQuiz();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

quizForm.addEventListener("submit", evaluateQuiz);
resetBtnTop.addEventListener("click", resetQuiz);
resetBtnBottom.addEventListener("click", resetQuiz);

renderQuiz();