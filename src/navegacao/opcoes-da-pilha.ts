import type { Stack } from 'expo-router';
import type { ComponentProps } from 'react';

import { useCores } from '@/hooks/use-cores';

type OpcoesDaPilha = NonNullable<ComponentProps<typeof Stack>['screenOptions']>;

/** Cabeçalho das telas internas (detalhe, presença, certificado). As telas principais têm o próprio título. */
export function useOpcoesDaPilha(): OpcoesDaPilha {
  const cores = useCores();
  return {
    headerLargeTitleEnabled: false,
    headerShadowVisible: false,
    headerLargeTitleShadowVisible: false,
    headerStyle: { backgroundColor: cores.fundo },
    headerTintColor: cores.primaria,
    headerTitleStyle: { color: cores.texto },
    headerLargeTitleStyle: { color: cores.texto },
    headerBackButtonDisplayMode: 'minimal',
    contentStyle: { backgroundColor: cores.fundo },
  };
}

/** Telas internas (detalhe, presença, certificado) usam título pequeno. */
export const TELA_INTERNA = { headerLargeTitleEnabled: false } as const;
