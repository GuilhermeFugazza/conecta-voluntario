import { gerarIdPadrao, type GeradorDeId } from './ids';
import type { Acao, Causa, EstadoApp } from './tipos';

export type FormNovaAcao = {
  titulo: string;
  causa: Causa | null;
  descricao: string;
  local: string;
  /** DD/MM/AAAA */
  data: string;
  /** HH:MM */
  hora: string;
  duracaoMin: number | null;
  vagas: string;
};

export type ErrosFormulario = Partial<Record<keyof FormNovaAcao, string>>;

export const OPCOES_DE_DURACAO = [60, 90, 120, 180, 240, 360, 480];

export function formularioVazio(): FormNovaAcao {
  return {
    titulo: '',
    causa: null,
    descricao: '',
    local: '',
    data: '',
    hora: '',
    duracaoMin: null,
    vagas: '',
  };
}

export function montarDataHora(data: string, hora: string): Date | null {
  const partesData = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(data);
  const partesHora = /^(\d{2}):(\d{2})$/.exec(hora);
  if (!partesData || !partesHora) return null;

  const [dia, mes, ano] = partesData.slice(1).map(Number);
  const [horas, minutos] = partesHora.slice(1).map(Number);
  if (horas > 23 || minutos > 59) return null;

  const resultado = new Date(ano, mes - 1, dia, horas, minutos);
  // new Date(2026, 1, 31) vira 3 de março; se o dia mudou, a data não existe
  if (resultado.getDate() !== dia || resultado.getMonth() !== mes - 1) return null;
  return resultado;
}

function dataValida(data: string) {
  return montarDataHora(data, '00:00') !== null;
}

function horaValida(hora: string) {
  return montarDataHora('01/01/2000', hora) !== null;
}

export function validarNovaAcao(form: FormNovaAcao, agora: Date): ErrosFormulario {
  const erros: ErrosFormulario = {};

  if (form.titulo.trim().length < 5) erros.titulo = 'Dê um título com pelo menos 5 letras.';
  if (!form.causa) erros.causa = 'Escolha a causa da ação.';
  if (!form.descricao.trim()) erros.descricao = 'Conte em poucas palavras o que o voluntário vai fazer.';
  if (!form.local.trim()) erros.local = 'Informe onde a ação vai acontecer.';

  if (!dataValida(form.data)) erros.data = 'Data inválida. Use DD/MM/AAAA.';
  if (!horaValida(form.hora)) erros.hora = 'Hora inválida. Use HH:MM.';
  if (!erros.data && !erros.hora) {
    const inicio = montarDataHora(form.data, form.hora)!;
    if (inicio <= agora) erros.data = 'A ação precisa ser em uma data futura.';
  }

  if (!form.duracaoMin) erros.duracaoMin = 'Escolha a duração.';

  const vagas = Number(form.vagas);
  if (!/^\d+$/.test(form.vagas.trim()) || vagas < 1 || vagas > 500) {
    erros.vagas = 'Informe de 1 a 500 vagas.';
  }

  return erros;
}

export type ResultadoCadastro =
  | { ok: true; valor: EstadoApp; acao: Acao }
  | { ok: false; erros: ErrosFormulario };

export function criarAcao(
  estado: EstadoApp,
  form: FormNovaAcao,
  agora: Date,
  gerarId: GeradorDeId = gerarIdPadrao('acao'),
): ResultadoCadastro {
  const erros = validarNovaAcao(form, agora);
  if (Object.keys(erros).length > 0) return { ok: false, erros };

  const acao: Acao = {
    id: gerarId(),
    ongId: estado.ongId,
    titulo: form.titulo.trim(),
    causa: form.causa!,
    descricao: form.descricao.trim(),
    local: form.local.trim(),
    inicio: montarDataHora(form.data, form.hora)!.toISOString(),
    duracaoMin: form.duracaoMin!,
    vagas: Number(form.vagas),
  };

  return { ok: true, valor: { ...estado, acoes: [...estado.acoes, acao] }, acao };
}
