import { Text, View } from 'react-native';

import { nomeDaCausa } from '@/dominio/acoes';
import type { Causa } from '@/dominio/tipos';
import { useCores } from '@/hooks/use-cores';

/** Nome da causa com um ponto colorido, sem caixa em volta. */
export function TagCausa({ causa }: { causa: Causa }) {
  const cores = useCores();
  const cor = cores.causa[causa];
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: cor }} />
      <Text style={{ color: cor, fontSize: 13, fontWeight: '600' }}>{nomeDaCausa(causa)}</Text>
    </View>
  );
}
