import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { AppProvider } from '@/contexto/app-contexto';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useCores } from '@/hooks/use-cores';
import { servicosReais } from '@/servicos';

export default function LayoutRaiz() {
  const escuro = useColorScheme() === 'dark';
  const cores = useCores();
  const base = escuro ? DarkTheme : DefaultTheme;
  const tema = {
    ...base,
    colors: {
      ...base.colors,
      primary: cores.primaria,
      background: cores.fundo,
      card: cores.superficie,
      text: cores.texto,
      border: cores.borda,
    },
  };

  return (
    <AppProvider servicos={servicosReais}>
      <ThemeProvider value={tema}>
        <StatusBar style="auto" />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: cores.fundo } }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(voluntario)" options={{ animation: 'fade' }} />
          <Stack.Screen name="(ong)" options={{ animation: 'fade' }} />
        </Stack>
      </ThemeProvider>
    </AppProvider>
  );
}
