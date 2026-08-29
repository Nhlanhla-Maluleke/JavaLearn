import React from "react";

/* =========================================================
   PROFILE
========================================================= */

export function ProfilePanel({ username, xp, onSettings }) {
  return (
    <div className="profile-panel">
      <div className="profile-panel-header">
        <div className="large-profile-icon">
          <span className="large-person-head">●</span>
          <span className="large-person-body">◢</span>
        </div>

        <div>
          <strong>{username}</strong>
          <span>{xp} XP</span>
        </div>
      </div>

      <button type="button" className="profile-gold-option" onClick={onSettings}>
        Settings
      </button>
    </div>
  );
}

/* =========================================================
   SETTINGS
========================================================= */

export function SettingsPanel({ darkMode, setDarkMode, onBack, onAccountSettings, onLogout }) {
  return (
    <main className="settings-container">
      <div className="settings-heading">
        <h1>Settings</h1>

        <button type="button" className="small-back-button" onClick={onBack}>
          ← Back
        </button>
      </div>

      <div className="settings-options">
        <button
          type="button"
          className="settings-gold-tab"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀ Light Mode" : "☾ Dark Mode"}
        </button>

        <button type="button" className="settings-gold-tab" onClick={onAccountSettings}>
          Account Settings
        </button>

        <button
          type="button"
          className="settings-gold-tab logout-settings-tab"
          onClick={onLogout}
        >
          Log Out
        </button>
      </div>
    </main>
  );
}

/* =========================================================
   ACCOUNT SETTINGS
========================================================= */

export function AccountSettings({ onBack, onDisable, onDelete }) {
  return (
    <main className="account-settings-container">
      <div className="account-settings-heading">
        <button type="button" className="small-back-button" onClick={onBack}>
          ← Back
        </button>

        <h1>Account Settings</h1>
      </div>

      <div className="account-action-tabs">
        <button type="button" className="account-gold-tab" onClick={onDisable}>
          Disable Account
        </button>

        <button type="button" className="account-gold-tab delete-tab" onClick={onDelete}>
          Delete Account
        </button>
      </div>

      <div className="account-information">
        <section>
          <h2>Disable Account</h2>

          <p>
            Disabling your account will temporarily stop you from accessing your account. Your
            information will remain stored.
          </p>

          <p>
            Your XP, completed lessons and learning progress will also be saved so you can
            continue when you return.
          </p>
        </section>

        <section>
          <h2>Delete Account</h2>

          <p>
            Deleting your account is a permanent action. Your account information will be
            removed from the database.
          </p>

          <p>
            Your XP, learning progress, completed lessons and other account information will
            also be deleted and cannot be recovered.
          </p>
        </section>
      </div>
    </main>
  );
}
