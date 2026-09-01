import React from "react";

export default function QuizModal({
  exercise,
  selectedAnswer,
  answerStatus,
  onAnswer,
  onClose,
}) {
  const isSolved = answerStatus === "correct";

  return (
    <div className="modal-background">
      <div className="quiz-modal">
        <div className="quiz-modal-heading">
          <div>
            <span className="quiz-label">
              QUIZ
            </span>

            <h2>{exercise.title}</h2>
          </div>

          <button
            className="modal-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="quiz-question-box">
          <h3>Question</h3>

          <p>{exercise.question}</p>
        </div>

        <div className="quiz-answers">
          {exercise.answers.map(
            (answer, index) => {
              const isSelected =
                selectedAnswer === index;

              const isCorrect =
                index ===
                Number(
                  exercise.correctAnswer
                );

              let answerClass =
                "quiz-answer-gold-tab";

              if (
                answerStatus === "correct" &&
                isSelected
              ) {
                answerClass +=
                  " quiz-answer-correct";
              }

              if (
                answerStatus === "incorrect" &&
                isSelected
              ) {
                answerClass +=
                  " quiz-answer-incorrect";
              }

              return (
                <button
                  key={index}
                  type="button"
                  className={answerClass}
                  disabled={isSolved}
                  onClick={() =>
                    onAnswer(index)
                  }
                >
                  <span className="answer-letter">
                    {String.fromCharCode(
                      65 + index
                    )}
                  </span>

                  <span className="answer-text">
                    {answer}
                  </span>

                  {answerStatus ===
                    "correct" &&
                    isSelected && (
                      <span className="answer-result">
                        ✓ Correct
                      </span>
                    )}

                  {answerStatus ===
                    "incorrect" &&
                    isSelected && (
                      <span className="answer-result">
                        ✕ Incorrect
                      </span>
                    )}

                  {answerStatus ===
                    "correct" &&
                    isCorrect &&
                    !isSelected && (
                      <span className="answer-result">
                        ✓ Correct Answer
                      </span>
                    )}
                </button>
              );
            }
          )}
        </div>

        {answerStatus === "correct" && (
          <div className="quiz-feedback quiz-feedback-correct">
            <strong>✓ Correct!</strong>
            <p>
              Well done. You selected the answer
              marked as correct by the lecturer.
            </p>
          </div>
        )}

        {answerStatus === "incorrect" && (
          <div className="quiz-feedback quiz-feedback-incorrect">
            <strong>✕ Incorrect</strong>
            <p>
              That answer is not correct. Pick
              another answer to try again.
            </p>
          </div>
        )}

        <div className="quiz-bottom">
          <span>Reward: +{exercise.xp} XP</span>

          <button
            className="cancel-button"
            onClick={onClose}
          >
            Close Quiz
          </button>
        </div>
      </div>
    </div>
  );
}