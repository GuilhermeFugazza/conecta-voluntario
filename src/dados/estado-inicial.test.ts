import { situacaoDaAcao, vagasRestantes } from '@/dominio/acoes';
import { historicoDeHoras } from '@/dominio/horas';
import { presencaDisponivel } from '@/dominio/presenca';

import { criarEstadoInicial } from './estado-inicial';

const agora = new Date(2026, 11, 1, 10, 7);
const estado = criarEstadoInicial(agora);

describe('dados iniciais da demonstração', () => {
  it('começa sem perfil escolhido e sem nome do voluntário', () => {
    expect(estado.perfil).toBeNull();
    expect(estado.voluntario.nome).toBe('');
  });

  it('não repete ids', () => {
    const ids = [...estado.acoes.map((a) => a.id), ...estado.inscricoes.map((i) => i.id)];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('só tem inscrições de ações e voluntários que existem', () => {
    for (const inscricao of estado.inscricoes) {
      expect(estado.acoes.some((a) => a.id === inscricao.acaoId)).toBe(true);
      expect(estado.voluntarios.some((v) => v.id === inscricao.voluntarioId)).toBe(true);
    }
  });

  it('não passa do número de vagas em nenhuma ação', () => {
    for (const acao of estado.acoes) {
      const inscritos = estado.inscricoes.filter((i) => i.acaoId === acao.id).length;
      expect(inscritos).toBeLessThanOrEqual(acao.vagas);
    }
  });

  it('tem ações abertas de todas as causas', () => {
    const abertas = estado.acoes.filter((a) => situacaoDaAcao(a, agora) === 'aberta');
    expect(new Set(abertas.map((a) => a.causa)).size).toBe(5);
  });

  it('tem pelo menos uma ação lotada para mostrar esse caso', () => {
    expect(estado.acoes.some((a) => vagasRestantes(a, estado.inscricoes) === 0)).toBe(true);
  });

  it('tem uma ação de hoje da ONG do app, com o voluntário inscrito e presença disponível', () => {
    const deHoje = estado.acoes.find(
      (a) =>
        a.ongId === estado.ongId &&
        presencaDisponivel(a, agora) &&
        estado.inscricoes.some((i) => i.acaoId === a.id && i.voluntarioId === estado.voluntario.id),
    );
    expect(deHoje).toBeDefined();
  });

  it('já traz horas de participações passadas para o histórico', () => {
    expect(historicoDeHoras(estado).totalMin).toBeGreaterThan(0);
  });

  it('marca os horários em minutos redondos', () => {
    for (const acao of estado.acoes) {
      expect(new Date(acao.inicio).getMinutes() % 5).toBe(0);
    }
  });
});
