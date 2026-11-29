import { Stack } from 'expo-router';

import { useOpcoesDaPilha } from '@/navegacao/opcoes-da-pilha';

export default function PilhaDaConta() {
  return (
    <Stack screenOptions={useOpcoesDaPilha()}>
      <Stack.Screen name="index" options={{ title: 'Conta', headerShown: false }} />
    </Stack>
  );
}
