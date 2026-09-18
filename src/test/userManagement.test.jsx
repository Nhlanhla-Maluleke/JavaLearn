/**
 * Backlog Item 1 — User Interface & Management (Core 12 Test Cases)
 * Covers core authentication, login UI, admin modal, XSS safety, and session state.
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AuthProvider, useAuth } from '../hooks/useAuth.jsx';
import LoginPage from '../pages/auth/LoginPage.jsx';
import CreateUserModal from '../components/admin/CreateUserModal.jsx';

function Wrapper({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}

function AuthConsumer() {
  const { user, isAuthenticated, login, logout } = useAuth();
  return (
    <div>
      <span data-testid="is-authenticated">{String(isAuthenticated)}</span>
      <span data-testid="user-name">{user?.name ?? ''}</span>
      <span data-testid="user-role">{user?.role ?? ''}</span>
      <span data-testid="has-password">{user?.password !== undefined ? 'yes' : 'no'}</span>
      <button data-testid="login-student"   onClick={() => login('student1',   'student123')} />
      <button data-testid="login-lecturer"  onClick={() => login('prof_java',  'lecturer123')} />
      <button data-testid="login-admin"     onClick={() => login('admin_sys',  'admin123')} />
      <button data-testid="login-bad-pass"  onClick={() => login('student1',   'wrongpass').catch(() => {})} />
      <button data-testid="login-uppercase" onClick={() => login('STUDENT1',  'student123')} />
      <button data-testid="logout"          onClick={logout} />
    </div>
  );
}

// 1. Core Happy Path Authentication - Student
describe('Test case 1: valid student login', () => {
  it('resolves with the student user object', async () => {
    render(<Wrapper><AuthConsumer /></Wrapper>);
    await act(async () => { fireEvent.click(screen.getByTestId('login-student')); });
    await waitFor(() => expect(screen.getByTestId('is-authenticated').textContent).toBe('true'));
    expect(screen.getByTestId('user-role').textContent).toBe('student');
    expect(screen.getByTestId('user-name').textContent).toBe('Nhlanhla M.');
  });
});

// 2. Core Happy Path Authentication - Lecturer
describe('Test case 2: valid lecturer login', () => {
  it('resolves with the lecturer user object', async () => {
    render(<Wrapper><AuthConsumer /></Wrapper>);
    await act(async () => { fireEvent.click(screen.getByTestId('login-lecturer')); });
    await waitFor(() => expect(screen.getByTestId('is-authenticated').textContent).toBe('true'));
    expect(screen.getByTestId('user-role').textContent).toBe('lecturer');
  });
});

// 3. Core Happy Path Authentication - Admin
describe('Test case 3: valid admin login', () => {
  it('resolves with the admin user object', async () => {
    render(<Wrapper><AuthConsumer /></Wrapper>);
    await act(async () => { fireEvent.click(screen.getByTestId('login-admin')); });
    await waitFor(() => expect(screen.getByTestId('is-authenticated').textContent).toBe('true'));
    expect(screen.getByTestId('user-role').textContent).toBe('admin');
  });
});

// 4. Authentication Failure Handling
describe('Test case 4: wrong password', () => {
  it('rejects and does not authenticate', async () => {
    render(<Wrapper><AuthConsumer /></Wrapper>);
    await act(async () => { fireEvent.click(screen.getByTestId('login-bad-pass')); });
    await new Promise((r) => setTimeout(r, 600));
    expect(screen.getByTestId('is-authenticated').textContent).toBe('false');
  });
});

// 5. Normalized User Input Matching
describe('Test case 5: case-insensitive username', () => {
  it('authenticates when username is uppercased', async () => {
    render(<Wrapper><AuthConsumer /></Wrapper>);
    await act(async () => { fireEvent.click(screen.getByTestId('login-uppercase')); });
    await waitFor(() => expect(screen.getByTestId('is-authenticated').textContent).toBe('true'));
    expect(screen.getByTestId('user-role').textContent).toBe('student');
  });
});

// 6. Sensitive Data Sanitization
describe('Test case 6: password not exposed', () => {
  it('does not include password in the resolved user object', async () => {
    render(<Wrapper><AuthConsumer /></Wrapper>);
    await act(async () => { fireEvent.click(screen.getByTestId('login-student')); });
    await waitFor(() => expect(screen.getByTestId('is-authenticated').textContent).toBe('true'));
    expect(screen.getByTestId('has-password').textContent).toBe('no');
  });
});

// 7. Login UI Error Feedback
describe('Test case 7: login page error message', () => {
  it('shows an error message on failed login', async () => {
    const user = userEvent.setup();
    const { container } = render(<Wrapper><LoginPage /></Wrapper>);
    await user.type(container.querySelector('#username'), 'wronguser');
    await user.type(container.querySelector('#password'), 'wrongpass');
    await user.click(screen.getByRole('button', { name: /sign in/i }));
    await waitFor(() =>
      expect(screen.getByText(/doesn't match|combination/i)).toBeInTheDocument()
    );
  });
});

// 8. UI Input Interactivity
describe('Test case 8: password visibility toggle', () => {
  it('hides password by default and reveals it when toggle is clicked', async () => {
    const user = userEvent.setup();
    const { container } = render(<Wrapper><LoginPage /></Wrapper>);
    const pwInput = container.querySelector('#password');
    expect(pwInput).toHaveAttribute('type', 'password');
    const toggle = screen.getByRole('button', { name: /show password/i });
    await user.click(toggle);
    expect(pwInput).toHaveAttribute('type', 'text');
  });
});

// 9. Form Submission & Payload Validation
describe('Test case 9: create user calls onCreate with correct payload', () => {
  it('fires onCreate with name, username, role and status', async () => {
    const onCreate = vi.fn();
    const onClose  = vi.fn();
    const user = userEvent.setup();
    render(<CreateUserModal onCreate={onCreate} onClose={onClose} />);
    const textboxes = screen.getAllByRole('textbox');
    await user.type(textboxes[0], 'Test Student');
    await user.type(textboxes[1], 'teststudent');
    const pwInput = screen.getByPlaceholderText(/Temporary password/i);
    await user.type(pwInput, 'pass1234');
    await user.click(screen.getByRole('button', { name: /create .* account/i }));
    expect(onCreate).toHaveBeenCalledOnce();
    const payload = onCreate.mock.calls[0][0];
    expect(payload.name).toBe('Test Student');
    expect(payload.username).toBe('teststudent');
    expect(payload.status).toBe('active');
    expect(typeof payload.role).toBe('string');
  });
});

// 10. Output Escaping / Security
describe('Test case 10: XSS guard via React interpolation', () => {
  it('renders malicious username as escaped plain text, not live HTML', () => {
    const xssPayload = '<script>alert("xss")</script>';
    render(<div><span data-testid="safe">{xssPayload}</span></div>);
    const el = screen.getByTestId('safe');
    expect(el.textContent).toBe(xssPayload);
    expect(el.innerHTML).not.toContain('<script>');
    expect(el.innerHTML).toContain('&lt;script&gt;');
  });
});

// 11. Session Destruction
describe('Test case 11: logout clears user', () => {
  it('sets isAuthenticated to false and clears the user name', async () => {
    render(<Wrapper><AuthConsumer /></Wrapper>);
    await act(async () => { fireEvent.click(screen.getByTestId('login-student')); });
    await waitFor(() => expect(screen.getByTestId('is-authenticated').textContent).toBe('true'));
    await act(async () => { fireEvent.click(screen.getByTestId('logout')); });
    expect(screen.getByTestId('is-authenticated').textContent).toBe('false');
    expect(screen.getByTestId('user-name').textContent).toBe('');
  });
});

// 12. Provider Boundary Enforcement
describe('Test case 12: useAuth outside AuthProvider throws', () => {
  it('throws an informative error when used without a provider', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    function BadConsumer() { useAuth(); return null; }
    expect(() => render(<BadConsumer />)).toThrow('useAuth must be used within an <AuthProvider>');
    consoleError.mockRestore();
  });
});