// js/views/quizView.js
import { QUIZ_DATA } from "../data/quizData.js";
import { recordQuizAttempt } from "../engine/stateManager.js";

let _currentModule = null;
let _currentIndex = 0;
let _answers = [];
let _questions = [];
let _callback = null;

export function startQuiz(moduleId, callback) {
  _currentModule = moduleId;
  _callback = callback;
  _currentIndex = 0;
  _answers = [];

  const moduleData = QUIZ_DATA[moduleId];
  if (!moduleData) {
    console.error(`[quizView] No quiz data for module ${moduleId}`);
    callback({ action: "continue" });
    return;
  }

  _questions = [...moduleData.questions];
  renderQuestion();
}

function renderQuestion() {
  const container = document.getElementById("quiz-content");
  if (!container) return;

  if (_currentIndex >= _questions.length) {
    renderResults();
    return;
  }

  const q = _questions[_currentIndex];
  const progress = Math.round((_currentIndex / _questions.length) * 100);

  container.innerHTML = `
    <div class="quiz-progress">
      <div class="quiz-progress-bar" style="width: ${progress}%"></div>
    </div>
    <div class="quiz-meta">
      <span class="quiz-module-name">${QUIZ_DATA[_currentModule]?.moduleName}</span>
      <span class="quiz-counter">Question ${_currentIndex + 1} of ${_questions.length}</span>
    </div>
    <div class="quiz-question">
      <h3>${q.question}</h3>
      <div class="quiz-options">
        ${q.options.map((opt, i) => `
          <button class="quiz-option-btn" data-index="${i}" data-q="${q.id}">
            <span class="option-letter">${String.fromCharCode(65 + i)}</span>
            ${opt}
          </button>
        `).join("")}
      </div>
      <div class="quiz-nav">
        <span></span>
        <button id="quiz-next-btn" class="btn primary-btn" disabled>Next →</button>
      </div>
    </div>
  `;

  let selectedIndex = null;

  container.querySelectorAll(".quiz-option-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      container.querySelectorAll(".quiz-option-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedIndex = parseInt(btn.dataset.index, 10);
      document.getElementById("quiz-next-btn").disabled = false;
    });
  });

  document.getElementById("quiz-next-btn").addEventListener("click", () => {
    if (selectedIndex === null) return;
    _answers.push({ questionId: q.id, selected: selectedIndex, correct: q.correct });
    _currentIndex++;
    renderQuestion();
  });
}

function renderResults() {
  const container = document.getElementById("quiz-content");
  const moduleData = QUIZ_DATA[_currentModule];
  const correct = _answers.filter(a => a.selected === a.correct).length;
  const total = _questions.length;
  const percent = Math.round((correct / total) * 100);
  const passed = percent >= moduleData.passingScore;

  // Record the attempt
  recordQuizAttempt(_currentModule, percent);

  const reviewHtml = _questions.map((q, i) => {
    const ans = _answers[i];
    const isCorrect = ans?.selected === q.correct;
    return `
      <div class="quiz-review-item ${isCorrect ? "correct" : "incorrect"}">
        <div class="review-header">
          <span>${isCorrect ? "✅" : "❌"}</span>
          <strong>${q.question}</strong>
        </div>
        <div class="review-answer">
          <strong>Your answer:</strong> ${q.options[ans?.selected ?? -1] || "Not answered"}
        </div>
        ${!isCorrect ? `<div class="review-answer"><strong>Correct:</strong> ${q.options[q.correct]}</div>` : ""}
        <div class="review-explanation">${q.explanation}</div>
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <div class="quiz-result">
      <div class="quiz-result-score">${percent}%</div>
      <div class="quiz-result-label">
        ${passed
          ? `✅ Passed! (Required: ${moduleData.passingScore}%)`
          : `❌ Not yet passing (Required: ${moduleData.passingScore}%)`
        }
      </div>
      <p style="color: var(--text-muted); margin-top: 0.75rem;">
        ${correct} of ${total} correct
      </p>
    </div>
    <div class="quiz-review">${reviewHtml}</div>
    <div class="quiz-actions">
      ${passed
        ? `<button id="quiz-continue-btn" class="btn primary-btn">Continue →</button>`
        : `<button id="quiz-retry-btn" class="btn secondary-btn">Retry Quiz</button>
           <button id="quiz-back-btn" class="btn ghost-btn">Back to Modules</button>`
      }
    </div>
  `;

  document.getElementById("quiz-continue-btn")?.addEventListener("click", () => {
    _callback?.({ action: "continue", score: percent });
  });
  document.getElementById("quiz-retry-btn")?.addEventListener("click", () => {
    _callback?.({ action: "retry" });
  });
  document.getElementById("quiz-back-btn")?.addEventListener("click", () => {
    _callback?.({ action: "back" });
  });
}
