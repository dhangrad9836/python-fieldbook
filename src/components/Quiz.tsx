import { useState } from 'react';
import { CheckCircle2, RotateCcw, TriangleAlert } from 'lucide-react';
import type { QuizQuestion } from '../data/types';
import { RichText } from './RichText';

export function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const [selected, setSelected] = useState<(number | null)[]>(() => questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = selected.filter((value) => value !== null).length;
  const allAnswered = answeredCount === questions.length;
  const score = selected.filter((value, index) => value === questions[index].answer).length;

  const choose = (questionIndex: number, optionIndex: number) => {
    if (submitted) return;
    setSelected((previous) => previous.map((value, index) => (index === questionIndex ? optionIndex : value)));
  };

  const reset = () => {
    setSelected(questions.map(() => null));
    setSubmitted(false);
  };

  return (
    <section className="quiz-card" id="quiz">
      <div className="quiz-head">
        <span className="eyebrow">Quiz</span>
        <h2>Check the vocabulary</h2>
        <p>Pick one answer for each question, then check your score. If you miss one, reread the explanation before moving on.</p>
      </div>

      {questions.map((question, questionIndex) => {
        const chosen = selected[questionIndex];
        const isCorrect = chosen === question.answer;
        return (
          <fieldset key={questionIndex} className="quiz-question" disabled={submitted}>
            <legend>
              <span className="quiz-num">Q{questionIndex + 1}</span>
              <span>
                <RichText text={question.question} />
              </span>
            </legend>
            <div className="quiz-options">
              {question.options.map((option, optionIndex) => {
                const isChosen = chosen === optionIndex;
                const isAnswer = optionIndex === question.answer;
                let stateClass = '';
                if (submitted) {
                  if (isAnswer) stateClass = 'is-correct';
                  else if (isChosen) stateClass = 'is-wrong';
                } else if (isChosen) {
                  stateClass = 'is-selected';
                }
                return (
                  <label key={optionIndex} className={`quiz-option ${stateClass}`}>
                    <input
                      type="radio"
                      name={`quiz-question-${questionIndex}`}
                      checked={isChosen}
                      onChange={() => choose(questionIndex, optionIndex)}
                    />
                    <span className="radio-mark" aria-hidden="true" />
                    <span className="quiz-option-text">{option}</span>
                    {submitted && isAnswer && <CheckCircle2 size={16} aria-hidden="true" />}
                    {submitted && isChosen && !isAnswer && <TriangleAlert size={16} aria-hidden="true" />}
                  </label>
                );
              })}
            </div>
            {submitted && (
              <p className="quiz-explain">
                <strong>{isCorrect ? 'Correct.' : 'Not quite.'}</strong> <RichText text={question.explain} />
              </p>
            )}
          </fieldset>
        );
      })}

      <div className="quiz-footer">
        {!submitted ? (
          <>
            <button type="button" className="btn btn-primary" disabled={!allAnswered} onClick={() => setSubmitted(true)}>
              Check answers
            </button>
            <span className="quiz-progress">
              {answeredCount} of {questions.length} answered
            </span>
          </>
        ) : (
          <>
            <div className={`quiz-score ${score === questions.length ? 'is-perfect' : score >= questions.length - 1 ? 'is-good' : 'is-low'}`}>
              <strong>
                {score} / {questions.length}
              </strong>
              <span>
                {score === questions.length
                  ? 'Perfect score. Move on with confidence.'
                  : score >= questions.length - 1
                    ? 'Almost there. Read the missed explanation once more.'
                    : 'Read the explanations, then try again.'}
              </span>
            </div>
            <button type="button" className="btn btn-secondary" onClick={reset}>
              <RotateCcw size={15} aria-hidden="true" /> Try again
            </button>
          </>
        )}
      </div>
    </section>
  );
}
