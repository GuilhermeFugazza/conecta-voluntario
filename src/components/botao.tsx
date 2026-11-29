import { ActivityIndicator, Pressable, Text, View } from 'react-native';

import { Raio } from '@/constants/theme';
import { useCores } from '@/hooks/use-cores';

import { Icone, type NomeIcone } from './icone';

type Props = {
  titulo: string;
  onPress: () => void;
  variante?: 'primaria' | 'secundaria' | 'perigo';
  desabilitado?: boolean;
  carregando?: boolean;
  icone?: NomeIcone;
};

export function Botao({ titulo, onPress, variante = 'primaria', desabilitado, carregando, icone }: Props) {
  const cores = useCores();
  const bloqueado = desabilitado || carregando;

  const fundo = {
    primaria: cores.primaria,
    secundaria: cores.superficieAlt,
    perigo: cores.erroSuave,
  }[variante];
  const texto = {
    primaria: cores.sobrePrimaria,
    secundaria: cores.texto,
    perigo: cores.erro,
  }[variante];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={titulo}
      accessibilityState={{ disabled: bloqueado, busy: carregando }}
      disabled={bloqueado}
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: fundo,
        opacity: bloqueado ? 0.45 : pressed ? 0.8 : 1,
        borderRadius: Raio.md,
        borderCurve: 'continuous',
        minHeight: 50,
        paddingHorizontal: 18,
        alignItems: 'center',
        justifyContent: 'center',
      })}>
      {carregando ? (
        <ActivityIndicator color={texto} />
      ) : (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          {icone ? <Icone nome={icone} cor={texto} tamanho={18} /> : null}
          <Text style={{ color: texto, fontSize: 16, fontWeight: '600' }}>{titulo}</Text>
        </View>
      )}
    </Pressable>
  );
}
