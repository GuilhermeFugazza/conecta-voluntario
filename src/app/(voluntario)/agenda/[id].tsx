import { router, useLocalSearchParams } from 'expo-router';

import { DetalheAcao } from '@/screens/detalhe-acao';

export default function RotaDetalheNaAgenda() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <DetalheAcao acaoId={id} onConfirmarPresenca={(acaoId) => router.push(`/agenda/presenca/${acaoId}`)} />
  );
}
