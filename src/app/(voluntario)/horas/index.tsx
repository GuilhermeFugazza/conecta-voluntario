import { router } from 'expo-router';

import { MinhasHoras } from '@/screens/minhas-horas';

export default function RotaMinhasHoras() {
  return <MinhasHoras onAbrirCertificado={(id) => router.push(`/horas/certificado/${id}`)} />;
}
