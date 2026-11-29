import { Cores, CoresCausa, type PaletaCores } from '@/constants/theme';
import type { Causa } from '@/dominio/tipos';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function useCores(): PaletaCores & { causa: Record<Causa, string> } {
  const esquema = useColorScheme() === 'dark' ? 'dark' : 'light';
  return { ...Cores[esquema], causa: CoresCausa[esquema] };
}
