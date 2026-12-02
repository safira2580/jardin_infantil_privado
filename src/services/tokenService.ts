// SEMANA 8: los tokens viven únicamente en SecureStore (cifrado con Keychain / Keystore).
// Nunca se guardan en AsyncStorage ni en MMKV.
import * as SecureStore from 'expo-secure-store';
import type { AuthTokens } from '../types/auth';

// Las claves de SecureStore solo admiten letras, números, ".", "-" y "_".
const KEYS = {
  ACCESS: 'auth_access_token',
  REFRESH: 'auth_refresh_token',
} as const;

export async function saveTokens(tokens: AuthTokens): Promise<void> {
  await Promise.all([
    SecureStore.setItemAsync(KEYS.ACCESS, tokens.accessToken),
    SecureStore.setItemAsync(KEYS.REFRESH, tokens.refreshToken),
  ]);
}

export async function getAccessToken(): Promise<string | null> {
  return SecureStore.getItemAsync(KEYS.ACCESS);
}

export async function getRefreshToken(): Promise<string | null> {
  return SecureStore.getItemAsync(KEYS.REFRESH);
}

export async function clearTokens(): Promise<void> {
  await Promise.all([SecureStore.deleteItemAsync(KEYS.ACCESS), SecureStore.deleteItemAsync(KEYS.REFRESH)]);
}
