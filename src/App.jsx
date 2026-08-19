import React, { useState } from "react";
import "./App.css";

/* =========================================================
   DEFAULT LESSONS
========================================================= */

const DEFAULT_LESSONS = [
  {
    id: 1,
    title: "Basics of Programming",
    reading:
      "Learn the fundamental concepts of programming and how Java programs are structured.",
    video: "",
    examples: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello Java");
    }
}`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
  {
    id: 2,
    title: "Selection",
    reading:
      "Selection allows a program to make decisions using conditions such as if, else if and else.",
    video: "",
    examples: `int score = 75;

if (score >= 50) {
    System.out.println("Pass");
} else {
    System.out.println("Fail");
}`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
  {
    id: 3,
    title: "Iteration",
    reading:
      "Iteration allows a program to repeat instructions using loops such as for, while and do-while.",
    video: "",
    examples: `for (int i = 0; i < 10; i++) {
    System.out.println(i);
}`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
  {
    id: 4,
    title: "Strings",
    reading:
      "Strings are used to store sequences of characters in Java.",
    video: "",
    examples: `String name = "Java";

System.out.println(name);
System.out.println(name.length());`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
  {
    id: 5,
    title: "Functions",
    reading:
      "Methods allow Java programs to organise reusable pieces of code.",
    video: "",
    examples: `public static int add(int a, int b) {
    return a + b;
}`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
  {
    id: 6,
    title: "Testing",
    reading:
      "Testing helps programmers verify that their programs behave as expected.",
    video: "",
    examples: `int result = 10 + 5;

if (result == 15) {
    System.out.println("Test passed");
}`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
  {
    id: 7,
    title: "Arrays",
    reading:
      "Arrays allow Java programs to store multiple values of the same type.",
    video: "",
    examples: `int[] numbers = {10, 20, 30, 40};

