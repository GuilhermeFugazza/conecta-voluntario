import { router, useLocalSearchParams } from 'expo-router';

import { DetalheAcao } from '@/screens/detalhe-acao';

export default function RotaDetalheAcao() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <DetalheAcao acaoId={id} onConfirmarPresenca={(acaoId) => router.push(`/acoes/presenca/${acaoId}`)} />
  );
}
