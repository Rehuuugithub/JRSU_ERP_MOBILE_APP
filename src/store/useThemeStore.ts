/**
 * Theme Store — Zustand
 *
 * Manages Light/Dark mode preference.
 */

import { create } from 'zustand';
import { lightTheme, darkTheme, AppTheme } from '../theme';

interface ThemeState {
  isDark: boolean;
  theme: AppTheme;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  isDark: false,
  theme: lightTheme,

  toggleTheme: () => {
    const nextDark = !get().isDark;
    set({
      isDark: nextDark,
      theme: nextDark ? darkTheme : lightTheme,
    });
  },
}));
