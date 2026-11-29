import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,

      // Set auth state after login/register
      setAuth: (token, user) =>
        set({ token, user, isAuthenticated: true }),

      // Update user data (e.g., after wishlist toggle)
      updateUser: (user) => set({ user }),

      // Clear auth state on logout
      logout: () =>
        set({ token: null, user: null, isAuthenticated: false }),
    }),
    {
      name: 'solemate-auth', // localStorage key
    }
  )
);

export default useAuthStore;
