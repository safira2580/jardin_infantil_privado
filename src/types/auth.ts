// SEMANA 8: tipos de autenticación.

/** Tokens que entrega el servidor al iniciar sesión o al renovarlos. */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

/** Datos básicos de la persona con sesión iniciada (esto sí se puede guardar en AsyncStorage). */
export interface AuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image?: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
}

/** Respuesta de POST /auth/login. */
export interface AuthResponse extends AuthTokens, AuthUser {
  image: string;
}

/** Perfil completo de GET /auth/me (solo los campos que usa la app). */
export interface PerfilApi extends AuthUser {
  phone?: string;
  role?: 'admin' | 'moderator' | 'user';
}
