import React, { useEffect, useState } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';

export type Theme = 'system' | 'light' | 'dark';

export const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('soup_theme') as Theme;
      if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'system';
  });

  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const isDark =
        theme === 'dark' || (theme === 'system' && mediaQuery.matches);
      if (isDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    };

    applyTheme();
    try {
      localStorage.setItem('soup_theme', theme);
    } catch {
      // Ignore storage access errors
    }

    const listener = () => {
      if (theme === 'system') applyTheme();
    };

    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, [theme]);

  return (
    <div
      role="group"
      aria-label="Appearance theme"
      className="flex items-center gap-0.5 sm:gap-1 bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl p-0.5 sm:p-1 shadow-2xs shrink-0"
    >
      <span className="text-[11px] font-mono text-stone-600 dark:text-stone-400 px-2 font-medium hidden lg:inline">
        Appearance:
      </span>

      <button
        type="button"
        onClick={() => setTheme('light')}
        title="Light theme"
        aria-label="Set light theme"
        aria-pressed={theme === 'light'}
        className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
          theme === 'light'
            ? 'bg-white text-stone-950 shadow-xs dark:bg-stone-800 dark:text-white font-semibold'
            : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
        }`}
      >
        <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" />
        <span className="text-[11px]">Light</span>
      </button>

      <button
        type="button"
        onClick={() => setTheme('dark')}
        title="Dark theme"
        aria-label="Set dark theme"
        aria-pressed={theme === 'dark'}
        className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
          theme === 'dark'
            ? 'bg-white text-stone-950 shadow-xs dark:bg-stone-800 dark:text-white font-semibold'
            : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
        }`}
      >
        <Moon className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
        <span className="text-[11px]">Dark</span>
      </button>

      <button
        type="button"
        onClick={() => setTheme('system')}
        title="Follow system appearance setting"
        aria-label="Follow system appearance"
        aria-pressed={theme === 'system'}
        className={`flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
          theme === 'system'
            ? 'bg-white text-stone-950 shadow-xs dark:bg-stone-800 dark:text-white font-semibold'
            : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
        }`}
      >
        <Monitor className="w-3.5 h-3.5 text-stone-500 shrink-0" />
        <span className="text-[11px]">Auto</span>
      </button>
    </div>
  );
};
