import { Stack } from 'expo-router';

import { useOpcoesDaPilha } from '@/navegacao/opcoes-da-pilha';

export default function PilhaDoPerfil() {
  return (
    <Stack screenOptions={useOpcoesDaPilha()}>
      <Stack.Screen name="index" options={{ title: 'Perfil', headerShown: false }} />
    </Stack>
  );
}
