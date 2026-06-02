/**
 * Color System — Design Tokens
 *
 * Enterprise-grade color palette for the Student ERP mobile app.
 * Supports Light and Dark modes. All values sourced from
 * docs/09_UI_UX/Color_System.md and Design_Tokens.json.
 */

export const palette = {
  // JRSU Deep Navy Blue
  primary: {
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#1E293B',
    600: '#1e293b',
    700: '#0F172A',
    800: '#0B1E40',
    900: '#020617',
  },
  // JRSU Gold Accent
  secondary: {
    100: '#FEF08A',
    500: '#EAB308',
    900: '#713F12',
  },

  // Semantic
  success: {
    100: '#D1FAE5',
    500: '#10B981',
    700: '#047857',
  },
  warning: {
    100: '#FEF3C7',
    500: '#F59E0B',
    700: '#B45309',
  },
  error: {
    100: '#FEE2E2',
    500: '#EF4444',
    700: '#B91C1C',
  },
  info: {
    100: '#E0F2FE',
    500: '#0EA5E9',
    700: '#0369A1',
  },

  // Neutrals
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },

  white: '#FFFFFF',
  black: '#000000',
} as const;

export interface AppTheme {
  background: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textDisabled: string;
  primary: string;
  primaryLight: string;
  statusBar: 'dark-content' | 'light-content';
}

export const lightTheme: AppTheme = {
  background: palette.gray[50],
  surface: palette.white,
  surfaceElevated: palette.white,
  border: palette.gray[200],
  textPrimary: palette.gray[900],
  textSecondary: palette.gray[500],
  textDisabled: palette.gray[400],
  primary: palette.primary[500],
  primaryLight: palette.primary[100],
  statusBar: 'dark-content',
};

export const darkTheme: AppTheme = {
  background: palette.gray[900],
  surface: palette.gray[800],
  surfaceElevated: palette.gray[700],
  border: palette.gray[600],
  textPrimary: palette.gray[50],
  textSecondary: palette.gray[400],
  textDisabled: palette.gray[500],
  primary: palette.primary[400],
  primaryLight: palette.primary[900],
  statusBar: 'light-content',
};
