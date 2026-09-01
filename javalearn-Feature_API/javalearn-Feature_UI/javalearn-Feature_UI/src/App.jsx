import React, { useState } from "react";
import "./App.css";

import { DEFAULT_LESSONS, DEFAULT_EXERCISES } from "./components/data";
import { LoginPage, CreateAccountPage } from "./components/AuthPages";
import Header from "./components/Header";
import HomePage from "./components/HomePage";
import LessonPage from "./components/LessonPage";
import QuizModal from "./components/QuizModal";
import FillBlankExercise from "./components/FillBlankExercise";
import ConfirmationModal from "./components/ConfirmationModal";

const API_BASE_URL = "http://localhost:8080/api";

const MIN_PASSWORD_LENGTH = 4;
const MAX_USERNAME_LENGTH = 15;

/* =========================================================
   EXERCISE DATA MAPPING (frontend shape <-> database shape)
   ---------------------------------------------------------
   The database stores each exercise as:
     { excerciseID, sectionID, type, difficulty, hintID, content }
   where "type" is one of "MultipleChoice" | "TRUE_FALSE" |
   "FILL_IN_THE_BLANK", and "content" is a JSON string, e.g.
     { "question": "...", "options": [...], "answer": ... }
   ("options" is sometimes missing, and "answer" can be a
   string or a boolean depending on the exercise type).

   The rest of the UI (QuizModal, FillBlankExercise, the
   exercise builder forms) works with a simpler shape that
   already existed in this file. These two helpers translate
   between the database's JSON structure and that shape so
   the rest of the component doesn't need to change.
========================================================= */

const parseExerciseContent = (rawContent) => {
  if (!rawContent) {
    return {};
  }
  if (typeof rawContent === "object") {
    return rawContent;
  }
  try {
    return JSON.parse(rawContent);
  } catch (error) {
    console.error("Error parsing exercise content:", error);
    return {};
  }
};

const mapExerciseFromApi = (exercise) => {
  const content = parseExerciseContent(exercise.content);
  const backendType = exercise.type || "MultipleChoice";

  let type = "standard";
  let answers = ["", "", "", ""];
  let answerValues = ["", "", "", ""];
  let correctAnswer = 0;

  if (backendType === "MultipleChoice") {
    type = "quiz";
    const options =
      Array.isArray(content.options) && content.options.length > 0
        ? content.options.map((option) => String(option))
        : ["", "", "", ""];
    answers = options;
    answerValues = options;
    const matchedIndex = options.findIndex(
      (option) => String(option) === String(content.answer)
    );
    correctAnswer = matchedIndex >= 0 ? matchedIndex : 0;
  } else if (backendType === "TRUE_FALSE") {
    type = "quiz";
    answers = ["True", "False"];
    answerValues = [true, false];
    correctAnswer =
      content.answer === true || content.answer === "true" ? 0 : 1;
  } else if (backendType === "FILL_IN_THE_BLANK") {
    type = "fillBlank";
    const correctText =
      content.answer !== undefined && content.answer !== null
        ? String(content.answer)
        : "";
    answers = [correctText];
    answerValues = [correctText];
    correctAnswer = 0;
  }

  return {
    id: exercise.excerciseID ?? exercise.exerciseId ?? exercise.id,
    sectionId: exercise.sectionID ?? exercise.sectionId,
    backendType,
    type,
    title: content.question || exercise.title || "Exercise",
    description: exercise.description || "Complete this exercise.",
    difficulty: exercise.difficulty ?? 1,
    xp: exercise.xp || Number(exercise.difficulty) || 10,
    hintId: exercise.hintID || exercise.hintId || "",
    hint: exercise.hint || "Review the lesson material carefully.",
    question: content.question || "",
    answers,
    answerValues,
    correctAnswer,
  };
};

