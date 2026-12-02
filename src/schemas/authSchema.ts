// SEMANA 8: validación de los formularios de inicio de sesión y registro.
import { z } from 'zod';

export const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(2, 'El usuario debe tener al menos 2 caracteres.')
    .max(50, 'El usuario no puede superar 50 caracteres.'),
  password: z
    .string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres.')
    .max(100, 'La contraseña es demasiado larga.'),
});

export const registerSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(2, 'El usuario debe tener al menos 2 caracteres.')
      .max(50, 'El usuario no puede superar 50 caracteres.'),
    email: z.string().trim().pipe(z.email('Ingresa un correo electrónico válido.')),
    password: z
      .string()
      .min(6, 'La contraseña debe tener al menos 6 caracteres.')
      .max(100, 'La contraseña es demasiado larga.'),
    confirmPassword: z.string().min(1, 'Confirma tu contraseña.'),
  })
  .refine((datos) => datos.password === datos.confirmPassword, {
    message: 'Las contraseñas no coinciden.',
    path: ['confirmPassword'],
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
