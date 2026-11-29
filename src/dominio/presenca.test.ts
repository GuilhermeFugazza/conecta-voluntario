import { umaAcao, umaInscricao, umEstado } from '@/testes/fabricas';

import {
  alternarPresencaManual,
  confirmarPresenca,
  conteudoDoQrCode,
  gerarCodigoPresenca,
  lerQrCode,
  liberarPresenca,
  presencaDisponivel,
} from './presenca';

// a ação de exemplo vai de 05/12 às 9h até 12h
const duranteAcao = new Date(2026, 11, 5, 9, 15);
const semanaAntes = new Date(2026, 10, 28, 9, 0);

describe('gerarCodigoPresenca', () => {
  it('gera 6 caracteres sem letras que confundem (O, I, 0, 1)', () => {
    const codigo = gerarCodigoPresenca();
    expect(codigo).toMatch(/^[A-HJ-NP-Z2-9]{6}$/);
  });

  it('usa a função de sorteio recebida, o que permite testar', () => {
    expect(gerarCodigoPresenca(() => 0)).toBe('AAAAAA');
  });
});

describe('presencaDisponivel', () => {
  const acao = umaAcao();

  it('abre 30 minutos antes do início', () => {
    expect(presencaDisponivel(acao, new Date(2026, 11, 5, 8, 29))).toBe(false);
    expect(presencaDisponivel(acao, new Date(2026, 11, 5, 8, 30))).toBe(true);
  });

  it('fecha 2 horas depois do fim', () => {
    expect(presencaDisponivel(acao, new Date(2026, 11, 5, 14, 0))).toBe(true);
    expect(presencaDisponivel(acao, new Date(2026, 11, 5, 14, 1))).toBe(false);
  });
});

describe('liberarPresenca', () => {
  it('a ONG gera o código no dia da ação', () => {
    const resultado = liberarPresenca(umEstado(), 'acao-1', duranteAcao, () => 0);
    expect(resultado.ok && resultado.valor.acoes[0].codigoPresenca).toBe('AAAAAA');
  });

  it('mantém o mesmo código se já tinha sido liberado', () => {
    const estado = umEstado({ acoes: [umaAcao({ codigoPresenca: 'XYZ234' })] });
    const resultado = liberarPresenca(estado, 'acao-1', duranteAcao, () => 0);
    expect(resultado.ok && resultado.valor.acoes[0].codigoPresenca).toBe('XYZ234');
  });

  it('não libera fora do dia da ação', () => {
    expect(liberarPresenca(umEstado(), 'acao-1', semanaAntes)).toEqual({
      ok: false,
      erro: 'fora-do-horario',
    });
  });
});

describe('confirmarPresenca', () => {
  const estadoLiberado = umEstado({
    acoes: [umaAcao({ codigoPresenca: 'K7P2QM' })],
    inscricoes: [umaInscricao()],
  });

  it('confirma quando o código está certo', () => {
    const resultado = confirmarPresenca(estadoLiberado, 'acao-1', 'K7P2QM', duranteAcao);
    expect(resultado.ok && resultado.valor.inscricoes[0].presencaConfirmadaEm).toBe(
      duranteAcao.toISOString(),
    );
  });

  it('aceita o código com letras minúsculas e espaços', () => {
    expect(confirmarPresenca(estadoLiberado, 'acao-1', ' k7p 2qm ', duranteAcao).ok).toBe(true);
  });

  it('recusa código errado', () => {
    expect(confirmarPresenca(estadoLiberado, 'acao-1', 'AAAAAA', duranteAcao)).toEqual({
      ok: false,
      erro: 'codigo-invalido',
    });
  });

  it('recusa quem não está inscrito', () => {
    const estado = { ...estadoLiberado, inscricoes: [] };
    expect(confirmarPresenca(estado, 'acao-1', 'K7P2QM', duranteAcao)).toEqual({
      ok: false,
      erro: 'nao-inscrito',
    });
  });

  it('recusa quando a ONG ainda não liberou o código', () => {
    const estado = umEstado({ inscricoes: [umaInscricao()] });
    expect(confirmarPresenca(estado, 'acao-1', 'K7P2QM', duranteAcao)).toEqual({
      ok: false,
      erro: 'presenca-nao-liberada',
    });
  });

  it('recusa fora do horário da ação', () => {
    expect(confirmarPresenca(estadoLiberado, 'acao-1', 'K7P2QM', semanaAntes)).toEqual({
      ok: false,
      erro: 'fora-do-horario',
    });
  });

  it('não confirma duas vezes', () => {
    const estado = umEstado({
      acoes: [umaAcao({ codigoPresenca: 'K7P2QM' })],
      inscricoes: [umaInscricao({ presencaConfirmadaEm: duranteAcao.toISOString() })],
    });
    expect(confirmarPresenca(estado, 'acao-1', 'K7P2QM', duranteAcao)).toEqual({
      ok: false,
      erro: 'presenca-ja-confirmada',
    });
  });
});

describe('QR code', () => {
  it('monta e lê o conteúdo do QR code da ação', () => {
    const acao = umaAcao({ id: 'acao-9', codigoPresenca: 'K7P2QM' });
    const conteudo = conteudoDoQrCode(acao);
    expect(conteudo).toBe('conectavoluntario://presenca/acao-9/K7P2QM');
    expect(lerQrCode(conteudo)).toEqual({ acaoId: 'acao-9', codigo: 'K7P2QM' });
  });

  it('ignora QR codes que não são do app', () => {
    expect(lerQrCode('https://www.google.com')).toBeNull();
    expect(lerQrCode('conectavoluntario://presenca/so-a-acao')).toBeNull();
  });
});

describe('alternarPresencaManual', () => {
  it('a ONG marca e desmarca a presença de um inscrito na escala', () => {
    const estado = umEstado({ inscricoes: [umaInscricao({ voluntarioId: 'vol-2' })] });
    const marcado = alternarPresencaManual(estado, 'acao-1', 'vol-2', duranteAcao);
    expect(marcado.ok && marcado.valor.inscricoes[0].presencaConfirmadaEm).toBe(
      duranteAcao.toISOString(),
    );
    if (!marcado.ok) return;
    const desmarcado = alternarPresencaManual(marcado.valor, 'acao-1', 'vol-2', duranteAcao);
    expect(desmarcado.ok && desmarcado.valor.inscricoes[0].presencaConfirmadaEm).toBeUndefined();
  });

  it('não marca presença antes do dia da ação', () => {
    const estado = umEstado({ inscricoes: [umaInscricao({ voluntarioId: 'vol-2' })] });
    expect(alternarPresencaManual(estado, 'acao-1', 'vol-2', semanaAntes)).toEqual({
      ok: false,
      erro: 'fora-do-horario',
    });
  });
});
