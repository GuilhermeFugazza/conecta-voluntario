import { Stack } from 'expo-router';

import { TELA_INTERNA, useOpcoesDaPilha } from '@/navegacao/opcoes-da-pilha';

export default function PilhaDeHoras() {
  return (
    <Stack screenOptions={useOpcoesDaPilha()}>
      <Stack.Screen name="index" options={{ title: 'Minhas horas', headerShown: false }} />
      <Stack.Screen name="certificado/[id]" options={{ ...TELA_INTERNA, title: 'Certificado' }} />
    </Stack>
  );
}
