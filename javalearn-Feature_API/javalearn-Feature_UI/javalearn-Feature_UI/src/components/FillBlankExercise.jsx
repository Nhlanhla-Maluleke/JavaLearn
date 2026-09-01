import React from "react";

export default function FillBlankExercise({
  exercise,
  value,
  status,
  onChange,
  onSubmit,
  onClose,
}) {
  const isSolved = status === "correct";

  return (
    <div className="modal-background">
      <div className="quiz-modal">
        <div className="quiz-modal-heading">
          <div>
            <span className="quiz-label">
              {exercise.title ===
              "Identify the Error"
                ? "IDENTIFY THE ERROR"
                : "FILL IN THE BLANK"}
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
          <h3>Code</h3>

          <pre className="java-code">
            {exercise.code}
          </pre>

          <p>{exercise.description}</p>
        </div>

        <form onSubmit={onSubmit}>
          <div className="form-field">
            <label>Your Answer</label>

            <input
              type="text"
              value={value}
              onChange={onChange}
              disabled={isSolved}
              placeholder="Type your answer..."
            />
          </div>

          {status === "correct" && (
            <div className="quiz-feedback quiz-feedback-correct">
              <strong>✓ Correct!</strong>
              <p>
                Well done. That matches the
                expected answer.
              </p>
            </div>
          )}

          {status === "incorrect" && (
            <div className="quiz-feedback quiz-feedback-incorrect">
              <strong>✕ Incorrect</strong>
              <p>
                That answer is not correct. Try
                again.
              </p>
            </div>
          )}

          <div className="quiz-bottom">
            <span>Reward: +{exercise.xp} XP</span>

            <div className="modal-actions">
              <button
                type="button"
                className="cancel-button"
                onClick={onClose}
              >
                Close
              </button>

              {!isSolved && (
                <button
                  type="submit"
                  className="confirm-button"
                >
                  Submit
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}