import { useLocalSearchParams } from 'expo-router';

import { TelaCertificado } from '@/screens/certificado';

export default function RotaCertificado() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <TelaCertificado acaoId={id} />;
}
