import { Tabs } from 'expo-router';
import { AppTabBar } from '@/components/app-tab-bar';
import { usePalette } from '@/hooks/use-palette';

export default function TabLayout() {
  const colors = usePalette();
  return (
    <Tabs
      tabBar={(props) => <AppTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.background },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Inicio' }} />
      <Tabs.Screen name="rutinas" options={{ title: 'Rutinas' }} />
      <Tabs.Screen name="entrenamiento" options={{ title: 'Entrenar' }} />
      <Tabs.Screen name="historial" options={{ title: 'Historial' }} />
      <Tabs.Screen name="progreso" options={{ title: 'Progreso' }} />
      <Tabs.Screen name="opciones" options={{ title: 'Opciones' }} />
    </Tabs>
  );
}



