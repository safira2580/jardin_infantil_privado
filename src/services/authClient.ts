// SEMANA 8: instancia de Axios para las rutas protegidas.
//  - Request: agrega "Authorization: Bearer <accessToken>" leyendo el token de SecureStore.
//  - Response: si llega un 401, renueva el token UNA vez y repite la petición original.
//    Si no se puede renovar, borra los tokens y avisa para cerrar la sesión.
import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { AUTH_BASE_URL, refreshTokens } from './authService';
import { clearTokens, getAccessToken, getRefreshToken, saveTokens } from './tokenService';

export const authClient = axios.create({
  baseURL: AUTH_BASE_URL,
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
});

// El store registra aquí cómo cerrar la sesión (así no hay imports circulares con el store).
let alExpirarSesion: (() => void) | null = null;
export function setOnSessionExpired(callback: () => void): void {
  alExpirarSesion = callback;
}

authClient.interceptors.request.use(async (config) => {
  const token = await getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

type ConfigReintentable = InternalAxiosRequestConfig & { _reintentado?: boolean };

// Si varias peticiones fallan con 401 a la vez, el token se renueva una sola vez.
let renovacion: Promise<string> | null = null;

async function renovarAccessToken(): Promise<string> {
  const refreshToken = await getRefreshToken();
  if (!refreshToken) throw new Error('No hay refresh token');
  const nuevos = await refreshTokens(refreshToken);
  await saveTokens(nuevos);
  return nuevos.accessToken;
}

authClient.interceptors.response.use(
  (respuesta) => respuesta,
  async (error: AxiosError) => {
    const original = error.config as ConfigReintentable | undefined;
    if (error.response?.status !== 401 || !original || original._reintentado) {
      return Promise.reject(error);
    }
    original._reintentado = true;
    try {
      renovacion ??= renovarAccessToken().finally(() => {
        renovacion = null;
      });
      const nuevoToken = await renovacion;
      original.headers.Authorization = `Bearer ${nuevoToken}`;
      return authClient(original);
    } catch {
      await clearTokens();
      alExpirarSesion?.();
      return Promise.reject(error);
    }
  },
);
