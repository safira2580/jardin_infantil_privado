// SEMANA 8: estado de autenticación con Zustand.
//  - persist + partialize: en AsyncStorage solo se guardan user e isAuthenticated.
//  - Los TOKENS no pasan por aquí: están en SecureStore (ver tokenService).
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { setOnSessionExpired } from '../services/authClient';
import * as authService from '../services/authService';
import { clearTokens, getAccessToken, getRefreshToken, saveTokens } from '../services/tokenService';
import type { AuthResponse, AuthUser, LoginCredentials, RegisterData } from '../types/auth';
import { mensajeErrorAuth } from '../utils/authErrors';

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  login: (credenciales: LoginCredentials) => Promise<void>;
  register: (datos: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  refreshTokens: () => Promise<void>;
  clearError: () => void;
}

const usuarioDe = (r: AuthResponse): AuthUser => ({
  id: r.id,
  username: r.username,
  email: r.email,
  firstName: r.firstName,
  lastName: r.lastName,
  image: r.image,
});

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (credenciales) => {
        set({ isLoading: true, error: null });
        try {
          const respuesta = await authService.login(credenciales);
          await saveTokens({ accessToken: respuesta.accessToken, refreshToken: respuesta.refreshToken });
          set({ user: usuarioDe(respuesta), isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({ error: mensajeErrorAuth(error), isLoading: false });
          throw error; // para que el formulario sepa que falló
        }
      },

      register: async (datos) => {
        set({ isLoading: true, error: null });
        try {
          const respuesta = await authService.register(datos);
          await saveTokens({ accessToken: respuesta.accessToken, refreshToken: respuesta.refreshToken });
          set({ user: usuarioDe(respuesta), isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({ error: mensajeErrorAuth(error), isLoading: false });
          throw error;
        }
      },

      logout: async () => {
        try {
          await clearTokens();
        } finally {
          // Aunque SecureStore falle, la sesión se cierra en la app.
          set({ user: null, isAuthenticated: false, isLoading: false, error: null });
        }
      },

      refreshTokens: async () => {
        const refreshToken = await getRefreshToken();
        if (!refreshToken) {
          await get().logout();
          return;
        }
        try {
          await saveTokens(await authService.refreshTokens(refreshToken));
        } catch {
          await get().logout();
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
      // Al abrir la app: si dice "autenticado" pero ya no hay token (p. ej. se borraron los datos), se cierra la sesión.
      onRehydrateStorage: () => (state) => {
        if (state?.isAuthenticated) {
          void getAccessToken().then((token) => {
            if (!token) void state.logout();
          });
        }
      },
    },
  ),
);

// Si el interceptor no logra renovar el token (sesión vencida), se cierra la sesión.
setOnSessionExpired(() => {
  void useAuthStore.getState().logout();
});
