import { Text, View } from 'react-native';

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
    <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
      <View style={{ paddingTop: 2 }}>
        <Icone nome={icone} cor={cores.primaria} tamanho={18} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text selectable style={{ color: cores.texto, fontSize: 15, fontWeight: '500' }}>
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
