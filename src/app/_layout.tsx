import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import { FitnessProvider } from '@/state/fitness-context';
import { PreferencesProvider, usePreferences } from '@/state/preferences-context';

function AppNavigation() {
  const { theme } = usePreferences();
  const deviceScheme = useColorScheme();
  const scheme = theme === 'system' ? deviceScheme : theme;
  return (
    <ThemeProvider value={scheme === 'dark' ? DarkTheme : DefaultTheme}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="medicion" />
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <PreferencesProvider>
      <FitnessProvider>
        <AppNavigation />
      </FitnessProvider>
    </PreferencesProvider>
  );
}




