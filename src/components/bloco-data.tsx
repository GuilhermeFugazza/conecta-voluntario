import { Text, View } from 'react-native';

import { useCores } from '@/hooks/use-cores';

const MESES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];

type Props = {
  iso: string;
  tamanho?: 'md' | 'lg';
  /** destaca o bloco com a cor da marca (ex.: ação de hoje) */
  destaque?: boolean;
};

/** Dia e mês empilhados, como num ingresso. */
export function BlocoData({ iso, tamanho = 'md', destaque }: Props) {
  const cores = useCores();
  const data = new Date(iso);
  const grande = tamanho === 'lg';
  const corTexto = destaque ? cores.sobrePrimaria : cores.texto;

  return (
    <View
      accessible={false}
      style={{
        width: grande ? 64 : 52,
        height: grande ? 68 : 56,
        borderRadius: grande ? 16 : 14,
        borderCurve: 'continuous',
        backgroundColor: destaque ? cores.primaria : cores.superficieAlt,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text
        style={{
          color: destaque ? cores.sobrePrimaria : cores.textoSecundario,
          fontSize: grande ? 12 : 11,
          fontWeight: '700',
          letterSpacing: 0.8,
          opacity: destaque ? 0.85 : 1,
        }}>
        {MESES[data.getMonth()]}
      </Text>
      <Text
        style={{
          color: corTexto,
          fontSize: grande ? 28 : 22,
          fontWeight: '700',
          letterSpacing: -0.6,
          fontVariant: ['tabular-nums'],
          marginTop: -1,
        }}>
        {data.getDate()}
      </Text>
    </View>
  );
}
