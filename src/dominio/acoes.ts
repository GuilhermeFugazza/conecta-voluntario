import { formatarDuracao } from './formatacao';
import { normalizar } from './texto';
import type { Acao, Causa, Inscricao, Ong } from './tipos';

export const CAUSAS: { id: Causa; nome: string }[] = [
  { id: 'educacao', nome: 'Educação' },
  { id: 'meio-ambiente', nome: 'Meio ambiente' },
  { id: 'animais', nome: 'Animais' },
  { id: 'assistencia-social', nome: 'Assistência social' },
  { id: 'saude', nome: 'Saúde' },
];

export type SituacaoAcao = 'aberta' | 'acontecendo' | 'encerrada';

export type FiltroAcoes = {
  causa?: Causa;
  busca?: string;
};

export function nomeDaCausa(causa: Causa): string {
  return CAUSAS.find((c) => c.id === causa)?.nome ?? causa;
}

export function fimDaAcao(acao: Acao): Date {
  return new Date(new Date(acao.inicio).getTime() + acao.duracaoMin * 60_000);
}

export function vagasRestantes(acao: Acao, inscricoes: Inscricao[]): number {
  const ocupadas = inscricoes.filter((i) => i.acaoId === acao.id).length;
  return Math.max(acao.vagas - ocupadas, 0);
}

export function situacaoDaAcao(acao: Acao, agora: Date): SituacaoAcao {
  if (agora < new Date(acao.inicio)) return 'aberta';
  if (agora < fimDaAcao(acao)) return 'acontecendo';
  return 'encerrada';
}

export function ordenarPorInicio(acoes: Acao[]): Acao[] {
  return [...acoes].sort((a, b) => new Date(a.inicio).getTime() - new Date(b.inicio).getTime());
}

export function filtrarAcoesDisponiveis(
  acoes: Acao[],
  ongs: Ong[],
  filtro: FiltroAcoes,
  agora: Date,
): Acao[] {
  const busca = normalizar(filtro.busca ?? '');

  const filtradas = acoes.filter((acao) => {
    if (situacaoDaAcao(acao, agora) !== 'aberta') return false;
    if (filtro.causa && acao.causa !== filtro.causa) return false;
    if (!busca) return true;

    const ong = ongs.find((o) => o.id === acao.ongId);
    const ondeProcurar = [acao.titulo, acao.local, ong?.nome ?? ''].map(normalizar);
    return ondeProcurar.some((texto) => texto.includes(busca));
  });

  return ordenarPorInicio(filtradas);
}

const UM_DIA_MIN = 24 * 60;

/** Texto curto para quando a ação está perto: "Começa em 23 min", "Acontecendo agora". */
export function contagemRegressiva(acao: Acao, agora: Date): string | null {
  const situacao = situacaoDaAcao(acao, agora);
  if (situacao === 'acontecendo') return 'Acontecendo agora';
  if (situacao === 'encerrada') return null;

  const faltamMin = Math.ceil((new Date(acao.inicio).getTime() - agora.getTime()) / 60_000);
  if (faltamMin >= UM_DIA_MIN) return null;
  return `Começa em ${formatarDuracao(faltamMin)}`;
}
