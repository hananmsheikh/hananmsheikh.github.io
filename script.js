// ===== الوضع الليلي =====
const button = document.querySelector("#theme-btn");

function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  button.textContent = isDark ? "الوضع النهاري" : "الوضع الليلي";
}

applyTheme(localStorage.getItem("theme") === "dark");

button.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark");
  applyTheme(isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// ===== سؤال الحروف =====
const questions = [
  { capital: "B", choices: ["d", "b", "p"], answer: "b" },
  { capital: "G", choices: ["g", "q", "j"], answer: "g" },
  { capital: "D", choices: ["b", "p", "d"], answer: "d" },
];

let current = 0;

const questionText = document.querySelector("#question");
const choicesBox = document.querySelector("#choices");
const result = document.querySelector("#result");
const nextBtn = document.querySelector("#next-btn");

// يعرض السؤال الحالي وأزراره
function showQuestion() {
  const q = questions[current];
  questionText.textContent = `ما الحرف الصغير من ${q.capital}؟`;
  choicesBox.innerHTML = "";
  result.textContent = "";

  q.choices.forEach((letter) => {
    const choiceBtn = document.createElement("button");
    choiceBtn.textContent = letter;
    choiceBtn.addEventListener("click", () => checkAnswer(letter));
    choicesBox.append(choiceBtn);
  });
}

// يقارن الحرف المختار بالإجابة الصحيحة
function checkAnswer(letter) {
  if (letter === questions[current].answer) {
    result.textContent = "أحسنت! إجابة صحيحة 🌟";
  } else {
    result.textContent = "حاول مرة أخرى";
  }
}

// ينتقل إلى السؤال التالي
nextBtn.addEventListener("click", () => {
  current = (current + 1) % questions.length;
  showQuestion();
});

showQuestion();