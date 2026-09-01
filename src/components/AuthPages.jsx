import React from "react";

/* =========================================================
   LOGIN PAGE
========================================================= */

export function LoginPage({
  darkMode,
  setDarkMode,
  loginType,
  setLoginType,
  username,
  password,
  usernameError,
  passwordError,
  handleUsernameChange,
  handlePasswordChange,
  handleLogin,
  onCreateAccount,
}) {
  return (
    <div
      className={"app login-page " + (darkMode ? "dark-mode" : "light-mode")}
    >
      <button
        className="theme-toggle login-theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light" : "☾ Dark"}
      </button>

      <div className="floating-code">
        {Array.from({ length: 7 }).map((_, index) => (
          <span key={index}>System.out.println(Ctrl_Alt_Elite);</span>
        ))}
      </div>

      <div className="login-card">
        <h1>Java Learning</h1>

        <p className="login-description">
          Learn Java, complete exercises and earn XP.
        </p>

        <div className="login-tabs">
          <button
            type="button"
            className={
              loginType === "Student"
                ? "login-tab active"
                : "login-tab"
            }
            onClick={() => setLoginType("Student")}
          >
            Student
          </button>

          <button
            type="button"
            className={
              loginType === "Lecturer"
                ? "login-tab active"
                : "login-tab"
            }
            onClick={() => setLoginType("Lecturer")}
          >
            Lecturer
          </button>
        </div>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <div className="input-label-row">
              <label>Username</label>
              <span className="field-hint">Max 15 characters</span>
            </div>

            <input
              type="text"
              value={username}
              maxLength={16}
              onChange={handleUsernameChange}
              placeholder="Enter username"
            />

            {usernameError && <p className="username-error">{usernameError}</p>}
          </div>

          <div className="input-group">
            <div className="input-label-row">
              <label>Password</label>
              <span className="field-hint">Min 4 characters</span>
            </div>

            <input
              type="password"
              value={password}
              onChange={handlePasswordChange}
              placeholder="Enter password"
            />

            {passwordError && <p className="username-error">{passwordError}</p>}
          </div>

          <button type="submit" className="main-login-button">
            Login as {loginType}
          </button>
        </form>

        <button
          type="button"
          className="create-account-button"
          onClick={onCreateAccount}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   CREATE ACCOUNT PAGE
========================================================= */

export function CreateAccountPage({
  darkMode,
  setDarkMode,
  loginType,
  setLoginType,
  newUsername,
  newUsernameError,
  handleNewUsernameChange,
  newPassword,
  newPasswordError,
  handleNewPasswordChange,
  confirmPassword,
  confirmPasswordError,
  handleConfirmPasswordChange,
  handleCreateAccount,
  onBackToLogin,
}) {
  return (
    <div
      className={"app login-page " + (darkMode ? "dark-mode" : "light-mode")}
    >
      <button
        className="theme-toggle login-theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light" : "☾ Dark"}
      </button>

      <div className="floating-code">
        {Array.from({ length: 7 }).map((_, index) => (
          <span key={index}>System.out.println(Ctrl_Alt_Elite);</span>
        ))}
      </div>

      <div className="login-card">
        <h1>Create Account</h1>

        <p className="login-description">
          Set up a new account to start learning Java.
        </p>

        <div className="login-tabs">
          <button
            type="button"
            className={
              loginType === "Student"
                ? "login-tab active"
                : "login-tab"
            }
            onClick={() => setLoginType("Student")}
          >
            Student
          </button>

          <button
            type="button"
            className={
              loginType === "Lecturer"
                ? "login-tab active"
                : "login-tab"
            }
            onClick={() => setLoginType("Lecturer")}
          >
            Lecturer
          </button>
        </div>

        <form onSubmit={handleCreateAccount}>
          <div className="input-group">
            <div className="input-label-row">
              <label>Username</label>
              <span className="field-hint">Max 15 characters</span>
            </div>

            <input
              type="text"
              value={newUsername}
              maxLength={16}
              onChange={handleNewUsernameChange}
              placeholder="Choose a username"
            />

            {newUsernameError && (
              <p className="username-error">{newUsernameError}</p>
            )}
          </div>

          <div className="input-group">
            <div className="input-label-row">
              <label>Create Password</label>
              <span className="field-hint">Min 4 characters</span>
            </div>

            <input
              type="password"
              value={newPassword}
              onChange={handleNewPasswordChange}
              placeholder="Create a password"
            />

            {newPasswordError && (
              <p className="username-error">{newPasswordError}</p>
            )}
          </div>

          <div className="input-group">
            <div className="input-label-row">
              <label>Confirm Password</label>
              <span className="field-hint">Must match</span>
            </div>

            <input
              type="password"
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
              placeholder="Re-enter your password"
            />

            {confirmPasswordError && (
              <p className="username-error">{confirmPasswordError}</p>
            )}
          </div>

          <button type="submit" className="main-login-button">
            Create Account
          </button>
        </form>

        <button
          type="button"
          className="create-account-button"
          onClick={onBackToLogin}
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}