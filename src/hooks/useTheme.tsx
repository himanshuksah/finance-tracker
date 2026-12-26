import { useState, useEffect, useCallback } from 'react';

type Theme = 'light' | 'dark';

const getInitialTheme = (): Theme => {
  if (typeof window === 'undefined') return 'light';
  
  const stored = localStorage.getItem('theme') as Theme;
  if (stored === 'light' || stored === 'dark') return stored;
  
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  // Apply theme on mount and whenever theme changes
  useEffect(() => {
    const root = window.document.documentElement;
    console.log('[useTheme] Applying theme:', theme);
    console.log('[useTheme] Current classes:', root.classList.toString());
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
    console.log('[useTheme] After applying:', root.classList.toString());
  }, [theme]);

  const toggleTheme = useCallback(() => {
    console.log('[useTheme] toggleTheme called, current theme:', theme);
    setTheme(prev => {
      const newTheme = prev === 'light' ? 'dark' : 'light';
      console.log('[useTheme] Changing from', prev, 'to', newTheme);
      return newTheme;
    });
  }, [theme]);

  return { theme, setTheme, toggleTheme };
};
