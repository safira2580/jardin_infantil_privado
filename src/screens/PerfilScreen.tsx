// SEMANA 8: perfil de la persona autenticada.
// Datos básicos: del store. Datos extra (teléfono, rol): de GET /auth/me con el token (authClient),
// que renueva el token solo si venció. Jala hacia abajo para actualizar.
import { useQuery } from '@tanstack/react-query';
import { Alert, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { getProfile } from '../services/profileService';
import { useAuthStore } from '../store/useAuthStore';
import { useAvisosFavoritosStore } from '../store/useAvisosFavoritosStore';
import { useFavoritosStore } from '../store/useFavoritosStore';
import { blockCard, blocks, colors, font, radius, spacing } from '../theme';

const ROLES: Record<string, string> = {
  admin: 'Administración',
  moderator: 'Docente',
  user: 'Familia',
};

export default function PerfilScreen() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const avisosFavoritos = useAvisosFavoritosStore((s) => s.avisoIds.length);
  const materialesFavoritos = useFavoritosStore((s) => s.materialIds.length);

  const perfil = useQuery({
    queryKey: ['perfil', user?.id],
    queryFn: getProfile,
    enabled: !!user,
  });

  const cerrarSesion = () => {
    Alert.alert('Cerrar sesión', '¿Seguro que quieres salir?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Salir', style: 'destructive', onPress: () => void logout() },
    ]);
  };

  const nombre = user ? `${user.firstName} ${user.lastName}`.trim() : 'Usuario';
  const inicial = (user?.firstName?.[0] ?? user?.username?.[0] ?? '?').toUpperCase();
  const rol = perfil.data?.role ? (ROLES[perfil.data.role] ?? perfil.data.role) : null;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={perfil.isRefetching} onRefresh={() => void perfil.refetch()} />}
    >
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{inicial}</Text>
        </View>
        <Text style={styles.name}>{nombre}</Text>
        <Text style={styles.email}>{user?.email ?? '—'}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Mi cuenta</Text>
        <Fila etiqueta="Usuario" valor={user?.username ?? '—'} />
        <Fila etiqueta="ID" valor={String(user?.id ?? '—')} />
        {rol && <Fila etiqueta="Rol" valor={rol} />}
        {perfil.data?.phone && <Fila etiqueta="Teléfono" valor={perfil.data.phone} />}
        {perfil.isError && <Text style={styles.warn}>No se pudo actualizar el perfil. Jala para reintentar.</Text>}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>En el jardín</Text>
        <Fila etiqueta="Avisos favoritos" valor={String(avisosFavoritos)} />
        <Fila etiqueta="Materiales favoritos" valor={String(materialesFavoritos)} />
      </View>

      <Pressable style={styles.logout} onPress={cerrarSesion} accessibilityRole="button">
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </Pressable>
    </ScrollView>
  );
}

function Fila({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{etiqueta}</Text>
      <Text style={styles.rowValue}>{valor}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
  header: { alignItems: 'center', gap: spacing.xs, paddingVertical: spacing.md },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: blocks.blue.main,
    borderBottomWidth: 5,
    borderBottomColor: blocks.blue.dark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 36, fontWeight: '800', color: blocks.blue.onMain },
  name: { fontSize: font.xl, fontWeight: '800', color: colors.ink, marginTop: spacing.sm },
  email: { fontSize: font.sm, color: colors.muted },
  card: { ...blockCard, padding: spacing.lg, gap: spacing.sm },
  cardTitle: { fontSize: font.sm, fontWeight: '800', color: colors.muted, textTransform: 'uppercase', letterSpacing: 1 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  rowLabel: { fontSize: font.md, color: colors.muted },
  rowValue: { fontSize: font.md, fontWeight: '700', color: colors.ink },
  warn: { fontSize: font.sm, color: colors.warn, fontWeight: '600' },
  logout: {
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.warn,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  logoutText: { fontSize: font.md, fontWeight: '800', color: colors.warn },
});
