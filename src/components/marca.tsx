import { Text, View } from 'react-native';

import { useCores } from '@/hooks/use-cores';

import { Icone, type NomeIcone } from './icone';

export const ICONE_DA_MARCA: NomeIcone = { ios: 'hands.sparkles.fill', android: 'volunteer_activism' };

type Props = {
  tamanho?: 'sm' | 'lg';
  /** esconde o nome e mostra só o símbolo */
  soSimbolo?: boolean;
};

/** Símbolo do app (mãos) num quadrado verde, com o nome ao lado. */
export function Marca({ tamanho = 'sm', soSimbolo }: Props) {
  const cores = useCores();
  const lado = tamanho === 'lg' ? 56 : 30;

  return (
    <View
      accessible
      accessibilityLabel="Conecta Voluntário"
      style={{ flexDirection: 'row', alignItems: 'center', gap: 9 }}>
      <View
        style={{
          width: lado,
          height: lado,
          borderRadius: lado * 0.3,
          borderCurve: 'continuous',
          backgroundColor: cores.primaria,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Icone nome={ICONE_DA_MARCA} cor={cores.sobrePrimaria} tamanho={lado * 0.55} />
      </View>
      {!soSimbolo ? (
        <Text style={{ color: cores.texto, fontSize: 15, fontWeight: '700', letterSpacing: -0.2 }}>
          Conecta <Text style={{ color: cores.primaria }}>Voluntário</Text>
        </Text>
      ) : null}
    </View>
  );
}
