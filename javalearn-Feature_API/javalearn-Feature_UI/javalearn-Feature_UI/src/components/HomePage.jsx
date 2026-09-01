import React from "react";

export default function HomePage({
  lessons,
  xp,
  isLecturer,
  onLesson,
  onAddSection,
}) {
  return (
    <main className="home-container">
      <div className="home-top-section">
        <div>
          <h1 className="page-title">
            Java Learning
          </h1>

          <p className="page-subtitle">
            Choose a lesson to begin learning.
          </p>
        </div>

        <div className="home-navigation-tabs">
          {isLecturer && (
            <button
              className="large-gold-tab"
              onClick={onAddSection}
            >
              + Add Section
            </button>
          )}
        </div>
      </div>

      <div className="xp-summary">
        <span>Your Progress</span>

        <strong>
          {xp} / {lessons.length * 100} XP
        </strong>
      </div>

      <div className="lesson-sequence">
        {lessons.map((lesson, index) => (
          <button
            key={lesson.id}
            className="lesson-gold-box"
            onClick={() =>
              onLesson(lesson)
            }
          >
            <span className="lesson-number">
              {index + 1}
            </span>

            <span className="lesson-name">
              {lesson.title}
            </span>
          </button>
        ))}
      </div>
    </main>
  );
}