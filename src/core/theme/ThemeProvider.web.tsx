import { type ReactNode, useLayoutEffect } from 'react';
import { View } from 'react-native';

import { colorVariablesFor } from './colorVariables';
import { useThemeMode } from './useTheme';

interface ThemeProviderProps {
  children: ReactNode;
}

/**
 * Na web, as cores ficam na raiz da página: o navegador desenha os diálogos (`Modal`) fora da árvore
 * do app, e ali as variáveis de uma `View` não chegariam.
 */
export function ThemeProvider({ children }: ThemeProviderProps) {
  const mode = useThemeMode();

  useLayoutEffect(() => {
    const { style } = document.documentElement;
    Object.entries(colorVariablesFor(mode)).forEach(([name, value]) =>
      style.setProperty(name, value),
    );
    style.colorScheme = mode;
  }, [mode]);

  return <View className="flex-1 bg-background">{children}</View>;
}
