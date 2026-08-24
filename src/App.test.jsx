// This comment MUST be the very first line of the file (before imports) to
// take effect. It forces Vitest to run this specific file in a jsdom
// environment even if the global config is missing or misconfigured — that
// mismatch is what causes "document is not defined" errors.
// @vitest-environment jsdom

import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

// Adjust this import path to wherever App.jsx actually lives relative to
// this test file. If you put App.test.jsx next to App.jsx (e.g. both in
// src/), "./App" is correct.
import App from "./App";

/* =========================================================
   TEST HELPERS
========================================================= */

// Drives the real login form (not a shortcut) and returns the `user` object
// so the test can keep interacting. This also incidentally re-verifies
// login works on every test that uses it.
async function loginAsStudent(usernameValue = "testuser", passwordValue = "pass1234") {
  const user = userEvent.setup();
  render(<App />);

  await user.type(screen.getByPlaceholderText("Enter username"), usernameValue);
  await user.type(screen.getByPlaceholderText("Enter password"), passwordValue);
  await user.click(screen.getByRole("button", { name: /^login$/i }));

  return user;
}

// Logs in and navigates straight to a given lesson's Exercises tab.
async function openLessonExercises(lessonTitle) {
  const user = await loginAsStudent();

  await user.click(screen.getByText(lessonTitle));
  await user.click(screen.getByRole("button", { name: /^exercises$/i }));

  return user;
}

/* =========================================================
   1. LOGIN PAGE
========================================================= */
describe("Login page", () => {
  it("renders the login form", () => {
    render(<App />);

    expect(screen.getByPlaceholderText("Enter username")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^login$/i })).toBeInTheDocument();
  });

  it("shows an error and blocks submission when the username is missing", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByPlaceholderText("Enter password"), "pass1234");
    await user.click(screen.getByRole("button", { name: /^login$/i }));

    expect(screen.getByText("Username is required.")).toBeInTheDocument();
    expect(screen.queryByText("Choose a lesson to begin learning.")).not.toBeInTheDocument();
  });

  it("flags a username longer than 15 characters as the user types", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByPlaceholderText("Enter username"), "sixteencharacter");

    expect(
      screen.getByText("Username cannot be more than 15 characters.")
    ).toBeInTheDocument();
  });

  it("flags a password shorter than 4 characters as the user types", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByPlaceholderText("Enter password"), "ab");

    expect(
      screen.getByText("Password must be at least 4 characters.")
    ).toBeInTheDocument();
  });

  it("logs a user in and shows the home page when credentials are valid", async () => {
    await loginAsStudent("nhlanhla", "javarocks");

    expect(screen.getByText("Choose a lesson to begin learning.")).toBeInTheDocument();
    expect(screen.getByText("nhlanhla")).toBeInTheDocument();
  });
});

/* =========================================================
   2. CREATE ACCOUNT PAGE
========================================================= */
describe("Create account page", () => {
  it("navigates from login to create account and back", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /create account/i }));
    expect(screen.getByRole("heading", { name: "Create Account" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /back to login/i }));
    expect(screen.getByPlaceholderText("Enter username")).toBeInTheDocument();
  });

  it("blocks submission and shows an error when passwords don't match", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /create account/i }));

    await user.type(screen.getByPlaceholderText("Choose a username"), "newstudent");
    await user.type(screen.getByPlaceholderText("Create a password"), "abcdef");
    await user.type(screen.getByPlaceholderText("Re-enter your password"), "different");
    await user.click(screen.getByRole("button", { name: /create account/i }));

    expect(screen.getByText("Passwords do not match.")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Create Account" })).toBeInTheDocument();
  });

  it("creates the account and logs the user straight into the home page", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /create account/i }));

    await user.type(screen.getByPlaceholderText("Choose a username"), "newstudent");
    await user.type(screen.getByPlaceholderText("Create a password"), "abcdef");
    await user.type(screen.getByPlaceholderText("Re-enter your password"), "abcdef");
    await user.click(screen.getByRole("button", { name: /create account/i }));

    expect(screen.getByText("Choose a lesson to begin learning.")).toBeInTheDocument();
    expect(screen.getByText("newstudent")).toBeInTheDocument();
  });
});

/* =========================================================
   3. HOME PAGE
========================================================= */
describe("Home page", () => {
  it("lists all 7 lessons and shows starting XP as 0 / 700", async () => {
    await loginAsStudent();

    expect(screen.getByText("Basics of Programming")).toBeInTheDocument();
    expect(screen.getByText("Selection")).toBeInTheDocument();
    expect(screen.getByText("Iteration")).toBeInTheDocument();
    expect(screen.getByText("Strings")).toBeInTheDocument();
    expect(screen.getByText("Functions")).toBeInTheDocument();
    expect(screen.getByText("Testing")).toBeInTheDocument();
    expect(screen.getByText("Arrays")).toBeInTheDocument();

    expect(screen.getByText("0 / 700 XP")).toBeInTheDocument();
  });
});

