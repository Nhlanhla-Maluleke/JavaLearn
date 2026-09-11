import { Home, Trophy, User, Map, LayoutDashboard, Library, Users, ShieldCheck, Settings } from 'lucide-react';

export const STUDENT_NAV_ITEMS = [
  { key: 'home', label: 'Home', icon: Home },
  { key: 'worlds', label: 'Worlds', icon: Map },
  { key: 'leaderboard', label: 'Leaderboard', icon: Trophy },
];

export const LECTURER_NAV_ITEMS = [
  { key: 'home',     label: 'Command Center',  icon: LayoutDashboard },
  { key: 'students', label: 'Class Progress',  icon: Users },
  { key: 'content',  label: 'Content Library', icon: Library },
];

export const ADMIN_NAV_ITEMS = [
  { key: 'home', label: 'System Overview', icon: ShieldCheck },
  { key: 'users', label: 'Users', icon: Users },
  { key: 'settings', label: 'Settings', icon: Settings },
];