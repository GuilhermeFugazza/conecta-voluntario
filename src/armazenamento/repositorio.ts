import type { EstadoApp } from '@/dominio/tipos';

/** Mesmo formato do localStorage, assim dá para trocar a implementação nos testes. */
export type ArmazenamentoChaveValor = {
  getItem(chave: string): string | null;
  setItem(chave: string, valor: string): void;
  removeItem(chave: string): void;
};

export type Repositorio = {
  carregar(): EstadoApp | null;
  salvar(estado: EstadoApp): void;
  limpar(): void;
};

const CHAVE = 'conecta-voluntario:estado';
const VERSAO = 1;

export function criarRepositorio(armazenamento: ArmazenamentoChaveValor): Repositorio {
  return {
    carregar() {
      const texto = armazenamento.getItem(CHAVE);
      if (!texto) return null;
      try {
        const salvo = JSON.parse(texto);
        if (salvo?.versao !== VERSAO) return null;
        return salvo.estado as EstadoApp;
      } catch {
        return null;
      }
    },
    salvar(estado) {
      armazenamento.setItem(CHAVE, JSON.stringify({ versao: VERSAO, estado }));
    },
    limpar() {
      armazenamento.removeItem(CHAVE);
    },
  };
}
