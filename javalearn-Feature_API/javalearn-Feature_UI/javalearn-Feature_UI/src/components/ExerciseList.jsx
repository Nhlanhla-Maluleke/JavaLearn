import React, { useState } from "react";

export function ExercisesSection({
  exercises,
  completedExercises,
  isExerciseUnlocked,
  onCompleteExercise,
  isLecturer,
  onEditExercise,
  onOpenExercise,
}) {
  return (
    <section className="challenges-section">
      <div className="challenge-introduction">
        <h2>Exercises</h2>

        {isLecturer ? (
          <>
            <p>
              You are viewing this section as a
              lecturer.
            </p>

            <p>
              You can view and edit the exercises
              at any time.
            </p>
          </>
        ) : (
          <>
            <p>
              All exercises are open and
              available from the beginning of
              the lesson.
            </p>

            <p>
              Complete the exercises in any
              order you choose and earn XP.
            </p>
          </>
        )}
      </div>

      <div className="challenge-list">
        {exercises.length === 0 && (
          <div className="lesson-content-card">
            <h3>No exercises yet</h3>

            <p>
              Your lecturer has not added any
              exercises to this section yet.
            </p>
          </div>
        )}

        {exercises.map((exercise) => {
          const unlocked =
            isExerciseUnlocked(
              exercise.id
            );

          const completed =
            completedExercises.includes(
              exercise.id
            );

          return (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              unlocked={unlocked}
              completed={completed}
              isLecturer={isLecturer}
              onComplete={() =>
                onCompleteExercise(
                  exercise.id
                )
              }
              onEdit={() =>
                onEditExercise(exercise)
              }
              onOpen={() =>
                onOpenExercise(exercise)
              }
            />
          );
        })}
      </div>

      <div className="lesson-xp-total">
        <span>
          Standard XP from one lesson
        </span>

        <strong>100 XP</strong>
      </div>
    </section>
  );
}

export function ExerciseCard({
  exercise,
  unlocked,
  completed,
  isLecturer,
  onComplete,
  onEdit,
  onOpen,
}) {
  const [hintVisible, setHintVisible] =
    useState(false);

  const isQuiz =
    exercise.type === "quiz";

  const isFillBlank =
    exercise.type === "fillBlank";

  const isInteractive =
    isQuiz || isFillBlank;

  return (
    <div
      className={
        "challenge-card " +
        (completed
          ? "challenge-completed"
          : "") +
        (isInteractive && !isLecturer
          ? " quiz-clickable"
          : "")
      }
    >
      <div className="challenge-number">
        {exercise.id}
      </div>

      <div
        className="challenge-details"
        onClick={() => {
          if (isInteractive && !isLecturer) {
            onOpen();
          }
        }}
      >
        <h3>{exercise.title}</h3>

        <p>{exercise.description}</p>

        {isQuiz && !isLecturer && (
          <span className="quiz-open-message">
            Click to open Quiz →
          </span>
        )}

        {isFillBlank && !isLecturer && (
          <span className="quiz-open-message">
            Click to open Exercise →
          </span>
        )}

        <span className="challenge-xp">
          +{exercise.xp} XP
        </span>

        {hintVisible && (
          <div className="challenge-hint">
            <strong>💡 Hint</strong>

            <p>
              {exercise.hint ||
                "Review the lesson material carefully and try to identify the key concept being tested."}
            </p>
          </div>
        )}
      </div>

      <div className="challenge-actions">
        <button
          className="challenge-hint-button"
          onClick={() =>
            setHintVisible(
              (previous) => !previous
            )
          }
        >
          {hintVisible
            ? "Hide Hint"
            : "💡 Hint"}
        </button>

        {isLecturer && (
          <button
            className="challenge-edit-button"
            onClick={onEdit}
          >
            ✎ Edit
          </button>
        )}

        {!isLecturer && !isInteractive && (
          <button
            className="challenge-action"
            disabled={completed}
            onClick={onComplete}
          >
            {completed
              ? "Completed"
              : "Complete"}
          </button>
        )}

        {!isLecturer && isQuiz && (
          <button
            className="challenge-action quiz-open-button"
            onClick={onOpen}
          >
            {completed
              ? "Completed"
              : "Open Quiz"}
          </button>
        )}

        {!isLecturer && isFillBlank && (
          <button
            className="challenge-action quiz-open-button"
            onClick={onOpen}
          >
            {completed
              ? "Completed"
              : "Open Exercise"}
          </button>
        )}
      </div>
    </div>
  );
}