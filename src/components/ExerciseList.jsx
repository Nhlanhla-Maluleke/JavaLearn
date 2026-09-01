import React, { useState } from "react";
import FillBlankExercise from "./FillBlankExercise";

/* =========================================================
   EXERCISE CARD
========================================================= */

function ExerciseCard({ exercise, displayNumber, completed, onComplete, onOpen }) {
  const [hintVisible, setHintVisible] = useState(false);

  // We treat all non-fill-the-blank exercises as "openable" popups
  // This allows the user to click, open, and redo the exercise at any time.
  const isFillBlank = exercise.type === "fillBlank";
  const isOpenable = !isFillBlank;

  return (
    <div
      className={
        "challenge-card " +
        (completed ? "challenge-completed " : "") +
        (isOpenable ? "clickable-card" : "")
      }
    >
      <div className="challenge-number">{displayNumber}</div>

      <div
        className="challenge-details"
        onClick={() => {
          if (isOpenable) {
            onOpen();
          }
        }}
        style={{ cursor: isOpenable ? "pointer" : "default" }}
      >
        <h3>{exercise.title}</h3>

        <p>{exercise.description}</p>

        {isOpenable && <span className="quiz-open-message">Click to open →</span>}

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

        {/* Fill Blank owns its ONLY action button internally */}
        {isFillBlank && (
          <FillBlankExercise 
            exercise={exercise} 
            completed={completed} 
            onComplete={onComplete} 
          />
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
          OPENABLE EXERCISES (Quizzes, True/False, Standard)
          - The text is clean before completion.
          - It changes to "Completed" when done.
          - The button is ALWAYS active to allow re-doing the task.
        */}
        {isOpenable && (
          <button
            type="button"
            className="challenge-action quiz-open-button"
            onClick={onOpen}
          >
            {completed ? "Completed" : "Open"}
          </button>
        )}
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

        <p>Complete the exercises in any order you choose and earn XP. You may redo exercises at any time, but XP is only awarded once!</p>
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