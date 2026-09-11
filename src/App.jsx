import { useState } from 'react';
import { ThemeProvider } from './hooks/useTheme';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { useStudentProgress } from './hooks/useStudentProgress';
import LoginPage from './pages/auth/LoginPage';
import StudentDashboard from './pages/StudentDashboard';
import LecturerDashboard from './pages/LecturerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ExerciseEngine from './components/exercises/ExerciseEngine';
import './index.css';

/**
 * Progress state lives here so both the dashboard (reads XP/unlocks) and
 * the ExerciseEngine (writes completions) share the same source of truth.
 * Finishing exercises instantly updates XP, progress bars, and world
 * unlock state — no refresh needed.
 *
 * Progress is keyed by username so each account has its own persistent
 * save. New students start at level 1 with no completions. On refresh or
 * next login the student picks up exactly where they left off.
 */
function StudentExperience({ user, onLogout }) {
  const progress = useStudentProgress(user.username);
  const [activeWorld, setActiveWorld] = useState(null);

  return (
    <>
      <StudentDashboard
        progress={progress}
        onPlayWorld={setActiveWorld}
        onLogout={onLogout}
      />

      {activeWorld && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <ExerciseEngine
            exercises={activeWorld.exercises}
            alreadyCompletedIds={progress.completedIds}
            onComplete={({ completedIds }) => progress.completeExercises(completedIds)}
            onClose={() => setActiveWorld(null)}
          />
        </div>
      )}
    </>
  );
}

function AuthenticatedApp() {
  const { user, logout } = useAuth();
  if (user.role === 'lecturer') return <LecturerDashboard onLogout={logout} />;
  if (user.role === 'admin')    return <AdminDashboard onLogout={logout} />;
  return <StudentExperience user={user} onLogout={logout} />;
}

function Gate() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <AuthenticatedApp /> : <LoginPage />;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Gate />
      </AuthProvider>
    </ThemeProvider>
  );
}
