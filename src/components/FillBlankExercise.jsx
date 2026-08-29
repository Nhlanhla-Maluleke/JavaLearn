import React, { useState } from "react";

/* =========================================================
   FILL IN THE BLANK

   BUTTON BEHAVIOUR:

   Before correct answer:
       [ Submit ]

   After correct answer:
       [ Complete ]

   The Complete button is disabled.

   Enter also submits the answer.

   Once correct:
   - Input becomes disabled.
   - Submit disappears.
   - Complete appears.
   - XP is awarded once.
========================================================= */

function FillBlankExercise({ exercise, completed, onComplete }) {
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState(completed ? "correct" : null);

  const isCompleted = completed || status === "correct";

  const handleChange = (event) => {
    const lettersOnly = event.target.value.replace(/[^a-zA-Z]/g, "");

    setAnswer(lettersOnly);

    if (status === "incorrect" || status === "empty") {
      setStatus(null);
    }
  };

  /* =========================================================
     ENTER KEY SUBMISSION
  ========================================================= */

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();

      if (isCompleted) {
        return;
      }

      handleSubmit();
    }
  };

  /* =========================================================
     SUBMIT ANSWER
  ========================================================= */

  const handleSubmit = () => {
    if (isCompleted) {
      return;
    }

    const trimmedAnswer = answer.trim();

    if (!trimmedAnswer) {
      setStatus("empty");
      return;
    }

    /*
      CASE-SENSITIVE comparison.
    */
    const isCorrect = trimmedAnswer === exercise.answer;

    if (isCorrect) {
      /*
        Set correct first.

        The Submit button immediately disappears
        and becomes the disabled Complete button.
      */
      setStatus("correct");

      /*
        Award XP exactly once.
      */
      onComplete();
    } else {
      /*
        Wrong answer:
        - No XP
        - Not completed
        - Submit remains available
      */
      setStatus("incorrect");
    }
  };

  return (
    <div className="fill-blank-box">
      <pre className="fill-blank-code">{exercise.code}</pre>

      <div className="fill-blank-input-row">
        <input
          type="text"
          className="fill-blank-input"
          value={answer}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={isCompleted}
          placeholder={isCompleted ? "Answer completed" : "Type your answer (letters only)"}
          aria-label={`Answer for ${exercise.title}`}
        />

        {/*
          EXACTLY ONE BUTTON.

          Before completion:
             Submit

          After completion:
             Complete (disabled)
        */}
        {!isCompleted ? (
          <button type="button" className="fill-blank-submit" onClick={handleSubmit}>
            Submit
          </button>
        ) : (
          <button type="button" className="fill-blank-submit" disabled aria-disabled="true">
            Complete
          </button>
        )}
      </div>

      {status === "correct" && (
        <p className="fill-blank-feedback fill-blank-correct">✓ Correct! Exercise completed.</p>
      )}

      {status === "incorrect" && (
        <p className="fill-blank-feedback fill-blank-incorrect">
          ✕ Incorrect. Java is case-sensitive. Check your answer and try again.
        </p>
      )}

      {status === "empty" && (
        <p className="fill-blank-feedback fill-blank-empty">
          Please enter a valid response before submitting.
        </p>
      )}

      {isCompleted && <div className="fill-blank-completed-indicator">✓ Complete</div>}
    </div>
  );
}

export default FillBlankExercise;
