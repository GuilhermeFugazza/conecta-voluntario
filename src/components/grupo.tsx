import { Children, Fragment, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Raio, Sombra } from '@/constants/theme';
import { useCores } from '@/hooks/use-cores';

type Props = {
  children: ReactNode;
  /** recuo da linha divisória, para alinhar com o texto e não com o ícone */
  recuo?: number;
};

/** Lista agrupada: um bloco branco com as linhas separadas por um fio fino. */
export function Grupo({ children, recuo = 16 }: Props) {
  const cores = useCores();
  const itens = Children.toArray(children).filter(Boolean);

  return (
    <View
      style={{
        backgroundColor: cores.superficie,
        borderRadius: Raio.lg,
        borderCurve: 'continuous',
        overflow: 'hidden',
        boxShadow: Sombra.cartao,
      }}>
      {itens.map((item, indice) => (
        <Fragment key={indice}>
          {indice > 0 ? (
            <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: cores.borda, marginLeft: recuo }} />
          ) : null}
          {item}
        </Fragment>
      ))}
    </View>
  );
}
