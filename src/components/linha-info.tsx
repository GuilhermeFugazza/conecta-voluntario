import { Text, View } from 'react-native';

import { Raio } from '@/constants/theme';
import { useCores } from '@/hooks/use-cores';

import { Icone, type NomeIcone } from './icone';

type Props = {
  icone: NomeIcone;
  texto: string;
  detalhe?: string;
};

export function LinhaInfo({ icone, texto, detalhe }: Props) {
  const cores = useCores();
  return (
    <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
      <View
        style={{
          width: 36,
          height: 36,
          borderRadius: Raio.md,
          borderCurve: 'continuous',
          backgroundColor: cores.superficieAlt,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Icone nome={icone} cor={cores.texto} tamanho={17} />
      </View>
      <View style={{ flex: 1, gap: 1 }}>
        <Text selectable style={{ color: cores.texto, fontSize: 15, fontWeight: '600' }}>
          {texto}
        </Text>
        {detalhe ? (
          <Text selectable style={{ color: cores.textoSecundario, fontSize: 13 }}>
            {detalhe}
          </Text>
        ) : null}
      </View>
    </View>
  );
}
