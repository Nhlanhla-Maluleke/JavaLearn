import React from "react";
import { describe, test, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";

import App from "./App";
import LessonPage from "./components/LessonPage";

describe("JavaLearn App - Backlog 1, 2, & 6 Tests", () => {
  beforeEach(() => {
    render(<App />);
  });

  // =========================================================
  // BACKLOG 1: USER INTERFACE & MANAGEMENT (LOGIN/REGISTRATION)
  // =========================================================

  test("1. Login page displays username and password fields", () => {
    expect(screen.getByPlaceholderText("Enter username")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Login" })).toBeInTheDocument();
  });

  test("2. Login rejects an empty username", async () => {
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("Enter password"), "12345678");
    await user.click(screen.getByRole("button", { name: "Login" }));
    
    expect(screen.getByText("Username is required.")).toBeInTheDocument();
  });

  test("3. Password must contain at least 4 characters", async () => {
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("Enter username"), "student");
    // Typing only 3 characters to trigger the 4-character minimum error
    await user.type(screen.getByPlaceholderText("Enter password"), "123");
    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(
      screen.getByText("Password must be at least 4 characters.")
    ).toBeInTheDocument();
  });

  test("4. Username cannot exceed 15 characters", async () => {
    const user = userEvent.setup();
    const username = screen.getByPlaceholderText("Enter username");
    await user.type(username, "abcdefghijklmnop"); // 16 characters

    expect(
      screen.getByText("Username cannot be more than 15 characters.")
    ).toBeInTheDocument();
  });

  test("5. User can successfully log in with valid credentials", async () => {
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("Enter username"), "student");
    await user.type(screen.getByPlaceholderText("Enter password"), "1234");
    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(
      screen.getByText("Choose a lesson to begin learning.")
    ).toBeInTheDocument();
  });

  test("6. Create Account page opens and detects mismatched passwords", async () => {
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Create Account" }));
    
    expect(
      screen.getByText("Set up a new account to start learning Java.")
    ).toBeInTheDocument();

    await user.type(screen.getByPlaceholderText("Choose a username"), "student");
    await user.type(screen.getByPlaceholderText("Create a password"), "1234");
    await user.type(screen.getByPlaceholderText("Re-enter your password"), "wrongpass");

    expect(screen.getByText("Passwords do not match.")).toBeInTheDocument();
  });

  // =========================================================
  // BACKLOG 2: LEARNING MODULES
  // =========================================================

  test("7. Home page displays lesson modules", async () => {
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("Enter username"), "student");
    await user.type(screen.getByPlaceholderText("Enter password"), "1234");
    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(screen.getByText("Basics of Programming")).toBeInTheDocument();
    expect(screen.getByText("Selection")).toBeInTheDocument();
  });

  test("8. User can open a lesson and view Reading, Video, and Examples tabs", async () => {
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("Enter username"), "student");
    await user.type(screen.getByPlaceholderText("Enter password"), "1234");
    await user.click(screen.getByRole("button", { name: "Login" }));

    await user.click(screen.getByRole("button", { name: /Basics of Programming/ }));

    expect(screen.getByText("Lessons")).toBeInTheDocument();
    expect(screen.getByText("Exercises")).toBeInTheDocument();

    // Check Examples Tab
    await user.click(screen.getByRole("button", { name: "Examples" }));
    expect(screen.getByText(/Study the Java example below/)).toBeInTheDocument();

    // Check Video Tab (This lesson HAS videos in the data, so it shows the available links)
    await user.click(screen.getByRole("button", { name: /Video/ }));
    expect(screen.getByText(/Available video resources:/i)).toBeInTheDocument();
  });

  // =========================================================
  // BACKLOG 6: QUESTS AND EXERCISES
  // =========================================================

  test("9. Exercises tab displays Quiz, True/False, Fill in Blank, and Error Identification", async () => {
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("Enter username"), "student");
    await user.type(screen.getByPlaceholderText("Enter password"), "1234");
    await user.click(screen.getByRole("button", { name: "Login" }));
    await user.click(screen.getByRole("button", { name: /Basics of Programming/ }));
    
    // Navigate to Exercises
    await user.click(screen.getByRole("button", { name: "Exercises" }));

    expect(screen.getByText("Quiz")).toBeInTheDocument();
    expect(screen.getByText("True or False")).toBeInTheDocument();
    expect(screen.getByText("Fill in the Blank")).toBeInTheDocument();
    expect(screen.getByText("Identify the Error")).toBeInTheDocument();
  });

  test("10. Quiz opens, rejects incorrect answers, and accepts correct answers", async () => {
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("Enter username"), "student");
    await user.type(screen.getByPlaceholderText("Enter password"), "1234");
    await user.click(screen.getByRole("button", { name: "Login" }));
    await user.click(screen.getByRole("button", { name: /Basics of Programming/ }));
    await user.click(screen.getByRole("button", { name: "Exercises" }));
    
    // Select the first "Open" button on the screen (the Quiz)
    const openButtons = screen.getAllByRole("button", { name: "Open" });
    await user.click(openButtons[0]);

    expect(screen.getByText("Question")).toBeInTheDocument();

    const answers = screen.getAllByRole("button").filter((button) =>
      button.className.includes("quiz-answer-gold-tab")
    );

    // Click an incorrect answer
    await user.click(answers[1]);
    expect(screen.getAllByText("✕ Incorrect").length).toBeGreaterThan(0);

    // Click the correct answer
    await user.click(answers[0]);
    expect(screen.getByText("✓ Correct!")).toBeInTheDocument();
  });

  test("11. Fill in the Blank accepts input and submits correctly", async () => {
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("Enter username"), "student");
    await user.type(screen.getByPlaceholderText("Enter password"), "1234");
    await user.click(screen.getByRole("button", { name: "Login" }));
    await user.click(screen.getByRole("button", { name: /Basics of Programming/ }));
    await user.click(screen.getByRole("button", { name: "Exercises" }));

    // Use accessible ARIA role querying to target the correct input field uniquely
    const input = screen.getByRole("textbox", { name: "Answer for Fill in the Blank" });
    
    // Type correct answer and submit
    await user.type(input, "println");
    await user.keyboard("{Enter}");

    expect(screen.getByText(/Correct!/)).toBeInTheDocument();
    // The "Submit" button remains in the document since exercises are repeatable
  });

  test("12. Completing an exercise awards exactly 25 XP", async () => {
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("Enter username"), "student");
    await user.type(screen.getByPlaceholderText("Enter password"), "1234");
    await user.click(screen.getByRole("button", { name: "Login" }));
    await user.click(screen.getByRole("button", { name: /Basics of Programming/ }));
    await user.click(screen.getByRole("button", { name: "Exercises" }));

    // Target the correct input
    const input = screen.getByRole("textbox", { name: "Answer for Fill in the Blank" });
    
    // Complete the exercise to trigger XP gain
    await user.type(input, "println");
    await user.keyboard("{Enter}");

    // Look for the 25 XP reward in the header profile section
    expect(screen.getByText("25 XP")).toBeInTheDocument();
  });

  // =========================================================
  // ADDITIONAL: SETTINGS & LOGOUT
  // =========================================================

  test("13. User can log out successfully", async () => {
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("Enter username"), "student");
    await user.type(screen.getByPlaceholderText("Enter password"), "1234");
    await user.click(screen.getByRole("button", { name: "Login" }));

    const profileButton = screen.getByRole("button", { name: /●/ });
    await user.click(profileButton);
    await user.click(screen.getByRole("button", { name: "Settings" }));
    await user.click(screen.getByRole("button", { name: "Log Out" }));
    await user.click(screen.getByRole("button", { name: "Yes, Continue" }));

    expect(screen.getByPlaceholderText("Enter username")).toBeInTheDocument();
  });

  test("14. Security Test (TC2) - XSS Prevention sanitizes malicious HTML/JavaScript in lesson content", () => {
    // Clear the DOM from the `beforeEach` App render to isolate this test
    document.body.innerHTML = "";

    // 1. ARRANGE: Create a mock lesson containing a malicious XSS payload
    const maliciousPayload = "<script>alert('XSS Attack!');</script><img src=x onerror=alert(1)>";
    const mockLesson = {
      id: "lesson-security",
      title: "Security Test Lesson",
      reading: maliciousPayload, 
      examples: "System.out.println('Safe code');",
      readingPdfUrl: null 
    };
    
    // 2. ACT: Render the LessonPage component with the malicious lesson data
    render(
      <LessonPage 
        lesson={mockLesson}
        exercises={[]}
        completedExercises={[]}
        lessonTab="lessons"
        lessonContentTab="Reading" 
        setLessonTab={() => {}}
        setLessonContentTab={() => {}}
        isExerciseUnlocked={() => true}
        onCompleteExercise={() => {}}
        onOpenExercise={() => {}}
      />
    );

    // 3. ASSERT: Check that the payload is rendered safely as a literal string on the screen.
    const textNode = screen.getByText(maliciousPayload, { exact: false });
    expect(textNode).toBeInTheDocument();

    // Verify that the browser didn't actually parse a <script> tag into the DOM
    const scriptTags = document.getElementsByTagName('script');
    const maliciousScripts = Array.from(scriptTags).filter(script => 
      script.innerHTML.includes("XSS Attack!")
    );
    
    // Ensure 0 malicious script tags were executed
    expect(maliciousScripts.length).toBe(0);
  });
});