import axios from 'axios';

/** Convierte cualquier error de autenticación en un mensaje claro y en español. */
export function mensajeErrorAuth(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) return 'No hay conexión con el servidor. Revisa tu internet.';
    if (error.response.status === 400 || error.response.status === 401) {
      return 'Usuario o contraseña incorrectos.';
    }
    return `El servidor respondió con un error (${error.response.status}).`;
  }
  return error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
}
