import { router } from 'expo-router';

import { ListaAcoes } from '@/screens/lista-acoes';

export default function RotaListaAcoes() {
  return <ListaAcoes onAbrirAcao={(id) => router.push(`/acoes/${id}`)} />;
}
