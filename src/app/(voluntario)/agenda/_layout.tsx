import { Stack } from 'expo-router';

import { TELA_INTERNA, useOpcoesDaPilha } from '@/navegacao/opcoes-da-pilha';

export default function PilhaDaAgenda() {
  return (
    <Stack screenOptions={useOpcoesDaPilha()}>
      <Stack.Screen name="index" options={{ title: 'Início', headerShown: false }} />
      <Stack.Screen name="[id]" options={{ ...TELA_INTERNA, title: 'Ação' }} />
      <Stack.Screen name="presenca/[id]" options={{ ...TELA_INTERNA, title: 'Confirmar presença' }} />
    </Stack>
  );
}
