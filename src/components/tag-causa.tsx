import { Text } from 'react-native';

import { nomeDaCausa } from '@/dominio/acoes';
import type { Causa } from '@/dominio/tipos';
import { useCores } from '@/hooks/use-cores';

/** Nome da causa na cor dela. A cor também aparece no bloco de data ao lado. */
export function TagCausa({ causa }: { causa: Causa }) {
  const cores = useCores();
  return (
    <Text style={{ color: cores.causa[causa], fontSize: 13, fontWeight: '600' }}>{nomeDaCausa(causa)}</Text>
  );
}
