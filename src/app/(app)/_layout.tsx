import { Tabs } from 'expo-router';

import { ChambaTabBar } from '@/shared/navigation/ChambaTabBar';

export default function AppLayout() {
  return (
    <Tabs tabBar={(props) => <ChambaTabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="home" options={{ title: 'Inicio' }} />
      <Tabs.Screen name="explore" options={{ title: 'Explorar' }} />
      <Tabs.Screen name="publish" options={{ title: 'Publicar' }} />
      <Tabs.Screen name="messages" options={{ title: 'Mensajes' }} />
      <Tabs.Screen name="profile" options={{ title: 'Mi perfil' }} />
      <Tabs.Screen name="search" options={{ href: null }} />
      <Tabs.Screen name="jobs/[jobId]" options={{ href: null, title: 'Mi publicación' }} />
    </Tabs>
  );
}
