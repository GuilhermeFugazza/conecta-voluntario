import type { Stack } from 'expo-router';
import type { ComponentProps } from 'react';

import { useCores } from '@/hooks/use-cores';

type OpcoesDaPilha = NonNullable<ComponentProps<typeof Stack>['screenOptions']>;

/** Cabeçalho padrão de cada aba: título grande na tela inicial e cores do app. */
export function useOpcoesDaPilha(): OpcoesDaPilha {
  const cores = useCores();
  return {
    headerLargeTitleEnabled: true,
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
