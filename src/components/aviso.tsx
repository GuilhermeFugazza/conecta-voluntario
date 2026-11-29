import { Text, View } from 'react-native';

import { Raio } from '@/constants/theme';
import { useCores } from '@/hooks/use-cores';

import { ICONES, Icone } from './icone';

type Props = {
  tipo: 'erro' | 'sucesso' | 'info';
  texto: string;
};

export function Aviso({ tipo, texto }: Props) {
  const cores = useCores();
  const estilo = {
    erro: { fundo: cores.erroSuave, cor: cores.erro, icone: ICONES.alerta },
    sucesso: { fundo: cores.sucessoSuave, cor: cores.sucesso, icone: ICONES.check },
    info: { fundo: cores.primariaSuave, cor: cores.primaria, icone: ICONES.sino },
  }[tipo];

  return (
    <View
      accessibilityRole={tipo === 'erro' ? 'alert' : undefined}
      style={{
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
        padding: 12,
        borderRadius: Raio.md,
        borderCurve: 'continuous',
        backgroundColor: estilo.fundo,
      }}>
      <Icone nome={estilo.icone} cor={estilo.cor} tamanho={18} />
      <Text selectable style={{ flex: 1, color: estilo.cor, fontSize: 14, fontWeight: '500' }}>
        {texto}
      </Text>
    </View>
  );
}
