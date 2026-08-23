// This file runs once before the test suite starts.
// It registers the extra "jest-dom" matchers (toBeInTheDocument, toBeDisabled,
// toHaveClass, etc.) onto Vitest's `expect`, so the assertions in App.test.jsx
// read naturally instead of having to manually check DOM properties.
import "@testing-library/jest-dom";
