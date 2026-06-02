/**
 * Spacing System — Design Tokens
 *
 * Strict 4px grid. Based on docs/09_UI_UX/Spacing_System.md.
 */

export const spacing = {
  /** 4px — micro spacing */
  xs: 4,
  /** 8px — small spacing, icon-text gaps */
  sm: 8,
  /** 12px — tight padding */
  md: 12,
  /** 16px — standard padding / margin (base unit) */
  base: 16,
  /** 20px — comfortable padding */
  lg: 20,
  /** 24px — large padding, section breaks */
  xl: 24,
  /** 32px — extra-large, major section breaks */
  '2xl': 32,
  /** 48px — huge, screen-edge top margins */
  '3xl': 48,
} as const;

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
} as const;

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 6,
  },
} as const;
