import { ActivityIndicator, Pressable, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { Raio } from '@/constants/theme';
import { useCores } from '@/hooks/use-cores';

import { Icone, type NomeIcone } from './icone';

type Props = {
  titulo: string;
  onPress: () => void;
  variante?: 'primaria' | 'secundaria' | 'perigo' | 'texto' | 'textoPerigo' | 'clara';
  tamanho?: 'md' | 'sm';
  desabilitado?: boolean;
  carregando?: boolean;
  icone?: NomeIcone;
  style?: StyleProp<ViewStyle>;
};

export function Botao({
  titulo,
  onPress,
  variante = 'primaria',
  tamanho = 'md',
  desabilitado,
  carregando,
  icone,
  style,
}: Props) {
  const cores = useCores();
  const bloqueado = desabilitado || carregando;

  const fundo = {
    primaria: cores.primaria,
    secundaria: cores.superficieAlt,
    perigo: cores.erroSuave,
    texto: 'transparent',
    textoPerigo: 'transparent',
    clara: cores.sobrePrimaria,
  }[variante];
  const texto = {
    primaria: cores.sobrePrimaria,
    secundaria: cores.texto,
    perigo: cores.erro,
    texto: cores.primaria,
    textoPerigo: cores.erro,
    clara: cores.primaria,
  }[variante];
  const pequeno = tamanho === 'sm';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={titulo}
      accessibilityState={{ disabled: bloqueado, busy: carregando }}
      disabled={bloqueado}
      onPress={onPress}
      style={({ pressed }) => [
        {
          backgroundColor: fundo,
          opacity: bloqueado ? 0.4 : pressed ? 0.82 : 1,
          borderRadius: pequeno ? Raio.md : 14,
          borderCurve: 'continuous',
          minHeight: pequeno ? 40 : 52,
          paddingHorizontal: pequeno ? 14 : 20,
          alignItems: 'center',
          justifyContent: 'center',
        },
        style,
      ]}>
      {carregando ? (
        <ActivityIndicator color={texto} />
      ) : (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          {icone ? <Icone nome={icone} cor={texto} tamanho={pequeno ? 15 : 17} /> : null}
          <Text style={{ color: texto, fontSize: pequeno ? 15 : 16, fontWeight: '600', letterSpacing: -0.1 }}>
            {titulo}
          </Text>
        </View>
      )}
    </Pressable>
  );
}
