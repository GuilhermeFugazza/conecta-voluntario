import { formatarHora } from './formatacao';
import type { Acao } from './tipos';

export type Lembrete = {
  quando: Date;
  titulo: string;
  corpo: string;
};

const UMA_HORA = 60 * 60_000;

export function planejarLembrete(acao: Acao, agora: Date): Lembrete | null {
  const inicio = new Date(acao.inicio).getTime();
  const corpo = `${acao.titulo}, às ${formatarHora(acao.inicio)}, em ${acao.local}.`;

  const umDiaAntes = new Date(inicio - 24 * UMA_HORA);
  if (umDiaAntes > agora) {
    return { quando: umDiaAntes, titulo: 'Amanhã tem ação voluntária', corpo };
  }

  const umaHoraAntes = new Date(inicio - UMA_HORA);
  if (umaHoraAntes > agora) {
    return { quando: umaHoraAntes, titulo: 'Sua ação começa em 1 hora', corpo };
  }

  return null;
}
