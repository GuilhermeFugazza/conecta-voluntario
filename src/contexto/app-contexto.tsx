import { createContext, use, useRef, useState, type ReactNode } from 'react';

import type { Repositorio } from '@/armazenamento/repositorio';
import { criarEstadoInicial } from '@/dados/estado-inicial';
import { criarAcao as criarAcaoNoEstado, type FormNovaAcao, type ResultadoCadastro } from '@/dominio/cadastro-acao';
import { cancelarInscricao, inscrever as inscreverNoEstado, type ErroInscricao } from '@/dominio/inscricoes';
import { planejarLembrete, type Lembrete } from '@/dominio/lembretes';
import {
  alternarPresencaManual,
  confirmarPresenca as confirmarNoEstado,
  liberarPresenca as liberarNoEstado,
  type ErroPresenca,
} from '@/dominio/presenca';
import type { Acao, EstadoApp, Perfil, Resultado } from '@/dominio/tipos';

export type ServicoDeLembretes = {
  agendar(acao: Acao, lembrete: Lembrete): Promise<void>;
  cancelar(acaoId: string): Promise<void>;
};

export type Servicos = {
  repositorio: Repositorio;
  relogio: () => Date;
  lembretes: ServicoDeLembretes;
};

type ResultadoAcao<E extends string> = Resultado<EstadoApp, E>;

type ValorDoContexto = {
  estado: EstadoApp;
  agora: () => Date;
  entrar(perfil: Perfil, nome?: string): void;
  sair(): void;
  atualizarNome(nome: string): void;
  inscrever(acaoId: string): ResultadoAcao<ErroInscricao>;
  cancelar(acaoId: string): ResultadoAcao<ErroInscricao>;
  confirmarPresenca(acaoId: string, codigo: string): ResultadoAcao<ErroPresenca>;
  liberarPresenca(acaoId: string): ResultadoAcao<ErroPresenca>;
  alternarPresenca(acaoId: string, voluntarioId: string): ResultadoAcao<ErroPresenca>;
  criarAcao(form: FormNovaAcao): ResultadoCadastro;
  restaurarDemonstracao(): void;
};

const AppContexto = createContext<ValorDoContexto | null>(null);

type Props = {
  servicos: Servicos;
  /** usado nos testes para começar de um estado conhecido */
  estadoInicial?: EstadoApp;
  children: ReactNode;
};

export function AppProvider({ servicos, estadoInicial, children }: Props) {
  const { repositorio, relogio, lembretes } = servicos;
  const [estado, setEstado] = useState<EstadoApp>(
    () => estadoInicial ?? repositorio.carregar() ?? criarEstadoInicial(relogio()),
  );
  // guarda a versão mais recente para duas ações seguidas não usarem um estado velho
  const atual = useRef(estado);

  function gravar(novo: EstadoApp) {
    atual.current = novo;
    setEstado(novo);
    repositorio.salvar(novo);
  }

  function aplicar<R extends { ok: boolean }>(resultado: R): R {
    if (resultado.ok) gravar((resultado as unknown as { valor: EstadoApp }).valor);
    return resultado;
  }

  const valor: ValorDoContexto = {
    estado,
    agora: relogio,

    entrar(perfil, nome) {
      const voluntario = nome ? { ...atual.current.voluntario, nome: nome.trim() } : atual.current.voluntario;
      gravar({
        ...atual.current,
        perfil,
        voluntario,
        voluntarios: atual.current.voluntarios.map((v) => (v.id === voluntario.id ? voluntario : v)),
      });
    },

    sair() {
      gravar({ ...atual.current, perfil: null });
    },

    atualizarNome(nome) {
      const voluntario = { ...atual.current.voluntario, nome: nome.trim() };
      gravar({
        ...atual.current,
        voluntario,
        voluntarios: atual.current.voluntarios.map((v) => (v.id === voluntario.id ? voluntario : v)),
      });
    },

    inscrever(acaoId) {
      const agora = relogio();
      const resultado = aplicar(inscreverNoEstado(atual.current, acaoId, agora));
      if (resultado.ok) {
        const acao = resultado.valor.acoes.find((a) => a.id === acaoId)!;
        const lembrete = planejarLembrete(acao, agora);
        if (lembrete) lembretes.agendar(acao, lembrete).catch(() => {});
      }
      return resultado;
    },

    cancelar(acaoId) {
      const resultado = aplicar(cancelarInscricao(atual.current, acaoId, relogio()));
      if (resultado.ok) lembretes.cancelar(acaoId).catch(() => {});
      return resultado;
    },

    confirmarPresenca(acaoId, codigo) {
      return aplicar(confirmarNoEstado(atual.current, acaoId, codigo, relogio()));
    },

    liberarPresenca(acaoId) {
      return aplicar(liberarNoEstado(atual.current, acaoId, relogio()));
    },

    alternarPresenca(acaoId, voluntarioId) {
      return aplicar(alternarPresencaManual(atual.current, acaoId, voluntarioId, relogio()));
    },

    criarAcao(form) {
      return aplicar(criarAcaoNoEstado(atual.current, form, relogio()));
    },

    restaurarDemonstracao() {
      const perfil = atual.current.perfil;
      const nome = atual.current.voluntario.nome;
      const novo = criarEstadoInicial(relogio());
      const voluntario = { ...novo.voluntario, nome };
      gravar({
        ...novo,
        perfil,
        voluntario,
        voluntarios: novo.voluntarios.map((v) => (v.id === voluntario.id ? voluntario : v)),
      });
    },
  };

  return <AppContexto value={valor}>{children}</AppContexto>;
}

export function useApp(): ValorDoContexto {
  const valor = use(AppContexto);
  if (!valor) throw new Error('useApp precisa estar dentro do AppProvider');
  return valor;
}
