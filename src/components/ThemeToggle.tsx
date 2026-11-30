import React, { useEffect, useState } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';

export type Theme = 'system' | 'light' | 'dark';

export const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('soup_theme') as Theme;
    return saved || 'system';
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
    localStorage.setItem('soup_theme', theme);

    const listener = () => {
      if (theme === 'system') applyTheme();
    };

    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, [theme]);

  return (
    <div className="flex items-center gap-1.5 bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl p-1 shadow-2xs">
      <span className="text-[11px] font-mono text-stone-600 dark:text-stone-400 px-2 font-medium hidden sm:inline">
        Appearance:
      </span>

      <button
        type="button"
        onClick={() => setTheme('light')}
        title="Light theme"
        aria-label="Set light theme"
        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
          theme === 'light'
            ? 'bg-white text-stone-950 shadow-xs dark:bg-stone-800 dark:text-white font-semibold'
            : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
        }`}
      >
        <Sun className="w-3.5 h-3.5 text-amber-500" />
        <span className="text-[11px]">Light</span>
      </button>

      <button
        type="button"
        onClick={() => setTheme('dark')}
        title="Dark theme"
        aria-label="Set dark theme"
        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
          theme === 'dark'
            ? 'bg-white text-stone-950 shadow-xs dark:bg-stone-800 dark:text-white font-semibold'
            : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
        }`}
      >
        <Moon className="w-3.5 h-3.5 text-indigo-400" />
        <span className="text-[11px]">Dark</span>
      </button>

      <button
        type="button"
        onClick={() => setTheme('system')}
        title="Follow system appearance setting"
        aria-label="Follow system appearance"
        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
          theme === 'system'
            ? 'bg-white text-stone-950 shadow-xs dark:bg-stone-800 dark:text-white font-semibold'
            : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
        }`}
      >
        <Monitor className="w-3.5 h-3.5 text-stone-500" />
        <span className="text-[11px]">Auto</span>
      </button>
    </div>
  );
};
