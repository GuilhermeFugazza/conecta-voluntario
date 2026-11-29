import { router } from 'expo-router';

import { Agenda } from '@/screens/agenda';

export default function RotaAgenda() {
  return (
    <Agenda
      onAbrirAcao={(id) => router.push(`/agenda/${id}`)}
      onConfirmarPresenca={(id) => router.push(`/agenda/presenca/${id}`)}
      onExplorar={() => router.navigate('/acoes')}
    />
  );
}
