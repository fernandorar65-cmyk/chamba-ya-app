import { AppText } from '@/shared/ui/AppText';
import { EmptyState } from '@/shared/ui/ScreenState';
import { Screen } from '@/shared/ui/Screen';

export function ProfileScreen() {
  return (
    <Screen reserveBottomInset={false}>
      <AppText variant="headlineMd" tone="primary" accessibilityRole="header">
        Mi perfil
      </AppText>
      <EmptyState
        title="Tu perfil está en camino"
        message="Desde aquí vas a activar contratar y trabajar, y ver tu identidad verificada."
      />
    </Screen>
  );
}
