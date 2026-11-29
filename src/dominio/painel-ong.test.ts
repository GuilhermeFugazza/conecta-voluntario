import { umaAcao, umaInscricao, umEstado } from '@/testes/fabricas';

import { acoesDaOng, escalaDaAcao } from './painel-ong';

const agora = new Date(2026, 11, 5, 10, 0);

const estado = umEstado({
  voluntarios: [
    { id: 'vol-eu', nome: 'Ana Souza' },
    { id: 'vol-2', nome: 'Bruno Lima' },
    { id: 'vol-3', nome: 'Carla Dias' },
  ],
  acoes: [
    umaAcao({ id: 'agora', inicio: new Date(2026, 11, 5, 9, 0).toISOString(), vagas: 4 }),
    umaAcao({ id: 'futura', inicio: new Date(2026, 11, 20, 9, 0).toISOString() }),
    umaAcao({ id: 'antiga', inicio: new Date(2026, 10, 1, 9, 0).toISOString() }),
    umaAcao({ id: 'mais-antiga', inicio: new Date(2026, 9, 1, 9, 0).toISOString() }),
    umaAcao({ id: 'de-outra-ong', ongId: 'ong-2' }),
  ],
  inscricoes: [
    umaInscricao({ id: '1', acaoId: 'agora', voluntarioId: 'vol-3' }),
    umaInscricao({ id: '2', acaoId: 'agora', voluntarioId: 'vol-eu', presencaConfirmadaEm: agora.toISOString() }),
    umaInscricao({ id: '3', acaoId: 'agora', voluntarioId: 'vol-2' }),
  ],
});

describe('acoesDaOng', () => {
  it('separa próximas e encerradas, só da ONG que está usando o app', () => {
    const { proximas, encerradas } = acoesDaOng(estado, agora);
    expect(proximas.map((r) => r.acao.id)).toEqual(['agora', 'futura']);
    expect(encerradas.map((r) => r.acao.id)).toEqual(['antiga', 'mais-antiga']);
  });

  it('conta inscritos, presentes e vagas de cada ação', () => {
    const [emAndamento] = acoesDaOng(estado, agora).proximas;
    expect(emAndamento).toMatchObject({ inscritos: 3, presentes: 1, vagasRestantes: 1 });
  });
});

describe('escalaDaAcao', () => {
  it('lista os inscritos em ordem alfabética com a situação da presença', () => {
    const escala = escalaDaAcao(estado, 'agora');
    expect(escala.map((linha) => [linha.voluntario.nome, linha.presente])).toEqual([
      ['Ana Souza', true],
      ['Bruno Lima', false],
      ['Carla Dias', false],
    ]);
  });

  it('fica vazia quando ninguém se inscreveu', () => {
    expect(escalaDaAcao(estado, 'futura')).toEqual([]);
  });
});
