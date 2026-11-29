import { Pressable, Text, View } from 'react-native';

import { Raio } from '@/constants/theme';
import { useCores } from '@/hooks/use-cores';

type Props = {
  rotulo: string;
  selecionado: boolean;
  onPress: () => void;
  /** cor da causa: aparece como um ponto discreto antes do texto */
  cor?: string;
};

export function Chip({ rotulo, selecionado, onPress, cor }: Props) {
  const cores = useCores();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      accessibilityState={{ selected: selecionado }}
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 7,
        paddingHorizontal: 14,
        height: 36,
        borderRadius: Raio.pill,
        backgroundColor: selecionado ? cores.texto : cores.superficie,
        opacity: pressed ? 0.75 : 1,
      })}>
      {cor ? (
        <View
          style={{
            width: 7,
            height: 7,
            borderRadius: 4,
            backgroundColor: selecionado ? cores.superficie : cor,
          }}
        />
      ) : null}
      <Text
        style={{
          color: selecionado ? cores.superficie : cores.texto,
          fontSize: 14,
          fontWeight: '600',
        }}>
        {rotulo}
      </Text>
    </Pressable>
  );
}
