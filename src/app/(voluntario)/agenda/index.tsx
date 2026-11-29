import { router, Stack } from 'expo-router';

import { useApp } from '@/contexto/app-contexto';
import { Agenda } from '@/screens/agenda';

export default function RotaInicio() {
  const { estado } = useApp();
  const primeiroNome = estado.voluntario.nome.trim().split(/\s+/)[0];

  return (
    <>
      <Stack.Screen options={{ title: primeiroNome ? `Olá, ${primeiroNome}` : 'Início' }} />
      <Agenda
        onAbrirAcao={(id) => router.push(`/agenda/${id}`)}
        onConfirmarPresenca={(id) => router.push(`/agenda/presenca/${id}`)}
        onExplorar={() => router.navigate('/acoes')}
      />
    </>
  );
}
