import { useCallback } from 'react';

/**
 * Each rule inspects the student's raw input and, if it matches a known
 * beginner mistake, returns a message that names the *specific* thing they
 * wrote — never a generic "try again". New rules can be added here without
 * touching any exercise component.
 */
const RULES = [
  {
    id: 'string-in-int',
    test: (code) => /\bint\s+\w+\s*=\s*"[^"]*"/.test(code),
    message: (code) => {
      const [, name, value] = code.match(/\bint\s+(\w+)\s*=\s*"([^"]*)"/) || [];
      return `You declared "${name}" as an int, but "${value}" is text. Use a whole number, or change the type to String.`;
    },
  },
  {
    id: 'string-in-double',
    test: (code) => /\bdouble\s+\w+\s*=\s*"[^"]*"/.test(code),
    message: (code) => {
      const [, name, value] = code.match(/\bdouble\s+(\w+)\s*=\s*"([^"]*)"/) || [];
      return `"${name}" is a double, but "${value}" is in quotes, which makes it text. Drop the quotes and use a decimal number.`;
    },
  },
  {
    id: 'boolean-quoted',
    test: (code) => /\bboolean\s+\w+\s*=\s*"(true|false)"/.test(code),
    message: (code) => {
      const [, name, value] = code.match(/\bboolean\s+(\w+)\s*=\s*"(true|false)"/) || [];
      return `"${name}" is a boolean, but "${value}" in quotes is text, not the keyword ${value}. Remove the quotes.`;
    },
  },
  {
    id: 'char-too-long',
    test: (code) => /\bchar\s+\w+\s*=\s*'[^']{2,}'/.test(code),
    message: () => 'A char can only hold a single character — this one has more than one inside the quotes.',
  },
  {
    id: 'assignment-in-condition',
    test: (code) => /\bif\s*\([^()]*[^=!<>]=[^=][^()]*\)/.test(code),
    message: () => 'Inside that if-condition, = assigns a value. Did you mean == to compare two values instead?',
  },
  {
    id: 'missing-semicolon',
    test: (code) => {
      const line = code.trim();
      if (!line || line.endsWith('{') || line.endsWith('}') || line.endsWith(';')) return false;
      return /[a-zA-Z0-9_)\]"']\s*$/.test(line);
    },
    message: () => "This line is missing a semicolon at the end — Java statements need one.",
  },
];

const GENERIC_HINTS = [
  "Check that every variable's declared type matches the value you're giving it.",
  'Read the line back to yourself word by word — Java is strict about matching types exactly.',
  'Compare this line against the working example earlier in the lesson.',
];

export function useHintEngine() {
  /**
   * @param {string} studentInput - the current text/code the student has typed
   * @param {{ fallbackHint?: string }} exerciseContext - author-written hint
   *   to prefer over the generic pool when no specific rule fires
   */
  const getHint = useCallback((studentInput = '', exerciseContext = {}) => {
    for (const rule of RULES) {
      if (rule.test(studentInput)) {
        return { source: 'specific', message: rule.message(studentInput) };
      }
    }
    if (exerciseContext.fallbackHint) {
      return { source: 'authored', message: exerciseContext.fallbackHint };
    }
    const message = GENERIC_HINTS[Math.floor(Math.random() * GENERIC_HINTS.length)];
    return { source: 'generic', message };
  }, []);

  return { getHint };
}
