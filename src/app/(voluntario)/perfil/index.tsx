import { router } from 'expo-router';

import { TelaPerfil } from '@/screens/perfil';

export default function RotaPerfil() {
  return <TelaPerfil onSair={() => router.replace('/')} />;
}
