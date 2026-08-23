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

   Almost every test needs a logged-in app to do anything useful,
   so this helper drives the real login form (not a shortcut) and
   returns the `user` object so the test can keep interacting.
   Driving the actual form means every test also incidentally
   re-verifies that login works, which is good — it mirrors how
   a real student would reach any other screen.
========================================================= */
async function loginAsStudent(usernameValue = "testuser", passwordValue = "pass1234") {
  const user = userEvent.setup();
  render(<App />);

  await user.type(screen.getByPlaceholderText("Enter username"), usernameValue);
  await user.type(screen.getByPlaceholderText("Enter password"), passwordValue);
  await user.click(screen.getByRole("button", { name: /^login$/i }));

  return user;
}

/* =========================================================
   1. LOGIN PAGE
   Why: this is the first thing every user sees. If validation is
   too strict, real users get locked out; if it's too loose, bad
   data gets into the app. These tests pin down the exact rules
   (required fields, 15-char username cap, 4-char password floor)
   so a future edit can't silently loosen or break them.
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
    // Still on the login page — the home page heading must not appear.
    expect(screen.queryByText("Choose a lesson to begin learning.")).not.toBeInTheDocument();
  });

  it("flags a username longer than 15 characters as the user types", async () => {
    const user = userEvent.setup();
    render(<App />);

    // 16 characters — the input's maxLength allows it to be typed so the
    // inline validation message is what has to catch it, not the browser.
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
    // The header should reflect the username that was just typed in.
    expect(screen.getByText("nhlanhla")).toBeInTheDocument();
  });
});

/* =========================================================
   2. CREATE ACCOUNT PAGE
   Why: account creation has its own, separate validation state
   (newUsername/newPassword/confirmPassword) from login. It's easy
   for a bug fix on the login form to accidentally miss this
   parallel form, so it needs its own coverage — especially the
   password-confirmation match, which login doesn't have at all.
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
    // Should still be on the create-account form, not logged in.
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
   Why: the home page is the hub — it must list every lesson and
   show accurate overall progress. This also locks in the removal
   of the Leaderboard and "+ Add Section" lecturer controls, so
   they can't quietly reappear in a future change.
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
   4. LESSON PAGE — CONTENT TABS
   Why: each lesson has three content views (Reading/Video/Examples)
   controlled by one piece of tab state. These tests make sure
   switching tabs actually swaps the visible content instead of
   just changing the active button styling.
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
   5. STANDARD EXERCISES
   Why: non-quiz exercises just need a Complete button that (a)
   awards XP once and (b) can't be clicked again afterwards, so a
   student can't farm infinite XP from one exercise.
========================================================= */
describe("Standard (non-quiz) exercises", () => {
  it("completing a standard exercise disables its button and adds XP to the header", async () => {
    const user = userEvent.setup();
    await loginAsStudent();

    await user.click(screen.getByText("Basics of Programming"));
    await user.click(screen.getByRole("button", { name: /^exercises$/i }));

    const trueFalseCard = screen.getByText("True or False").closest(".challenge-card");
    const completeButton = within(trueFalseCard).getByRole("button", { name: "Complete" });

    await user.click(completeButton);

    expect(within(trueFalseCard).getByRole("button", { name: "Completed" })).toBeDisabled();
    // "True or False" is worth 20 XP in the default data.
    expect(screen.getByText("20 XP")).toBeInTheDocument();
  });
});