// Builds the JSON payload the database/API expects (excerciseID is
// assigned by the backend, so it's omitted here for both create/update).
const buildExercisePayload = (exercise, sectionId) => {
  let backendType = "MultipleChoice";
  const content = { question: (exercise.question || "").trim() };

  if (exercise.type === "quiz") {
    const trimmedAnswers = exercise.answers.map((answer) => answer.trim());
    const isTrueFalse =
      trimmedAnswers.length === 2 &&
      trimmedAnswers.every((answer) =>
        ["true", "false"].includes(answer.toLowerCase())
      );

    if (isTrueFalse) {
      backendType = "TRUE_FALSE";
      content.options = trimmedAnswers;
      content.answer =
        trimmedAnswers[exercise.correctAnswer].toLowerCase() === "true";
    } else {
      backendType = "MultipleChoice";
      content.options = trimmedAnswers;
      content.answer = trimmedAnswers[exercise.correctAnswer];
    }
  } else if (exercise.type === "fillBlank") {
    backendType = "FILL_IN_THE_BLANK";
    content.answer = (exercise.answers[0] || "").trim();
  } else {
    // "standard" exercises have no equivalent in the database's type
    // enum (MultipleChoice / TRUE_FALSE / FILL_IN_THE_BLANK), so they
    // are stored as a single-option multiple choice "mark as complete"
    // question instead of being dropped.
    backendType = "MultipleChoice";
    content.question = content.question || exercise.title || "";
    content.options = ["Mark as complete"];
    content.answer = "Mark as complete";
  }

  return {
    sectionID: sectionId,
    type: backendType,
    difficulty: Number(exercise.xp) || 1,
    hintID: exercise.hintId || (exercise.hint ? exercise.hint.trim() : ""),
    content: JSON.stringify(content),
  };
};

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

  const [fillBlankAnswer, setFillBlankAnswer] = useState("");
  const [fillBlankStatus, setFillBlankStatus] = useState(null);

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

  const fetchLessons = () => {
    // Lessons/sections now come directly from the local data.js file
    // instead of the backend API.
    setLessons(DEFAULT_LESSONS);
  };

  const fetchExercises = async (lessonId) => {
    try {
      // Use section endpoint as per ExerciseController
      const response = await fetch(`${API_BASE_URL}/exercises/section/${lessonId}`);
      if (!response.ok) {
        throw new Error("Failed to fetch exercises");
      }
      const data = await response.json();
      // Map database response (excerciseID/sectionID/content/type/etc.)
      // to the shape the rest of the UI expects.
      const mappedExercises = data.map(mapExerciseFromApi);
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
      
      fetchLessons();
      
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
      
      fetchLessons();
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

    if (
      exercise.type !== "quiz" &&
      exercise.type !== "fillBlank"
    ) {
      return;
    }

    setSelectedExercise(exercise);
    setQuizAnswerStatus(null);
    setSelectedQuizAnswer(null);
    setFillBlankAnswer("");
    setFillBlankStatus(null);
  };

  const closeExercise = () => {
    setSelectedExercise(null);
    setQuizAnswerStatus(null);
    setSelectedQuizAnswer(null);
    setFillBlankAnswer("");
    setFillBlankStatus(null);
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
            // Send the value in the same type the database stores it in
            // (e.g. boolean for TRUE_FALSE, string for MultipleChoice)
            // rather than always sending the display label.
            answer:
              selectedExercise.answerValues
                ? selectedExercise.answerValues[answerIndex]
                : selectedExercise.answers[answerIndex],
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
     FILL IN THE BLANK / IDENTIFY THE ERROR ANSWER
  ========================================================= */

  const handleFillBlankChange = (event) => {
    setFillBlankAnswer(event.target.value);
  };

  const handleFillBlankSubmit = async (event) => {
    event.preventDefault();

    if (!selectedExercise || !selectedLesson) {
      return;
    }

    const alreadyCompleted = completedExercises[selectedLesson.id] || [];

    if (alreadyCompleted.includes(selectedExercise.id)) {
      return;
    }

    if (!fillBlankAnswer.trim()) {
      return;
    }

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
            answer: fillBlankAnswer.trim(),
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
          setFillBlankStatus("correct");

          if (result.xpEarned) {
            setXp(prev => prev + result.xpEarned);
          }

          await completeExercise(selectedExercise.id);
        } else {
          setFillBlankStatus("incorrect");
        }
      } else {
        // Handle unexpected response
        setFillBlankStatus("incorrect");
      }
    } catch (error) {
      console.error("Error submitting answer:", error);
      setFillBlankStatus("incorrect");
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

  const addSection = (event) => {
    event.preventDefault();

    if (!newSection.title.trim()) {
      return;
    }

    // Sections are now added directly to local state
    // instead of being sent to the backend API.
    const nextId =
      lessons.length > 0
        ? Math.max(...lessons.map(lesson => lesson.id)) + 1
        : 1;

    const newLesson = {
      id: nextId,
      title: newSection.title.trim(),
      reading: newSection.reading.trim() || "Reading content will be available soon.",
      video: newSection.video.trim(),
      examples: newSection.examples.trim() || "// Example will be added soon.",
      readingPdfUrl: newSection.readingPdfUrl || null,
      readingPdfName: newSection.readingPdfName || "",
    };

    setLessons(prev => [...prev, newLesson]);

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

    // Build the payload in the shape the database/API expects
    // (sectionID/type/content/difficulty/hintID) instead of the
    // old frontend-only field names.
    const exerciseData = buildExercisePayload(
      newExercise,
      selectedLesson.id
    );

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
      // Map database response (excerciseID/content/etc.) back to the
      // shape the rest of the UI expects.
      const mappedExercise = mapExerciseFromApi(newExerciseData);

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

    // Build the payload in the shape the database/API expects
    // (sectionID/type/content/difficulty/hintID) instead of the
    // old frontend-only field names.
    const exerciseData = buildExercisePayload(
      editingExercise,
      editingExercise.sectionId
    );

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
      // Map database response (excerciseID/content/etc.) back to the
      // shape the rest of the UI expects.
      const mappedExercise = mapExerciseFromApi(updatedExercise);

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
        showBack={
          !(
            currentPage === "home" &&
            !profileOpen &&
            !settingsOpen &&
            !accountSettingsOpen &&
            !showAddSection
          )
        }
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

            {selectedExercise &&
              selectedExercise.type ===
                "quiz" && (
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

            {selectedExercise &&
              selectedExercise.type ===
                "fillBlank" && (
                <FillBlankExercise
                  exercise={selectedExercise}
                  value={fillBlankAnswer}
                  status={fillBlankStatus}
                  onChange={
                    handleFillBlankChange
                  }
                  onSubmit={
                    handleFillBlankSubmit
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

export default App;