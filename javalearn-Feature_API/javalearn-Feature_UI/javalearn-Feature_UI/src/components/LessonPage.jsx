import React from "react";
import { ExercisesSection } from "./ExerciseList";

export default function LessonPage({
  lesson,
  exercises,
  completedExercises,
  lessonTab,
  setLessonTab,
  lessonContentTab,
  setLessonContentTab,
  isExerciseUnlocked,
  onCompleteExercise,
  isLecturer,
  onAddExercise,
  onEditExercise,
  onOpenExercise,
}) {
  const sectionExercises =
    exercises.filter(
      (exercise) =>
        exercise.sectionId === lesson.id
    );

  return (
    <main className="lesson-container">
      <div className="lesson-header">
        <h1>{lesson.title}</h1>

        <p>
          Complete the exercises to earn XP from
          this lesson.
        </p>
      </div>

      <div className="lesson-main-tabs">
        <button
          className={
            lessonTab === "lessons"
              ? "lesson-main-tab active"
              : "lesson-main-tab"
          }
          onClick={() =>
            setLessonTab("lessons")
          }
        >
          Lessons
        </button>

        <div className="challenge-tab-wrapper">
          <button
            className={
              lessonTab === "exercises"
                ? "lesson-main-tab active"
                : "lesson-main-tab"
            }
            onClick={() =>
              setLessonTab("exercises")
            }
          >
            Exercises
          </button>

          {isLecturer && (
            <button
              className="add-challenge-tab"
              onClick={onAddExercise}
            >
              + Add Exercise
            </button>
          )}
        </div>
      </div>

      {lessonTab === "lessons" && (
        <LessonsSection
          lesson={lesson}
          contentTab={lessonContentTab}
          setContentTab={
            setLessonContentTab
          }
        />
      )}

      {lessonTab === "exercises" && (
        <ExercisesSection
          exercises={sectionExercises}
          completedExercises={
            completedExercises
          }
          isExerciseUnlocked={
            isExerciseUnlocked
          }
          onCompleteExercise={
            onCompleteExercise
          }
          isLecturer={isLecturer}
          onEditExercise={onEditExercise}
          onOpenExercise={onOpenExercise}
        />
      )}
    </main>
  );
}

function LessonsSection({
  lesson,
  contentTab,
  setContentTab,
}) {
  return (
    <section className="lessons-section">
      <div className="content-dropdown-tabs">
        <button
          className={
            contentTab === "Reading"
              ? "content-dropdown active"
              : "content-dropdown"
          }
          onClick={() =>
            setContentTab("Reading")
          }
        >
          Reading
          <span>⌄</span>
        </button>

        <button
          className={
            contentTab === "Video"
              ? "content-dropdown active"
              : "content-dropdown"
          }
          onClick={() =>
            setContentTab("Video")
          }
        >
          Video
          <span>⌄</span>
        </button>

        <button
          className={
            contentTab === "Examples"
              ? "content-dropdown active"
              : "content-dropdown"
          }
          onClick={() =>
            setContentTab("Examples")
          }
        >
          Examples
        </button>
      </div>

      <div className="lesson-content-card">
        {contentTab === "Reading" && (
          <>
            <h2>Reading</h2>

            {lesson.readingPdfUrl ? (
              <div className="pdf-reading-container">
                <div className="pdf-reading-toolbar">
                  <span>
                    📄{" "}
                    {lesson.readingPdfName ||
                      "Reading.pdf"}
                  </span>

                  <a
                    href={
                      lesson.readingPdfUrl
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="video-link"
                  >
                    Open in New Tab
                  </a>
                </div>

                <iframe
                  src={
                    lesson.readingPdfUrl
                  }
                  title="Lesson reading PDF"
                  className="pdf-viewer"
                />
              </div>
            ) : (
              <ul className="reading-bullet-list">
                {lesson.reading
                  .split("\n")
                  .map((line) => line.trim())
                  .filter((line) => line.length > 0)
                  .map((line, index) => (
                    <li key={index}>
                      {line.replace(/^\*\s*/, "")}
                    </li>
                  ))}
              </ul>
            )}

            <div className="example-information">
              <h3>What you will learn</h3>

              <ul>
                <li>
                  Understand the main
                  concepts.
                </li>

                <li>
                  Learn how the concepts work
                  in Java.
                </li>

                <li>
                  Apply the concepts to
                  programming problems.
                </li>

                <li>
                  Recognise common programming
                  mistakes.
                </li>

                <li>
                  Prepare for the exercises.
                </li>
              </ul>
            </div>
          </>
        )}

        {contentTab === "Video" && (
          <>
            <h2>Video</h2>

            {lesson.video ? (
              <div className="video-link-container">
                <p>Video available:</p>

                {lesson.video
                  .split("\n")
                  .map((url) => url.trim())
                  .filter((url) => url.length > 0)
                  .map((url, index) => (
                    <a
                      key={index}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="video-link"
                    >
                      Open Lesson Video
                      {index > 0 ? " " + (index + 1) : ""}
                    </a>
                  ))}
              </div>
            ) : (
              <div className="video-placeholder">
                <div className="video-play">
                  ▶
                </div>

                <span>
                  No video has been added yet.
                </span>
              </div>
            )}
          </>
        )}

        {contentTab === "Examples" && (
          <>
            <h2>Examples</h2>

            <p>
              Study the Java example below:
            </p>

            <pre className="java-code">
              {lesson.examples}
            </pre>
          </>
        )}
      </div>
    </section>
  );
}