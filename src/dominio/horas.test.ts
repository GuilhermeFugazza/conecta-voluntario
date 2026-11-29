import { umaAcao, umaInscricao, umEstado } from '@/testes/fabricas';

import { codigoDeValidacao, gerarCertificado, historicoDeHoras, htmlDoCertificado } from './horas';

const confirmada = new Date(2026, 11, 5, 9, 10).toISOString();

const estado = umEstado({
  acoes: [
    umaAcao({ id: 'limpeza', duracaoMin: 180, inicio: new Date(2026, 11, 5, 9, 0).toISOString() }),
    umaAcao({
      id: 'feira',
      ongId: 'ong-2',
      titulo: 'Feira de adoção',
      duracaoMin: 90,
      inicio: new Date(2026, 11, 12, 14, 0).toISOString(),
    }),
    umaAcao({ id: 'faltou', duracaoMin: 240 }),
  ],
  inscricoes: [
    umaInscricao({ id: '1', acaoId: 'limpeza', presencaConfirmadaEm: confirmada }),
    umaInscricao({ id: '2', acaoId: 'feira', presencaConfirmadaEm: confirmada }),
    umaInscricao({ id: '3', acaoId: 'faltou' }), // inscrito, mas sem presença
    umaInscricao({ id: '4', acaoId: 'limpeza', voluntarioId: 'vol-2', presencaConfirmadaEm: confirmada }),
  ],
});

describe('historicoDeHoras', () => {
  it('soma só as ações com presença confirmada do voluntário', () => {
    const historico = historicoDeHoras(estado);
    expect(historico.totalMin).toBe(270);
    expect(historico.participacoes).toHaveLength(2);
  });

  it('mostra a participação mais recente primeiro', () => {
    const historico = historicoDeHoras(estado);
    expect(historico.participacoes.map((p) => p.acao.id)).toEqual(['feira', 'limpeza']);
    expect(historico.participacoes[0].ong?.nome).toBe('Projeto Patas Amigas');
  });

  it('começa zerado para quem ainda não participou', () => {
    expect(historicoDeHoras(umEstado())).toEqual({ totalMin: 0, participacoes: [] });
  });
});

describe('codigoDeValidacao', () => {
  it('é sempre o mesmo para a mesma participação', () => {
    expect(codigoDeValidacao('limpeza', 'vol-eu')).toBe(codigoDeValidacao('limpeza', 'vol-eu'));
    expect(codigoDeValidacao('limpeza', 'vol-eu')).toMatch(/^CV-[0-9A-Z]{4}-[0-9A-Z]{4}$/);
  });

  it('muda quando a ação ou o voluntário mudam', () => {
    expect(codigoDeValidacao('limpeza', 'vol-eu')).not.toBe(codigoDeValidacao('feira', 'vol-eu'));
    expect(codigoDeValidacao('limpeza', 'vol-eu')).not.toBe(codigoDeValidacao('limpeza', 'vol-2'));
  });
});

describe('gerarCertificado', () => {
  it('monta o texto do certificado com nome, ação, ONG, data e carga horária', () => {
    const resultado = gerarCertificado(estado, 'limpeza');
    expect(resultado.ok).toBe(true);
    if (!resultado.ok) return;

    expect(resultado.valor.texto).toBe(
      'Certificamos que Ana Souza participou como voluntária(o) da ação "Mutirão de limpeza da praia", ' +
        'promovida por Associação Mar Limpo, em 5 de dezembro de 2026, com carga horária de 3h.',
    );
    expect(resultado.valor.codigo).toBe(codigoDeValidacao('limpeza', 'vol-eu'));
  });

  it('não emite certificado sem presença confirmada', () => {
    expect(gerarCertificado(estado, 'faltou')).toEqual({ ok: false, erro: 'sem-presenca' });
  });

  it('não emite certificado de ação que não existe', () => {
    expect(gerarCertificado(estado, 'nada')).toEqual({ ok: false, erro: 'acao-inexistente' });
  });
});

describe('htmlDoCertificado', () => {
  it('gera o HTML do PDF escapando caracteres especiais do nome', () => {
    const comNomeEstranho = { ...estado, voluntario: { id: 'vol-eu', nome: 'Ana <Souza> & Cia' } };
    const resultado = gerarCertificado(comNomeEstranho, 'limpeza');
    if (!resultado.ok) throw new Error('deveria gerar');

    const html = htmlDoCertificado(resultado.valor);
    expect(html).toContain('Ana &lt;Souza&gt; &amp; Cia');
    expect(html).toContain(resultado.valor.codigo);
    expect(html).not.toContain('<Souza>');
  });
});
