import React from "react";

function HomePage({ lessons, xp, onLesson }) {
  return (
    <main className="home-container">
      <div className="home-top-section">
        <div>
          <h1 className="page-title">Java Learning</h1>
          <p className="page-subtitle">Choose a lesson to begin learning.</p>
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
          <React.Fragment key={lesson.id}>
            <button className="lesson-gold-box" onClick={() => onLesson(lesson)}>
              <span className="lesson-number">{index + 1}</span>
              <span className="lesson-name">{lesson.title}</span>
            </button>

            {index < lessons.length - 1 && <div className="sequence-line" />}
          </React.Fragment>
        ))}
      </div>
    </main>
  );
}

export default HomePage;
