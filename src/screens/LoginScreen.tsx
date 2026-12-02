// SEMANA 8: inicio de sesión con React Hook Form + Zod. Si sale bien, el RootNavigator
// cambia solo a las pestañas de la app (no hace falta navegar a mano).
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import FormField from '../components/FormField';
import SubmitButton from '../components/SubmitButton';
import { loginSchema, type LoginFormValues } from '../schemas/authSchema';
import { useAuthStore } from '../store/useAuthStore';
import { blockCard, blocks, colors, font, spacing } from '../theme';
import type { AuthStackScreenProps } from '../types/navigation';

// Usuario de la API de pruebas (dummyjson.com).
const USUARIO_PRUEBA: LoginFormValues = { username: 'emilys', password: 'emilyspass' };

export default function LoginScreen({ navigation }: AuthStackScreenProps<'Login'>) {
  const login = useAuthStore((s) => s.login);
  const error = useAuthStore((s) => s.error);
  const clearError = useAuthStore((s) => s.clearError);

  const { control, handleSubmit, reset, formState } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const onSubmit = async (valores: LoginFormValues) => {
    try {
      await login(valores);
    } catch {
      // El mensaje ya quedó en el store (error) y se muestra bajo el formulario.
    }
  };

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.emoji}>🌱</Text>
          <Text style={styles.title}>Jardín Infantil Semillitas</Text>
          <Text style={styles.subtitle}>Ingresa para ver a tu grupo, los avisos y el material.</Text>
        </View>

        <View style={styles.form}>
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
            name="password"
            label="Contraseña"
            placeholder="••••••••"
            secureTextEntry
            autoCapitalize="none"
            onFocus={clearError}
          />
          {!!error && <Text style={styles.error}>{error}</Text>}
          <SubmitButton label="Iniciar sesión" onPress={handleSubmit(onSubmit)} loading={formState.isSubmitting} />
        </View>

        <Pressable
          style={styles.demo}
          onPress={() => reset(USUARIO_PRUEBA)}
          accessibilityRole="button"
          accessibilityLabel="Usar el usuario de prueba"
        >
          <Text style={styles.demoTitle}>Usuario de prueba</Text>
          <Text style={styles.demoText}>emilys / emilyspass · toca para rellenar</Text>
        </Pressable>

        <Pressable style={styles.link} onPress={() => navigation.navigate('Register')} accessibilityRole="button">
          <Text style={styles.linkText}>
            ¿No tienes cuenta? <Text style={styles.linkStrong}>Crear cuenta</Text>
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, paddingTop: spacing.xxl * 2, gap: spacing.xl, flexGrow: 1 },
  header: { alignItems: 'center', gap: spacing.sm },
  emoji: { fontSize: 56 },
  title: { fontSize: font.xl, fontWeight: '800', color: colors.ink, textAlign: 'center' },
  subtitle: { fontSize: font.md, color: colors.muted, textAlign: 'center' },
  form: { gap: spacing.lg },
  error: { fontSize: font.sm, fontWeight: '700', color: colors.warn, textAlign: 'center' },
  demo: { ...blockCard, padding: spacing.md, gap: 2, borderColor: blocks.sun.dark, backgroundColor: blocks.sun.tint },
  demoTitle: { fontSize: font.sm, fontWeight: '800', color: colors.ink },
  demoText: { fontSize: font.sm, color: colors.muted },
  link: { alignItems: 'center', paddingVertical: spacing.sm },
  linkText: { fontSize: font.sm, color: colors.muted },
  linkStrong: { fontWeight: '800', color: blocks.blue.main },
});
