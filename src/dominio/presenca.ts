import { fimDaAcao } from './acoes';
import type { Acao, EstadoApp, Resultado } from './tipos';

export type ErroPresenca =
  | 'acao-inexistente'
  | 'nao-inscrito'
  | 'presenca-nao-liberada'
  | 'fora-do-horario'
  | 'codigo-invalido'
  | 'presenca-ja-confirmada';

const MENSAGENS: Record<ErroPresenca, string> = {
  'acao-inexistente': 'Não encontramos esta ação.',
  'nao-inscrito': 'Você não está inscrito nesta ação.',
  'presenca-nao-liberada': 'A ONG ainda não liberou a presença. Peça o código para a coordenação.',
  'fora-do-horario': 'A presença só pode ser registrada no dia da ação, perto do horário dela.',
  'codigo-invalido': 'Código incorreto. Confira com a coordenação da ação.',
  'presenca-ja-confirmada': 'Sua presença nesta ação já está confirmada.',
};

export function mensagemDoErroPresenca(erro: ErroPresenca): string {
  return MENSAGENS[erro];
}

// Sem O, I, 0 e 1 para ninguém confundir na hora de digitar.
const ALFABETO = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const TAMANHO_CODIGO = 6;
const ABRE_ANTES_MIN = 30;
const FECHA_DEPOIS_MIN = 120;
const PREFIXO_QR = 'conectavoluntario://presenca/';

export function gerarCodigoPresenca(sortear: () => number = Math.random): string {
  let codigo = '';
  for (let i = 0; i < TAMANHO_CODIGO; i++) {
    codigo += ALFABETO[Math.floor(sortear() * ALFABETO.length)];
  }
  return codigo;
}

export function presencaDisponivel(acao: Acao, agora: Date): boolean {
  const abre = new Date(acao.inicio).getTime() - ABRE_ANTES_MIN * 60_000;
  const fecha = fimDaAcao(acao).getTime() + FECHA_DEPOIS_MIN * 60_000;
  return agora.getTime() >= abre && agora.getTime() <= fecha;
}

function atualizarAcao(estado: EstadoApp, acaoId: string, mudanca: Partial<Acao>): EstadoApp {
  return {
    ...estado,
    acoes: estado.acoes.map((a) => (a.id === acaoId ? { ...a, ...mudanca } : a)),
  };
}

export function liberarPresenca(
  estado: EstadoApp,
  acaoId: string,
  agora: Date,
  sortear: () => number = Math.random,
): Resultado<EstadoApp, ErroPresenca> {
  const acao = estado.acoes.find((a) => a.id === acaoId);
  if (!acao) return { ok: false, erro: 'acao-inexistente' };
  if (!presencaDisponivel(acao, agora)) return { ok: false, erro: 'fora-do-horario' };
  if (acao.codigoPresenca) return { ok: true, valor: estado };

  return { ok: true, valor: atualizarAcao(estado, acaoId, { codigoPresenca: gerarCodigoPresenca(sortear) }) };
}

function limparCodigo(codigo: string) {
  return codigo.replace(/\s/g, '').toUpperCase();
}

export function confirmarPresenca(
  estado: EstadoApp,
  acaoId: string,
  codigoDigitado: string,
  agora: Date,
): Resultado<EstadoApp, ErroPresenca> {
  const acao = estado.acoes.find((a) => a.id === acaoId);
  if (!acao) return { ok: false, erro: 'acao-inexistente' };

  const inscricao = estado.inscricoes.find(
    (i) => i.acaoId === acaoId && i.voluntarioId === estado.voluntario.id,
  );
  if (!inscricao) return { ok: false, erro: 'nao-inscrito' };
  if (inscricao.presencaConfirmadaEm) return { ok: false, erro: 'presenca-ja-confirmada' };
  if (!presencaDisponivel(acao, agora)) return { ok: false, erro: 'fora-do-horario' };
  if (!acao.codigoPresenca) return { ok: false, erro: 'presenca-nao-liberada' };
  if (limparCodigo(codigoDigitado) !== acao.codigoPresenca) return { ok: false, erro: 'codigo-invalido' };

  return {
    ok: true,
    valor: {
      ...estado,
      inscricoes: estado.inscricoes.map((i) =>
        i.id === inscricao.id ? { ...i, presencaConfirmadaEm: agora.toISOString() } : i,
      ),
    },
  };
}

export function alternarPresencaManual(
  estado: EstadoApp,
  acaoId: string,
  voluntarioId: string,
  agora: Date,
): Resultado<EstadoApp, ErroPresenca> {
  const acao = estado.acoes.find((a) => a.id === acaoId);
  if (!acao) return { ok: false, erro: 'acao-inexistente' };

  const inscricao = estado.inscricoes.find(
    (i) => i.acaoId === acaoId && i.voluntarioId === voluntarioId,
  );
  if (!inscricao) return { ok: false, erro: 'nao-inscrito' };

  const jaComecouAJanela = agora.getTime() >= new Date(acao.inicio).getTime() - ABRE_ANTES_MIN * 60_000;
  if (!jaComecouAJanela) return { ok: false, erro: 'fora-do-horario' };

  return {
    ok: true,
    valor: {
      ...estado,
      inscricoes: estado.inscricoes.map((i) => {
        if (i.id !== inscricao.id) return i;
        if (i.presencaConfirmadaEm) {
          const { presencaConfirmadaEm, ...semPresenca } = i;
          return semPresenca;
        }
        return { ...i, presencaConfirmadaEm: agora.toISOString() };
      }),
    },
  };
}

export function conteudoDoQrCode(acao: Acao): string {
  return `${PREFIXO_QR}${acao.id}/${acao.codigoPresenca ?? ''}`;
}

export function lerQrCode(texto: string): { acaoId: string; codigo: string } | null {
  if (!texto.startsWith(PREFIXO_QR)) return null;
  const [acaoId, codigo] = texto.slice(PREFIXO_QR.length).split('/');
  if (!acaoId || !codigo) return null;
  return { acaoId, codigo };
}
