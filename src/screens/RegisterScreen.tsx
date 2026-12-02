// SEMANA 8 (extra): registro con confirmación de contraseña.
// dummyjson no guarda usuarios nuevos: la cuenta es de demostración (ver authService.register).
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text } from 'react-native';
import FormField from '../components/FormField';
import SubmitButton from '../components/SubmitButton';
import { registerSchema, type RegisterFormValues } from '../schemas/authSchema';
import { useAuthStore } from '../store/useAuthStore';
import { colors, font, spacing } from '../theme';
import type { AuthStackScreenProps } from '../types/navigation';

export default function RegisterScreen(_props: AuthStackScreenProps<'Register'>) {
  const register = useAuthStore((s) => s.register);
  const error = useAuthStore((s) => s.error);
  const clearError = useAuthStore((s) => s.clearError);

  const { control, handleSubmit, formState } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { username: '', email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = async (valores: RegisterFormValues) => {
    try {
      await register({
        username: valores.username,
        email: valores.email.toLowerCase(),
        password: valores.password,
      });
    } catch {
      // El mensaje queda en el store (error).
    }
  };

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.note}>
          Cuenta de demostración: la API de pruebas no guarda usuarios nuevos, pero entrarás a la app igual.
        </Text>
        <FormField
          control={control}
          name="username"
          label="Usuario"
          placeholder="tu_usuario"
          autoCapitalize="none"
          autoCorrect={false}
          onFocus={clearError}
        />
        <FormField
          control={control}
          name="email"
          label="Correo electrónico"
          placeholder="familia@correo.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          onFocus={clearError}
        />
        <FormField
          control={control}
          name="password"
          label="Contraseña"
          placeholder="Mínimo 6 caracteres"
          secureTextEntry
          autoCapitalize="none"
          onFocus={clearError}
        />
        <FormField
          control={control}
          name="confirmPassword"
          label="Confirmar contraseña"
          placeholder="Repite la contraseña"
          secureTextEntry
          autoCapitalize="none"
          onFocus={clearError}
        />
        {!!error && <Text style={styles.error}>{error}</Text>}
        <SubmitButton label="Crear cuenta" onPress={handleSubmit(onSubmit)} loading={formState.isSubmitting} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
  note: { fontSize: font.sm, color: colors.muted },
  error: { fontSize: font.sm, fontWeight: '700', color: colors.warn, textAlign: 'center' },
});
