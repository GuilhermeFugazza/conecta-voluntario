import type { TextStyle } from 'react-native';

import type { Causa } from '@/dominio/tipos';

// Fundo cinza claro e neutro, cartões brancos e a cor da marca só onde há ação.
export const Cores = {
  light: {
    fundo: '#F2F2F5',
    superficie: '#FFFFFF',
    superficieAlt: '#F0F0F3',
    texto: '#121417',
    textoSecundario: '#6A6E76',
    textoTerciario: '#9A9EA6',
    borda: '#E6E7EB',
    primaria: '#0F5C4D',
    primariaSuave: '#E6F1EE',
    sobrePrimaria: '#FFFFFF',
    destaque: '#B8640F',
    destaqueSuave: '#FBEFE1',
    sucesso: '#1E7A46',
    sucessoSuave: '#E4F3EA',
    erro: '#C0352B',
    erroSuave: '#FCEBE9',
  },
  dark: {
    fundo: '#0B0B0D',
    superficie: '#19191C',
    superficieAlt: '#242428',
    texto: '#F2F2F4',
    textoSecundario: '#A0A3AA',
    textoTerciario: '#6E7178',
    borda: '#2C2C31',
    primaria: '#5CC2A6',
    primariaSuave: '#15302A',
    sobrePrimaria: '#04201A',
    destaque: '#F2B35E',
    destaqueSuave: '#35270F',
    sucesso: '#6BD49A',
    sucessoSuave: '#13301F',
    erro: '#F59B90',
    erroSuave: '#3A1714',
  },
} as const;

export type PaletaCores = { [K in keyof typeof Cores.light]: string };

export const CoresCausa: Record<'light' | 'dark', Record<Causa, string>> = {
  light: {
    educacao: '#2F63C9',
    'meio-ambiente': '#2B7A4B',
    animais: '#B5531A',
    'assistencia-social': '#7D3CB5',
    saude: '#C2343F',
  },
  dark: {
    educacao: '#8EB2F5',
    'meio-ambiente': '#7FD3A1',
    animais: '#F2A673',
    'assistencia-social': '#C8A2F0',
    saude: '#F59AA2',
  },
};

/** Cores fixas do símbolo (iguais no claro e no escuro, como num logotipo). */
export const CoresDaMarca = {
  verde: '#0F5C4D',
  ambar: '#F2B35E',
  branco: '#FFFFFF',
} as const;

/** "#RRGGBB" + opacidade → "rgba(...)", para fundos tingidos com a cor da causa. */
export function comAlfa(hex: string, alfa: number): string {
  const n = parseInt(hex.replace('#', ''), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alfa})`;
}

export const Espaco = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const Raio = {
  sm: 8,
  md: 12,
  lg: 20,
  xl: 24,
  pill: 999,
} as const;

/** Sombra quase imperceptível: no fundo cinza, o branco já separa o cartão. */
export const Sombra = {
  cartao: '0 1px 2px rgba(18, 20, 23, 0.04)',
} as const;

/** Escala de texto. A cor fica com cada componente, porque depende do tema. */
export const Tipo = {
  tituloGrande: { fontSize: 28, fontWeight: '700', letterSpacing: -0.6, lineHeight: 34 },
  titulo: { fontSize: 22, fontWeight: '700', letterSpacing: -0.4, lineHeight: 28 },
  secao: { fontSize: 20, fontWeight: '700', letterSpacing: -0.3 },
  destaque: { fontSize: 17, fontWeight: '600', letterSpacing: -0.2 },
  corpo: { fontSize: 16, fontWeight: '400', lineHeight: 23 },
  apoio: { fontSize: 14, fontWeight: '400', lineHeight: 19 },
  legenda: { fontSize: 12, fontWeight: '600', letterSpacing: 0.4 },
  numero: { fontSize: 32, fontWeight: '700', letterSpacing: -1, fontVariant: ['tabular-nums'] },
} as const satisfies Record<string, TextStyle>;
