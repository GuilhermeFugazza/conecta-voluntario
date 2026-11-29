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
    <View style={{ alignItems: 'center', gap: 8, paddingVertical: 40, paddingHorizontal: 24 }}>
      <View
        style={{
          width: 64,
          height: 64,
          borderRadius: 32,
          backgroundColor: cores.superficie,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 8,
        }}>
        <Icone nome={icone} cor={cores.textoSecundario} tamanho={26} />
      </View>
      <Text style={{ color: cores.texto, fontSize: 17, fontWeight: '600', textAlign: 'center' }}>{titulo}</Text>
      <Text
        style={{
          color: cores.textoSecundario,
          fontSize: 15,
          textAlign: 'center',
          lineHeight: 21,
          maxWidth: 300,
        }}>
        {texto}
      </Text>
      {children ? <View style={{ marginTop: 12, alignSelf: 'stretch' }}>{children}</View> : null}
    </View>
  );
}
