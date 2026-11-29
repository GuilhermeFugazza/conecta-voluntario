import { router } from 'expo-router';

import { PainelOng } from '@/screens/painel-ong';

export default function RotaPainel() {
  return <PainelOng onAbrirAcao={(id) => router.push(`/painel/${id}`)} />;
}
