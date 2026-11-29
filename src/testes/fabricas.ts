import type { Acao, EstadoApp, Inscricao } from '@/dominio/tipos';

// Funções que montam objetos de exemplo para os testes, mudando só o que cada teste precisa.

export function umaAcao(dados: Partial<Acao> = {}): Acao {
  return {
    id: 'acao-1',
    ongId: 'ong-1',
    titulo: 'Mutirão de limpeza da praia',
    causa: 'meio-ambiente',
    descricao: 'Recolhimento de lixo na faixa de areia.',
    local: 'Praia Brava, Itajaí',
    inicio: new Date(2026, 11, 5, 9, 0).toISOString(),
    duracaoMin: 180,
    vagas: 10,
    ...dados,
  };
}

export function umaInscricao(dados: Partial<Inscricao> = {}): Inscricao {
  return {
    id: 'insc-1',
    acaoId: 'acao-1',
    voluntarioId: 'vol-eu',
    inscritoEm: new Date(2026, 10, 30, 10, 0).toISOString(),
    ...dados,
  };
}

export function umEstado(dados: Partial<EstadoApp> = {}): EstadoApp {
  return {
    perfil: 'voluntario',
    voluntario: { id: 'vol-eu', nome: 'Ana Souza' },
    ongId: 'ong-1',
    ongs: [
      { id: 'ong-1', nome: 'Associação Mar Limpo', cidade: 'Itajaí' },
      { id: 'ong-2', nome: 'Projeto Patas Amigas', cidade: 'Itajaí' },
    ],
    voluntarios: [
      { id: 'vol-eu', nome: 'Ana Souza' },
      { id: 'vol-2', nome: 'Bruno Lima' },
    ],
    acoes: [umaAcao()],
    inscricoes: [],
    ...dados,
  };
}
