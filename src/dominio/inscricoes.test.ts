import { umaAcao, umaInscricao, umEstado } from '@/testes/fabricas';

import {
  agendaDoVoluntario,
  cancelarInscricao,
  estaInscrito,
  inscrever,
  mensagemDoErro,
} from './inscricoes';

const agora = new Date(2026, 11, 1, 12, 0);
const gerarId = () => 'insc-nova';

describe('inscrever', () => {
  it('inscreve o voluntário em uma ação aberta com vaga', () => {
    const estado = umEstado();
    const resultado = inscrever(estado, 'acao-1', agora, gerarId);

    expect(resultado.ok).toBe(true);
    if (!resultado.ok) return;
    expect(resultado.valor.inscricoes).toEqual([
      { id: 'insc-nova', acaoId: 'acao-1', voluntarioId: 'vol-eu', inscritoEm: agora.toISOString() },
    ]);
    // o estado original não pode ser alterado
    expect(estado.inscricoes).toHaveLength(0);
  });

  it('não deixa se inscrever duas vezes', () => {
    const estado = umEstado({ inscricoes: [umaInscricao()] });
    expect(inscrever(estado, 'acao-1', agora, gerarId)).toEqual({ ok: false, erro: 'ja-inscrito' });
  });

  it('recusa quando a ação não existe', () => {
    expect(inscrever(umEstado(), 'nao-existe', agora, gerarId)).toEqual({
      ok: false,
      erro: 'acao-inexistente',
    });
  });

  it('recusa quando não há mais vagas', () => {
    const estado = umEstado({
      acoes: [umaAcao({ vagas: 1 })],
      inscricoes: [umaInscricao({ voluntarioId: 'vol-2' })],
    });
    expect(inscrever(estado, 'acao-1', agora, gerarId)).toEqual({ ok: false, erro: 'sem-vagas' });
  });

  it('recusa quando a ação já começou', () => {
    const depoisDoInicio = new Date(2026, 11, 5, 9, 30);
    expect(inscrever(umEstado(), 'acao-1', depoisDoInicio, gerarId)).toEqual({
      ok: false,
      erro: 'acao-encerrada',
    });
  });

  it('avisa quando o horário bate com outra ação em que já está inscrito', () => {
    const outra = umaAcao({
      id: 'acao-2',
      titulo: 'Feira de adoção',
      inicio: new Date(2026, 11, 5, 11, 0).toISOString(), // a acao-1 vai das 9h às 12h
      duracaoMin: 120,
    });
    const estado = umEstado({
      acoes: [umaAcao(), outra],
      inscricoes: [umaInscricao({ acaoId: 'acao-1' })],
    });
    expect(inscrever(estado, 'acao-2', agora, gerarId)).toEqual({
      ok: false,
      erro: 'conflito-de-horario',
    });
  });

  it('permite ações em sequência, sem sobreposição', () => {
    const emSeguida = umaAcao({
      id: 'acao-2',
      inicio: new Date(2026, 11, 5, 12, 0).toISOString(),
      duracaoMin: 60,
    });
    const estado = umEstado({
      acoes: [umaAcao(), emSeguida],
      inscricoes: [umaInscricao({ acaoId: 'acao-1' })],
    });
    expect(inscrever(estado, 'acao-2', agora, gerarId).ok).toBe(true);
  });
});

describe('cancelarInscricao', () => {
  it('remove a inscrição antes de a ação começar', () => {
    const estado = umEstado({ inscricoes: [umaInscricao()] });
    const resultado = cancelarInscricao(estado, 'acao-1', agora);
    expect(resultado.ok && resultado.valor.inscricoes).toEqual([]);
  });

  it('não cancela depois que a ação começou', () => {
    const estado = umEstado({ inscricoes: [umaInscricao()] });
    expect(cancelarInscricao(estado, 'acao-1', new Date(2026, 11, 5, 9, 10))).toEqual({
      ok: false,
      erro: 'acao-ja-comecou',
    });
  });

  it('avisa quando não havia inscrição', () => {
    expect(cancelarInscricao(umEstado(), 'acao-1', agora)).toEqual({ ok: false, erro: 'nao-inscrito' });
  });
});

describe('agendaDoVoluntario', () => {
  it('lista só as ações do voluntário que ainda não terminaram, em ordem de data', () => {
    const cedo = umaAcao({ id: 'cedo', inicio: new Date(2026, 11, 3, 8, 0).toISOString() });
    const tarde = umaAcao({ id: 'tarde', inicio: new Date(2026, 11, 10, 8, 0).toISOString() });
    const passada = umaAcao({ id: 'passada', inicio: new Date(2026, 10, 10, 8, 0).toISOString() });
    const deOutro = umaAcao({ id: 'de-outro', inicio: new Date(2026, 11, 4, 8, 0).toISOString() });
    const estado = umEstado({
      acoes: [tarde, cedo, passada, deOutro],
      inscricoes: [
        umaInscricao({ id: '1', acaoId: 'tarde' }),
        umaInscricao({ id: '2', acaoId: 'cedo' }),
        umaInscricao({ id: '3', acaoId: 'passada' }),
        umaInscricao({ id: '4', acaoId: 'de-outro', voluntarioId: 'vol-2' }),
      ],
    });

    const agenda = agendaDoVoluntario(estado, agora);
    expect(agenda.map((item) => item.acao.id)).toEqual(['cedo', 'tarde']);
    expect(agenda[0].ong?.nome).toBe('Associação Mar Limpo');
  });
});

describe('estaInscrito e mensagens', () => {
  it('indica se o voluntário atual está na ação', () => {
    expect(estaInscrito(umEstado({ inscricoes: [umaInscricao()] }), 'acao-1')).toBe(true);
    expect(estaInscrito(umEstado(), 'acao-1')).toBe(false);
  });

  it('tem uma mensagem em português para cada erro', () => {
    expect(mensagemDoErro('sem-vagas')).toBe('As vagas desta ação já foram preenchidas.');
    expect(mensagemDoErro('conflito-de-horario')).toMatch(/mesmo horário/);
  });
});
