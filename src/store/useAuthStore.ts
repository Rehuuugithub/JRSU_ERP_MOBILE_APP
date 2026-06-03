/**
 * Auth Store — Zustand
 *
 * Manages JWT token, authenticated user, and login/logout flows.
 * Uses AsyncStorage for session persistence.
 */

import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { mockStudent } from '../api/mockData';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  course: string;
  semester: number;
  batch: string;
  bloodGroup: string;
  dob: string;
  profileImageUrl: string;
}

interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  login: (token: string, user: User) => Promise<void>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
  setLoading: (loading: boolean) => void;
}

const AUTH_TOKEN_KEY = '@student_erp_token';
const AUTH_USER_KEY = '@student_erp_user';

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isAuthenticated: false,
  isLoading: true,

  login: async (token: string, user: User) => {
    await AsyncStorage.setItem(AUTH_TOKEN_KEY, token);
    await AsyncStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
    set({ token, user, isAuthenticated: true, isLoading: false });
  },

  logout: async () => {
    await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
    await AsyncStorage.removeItem(AUTH_USER_KEY);
    set({ token: null, user: null, isAuthenticated: false, isLoading: false });
  },

  restoreSession: async () => {
    try {
      const token = await AsyncStorage.getItem(AUTH_TOKEN_KEY);
      const userJson = await AsyncStorage.getItem(AUTH_USER_KEY);
      if (token && userJson) {
        const parsedUser = JSON.parse(userJson);
        if (parsedUser.id === mockStudent.id) {
          Object.assign(parsedUser, mockStudent);
        }
        set({
          token,
          user: parsedUser,
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        set({ isLoading: false });
      }
    } catch {
      set({ isLoading: false });
    }
  },

  setLoading: (loading: boolean) => set({ isLoading: loading }),
}));