System.out.println(numbers[0]);`,
    readingPdfUrl: null,
    readingPdfName: "",
  },
];

/* =========================================================
   DEFAULT EXERCISES

   sectionIds:
   "all" = exercise belongs to every section
   [1, 2] = exercise belongs only to those sections

   unlockMode:
   "fiftyPercent" = student needs 50% of the OTHER exercises
   "immediate" = student can open it immediately
========================================================= */

const DEFAULT_EXERCISES = [
  {
    id: 1,
    title: "Quiz",
    description:
      "Test your understanding with multiple-choice questions.",
    xp: 20,
    hint:
      "Read the question carefully and remember the basic Java concepts covered in this lesson.",
    sectionIds: "all",
    unlockMode: "immediate",
  },
  {
    id: 2,
    title: "True or False",
    description:
      "Test your knowledge with True or False questions.",
    xp: 20,
    hint:
      "Think about whether the statement follows the Java rules you learned in the lesson.",
    sectionIds: "all",
    unlockMode: "immediate",
  },
  {
    id: 3,
    title: "Fill in the Blank",
    description:
      "Complete the missing parts of Java code.",
    xp: 30,
    hint:
      "Look at the code around the blank and identify which Java keyword, variable, operator or value belongs there.",
    sectionIds: "all",
    unlockMode: "fiftyPercent",
  },
  {
    id: 4,
    title: "Identify the Error",
    description:
      "Find and correct errors in Java code.",
    xp: 30,
    hint:
      "Check the code carefully for syntax errors, incorrect keywords, missing symbols and incorrect variable usage.",
    sectionIds: "all",
    unlockMode: "fiftyPercent",
  },
];

const MIN_PASSWORD_LENGTH = 5;
const MAX_USERNAME_LENGTH = 15;

/* =========================================================
   APP
========================================================= */

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const [loggedIn, setLoggedIn] = useState(false);

  const [loginType, setLoginType] = useState("Student");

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

  const [lessons, setLessons] = useState(DEFAULT_LESSONS);

  const [exercises, setExercises] = useState(DEFAULT_EXERCISES);

  const [lessonContentTab, setLessonContentTab] = useState("Reading");

  const [lessonTab, setLessonTab] = useState("lessons");

  const [xp, setXp] = useState(0);

  /*
    completedExercises:
    {
      sectionId: [exerciseId, exerciseId]
    }
  */
  const [completedExercises, setCompletedExercises] = useState({});

  const [profileOpen, setProfileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [accountSettingsOpen, setAccountSettingsOpen] = useState(false);

  const [confirmation, setConfirmation] = useState(null);

  const [showAddSection, setShowAddSection] = useState(false);
  const [showAddExercise, setShowAddExercise] = useState(false);

  const [editingExercise, setEditingExercise] = useState(null);

  const [newSection, setNewSection] = useState({
    title: "",
    reading: "",
    video: "",
    examples: "",
    readingPdfUrl: "",
    readingPdfName: "",
  });

  const [newExercise, setNewExercise] = useState({
    title: "",
    description: "",
    xp: 10,
    hint: "",
    sectionChoice: "specific",
    sectionId: "",
    unlockMode: "fiftyPercent",
  });

  /* =========================================================
     AUTH
  ========================================================= */

  const handleUsernameChange = (event) => {
    const value = event.target.value;

    setUsername(value);

    if (value.length > MAX_USERNAME_LENGTH) {
      setUsernameError(
        "Username cannot be more than " +
          MAX_USERNAME_LENGTH +
          " characters."
      );
    } else {
      setUsernameError("");
    }
  };

  const handlePasswordChange = (event) => {
    const value = event.target.value;

    setPassword(value);

    if (value.length > 0 && value.length < MIN_PASSWORD_LENGTH) {
      setPasswordError(
        "Password must be at least " +
          MIN_PASSWORD_LENGTH +
          " characters."
      );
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
      setUsernameError(
        "Username cannot be more than " +
          MAX_USERNAME_LENGTH +
          " characters."
      );
      return;
    }

    if (!password) {
      setPasswordError("Password is required.");
      return;
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      setPasswordError(
        "Password must be at least " +
          MIN_PASSWORD_LENGTH +
          " characters."
      );
      return;
    }

    setUsernameError("");
    setPasswordError("");

    setLoggedIn(true);
    setCurrentPage("home");
  };

  const handleNewUsernameChange = (event) => {
    const value = event.target.value;

    setNewUsername(value);

    if (value.length > MAX_USERNAME_LENGTH) {
      setNewUsernameError(
        "Username cannot be more than " +
          MAX_USERNAME_LENGTH +
          " characters."
      );
    } else {
      setNewUsernameError("");
    }
  };

  const handleNewPasswordChange = (event) => {
    const value = event.target.value;

    setNewPassword(value);

    if (value.length > 0 && value.length < MIN_PASSWORD_LENGTH) {
      setNewPasswordError(
        "Password must be at least " +
          MIN_PASSWORD_LENGTH +
          " characters."
      );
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
      setNewUsernameError(
        "Username cannot be more than " +
          MAX_USERNAME_LENGTH +
          " characters."
      );
      return;
    }

    if (!newPassword) {
      setNewPasswordError("Password is required.");
      return;
    }

    if (newPassword.length < MIN_PASSWORD_LENGTH) {
      setNewPasswordError(
        "Password must be at least " +
          MIN_PASSWORD_LENGTH +
          " characters."
      );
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

    setProfileOpen(false);
    setSettingsOpen(false);
    setAccountSettingsOpen(false);
    setShowAddSection(false);
    setShowAddExercise(false);
    setEditingExercise(null);
  };

  const openLeaderboard = () => {
    setCurrentPage("leaderboard");
    setSelectedLesson(null);

    setProfileOpen(false);
    setSettingsOpen(false);
    setAccountSettingsOpen(false);
    setShowAddSection(false);
    setShowAddExercise(false);
    setEditingExercise(null);
  };

  const openAddSection = () => {
    setShowAddSection(true);
  };

  const openAddExercise = () => {
    if (!selectedLesson) {
      return;
    }

    setNewExercise({
      title: "",
      description: "",
      xp: 10,
      hint: "",
      sectionChoice: "specific",
      sectionId: String(selectedLesson.id),
      unlockMode: "fiftyPercent",
    });

    setShowAddExercise(true);
  };

  const goBack = () => {
    if (showAddSection) {
      setShowAddSection(false);
      return;
    }

    if (showAddExercise) {
      setShowAddExercise(false);
      return;
    }

    if (editingExercise) {
      setEditingExercise(null);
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

    if (currentPage === "leaderboard") {
      setCurrentPage("home");
      return;
    }

    setCurrentPage("home");
  };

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
     EXERCISE HELPERS
  ========================================================= */

  const exerciseBelongsToSection = (exercise, sectionId) => {
    if (exercise.sectionIds === "all") {
      return true;
    }

    return (
      Array.isArray(exercise.sectionIds) &&
      exercise.sectionIds.includes(sectionId)
    );
  };

  const getExercisesForSection = (sectionId) => {
    return exercises.filter((exercise) =>
      exerciseBelongsToSection(exercise, sectionId)
    );
  };

  /*
    Student unlock rule.

    If immediate:
      Always open.

    If fiftyPercent:
      Count OTHER exercises in this section.
      Student needs at least 50% of those other exercises completed.

    Example:
      4 exercises in section
      Current exercise is excluded
      3 other exercises exist
      Student needs ceil(3 * 0.5) = 2 completed.
  */
  const isExerciseUnlocked = (exercise, sectionId) => {
    if (!exercise) {
      return false;
    }

    if (exercise.unlockMode === "immediate") {
      return true;
    }

    const sectionExercises = getExercisesForSection(sectionId);

    const otherExercises = sectionExercises.filter(
      (item) => item.id !== exercise.id
    );

    if (otherExercises.length === 0) {
      return true;
    }

    const progress = completedExercises[sectionId] || [];

    const completedOtherExercises = otherExercises.filter((item) =>
      progress.includes(item.id)
    ).length;

    const required = Math.ceil(otherExercises.length * 0.5);

    return completedOtherExercises >= required;
  };

  /* =========================================================
     COMPLETE EXERCISE
  ========================================================= */

  const completeExercise = (exerciseId) => {
    if (!selectedLesson) {
      return;
    }

    const sectionId = selectedLesson.id;

    const currentProgress = completedExercises[sectionId] || [];

    if (currentProgress.includes(exerciseId)) {
      return;
    }

    const exercise = exercises.find(
      (item) => item.id === exerciseId
    );

    if (!exercise) {
      return;
    }

    if (!isExerciseUnlocked(exercise, sectionId)) {
      return;
    }

    const updatedProgress = [...currentProgress, exerciseId];

    setCompletedExercises((previous) => ({
      ...previous,
      [sectionId]: updatedProgress,
    }));

    setXp((previous) => previous + Number(exercise.xp || 0));
  };

  /* =========================================================
     PDF
  ========================================================= */

  const handleReadingPdfUpload = (event) => {
    const file =
      event.target.files && event.target.files[0];

    if (!file) {
      return;
    }

    if (file.type !== "application/pdf") {
      return;
    }

    const objectUrl = URL.createObjectURL(file);

    setNewSection((previous) => ({
      ...previous,
      readingPdfUrl: objectUrl,
      readingPdfName: file.name,
    }));
  };

  const removeReadingPdf = () => {
    setNewSection((previous) => ({
      ...previous,
      readingPdfUrl: "",
      readingPdfName: "",
    }));
  };

  /* =========================================================
     ADD SECTION
  ========================================================= */

  const addSection = (event) => {
    event.preventDefault();

    if (!newSection.title.trim()) {
      return;
    }

    const section = {
      id: Date.now(),
      title: newSection.title.trim(),
      reading:
        newSection.reading.trim() ||
        "Reading content will be available soon.",
      video: newSection.video.trim(),
      examples:
        newSection.examples.trim() ||
        "// Example will be added soon.",
      readingPdfUrl: newSection.readingPdfUrl || "",
      readingPdfName: newSection.readingPdfName || "",
    };

    setLessons((previous) => [...previous, section]);

    setNewSection({
      title: "",
      reading: "",
      video: "",
      examples: "",
      readingPdfUrl: "",
      readingPdfName: "",
    });

    setShowAddSection(false);
  };

  /* =========================================================
     ADD EXERCISE
  ========================================================= */

  const prepareExercise = () => {
    if (!newExercise.title.trim()) {
      return null;
    }

    const nextId =
      exercises.length > 0
        ? Math.max(...exercises.map((item) => item.id)) + 1
        : 1;

    const sectionIds =
      newExercise.sectionChoice === "all"
        ? "all"
        : [Number(newExercise.sectionId)];

    return {
      id: nextId,
      title: newExercise.title.trim(),
      description:
        newExercise.description.trim() ||
        "Complete this exercise.",
      xp: Number(newExercise.xp) || 10,
      hint:
        newExercise.hint.trim() ||
        "Review the lesson material carefully.",
      sectionIds,
      unlockMode: newExercise.unlockMode,
    };
  };

  const submitAddExercise = (event) => {
    event.preventDefault();

    const exercise = prepareExercise();

    if (!exercise) {
      return;
    }

    /*
      If lecturer selected EVERY SECTION,
      show confirmation first.
    */
    if (newExercise.sectionChoice === "all") {
      setConfirmation({
        type: "addExerciseEverywhere",
        title: "Add Exercise to Every Section?",
        message:
          "This exercise will be added to every section. Students in every section will be able to see it according to the unlock rule you selected. Do you want to continue?",
        exercise,
      });

      return;
    }

    addExerciseToSections(exercise);
  };

  const addExerciseToSections = (exercise) => {
    setExercises((previous) => [
      ...previous,
      exercise,
    ]);

    setNewExercise({
      title: "",
      description: "",
      xp: 10,
      hint: "",
      sectionChoice: "specific",
      sectionId: selectedLesson
        ? String(selectedLesson.id)
        : "",
      unlockMode: "fiftyPercent",
    });

    setShowAddExercise(false);
  };

  /* =========================================================
     EDIT EXERCISE
  ========================================================= */

  const openEditExercise = (exercise) => {
    setEditingExercise({
      ...exercise,
      sectionIds:
        exercise.sectionIds === "all"
          ? "all"
          : [...exercise.sectionIds],
    });
  };

  const saveExerciseEdit = (updatedExercise) => {
    setExercises((previous) =>
      previous.map((exercise) =>
        exercise.id === updatedExercise.id
          ? {
              ...updatedExercise,
              title: updatedExercise.title.trim(),
              description:
                updatedExercise.description.trim(),
              hint: updatedExercise.hint.trim(),
              xp: Number(updatedExercise.xp) || 10,
            }
          : exercise
      )
    );

    setEditingExercise(null);
  };

  /* =========================================================
     LOGOUT / ACCOUNT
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

    if (confirmation.type === "addExerciseEverywhere") {
      addExerciseToSections(confirmation.exercise);
      setConfirmation(null);
      return;
    }

    if (
      confirmation.type === "logout" ||
      confirmation.type === "disable"
    ) {
      setLoggedIn(false);
      setSelectedLesson(null);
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
     LOGIN / CREATE ACCOUNT
  ========================================================= */

  if (!loggedIn) {
    if (authPage === "createAccount") {
      return (
        <CreateAccountPage
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          loginType={loginType}
          setLoginType={setLoginType}
          newUsername={newUsername}
          newUsernameError={newUsernameError}
          handleNewUsernameChange={handleNewUsernameChange}
          newPassword={newPassword}
          newPasswordError={newPasswordError}
          handleNewPasswordChange={handleNewPasswordChange}
          confirmPassword={confirmPassword}
          confirmPasswordError={confirmPasswordError}
          handleConfirmPasswordChange={
            handleConfirmPasswordChange
          }
          handleCreateAccount={handleCreateAccount}
          onBackToLogin={goToLoginPage}
        />
      );
    }

    return (
      <LoginPage
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        loginType={loginType}
        setLoginType={setLoginType}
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

  const isLecturer = loginType === "Lecturer";

  return (
    <div
      className={
        "app " +
        (darkMode ? "dark-mode" : "light-mode")
      }
    >
      <Header
        username={username}
        xp={xp}
        isLecturer={isLecturer}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onBack={goBack}
        onProfile={openProfile}
      />

      {profileOpen && (
        <ProfilePanel
          username={username}
          xp={xp}
          isLecturer={isLecturer}
          onSettings={openSettings}
          onLogout={requestLogout}
        />
      )}

      {settingsOpen && (
        <SettingsPanel
          onBack={goBack}
          onAccountSettings={openAccountSettings}
          onLogout={requestLogout}
        />
      )}

      {accountSettingsOpen && (
        <AccountSettings
          onBack={goBack}
          onDisable={requestDisable}
          onDelete={requestDelete}
        />
      )}

      {!profileOpen &&
        !settingsOpen &&
        !accountSettingsOpen &&
        currentPage === "home" && (
          <>
            <HomePage
              lessons={lessons}
              xp={xp}
              isLecturer={isLecturer}
              onLesson={openLesson}
              onLeaderboard={openLeaderboard}
              onAddSection={openAddSection}
            />

            {showAddSection && (
              <AddSectionModal
                section={newSection}
                setSection={setNewSection}
                onClose={() =>
                  setShowAddSection(false)
                }
                onAdd={addSection}
                onUploadPdf={handleReadingPdfUpload}
                onRemovePdf={removeReadingPdf}
              />
            )}
          </>
        )}

      {!profileOpen &&
        !settingsOpen &&
        !accountSettingsOpen &&
        currentPage === "leaderboard" && (
          <LeaderboardPage
            username={username}
            xp={xp}
            isLecturer={isLecturer}
          />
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
              completedExercises={
                completedExercises[selectedLesson.id] || []
              }
              lessonTab={lessonTab}
              setLessonTab={setLessonTab}
              lessonContentTab={lessonContentTab}
              setLessonContentTab={setLessonContentTab}
              isExerciseUnlocked={isExerciseUnlocked}
              onCompleteExercise={completeExercise}
              isLecturer={isLecturer}
              onAddExercise={openAddExercise}
              onEditExercise={openEditExercise}
              getExercisesForSection={
                getExercisesForSection
              }
            />

            {showAddExercise && (
              <AddExerciseModal
                exercise={newExercise}
                setExercise={setNewExercise}
                lessons={lessons}
                selectedLesson={selectedLesson}
                onClose={() =>
                  setShowAddExercise(false)
                }
                onAdd={submitAddExercise}
              />
            )}
          </>
        )}

      {editingExercise && (
        <EditExerciseModal
          exercise={editingExercise}
          onClose={() =>
            setEditingExercise(null)
          }
          onSave={saveExerciseEdit}
        />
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

/* =========================================================
   LOGIN
========================================================= */

function LoginPage({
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
      className={
        "app login-page " +
        (darkMode ? "dark-mode" : "light-mode")
      }
    >
      <button
        className="theme-toggle login-theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light" : "☾ Dark"}
      </button>

      <div className="floating-code">
        <span>
          System.out.println(Ctrl_Alt_Elite);
        </span>
        <span>
          System.out.println(Ctrl_Alt_Elite);
        </span>
        <span>
          System.out.println(Ctrl_Alt_Elite);
        </span>
        <span>
          System.out.println(Ctrl_Alt_Elite);
        </span>
        <span>
          System.out.println(Ctrl_Alt_Elite);
        </span>
        <span>
          System.out.println(Ctrl_Alt_Elite);
        </span>
        <span>
          System.out.println(Ctrl_Alt_Elite);
        </span>
      </div>

      <div className="login-card">
        <h1>Java Learning</h1>

        <p className="login-description">
          Learn Java, complete exercises and earn XP.
        </p>

        <div className="login-tabs">
          <button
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
              <span className="field-hint">
                Max 15 characters
              </span>
            </div>

            <input
              type="text"
              value={username}
              maxLength={16}
              onChange={handleUsernameChange}
              placeholder="Enter username"
            />

            {usernameError && (
              <p className="username-error">
                {usernameError}
              </p>
            )}
          </div>

          <div className="input-group">
            <div className="input-label-row">
              <label>Password</label>
              <span className="field-hint">
                Min 5 characters
              </span>
            </div>

            <input
              type="password"
              value={password}
              onChange={handlePasswordChange}
              placeholder="Enter password"
            />

            {passwordError && (
              <p className="username-error">
                {passwordError}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="main-login-button"
          >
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
   CREATE ACCOUNT
========================================================= */

function CreateAccountPage({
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
      className={
        "app login-page " +
        (darkMode ? "dark-mode" : "light-mode")
      }
    >
      <button
        className="theme-toggle login-theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light" : "☾ Dark"}
      </button>

      <div className="floating-code">
        <span>
          System.out.println(Ctrl_Alt_Elite);
        </span>
        <span>
          System.out.println(Ctrl_Alt_Elite);
        </span>
        <span>
          System.out.println(Ctrl_Alt_Elite);
        </span>
        <span>
          System.out.println(Ctrl_Alt_Elite);
        </span>
        <span>
          System.out.println(Ctrl_Alt_Elite);
        </span>
        <span>
          System.out.println(Ctrl_Alt_Elite);
        </span>
        <span>
          System.out.println(Ctrl_Alt_Elite);
        </span>
      </div>

      <div className="login-card">
        <h1>Create Account</h1>

        <p className="login-description">
          Set up a new account to start learning Java.
        </p>

        <div className="login-tabs">
          <button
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
              <span className="field-hint">
                Max 15 characters
              </span>
            </div>

            <input
              type="text"
              value={newUsername}
              maxLength={16}
              onChange={handleNewUsernameChange}
              placeholder="Choose a username"
            />

            {newUsernameError && (
              <p className="username-error">
                {newUsernameError}
              </p>
            )}
          </div>

          <div className="input-group">
            <div className="input-label-row">
              <label>Create Password</label>
              <span className="field-hint">
                Min 5 characters
              </span>
            </div>

            <input
              type="password"
              value={newPassword}
              onChange={handleNewPasswordChange}
              placeholder="Create a password"
            />

            {newPasswordError && (
              <p className="username-error">
                {newPasswordError}
              </p>
            )}
          </div>

          <div className="input-group">
            <div className="input-label-row">
              <label>Confirm Password</label>
              <span className="field-hint">
                Must match
              </span>
            </div>

            <input
              type="password"
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
              placeholder="Re-enter your password"
            />

            {confirmPasswordError && (
              <p className="username-error">
                {confirmPasswordError}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="main-login-button"
          >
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

/* =========================================================
   HEADER
========================================================= */

function Header({
  username,
  xp,
  isLecturer,
  darkMode,
  setDarkMode,
  onBack,
  onProfile,
}) {
  return (
    <header className="top-header">
      <button
        className="back-button"
        onClick={onBack}
      >
        ← Back
      </button>

      <div className="header-center-title">
        Java Learning
      </div>

      <div className="header-actions">
        <div className="user-xp-display">
          <strong>{username}</strong>

          {isLecturer ? (
            <span>Lecturer</span>
          ) : (
            <span>{xp} XP</span>
          )}
        </div>

        <button
          className="profile-button"
          onClick={onProfile}
        >
          <span className="person-icon">●</span>
          <span className="person-body">◢</span>
        </button>

        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀" : "☾"}
        </button>
      </div>
    </header>
  );
}

/* =========================================================
   HOME
========================================================= */

function HomePage({
  lessons,
  xp,
  isLecturer,
  onLesson,
  onLeaderboard,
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
          <button
            className="large-gold-tab"
            onClick={onLeaderboard}
          >
            Leaderboard
          </button>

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

        {isLecturer ? (
          <strong>Lecturer Account</strong>
        ) : (
          <strong>
            {xp} / {lessons.length * 100} XP
          </strong>
        )}
      </div>

      <div className="lesson-sequence">
        {lessons.map((lesson, index) => (
          <React.Fragment key={lesson.id}>
            <button
              className="lesson-gold-box"
              onClick={() => onLesson(lesson)}
            >
              <span className="lesson-number">
                {index + 1}
              </span>

              <span className="lesson-name">
                {lesson.title}
              </span>
            </button>

            {index < lessons.length - 1 && (
              <div className="sequence-line" />
            )}
          </React.Fragment>
        ))}
      </div>
    </main>
  );
}

/* =========================================================
   LESSON
========================================================= */

function LessonPage({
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
  getExercisesForSection,
}) {
  const sectionExercises =
    getExercisesForSection(lesson.id);

  return (
    <main className="lesson-container">
      <div className="lesson-header">
        <h1>{lesson.title}</h1>

        <p>
          {isLecturer
            ? "View and manage the exercises for this section."
            : "Complete the exercises to earn XP from this section."}
        </p>
      </div>

      <div className="lesson-main-tabs">
        <button
          className={
            lessonTab === "lessons"
              ? "lesson-main-tab active"
              : "lesson-main-tab"
          }
          onClick={() => setLessonTab("lessons")}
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
            onClick={() => setLessonTab("exercises")}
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
          setContentTab={setLessonContentTab}
        />
      )}

      {lessonTab === "exercises" && (
        <ExercisesSection
          exercises={sectionExercises}
          completedExercises={completedExercises}
          isExerciseUnlocked={isExerciseUnlocked}
          onCompleteExercise={onCompleteExercise}
          lessonId={lesson.id}
          isLecturer={isLecturer}
          onEditExercise={onEditExercise}
        />
      )}
    </main>
  );
}

/* =========================================================
   LESSON CONTENT
========================================================= */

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
          onClick={() => setContentTab("Reading")}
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
          onClick={() => setContentTab("Video")}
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
          onClick={() => setContentTab("Examples")}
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
                    href={lesson.readingPdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="video-link"
                  >
                    Open in New Tab
                  </a>
                </div>

                <iframe
                  src={lesson.readingPdfUrl}
                  title="Lesson reading PDF"
                  className="pdf-viewer"
                />
              </div>
            ) : (
              <p>{lesson.reading}</p>
            )}

            <div className="example-information">
              <h3>What you will learn</h3>

              <ul>
                <li>
                  Understand the main concepts.
                </li>
                <li>
                  Learn how the concepts work in Java.
                </li>
                <li>
                  Apply the concepts to programming
                  problems.
                </li>
                <li>
                  Recognise common programming mistakes.
                </li>
                <li>Prepare for the exercises.</li>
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

                <a
                  href={lesson.video}
                  target="_blank"
                  rel="noreferrer"
                  className="video-link"
                >
                  Open Lesson Video
                </a>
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

/* =========================================================
   EXERCISES
========================================================= */

function ExercisesSection({
  exercises,
  completedExercises,
  isExerciseUnlocked,
  onCompleteExercise,
  lessonId,
  isLecturer,
  onEditExercise,
}) {
  return (
    <section className="challenges-section">
      <div className="challenge-introduction">
        <h2>Exercises</h2>

        {isLecturer ? (
          <>
            <p>
              All exercises are open for lecturers.
            </p>

            <p>
              Use Edit to change the exercise's
              student unlock rule.
            </p>
          </>
        ) : (
          <>
            <p>
              Exercises can be locked or opened
              immediately by the lecturer.
            </p>

            <p>
              A locked exercise opens after you
              complete 50% of the other exercises
              assigned to this section.
            </p>
          </>
        )}
      </div>

      <div className="challenge-list">
        {exercises.length === 0 && (
          <div className="empty-exercises">
            <h3>No exercises yet</h3>
            <p>
              Your lecturer has not added any
              exercises to this section.
            </p>
          </div>
        )}

        {exercises.map((exercise) => {
          /*
            IMPORTANT:
            Lecturers always get access.
            Students must follow the unlock rule.
          */
          const unlocked = isLecturer
            ? true
            : isExerciseUnlocked(
                exercise,
                lessonId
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
            />
          );
        })}
      </div>

      {!isLecturer && (
        <div className="lesson-xp-total">
          <span>
            XP available from these exercises
          </span>

          <strong>
            {exercises.reduce(
              (total, exercise) =>
                total + Number(exercise.xp || 0),
              0
            )}{" "}
            XP
          </strong>
        </div>
      )}
    </section>
  );
}

/* =========================================================
   EXERCISE CARD
========================================================= */

function ExerciseCard({
  exercise,
  unlocked,
  completed,
  isLecturer,
  onComplete,
  onEdit,
}) {
  const [hintVisible, setHintVisible] =
    useState(false);

  return (
    <div
      className={
        "challenge-card " +
        (!unlocked
          ? "challenge-locked "
          : "") +
        (completed
          ? "challenge-completed"
          : "")
      }
    >
      <div className="challenge-number">
        {unlocked ? exercise.id : "🔒"}
      </div>

      <div className="challenge-details">
        <div className="exercise-title-row">
          <h3>{exercise.title}</h3>

          {exercise.sectionIds === "all" && (
            <span className="every-section-badge">
              Every Section
            </span>
          )}
        </div>

        <p>{exercise.description}</p>

        <span className="challenge-xp">
          +{exercise.xp} XP
        </span>

        <div className="exercise-rule">
          <strong>Student access:</strong>{" "}
          {exercise.unlockMode ===
          "immediate"
            ? "Open immediately"
            : "Unlock after completing 50% of other exercises"}
        </div>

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
          disabled={!unlocked}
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
            className="exercise-edit-button"
            onClick={onEdit}
          >
            ✏ Edit
          </button>
        )}

        {!isLecturer && (
          <button
            className="challenge-action"
            disabled={!unlocked || completed}
            onClick={onComplete}
          >
            {completed
              ? "Completed"
              : unlocked
              ? "Complete"
              : "Locked"}
          </button>
        )}

        {isLecturer && (
          <button
            className="challenge-action"
            onClick={onEdit}
          >
            Edit Exercise
          </button>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   ADD SECTION MODAL
========================================================= */

function AddSectionModal({
  section,
  setSection,
  onClose,
  onAdd,
  onUploadPdf,
  onRemovePdf,
}) {
  return (
    <div className="modal-background">
      <div className="add-modal">
        <div className="modal-heading">
          <div>
            <h2>Add New Section</h2>
            <p>
              Create a new Java learning section.
            </p>
          </div>

          <button
            className="modal-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form onSubmit={onAdd}>
          <div className="form-field">
            <label>Section Name</label>

            <input
              type="text"
              value={section.title}
              onChange={(event) =>
                setSection({
                  ...section,
                  title: event.target.value,
                })
              }
              placeholder="e.g. Object Oriented Programming"
            />
          </div>

          <div className="form-field">
            <label>Reading</label>

            <textarea
              value={section.reading}
              onChange={(event) =>
                setSection({
                  ...section,
                  reading: event.target.value,
                })
              }
              placeholder="Enter the reading material..."
            />

            <span className="form-help-text">
              You can type the reading above, or
              upload a PDF below.
            </span>
          </div>

          <div className="form-field">
            <label>Reading PDF</label>

            <div className="pdf-upload-box">
              <input
                type="file"
                accept="application/pdf"
                onChange={onUploadPdf}
                className="pdf-upload-input"
              />

              {section.readingPdfName && (
                <div className="pdf-upload-selected">
                  <span>
                    📄 {section.readingPdfName}
                  </span>

                  <button
                    type="button"
                    className="pdf-remove-button"
                    onClick={onRemovePdf}
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="form-field">
            <label>Video Link</label>

            <input
              type="url"
              value={section.video}
              onChange={(event) =>
                setSection({
                  ...section,
                  video: event.target.value,
                })
              }
              placeholder="https://..."
            />
          </div>

          <div className="form-field">
            <label>Examples</label>

            <textarea
              className="code-input"
              value={section.examples}
              onChange={(event) =>
                setSection({
                  ...section,
                  examples: event.target.value,
                })
              }
              placeholder="Enter Java examples..."
            />
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="confirm-button"
            >
              Add Section
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* =========================================================
   ADD EXERCISE MODAL
========================================================= */

function AddExerciseModal({
  exercise,
  setExercise,
  lessons,
  selectedLesson,
  onClose,
  onAdd,
}) {
  return (
    <div className="modal-background">
      <div className="add-modal exercise-modal">
        <div className="modal-heading">
          <div>
            <h2>Add New Exercise</h2>

            <p>
              Choose where this exercise should
              appear and how students unlock it.
            </p>
          </div>

          <button
            className="modal-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form onSubmit={onAdd}>
          <div className="form-field">
            <label>Exercise Name</label>

            <input
              type="text"
              value={exercise.title}
              onChange={(event) =>
                setExercise({
                  ...exercise,
                  title: event.target.value,
                })
              }
              placeholder="e.g. Java Variables Exercise"
            />
          </div>

          <div className="form-field">
            <label>Description</label>

            <textarea
              value={exercise.description}
              onChange={(event) =>
                setExercise({
                  ...exercise,
                  description:
                    event.target.value,
                })
              }
              placeholder="Describe the exercise..."
            />
          </div>

          <div className="form-field">
            <label>Hint</label>

            <textarea
              value={exercise.hint}
              onChange={(event) =>
                setExercise({
                  ...exercise,
                  hint: event.target.value,
                })
              }
              placeholder="Enter a helpful hint..."
            />
          </div>

          <div className="form-field">
            <label>XP Reward</label>

            <input
              type="number"
              min="1"
              max="100"
              value={exercise.xp}
              onChange={(event) =>
                setExercise({
                  ...exercise,
                  xp: event.target.value,
                })
              }
            />
          </div>

          {/* =================================================
              SECTION SCOPE - GOLD TABS
          ================================================= */}

          <div className="form-field">
            <label>
              Where should this exercise be added?
            </label>

            <div className="exercise-scope-tabs">
              <button
                type="button"
                className={
                  exercise.sectionChoice ===
                  "specific"
                    ? "scope-gold-tab active"
                    : "scope-gold-tab"
                }
                onClick={() =>
                  setExercise({
                    ...exercise,
                    sectionChoice:
                      "specific",
                    sectionId:
                      exercise.sectionId ||
                      String(
                        selectedLesson.id
                      ),
                  })
                }
              >
                This Section
              </button>

              <button
                type="button"
                className={
                  exercise.sectionChoice ===
                  "all"
                    ? "scope-gold-tab active"
                    : "scope-gold-tab"
                }
                onClick={() =>
                  setExercise({
                    ...exercise,
                    sectionChoice: "all",
                  })
                }
              >
                Every Section
              </button>
            </div>
          </div>

          {exercise.sectionChoice ===
            "specific" && (
            <div className="form-field">
              <label>Select Section</label>

              <select
                value={exercise.sectionId}
                onChange={(event) =>
                  setExercise({
                    ...exercise,
                    sectionId:
                      event.target.value,
                  })
                }
              >
                {lessons.map((lesson) => (
                  <option
                    key={lesson.id}
                    value={lesson.id}
                  >
                    {lesson.title}
                    {lesson.id ===
                    selectedLesson.id
                      ? " — Current Section"
                      : ""}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* =================================================
              UNLOCK RULE - GOLD TABS
          ================================================= */}

          <div className="form-field">
            <label>
              Student Unlock Rule
            </label>

            <div className="exercise-scope-tabs">
              <button
                type="button"
                className={
                  exercise.unlockMode ===
                  "fiftyPercent"
                    ? "scope-gold-tab active"
                    : "scope-gold-tab"
                }
                onClick={() =>
                  setExercise({
                    ...exercise,
                    unlockMode:
                      "fiftyPercent",
                  })
                }
              >
                🔒 Unlock at 50%
              </button>

              <button
                type="button"
                className={
                  exercise.unlockMode ===
                  "immediate"
                    ? "scope-gold-tab active"
                    : "scope-gold-tab"
                }
                onClick={() =>
                  setExercise({
                    ...exercise,
                    unlockMode:
                      "immediate",
                  })
                }
              >
                🔓 Open Immediately
              </button>
            </div>

            <span className="form-help-text">
              "Unlock at 50%" means the student
              must complete at least half of the
              other exercises in the section.
            </span>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="confirm-button"
            >
              {exercise.sectionChoice ===
              "all"
                ? "Add to Every Section"
                : "Add Exercise"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* =========================================================
   EDIT EXERCISE MODAL
========================================================= */

function EditExerciseModal({
  exercise,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState({
    ...exercise,
  });

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.title.trim()) {
      return;
    }

    onSave(form);
  };

  return (
    <div className="modal-background">
      <div className="add-modal exercise-modal">
        <div className="modal-heading">
          <div>
            <h2>Edit Exercise</h2>

            <p>
              Change the exercise and its student
              access rule.
            </p>
          </div>

          <button
            className="modal-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label>Exercise Name</label>

            <input
              type="text"
              value={form.title}
              onChange={(event) =>
                setForm({
                  ...form,
                  title: event.target.value,
                })
              }
            />
          </div>

          <div className="form-field">
            <label>Description</label>

            <textarea
              value={form.description}
              onChange={(event) =>
                setForm({
                  ...form,
                  description:
                    event.target.value,
                })
              }
            />
          </div>

          <div className="form-field">
            <label>Hint</label>

            <textarea
              value={form.hint}
              onChange={(event) =>
                setForm({
                  ...form,
                  hint: event.target.value,
                })
              }
            />
          </div>

          <div className="form-field">
            <label>XP Reward</label>

            <input
              type="number"
              min="1"
              max="100"
              value={form.xp}
              onChange={(event) =>
                setForm({
                  ...form,
                  xp: event.target.value,
                })
              }
            />
          </div>

          {/* GOLD UNLOCK TABS */}

          <div className="form-field">
            <label>
              Student Unlock Rule
            </label>

            <div className="exercise-scope-tabs">
              <button
                type="button"
                className={
                  form.unlockMode ===
                  "fiftyPercent"
                    ? "scope-gold-tab active"
                    : "scope-gold-tab"
                }
                onClick={() =>
                  setForm({
                    ...form,
                    unlockMode:
                      "fiftyPercent",
                  })
                }
              >
                🔒 Unlock at 50%
              </button>

              <button
                type="button"
                className={
                  form.unlockMode ===
                  "immediate"
                    ? "scope-gold-tab active"
                    : "scope-gold-tab"
                }
                onClick={() =>
                  setForm({
                    ...form,
                    unlockMode:
                      "immediate",
                  })
                }
              >
                🔓 Open Immediately
              </button>
            </div>

            <span className="form-help-text">
              This setting only affects students.
              Lecturers can always view and edit
              the exercise.
            </span>
          </div>

          <div className="form-field">
            <label>
              Exercise Availability
            </label>

            <div className="exercise-availability-box">
              {form.sectionIds ===
              "all" ? (
                <>
                  <strong>
                    Every Section
                  </strong>

                  <span>
                    This exercise is available
                    across all sections.
                  </span>
                </>
              ) : (
                <>
                  <strong>
                    Specific Section
                  </strong>

                  <span>
                    This exercise is assigned
                    to its selected section.
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="confirm-button"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* =========================================================
   LEADERBOARD

   IMPORTANT:
   Lecturer does NOT appear on leaderboard.
   Lecturer can still VIEW the leaderboard.
========================================================= */

function LeaderboardPage({
  username,
  xp,
  isLecturer,
}) {
  const students = [
    {
      rank: 1,
      name: "Java Master",
      xp: 1250,
    },
    {
      rank: 2,
      name: "Code Champion",
      xp: 1100,
    },
    {
      rank: 3,
      name: "Java Expert",
      xp: 950,
    },
  ];

  if (!isLecturer) {
    students.push({
      rank: 4,
      name: username,
      xp: xp,
      currentUser: true,
    });
  }

  return (
    <main className="leaderboard-container">
      <div className="leaderboard-heading">
        <h1>Leaderboard</h1>

        {isLecturer ? (
          <p>
            You can view the student leaderboard,
            but lecturer accounts are not ranked.
          </p>
        ) : (
          <p>
            Students are ranked according to
            their XP.
          </p>
        )}
      </div>

      <div className="leaderboard-card">
        <div className="leaderboard-header-row">
          <span>Rank</span>
          <span>Student</span>
          <span>XP</span>
        </div>

        {students.map((student) => (
          <div
            className={
              "leaderboard-student-row " +
              (student.currentUser
                ? "current-user"
                : "")
            }
            key={
              student.rank +
              "-" +
              student.name
            }
          >
            <span className="rank-number">
              {student.rank}
            </span>

            <span className="student-name">
              {student.name}

              {student.currentUser && (
                <small> You</small>
              )}
            </span>

            <span className="student-xp">
              {student.xp} XP
            </span>
          </div>
        ))}

        {isLecturer && (
          <div className="lecturer-leaderboard-note">
            Lecturer accounts are excluded from
            student rankings.
          </div>
        )}
      </div>
    </main>
  );
}

/* =========================================================
   PROFILE
========================================================= */

function ProfilePanel({
  username,
  xp,
  isLecturer,
  onSettings,
  onLogout,
}) {
  return (
    <div className="profile-panel">
      <div className="profile-panel-header">
        <div className="large-profile-icon">
          <span className="large-person-head">
            ●
          </span>

          <span className="large-person-body">
            ◢
          </span>
        </div>

        <div>
          <strong>{username}</strong>

          {isLecturer ? (
            <span>Lecturer Account</span>
          ) : (
            <span>{xp} XP</span>
          )}
        </div>
      </div>

      <button
        className="profile-gold-option"
        onClick={onSettings}
      >
        Settings
      </button>

      <button
        className="profile-gold-option"
        onClick={onLogout}
      >
        Log Out
      </button>
    </div>
  );
}

/* =========================================================
   SETTINGS
========================================================= */

function SettingsPanel({
  onBack,
  onAccountSettings,
  onLogout,
}) {
  return (
    <main className="settings-container">
      <div className="settings-heading">
        <h1>Settings</h1>

        <button
          className="small-back-button"
          onClick={onBack}
        >
          ← Back
        </button>
      </div>

      <div className="settings-options">
        <button
          className="settings-gold-tab"
          onClick={onAccountSettings}
        >
          Account Settings
        </button>

        <button
          className="settings-gold-tab"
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

function AccountSettings({
  onBack,
  onDisable,
  onDelete,
}) {
  return (
    <main className="account-settings-container">
      <div className="account-settings-heading">
        <button
          className="small-back-button"
          onClick={onBack}
        >
          ← Back
        </button>

        <h1>Account Settings</h1>
      </div>

      <div className="account-action-tabs">
        <button
          className="account-gold-tab"
          onClick={onDisable}
        >
          Disable Account
        </button>

        <button
          className="account-gold-tab delete-tab"
          onClick={onDelete}
        >
          Delete Account
        </button>
      </div>

      <div className="account-information">
        <section>
          <h2>Disable Account</h2>

          <p>
            Disabling your account will temporarily
            stop you from accessing your account.
          </p>

          <p>
            Your XP and learning progress will
            remain saved.
          </p>
        </section>

        <section>
          <h2>Delete Account</h2>

          <p>
            Deleting your account is a permanent
            action.
          </p>

          <p>
            Your account information, XP and
            learning progress will be removed.
          </p>
        </section>
      </div>
    </main>
  );
}

/* =========================================================
   CONFIRMATION MODAL
========================================================= */

function ConfirmationModal({
  title,
  message,
  onCancel,
  onConfirm,
}) {
  return (
    <div className="modal-background">
      <div className="confirmation-modal">
        <div className="modal-gold-symbol">
          !
        </div>

        <h2>{title}</h2>

        <p>{message}</p>

        <div className="confirmation-buttons">
          <button
            className="cancel-button"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            className="confirm-button"
            onClick={onConfirm}
          >
            Yes, Continue
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;