import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../services/api';

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      organization: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const response = await api.post('/auth/login', { email, password });
          const { user, organization, token } = response.data.data;
          set({ user, organization, token, isAuthenticated: true, isLoading: false });
          return user;
        } catch (error) {
          set({ 
            error: error.response?.data?.message || 'Login failed', 
            isLoading: false 
          });
          return false;
        }
      },

      register: async (orgName, name, email, password, plan = 'trial') => {
        set({ isLoading: true, error: null });
        try {
          await api.post('/auth/register', { 
            orgName, 
            name, 
            email, 
            password,
            subscriptionPlan: plan 
          });
          set({ isLoading: false });
          return true; // Success but not authenticated yet (needs verification)
        } catch (error) {
          set({ 
            error: error.response?.data?.message || 'Registration failed', 
            isLoading: false 
          });
          return false;
        }
      },

      logout: () => {
        set({ user: null, organization: null, token: null, isAuthenticated: false });
      },

      fetchMe: async () => {
        try {
          const response = await api.get('/auth/me');
          const { user, organization } = response.data.data;
          set({ user, organization, isAuthenticated: true });
          return true;
        } catch (error) {
          set({ isAuthenticated: false, user: null, organization: null });
          return false;
        }
      },

      clearError: () => set({ error: null })
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, organization: state.organization, token: state.token, isAuthenticated: state.isAuthenticated }),
    }
  )
);
