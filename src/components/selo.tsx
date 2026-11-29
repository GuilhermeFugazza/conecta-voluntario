import { Text, View } from 'react-native';

import { Raio } from '@/constants/theme';

type Props = {
  texto: string;
  cor: string;
  fundo: string;
};

/** Etiqueta pequena, como "Lotada" ou "Inscrito". */
export function Selo({ texto, cor, fundo }: Props) {
  return (
    <View style={{ paddingHorizontal: 8, paddingVertical: 3, borderRadius: Raio.pill, backgroundColor: fundo }}>
      <Text style={{ color: cor, fontSize: 12, fontWeight: '600' }}>{texto}</Text>
    </View>
  );
}
