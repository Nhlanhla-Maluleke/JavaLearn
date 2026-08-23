import React, { useState } from "react";
import "./App.css";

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

/*
  Every quiz has:
  - question
  - answers: exactly 4 answers
  - correctAnswer: index 0-3
*/
const DEFAULT_EXERCISES = [
  {
    id: 1,
    sectionId: 1,
    title: "Quiz",
    type: "quiz",
    description:
      "Test your understanding with multiple-choice questions.",
    xp: 20,
    hint:
      "Read the question carefully and remember the basic Java concepts covered in this lesson.",
    question:
      "Which method is used to print text to the console in Java?",
    answers: [
      "System.out.println()",
      "console.log()",
      "print.console()",
      "System.printText()",
    ],
    correctAnswer: 0,
  },
  {
    id: 2,
    sectionId: 1,
    title: "True or False",
    type: "standard",
    description:
      "Test your knowledge with True or False questions.",
    xp: 20,
    hint:
      "Think about whether the statement follows the Java rules you learned in the lesson.",
  },
  {
    id: 3,
    sectionId: 1,
    title: "Fill in the Blank",
    type: "standard",
    description:
      "Complete the missing parts of Java code.",
    xp: 30,
    hint:
      "Look at the code around the blank and identify which Java keyword, variable, operator or value belongs there.",
  },
  {
    id: 4,
    sectionId: 1,
    title: "Identify the Error",
    type: "standard",
    description:
      "Find and correct errors in Java code.",
    xp: 30,
    hint:
      "Check the code carefully for syntax errors, incorrect keywords, missing symbols and incorrect variable usage.",
  },
  {
    id: 5,
    sectionId: 2,
    title: "Quiz",
    type: "quiz",
    description:
      "Test your understanding with multiple-choice questions.",
    xp: 20,
    hint:
      "Java's && and || operators are short-circuit operators — the right-hand side is only evaluated if it is actually needed.",
    question:
      `What does the following code print?

int x = 0;

if (x != 0 && (10 / x) > 1) {
    System.out.println("yes");
} else {
    System.out.println("no");
}`,
    answers: [
      "yes",
      "no",
      "ArithmeticException is thrown",
      "Compilation error",
    ],
    correctAnswer: 1,
  },
  {
    id: 6,
    sectionId: 3,
    title: "Quiz",
    type: "quiz",
    description:
      "Test your understanding with multiple-choice questions.",
    xp: 20,
    hint:
      "The continue statement skips straight to the next loop iteration without running the rest of the loop body.",
    question:
      `What is the value of total after this loop runs?

int total = 0;

for (int i = 1; i <= 5; i++) {
    if (i % 2 == 0) continue;
    total += i;
}

System.out.println(total);`,
    answers: [
      "9",
      "15",
      "6",
      "Compilation error",
    ],
    correctAnswer: 0,
  },
  {
    id: 7,
    sectionId: 4,
    title: "Quiz",
    type: "quiz",
    description:
      "Test your understanding with multiple-choice questions.",
    xp: 20,
    hint:
      "== compares object references, while .equals() compares the actual character contents of two Strings.",
    question:
      `What does this code print?

String a = "java";
String b = new String("java");

System.out.println(a == b);
System.out.println(a.equals(b));`,
    answers: [
      "true then true",
      "false then true",
      "false then false",
      "true then false",
    ],
    correctAnswer: 1,
  },
  {
    id: 8,
    sectionId: 5,
    title: "Quiz",
    type: "quiz",
    description:
      "Test your understanding with multiple-choice questions.",
    xp: 20,
    hint:
      "Java passes primitive parameters by value — the method receives a copy, so changes inside it don't affect the caller's variable.",
    question:
      `What is printed by main() after calling update()?

public static void update(int x) {
    x = x + 10;
}

public static void main(String[] args) {
    int num = 5;
    update(num);
    System.out.println(num);
}`,
    answers: [
      "5",
      "15",
      "10",
      "Compilation error",
    ],
    correctAnswer: 0,
  },
  {
    id: 9,
    sectionId: 6,
    title: "Quiz",
    type: "quiz",
    description:
      "Test your understanding with multiple-choice questions.",
    xp: 25,
    hint:
      "Statement coverage only guarantees every line has run at least once — it says nothing about every combination of inputs being tested.",
    question:
      "A test suite executes every statement in a program (100% statement coverage) but still misses a bug that only appears when two specific inputs are combined. What does this best illustrate?",
    answers: [
      "The test suite is complete but not correct",
      "The test suite achieves full statement coverage but is not exhaustive",
      "The program contains a syntax error",
      "The test suite is redundant and should be reduced",
    ],
    correctAnswer: 1,
  },
  {
    id: 10,
    sectionId: 7,
    title: "Quiz",
    type: "quiz",
    description:
      "Test your understanding with multiple-choice questions.",
    xp: 20,
    hint:
      "An array of length 5 has valid indices 0 through 4 only. Index 5 is one past the end.",
    question:
      `What happens when this code runs?

int[] numbers = new int[5];
numbers[5] = 10;
System.out.println(numbers[5]);`,
    answers: [
      "It prints 10",
      "It prints 0",
      "ArrayIndexOutOfBoundsException is thrown",
      "Compilation error",
    ],
    correctAnswer: 2,
  },
];

