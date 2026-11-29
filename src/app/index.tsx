import { Redirect, router } from 'expo-router';

import { useApp } from '@/contexto/app-contexto';
import { EscolhaPerfil } from '@/screens/escolha-perfil';

export default function Inicio() {
  const { estado } = useApp();

  if (estado.perfil === 'voluntario') return <Redirect href="/agenda" />;
  if (estado.perfil === 'ong') return <Redirect href="/painel" />;

  return (
    <EscolhaPerfil onEntrou={(perfil) => router.replace(perfil === 'voluntario' ? '/agenda' : '/painel')} />
  );
}
