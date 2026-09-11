import { createContext, useContext, useState, useCallback } from 'react';
import { mockUsers } from '../data/mockData';

const AuthContext = createContext(null);

const SIMULATED_LATENCY_MS = 500;

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  /**
   * Single entry point for every account type. The backend contract is:
   * send username/password, get back a user record that already carries
   * its role — the frontend never presents a role choice.
   */
  const login = useCallback((username, password) => {
    setIsAuthenticating(true);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const match = mockUsers.find(
          (u) => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password
        );
        setIsAuthenticating(false);
        if (match) {
          const { password: _pw, ...safeUser } = match;
          setUser(safeUser);
          resolve(safeUser);
        } else {
          reject(new Error('That username and password combination doesn\u2019t match an account.'));
        }
      }, SIMULATED_LATENCY_MS);
    });
  }, []);

  const logout = useCallback(() => setUser(null), []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isAuthenticating, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an <AuthProvider>');
  return ctx;
}