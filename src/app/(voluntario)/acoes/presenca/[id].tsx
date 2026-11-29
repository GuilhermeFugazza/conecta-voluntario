import { router, useLocalSearchParams } from 'expo-router';

import { ConfirmarPresenca } from '@/screens/confirmar-presenca';

export default function RotaConfirmarPresenca() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ConfirmarPresenca acaoId={id} onConcluido={() => router.navigate('/horas')} />;
}
