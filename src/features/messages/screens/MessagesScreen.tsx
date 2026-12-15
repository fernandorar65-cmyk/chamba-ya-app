import { EmptyState } from '@/shared/ui/ScreenState';
import { Screen } from '@/shared/ui/Screen';

export function MessagesScreen() {
  return (
    <Screen reserveBottomInset={false}>
      <EmptyState
        title="Tus mensajes"
        message="Desde el perfil de un especialista o una postulación puedes abrir el chat. El hilo todavía no está en esta versión."
      />
    </Screen>
  );
}
