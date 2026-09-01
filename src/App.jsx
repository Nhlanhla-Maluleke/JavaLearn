















import React, { useState } from "react";
import "./App.css";

const API_BASE_URL = "http://localhost:8080/api";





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
  const [loginType, setLoginType] = useState("Student");
  const [userId, setUserId] = useState(null);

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

  const [lessons, setLessons] = useState([]);
  const [exercises, setExercises] = useState([]);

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
    type: "standard",
    question: "",
    answers: ["", "", "", ""],
    correctAnswer: 0,
  });

  /* =========================================================
     API CALLS
  ========================================================= */

  const fetchLessons = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/lessons`);
      if (!response.ok) {
        throw new Error("Failed to fetch lessons");
      }
      const data = await response.json();
      // Map backend response to frontend expected structure
      const mappedLessons = data.map(lesson => ({
        id: lesson.lessonId,
        title: lesson.title,
        reading: lesson.reading || "Reading content will be available soon.",
        video: lesson.video || "",
        examples: lesson.examples || "// Example will be added soon.",
        readingPdfUrl: lesson.readingPdfUrl || null,
        readingPdfName: lesson.readingPdfName || "",
      }));
      setLessons(mappedLessons);
    } catch (error) {
      console.error("Error fetching lessons:", error);
      setLessons(DEFAULT_LESSONS);
    }
  };

  const fetchExercises = async (lessonId) => {
    try {
      // Use section endpoint as per ExerciseController
      const response = await fetch(`${API_BASE_URL}/exercises/section/${lessonId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch exercises");
      }
      const data = await response.json();
      // Map backend response to frontend expected structure
      const mappedExercises = data.map(exercise => ({
        id: exercise.exerciseId || exercise.id,
        sectionId: exercise.sectionId,
        title: exercise.title,
        type: exercise.type || "standard",
        description: exercise.description || "Complete this exercise.",
        xp: exercise.xp || 10,
        hint: exercise.hint || "Review the lesson material carefully.",
        question: exercise.question || "",
        answers: exercise.answers || ["", "", "", ""],
        correctAnswer: exercise.correctAnswer || 0,
      }));
      setExercises(mappedExercises);
    } catch (error) {
      console.error("Error fetching exercises:", error);
      const fallback = DEFAULT_EXERCISES.filter(ex => ex.sectionId === lessonId);
      setExercises(fallback);
    }
  };

  const fetchUserProgress = async (userId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/progress/user/${userId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch progress");
      }
      const data = await response.json();
      
      const progressMap = {};
      data.forEach(progress => {
        const lessonId = progress.lessonId;
        if (!progressMap[lessonId]) {
          progressMap[lessonId] = [];
        }
        if (progress.exerciseId) {
          progressMap[lessonId].push(progress.exerciseId);
        }
      });
      setCompletedExercises(progressMap);
    } catch (error) {
      console.error("Error fetching progress:", error);
    }
  };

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

  const handleLogin = async (event) => {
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

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      });

      if (!response.ok) {
        const error = await response.text();
        setPasswordError(error || "Login failed. Please check your credentials.");
        return;
      }

      const userData = await response.json();
      
      setUserId(userData.userId);
      setXp(userData.xp || 0);
      setLoggedIn(true);
      setCurrentPage("home");
      
      await fetchLessons();
      
      if (userData.userId) {
        await fetchUserProgress(userData.userId);
      }
    } catch (error) {
      console.error("Login error:", error);
      setPasswordError("Login failed. Please try again.");
    }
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

  const handleCreateAccount = async (event) => {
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

    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: newUsername,
          password: newPassword,
          role: loginType === "Lecturer" ? "LECTURER" : "STUDENT"
        }),
      });

      if (!response.ok) {
        const error = await response.text();
        setNewUsernameError(error || "Registration failed. Please try again.");
        return;
      }

      const userData = await response.json();
      
      setUserId(userData.userId);
      setUsername(newUsername);
      setPassword(newPassword);
      setXp(userData.xp || 0);
      setLoggedIn(true);
      setCurrentPage("home");
      setAuthPage("login");
      
      await fetchLessons();
      if (userData.userId) {
        await fetchUserProgress(userData.userId);
      }
    } catch (error) {
      console.error("Registration error:", error);
      setNewUsernameError("Registration failed. Please try again.");
    }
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
    setShowAddSection(false);
    setShowAddExercise(false);
    setEditingExercise(null);
    
    fetchExercises(lesson.id);
  };

  const openLeaderboard = () => {
    setCurrentPage("leaderboard");
    setSelectedLesson(null);
    setSelectedExercise(null);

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

  /* =========================================================
     ADD EXERCISE
  ========================================================= */

  const openAddExercise = () => {
    if (!selectedLesson || loginType !== "Lecturer") {
      return;
    }

    setNewExercise({
      title: "",
      description: "",
      xp: 10,
      hint: "",
      type: "standard",
      question: "",
      answers: ["", "", "", ""],
      correctAnswer: 0,
    });

    setShowAddExercise(true);
  };

  /* =========================================================
     QUIZ OPENING
  ========================================================= */

  const openExercise = (exercise) => {
    if (loginType === "Lecturer") {
      return;
    }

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

  const handleQuizAnswer = async (answerIndex) => {
    if (!selectedExercise || !selectedLesson) {
      return;
    }

    const alreadyCompleted = completedExercises[selectedLesson.id] || [];

    if (alreadyCompleted.includes(selectedExercise.id)) {
      return;
    }

    setSelectedQuizAnswer(answerIndex);

    try {
      // Match ExerciseEngineController endpoint
      const response = await fetch(
        `${API_BASE_URL}/exercises/${selectedExercise.id}/submit?userId=${userId}&lessonId=${selectedLesson.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            answer: selectedExercise.answers[answerIndex],
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to submit answer");
      }

      const result = await response.json();

      // Map backend ExerciseResult to frontend expectations
      if (result.correct !== undefined) {
        if (result.correct) {
          setQuizAnswerStatus("correct");
          
          if (result.xpEarned) {
            setXp(prev => prev + result.xpEarned);
          }
          
          await completeExercise(selectedExercise.id);
        } else {
          setQuizAnswerStatus("incorrect");
        }
      } else {
        // Handle unexpected response
        setQuizAnswerStatus("incorrect");
      }
    } catch (error) {
      console.error("Error submitting answer:", error);
      setQuizAnswerStatus("incorrect");
    }
  };



  /* =========================================================
     EDIT EXERCISE
  ========================================================= */

  const openEditExercise = (exercise) => {
    if (loginType !== "Lecturer") {
      return;
    }

    setEditingExercise({
      ...exercise,
      type: exercise.type || "standard",
      question: exercise.question || "",
      answers:
        exercise.answers &&
        exercise.answers.length === 4
          ? [...exercise.answers]
          : ["", "", "", ""],
      correctAnswer:
        typeof exercise.correctAnswer ===
        "number"
          ? exercise.correctAnswer
          : 0,
    });
  };


  /* =========================================================
     BACK
  ========================================================= */

  const goBack = () => {
    if (selectedExercise) {
      closeExercise();
      return;
    }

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

  const completeExercise = async (exerciseId) => {
    if (!selectedLesson || loginType === "Lecturer") {
      return;
    }

    const key = selectedLesson.id;
    const currentProgress = completedExercises[key] || [];

    if (currentProgress.includes(exerciseId)) {
      return;
    }

    const updatedProgress = [...currentProgress, exerciseId];
    setCompletedExercises(prev => ({
      ...prev,
      [key]: updatedProgress,
    }));

    if (userId) {
      try {
        // Match UserProgressController endpoint
        await fetch(
          `${API_BASE_URL}/progress/user/${userId}/lesson/${selectedLesson.id}/exercise/${exerciseId}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
      } catch (error) {
        console.error("Error saving progress:", error);
      }
    }
  };

  const isExerciseUnlocked = () => {
    return true;
  };

  /* =========================================================
     PDF
  ========================================================= */

 const handleReadingPdfUpload = (event) => {
    const file =
      event.target.files &&
      event.target.files[0];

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

  const addSection = async (event) => {
    event.preventDefault();

    if (!newSection.title.trim()) {
      return;
    }

    try {
      // Match LessonController create endpoint
      const response = await fetch(`${API_BASE_URL}/lessons`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          lessonId: null, // Let backend generate
          title: newSection.title.trim(),
          objectives: newSection.reading.trim() || "Reading content will be available soon.",
          order: lessons.length + 1,
          sectionId: null, // Let backend handle
          section: null, // Let backend handle
          reading: newSection.reading.trim() || "Reading content will be available soon.",
          video: newSection.video.trim(),
          examples: newSection.examples.trim() || "// Example will be added soon.",
          readingPdfUrl: newSection.readingPdfUrl || "",
          readingPdfName: newSection.readingPdfName || "",
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to add section");
      }

      const newLesson = await response.json();
      // Map backend response to frontend structure
      const mappedLesson = {
        id: newLesson.lessonId,
        title: newLesson.title,
        reading: newLesson.reading || "Reading content will be available soon.",
        video: newLesson.video || "",
        examples: newLesson.examples || "// Example will be added soon.",
        readingPdfUrl: newLesson.readingPdfUrl || null,
        readingPdfName: newLesson.readingPdfName || "",
      };
      
      setLessons(prev => [...prev, mappedLesson]);

      setNewSection({
        title: "",
        reading: "",
        video: "",
        examples: "",
        readingPdfUrl: "",
        readingPdfName: "",
      });

      setShowAddSection(false);
    } catch (error) {
      console.error("Error adding section:", error);
    }
  };


  /* =========================================================
     ADD EXERCISE
  ========================================================= */

  const addExercise = async (event) => {
    event.preventDefault();

    if (!selectedLesson || !newExercise.title.trim()) {
      return;
    }

    const isQuiz = newExercise.type === "quiz";

    if (isQuiz) {
      if (!newExercise.question.trim()) {
        return;
      }
      if (newExercise.answers.some(answer => !answer.trim())) {
        return;
      }
    }

    const exerciseData = {
      sectionId: selectedLesson.id,
      title: newExercise.title.trim(),
      type: newExercise.type,
      description: newExercise.description.trim() || "Complete this exercise.",
      xp: Number(newExercise.xp) || 10,
      hint: newExercise.hint.trim() || "Review the lesson material and look carefully at the question.",
      ...(isQuiz ? {
        question: newExercise.question.trim(),
        answers: newExercise.answers.map(answer => answer.trim()),
        correctAnswer: Number(newExercise.correctAnswer),
      } : {}),
    };

    try {
      const response = await fetch(`${API_BASE_URL}/exercises`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(exerciseData),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to add exercise");
      }

      const newExerciseData = await response.json();
      // Map backend response to frontend structure
      const mappedExercise = {
        id: newExerciseData.exerciseId || newExerciseData.id,
        sectionId: newExerciseData.sectionId,
        title: newExerciseData.title,
        type: newExerciseData.type || "standard",
        description: newExerciseData.description || "Complete this exercise.",
        xp: newExerciseData.xp || 10,
        hint: newExerciseData.hint || "Review the lesson material carefully.",
        question: newExerciseData.question || "",
        answers: newExerciseData.answers || ["", "", "", ""],
        correctAnswer: newExerciseData.correctAnswer || 0,
      };
      
      setExercises(prev => [...prev, mappedExercise]);

      setNewExercise({
        title: "",
        description: "",
        xp: 10,
        hint: "",
        type: "standard",
        question: "",
        answers: ["", "", "", ""],
        correctAnswer: 0,
      });

      setShowAddExercise(false);
    } catch (error) {
      console.error("Error adding exercise:", error);
    }
  };


  /* =========================================================
     SAVE EDITED EXERCISE
  ========================================================= */

  const saveEditedExercise = async (event) => {
    event.preventDefault();

    if (!editingExercise || !editingExercise.title.trim()) {
      return;
    }

    const isQuiz = editingExercise.type === "quiz";

    if (isQuiz) {
      if (!editingExercise.question || !editingExercise.question.trim()) {
        return;
      }
      if (!editingExercise.answers || editingExercise.answers.length !== 4 || 
          editingExercise.answers.some(answer => !answer.trim())) {
        return;
      }
    }

    const exerciseData = {
      title: editingExercise.title.trim(),
      type: editingExercise.type || "standard",
      description: editingExercise.description.trim() || "Complete this exercise.",
      xp: Number(editingExercise.xp) || 10,
      hint: editingExercise.hint.trim() || "Review the lesson material carefully.",
      ...(isQuiz ? {
        question: editingExercise.question.trim(),
        answers: editingExercise.answers.map(answer => answer.trim()),
        correctAnswer: Number(editingExercise.correctAnswer),
      } : {}),
    };

    try {
      const response = await fetch(`${API_BASE_URL}/exercises/${editingExercise.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(exerciseData),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to update exercise");
      }

      const updatedExercise = await response.json();
      // Map backend response to frontend structure
      const mappedExercise = {
        id: updatedExercise.exerciseId || updatedExercise.id,
        sectionId: updatedExercise.sectionId,
        title: updatedExercise.title,
        type: updatedExercise.type || "standard",
        description: updatedExercise.description || "Complete this exercise.",
        xp: updatedExercise.xp || 10,
        hint: updatedExercise.hint || "Review the lesson material carefully.",
        question: updatedExercise.question || "",
        answers: updatedExercise.answers || ["", "", "", ""],
        correctAnswer: updatedExercise.correctAnswer || 0,
      };
      
      setExercises(prev => prev.map(ex => 
        ex.id === mappedExercise.id ? mappedExercise : ex
      ));
      setEditingExercise(null);
    } catch (error) {
      console.error("Error updating exercise:", error);
    }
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
      setUserId(null);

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
          loginType={loginType}
          setLoginType={setLoginType}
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
        loginType={loginType}
        setLoginType={setLoginType}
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
          <>
            <HomePage
              lessons={lessons}
              xp={xp}
              isLecturer={
                loginType === "Lecturer"
              }
              onLesson={openLesson}
              onLeaderboard={
                openLeaderboard
              }
              onAddSection={
                openAddSection
              }
            />

            {showAddSection && (
              <AddSectionModal
                section={newSection}
                setSection={setNewSection}
                onClose={() =>
                  setShowAddSection(false)
                }
                onAdd={addSection}
                onUploadPdf={
                  handleReadingPdfUpload
                }
                onRemovePdf={
                  removeReadingPdf
                }
              />
            )}
          </>
        )}

      {!profileOpen &&
        !settingsOpen &&
        !accountSettingsOpen &&
        currentPage ===
          "leaderboard" && (
          <LeaderboardPage
            username={username}
            xp={xp}
            isLecturer={
              loginType === "Lecturer"
            }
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
              isLecturer={
                loginType === "Lecturer"
              }
              onAddExercise={
                openAddExercise
              }
              onEditExercise={
                openEditExercise
              }
              onOpenExercise={
                openExercise
              }
            />

            {showAddExercise && (
              <AddExerciseModal
                section={selectedLesson}
                exercise={newExercise}
                setExercise={
                  setNewExercise
                }
                onClose={() =>
                  setShowAddExercise(false)
                }
                onAdd={addExercise}
              />
            )}

            {editingExercise && (
              <EditExerciseModal
                exercise={
                  editingExercise
                }
                setExercise={
                  setEditingExercise
                }
                onClose={() =>
                  setEditingExercise(null)
                }
                onSave={
                  saveEditedExercise
                }
              />
            )}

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

        <div className="login-tabs">
          <button
            className={
              loginType === "Student"
                ? "login-tab active"
                : "login-tab"
            }
            onClick={() =>
              setLoginType("Student")
            }
          >
            Student
          </button>

          <button
            className={
              loginType === "Lecturer"
                ? "login-tab active"
                : "login-tab"
            }
            onClick={() =>
              setLoginType("Lecturer")
            }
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

        <div className="login-tabs">
          <button
            className={
              loginType === "Student"
                ? "login-tab active"
                : "login-tab"
            }
            onClick={() =>
              setLoginType("Student")
            }
          >
            Student
          </button>

          <button
            className={
              loginType === "Lecturer"
                ? "login-tab active"
                : "login-tab"
            }
            onClick={() =>
              setLoginType("Lecturer")
            }
          >
            Lecturer
          </button>
        </div>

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
  isLecturer,
  onEditExercise,
  onOpenExercise,
}) {
  return (
    <section className="challenges-section">
      <div className="challenge-introduction">
        <h2>Exercises</h2>

        {isLecturer ? (
          <>
            <p>
              You are viewing this section as a
              lecturer.
            </p>

            <p>
              You can view and edit the exercises
              at any time.
            </p>
          </>
        ) : (
          <>
            <p>
              All exercises are open and
              available from the beginning of
              the lesson.
            </p>

            <p>
              Complete the exercises in any
              order you choose and earn XP.
            </p>
          </>
        )}
      </div>

      <div className="challenge-list">
        {exercises.length === 0 && (
          <div className="lesson-content-card">
            <h3>No exercises yet</h3>

            <p>
              Your lecturer has not added any
              exercises to this section yet.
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
              isLecturer={isLecturer}
              onComplete={() =>
                onCompleteExercise(
                  exercise.id
                )
              }
              onEdit={() =>
                onEditExercise(exercise)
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
  isLecturer,
  onComplete,
  onEdit,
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
        (isQuiz && !isLecturer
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
          if (isQuiz && !isLecturer) {
            onOpen();
          }
        }}
      >
        <h3>{exercise.title}</h3>

        <p>{exercise.description}</p>

        {isQuiz && !isLecturer && (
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

        {isLecturer && (
          <button
            className="challenge-edit-button"
            onClick={onEdit}
          >
            ✎ Edit
          </button>
        )}

        {!isLecturer && !isQuiz && (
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

        {!isLecturer && isQuiz && (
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
              marked as correct by the lecturer.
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
                  title:
                    event.target.value,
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
                  reading:
                    event.target.value,
                })
              }
              placeholder="Enter the reading material..."
            />

            <span className="form-help-text">
              You can type the reading above,
              or upload a PDF below.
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
                    📄{" "}
                    {section.readingPdfName}
                  </span>

                  <button
                    type="button"
                    className="pdf-remove-button"
                    onClick={
                      onRemovePdf
                    }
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
                  video:
                    event.target.value,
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
                  examples:
                    event.target.value,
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
  section,
  exercise,
  setExercise,
  onClose,
  onAdd,
}) {
  const isQuiz =
    exercise.type === "quiz";

  const updateAnswer = (index, value) => {
    const updatedAnswers = [
      ...exercise.answers,
    ];

    updatedAnswers[index] = value;

    setExercise({
      ...exercise,
      answers: updatedAnswers,
    });
  };

  return (
    <div className="modal-background">
      <div className="add-modal quiz-create-modal">
        <div className="modal-heading">
          <div>
            <h2>Add New Exercise</h2>

            <p>Add an exercise to:</p>

            <strong className="selected-section-name">
              {section.title}
            </strong>
          </div>

          <button
            className="modal-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="gold-section-notice">
          If you select Quiz, you must provide
          four answers and mark one as correct.
        </div>

        <form onSubmit={onAdd}>
          <div className="form-field">
            <label>Exercise Type</label>

            <select
              value={exercise.type}
              onChange={(event) =>
                setExercise({
                  ...exercise,
                  type: event.target.value,
                })
              }
            >
              <option value="standard">
                Standard Exercise
              </option>

              <option value="quiz">
                Quiz
              </option>
            </select>
          </div>

          <div className="form-field">
            <label>Exercise Name</label>

            <input
              type="text"
              value={exercise.title}
              onChange={(event) =>
                setExercise({
                  ...exercise,
                  title:
                    event.target.value,
                })
              }
              placeholder="e.g. Java Variables Quiz"
            />
          </div>

          {isQuiz && (
            <>
              <div className="form-field">
                <label>Quiz Question</label>

                <textarea
                  value={exercise.question}
                  onChange={(event) =>
                    setExercise({
                      ...exercise,
                      question:
                        event.target.value,
                    })
                  }
                  placeholder="Enter the question the learner must answer..."
                />
              </div>

              <div className="quiz-answer-builder">
                <h3>
                  Four Answer Options
                </h3>

                <p>
                  Enter all four answers and
                  select the radio button next
                  to the correct answer.
                </p>

                {exercise.answers.map(
                  (answer, index) => (
                    <div
                      className="lecturer-answer-row"
                      key={index}
                    >
                      <input
                        type="radio"
                        name="correct-answer-add"
                        checked={
                          Number(
                            exercise.correctAnswer
                          ) === index
                        }
                        onChange={() =>
                          setExercise({
                            ...exercise,
                            correctAnswer:
                              index,
                          })
                        }
                      />

                      <span className="answer-builder-letter">
                        {String.fromCharCode(
                          65 + index
                        )}
                      </span>

                      <input
                        type="text"
                        value={answer}
                        onChange={(event) =>
                          updateAnswer(
                            index,
                            event.target
                              .value
                          )
                        }
                        placeholder={
                          "Answer " +
                          (index + 1)
                        }
                      />

                      {Number(
                        exercise.correctAnswer
                      ) === index && (
                        <span className="correct-marker">
                          ✓ Correct
                        </span>
                      )}
                    </div>
                  )
                )}
              </div>
            </>
          )}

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
              placeholder="Enter a helpful hint for students..."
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
              Add Exercise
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
  setExercise,
  onClose,
  onSave,
}) {
  const isQuiz =
    exercise.type === "quiz";

  const updateAnswer = (index, value) => {
    const updatedAnswers = [
      ...exercise.answers,
    ];

    updatedAnswers[index] = value;

    setExercise({
      ...exercise,
      answers: updatedAnswers,
    });
  };

  return (
    <div className="modal-background">
      <div className="add-modal quiz-create-modal">
        <div className="modal-heading">
          <div>
            <h2>Edit Exercise</h2>

            <p>
              Change the exercise details.
            </p>
          </div>

          <button
            className="modal-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form onSubmit={onSave}>
          <div className="form-field">
            <label>Exercise Type</label>

            <select
              value={
                exercise.type ||
                "standard"
              }
              onChange={(event) =>
                setExercise({
                  ...exercise,
                  type: event.target.value,
                  answers:
                    event.target.value ===
                    "quiz"
                      ? exercise.answers &&
                        exercise.answers
                          .length === 4
                        ? exercise.answers
                        : [
                            "",
                            "",
                            "",
                            "",
                          ]
                      : exercise.answers,
                })
              }
            >
              <option value="standard">
                Standard Exercise
              </option>

              <option value="quiz">
                Quiz
              </option>
            </select>
          </div>

          <div className="form-field">
            <label>Exercise Name</label>

            <input
              type="text"
              value={exercise.title}
              onChange={(event) =>
                setExercise({
                  ...exercise,
                  title:
                    event.target.value,
                })
              }
            />
          </div>

          {isQuiz && (
            <>
              <div className="form-field">
                <label>Quiz Question</label>

                <textarea
                  value={
                    exercise.question ||
                    ""
                  }
                  onChange={(event) =>
                    setExercise({
                      ...exercise,
                      question:
                        event.target.value,
                    })
                  }
                  placeholder="Enter the quiz question..."
                />
              </div>

              <div className="quiz-answer-builder">
                <h3>
                  Four Answer Options
                </h3>

                <p>
                  Select the radio button
                  beside the answer that is
                  correct.
                </p>

                {exercise.answers.map(
                  (answer, index) => (
                    <div
                      className="lecturer-answer-row"
                      key={index}
                    >
                      <input
                        type="radio"
                        name="correct-answer-edit"
                        checked={
                          Number(
                            exercise.correctAnswer
                          ) === index
                        }
                        onChange={() =>
                          setExercise({
                            ...exercise,
                            correctAnswer:
                              index,
                          })
                        }
                      />

                      <span className="answer-builder-letter">
                        {String.fromCharCode(
                          65 + index
                        )}
                      </span>

                      <input
                        type="text"
                        value={answer}
                        onChange={(event) =>
                          updateAnswer(
                            index,
                            event.target
                              .value
                          )
                        }
                        placeholder={
                          "Answer " +
                          (index + 1)
                        }
                      />

                      {Number(
                        exercise.correctAnswer
                      ) === index && (
                        <span className="correct-marker">
                          ✓ Correct
                        </span>
                      )}
                    </div>
                  )
                )}
              </div>
            </>
          )}

          <div className="form-field">
            <label>Description</label>

            <textarea
              value={
                exercise.description
              }
              onChange={(event) =>
                setExercise({
                  ...exercise,
                  description:
                    event.target.value,
                })
              }
            />
          </div>

          <div className="form-field">
            <label>Hint</label>

            <textarea
              value={exercise.hint}
              onChange={(event) =>
                setExercise({
                  ...exercise,
                  hint:
                    event.target.value,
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
              value={exercise.xp}
              onChange={(event) =>
                setExercise({
                  ...exercise,
                  xp: event.target.value,
                })
              }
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

        <p>
          Students are ranked according to
          their XP.
        </p>

        {isLecturer && (
          <p className="lecturer-leaderboard-note">
            Lecturer accounts can view the
            leaderboard but are not included in
            the student rankings.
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