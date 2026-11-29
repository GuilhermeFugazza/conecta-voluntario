import { Text, TextInput, View, type TextInputProps } from 'react-native';

import { Raio } from '@/constants/theme';
import { useCores } from '@/hooks/use-cores';

type Props = TextInputProps & {
  rotulo: string;
  erro?: string;
};

export function CampoTexto({ rotulo, erro, style, ...props }: Props) {
  const cores = useCores();
  return (
    <View style={{ gap: 6 }}>
      <Text style={{ color: cores.texto, fontSize: 14, fontWeight: '600' }}>{rotulo}</Text>
      <TextInput
        accessibilityLabel={rotulo}
        placeholderTextColor={cores.textoSecundario}
        style={[
          {
            backgroundColor: cores.superficie,
            borderColor: erro ? cores.erro : cores.borda,
            borderWidth: 1,
            borderRadius: Raio.md,
            borderCurve: 'continuous',
            paddingHorizontal: 14,
            paddingVertical: 12,
            fontSize: 16,
            color: cores.texto,
          },
          style,
        ]}
        {...props}
      />
      {erro ? (
        <Text selectable style={{ color: cores.erro, fontSize: 13 }}>
          {erro}
        </Text>
      ) : null}
    </View>
  );
}
