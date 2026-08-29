import React from "react";

function Header({ username, xp, onBack, onProfile, showBack }) {
  return (
    <header className="top-header">
      {showBack ? (
        <button type="button" className="back-button" onClick={onBack}>
          ← Back
        </button>
      ) : (
        <span
          className="back-button"
          style={{ visibility: "hidden" }}
          aria-hidden="true"
        >
          ← Back
        </span>
      )}

      <div className="header-center-title">Java Learning</div>

      <div className="header-actions">
        <div className="user-xp-display">
          <strong>{username}</strong>
          <span>{xp} XP</span>
        </div>

        <button type="button" className="profile-button" onClick={onProfile}>
          <span className="person-icon">●</span>
          <span className="person-body">◢</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
