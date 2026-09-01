import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

/* =========================================================
   TEST FIXTURES
   -------------------------------------------------------
   A small, deterministic set of lessons/exercises is used
   instead of the real data.js content so these tests stay
   fast, predictable, and independent of future edits to the
   real lesson copy. "Compromised Section" intentionally
   contains an XSS payload to exercise the security test
   below (TC2.3 in Backlog item 4).
========================================================= */
const { mockLessons, mockExercises } = vi.hoisted(() => {
  return {
    mockLessons: [
      {
        id: 1,
        title: "Basics of Programming",
        reading:
          "* Learn the fundamentals of programming.\n* A variable stores a value.",
        video: "https://example.com/basics-video",
        examples: 'System.out.println("Hello Java");',
        readingPdfUrl: null,
        readingPdfName: "",
      },
      {
        id: 2,
        title:
          '<img src="x" onerror="window.__xssFired = true">Compromised Section',
        reading:
          "<script>window.__xssFired = true;</script>\n* This content may have been tampered with.",
        video: "",
        examples: "<script>window.__xssFired = true;</script>",
        readingPdfUrl: null,
        readingPdfName: "",
      },
    ],
    mockExercises: [
      {
        id: 101,
        sectionId: 1,
        title: "Quiz",
        type: "quiz",
        description: "Test your understanding.",
        xp: 20,
        hint: "Think about it.",
        question: "Which method prints to the console?",
        answers: [
          "System.out.println()",
          "console.log()",
          "print()",
          "echo()",
        ],
        correctAnswer: 0,
      },
      {
        id: 102,
        sectionId: 1,
        title: "True or False",
        type: "quiz",
        description: "Decide true or false.",
        xp: 20,
        hint: "Think carefully.",
        question: "Java is a compiled language.",
        answers: ["True", "False"],
        correctAnswer: 0,
      },
      {
        id: 103,
        sectionId: 1,
        title: "Fill in the Blank",
        type: "fillBlank",
        description: "Complete the code.",
        xp: 25,
        hint: "It's a print method.",
        code: 'System.out.____("Hi");',
        answer: "println",
      },
      {
        id: 104,
        sectionId: 1,
        title: "Identify the Error",
        type: "fillBlank",
        description: "Find the mistake.",
        xp: 25,
        hint: "Check the class name.",
        code: "public class main { }",
        answer: "Main",
      },
    ],
  };
});

vi.mock("./components/data", () => ({
  DEFAULT_LESSONS: mockLessons,
  DEFAULT_EXERCISES: mockExercises,
  MIN_PASSWORD_LENGTH: 4,
  MAX_USERNAME_LENGTH: 15,
}));

/* =========================================================
   FETCH MOCK
   -------------------------------------------------------
   Lessons/sections no longer come from the backend (Backlog
   item 4 change), but login, progress, and exercise
   submission still do, so those calls are mocked here.
========================================================= */
function mockFetchImplementation({ submitResult } = {}) {
  return vi.fn((url) => {
    if (url.includes("/auth/login")) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ userId: 1, xp: 0 }),
      });
    }

    if (url.includes("/progress/user/")) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      });
    }

    if (url.includes("/exercises/section/")) {
      // Simulate the exercises endpoint being unavailable so the
      // app falls back to the local DEFAULT_EXERCISES fixture,
      // exactly as it does in production.
      return Promise.resolve({
        ok: false,
        text: () => Promise.resolve("not found"),
      });
    }

    if (url.includes("/submit")) {
      return Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve(
            submitResult || { correct: true, xpEarned: 20 }
          ),
      });
    }

    return Promise.reject(new Error("Unhandled fetch call: " + url));
  });
}

