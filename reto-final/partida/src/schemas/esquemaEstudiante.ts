import { z } from 'zod';
import { CATEGORIAS } from '../config';

export const esquemaEstudiante = z.object({
  nombre: z.string().trim().min(3, 'Mínimo 3 caracteres'),
  acudiente: z.string().trim().min(2, 'Obligatorio'),
  edad: z.coerce.number({ error: 'Debe ser un número' }).min(0, 'No puede ser negativo'),
  salon: z.enum(CATEGORIAS, { error: 'Elige una opción' }),
});

/** Lo que escribe el formulario */
export type EntradaEstudiante = z.input<typeof esquemaEstudiante>;
/** Lo que sale validado */
export type SalidaEstudiante = z.output<typeof esquemaEstudiante>;
