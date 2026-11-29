import { Stack } from 'expo-router';

import { useOpcoesDaPilha } from '@/navegacao/opcoes-da-pilha';

export default function PilhaDaNovaAcao() {
  return (
    <Stack screenOptions={useOpcoesDaPilha()}>
      <Stack.Screen name="index" options={{ title: 'Nova ação', headerShown: false }} />
    </Stack>
  );
}
