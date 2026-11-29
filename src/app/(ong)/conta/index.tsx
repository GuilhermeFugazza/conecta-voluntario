import { router } from 'expo-router';

import { TelaPerfil } from '@/screens/perfil';

export default function RotaConta() {
  return <TelaPerfil onSair={() => router.replace('/')} />;
}
