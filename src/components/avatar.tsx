import { Text, View } from 'react-native';

import { useCores } from '@/hooks/use-cores';

export function iniciais(nome: string): string {
  const partes = nome.trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return '?';
  const primeira = partes[0][0];
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : '';
  return (primeira + ultima).toUpperCase();
}

type Props = {
  nome: string;
  tamanho?: number;
};

/** Círculo com as iniciais do nome. */
export function Avatar({ nome, tamanho = 40 }: Props) {
  const cores = useCores();
  return (
    <View
      accessible={false}
      style={{
        width: tamanho,
        height: tamanho,
        borderRadius: tamanho / 2,
        backgroundColor: cores.primariaSuave,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text style={{ color: cores.primaria, fontSize: tamanho * 0.38, fontWeight: '700' }}>{iniciais(nome)}</Text>
    </View>
  );
}
