import { Text, View } from 'react-native';

import { useCores } from '@/hooks/use-cores';

import { Icone, type NomeIcone } from './icone';

type Props = {
  icone: NomeIcone;
  titulo: string;
  texto: string;
  children?: React.ReactNode;
};

export function EstadoVazio({ icone, titulo, texto, children }: Props) {
  const cores = useCores();
  return (
    <View style={{ alignItems: 'center', gap: 10, paddingVertical: 48, paddingHorizontal: 24 }}>
      <Icone nome={icone} cor={cores.textoSecundario} tamanho={36} />
      <Text style={{ color: cores.texto, fontSize: 17, fontWeight: '600', textAlign: 'center' }}>
        {titulo}
      </Text>
      <Text style={{ color: cores.textoSecundario, fontSize: 14, textAlign: 'center', lineHeight: 20 }}>
        {texto}
      </Text>
      {children ? <View style={{ marginTop: 8, alignSelf: 'stretch' }}>{children}</View> : null}
    </View>
  );
}
