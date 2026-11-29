import { Text, View } from 'react-native';

import { useCores } from '@/hooks/use-cores';

type Props = {
  texto: string;
  /** texto pequeno à direita, como uma contagem */
  detalhe?: string;
};

export function TituloSecao({ texto, detalhe }: Props) {
  const cores = useCores();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', paddingHorizontal: 4 }}>
      <Text accessibilityRole="header" style={{ color: cores.texto, fontSize: 20, fontWeight: '700', letterSpacing: -0.3 }}>
        {texto}
      </Text>
      {detalhe ? <Text style={{ color: cores.textoSecundario, fontSize: 14 }}>{detalhe}</Text> : null}
    </View>
  );
}
