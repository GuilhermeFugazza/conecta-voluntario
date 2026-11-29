import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';

import { Raio } from '@/constants/theme';
import { useCores } from '@/hooks/use-cores';

type Props = {
  rotulo: string;
  valor: string;
  onMudar: (valor: string) => void;
  onConcluir?: () => void;
  tamanho?: number;
  erro?: boolean;
};

/**
 * Código curto em caixinhas, como nos códigos de verificação.
 * O TextInput de verdade fica por cima, invisível: assim o teclado, o colar,
 * o preenchimento automático e o leitor de tela continuam funcionando.
 */
export function CampoCodigo({ rotulo, valor, onMudar, onConcluir, tamanho = 6, erro }: Props) {
  const cores = useCores();
  const [focado, setFocado] = useState(false);
  const caracteres = valor.split('');

  return (
    <View style={{ gap: 10 }}>
      <Text style={{ color: cores.textoSecundario, fontSize: 13, fontWeight: '600' }}>{rotulo}</Text>
      <View>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {Array.from({ length: tamanho }, (_, i) => {
            const ativo = focado && i === Math.min(valor.length, tamanho - 1);
            const corDaBorda = erro ? cores.erro : ativo ? cores.primaria : 'transparent';
            return (
              <View
                key={i}
                style={{
                  flex: 1,
                  aspectRatio: 0.82,
                  maxHeight: 64,
                  borderRadius: Raio.md,
                  borderCurve: 'continuous',
                  backgroundColor: cores.superficie,
                  borderWidth: 1.5,
                  borderColor: corDaBorda,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Text
                  style={{
                    color: cores.texto,
                    fontSize: 26,
                    fontWeight: '700',
                    fontVariant: ['tabular-nums'],
                  }}>
                  {caracteres[i] ?? ''}
                </Text>
              </View>
            );
          })}
        </View>
        <TextInput
          accessibilityLabel={rotulo}
          value={valor}
          onChangeText={(texto) => onMudar(texto.replace(/[^0-9a-z]/gi, '').toUpperCase().slice(0, tamanho))}
          onFocus={() => setFocado(true)}
          onBlur={() => setFocado(false)}
          onSubmitEditing={onConcluir}
          maxLength={tamanho}
          autoCapitalize="characters"
          autoCorrect={false}
          autoComplete="one-time-code"
          textContentType="oneTimeCode"
          returnKeyType="done"
          caretHidden
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.02, color: 'transparent' }}
        />
      </View>
    </View>
  );
}
