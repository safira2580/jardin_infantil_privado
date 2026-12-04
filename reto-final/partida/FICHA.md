# 🚑 Ficha de rescate — Jardin infantil privado

> La startup de **Jardin infantil privado** presenta su app a inversionistas en 3.5 horas. El dev
> anterior renunció y dejó trampas por todo el código. QA ya reportó los síntomas. A rescatarla.

| Dato | Valor |
|---|---|
| Dominio | Jardin infantil privado (jardin-infantil-privado) |
| Entidad | `Estudiante` · colección `/estudiantes` |
| Campos | `nombre`, `acudiente` (texto), `edad` (número), `salon` (sala cuna / prejardin / jardin) |
| API | http://localhost:4258 |
| Usuario / contraseña | `capitan` / `rescate-4192` |

## 🐞 Reporte de QA

| # | Misión | Síntoma |
|:---:|---|---|
| 1 | [Tarjeta en forma](../misiones/01-tarjeta-en-forma.md) | Las tarjetas se ven apiladas: avatar arriba, datos en medio y estrella abajo. Deberían ir en una sola fila. |
| 2 | [Lista y buscador](../misiones/02-lista-y-buscador.md) | El buscador no deja escribir: tecleas y el texto no aparece. |
| 3 | [Rutas perdidas](../misiones/03-rutas-perdidas.md) | Al tocar una tarjeta no pasa nada y la consola dice que ningún navegador maneja la acción NAVIGATE. |
| 4 | [Estrella rebelde](../misiones/04-estrella-rebelde.md) | Al quitar un favorito desaparecen todos los demás y queda solo ese. |
| 5 | [Datos frescos](../misiones/05-datos-frescos.md) | Si la API falla, la lista se queda vacía sin explicar nada (pruébalo deteniendo la API). |
| 6 | [Formulario blindado](../misiones/06-formulario-blindado.md) | El formulario deja enviar campos vacíos y luego la API rechaza el registro. |
| 7 | [Memoria de favoritos](../misiones/07-memoria-de-favoritos.md) | Marcas favoritos, recargas la página (F5) y desaparecen todos. |
| 8 | [Sesión inmortal](../misiones/08-sesion-inmortal.md) | Tras `node reto.mjs expirar`, la primera pantalla que cargas falla aunque el refresh responde 200. |
| 👾 | [Jefe final](../misiones/09-jefe-final.md) | Aún dormido. Se despierta con `node reto.mjs jefe`. |

## 🎮 Comandos (desde bootcamp/reto-final/)

```bash
node reto.mjs api          # API de tu dominio: déjala corriendo en su terminal
node reto.mjs verificar    # XP, insignias y qué falta
node reto.mjs pista 3      # siguiente pista de la misión 3 (-10, -20, -40 XP)
node reto.mjs expirar      # caduca tus tokens (misión 8)
node reto.mjs jefe         # despierta al jefe final
node reto.mjs informe      # entrega
```

La app corre con `pnpm web` dentro de `partida/`. Revisa tipos con `pnpm type-check`.
