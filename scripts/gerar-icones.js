// Gera o ícone, a splash e os ícones do Android a partir do símbolo do app
// (dois anéis entrelaçados com o encontro em âmbar). Mesma geometria de
// src/components/simbolo-marca.tsx.
//
// Uso: node scripts/gerar-icones.js
//
// Usa o jimp-compact, que já vem instalado junto com o Expo.

const path = require('path');
const Jimp = require('jimp-compact');

const VERDE = [0x0f, 0x5c, 0x4d, 255];
const AMBAR = [0xf2, 0xb3, 0x5e, 255];
const BRANCO = [255, 255, 255, 255];

// geometria no quadro de 64 x 64
const CENTROS = [24, 40];
const Y = 32;
const RAIO = 14;
const MEIO_TRACO = 3;

/** Cor do símbolo no ponto (u, v) do quadro 64 x 64, ou null se for fundo. */
function corNoPonto(u, v, { aneis, encontro }) {
  const d1 = Math.hypot(u - CENTROS[0], v - Y);
  const d2 = Math.hypot(u - CENTROS[1], v - Y);
  if (Math.abs(d1 - RAIO) <= MEIO_TRACO || Math.abs(d2 - RAIO) <= MEIO_TRACO) return aneis;
  if (d1 < RAIO && d2 < RAIO) return encontro;
  return null;
}

/**
 * Desenha uma imagem quadrada.
 * @param lado        tamanho em pixels
 * @param escala      pixels por unidade do quadro 64 x 64 (quanto maior, maior o símbolo)
 * @param fundo       cor de fundo ou null para transparente
 */
async function desenhar(arquivo, { lado, escala, fundo, aneis = BRANCO, encontro = AMBAR }) {
  const imagem = await Jimp.create(lado, lado, 0x00000000);
  const dados = imagem.bitmap.data;
  const AMOSTRAS = 4; // 4 x 4 amostras por pixel para suavizar as bordas

  for (let y = 0; y < lado; y++) {
    for (let x = 0; x < lado; x++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let sy = 0; sy < AMOSTRAS; sy++) {
        for (let sx = 0; sx < AMOSTRAS; sx++) {
          const px = x + (sx + 0.5) / AMOSTRAS;
          const py = y + (sy + 0.5) / AMOSTRAS;
          const u = 32 + (px - lado / 2) / escala;
          const v = 32 + (py - lado / 2) / escala;
          const cor = corNoPonto(u, v, { aneis, encontro }) ?? fundo;
          if (cor) {
            const alfa = cor[3] / 255;
            r += cor[0] * alfa;
            g += cor[1] * alfa;
            b += cor[2] * alfa;
            a += alfa;
          }
        }
      }
      const total = AMOSTRAS * AMOSTRAS;
      const i = (y * lado + x) * 4;
      dados[i] = a ? Math.round(r / a) : 0;
      dados[i + 1] = a ? Math.round(g / a) : 0;
      dados[i + 2] = a ? Math.round(b / a) : 0;
      dados[i + 3] = Math.round((a / total) * 255);
    }
  }

  const destino = path.join(__dirname, '..', 'assets', 'images', arquivo);
  await imagem.writeAsync(destino);
  console.log('gerado', path.relative(process.cwd(), destino));
}

(async () => {
  // ícone principal: fundo verde inteiro (o sistema arredonda os cantos)
  await desenhar('icon.png', { lado: 1024, escala: 12, fundo: VERDE });
  // Android: frente transparente dentro da área segura e fundo verde liso
  await desenhar('android-icon-foreground.png', { lado: 512, escala: 4.2, fundo: null });
  await desenhar('android-icon-background.png', { lado: 512, escala: 1, fundo: VERDE, aneis: VERDE, encontro: VERDE });
  // monocromático: só a silhueta, numa cor
  await desenhar('android-icon-monochrome.png', { lado: 432, escala: 3.6, fundo: null, encontro: BRANCO });
  // splash: símbolo sobre o fundo verde configurado no app.json
  await desenhar('splash-icon.png', { lado: 512, escala: 8, fundo: null });
  // favicon da versão web
  await desenhar('favicon.png', { lado: 48, escala: 0.62, fundo: VERDE });
})();
