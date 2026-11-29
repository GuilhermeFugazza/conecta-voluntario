import { Text, View } from 'react-native';

import { comAlfa } from '@/constants/theme';
import { useCores } from '@/hooks/use-cores';

const MESES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];

type Props = {
  iso: string;
  tamanho?: 'md' | 'lg';
  /** cor da causa: o bloco fica levemente tingido com ela */
  cor?: string;
  /** bloco preenchido com a cor (usado no detalhe da ação) */
  solido?: boolean;
};

/** Dia e mês empilhados, como num ingresso. */
export function BlocoData({ iso, tamanho = 'md', cor, solido }: Props) {
  const cores = useCores();
  const data = new Date(iso);
  const grande = tamanho === 'lg';

  const fundo = solido ? (cor ?? cores.primaria) : cor ? comAlfa(cor, 0.13) : cores.superficieAlt;
  // a superfície contrasta com a cor sólida nos dois temas (branca no claro, quase preta no escuro)
  const corDoMes = solido ? cores.superficie : (cor ?? cores.textoSecundario);
  const corDoDia = solido ? cores.superficie : cores.texto;

  return (
    <View
      accessible={false}
      style={{
        width: grande ? 64 : 52,
        height: grande ? 68 : 56,
        borderRadius: grande ? 16 : 14,
        borderCurve: 'continuous',
        backgroundColor: fundo,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text
        style={{
          color: corDoMes,
          fontSize: grande ? 12 : 11,
          fontWeight: '700',
          letterSpacing: 0.8,
          opacity: solido ? 0.85 : 1,
        }}>
        {MESES[data.getMonth()]}
      </Text>
      <Text
        style={{
          color: corDoDia,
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
