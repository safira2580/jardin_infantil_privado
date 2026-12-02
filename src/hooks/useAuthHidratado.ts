// SEMANA 8: AsyncStorage es asíncrono, así que al abrir la app hay un instante en que el store
// todavía no cargó la sesión guardada. Este hook indica cuándo ya está listo, para no mostrar
// el Login por un segundo a quien ya había iniciado sesión.
import { useEffect, useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';

export function useAuthHidratado(): boolean {
  const [hidratado, setHidratado] = useState(() => useAuthStore.persist.hasHydrated());

  useEffect(() => {
    const cancelar = useAuthStore.persist.onFinishHydration(() => setHidratado(true));
    setHidratado(useAuthStore.persist.hasHydrated());
    return cancelar;
  }, []);

  return hidratado;
}
