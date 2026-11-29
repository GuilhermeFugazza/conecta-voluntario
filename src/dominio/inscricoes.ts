import { fimDaAcao, ordenarPorInicio, situacaoDaAcao, vagasRestantes } from './acoes';
import { gerarIdPadrao, type GeradorDeId } from './ids';
import type { Acao, EstadoApp, Inscricao, Ong, Resultado } from './tipos';

export type ErroInscricao =
  | 'acao-inexistente'
  | 'ja-inscrito'
  | 'acao-encerrada'
  | 'sem-vagas'
  | 'conflito-de-horario'
  | 'nao-inscrito'
  | 'acao-ja-comecou';

const MENSAGENS: Record<ErroInscricao, string> = {
  'acao-inexistente': 'Não encontramos esta ação. Ela pode ter sido removida pela ONG.',
  'ja-inscrito': 'Você já está inscrito nesta ação.',
  'acao-encerrada': 'As inscrições fecharam porque a ação já começou.',
  'sem-vagas': 'As vagas desta ação já foram preenchidas.',
  'conflito-de-horario': 'Você já tem outra ação no mesmo horário.',
  'nao-inscrito': 'Você não está inscrito nesta ação.',
  'acao-ja-comecou': 'Não dá mais para cancelar, a ação já começou.',
};

export function mensagemDoErro(erro: ErroInscricao): string {
  return MENSAGENS[erro];
}

function inscricaoDoVoluntario(estado: EstadoApp, acaoId: string) {
  return estado.inscricoes.find(
    (i) => i.acaoId === acaoId && i.voluntarioId === estado.voluntario.id,
  );
}

export function estaInscrito(estado: EstadoApp, acaoId: string): boolean {
  return inscricaoDoVoluntario(estado, acaoId) !== undefined;
}

function horariosSeSobrepoem(a: Acao, b: Acao) {
  return new Date(a.inicio) < fimDaAcao(b) && new Date(b.inicio) < fimDaAcao(a);
}

export function inscrever(
  estado: EstadoApp,
  acaoId: string,
  agora: Date,
  gerarId: GeradorDeId = gerarIdPadrao('insc'),
): Resultado<EstadoApp, ErroInscricao> {
  const acao = estado.acoes.find((a) => a.id === acaoId);
  if (!acao) return { ok: false, erro: 'acao-inexistente' };
  if (estaInscrito(estado, acaoId)) return { ok: false, erro: 'ja-inscrito' };
  if (situacaoDaAcao(acao, agora) !== 'aberta') return { ok: false, erro: 'acao-encerrada' };
  if (vagasRestantes(acao, estado.inscricoes) === 0) return { ok: false, erro: 'sem-vagas' };

  const temConflito = estado.inscricoes
    .filter((i) => i.voluntarioId === estado.voluntario.id)
    .map((i) => estado.acoes.find((a) => a.id === i.acaoId))
    .some((outra) => outra !== undefined && horariosSeSobrepoem(acao, outra));
  if (temConflito) return { ok: false, erro: 'conflito-de-horario' };

  const nova: Inscricao = {
    id: gerarId(),
    acaoId,
    voluntarioId: estado.voluntario.id,
    inscritoEm: agora.toISOString(),
  };
  return { ok: true, valor: { ...estado, inscricoes: [...estado.inscricoes, nova] } };
}

export function cancelarInscricao(
  estado: EstadoApp,
  acaoId: string,
  agora: Date,
): Resultado<EstadoApp, ErroInscricao> {
  const inscricao = inscricaoDoVoluntario(estado, acaoId);
  if (!inscricao) return { ok: false, erro: 'nao-inscrito' };

  const acao = estado.acoes.find((a) => a.id === acaoId);
  if (acao && situacaoDaAcao(acao, agora) !== 'aberta') return { ok: false, erro: 'acao-ja-comecou' };

  return {
    ok: true,
    valor: { ...estado, inscricoes: estado.inscricoes.filter((i) => i.id !== inscricao.id) },
  };
}

export type ItemAgenda = {
  acao: Acao;
  inscricao: Inscricao;
  ong: Ong | undefined;
};

export function agendaDoVoluntario(estado: EstadoApp, agora: Date): ItemAgenda[] {
  const minhas = estado.inscricoes.filter((i) => i.voluntarioId === estado.voluntario.id);
  const acoes = minhas
    .map((i) => estado.acoes.find((a) => a.id === i.acaoId))
    .filter((a): a is Acao => a !== undefined && situacaoDaAcao(a, agora) !== 'encerrada');

  return ordenarPorInicio(acoes).map((acao) => ({
    acao,
    inscricao: minhas.find((i) => i.acaoId === acao.id)!,
    ong: estado.ongs.find((o) => o.id === acao.ongId),
  }));
}
