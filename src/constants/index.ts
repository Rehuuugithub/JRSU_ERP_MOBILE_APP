/**
 * Application Constants
 */

export const APP_NAME = 'JRSU Student Portal';

export const API_BASE_URL = 'https://api.jrsu.ac.in/v1/student';

export const STORAGE_KEYS = {
  AUTH_TOKEN: '@jrsu_token',
  AUTH_USER: '@jrsu_user',
  THEME_PREFERENCE: '@jrsu_theme',
} as const;

export const ATTENDANCE_THRESHOLD = 75;

export const FILE_SIZE_LIMIT_MB = 10;
