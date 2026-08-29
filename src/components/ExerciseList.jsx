import React, { useState } from "react";
import FillBlankExercise from "./FillBlankExercise";

/* =========================================================
   EXERCISE CARD

   IMPORTANT BUTTON RULES:

   Quiz:
   - No Complete button.
   - User opens quiz and selects an answer.

   Fill Blank:
   - ONE button only.
   - Before correct answer: Submit
   - After correct answer: Complete
   - Complete is disabled.

   Standard:
   - Complete button is always disabled.
   - It acts only as a completion indicator.

   Only ever rendered from ExercisesSection below, so it lives
   here rather than in its own file.
========================================================= */

function ExerciseCard({ exercise, displayNumber, completed, onComplete, onOpen }) {
  const [hintVisible, setHintVisible] = useState(false);

  const isQuiz = exercise.type === "quiz";
  const isFillBlank = exercise.type === "fillBlank";

  return (
    <div
      className={
        "challenge-card " +
        (completed ? "challenge-completed " : "") +
        (isQuiz ? "quiz-clickable" : "")
      }
    >
      <div className="challenge-number">{displayNumber}</div>

      <div
        className="challenge-details"
        onClick={() => {
          if (isQuiz) {
            onOpen();
          }
        }}
      >
        <h3>{exercise.title}</h3>

        <p>{exercise.description}</p>

        {isQuiz && <span className="quiz-open-message">Click to open Quiz →</span>}

        <span className="challenge-xp">+{exercise.xp} XP</span>

        {hintVisible && (
          <div className="challenge-hint">
            <strong>💡 Hint</strong>

            <p>
              {exercise.hint ||
                "Review the lesson material carefully and try to identify the key concept being tested."}
            </p>
          </div>
        )}

        {/*
          Fill Blank owns its ONLY action button.
          There is deliberately NO second button
          outside this component.
        */}
        {isFillBlank && (
          <FillBlankExercise exercise={exercise} completed={completed} onComplete={onComplete} />
        )}
      </div>

      <div className="challenge-actions">
        <button
          type="button"
          className="challenge-hint-button"
          onClick={() => setHintVisible((previous) => !previous)}
        >
          {hintVisible ? "Hide Hint" : "💡 Hint"}
        </button>

        {/*
          STANDARD EXERCISES

          This button is NEVER clickable.
          It changes to the completed state when
          the exercise has actually been completed.
        */}
        {!isQuiz && !isFillBlank && (
          <button type="button" className="challenge-action" disabled aria-disabled="true">
            {completed ? "Complete" : "Not Complete"}
          </button>
        )}

        {/*
          QUIZ

          There is no Complete button here.
          The quiz is opened instead.
        */}
        {isQuiz && (
          <button
            type="button"
            className="challenge-action quiz-open-button"
            onClick={onOpen}
          >
            {completed ? "Quiz Complete" : "Open Quiz"}
          </button>
        )}

        {/*
          IMPORTANT:

          There is NO fillBlank button here.

          The FillBlankExercise component contains
          the ONLY button for Fill in the Blank.
        */}
      </div>
    </div>
  );
}

/* =========================================================
   EXERCISES SECTION
========================================================= */

function ExercisesSection({
  exercises,
  completedExercises,
  isExerciseUnlocked,
  onCompleteExercise,
  onOpenExercise,
}) {
  return (
    <section className="challenges-section">
      <div className="challenge-introduction">
        <h2>Exercises</h2>

        <p>All exercises are open and available from the beginning of the lesson.</p>

        <p>Complete the exercises in any order you choose and earn XP.</p>
      </div>

      <div className="challenge-list">
        {exercises.length === 0 && (
          <div className="lesson-content-card">
            <h3>No exercises yet</h3>
            <p>There are no exercises in this section yet.</p>
          </div>
        )}

        {exercises.map((exercise, index) => {
          const unlocked = isExerciseUnlocked(exercise.id);
          const completed = completedExercises.includes(exercise.id);

          return (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              displayNumber={index + 1}
              unlocked={unlocked}
              completed={completed}
              onComplete={() => onCompleteExercise(exercise.id)}
              onOpen={() => onOpenExercise(exercise)}
            />
          );
        })}
      </div>

      <div className="lesson-xp-total">
        <span>Standard XP from one lesson</span>
        <strong>100 XP</strong>
      </div>
    </section>
  );
}

export default ExercisesSection;
