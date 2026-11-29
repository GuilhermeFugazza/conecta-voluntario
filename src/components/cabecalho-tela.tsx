import type { ReactNode } from 'react';
import { Platform, StatusBar, Text, View } from 'react-native';

import { useCores } from '@/hooks/use-cores';

type Props = {
  titulo: string;
  /** linha pequena em caixa alta acima do título (data, nome da ONG) */
  sobretitulo?: string;
  subtitulo?: string;
  /** conteúdo à direita da linha de cima, como o avatar */
  direita?: ReactNode;
  /** conteúdo à esquerda da linha de cima, como a marca */
  esquerda?: ReactNode;
};

// No iOS a rolagem já desconta a barra de status; no Android ela fica por cima do conteúdo.
const RECUO_ANDROID = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) : 0;

/** Título das telas principais de cada aba, dentro da própria tela. */
export function CabecalhoTela({ titulo, sobretitulo, subtitulo, direita, esquerda }: Props) {
  const cores = useCores();
  return (
    <View style={{ gap: 6, paddingTop: RECUO_ANDROID + 8, paddingHorizontal: 4, paddingBottom: 4 }}>
      {esquerda || direita ? (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 14,
          }}>
          <View>{esquerda}</View>
          <View>{direita}</View>
        </View>
      ) : null}
      {sobretitulo ? (
        <Text
          style={{
            color: cores.textoSecundario,
            fontSize: 12,
            fontWeight: '600',
            letterSpacing: 0.8,
            textTransform: 'uppercase',
          }}>
          {sobretitulo}
        </Text>
      ) : null}
      <Text
        accessibilityRole="header"
        style={{ color: cores.texto, fontSize: 32, fontWeight: '700', letterSpacing: -1, lineHeight: 38 }}>
        {titulo}
      </Text>
      {subtitulo ? (
        <Text style={{ color: cores.textoSecundario, fontSize: 15, lineHeight: 21 }}>{subtitulo}</Text>
      ) : null}
    </View>
  );
}
