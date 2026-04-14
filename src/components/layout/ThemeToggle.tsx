'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-8 h-8 pointer-events-none" />; // Placeholder to prevent layout shift
  }

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="p-2 text-stone-500 dark:text-stone-400 hover:text-amber-400 dark:hover:text-amber-300 transition-colors duration-300 group rounded-md"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun size={20} className="group-hover:rotate-45 transition-transform duration-500" />
      ) : (
        <Moon size={20} className="group-hover:-rotate-12 transition-transform duration-500" />
      )}
    </button>
  );
}
