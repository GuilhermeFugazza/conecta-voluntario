import { umaAcao, umaInscricao } from '@/testes/fabricas';

import {
  contagemRegressiva,
  filtrarAcoesDisponiveis,
  fimDaAcao,
  nomeDaCausa,
  situacaoDaAcao,
  vagasRestantes,
} from './acoes';

const ongs = [
  { id: 'ong-1', nome: 'Associação Mar Limpo', cidade: 'Itajaí' },
  { id: 'ong-2', nome: 'Projeto Patas Amigas', cidade: 'Itajaí' },
];

describe('fimDaAcao', () => {
  it('soma a duração ao horário de início', () => {
    const acao = umaAcao({ inicio: new Date(2026, 11, 5, 9, 0).toISOString(), duracaoMin: 150 });
    expect(fimDaAcao(acao)).toEqual(new Date(2026, 11, 5, 11, 30));
  });
});

describe('vagasRestantes', () => {
  it('desconta só as inscrições da própria ação', () => {
    const acao = umaAcao({ id: 'acao-1', vagas: 5 });
    const inscricoes = [
      umaInscricao({ id: 'i1', acaoId: 'acao-1', voluntarioId: 'a' }),
      umaInscricao({ id: 'i2', acaoId: 'acao-1', voluntarioId: 'b' }),
      umaInscricao({ id: 'i3', acaoId: 'outra', voluntarioId: 'c' }),
    ];
    expect(vagasRestantes(acao, inscricoes)).toBe(3);
  });

  it('nunca fica negativo', () => {
    const acao = umaAcao({ vagas: 1 });
    const inscricoes = [umaInscricao({ id: 'i1' }), umaInscricao({ id: 'i2', voluntarioId: 'b' })];
    expect(vagasRestantes(acao, inscricoes)).toBe(0);
  });
});

describe('situacaoDaAcao', () => {
  const acao = umaAcao({ inicio: new Date(2026, 11, 5, 9, 0).toISOString(), duracaoMin: 120 });

  it('está aberta antes de começar', () => {
    expect(situacaoDaAcao(acao, new Date(2026, 11, 5, 8, 59))).toBe('aberta');
  });

  it('está acontecendo entre o início e o fim', () => {
    expect(situacaoDaAcao(acao, new Date(2026, 11, 5, 9, 0))).toBe('acontecendo');
    expect(situacaoDaAcao(acao, new Date(2026, 11, 5, 10, 59))).toBe('acontecendo');
  });

  it('está encerrada depois do fim', () => {
    expect(situacaoDaAcao(acao, new Date(2026, 11, 5, 11, 0))).toBe('encerrada');
  });
});

describe('filtrarAcoesDisponiveis', () => {
  const agora = new Date(2026, 11, 1, 12, 0);
  const limpeza = umaAcao({
    id: 'limpeza',
    titulo: 'Mutirão de limpeza da praia',
    causa: 'meio-ambiente',
    local: 'Praia Brava',
    inicio: new Date(2026, 11, 6, 8, 0).toISOString(),
  });
  const feira = umaAcao({
    id: 'feira',
    ongId: 'ong-2',
    titulo: 'Feira de adoção',
    causa: 'animais',
    local: 'Praça Vidal Ramos',
    inicio: new Date(2026, 11, 3, 14, 0).toISOString(),
  });
  const passada = umaAcao({
    id: 'passada',
    titulo: 'Reforço escolar',
    causa: 'educacao',
    inicio: new Date(2026, 10, 20, 14, 0).toISOString(),
  });
  const acoes = [limpeza, feira, passada];

  it('esconde ações que já começaram e ordena pela data', () => {
    const resultado = filtrarAcoesDisponiveis(acoes, ongs, {}, agora);
    expect(resultado.map((a) => a.id)).toEqual(['feira', 'limpeza']);
  });

  it('filtra pela causa escolhida', () => {
    const resultado = filtrarAcoesDisponiveis(acoes, ongs, { causa: 'animais' }, agora);
    expect(resultado.map((a) => a.id)).toEqual(['feira']);
  });

  it('busca sem diferenciar acentos e maiúsculas', () => {
    expect(filtrarAcoesDisponiveis(acoes, ongs, { busca: 'MUTIRAO' }, agora)).toHaveLength(1);
    expect(filtrarAcoesDisponiveis(acoes, ongs, { busca: 'praca vidal' }, agora)[0].id).toBe('feira');
  });

  it('também encontra pelo nome da ONG', () => {
    const resultado = filtrarAcoesDisponiveis(acoes, ongs, { busca: 'patas' }, agora);
    expect(resultado.map((a) => a.id)).toEqual(['feira']);
  });
});

describe('nomeDaCausa', () => {
  it('traduz o identificador para o texto da tela', () => {
    expect(nomeDaCausa('meio-ambiente')).toBe('Meio ambiente');
    expect(nomeDaCausa('assistencia-social')).toBe('Assistência social');
  });
});

describe('contagemRegressiva', () => {
  const acao = umaAcao({ inicio: new Date(2026, 11, 5, 9, 0).toISOString(), duracaoMin: 180 });

  it('mostra os minutos que faltam quando começa em menos de 1 hora', () => {
    expect(contagemRegressiva(acao, new Date(2026, 11, 5, 8, 37))).toBe('Começa em 23 min');
  });

  it('mostra horas e minutos quando começa ainda hoje', () => {
    expect(contagemRegressiva(acao, new Date(2026, 11, 5, 6, 45))).toBe('Começa em 2h15');
  });

  it('avisa quando a ação já está acontecendo', () => {
    expect(contagemRegressiva(acao, new Date(2026, 11, 5, 10, 0))).toBe('Acontecendo agora');
  });

  it('não mostra contagem quando faltam 24 horas ou mais', () => {
    expect(contagemRegressiva(acao, new Date(2026, 11, 4, 9, 0))).toBeNull();
  });

  it('não mostra contagem depois que a ação termina', () => {
    expect(contagemRegressiva(acao, new Date(2026, 11, 5, 12, 0))).toBeNull();
  });
});
