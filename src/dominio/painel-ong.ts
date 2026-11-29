import { ordenarPorInicio, situacaoDaAcao, vagasRestantes } from './acoes';
import type { Acao, EstadoApp, Inscricao, Voluntario } from './tipos';

export type ResumoAcaoOng = {
  acao: Acao;
  inscritos: number;
  presentes: number;
  vagasRestantes: number;
};

export type LinhaEscala = {
  inscricao: Inscricao;
  voluntario: Voluntario;
  presente: boolean;
};

function resumir(estado: EstadoApp, acao: Acao): ResumoAcaoOng {
  const daAcao = estado.inscricoes.filter((i) => i.acaoId === acao.id);
  return {
    acao,
    inscritos: daAcao.length,
    presentes: daAcao.filter((i) => i.presencaConfirmadaEm).length,
    vagasRestantes: vagasRestantes(acao, estado.inscricoes),
  };
}

export function acoesDaOng(estado: EstadoApp, agora: Date) {
  const minhas = ordenarPorInicio(estado.acoes.filter((a) => a.ongId === estado.ongId));
  const proximas = minhas.filter((a) => situacaoDaAcao(a, agora) !== 'encerrada');
  const encerradas = minhas.filter((a) => situacaoDaAcao(a, agora) === 'encerrada').reverse();

  return {
    proximas: proximas.map((a) => resumir(estado, a)),
    encerradas: encerradas.map((a) => resumir(estado, a)),
  };
}

export function escalaDaAcao(estado: EstadoApp, acaoId: string): LinhaEscala[] {
  return estado.inscricoes
    .filter((i) => i.acaoId === acaoId)
    .map((inscricao) => ({
      inscricao,
      voluntario: estado.voluntarios.find((v) => v.id === inscricao.voluntarioId) ?? {
        id: inscricao.voluntarioId,
        nome: 'Voluntário',
      },
      presente: Boolean(inscricao.presencaConfirmadaEm),
    }))
    .sort((a, b) => a.voluntario.nome.localeCompare(b.voluntario.nome, 'pt-BR'));
}