/* =========================================================
   4. LESSON CONTENT TABS
========================================================= */
describe("Lesson content tabs", () => {
  it("shows the Reading tab by default with the lesson's reading text", async () => {
    const user = userEvent.setup();
    await loginAsStudent();

    await user.click(screen.getByText("Basics of Programming"));

    expect(screen.getByRole("heading", { name: "Reading" })).toBeInTheDocument();
    expect(
      screen.getByText(/Learn the fundamental concepts of programming/i)
    ).toBeInTheDocument();
  });

  it("switches to the Video tab and shows the 'no video' placeholder when none is set", async () => {
    const user = userEvent.setup();
    await loginAsStudent();

    await user.click(screen.getByText("Basics of Programming"));
    await user.click(screen.getByRole("button", { name: /^video/i }));

    expect(screen.getByText("No video has been added yet.")).toBeInTheDocument();
  });

  it("switches to the Examples tab and shows the Java code sample", async () => {
    const user = userEvent.setup();
    await loginAsStudent();

    await user.click(screen.getByText("Basics of Programming"));
    await user.click(screen.getByRole("button", { name: /^examples/i }));

    expect(screen.getByText(/Hello Java/)).toBeInTheDocument();
  });
});

/* =========================================================
   5. EXERCISE STRUCTURE — 4 exercises per section, numbered 1-4
   Why: this is the core requirement from the last change. It's tested
   across every single lesson (not just one) because the data is
   hand-written per lesson, so a typo or missing entry in any one of
   them wouldn't be caught by checking just one lesson.
========================================================= */
describe("Exercise structure (4 per section, numbered 1-4)", () => {
  const allLessonTitles = [
    "Basics of Programming",
    "Selection",
    "Iteration",
    "Strings",
    "Functions",
    "Testing",
    "Arrays",
  ];

  it.each(allLessonTitles)(
    "shows exactly 4 exercises numbered 1-4 in '%s', in Quiz / True or False / Fill in the Blank / Identify the Error order",
    async (lessonTitle) => {
      await openLessonExercises(lessonTitle);

      const cards = document.querySelectorAll(".challenge-card");
      expect(cards).toHaveLength(4);

      const numbers = Array.from(cards).map(
        (card) => card.querySelector(".challenge-number").textContent
      );
      expect(numbers).toEqual(["1", "2", "3", "4"]);

      const titles = Array.from(cards).map((card) => card.querySelector("h3").textContent);
      expect(titles).toEqual([
        "Quiz",
        "True or False",
        "Fill in the Blank",
        "Identify the Error",
      ]);
    }
  );
});

/* =========================================================
   6. STANDARD EXERCISES (True or False / Identify the Error)
========================================================= */
describe("Standard (non-quiz, non-fill-blank) exercises", () => {
  it("completing a standard exercise disables its button and adds XP to the header", async () => {
    const user = await openLessonExercises("Basics of Programming");

    const trueFalseCard = screen.getByText("True or False").closest(".challenge-card");
    const completeButton = within(trueFalseCard).getByRole("button", { name: "Complete" });

    await user.click(completeButton);

    expect(within(trueFalseCard).getByRole("button", { name: "Completed" })).toBeDisabled();
    expect(screen.getByText("20 XP")).toBeInTheDocument();
  });
});

