/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // JavaLearn toggles the `.dark` class on <html>; see hooks/useTheme.js
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        // Used only where the content itself is code (exercise engine, snippets)
        code: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        xl: '14px',
        '2xl': '16px',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 0 0 var(--accent-blue-glow)' },
          '50%': { boxShadow: '0 0 18px 2px var(--accent-blue-glow)' },
        },
        'rise-in': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'glow-pulse': 'glow-pulse 2.2s ease-in-out infinite',
        'rise-in': 'rise-in 0.25s ease-out',
      },
    },
  },
  plugins: [],
};
