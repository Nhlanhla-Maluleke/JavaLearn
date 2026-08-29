import React, { useState } from "react";
import "./App.css";
import "./index.css";

import { DEFAULT_LESSONS, DEFAULT_EXERCISES, MIN_PASSWORD_LENGTH, MAX_USERNAME_LENGTH } from "./data";

import Header from "./components/Header";
import { LoginPage, CreateAccountPage } from "./components/AuthPages";
import HomePage from "./components/HomePage";
import LessonPage from "./components/LessonPage";
import QuizModal from "./components/QuizModal";
import { ProfilePanel, SettingsPanel, AccountSettings } from "./components/AccountPanels";
import ConfirmationModal from "./components/ConfirmationModal";

/* =========================================================
   APP
========================================================= */

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const [loggedIn, setLoggedIn] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const [authPage, setAuthPage] = useState("login");

  const [newUsername, setNewUsername] = useState("");
  const [newUsernameError, setNewUsernameError] = useState("");

  const [newPassword, setNewPassword] = useState("");
  const [newPasswordError, setNewPasswordError] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const [currentPage, setCurrentPage] = useState("home");
  const [selectedLesson, setSelectedLesson] = useState(null);

  const lessons = DEFAULT_LESSONS;
  const exercises = DEFAULT_EXERCISES;

  const [lessonContentTab, setLessonContentTab] = useState("Reading");
  const [lessonTab, setLessonTab] = useState("lessons");

  const [xp, setXp] = useState(0);
  const [completedExercises, setCompletedExercises] = useState({});

  const [selectedExercise, setSelectedExercise] = useState(null);
  const [quizAnswerStatus, setQuizAnswerStatus] = useState(null);
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState(null);

  const [profileOpen, setProfileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [accountSettingsOpen, setAccountSettingsOpen] = useState(false);

  const [confirmation, setConfirmation] = useState(null);

  /* =========================================================
     LOGIN
  ========================================================= */

  const handleUsernameChange = (event) => {
    const value = event.target.value;

    setUsername(value);

    if (value.length > MAX_USERNAME_LENGTH) {
      setUsernameError(`Username cannot be more than ${MAX_USERNAME_LENGTH} characters.`);
    } else {
      setUsernameError("");
    }
  };

  const handlePasswordChange = (event) => {
    const value = event.target.value;

    setPassword(value);

    if (value.length > 0 && value.length < MIN_PASSWORD_LENGTH) {
      setPasswordError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
    } else {
      setPasswordError("");
    }
  };

  const handleLogin = (event) => {
    event.preventDefault();

    if (!username) {
      setUsernameError("Username is required.");
      return;
    }

    if (username.length > MAX_USERNAME_LENGTH) {
      setUsernameError(`Username cannot be more than ${MAX_USERNAME_LENGTH} characters.`);
      return;
    }

    if (!password) {
      setPasswordError("Password is required.");
      return;
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      setPasswordError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }

    setUsernameError("");
    setPasswordError("");
    setLoggedIn(true);
    setCurrentPage("home");
  };

  /* =========================================================
     CREATE ACCOUNT
  ========================================================= */

  const handleNewUsernameChange = (event) => {
    const value = event.target.value;

    setNewUsername(value);

    if (value.length > MAX_USERNAME_LENGTH) {
      setNewUsernameError(`Username cannot be more than ${MAX_USERNAME_LENGTH} characters.`);
    } else {
      setNewUsernameError("");
    }
  };

  const handleNewPasswordChange = (event) => {
    const value = event.target.value;

    setNewPassword(value);

    if (value.length > 0 && value.length < MIN_PASSWORD_LENGTH) {
      setNewPasswordError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
    } else {
      setNewPasswordError("");
    }

    if (confirmPassword && value !== confirmPassword) {
      setConfirmPasswordError("Passwords do not match.");
    } else {
      setConfirmPasswordError("");
    }
  };

  const handleConfirmPasswordChange = (event) => {
    const value = event.target.value;

    setConfirmPassword(value);

    if (value.length > 0 && value !== newPassword) {
      setConfirmPasswordError("Passwords do not match.");
    } else {
      setConfirmPasswordError("");
    }
  };

  const goToCreateAccount = () => {
    setAuthPage("createAccount");

    setNewUsername("");
    setNewPassword("");
    setConfirmPassword("");

    setNewUsernameError("");
    setNewPasswordError("");
    setConfirmPasswordError("");
  };

  const goToLoginPage = () => {
    setAuthPage("login");
  };

  const handleCreateAccount = (event) => {
    event.preventDefault();

    if (!newUsername) {
      setNewUsernameError("Username is required.");
      return;
    }

    if (newUsername.length > MAX_USERNAME_LENGTH) {
      setNewUsernameError(`Username cannot be more than ${MAX_USERNAME_LENGTH} characters.`);
      return;
    }

    if (!newPassword) {
      setNewPasswordError("Password is required.");
      return;
    }

    if (newPassword.length < MIN_PASSWORD_LENGTH) {
      setNewPasswordError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }

    if (!confirmPassword) {
      setConfirmPasswordError("Please confirm your password.");
      return;
    }

    if (confirmPassword !== newPassword) {
      setConfirmPasswordError("Passwords do not match.");
      return;
    }

    setNewUsernameError("");
    setNewPasswordError("");
    setConfirmPasswordError("");

    setUsername(newUsername);
    setPassword(newPassword);

    setLoggedIn(true);
    setCurrentPage("home");
    setAuthPage("login");
  };

  /* =========================================================
     NAVIGATION
  ========================================================= */

  const openLesson = (lesson) => {
    setSelectedLesson(lesson);
    setCurrentPage("lesson");

    setLessonTab("lessons");
    setLessonContentTab("Reading");

    setSelectedExercise(null);
    setQuizAnswerStatus(null);
    setSelectedQuizAnswer(null);

    setProfileOpen(false);
    setSettingsOpen(false);
    setAccountSettingsOpen(false);
  };

  /* =========================================================
     QUIZ
  ========================================================= */

  const openExercise = (exercise) => {
    if (exercise.type !== "quiz") {
      return;
    }

    setSelectedExercise(exercise);
    setQuizAnswerStatus(null);
    setSelectedQuizAnswer(null);
  };

  const closeExercise = () => {
    setSelectedExercise(null);
    setQuizAnswerStatus(null);
    setSelectedQuizAnswer(null);
  };

  const handleQuizAnswer = (answerIndex) => {
    if (!selectedExercise || !selectedLesson) {
      return;
    }

    const alreadyCompleted = completedExercises[selectedLesson.id] || [];

    if (alreadyCompleted.includes(selectedExercise.id)) {
      return;
    }

    setSelectedQuizAnswer(answerIndex);

    if (answerIndex === Number(selectedExercise.correctAnswer)) {
      setQuizAnswerStatus("correct");
      completeExercise(selectedExercise.id);
    } else {
      setQuizAnswerStatus("incorrect");
    }
  };

  /* =========================================================
     BACK
  ========================================================= */

  const goBack = () => {
    if (selectedExercise) {
      closeExercise();
      return;
    }

    if (accountSettingsOpen) {
      setAccountSettingsOpen(false);
      setSettingsOpen(true);
      return;
    }

    if (settingsOpen) {
      setSettingsOpen(false);
      setProfileOpen(true);
      return;
    }

    if (profileOpen) {
      setProfileOpen(false);
      return;
    }

    if (selectedLesson) {
      setSelectedLesson(null);
      setCurrentPage("home");
      return;
    }

    setCurrentPage("home");
  };

  /* =========================================================
     PROFILE / SETTINGS
  ========================================================= */

  const openProfile = () => {
    setProfileOpen(true);
    setSettingsOpen(false);
    setAccountSettingsOpen(false);
  };

  const openSettings = () => {
    setProfileOpen(false);
    setSettingsOpen(true);
    setAccountSettingsOpen(false);
  };

  const openAccountSettings = () => {
    setSettingsOpen(false);
    setAccountSettingsOpen(true);
  };

  /* =========================================================
     COMPLETE EXERCISE

     This function is only called after an exercise has
     actually been completed correctly.
  ========================================================= */

  const completeExercise = (exerciseId) => {
    if (!selectedLesson) {
      return;
    }

    const key = selectedLesson.id;

    const currentProgress = completedExercises[key] || [];

    if (currentProgress.includes(exerciseId)) {
      return;
    }

    const updatedProgress = [...currentProgress, exerciseId];

    setCompletedExercises((previous) => ({
      ...previous,
      [key]: updatedProgress,
    }));

    const exercise = exercises.find((item) => item.id === exerciseId);

    if (exercise) {
      setXp((previous) => Math.min(previous + Number(exercise.xp), lessons.length * 100));
    }
  };

  const isExerciseUnlocked = () => true;

  /* =========================================================
     ACCOUNT ACTIONS
  ========================================================= */

  const requestLogout = () => {
    setConfirmation({
      type: "logout",
      title: "Log Out",
      message:
        "Are you sure you want to log out? Your account information and learning progress will remain saved.",
    });
  };

  const requestDisable = () => {
    setConfirmation({
      type: "disable",
      title: "Disable Account",
      message:
        "Disabling your account will temporarily stop access to your account. Your information, XP and learning progress will be saved.",
    });
  };

  const requestDelete = () => {
    setConfirmation({
      type: "delete",
      title: "Delete Account",
      message:
        "Deleting your account will permanently remove your account information, XP and learning progress from the database. This action cannot be undone.",
    });
  };

  const confirmAction = () => {
    if (!confirmation) {
      return;
    }

    if (confirmation.type === "logout" || confirmation.type === "disable") {
      setLoggedIn(false);
      setSelectedLesson(null);
      setSelectedExercise(null);
      setCurrentPage("home");

      setProfileOpen(false);
      setSettingsOpen(false);
      setAccountSettingsOpen(false);

      setConfirmation(null);
      return;
    }

    if (confirmation.type === "delete") {
      setLoggedIn(false);
      setSelectedLesson(null);
      setSelectedExercise(null);
      setCurrentPage("home");

      setProfileOpen(false);
      setSettingsOpen(false);
      setAccountSettingsOpen(false);

      setUsername("");
      setPassword("");
      setXp(0);
      setCompletedExercises({});

      setConfirmation(null);
    }
  };

  /* =========================================================
     AUTH
  ========================================================= */

  if (!loggedIn) {
    if (authPage === "createAccount") {
      return (
        <CreateAccountPage
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          newUsername={newUsername}
          newUsernameError={newUsernameError}
          handleNewUsernameChange={handleNewUsernameChange}
          newPassword={newPassword}
          newPasswordError={newPasswordError}
          handleNewPasswordChange={handleNewPasswordChange}
          confirmPassword={confirmPassword}
          confirmPasswordError={confirmPasswordError}
          handleConfirmPasswordChange={handleConfirmPasswordChange}
          handleCreateAccount={handleCreateAccount}
          onBackToLogin={goToLoginPage}
        />
      );
    }

    return (
      <LoginPage
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        username={username}
        password={password}
        usernameError={usernameError}
        passwordError={passwordError}
        handleUsernameChange={handleUsernameChange}
        handlePasswordChange={handlePasswordChange}
        handleLogin={handleLogin}
        onCreateAccount={goToCreateAccount}
      />
    );
  }

  /* =========================================================
     MAIN APP
  ========================================================= */

  const isAtHomeRoot =
    currentPage === "home" &&
    !selectedLesson &&
    !profileOpen &&
    !settingsOpen &&
    !accountSettingsOpen;

  return (
    <div className={"app " + (darkMode ? "dark-mode" : "light-mode")}>
      <Header
        username={username}
        xp={xp}
        onBack={goBack}
        onProfile={openProfile}
        showBack={!isAtHomeRoot}
      />

      {profileOpen && (
        <ProfilePanel username={username} xp={xp} onSettings={openSettings} />
      )}

      {settingsOpen && (
        <SettingsPanel
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onBack={goBack}
          onAccountSettings={openAccountSettings}
          onLogout={requestLogout}
        />
      )}

      {accountSettingsOpen && (
        <AccountSettings onBack={goBack} onDisable={requestDisable} onDelete={requestDelete} />
      )}

      {!profileOpen && !settingsOpen && !accountSettingsOpen && currentPage === "home" && (
        <HomePage lessons={lessons} xp={xp} onLesson={openLesson} />
      )}

      {!profileOpen &&
        !settingsOpen &&
        !accountSettingsOpen &&
        currentPage === "lesson" &&
        selectedLesson && (
          <>
            <LessonPage
              lesson={selectedLesson}
              exercises={exercises}
              completedExercises={completedExercises[selectedLesson.id] || []}
              lessonTab={lessonTab}
              setLessonTab={setLessonTab}
              lessonContentTab={lessonContentTab}
              setLessonContentTab={setLessonContentTab}
              isExerciseUnlocked={isExerciseUnlocked}
              onCompleteExercise={completeExercise}
              onOpenExercise={openExercise}
            />

            {selectedExercise && (
              <QuizModal
                exercise={selectedExercise}
                selectedAnswer={selectedQuizAnswer}
                answerStatus={quizAnswerStatus}
                onAnswer={handleQuizAnswer}
                onClose={closeExercise}
              />
            )}
          </>
        )}

      {confirmation && (
        <ConfirmationModal
          title={confirmation.title}
          message={confirmation.message}
          onCancel={() => setConfirmation(null)}
          onConfirm={confirmAction}
        />
      )}
    </div>
  );
}

export default App;