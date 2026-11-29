import { router } from 'expo-router';

import { NovaAcao } from '@/screens/nova-acao';

export default function RotaNovaAcao() {
  return <NovaAcao onCriada={(id) => router.push(`/painel/${id}`)} />;
}