const MIN_PASSWORD_LENGTH = 4;
const MAX_USERNAME_LENGTH = 15;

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

  const [lessonContentTab, setLessonContentTab] =
    useState("Reading");
  const [lessonTab, setLessonTab] = useState("lessons");

  const [xp, setXp] = useState(0);
  const [completedExercises, setCompletedExercises] =
    useState({});

  /*
    Quiz state
  */
  const [selectedExercise, setSelectedExercise] =
    useState(null);

  const [quizAnswerStatus, setQuizAnswerStatus] =
    useState(null);

  const [selectedQuizAnswer, setSelectedQuizAnswer] =
    useState(null);

  const [profileOpen, setProfileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [accountSettingsOpen, setAccountSettingsOpen] =
    useState(false);
  const [confirmation, setConfirmation] = useState(null);

  /* =========================================================
     LOGIN VALIDATION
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

    if (
      value.length > 0 &&
      value.length < MIN_PASSWORD_LENGTH
    ) {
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

  /* =========================================================
     CREATE ACCOUNT VALIDATION
  ========================================================= */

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

    if (
      value.length > 0 &&
      value.length < MIN_PASSWORD_LENGTH
    ) {
      setNewPasswordError(
        "Password must be at least " +
          MIN_PASSWORD_LENGTH +
          " characters."
      );
    } else {
      setNewPasswordError("");
    }

    if (confirmPassword && value !== confirmPassword) {
      setConfirmPasswordError(
        "Passwords do not match."
      );
    } else {
      setConfirmPasswordError("");
    }
  };

  const handleConfirmPasswordChange = (event) => {
    const value = event.target.value;

    setConfirmPassword(value);

    if (
      value.length > 0 &&
      value !== newPassword
    ) {
      setConfirmPasswordError(
        "Passwords do not match."
      );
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
      setConfirmPasswordError(
        "Please confirm your password."
      );
      return;
    }

    if (confirmPassword !== newPassword) {
      setConfirmPasswordError(
        "Passwords do not match."
      );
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
     QUIZ OPENING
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

  /* =========================================================
     QUIZ ANSWER
  ========================================================= */

  const handleQuizAnswer = (answerIndex) => {
    if (!selectedExercise) {
      return;
    }

    const alreadyCompleted =
      completedExercises[selectedLesson.id] || [];

    // Once this quiz has already been completed correctly,
    // ignore further clicks so a solved quiz can't be re-triggered.
    if (
      alreadyCompleted.includes(
        selectedExercise.id
      )
    ) {
      return;
    }

    setSelectedQuizAnswer(answerIndex);

    if (
      answerIndex ===
      Number(selectedExercise.correctAnswer)
    ) {
      setQuizAnswerStatus("correct");

      completeExercise(
        selectedExercise.id
      );
    } else {
      // Wrong pick: show the incorrect state, but leave the quiz
      // open and every answer clickable so the learner can try again.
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
  ========================================================= */

  const completeExercise = (exerciseId) => {
    if (!selectedLesson) {
      return;
    }

    const key = selectedLesson.id;
    const currentProgress =
      completedExercises[key] || [];

    if (currentProgress.includes(exerciseId)) {
      return;
    }

    const updatedProgress = [
      ...currentProgress,
      exerciseId,
    ];

    setCompletedExercises((previous) => ({
      ...previous,
      [key]: updatedProgress,
    }));

    const exercise = exercises.find(
      (item) => item.id === exerciseId
    );

    if (exercise) {
      setXp((previous) =>
        Math.min(
          previous + Number(exercise.xp),
          lessons.length * 100
        )
      );
    }
  };

  const isExerciseUnlocked = () => {
    return true;
  };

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

    if (
      confirmation.type === "logout" ||
      confirmation.type === "disable"
    ) {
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
          handleNewUsernameChange={
            handleNewUsernameChange
          }
          newPassword={newPassword}
          newPasswordError={newPasswordError}
          handleNewPasswordChange={
            handleNewPasswordChange
          }
          confirmPassword={confirmPassword}
          confirmPasswordError={
            confirmPasswordError
          }
          handleConfirmPasswordChange={
            handleConfirmPasswordChange
          }
          handleCreateAccount={
            handleCreateAccount
          }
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
        handleUsernameChange={
          handleUsernameChange
        }
        handlePasswordChange={
          handlePasswordChange
        }
        handleLogin={handleLogin}
        onCreateAccount={goToCreateAccount}
      />
    );
  }

  /* =========================================================
     MAIN APP
  ========================================================= */

  return (
    <div
      className={
        "app " +
        (darkMode
          ? "dark-mode"
          : "light-mode")
      }
    >
      <Header
        username={username}
        xp={xp}
        onBack={goBack}
        onProfile={openProfile}
      />

      {profileOpen && (
        <ProfilePanel
          username={username}
          xp={xp}
          onSettings={openSettings}
        />
      )}

      {settingsOpen && (
        <SettingsPanel
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onBack={goBack}
          onAccountSettings={
            openAccountSettings
          }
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
          <HomePage
            lessons={lessons}
            xp={xp}
            onLesson={openLesson}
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
                completedExercises[
                  selectedLesson.id
                ] || []
              }
              lessonTab={lessonTab}
              setLessonTab={setLessonTab}
              lessonContentTab={
                lessonContentTab
              }
              setLessonContentTab={
                setLessonContentTab
              }
              isExerciseUnlocked={
                isExerciseUnlocked
              }
              onCompleteExercise={
                completeExercise
              }
              onOpenExercise={
                openExercise
              }
            />

            {selectedExercise && (
              <QuizModal
                exercise={selectedExercise}
                selectedAnswer={
                  selectedQuizAnswer
                }
                answerStatus={
                  quizAnswerStatus
                }
                onAnswer={
                  handleQuizAnswer
                }
                onClose={closeExercise}
              />
            )}
          </>
        )}

      {confirmation && (
        <ConfirmationModal
          title={confirmation.title}
          message={confirmation.message}
          onCancel={() =>
            setConfirmation(null)
          }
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
        (darkMode
          ? "dark-mode"
          : "light-mode")
      }
    >
      <button
        className="theme-toggle login-theme-toggle"
        onClick={() =>
          setDarkMode(!darkMode)
        }
      >
        {darkMode ? "☀ Light" : "☾ Dark"}
      </button>

      <div className="floating-code">
        {Array.from({ length: 7 }).map(
          (_, index) => (
            <span key={index}>
              System.out.println(Ctrl_Alt_Elite);
            </span>
          )
        )}
      </div>

      <div className="login-card">
        <h1>Java Learning</h1>

        <p className="login-description">
          Learn Java, complete exercises and
          earn XP.
        </p>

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
              onChange={
                handleUsernameChange
              }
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
                Min 4 characters
              </span>
            </div>

            <input
              type="password"
              value={password}
              onChange={
                handlePasswordChange
              }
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
            Login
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
        (darkMode
          ? "dark-mode"
          : "light-mode")
      }
    >
      <button
        className="theme-toggle login-theme-toggle"
        onClick={() =>
          setDarkMode(!darkMode)
        }
      >
        {darkMode ? "☀ Light" : "☾ Dark"}
      </button>

      <div className="floating-code">
        {Array.from({ length: 7 }).map(
          (_, index) => (
            <span key={index}>
              System.out.println(Ctrl_Alt_Elite);
            </span>
          )
        )}
      </div>

      <div className="login-card">
        <h1>Create Account</h1>

        <p className="login-description">
          Set up a new account to start learning
          Java.
        </p>

        <form
          onSubmit={handleCreateAccount}
        >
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
              onChange={
                handleNewUsernameChange
              }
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
                Min 4 characters
              </span>
            </div>

            <input
              type="password"
              value={newPassword}
              onChange={
                handleNewPasswordChange
              }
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
              onChange={
                handleConfirmPasswordChange
              }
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

/* =========================================================
   HOME
========================================================= */

function HomePage({
  lessons,
  xp,
  onLesson,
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
            <button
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

            {index <
              lessons.length - 1 && (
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
          onOpenExercise={onOpenExercise}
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
              <p>{lesson.reading}</p>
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
  onOpenExercise,
}) {
  return (
    <section className="challenges-section">
      <div className="challenge-introduction">
        <h2>Exercises</h2>

        <p>
          All exercises are open and
          available from the beginning of
          the lesson.
        </p>

        <p>
          Complete the exercises in any
          order you choose and earn XP.
        </p>
      </div>

      <div className="challenge-list">
        {exercises.length === 0 && (
          <div className="lesson-content-card">
            <h3>No exercises yet</h3>

            <p>
              There are no exercises in this
              section yet.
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
              onComplete={() =>
                onCompleteExercise(
                  exercise.id
                )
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

/* =========================================================
   EXERCISE CARD
========================================================= */

function ExerciseCard({
  exercise,
  unlocked,
  completed,
  onComplete,
  onOpen,
}) {
  const [hintVisible, setHintVisible] =
    useState(false);

  const isQuiz =
    exercise.type === "quiz";

  return (
    <div
      className={
        "challenge-card " +
        (completed
          ? "challenge-completed"
          : "") +
        (isQuiz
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
          if (isQuiz) {
            onOpen();
          }
        }}
      >
        <h3>{exercise.title}</h3>

        <p>{exercise.description}</p>

        {isQuiz && (
          <span className="quiz-open-message">
            Click to open Quiz →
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

        {!isQuiz && (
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

        {isQuiz && (
          <button
            className="challenge-action quiz-open-button"
            onClick={onOpen}
          >
            {completed
              ? "Completed"
              : "Open Quiz"}
          </button>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   QUIZ MODAL
========================================================= */

function QuizModal({
  exercise,
  selectedAnswer,
  answerStatus,
  onAnswer,
  onClose,
}) {
  // Once the correct answer has been found, the quiz is solved —
  // lock the answer tabs so the learner can't keep re-clicking.
  const isSolved = answerStatus === "correct";

  return (
    <div className="modal-background">
      <div className="quiz-modal">
        <div className="quiz-modal-heading">
          <div>
            <span className="quiz-label">
              QUIZ
            </span>

            <h2>{exercise.title}</h2>
          </div>

          <button
            className="modal-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="quiz-question-box">
          <h3>Question</h3>

          <p>{exercise.question}</p>
        </div>

        <div className="quiz-answers">
          {exercise.answers.map(
            (answer, index) => {
              const isSelected =
                selectedAnswer === index;

              const isCorrect =
                index ===
                Number(
                  exercise.correctAnswer
                );

              let answerClass =
                "quiz-answer-gold-tab";

              if (
                answerStatus === "correct" &&
                isSelected
              ) {
                answerClass +=
                  " quiz-answer-correct";
              }

              if (
                answerStatus === "incorrect" &&
                isSelected
              ) {
                answerClass +=
                  " quiz-answer-incorrect";
              }

              return (
                <button
                  key={index}
                  type="button"
                  className={answerClass}
                  disabled={isSolved}
                  onClick={() =>
                    onAnswer(index)
                  }
                >
                  <span className="answer-letter">
                    {String.fromCharCode(
                      65 + index
                    )}
                  </span>

                  <span className="answer-text">
                    {answer}
                  </span>

                  {answerStatus ===
                    "correct" &&
                    isSelected && (
                      <span className="answer-result">
                        ✓ Correct
                      </span>
                    )}

                  {answerStatus ===
                    "incorrect" &&
                    isSelected && (
                      <span className="answer-result">
                        ✕ Incorrect
                      </span>
                    )}

                  {answerStatus ===
                    "correct" &&
                    isCorrect &&
                    !isSelected && (
                      <span className="answer-result">
                        ✓ Correct Answer
                      </span>
                    )}
                </button>
              );
            }
          )}
        </div>

        {answerStatus === "correct" && (
          <div className="quiz-feedback quiz-feedback-correct">
            <strong>✓ Correct!</strong>
            <p>
              Well done. You selected the answer
              marked as correct.
            </p>
          </div>
        )}

        {answerStatus === "incorrect" && (
          <div className="quiz-feedback quiz-feedback-incorrect">
            <strong>✕ Incorrect</strong>
            <p>
              That answer is not correct. Pick
              another answer to try again.
            </p>
          </div>
        )}

        <div className="quiz-bottom">
          <span>Reward: +{exercise.xp} XP</span>

          <button
            className="cancel-button"
            onClick={onClose}
          >
            Close Quiz
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   PROFILE
========================================================= */

function ProfilePanel({
  username,
  xp,
  onSettings,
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
          <span>{xp} XP</span>
        </div>
      </div>

      <button
        className="profile-gold-option"
        onClick={onSettings}
      >
        Settings
      </button>
    </div>
  );
}

/* =========================================================
   SETTINGS
========================================================= */

function SettingsPanel({
  darkMode,
  setDarkMode,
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
          onClick={() =>
            setDarkMode(!darkMode)
          }
        >
          {darkMode
            ? "☀ Light Mode"
            : "☾ Dark Mode"}
        </button>

        <button
          className="settings-gold-tab"
          onClick={onAccountSettings}
        >
          Account Settings
        </button>

        <button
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
            Disabling your account will
            temporarily stop you from
            accessing your account. Your
            information will remain stored.
          </p>

          <p>
            Your XP, completed lessons and
            learning progress will also be
            saved so you can continue when you
            return.
          </p>
        </section>

        <section>
          <h2>Delete Account</h2>

          <p>
            Deleting your account is a
            permanent action. Your account
            information will be removed from
            the database.
          </p>

          <p>
            Your XP, learning progress,
            completed lessons and other account
            information will also be deleted
            and cannot be recovered.
          </p>
        </section>
      </div>
    </main>
  );
}

/* =========================================================
   CONFIRMATION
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