/* =========================================================
   6. QUIZ EXERCISES
   Why: quizzes are the most stateful piece of the app — right vs
   wrong feedback, XP-on-first-correct-answer only, and locking the
   answers once solved so a student can't reset a correct score.
   Each of those behaviours gets its own test.
========================================================= */
describe("Quiz exercises", () => {
  it("opens the quiz modal with the question and four answers", async () => {
    const user = userEvent.setup();
    await loginAsStudent();

    await user.click(screen.getByText("Basics of Programming"));
    await user.click(screen.getByRole("button", { name: /^exercises$/i }));
    await user.click(screen.getByRole("button", { name: /open quiz/i }));

    expect(
      screen.getByText("Which method is used to print text to the console in Java?")
    ).toBeInTheDocument();
    expect(screen.getByText("System.out.println()")).toBeInTheDocument();
    expect(screen.getByText("console.log()")).toBeInTheDocument();
  });

  it("picking the correct answer shows success feedback, awards XP, and locks the answers", async () => {
    const user = userEvent.setup();
    await loginAsStudent();

    await user.click(screen.getByText("Basics of Programming"));
    await user.click(screen.getByRole("button", { name: /^exercises$/i }));
    await user.click(screen.getByRole("button", { name: /open quiz/i }));

    await user.click(screen.getByText("System.out.println()"));

    expect(screen.getByText("✓ Correct!")).toBeInTheDocument();
    // This quiz is worth 20 XP and was the first thing completed.
    expect(screen.getByText("20 XP")).toBeInTheDocument();

    // Every answer button should now be disabled so the result can't change.
    const answerButtons = screen.getAllByRole("button", {
      name: /System\.out\.println|console\.log|print\.console|System\.printText/,
    });
    answerButtons.forEach((button) => expect(button).toBeDisabled());
  });

  it("picking a wrong answer shows an incorrect message but leaves the quiz open to retry", async () => {
    const user = userEvent.setup();
    await loginAsStudent();

    await user.click(screen.getByText("Basics of Programming"));
    await user.click(screen.getByRole("button", { name: /^exercises$/i }));
    await user.click(screen.getByRole("button", { name: /open quiz/i }));

    await user.click(screen.getByText("console.log()"));

    // "✕ Incorrect" appears twice on screen at once — once as a small label
    // on the answer button itself, and again in the feedback banner below.
    // Scoping to the banner's class avoids the "multiple elements found"
    // error that a plain getByText("✕ Incorrect") would throw here.
    const feedbackBanner = document.querySelector(".quiz-feedback-incorrect");
    expect(feedbackBanner).toBeInTheDocument();
    expect(feedbackBanner).toHaveTextContent("Incorrect");

    // No XP should have been awarded for a wrong pick.
    expect(screen.getByText("0 XP")).toBeInTheDocument();
    // The answer should still be clickable — quiz isn't locked on a wrong guess.
    expect(screen.getByText("console.log()").closest("button")).not.toBeDisabled();
  });

  it("closes the quiz modal via the Close Quiz button", async () => {
    const user = userEvent.setup();
    await loginAsStudent();

    await user.click(screen.getByText("Basics of Programming"));
    await user.click(screen.getByRole("button", { name: /^exercises$/i }));
    await user.click(screen.getByRole("button", { name: /open quiz/i }));

    await user.click(screen.getByRole("button", { name: /close quiz/i }));

    expect(
      screen.queryByText("Which method is used to print text to the console in Java?")
    ).not.toBeInTheDocument();
  });
});

/* =========================================================
   7. NAVIGATION (Back button, Profile, Settings)
   Why: goBack() is one function handling many different "modes"
   (inside a quiz, inside account settings, inside a lesson, etc).
   Because it's a single shared function, a change meant for one
   screen can easily break the back button on a totally different
   screen — so each context needs its own explicit test.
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

    const darkModeButton = screen.getByText(/dark mode/i);
    await user.click(darkModeButton);

    expect(screen.getByText(/light mode/i)).toBeInTheDocument();
    expect(document.querySelector(".app.dark-mode")).toBeInTheDocument();
  });
});

/* =========================================================
   8. LOGOUT / ACCOUNT ACTIONS
   Why: these actions are destructive (or semi-destructive), so the
   app asks for confirmation first. The tests check both halves of
   that contract: cancelling must do nothing, and confirming must
   actually perform the action (log out, or wipe XP on delete).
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

    // Still logged in — home page content should be visible again.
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
    const user = userEvent.setup();
    await loginAsStudent();

    // Earn some XP first so we can prove it gets wiped.
    await user.click(screen.getByText("Basics of Programming"));
    await user.click(screen.getByRole("button", { name: /^exercises$/i }));
    await user.click(screen.getByRole("button", { name: /open quiz/i }));
    await user.click(screen.getByText("System.out.println()"));
    expect(screen.getByText("20 XP")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /back/i })); // close quiz-context back to lesson
    await user.click(document.querySelector(".profile-button"));
    await user.click(screen.getByRole("button", { name: "Settings" }));
    await user.click(screen.getByRole("button", { name: /account settings/i }));
    await user.click(screen.getByRole("button", { name: /delete account/i }));
    await user.click(screen.getByRole("button", { name: /yes, continue/i }));

    // Back at login.
    expect(screen.getByPlaceholderText("Enter username")).toBeInTheDocument();

    // Logging back in as a "new" session should show 0 XP again.
    await user.type(screen.getByPlaceholderText("Enter username"), "testuser");
    await user.type(screen.getByPlaceholderText("Enter password"), "pass1234");
    await user.click(screen.getByRole("button", { name: /^login$/i }));

    expect(screen.getByText("0 / 700 XP")).toBeInTheDocument();
  });
});