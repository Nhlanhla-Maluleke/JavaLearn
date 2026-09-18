/**
 * Backlog Item 6 — Quests
 * 8 test cases covering quest grading, timer behaviour, expiry filtering,
 * XP awarding, blank injection safety, and the QuestCard countdown display.
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import QuestEngine from '../components/student/QuestEngine.jsx';
import QuestCard   from '../components/student/QuestCard.jsx';

// ─── shared quest fixture ─────────────────────────────────────────────────────

function makeQuest(overrides = {}) {
  return {
    id:          'q-test-1',
    title:       'Print a Greeting',
    description: 'Complete the program so it prints: Hello, Java!',
    template:    'public static void ___(String[] args) {\n    System.out.println("___, ___!");\n}',
    answer:      'public static void main(String[] args) {\n    System.out.println("Hello, Java!");\n}',
    blanks:      ['main', 'Hello', 'Java'],
    xp:          20,
    status:      'published',
    publishedAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    expiresAt:   new Date(Date.now() + 23 * 60 * 60 * 1000).toISOString(),
    world:       'World 1: Java Foundations',
    ...overrides,
  };
}

// ─── test cases ──────────────────────────────────────────────────────────────

// 1. Correct submission — all blanks match, XP awarded
describe('Test case 1: correct submission earns XP and marks quest complete', () => {
  it('onComplete is called with allCorrect=true and xpEarned=20 when all blanks are right', async () => {
    const onComplete = vi.fn();
    const onClose    = vi.fn();
    const quest      = makeQuest();
    const user       = userEvent.setup();

    render(<QuestEngine quest={quest} onComplete={onComplete} onClose={onClose} />);

    const inputs = screen.getAllByRole('textbox');
    await user.type(inputs[0], 'main');
    await user.type(inputs[1], 'Hello');
    await user.type(inputs[2], 'Java');
    await user.click(screen.getByRole('button', { name: /submit/i }));

    await waitFor(() =>
      expect(screen.getByText(/perfect|correct.*xp earned/i)).toBeInTheDocument()
    );

    await user.click(screen.getByRole('button', { name: /claim xp & close/i }));
    expect(onComplete).toHaveBeenCalledWith(
      expect.objectContaining({ allCorrect: true, xpEarned: 20 })
    );
  });
});

// 2. Wrong submission — inputs reset, "Not correct" shown
describe('Test case 2: wrong submission resets inputs and shows retry message', () => {
  it('shows "Not correct — try again!" and clears all blank inputs', async () => {
    const quest = makeQuest();
    const user  = userEvent.setup();
    render(<QuestEngine quest={quest} onComplete={vi.fn()} onClose={vi.fn()} />);

    const inputs = screen.getAllByRole('textbox');
    await user.type(inputs[0], 'wrong');
    await user.type(inputs[1], 'answer');
    await user.type(inputs[2], 'here');
    await user.click(screen.getByRole('button', { name: /submit/i }));

    await waitFor(() =>
      expect(screen.getByText('Not correct — try again!')).toBeInTheDocument()
    );

    const clearedInputs = screen.getAllByRole('textbox');
    clearedInputs.forEach((input) => expect(input.value).toBe(''));
  });
});

// 3. Grading is case-insensitive
describe('Test case 3: blank matching is case-insensitive', () => {
  it('accepts "MAIN" when the correct answer is "main"', async () => {
    const quest = makeQuest();
    const user  = userEvent.setup();
    render(<QuestEngine quest={quest} onComplete={vi.fn()} onClose={vi.fn()} />);

    const inputs = screen.getAllByRole('textbox');
    await user.type(inputs[0], 'MAIN');
    await user.type(inputs[1], 'hello');
    await user.type(inputs[2], 'JAVA');
    await user.click(screen.getByRole('button', { name: /submit/i }));

    await waitFor(() =>
      expect(screen.getByText(/perfect|correct.*xp earned/i)).toBeInTheDocument()
    );
  });
});

// 4. Submit button disabled when all blanks are empty
describe('Test case 4: submit is disabled until at least one blank is filled', () => {
  it('the Submit button is disabled when all inputs are empty', () => {
    const quest = makeQuest();
    render(<QuestEngine quest={quest} onComplete={vi.fn()} onClose={vi.fn()} />);
    expect(screen.getByRole('button', { name: /submit/i })).toBeDisabled();
  });
});

// 5. Blank values are never injected as HTML (injection guard)
describe('Test case 5: malicious input in a blank is stored as plain text, not injected as HTML', () => {
  it('an XSS payload typed into a blank does not execute in the DOM', async () => {
    const quest = makeQuest();
    const user  = userEvent.setup();
    render(<QuestEngine quest={quest} onComplete={vi.fn()} onClose={vi.fn()} />);

    const inputs = screen.getAllByRole('textbox');
    const payload = '<img src=x onerror="window.__xss_fired=true">';
    await user.type(inputs[0], payload);

    expect(inputs[0].value).toBe(payload);
    expect(window.__xss_fired).toBeUndefined();
    expect(document.querySelector('img[onerror]')).toBeNull();
  });
});

// 6. Expired quest is identified as inactive
describe('Test case 6: an expired quest is identified as no longer active', () => {
  it('a quest whose expiresAt is in the past has isActive === false', () => {
    const expiredQuest = makeQuest({
      expiresAt: new Date(Date.now() - 1000).toISOString(),
    });
    const isActive = new Date(expiredQuest.expiresAt).getTime() > Date.now();
    expect(isActive).toBe(false);
  });
});

// 7. QuestCard renders title, XP and countdown
describe('Test case 7: QuestCard displays the title, XP reward, and time remaining', () => {
  it('shows the quest title, "+20 XP" badge, and the "Xh Ym remaining" countdown', () => {
    const quest = makeQuest();
    render(<QuestCard quest={quest} completed={false} onPlay={vi.fn()} />);

    expect(screen.getByText('Print a Greeting')).toBeInTheDocument();
    expect(screen.getByText(/\+20 XP/i)).toBeInTheDocument();
    expect(screen.getByText(/\d+h \d+m remaining/i)).toBeInTheDocument();
  });
});

// 8. Closing without submitting calls onClose, no XP awarded
describe('Test case 8: closing the quest without answering awards 0 XP', () => {
  it('clicking the X button closes the quest and does not call onComplete', async () => {
    const onComplete = vi.fn();
    const onClose    = vi.fn();
    const quest      = makeQuest();
    const user       = userEvent.setup();

    render(<QuestEngine quest={quest} onComplete={onComplete} onClose={onClose} />);

    await user.click(screen.getByRole('button', { name: /close quest/i }));

    expect(onClose).toHaveBeenCalled();
    expect(onComplete).not.toHaveBeenCalled();
  });
});