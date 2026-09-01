import React from "react";

export default function Header({
  username,
  xp,
  showBack,
  onBack,
  onProfile,
}) {
  return (
    <header className="top-header">
      {showBack && (
        <button
          className="back-button"
          onClick={onBack}
        >
          ← Back
        </button>
      )}

      <div className="header-center-title">
        Java Learning
      </div>

      <div className="header-actions">
        <div className="user-xp-display">
          <strong>{username}</strong>
          <span>{xp} XP</span>
        </div>

        <button
          className="profile-button"
          onClick={onProfile}
        >
          <span className="person-icon">
            ●
          </span>
          <span className="person-body">
            ◢
          </span>
        </button>
      </div>
    </header>
  );
}