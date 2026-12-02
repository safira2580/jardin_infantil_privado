// SEMANA 8: perfil de la persona autenticada (ruta protegida: usa authClient).
import type { PerfilApi } from '../types/auth';
import { PREFIJO_TOKEN_DEMO } from './authService';
import { authClient } from './authClient';
import { getAccessToken } from './tokenService';

/** Devuelve null en cuentas de demostración (no existen en el servidor). */
export async function getProfile(): Promise<PerfilApi | null> {
  const token = await getAccessToken();
  if (!token || token.startsWith(PREFIJO_TOKEN_DEMO)) return null;
  const { data } = await authClient.get<PerfilApi>('/auth/me');
  return data;
}
