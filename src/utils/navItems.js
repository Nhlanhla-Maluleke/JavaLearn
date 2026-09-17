import { Home, Trophy, Map, LayoutDashboard, Library, Users, ShieldCheck, Settings, Swords, Star } from 'lucide-react';

export const STUDENT_NAV_ITEMS = [
  { key: 'leaderboard',  label: 'Leaderboard',  icon: Trophy  },
  { key: 'home',         label: 'Home',         icon: Home    },
  { key: 'worlds',       label: 'Worlds',       icon: Map     },
  { key: 'quests',       label: 'Quests',       icon: Swords  },
  { key: 'achievements', label: 'Achievements', icon: Star    },
];

export const LECTURER_NAV_ITEMS = [
  { key: 'home',     label: 'Command Center',  icon: LayoutDashboard },
  { key: 'students', label: 'Class Progress',  icon: Users           },
  { key: 'content',  label: 'Content Library', icon: Library         },
];

export const ADMIN_NAV_ITEMS = [
  { key: 'home',     label: 'System Overview', icon: ShieldCheck },
  { key: 'users',    label: 'Users',           icon: Users       },
  { key: 'settings', label: 'Settings',        icon: Settings    },
];