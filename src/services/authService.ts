// SEMANA 8: llamadas a la API de autenticación (dummyjson.com).
// Usan axios directo (sin interceptores): al iniciar sesión todavía no existe un token,
// y al renovarlo no se debe volver a entrar al interceptor (evita un bucle infinito).
import axios from 'axios';
import type { AuthResponse, AuthTokens, LoginCredentials, RegisterData } from '../types/auth';

export const AUTH_BASE_URL = 'https://dummyjson.com';

/** Los tokens de una cuenta de demostración empiezan así y nunca se envían al servidor. */
export const PREFIJO_TOKEN_DEMO = 'demo-';

export async function login(credenciales: LoginCredentials): Promise<AuthResponse> {
  const { data } = await axios.post<AuthResponse>(
    `${AUTH_BASE_URL}/auth/login`,
    { username: credenciales.username, password: credenciales.password, expiresInMins: 30 },
    { timeout: 10_000 },
  );
  return data;
}

/**
 * dummyjson no tiene registro real, así que la cuenta se SIMULA (con una pequeña espera).
 * Con un backend propio aquí iría POST /auth/register.
 */
export async function register(datos: RegisterData): Promise<AuthResponse> {
  await new Promise<void>((resolve) => setTimeout(resolve, 800));
  return {
    id: Date.now(),
    username: datos.username,
    email: datos.email,
    firstName: datos.username,
    lastName: '',
    image: '',
    accessToken: `${PREFIJO_TOKEN_DEMO}access`,
    refreshToken: `${PREFIJO_TOKEN_DEMO}refresh`,
  };
}

/** Renueva el access token con el refresh token. */
export async function refreshTokens(refreshToken: string): Promise<AuthTokens> {
  const { data } = await axios.post<AuthTokens>(
    `${AUTH_BASE_URL}/auth/refresh`,
    { refreshToken, expiresInMins: 30 },
    { timeout: 10_000 },
  );
  return { accessToken: data.accessToken, refreshToken: data.refreshToken };
}
