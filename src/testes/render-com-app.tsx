import { render } from '@testing-library/react-native';
import type { ReactElement } from 'react';

import { criarRepositorio, type ArmazenamentoChaveValor } from '@/armazenamento/repositorio';
import { AppProvider, type Servicos } from '@/contexto/app-contexto';
import { criarEstadoInicial } from '@/dados/estado-inicial';
import type { EstadoApp } from '@/dominio/tipos';

/** Terça, 01/12/2026 às 10h07. Nos dados iniciais, o mutirão de hoje começa às 10h30. */
export const AGORA_PADRAO = new Date(2026, 11, 1, 10, 7);

function armazenamentoEmMemoria(): ArmazenamentoChaveValor {
  const dados = new Map<string, string>();
  return {
    getItem: (chave) => dados.get(chave) ?? null,
    setItem: (chave, valor) => void dados.set(chave, valor),
    removeItem: (chave) => void dados.delete(chave),
  };
}

type Opcoes = {
  estado?: EstadoApp;
  agora?: Date;
};

/** Renderiza a tela dentro do contexto do app, com serviços falsos e relógio parado. */
export async function renderComApp(ui: ReactElement, opcoes: Opcoes = {}) {
  const agora = opcoes.agora ?? AGORA_PADRAO;
  const estado = opcoes.estado ?? { ...criarEstadoInicial(agora), perfil: 'voluntario' as const };
  const lembretes = {
    agendar: jest.fn(async () => {}),
    cancelar: jest.fn(async () => {}),
  };
  const repositorio = criarRepositorio(armazenamentoEmMemoria());
  const servicos: Servicos = { repositorio, relogio: () => agora, lembretes };

  const resultado = await render(
    <AppProvider servicos={servicos} estadoInicial={estado}>
      {ui}
    </AppProvider>,
  );
  return { ...resultado, lembretes, repositorio };
}
