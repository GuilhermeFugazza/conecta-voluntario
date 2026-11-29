import type { Causa } from '@/dominio/tipos';

export const Cores = {
  light: {
    fundo: '#F4F2ED',
    superficie: '#FFFFFF',
    superficieAlt: '#ECE9E1',
    texto: '#17211E',
    textoSecundario: '#5C6863',
    borda: '#DDD8CD',
    primaria: '#0F5C4D',
    primariaSuave: '#D7EAE3',
    sobrePrimaria: '#FFFFFF',
    destaque: '#E8952F',
    destaqueSuave: '#FBEBD5',
    sucesso: '#1E7A46',
    sucessoSuave: '#DDF1E4',
    erro: '#B42318',
    erroSuave: '#FBE3E0',
  },
  dark: {
    fundo: '#0C1311',
    superficie: '#151E1B',
    superficieAlt: '#1D2925',
    texto: '#EDF2EF',
    textoSecundario: '#9DAAA4',
    borda: '#27332F',
    primaria: '#5CC2A6',
    primariaSuave: '#173A31',
    sobrePrimaria: '#06231C',
    destaque: '#F2B35E',
    destaqueSuave: '#3A2A12',
    sucesso: '#6BD49A',
    sucessoSuave: '#14301F',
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
  lg: 18,
  pill: 999,
} as const;
