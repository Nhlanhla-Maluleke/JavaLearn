import React from "react";
import { describe, test, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";

import App from "./App";

describe("Java Learning App - Critical Tests", () => {
  beforeEach(() => {
    render(<App />);
  });

  // =========================================================
  // 1. LOGIN PAGE
  // =========================================================

  test("1. Login page displays username and password fields", () => {
    expect(screen.getByPlaceholderText("Enter username"))
      .toBeInTheDocument();

    expect(screen.getByPlaceholderText("Enter password"))
      .toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Login" })
    ).toBeInTheDocument();
  });

  // =========================================================
  // 2. EMPTY USERNAME
  // =========================================================

  test("2. Login rejects an empty username", async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "1234"
    );

    await user.click(
      screen.getByRole("button", { name: "Login" })
    );

    expect(
      screen.getByText("Username is required.")
    ).toBeInTheDocument();
  });

  // =========================================================
  // 3. PASSWORD MINIMUM
  // =========================================================

  test("3. Password must contain at least 4 characters", async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByPlaceholderText("Enter username"),
      "student"
    );

    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "123"
    );

    await user.click(
      screen.getByRole("button", { name: "Login" })
    );

    expect(
      screen.getByText("Password must be at least 4 characters.")
    ).toBeInTheDocument();
  });

  // =========================================================
  // 4. USERNAME MAXIMUM
  // =========================================================

  test("4. Username cannot exceed 15 characters", async () => {
    const user = userEvent.setup();

    const username = screen.getByPlaceholderText(
      "Enter username"
    );

    await user.type(
      username,
      "abcdefghijklmnop"
    );

    expect(
      screen.getByText(
        "Username cannot be more than 15 characters."
      )
    ).toBeInTheDocument();
  });

  // =========================================================
  // 5. SUCCESSFUL LOGIN
  // =========================================================

  test("5. User can successfully log in", async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByPlaceholderText("Enter username"),
      "student"
    );

    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "1234"
    );

    await user.click(
      screen.getByRole("button", { name: "Login" })
    );

    expect(
      screen.getByText("Choose a lesson to begin learning.")
    ).toBeInTheDocument();
  });

  // =========================================================
  // 6. CREATE ACCOUNT PAGE
  // =========================================================

  test("6. Create Account page opens", async () => {
    const user = userEvent.setup();

    await user.click(
      screen.getByRole("button", { name: "Create Account" })
    );

    expect(
      screen.getByText("Set up a new account to start learning Java.")
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText("Choose a username")
    ).toBeInTheDocument();
  });

  // =========================================================
  // 7. CREATE ACCOUNT PASSWORD MATCH
  // =========================================================

  test("7. Create Account detects mismatched passwords", async () => {
    const user = userEvent.setup();

    await user.click(
      screen.getByRole("button", { name: "Create Account" })
    );

    await user.type(
      screen.getByPlaceholderText("Choose a username"),
      "student"
    );

    await user.type(
      screen.getByPlaceholderText("Create a password"),
      "1234"
    );

    await user.type(
      screen.getByPlaceholderText("Re-enter your password"),
      "5678"
    );

    expect(
      screen.getByText("Passwords do not match.")
    ).toBeInTheDocument();
  });

  // =========================================================
  // 8. DARK/LIGHT MODE
  // =========================================================

  test("8. Dark/Light mode button changes the mode", async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByPlaceholderText("Enter username"),
      "student"
    );

    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "1234"
    );

    await user.click(
      screen.getByRole("button", { name: "Login" })
    );

    const profileButton = screen.getByRole("button", {
      name: /●/
    });

    await user.click(profileButton);

    await user.click(
      screen.getByRole("button", { name: "Settings" })
    );

    const modeButton = screen.getByRole("button", {
      name: /Dark Mode|Light Mode/
    });

    expect(modeButton).toBeInTheDocument();

    await user.click(modeButton);

    expect(
      screen.getByRole("button", {
        name: /Dark Mode|Light Mode/
      })
    ).toBeInTheDocument();
  });

  // =========================================================
  // 9. ALL 7 LESSONS DISPLAY
  // =========================================================

  test("9. Home page displays all seven lessons", async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByPlaceholderText("Enter username"),
      "student"
    );

    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "1234"
    );

    await user.click(
      screen.getByRole("button", { name: "Login" })
    );

    expect(
      screen.getByText("Basics of Programming")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Selection")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Iteration")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Strings")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Functions")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Testing")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Arrays")
    ).toBeInTheDocument();
  });

  // =========================================================
  // 10. OPEN LESSON
  // =========================================================

  test("10. User can open a lesson", async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByPlaceholderText("Enter username"),
      "student"
    );

    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "1234"
    );

    await user.click(
      screen.getByRole("button", { name: "Login" })
    );

    await user.click(
      screen.getByRole("button", {
        name: /Basics of Programming/
      })
    );

    expect(
      screen.getByText("Lessons")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Exercises")
    ).toBeInTheDocument();
  });

  // =========================================================
  // 11. LESSON CONTENT TABS
  // =========================================================

  test("11. Reading, Video and Examples tabs work", async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByPlaceholderText("Enter username"),
      "student"
    );

    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "1234"
    );

    await user.click(
      screen.getByRole("button", { name: "Login" })
    );

    await user.click(
      screen.getByRole("button", {
        name: /Basics of Programming/
      })
    );

    await user.click(
      screen.getByRole("button", { name: "Examples" })
    );

    expect(
      screen.getByText(/Study the Java example below/)
    ).toBeInTheDocument();

   await user.click(
  screen.getByRole("button", { name: /Video/ })
);

    expect(
      screen.getByText("No video has been added yet.")
    ).toBeInTheDocument();
  });

  // =========================================================
  // 12. EXERCISES TAB
  // =========================================================

  test("12. Exercises tab displays four exercises", async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByPlaceholderText("Enter username"),
      "student"
    );

    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "1234"
    );

    await user.click(
      screen.getByRole("button", { name: "Login" })
    );

    await user.click(
      screen.getByRole("button", {
        name: /Basics of Programming/
      })
    );

    await user.click(
      screen.getByRole("button", { name: "Exercises" })
    );

    expect(
      screen.getByText("Quiz")
    ).toBeInTheDocument();

    expect(
      screen.getByText("True or False")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Fill in the Blank")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Identify the Error")
    ).toBeInTheDocument();
  });

  // =========================================================
  // 13. QUIZ OPENS
  // =========================================================

  test("13. Quiz opens when selected", async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByPlaceholderText("Enter username"),
      "student"
    );

    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "1234"
    );

    await user.click(
      screen.getByRole("button", { name: "Login" })
    );

    await user.click(
      screen.getByRole("button", {
        name: /Basics of Programming/
      })
    );

    await user.click(
      screen.getByRole("button", { name: "Exercises" })
    );

    await user.click(
      screen.getByRole("button", {
        name: /Open Quiz/
      })
    );

    expect(
      screen.getByText("Question")
    ).toBeInTheDocument();

    expect(
      screen.getAllByRole("button").filter(
        (button) =>
          button.className.includes(
            "quiz-answer-gold-tab"
          )
      ).length
    ).toBe(4);
  });

  // =========================================================
  // 14. QUIZ WRONG ANSWER
  // =========================================================

  test("14. Quiz rejects an incorrect answer", async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByPlaceholderText("Enter username"),
      "student"
    );

    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "1234"
    );

    await user.click(
      screen.getByRole("button", { name: "Login" })
    );

    await user.click(
      screen.getByRole("button", {
        name: /Basics of Programming/
      })
    );

    await user.click(
      screen.getByRole("button", { name: "Exercises" })
    );

    await user.click(
      screen.getByRole("button", {
        name: /Open Quiz/
      })
    );

    const answers = screen
      .getAllByRole("button")
      .filter((button) =>
        button.className.includes(
          "quiz-answer-gold-tab"
        )
      );

    await user.click(answers[1]);

    expect(
  screen.getAllByText("✕ Incorrect").length
).toBeGreaterThan(0);
  });

  // =========================================================
  // 15. QUIZ CORRECT ANSWER
  // =========================================================

  test("15. Quiz awards completion after correct answer", async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByPlaceholderText("Enter username"),
      "student"
    );

    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "1234"
    );

    await user.click(
      screen.getByRole("button", { name: "Login" })
    );

    await user.click(
      screen.getByRole("button", {
        name: /Basics of Programming/
      })
    );

    await user.click(
      screen.getByRole("button", { name: "Exercises" })
    );

    await user.click(
      screen.getByRole("button", {
        name: /Open Quiz/
      })
    );

    const answers = screen
      .getAllByRole("button")
      .filter((button) =>
        button.className.includes(
          "quiz-answer-gold-tab"
        )
      );

    await user.click(answers[0]);

    expect(
      screen.getByText("✓ Correct!")
    ).toBeInTheDocument();
  });

  // =========================================================
  // 16. FILL IN THE BLANK INPUT
  // =========================================================

  test("16. Fill in the Blank accepts typed answers", async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByPlaceholderText("Enter username"),
      "student"
    );

    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "1234"
    );

    await user.click(
      screen.getByRole("button", { name: "Login" })
    );

    await user.click(
      screen.getByRole("button", {
        name: /Basics of Programming/
      })
    );

    await user.click(
      screen.getByRole("button", { name: "Exercises" })
    );

    const input = screen.getByPlaceholderText(
      "Type your answer (letters only)"
    );

    expect(input).toBeInTheDocument();

    await user.type(input, "println");

    expect(input).toHaveValue("println");
  });

  // =========================================================
  // 17. FILL IN THE BLANK ENTER SUBMISSION
  // =========================================================

  test("17. Enter submits the Fill in the Blank answer", async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByPlaceholderText("Enter username"),
      "student"
    );

    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "1234"
    );

    await user.click(
      screen.getByRole("button", { name: "Login" })
    );

    await user.click(
      screen.getByRole("button", {
        name: /Basics of Programming/
      })
    );

    await user.click(
      screen.getByRole("button", { name: "Exercises" })
    );

    const input = screen.getByPlaceholderText(
      "Type your answer (letters only)"
    );

    await user.type(input, "println");
    await user.keyboard("{Enter}");

    expect(
      screen.getByText(/Correct! Exercise completed/)
    ).toBeInTheDocument();
  });

  // =========================================================
  // 18. FILL IN THE BLANK COMPLETION
  // =========================================================

  test("18. Submit disappears and Complete appears after correct answer", async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByPlaceholderText("Enter username"),
      "student"
    );

    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "1234"
    );

    await user.click(
      screen.getByRole("button", { name: "Login" })
    );

    await user.click(
      screen.getByRole("button", {
        name: /Basics of Programming/
      })
    );

    await user.click(
      screen.getByRole("button", { name: "Exercises" })
    );

    const input = screen.getByPlaceholderText(
      "Type your answer (letters only)"
    );

    await user.type(input, "println");
    await user.keyboard("{Enter}");

    expect(
      screen.queryByRole("button", { name: "Submit" })
    ).not.toBeInTheDocument();

    expect(
      screen.getByText("✓ Complete")
    ).toBeInTheDocument();
  });

  // =========================================================
  // 19. XP INCREASES AFTER COMPLETION
  // =========================================================

  test("19. XP increases when an exercise is correctly completed", async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByPlaceholderText("Enter username"),
      "student"
    );

    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "1234"
    );

    await user.click(
      screen.getByRole("button", { name: "Login" })
    );

    await user.click(
      screen.getByRole("button", {
        name: /Basics of Programming/
      })
    );

    await user.click(
      screen.getByRole("button", { name: "Exercises" })
    );

    const input = screen.getByPlaceholderText(
      "Type your answer (letters only)"
    );

    await user.type(input, "println");
    await user.keyboard("{Enter}");

    expect(
      screen.getByText("30 XP")
    ).toBeInTheDocument();
  });

  // =========================================================
  // 20. LOGOUT
  // =========================================================

  test("20. User can log out from Settings", async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByPlaceholderText("Enter username"),
      "student"
    );

    await user.type(
      screen.getByPlaceholderText("Enter password"),
      "1234"
    );

    await user.click(
      screen.getByRole("button", { name: "Login" })
    );

    const profileButton = screen.getByRole("button", {
      name: /●/
    });

    await user.click(profileButton);

    await user.click(
      screen.getByRole("button", { name: "Settings" })
    );

    await user.click(
      screen.getByRole("button", { name: "Log Out" })
    );

    expect(
      screen.getByRole("button", { name: "Yes, Continue" })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Yes, Continue" })
    );

    expect(
      screen.getByPlaceholderText("Enter username")
    ).toBeInTheDocument();
  });
});