/* =========================================================
   7. FILL IN THE BLANK
   Why: this is a real interactive input, not just a "Complete" button,
   so it needs its own dedicated coverage:
   - it actually requires typed input (no free XP from just clicking)
   - only letters can ever land in the box
   - Enter does nothing — Submit is the only way to answer
   - right vs wrong answers behave differently, same as the quiz
========================================================= */
describe("Fill in the Blank exercises", () => {
  it("shows the code snippet and a disabled-until-typed Submit button", async () => {
    await openLessonExercises("Basics of Programming");

    const card = screen.getByText("Fill in the Blank").closest(".challenge-card");

    expect(within(card).getByText(/System\.out\.____\("Hello Java"\);/)).toBeInTheDocument();

    const submitButton = within(card).getByRole("button", { name: "Submit" });
    // Nothing typed yet, so Submit must not be clickable — this is what
    // stops a student from getting XP without answering anything.
    expect(submitButton).toBeDisabled();
  });

  it("strips out anything that isn't a letter as the user types", async () => {
    const user = await openLessonExercises("Basics of Programming");

    const card = screen.getByText("Fill in the Blank").closest(".challenge-card");
    const input = within(card).getByPlaceholderText("Type your answer (letters only)");

    await user.type(input, "pri1n2t!ln 99");

    // Digits, punctuation and spaces should all have been filtered out,
    // leaving only the letters the user typed, in order.
    expect(input).toHaveValue("println");
  });

  it("does nothing when Enter is pressed — only the Submit button can answer", async () => {
    const user = await openLessonExercises("Basics of Programming");

    const card = screen.getByText("Fill in the Blank").closest(".challenge-card");
    const input = within(card).getByPlaceholderText("Type your answer (letters only)");

    await user.type(input, "println{Enter}");

    // Correct answer was typed, but Enter must not submit it — the
    // exercise should still be open/incomplete, and no XP awarded.
    expect(within(card).queryByText("✓ Correct!")).not.toBeInTheDocument();
    expect(within(card).getByRole("button", { name: "Submit" })).not.toBeDisabled();
    expect(screen.getByText("0 XP")).toBeInTheDocument();
  });

  it("shows incorrect feedback and awards no XP when the wrong word is submitted", async () => {
    const user = await openLessonExercises("Basics of Programming");

    const card = screen.getByText("Fill in the Blank").closest(".challenge-card");
    const input = within(card).getByPlaceholderText("Type your answer (letters only)");

    await user.type(input, "print");
    await user.click(within(card).getByRole("button", { name: "Submit" }));

    expect(within(card).getByText(/Not quite/i)).toBeInTheDocument();
    expect(screen.getByText("0 XP")).toBeInTheDocument();
    // Still editable — a wrong guess must not lock the exercise.
    expect(input).not.toBeDisabled();
  });

  it("awards XP and locks the input when the correct word is submitted", async () => {
    const user = await openLessonExercises("Basics of Programming");

    const card = screen.getByText("Fill in the Blank").closest(".challenge-card");
    const input = within(card).getByPlaceholderText("Type your answer (letters only)");

    await user.type(input, "println");
    await user.click(within(card).getByRole("button", { name: "Submit" }));

    expect(within(card).getByText("✓ Correct!")).toBeInTheDocument();
    // "Fill in the Blank" is worth 30 XP in the default data.
    expect(screen.getByText("30 XP")).toBeInTheDocument();

    expect(input).toBeDisabled();
    expect(within(card).getByRole("button", { name: "Completed" })).toBeDisabled();
  });

  it("accepts the answer case-insensitively", async () => {
    const user = await openLessonExercises("Basics of Programming");

    const card = screen.getByText("Fill in the Blank").closest(".challenge-card");
    const input = within(card).getByPlaceholderText("Type your answer (letters only)");

    await user.type(input, "PRINTLN");
    await user.click(within(card).getByRole("button", { name: "Submit" }));

    expect(within(card).getByText("✓ Correct!")).toBeInTheDocument();
  });
});

/* =========================================================
   8. QUIZ EXERCISES
========================================================= */
describe("Quiz exercises", () => {
  it("opens the quiz modal with the question and four answers", async () => {
    const user = await openLessonExercises("Basics of Programming");

    await user.click(screen.getByRole("button", { name: /open quiz/i }));

    expect(
      screen.getByText("Which method is used to print text to the console in Java?")
    ).toBeInTheDocument();
    expect(screen.getByText("System.out.println()")).toBeInTheDocument();
    expect(screen.getByText("console.log()")).toBeInTheDocument();
  });

  it("picking the correct answer shows success feedback, awards XP, and locks the answers", async () => {
    const user = await openLessonExercises("Basics of Programming");

    await user.click(screen.getByRole("button", { name: /open quiz/i }));
    await user.click(screen.getByText("System.out.println()"));

    expect(screen.getByText("✓ Correct!")).toBeInTheDocument();
    expect(screen.getByText("20 XP")).toBeInTheDocument();

    const answerButtons = screen.getAllByRole("button", {
      name: /System\.out\.println|console\.log|print\.console|System\.printText/,
    });
    answerButtons.forEach((button) => expect(button).toBeDisabled());
  });

  it("picking a wrong answer shows an incorrect message but leaves the quiz open to retry", async () => {
    const user = await openLessonExercises("Basics of Programming");

    await user.click(screen.getByRole("button", { name: /open quiz/i }));
    await user.click(screen.getByText("console.log()"));

    // "✕ Incorrect" appears twice at once — as a small label on the answer
    // button, and again in the feedback banner below — so the assertion is
    // scoped to the banner's own class to avoid a "multiple elements" error.
    const feedbackBanner = document.querySelector(".quiz-feedback-incorrect");
    expect(feedbackBanner).toBeInTheDocument();
    expect(feedbackBanner).toHaveTextContent("Incorrect");

    expect(screen.getByText("0 XP")).toBeInTheDocument();
    expect(screen.getByText("console.log()").closest("button")).not.toBeDisabled();
  });

  it("closes the quiz modal via the Close Quiz button", async () => {
    const user = await openLessonExercises("Basics of Programming");

    await user.click(screen.getByRole("button", { name: /open quiz/i }));
    await user.click(screen.getByRole("button", { name: /close quiz/i }));

    expect(
      screen.queryByText("Which method is used to print text to the console in Java?")
    ).not.toBeInTheDocument();
  });
});

