// SEMANA 8: navegación condicional. Sin sesión → AuthStack; con sesión → las pestañas de la app.
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useAuthHidratado } from '../hooks/useAuthHidratado';
import { useAuthStore } from '../store/useAuthStore';
import { blocks, colors } from '../theme';
import AuthStack from './AuthStack';
import RootTabs from './RootTabs';

export default function RootNavigator() {
  const hidratado = useAuthHidratado();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  if (!hidratado) {
    return (
      <View style={styles.splash}>
        <ActivityIndicator size="large" color={blocks.blue.main} />
      </View>
    );
  }

  return isAuthenticated ? <RootTabs /> : <AuthStack />;
}

const styles = StyleSheet.create({
  splash: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
});
