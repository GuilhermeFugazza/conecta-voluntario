import { umEstado } from '@/testes/fabricas';

import { criarRepositorio, type ArmazenamentoChaveValor } from './repositorio';

function armazenamentoEmMemoria(): ArmazenamentoChaveValor & { dados: Map<string, string> } {
  const dados = new Map<string, string>();
  return {
    dados,
    getItem: (chave) => dados.get(chave) ?? null,
    setItem: (chave, valor) => void dados.set(chave, valor),
    removeItem: (chave) => void dados.delete(chave),
  };
}

describe('repositório do estado do app', () => {
  it('devolve null quando ainda não há nada salvo', () => {
    expect(criarRepositorio(armazenamentoEmMemoria()).carregar()).toBeNull();
  });

  it('salva e carrega o mesmo estado', () => {
    const repositorio = criarRepositorio(armazenamentoEmMemoria());
    const estado = umEstado();
    repositorio.salvar(estado);
    expect(repositorio.carregar()).toEqual(estado);
  });

  it('ignora dados corrompidos em vez de quebrar o app', () => {
    const armazenamento = armazenamentoEmMemoria();
    armazenamento.setItem('conecta-voluntario:estado', '{isso não é json');
    expect(criarRepositorio(armazenamento).carregar()).toBeNull();
  });

  it('ignora dados salvos por uma versão antiga do formato', () => {
    const armazenamento = armazenamentoEmMemoria();
    armazenamento.setItem('conecta-voluntario:estado', JSON.stringify({ versao: 0, estado: {} }));
    expect(criarRepositorio(armazenamento).carregar()).toBeNull();
  });

  it('apaga tudo ao limpar', () => {
    const armazenamento = armazenamentoEmMemoria();
    const repositorio = criarRepositorio(armazenamento);
    repositorio.salvar(umEstado());
    repositorio.limpar();
    expect(armazenamento.dados.size).toBe(0);
  });
});