/* =========================================================
   9. NAVIGATION
========================================================= */
describe("Navigation", () => {
  it("returns to the home page from a lesson when Back is clicked", async () => {
    const user = userEvent.setup();
    await loginAsStudent();

    await user.click(screen.getByText("Basics of Programming"));
    expect(screen.getByRole("heading", { name: "Basics of Programming" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /back/i }));

    expect(screen.getByText("Choose a lesson to begin learning.")).toBeInTheDocument();
  });

  it("opens the profile panel, then Settings, with Dark Mode, Account Settings and Log Out all present", async () => {
    const user = userEvent.setup();
    await loginAsStudent();

    // The profile icon button has no text label (just decorative spans), so
    // it's queried by its class rather than an accessible name/role text.
    await user.click(document.querySelector(".profile-button"));
    await user.click(screen.getByRole("button", { name: "Settings" }));

    expect(screen.getByRole("heading", { name: "Settings" })).toBeInTheDocument();
    expect(screen.getByText(/dark mode/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /account settings/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /log out/i })).toBeInTheDocument();
  });

  it("toggles dark mode from inside Settings", async () => {
    const user = userEvent.setup();
    await loginAsStudent();

    await user.click(document.querySelector(".profile-button"));
    await user.click(screen.getByRole("button", { name: "Settings" }));

    await user.click(screen.getByText(/dark mode/i));

    expect(screen.getByText(/light mode/i)).toBeInTheDocument();
    expect(document.querySelector(".app.dark-mode")).toBeInTheDocument();
  });
});

/* =========================================================
   10. LOGOUT / ACCOUNT ACTIONS
========================================================= */
describe("Logout and account actions", () => {
  it("logging out requires confirmation, and cancelling keeps the user logged in", async () => {
    const user = userEvent.setup();
    await loginAsStudent();

    await user.click(document.querySelector(".profile-button"));
    await user.click(screen.getByRole("button", { name: "Settings" }));
    await user.click(screen.getByRole("button", { name: /log out/i }));

    expect(screen.getByRole("heading", { name: "Log Out" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /cancel/i }));

    expect(screen.queryByRole("heading", { name: "Log Out" })).not.toBeInTheDocument();
  });

  it("confirming logout returns to the login page", async () => {
    const user = userEvent.setup();
    await loginAsStudent();

    await user.click(document.querySelector(".profile-button"));
    await user.click(screen.getByRole("button", { name: "Settings" }));
    await user.click(screen.getByRole("button", { name: /log out/i }));
    await user.click(screen.getByRole("button", { name: /yes, continue/i }));

    expect(screen.getByPlaceholderText("Enter username")).toBeInTheDocument();
  });

  it("deleting the account wipes XP/progress and returns to the login page", async () => {
    const user = await openLessonExercises("Basics of Programming");

    await user.click(screen.getByRole("button", { name: /open quiz/i }));
    await user.click(screen.getByText("System.out.println()"));
    expect(screen.getByText("20 XP")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /back/i })); // closes the quiz modal
    await user.click(document.querySelector(".profile-button"));
    await user.click(screen.getByRole("button", { name: "Settings" }));
    await user.click(screen.getByRole("button", { name: /account settings/i }));
    await user.click(screen.getByRole("button", { name: /delete account/i }));
    await user.click(screen.getByRole("button", { name: /yes, continue/i }));

    expect(screen.getByPlaceholderText("Enter username")).toBeInTheDocument();

    await user.type(screen.getByPlaceholderText("Enter username"), "testuser");
    await user.type(screen.getByPlaceholderText("Enter password"), "pass1234");
    await user.click(screen.getByRole("button", { name: /^login$/i }));

    expect(screen.getByText("0 / 700 XP")).toBeInTheDocument();
  });
});