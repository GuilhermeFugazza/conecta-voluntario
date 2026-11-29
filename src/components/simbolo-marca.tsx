import Svg, { Circle, Path } from 'react-native-svg';

import { CoresDaMarca } from '@/constants/theme';

// Dois anéis entrelaçados: o voluntário e a ONG. O encontro dos dois fica em âmbar.
// Coordenadas num quadro de 64 x 64 (as mesmas usadas para gerar o ícone do app).
export const MARCA = {
  centros: [24, 40] as const,
  y: 32,
  raio: 14,
  traco: 6,
  // interseção dos dois círculos (lente), calculada para raio 14 e distância 16 entre centros
  lente: 'M32 20.51A14 14 0 0 1 32 43.49A14 14 0 0 1 32 20.51Z',
};

type Props = {
  tamanho: number;
  corDosAneis?: string;
  corDoEncontro?: string;
  opacidade?: number;
};

export function SimboloMarca({
  tamanho,
  corDosAneis = CoresDaMarca.branco,
  corDoEncontro = CoresDaMarca.ambar,
  opacidade = 1,
}: Props) {
  return (
    <Svg width={tamanho} height={tamanho} viewBox="4 4 56 56" opacity={opacidade}>
      <Path d={MARCA.lente} fill={corDoEncontro} />
      {MARCA.centros.map((cx) => (
        <Circle
          key={cx}
          cx={cx}
          cy={MARCA.y}
          r={MARCA.raio}
          stroke={corDosAneis}
          strokeWidth={MARCA.traco}
          fill="none"
        />
      ))}
    </Svg>
  );
}