async function loginAsStudent() {
  render(<App />);

  fireEvent.change(screen.getByPlaceholderText("Enter username"), {
    target: { value: "testuser" },
  });
  fireEvent.change(screen.getByPlaceholderText("Enter password"), {
    target: { value: "password123" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Login" }));

  await waitFor(() => {
    expect(
      screen.getByText("Choose a lesson to begin learning.")
    ).toBeInTheDocument();
  });
}

beforeEach(() => {
  window.__xssFired = false;
  global.fetch = mockFetchImplementation();
});

afterEach(() => {
  vi.restoreAllMocks();
  delete window.__xssFired;
});

/* =========================================================
   BACKLOG ITEM 4 — LEARNING MODULES
   "A user can view a lesson with objectives, sections and
   examples as well as complete at least 3 beginner java
   lessons."
========================================================= */
describe("Backlog item 4 — Learning Modules", () => {
  it("lists every lesson/section as a selectable tab on the Home page", async () => {
    await loginAsStudent();

    expect(
      screen.getByRole("button", { name: /Basics of Programming/ })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /Compromised Section/ })
    ).toBeInTheDocument();
  });

  it("loads lessons/sections from the local data file instead of a lessons API call", async () => {
    await loginAsStudent();

    const calledUrls = global.fetch.mock.calls.map((call) => call[0]);

    expect(calledUrls.some((url) => /\/lessons(\?|$)/.test(url))).toBe(
      false
    );
  });

  it("opens a lesson and displays its Reading, Video and Examples tabs (Successful Lesson Page open)", async () => {
    await loginAsStudent();

    fireEvent.click(
      screen.getByRole("button", { name: /Basics of Programming/ })
    );

    expect(
      await screen.findByRole("heading", {
        name: "Basics of Programming",
      })
    ).toBeInTheDocument();

    // Reading tab is shown by default and lists the lesson objectives
    expect(
      screen.getByText("Learn the fundamentals of programming.")
    ).toBeInTheDocument();
    expect(
      screen.getByText("A variable stores a value.")
    ).toBeInTheDocument();

    // Video tab
    fireEvent.click(screen.getByRole("button", { name: /Video/ }));
    expect(
      screen.getByRole("link", { name: /Open Lesson Video/ })
    ).toHaveAttribute("href", "https://example.com/basics-video");

    // Examples tab
    fireEvent.click(screen.getByRole("button", { name: "Examples" }));
    expect(
      screen.getByText('System.out.println("Hello Java");')
    ).toBeInTheDocument();
  });

  it("provides all four exercise types for a lesson: Quiz, True or False, Fill in the Blank and Identify the Error", async () => {
    await loginAsStudent();

    fireEvent.click(
      screen.getByRole("button", { name: /Basics of Programming/ })
    );
    await screen.findByRole("heading", { name: "Basics of Programming" });

    fireEvent.click(screen.getByRole("button", { name: "Exercises" }));

    expect(screen.getByText("Quiz")).toBeInTheDocument();
    expect(screen.getByText("True or False")).toBeInTheDocument();
    expect(screen.getByText("Fill in the Blank")).toBeInTheDocument();
    expect(screen.getByText("Identify the Error")).toBeInTheDocument();
  });

  it("awards XP and marks a Quiz exercise complete after a correct answer", async () => {
    await loginAsStudent();

    fireEvent.click(
      screen.getByRole("button", { name: /Basics of Programming/ })
    );
    await screen.findByRole("heading", { name: "Basics of Programming" });
    fireEvent.click(screen.getByRole("button", { name: "Exercises" }));

    // Two exercises use type "quiz" (Quiz and True or False); the
    // first one in the list is the "Quiz" exercise.
    fireEvent.click(
      screen.getAllByRole("button", { name: "Open Quiz" })[0]
    );

    const correctAnswer = await screen.findByText(
      "System.out.println()"
    );
    fireEvent.click(correctAnswer.closest("button"));

    await waitFor(() => {
      expect(screen.getByText("✓ Correct!")).toBeInTheDocument();
    });

    expect(screen.getByText("20 XP")).toBeInTheDocument();
  });

  it("grades a Fill in the Blank submission against the typed answer", async () => {
    await loginAsStudent();

    fireEvent.click(
      screen.getByRole("button", { name: /Basics of Programming/ })
    );
    await screen.findByRole("heading", { name: "Basics of Programming" });
    fireEvent.click(screen.getByRole("button", { name: "Exercises" }));

    // Fill in the Blank and Identify the Error both use type
    // "fillBlank"; the first one in the list is "Fill in the Blank".
    fireEvent.click(
      screen.getAllByRole("button", { name: "Open Exercise" })[0]
    );

    fireEvent.change(
      await screen.findByPlaceholderText("Type your answer..."),
      { target: { value: "println" } }
    );
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));

    await waitFor(() => {
      expect(screen.getByText("✓ Correct!")).toBeInTheDocument();
    });
  });
});

/* =========================================================
   SECURITY — TC2.3 XSS PREVENTION (Web Interface)
   -------------------------------------------------------
   Verifies that lesson content is rendered as inert text
   even if it has been tampered with to contain HTML/script
   payloads, per the backlog item's stated security risk and
   mitigation ("React's built-in auto-escaping").
========================================================= */
describe("Security — XSS prevention on lesson content (TC2.3)", () => {
  it("renders a malicious lesson title as plain text instead of executing it", async () => {
    await loginAsStudent();

    expect(
      screen.getByText(
        '<img src="x" onerror="window.__xssFired = true">Compromised Section'
      )
    ).toBeInTheDocument();

    // No real <img> element was ever created from the payload
    expect(document.querySelectorAll("img").length).toBe(0);
    expect(window.__xssFired).toBe(false);
  });

  it("renders malicious reading and example content as plain text without executing embedded scripts", async () => {
    await loginAsStudent();

    fireEvent.click(
      screen.getByRole("button", { name: /Compromised Section/ })
    );

    await screen.findByRole("heading", {
      name: /Compromised Section/,
    });

    // The <script> payload in the Reading tab is shown verbatim as
    // text, not parsed as markup or executed
    expect(
      screen.getByText(
        "<script>window.__xssFired = true;</script>"
      )
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Examples" }));
    expect(
      screen.getByText("<script>window.__xssFired = true;</script>")
    ).toBeInTheDocument();

    // No <script> tag was ever inserted into the DOM, and the
    // payload never executed
    expect(document.querySelectorAll("script").length).toBe(0);
    expect(window.__xssFired).toBe(false);
  });
});
