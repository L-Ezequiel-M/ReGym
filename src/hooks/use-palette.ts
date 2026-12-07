import { useColorScheme } from 'react-native';
import { palette } from '@/theme';
import { usePreferences } from '@/state/preferences-context';

export function usePalette() {
  const deviceScheme = useColorScheme();
  const { theme, colorPalette } = usePreferences();
  const scheme = theme === 'system' ? deviceScheme : theme;
  return palette[scheme === 'dark' ? 'dark' : 'light'][colorPalette];
}
