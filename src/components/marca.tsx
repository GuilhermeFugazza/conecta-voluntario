import { Text, View } from 'react-native';

import { CoresDaMarca } from '@/constants/theme';
import { useCores } from '@/hooks/use-cores';

import { SimboloMarca } from './simbolo-marca';

type Props = {
  tamanho?: 'sm' | 'lg';
  /** esconde o nome e mostra só o símbolo */
  soSimbolo?: boolean;
};

/** Símbolo do app num quadrado verde, com o nome ao lado. */
export function Marca({ tamanho = 'sm', soSimbolo }: Props) {
  const cores = useCores();
  const lado = tamanho === 'lg' ? 64 : 30;

  return (
    <View
      accessible
      accessibilityLabel="Conecta Voluntário"
      style={{ flexDirection: 'row', alignItems: 'center', gap: 9 }}>
      <View
        style={{
          width: lado,
          height: lado,
          borderRadius: lado * 0.28,
          borderCurve: 'continuous',
          backgroundColor: CoresDaMarca.verde,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <SimboloMarca tamanho={lado * 0.78} />
      </View>
      {!soSimbolo ? (
        <Text style={{ color: cores.texto, fontSize: 15, fontWeight: '700', letterSpacing: -0.2 }}>
          Conecta <Text style={{ color: cores.primaria }}>Voluntário</Text>
        </Text>
      ) : null}
    </View>
  );
}
