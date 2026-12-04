# Informe de rescate — Jardin infantil privado

| Dato | Valor |
|---|---|
| Slug | jardin-infantil-privado |
| Entidad | Estudiante (/estudiantes): acudiente, edad, salon |
| Inicio | 4/12/2026, 14:57:26 |
| Generado | 4/12/2026, 18:22:57 |
| XP / nivel | 1000 XP · 🏆 Leyenda de la demo |
| Insignias | 🧱 Maestro Flexbox, 📜 Domador de listas, 🧭 Navegante, 🐻 Oso de Zustand, 📡 Señal clara, 📝 Validador, 💾 Memoria de elefante, 🔐 Guardián de tokens, 👾 Cazajefes, 🎯 Francotirador, 📓 Cronista |
| Jefe final | 38.6 min |
| Huella del código | 4fba78f71f77c301 |
| API | 103 peticiones · 5 registros creados · 20 refresh |
| Variantes | 01122002 |

## Misiones

| # | Misión | Superada | Pistas |
|:---:|---|---|:---:|
| 1 | Tarjeta en forma | ✅ 4/12/2026, 17:36:42 (min 159) | 0 |
| 2 | Lista y buscador | ✅ 4/12/2026, 17:36:42 (min 159) | 0 |
| 3 | Rutas perdidas | ✅ 4/12/2026, 17:37:24 (min 160) | 0 |
| 4 | Estrella rebelde | ✅ 4/12/2026, 17:37:24 (min 160) | 0 |
| 5 | Datos frescos | ✅ 4/12/2026, 17:37:24 (min 160) | 0 |
| 6 | Formulario blindado | ✅ 4/12/2026, 17:37:24 (min 160) | 0 |
| 7 | Memoria de favoritos | ✅ 4/12/2026, 17:37:24 (min 160) | 0 |
| 8 | Sesión inmortal | ✅ 4/12/2026, 17:37:24 (min 160) | 0 |
| 👾 | Jefe final: la API hostil | ✅ 4/12/2026, 18:21:47 (min 204) | 0 |

## Bitácora

> Escribe al menos 15 palabras por misión, con tus palabras y con datos de tu app
> (tu entidad, tus campos, lo que viste). Menciona algo de tu dominio: `estudiantes`,
> `acudiente`, `edad` o `salon`. Las líneas que empiezan con ">" no cuentan.

### Misión 1

> ¿Qué propiedad de Flexbox estaba mal y cómo se veía la tarjeta antes y después?

El error estaba en styles.fila de TarjetaEstudiante: tenía flexDirection: 'column', por eso el avatar, los datos del estudiante (nombre, acudiente, edad y salon) y la estrella de favorito se apilaban uno debajo del otro. Se corrigió a flexDirection: 'row' para que todo quede en una sola fila.

