# Semana 8: autenticación (JWT, SecureStore y navegación condicional)

Proyecto: Jardín Infantil Semillitas (dominio: jardín infantil privado).

## Qué se logró
- **Login** con React Hook Form + Zod contra `dummyjson.com/auth/login`.
- **Tokens en SecureStore** (`accessToken` y `refreshToken`). Nunca en AsyncStorage ni en MMKV.
- **Store de Zustand** (`useAuthStore`) con `persist` + `partialize`: en AsyncStorage solo se guardan `user` e `isAuthenticated`.
- **Navegación condicional**: sin sesión se ve `AuthStack` (Login y Registro); con sesión, las pestañas de la app.
- **Perfil**: nombre, correo, usuario, rol y teléfono (de `/auth/me`) y datos del jardín (avisos y materiales favoritos).
- **Extras**: registro con confirmación de contraseña, renovación del token (`refreshTokens`) y un interceptor de Axios que ante un **401** renueva el token y repite la petición.
- **Cerrar sesión** desde el perfil y desde Ajustes. El botón del perfil está en la esquina de Inicio.

## Cómo está organizado
| Archivo | Para qué sirve |
|---|---|
| `src/services/tokenService.ts` | Guardar, leer y borrar tokens en SecureStore |
| `src/services/authService.ts` | `login`, `register` (simulado) y `refreshTokens`, con axios directo |
| `src/services/authClient.ts` | Axios con el token en cada petición y renovación automática ante un 401 |
| `src/services/profileService.ts` | `GET /auth/me` (ruta protegida) |
| `src/store/useAuthStore.ts` | Acciones `login`, `register`, `logout` y `refreshTokens` |
| `src/hooks/useAuthHidratado.ts` | Espera a que se cargue la sesión guardada antes de mostrar pantallas |
| `src/navigation/RootNavigator.tsx` | Elige entre `AuthStack` y `RootTabs` según `isAuthenticated` |
| `src/schemas/authSchema.ts` | Validación de login y registro con Zod |

## Cómo funciona el interceptor 401
1. Cada petición de `authClient` agrega `Authorization: Bearer <accessToken>`.
2. Si el servidor responde **401**, se lee el `refreshToken` y se pide uno nuevo (`/auth/refresh`).
3. Se guardan los tokens nuevos y se **repite la petición original** una sola vez (`_reintentado`).
4. Si varias peticiones fallan a la vez, el token se renueva una sola vez.
5. Si no se puede renovar, se borran los tokens y se **cierra la sesión**: el `RootNavigator` vuelve al Login.

`authService` usa axios directo (no `authClient`) para el login y el refresh, así el refresh no vuelve a entrar al interceptor.

## Cómo probarlo
1. Abre la app: aparece el Login. Toca **"Usuario de prueba"** (`emilys` / `emilyspass`) e inicia sesión.
2. Entras a las pestañas. En Inicio sale "Hola, Emily". Toca el círculo azul de la esquina: abre el perfil.
3. Cierra y vuelve a abrir la app: **sigues con la sesión iniciada**.
4. Escribe una contraseña incorrecta: sale "Usuario o contraseña incorrectos.".
5. Crea una cuenta (registro): confirma que las contraseñas deben coincidir.
6. Perfil o Ajustes → **Cerrar sesión**: vuelves al Login.
7. **Probar el 401**: en `authService.ts` cambia `expiresInMins: 30` del login por `1`, inicia sesión, espera
   más de un minuto y jala hacia abajo en el perfil. El perfil se actualiza y no te saca de la sesión.
   Vuelve a poner `30` al terminar.

## Nota sobre el registro
`dummyjson` no guarda usuarios nuevos, así que el registro es una **cuenta de demostración**: entra a la app,
pero no existe en el servidor (el perfil no consulta `/auth/me` para estas cuentas). Con un backend propio,
solo cambia `authService.register`.

## Pendiente (semanas siguientes)
- Semana 9: animaciones básicas.
