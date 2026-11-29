import { Stack } from 'expo-router';

import { TELA_INTERNA, useOpcoesDaPilha } from '@/navegacao/opcoes-da-pilha';

export default function PilhaDoPainel() {
  return (
    <Stack screenOptions={useOpcoesDaPilha()}>
      <Stack.Screen name="index" options={{ title: 'Painel', headerShown: false }} />
      <Stack.Screen name="[id]" options={{ ...TELA_INTERNA, title: 'Gerenciar ação' }} />
    </Stack>
  );
}