Antes y después: al ´rincipio a parecian los datos del estudiante y la estrella se veian apilados uno debajo del otro; ahora quedan en una sola fila, con el acudiente y la edad [C[D[D[A[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[edad abajo del nombre del estudiante y la estrella a la derecha

### Misión 2

> ¿Qué fallaba en la lista o el buscador y por qué importa la key?

El TextInput del buscador de estudiantes tenía value={busqueda} pero le faltaba onChangeText={setBusqueda}, así que era un input controlado a medias: el valor nunca cambiaba y el texto tecleado no aparecía. Además, la lista usa keyExtractor con el id de cada estudiante porque la key le permite a React identificar cada tarjeta y no confundirlas al filtrar.

Prueba: escribi el nombre de estudiante Sutil en el buscador y no aparecia nada, el texto no se quedaba escrito despues de agregar onChangeText la lista se filtro y quedo solo el estudiante que busque

### Misión 3

> ¿Qué error de navegación encontraste y cómo lo detectaste?

ListaScreen navegaba a la ruta 'Detalles', pero la pantalla registrada en el stack se llama 'Detalle'; por eso al tocar la tarjeta de un estudiante no pasaba nada. Se corrigió escribiendo el nombre exacto de la ruta.

Cómo lo detecté: lo dectecte con pnpm type-check marco en listascreen porque detalles no es una ruta valida del stack la correcta es detalle

### Misión 4

> ¿Por qué la estrella no reaccionaba (o reaccionaba mal)? ¿Qué regla de Zustand se rompía?

En toggle de favoritosStore.ts, al quitar un favorito se usaba filter((x) => x === id), que deja solo ese id y borra todos los demás. La condición correcta es x !== id, de modo que el nuevo estado conserve los otros estudiantes favoritos; en Zustand el estado se actualiza con set devolviendo un nuevo arreglo calculado a partir del estado anterior.

Lo que vi: tenia numero estudiantes marcados como favoritos antes del arreglo al quitarle la estrella el nombre de un estudiante desaparecian todos los demas y quedaba solo ese despues del arreglo solose quita el estudiante que se le quito la estrella mientras que los desmas se quedan en favoritos

### Misión 5

> ¿Qué hacía mal TanStack Query y cómo lo comprobaste?

ListaScreen ignoraba isError del hook useLista: cuando la API fallaba, la lista de estudiantes quedaba vacía y solo mostraba "Sin resultados", sin explicar nada. Ahora, si isError es verdadero, la pantalla muestra un mensaje de error y un botón "Reintentar" que llama a refetch.

Cómo lo comprobé: detuve la API con Ctrl-c y recargue la lista de estudiantes; antes quedaba vacia sin explicar nada , ahora muestra No pudimos cargar los estudiantes revisa tu conexion con un boton de reintentar que vuelve a cargar la lista

### Misión 6

> ¿Qué dejaba pasar el formulario? Escribe el registro que creaste.

El useForm de CrearScreen no tenía resolver, así que nunca pasaba por zodResolver(esquemaEstudiante) y dejaba enviar nombre, acudiente, edad o salon vacíos; la API los rechazaba después. Con el resolver, el esquema valida el nombre (mínimo 3 caracteres), el acudiente (mínimo 2), la edad (número no negativo) y que el salon sea sala cuna, prejardin o jardin.

Registro que creé: cree a oscar, con acudiente milena con edad 23 y salon Jardin; la API respondio get /estudiante - 200[D[D[D[D[D[D[D[D[D[D[D[D[D[D[D[D[D[D[D[D[D[D[D[D[D[D[A[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[[3~[C[D[C[C[[3~[3~ post /estudiante - 200 antes el formulario dejaba enviar campos vacios y la Api los rechazada

### Misión 7

> ¿Por qué se perdían los favoritos al recargar?

En favoritosStore.ts, partialize guardaba limpiar, que es una función y no se puede serializar, en lugar de ids. Por eso lo que se persistía no contenía los estudiantes favoritos y al recargar con F5 la lista de favoritos volvía vacía. Se cambió a partialize: (state) => ({ ids: state.ids }).

Lo que vi: [3~[3~[C[C[C[C[C[C[C[C[[D[D[D[D[D[D[D[D[D[D[DDespues del arreglo vi en local storage la clave jardin[A[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C[C-infantil-privado-favorito con {state: {ids: [1, 3, 2]}, version: 0} o sea los ids de mis 3 estudiantes favoritos y al recargar f5 siguen marcados la causa era que partialize guardaba la funcion limpiar que no se puede guardar en vez de los ids

### Misión 8

> Describe el flujo 401 → refresh → reintento tal como lo viste en tu API.

Cuando el access token expira, la API responde 401; el interceptor de api.ts pide un token nuevo con el refresh token, lo guarda y reintenta la petición original una sola vez. El fallo era que el reintento usaba axios(original), una instancia sin interceptores y con el token viejo, así que volvía a dar 401 aunque el refresh respondiera 200. Debe ser api(original), para que el interceptor de request inyecte el token nuevo.

Lo que vi en mi API: en mi API vi GET / estudiante -401 , luego POST/auth/refresh -200 ()[Drefresh_ok) y despues GET /estudiantes/22 -200 la app pidio un token nuevo y reintento sola sin sacarme el login

### Misión 9

> Jefe final: ¿qué hiciste para que tu app resistiera la API hostil?


El jefe lanzo errores 500 y 401 con refresh_ok, y mi app reintento sola con retry 3 y termino en 200 sin sacarme al login.
En la lista de estudiantes y en el detalle de un estudiante vi errores 500 del jefe, y con retry 3 la app reintento sola hasta terminar en 200.

Sello: 0991bf00c1e2273b6ad6928a9bcc144a
