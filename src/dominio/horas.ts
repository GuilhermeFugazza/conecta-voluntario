import { formatarDataLonga, formatarDuracao } from './formatacao';
import type { Acao, EstadoApp, Inscricao, Ong, Resultado } from './tipos';

export type Participacao = {
  inscricao: Inscricao;
  acao: Acao;
  ong: Ong | undefined;
  minutos: number;
};

export type HistoricoDeHoras = {
  totalMin: number;
  participacoes: Participacao[];
};

export type Certificado = {
  codigo: string;
  nomeVoluntario: string;
  tituloAcao: string;
  nomeOng: string;
  data: string;
  cargaHoraria: string;
  texto: string;
};

export function historicoDeHoras(estado: EstadoApp): HistoricoDeHoras {
  const participacoes = estado.inscricoes
    .filter((i) => i.voluntarioId === estado.voluntario.id && i.presencaConfirmadaEm)
    .map((inscricao) => {
      const acao = estado.acoes.find((a) => a.id === inscricao.acaoId);
      if (!acao) return null;
      return {
        inscricao,
        acao,
        ong: estado.ongs.find((o) => o.id === acao.ongId),
        minutos: acao.duracaoMin,
      };
    })
    .filter((p): p is Participacao => p !== null)
    .sort((a, b) => new Date(b.acao.inicio).getTime() - new Date(a.acao.inicio).getTime());

  const totalMin = participacoes.reduce((soma, p) => soma + p.minutos, 0);
  return { totalMin, participacoes };
}

/** Código curto que identifica o certificado (mesma entrada sempre gera o mesmo código). */
export function codigoDeValidacao(acaoId: string, voluntarioId: string): string {
  const entrada = `${acaoId}|${voluntarioId}`;
  let hash = 5381;
  for (let i = 0; i < entrada.length; i++) {
    hash = (Math.imul(hash, 33) ^ entrada.charCodeAt(i)) >>> 0;
  }
  const base = hash.toString(36).toUpperCase().padStart(8, '0').slice(-8);
  return `CV-${base.slice(0, 4)}-${base.slice(4)}`;
}

export function gerarCertificado(
  estado: EstadoApp,
  acaoId: string,
): Resultado<Certificado, 'acao-inexistente' | 'sem-presenca'> {
  const acao = estado.acoes.find((a) => a.id === acaoId);
  if (!acao) return { ok: false, erro: 'acao-inexistente' };

  const inscricao = estado.inscricoes.find(
    (i) => i.acaoId === acaoId && i.voluntarioId === estado.voluntario.id,
  );
  if (!inscricao?.presencaConfirmadaEm) return { ok: false, erro: 'sem-presenca' };

  const nomeOng = estado.ongs.find((o) => o.id === acao.ongId)?.nome ?? 'ONG parceira';
  const data = formatarDataLonga(acao.inicio);
  const cargaHoraria = formatarDuracao(acao.duracaoMin);
  const nomeVoluntario = estado.voluntario.nome;

  return {
    ok: true,
    valor: {
      codigo: codigoDeValidacao(acao.id, estado.voluntario.id),
      nomeVoluntario,
      tituloAcao: acao.titulo,
      nomeOng,
      data,
      cargaHoraria,
      texto:
        `Certificamos que ${nomeVoluntario} participou como voluntária(o) da ação "${acao.titulo}", ` +
        `promovida por ${nomeOng}, em ${data}, com carga horária de ${cargaHoraria}.`,
    },
  };
}

function escaparHtml(texto: string) {
  return texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// mesmo desenho de src/components/simbolo-marca.tsx: dois anéis com o encontro em âmbar
const SIMBOLO_SVG =
  '<svg width="27" height="27" viewBox="4 4 56 56" xmlns="http://www.w3.org/2000/svg">' +
  '<path d="M32 20.51A14 14 0 0 1 32 43.49A14 14 0 0 1 32 20.51Z" fill="#F2B35E"/>' +
  '<circle cx="24" cy="32" r="14" stroke="#fff" stroke-width="6" fill="none"/>' +
  '<circle cx="40" cy="32" r="14" stroke="#fff" stroke-width="6" fill="none"/>' +
  '</svg>';

export function htmlDoCertificado(certificado: Certificado): string {
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8" />
<style>
  @page { size: A4 landscape; margin: 0; }
  body { margin: 0; font-family: -apple-system, Helvetica, Arial, sans-serif; color: #17211E; }
  .folha { box-sizing: border-box; width: 297mm; height: 210mm; padding: 22mm 26mm; border: 4mm solid #0F5C4D; display: flex; flex-direction: column; }
  .marca { display: flex; align-items: center; gap: 10px; font-size: 13px; letter-spacing: 3px; text-transform: uppercase; color: #0F5C4D; font-weight: 700; }
  .simbolo { width: 34px; height: 34px; border-radius: 9px; background: #0F5C4D; display: flex; align-items: center; justify-content: center; }
  h1 { font-size: 44px; margin: 18mm 0 8mm; font-weight: 800; }
  .texto { font-size: 21px; line-height: 1.6; max-width: 210mm; }
  .rodape { margin-top: auto; display: flex; justify-content: space-between; font-size: 13px; color: #5C6863; }
  .codigo { font-family: Menlo, monospace; font-size: 15px; color: #17211E; }
</style>
</head>
<body>
  <div class="folha">
    <div class="marca"><span class="simbolo">${SIMBOLO_SVG}</span>Conecta Voluntário</div>
    <h1>Certificado de trabalho voluntário</h1>
    <p class="texto">${escaparHtml(certificado.texto)}</p>
    <div class="rodape">
      <span>${escaparHtml(certificado.nomeOng)}</span>
      <span>Código de validação: <span class="codigo">${escaparHtml(certificado.codigo)}</span></span>
    </div>
  </div>
</body>
</html>`;
}
