import React, { useState } from 'react';
import styles from './quiz.module.css';

export default function Quiz({ questions = [] }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function selectAnswer(index, choiceIndex) {
    setAnswers((prev) => ({ ...prev, [index]: choiceIndex }));
  }

  function submit() {
    setSubmitted(true);
  }

  function score() {
    let s = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correct) s++;
    });
    return s;
  }

  return (
    <div className={styles.quiz}>
      <h3 className={styles.title}>Quick Quiz</h3>
      <p className={styles.help}>Test yourself on the key concepts from this chapter.</p>
      {questions.map((q, idx) => (
        <div key={idx} className={styles.question}>
          <div className={styles.prompt}>{idx + 1}. {q.prompt}</div>
          <div className={styles.choices}>
            {q.choices.map((c, ci) => {
              const selected = answers[idx] === ci;
              const correct = q.correct === ci;
              const showCorrect = submitted && correct;
              return (
                <button
                  key={ci}
                  className={
                    `${styles.choice} ${selected ? styles.selected : ''} ${submitted && correct ? styles.correct : ''}`
                  }
                  onClick={() => selectAnswer(idx, ci)}
                  disabled={submitted}
                >
                  {c}
                </button>
              );
            })}
          </div>
          {submitted && (
            <div className={styles.feedback}>
              {answers[idx] === q.correct ? 'Correct' : `Incorrect. Correct: ${q.choices[q.correct]}`}
            </div>
          )}
        </div>
      ))}
      <div className={styles.actions}>
        <button className={styles.submit} onClick={submit} disabled={submitted}>Submit</button>
        {submitted && (
          <div className={styles.score}>Score: {score()} / {questions.length}</div>
        )}
      </div>
    </div>
  );
}
