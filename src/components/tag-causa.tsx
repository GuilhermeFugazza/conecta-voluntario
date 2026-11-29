import { Text, View } from 'react-native';

import { Raio } from '@/constants/theme';
import { nomeDaCausa } from '@/dominio/acoes';
import type { Causa } from '@/dominio/tipos';
import { useCores } from '@/hooks/use-cores';

import { ICONE_DA_CAUSA, Icone } from './icone';

export function TagCausa({ causa }: { causa: Causa }) {
  const cores = useCores();
  const cor = cores.causa[causa];
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        alignSelf: 'flex-start',
        paddingHorizontal: 9,
        paddingVertical: 4,
        borderRadius: Raio.pill,
        backgroundColor: cores.superficieAlt,
      }}>
      <Icone nome={ICONE_DA_CAUSA[causa]} cor={cor} tamanho={13} />
      <Text style={{ color: cor, fontSize: 12, fontWeight: '700' }}>{nomeDaCausa(causa)}</Text>
    </View>
  );
}
