import { useState } from 'react';
import { Text, TextInput, View, type TextInputProps } from 'react-native';

import { Raio } from '@/constants/theme';
import { useCores } from '@/hooks/use-cores';

type Props = TextInputProps & {
  rotulo: string;
  erro?: string;
};

export function CampoTexto({ rotulo, erro, style, onFocus, onBlur, ...props }: Props) {
  const cores = useCores();
  const [focado, setFocado] = useState(false);
  const corDaBorda = erro ? cores.erro : focado ? cores.primaria : 'transparent';

  return (
    <View style={{ gap: 8 }}>
      <Text style={{ color: cores.textoSecundario, fontSize: 13, fontWeight: '600' }}>{rotulo}</Text>
      <TextInput
        accessibilityLabel={rotulo}
        placeholderTextColor={cores.textoTerciario}
        selectionColor={cores.primaria}
        onFocus={(e) => {
          setFocado(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocado(false);
          onBlur?.(e);
        }}
        style={[
          {
            backgroundColor: cores.superficie,
            borderColor: corDaBorda,
            borderWidth: 1.5,
            borderRadius: Raio.md,
            borderCurve: 'continuous',
            paddingHorizontal: 14,
            paddingVertical: 13,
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
