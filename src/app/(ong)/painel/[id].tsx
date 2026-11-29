import { useLocalSearchParams } from 'expo-router';

import { GerenciarAcao } from '@/screens/gerenciar-acao';

export default function RotaGerenciarAcao() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <GerenciarAcao acaoId={id} />;
}
