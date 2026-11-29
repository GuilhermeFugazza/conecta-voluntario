import { umEstado } from '@/testes/fabricas';

import { criarAcao, formularioVazio, montarDataHora, validarNovaAcao, type FormNovaAcao } from './cadastro-acao';

const agora = new Date(2026, 11, 1, 12, 0);

const valido: FormNovaAcao = {
  titulo: 'Contação de histórias',
  causa: 'educacao',
  descricao: 'Leitura com as crianças da creche do bairro.',
  local: 'Creche Cordeiros, Itajaí',
  data: '10/12/2026',
  hora: '14:30',
  duracaoMin: 120,
  vagas: '6',
};

describe('montarDataHora', () => {
  it('junta data e hora digitadas', () => {
    expect(montarDataHora('10/12/2026', '14:30')).toEqual(new Date(2026, 11, 10, 14, 30));
  });

  it('recusa datas e horas que não existem', () => {
    expect(montarDataHora('31/02/2026', '10:00')).toBeNull();
    expect(montarDataHora('10/12/2026', '25:00')).toBeNull();
    expect(montarDataHora('10/12', '10:00')).toBeNull();
  });
});

describe('validarNovaAcao', () => {
  it('não aponta erro em um formulário bem preenchido', () => {
    expect(validarNovaAcao(valido, agora)).toEqual({});
  });

  it('aponta todos os campos obrigatórios do formulário vazio', () => {
    const erros = validarNovaAcao(formularioVazio(), agora);
    expect(Object.keys(erros).sort()).toEqual(
      ['causa', 'data', 'descricao', 'duracaoMin', 'hora', 'local', 'titulo', 'vagas'].sort(),
    );
  });

  it('exige título com pelo menos 5 letras', () => {
    expect(validarNovaAcao({ ...valido, titulo: ' Oi ' }, agora).titulo).toBeDefined();
  });

  it('não aceita ação no passado', () => {
    expect(validarNovaAcao({ ...valido, data: '30/11/2026' }, agora).data).toBe(
      'A ação precisa ser em uma data futura.',
    );
  });

  it('aceita de 1 a 500 vagas, só números inteiros', () => {
    expect(validarNovaAcao({ ...valido, vagas: '0' }, agora).vagas).toBeDefined();
    expect(validarNovaAcao({ ...valido, vagas: '501' }, agora).vagas).toBeDefined();
    expect(validarNovaAcao({ ...valido, vagas: '2.5' }, agora).vagas).toBeDefined();
    expect(validarNovaAcao({ ...valido, vagas: '500' }, agora).vagas).toBeUndefined();
  });
});

describe('criarAcao', () => {
  it('adiciona a ação na ONG que está usando o app', () => {
    const resultado = criarAcao(umEstado({ acoes: [] }), valido, agora, () => 'acao-nova');
    expect(resultado.ok).toBe(true);
    if (!resultado.ok) return;

    expect(resultado.acao).toEqual({
      id: 'acao-nova',
      ongId: 'ong-1',
      titulo: 'Contação de histórias',
      causa: 'educacao',
      descricao: 'Leitura com as crianças da creche do bairro.',
      local: 'Creche Cordeiros, Itajaí',
      inicio: new Date(2026, 11, 10, 14, 30).toISOString(),
      duracaoMin: 120,
      vagas: 6,
    });
    expect(resultado.valor.acoes).toHaveLength(1);
  });

  it('devolve os erros e não altera nada quando o formulário é inválido', () => {
    const estado = umEstado({ acoes: [] });
    const resultado = criarAcao(estado, { ...valido, titulo: '' }, agora, () => 'x');
    expect(resultado.ok).toBe(false);
    expect(!resultado.ok && resultado.erros.titulo).toBeDefined();
  });
});
