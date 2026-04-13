import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Login
      login: async (credentials) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authAPI.login(credentials);
          const { token, user } = response.data.data;
          
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(user));
          
          set({ user, isAuthenticated: true, isLoading: false });
          toast.success('Welcome back!');
          return { success: true };
        } catch (error) {
          set({ isLoading: false, error: error.message });
          toast.error(error.message || 'Login failed');
          return { success: false, error: error.message };
        }
      },

      // Logout
      logout: async () => {
        try {
          await authAPI.logout();
        } catch (error) {
          console.error('Logout error:', error);
        }
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        set({ user: null, isAuthenticated: false, error: null });
        toast.success('Logged out successfully');
      },

      // Fetch current user
      fetchUser: async () => {
        const token = localStorage.getItem('token');
        if (!token) return;

        set({ isLoading: true });
        try {
          const response = await authAPI.getMe();
          const { user } = response.data.data;
          localStorage.setItem('user', JSON.stringify(user));
          set({ user, isAuthenticated: true, isLoading: false });
        } catch (error) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          set({ user: null, isAuthenticated: false, isLoading: false });
        }
      },

      // Update profile
      updateProfile: async (data) => {
        set({ isLoading: true });
        try {
          const response = await authAPI.updateProfile(data);
          const { user } = response.data.data;
          localStorage.setItem('user', JSON.stringify(user));
          set({ user, isLoading: false });
          toast.success('Profile updated successfully');
          return { success: true };
        } catch (error) {
          set({ isLoading: false, error: error.message });
          toast.error(error.message || 'Failed to update profile');
          return { success: false, error: error.message };
        }
      },

      // Update password
      updatePassword: async (data) => {
        set({ isLoading: true });
        try {
          await authAPI.updatePassword(data);
          set({ isLoading: false });
          toast.success('Password updated successfully');
          return { success: true };
        } catch (error) {
          set({ isLoading: false, error: error.message });
          toast.error(error.message || 'Failed to update password');
          return { success: false, error: error.message };
        }
      },

      // Check if user is admin
      isAdmin: () => {
        const { user } = get();
        return user?.role === 'admin';
      },

      // Initialize auth state from storage
      initializeAuth: () => {
        const token = localStorage.getItem('token');
        const userStr = localStorage.getItem('user');
        
        if (token && userStr) {
          try {
            const user = JSON.parse(userStr);
            set({ user, isAuthenticated: true });
            return true;
          } catch {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            return false;
          }
        }
        return false;
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);
