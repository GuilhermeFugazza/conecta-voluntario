import { Pressable, Text } from 'react-native';

import { Raio } from '@/constants/theme';
import { useCores } from '@/hooks/use-cores';

type Props = {
  rotulo: string;
  selecionado: boolean;
  onPress: () => void;
  cor?: string;
};

export function Chip({ rotulo, selecionado, onPress, cor }: Props) {
  const cores = useCores();
  const destaque = cor ?? cores.primaria;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      accessibilityState={{ selected: selecionado }}
      onPress={onPress}
      style={({ pressed }) => ({
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: Raio.pill,
        borderWidth: 1,
        borderColor: selecionado ? destaque : cores.borda,
        backgroundColor: selecionado ? destaque : cores.superficie,
        opacity: pressed ? 0.75 : 1,
      })}>
      <Text
        style={{
          color: selecionado ? cores.superficie : cores.texto,
          fontSize: 14,
          fontWeight: selecionado ? '600' : '500',
        }}>
        {rotulo}
      </Text>
    </Pressable>
  );
}
