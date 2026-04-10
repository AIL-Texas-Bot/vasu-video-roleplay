// js/views/quizView.js
// =============================================================================
// QUIZ VIEW — Renders quiz, grades, and gates progression
// =============================================================================

import { QUIZ_BANKS } from '../data/quizBanks.js';
import { recordQuizAttempt } from '../engine/stateManager.js';

let _currentQuiz = null;
let _currentModuleId = null;
let _currentIndex = 0;
let _answers = [];
let _onComplete = null;

/**
 * Start a quiz for the given module.
 * @param {number} moduleId - 0–4
 * @param {Function} onComplete - Callback with { score, passed, action }
 */
export function startQuiz(moduleId, onComplete) {
    _currentQuiz = QUIZ_BANKS[moduleId];
    _currentModuleId = moduleId;
    _currentIndex = 0;
    _onComplete = onComplete;

    if (!_currentQuiz) {
        console.error(`[quizView] No quiz bank for module ${moduleId}`);
        return;
    }

    _answers = new Array(_currentQuiz.questions.length).fill(null);
    renderQuestion();
}

/** Render the current question into the DOM. */
function renderQuestion() {
    const q = _currentQuiz.questions[_currentIndex];
    const total = _currentQuiz.questions.length;
    const container = document.getElementById('quiz-content');

    container.innerHTML = `
        <div class="quiz-progress">
            <div class="quiz-progress-bar" style="width: ${((_currentIndex + 1) / total) * 100}%"></div>
        </div>
        <div class="quiz-meta">
            <span class="quiz-module-name">${_currentQuiz.moduleName}</span>
            <span class="quiz-counter">Question ${_currentIndex + 1} of ${total}</span>
        </div>
        <div class="quiz-question">
            <h3>${q.question}</h3>
            <div class="quiz-options">
                ${q.options.map((opt, i) => `
                    <button class="quiz-option-btn ${_answers[_currentIndex] === i ? 'selected' : ''}"
                            data-index="${i}">
                        <span class="option-letter">${String.fromCharCode(65 + i)}</span>
                        ${opt}
                    </button>
                `).join('')}
            </div>
        </div>
        <div class="quiz-nav">
            <button class="btn secondary-btn" id="quiz-prev-btn" ${_currentIndex === 0 ? 'disabled' : ''}>← Previous</button>
            ${_currentIndex === total - 1
                ? `<button class="btn primary-btn" id="quiz-submit-btn" ${_answers.includes(null) ? 'disabled' : ''}>Submit Quiz</button>`
                : `<button class="btn primary-btn" id="quiz-next-btn" ${_answers[_currentIndex] === null ? 'disabled' : ''}>Next →</button>`
            }
        </div>
    `;

    // Wire up option buttons
    container.querySelectorAll('.quiz-option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            _answers[_currentIndex] = parseInt(btn.dataset.index);
            renderQuestion(); // Re-render with selection
        });
    });

    // Wire up nav
    const prevBtn = document.getElementById('quiz-prev-btn');
    const nextBtn = document.getElementById('quiz-next-btn');
    const submitBtn = document.getElementById('quiz-submit-btn');

    if (prevBtn) prevBtn.addEventListener('click', () => { _currentIndex--; renderQuestion(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { _currentIndex++; renderQuestion(); });
    if (submitBtn) submitBtn.addEventListener('click', gradeQuiz);
}

/** Grade the quiz, show results, and fire the completion callback. */
function gradeQuiz() {
    const questions = _currentQuiz.questions;
    let correct = 0;

    questions.forEach((q, i) => {
        if (_answers[i] === q.correctIndex) correct++;
    });

    const score = Math.round((correct / questions.length) * 100);
    const passed = score >= 80;

    // Record to state manager
    recordQuizAttempt(_currentModuleId, score);

    // Render results
    const container = document.getElementById('quiz-content');
    container.innerHTML = `
        <div class="quiz-result ${passed ? 'quiz-passed' : 'quiz-failed'}">
            <div class="quiz-result-score">${score}%</div>
            <div class="quiz-result-label">${correct}/${questions.length} correct</div>
            <div class="quiz-result-verdict">
                ${passed
                    ? '<span class="verdict-pass">✅ Passed! (80% required)</span>'
                    : '<span class="verdict-fail">❌ Did not pass (80% required)</span>'
                }
            </div>
        </div>

        <div class="quiz-review">
            <h3>Review</h3>
            ${questions.map((q, i) => {
                const isCorrect = _answers[i] === q.correctIndex;
                return `
                    <div class="quiz-review-item ${isCorrect ? 'correct' : 'incorrect'}">
                        <div class="review-header">
                            <span class="review-icon">${isCorrect ? '✅' : '❌'}</span>
                            <strong>Q${i + 1}: ${q.question}</strong>
                        </div>
                        <div class="review-answer">
                            Your answer: <strong>${q.options[_answers[i]] || 'No answer'}</strong>
                            ${!isCorrect ? `<br>Correct: <strong>${q.options[q.correctIndex]}</strong>` : ''}
                        </div>
                        <div class="review-explanation">${q.explanation}</div>
                    </div>
                `;
            }).join('')}
        </div>

        <div class="quiz-actions">
            ${passed
                ? `<button class="btn primary-btn" id="quiz-continue-btn">Continue →</button>`
                : `<button class="btn secondary-btn" id="quiz-retry-btn">Retry Quiz</button>`
            }
            <button class="btn secondary-btn" id="quiz-back-btn">Back to Dashboard</button>
        </div>
    `;

    // Wire buttons
    const continueBtn = document.getElementById('quiz-continue-btn');
    const retryBtn = document.getElementById('quiz-retry-btn');
    const backBtn = document.getElementById('quiz-back-btn');

    if (continueBtn) continueBtn.addEventListener('click', () => _onComplete?.({ score, passed, action: 'continue' }));
    if (retryBtn) retryBtn.addEventListener('click', () => _onComplete?.({ score, passed, action: 'retry' }));
    if (backBtn) backBtn.addEventListener('click', () => _onComplete?.({ score, passed, action: 'dashboard' }));
}
