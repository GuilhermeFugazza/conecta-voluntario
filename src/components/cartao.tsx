import { View, type ViewProps } from 'react-native';

import { Raio } from '@/constants/theme';
import { useCores } from '@/hooks/use-cores';

export function Cartao({ style, ...props }: ViewProps) {
  const cores = useCores();
  return (
    <View
      style={[
        {
          backgroundColor: cores.superficie,
          borderRadius: Raio.lg,
          borderCurve: 'continuous',
          padding: 16,
          gap: 12,
          boxShadow: '0 1px 3px rgba(16, 32, 28, 0.08)',
        },
        style,
      ]}
      {...props}
    />
  );
}
