import { SymbolView, type SymbolViewProps } from 'expo-symbols';

import type { Causa } from '@/dominio/tipos';

export type NomeIcone = SymbolViewProps['name'];

type Props = {
  nome: NomeIcone;
  cor: string;
  tamanho?: number;
};

/** SF Symbols no iOS e Material Symbols no Android. */
export function Icone({ nome, cor, tamanho = 18 }: Props) {
  return (
    <SymbolView
      name={nome}
      tintColor={cor}
      resizeMode="scaleAspectFit"
      style={{ width: tamanho, height: tamanho }}
    />
  );
}

export const ICONES = {
  calendario: { ios: 'calendar', android: 'calendar_month' },
  relogio: { ios: 'clock', android: 'schedule' },
  local: { ios: 'mappin.and.ellipse', android: 'location_on' },
  pessoas: { ios: 'person.2.fill', android: 'group' },
  ong: { ios: 'building.2.fill', android: 'apartment' },
  sino: { ios: 'bell.fill', android: 'notifications' },
  check: { ios: 'checkmark.circle.fill', android: 'check_circle' },
  alerta: { ios: 'exclamationmark.triangle.fill', android: 'warning' },
  busca: { ios: 'magnifyingglass', android: 'search' },
  qrcode: { ios: 'qrcode.viewfinder', android: 'qr_code_scanner' },
  certificado: { ios: 'rosette', android: 'workspace_premium' },
  seta: { ios: 'chevron.right', android: 'chevron_right' },
  compartilhar: { ios: 'square.and.arrow.up', android: 'share' },
} satisfies Record<string, NomeIcone>;

export const ICONE_DA_CAUSA: Record<Causa, NomeIcone> = {
  educacao: { ios: 'book.fill', android: 'menu_book' },
  'meio-ambiente': { ios: 'leaf.fill', android: 'eco' },
  animais: { ios: 'pawprint.fill', android: 'pets' },
  'assistencia-social': { ios: 'heart.fill', android: 'volunteer_activism' },
  saude: { ios: 'cross.case.fill', android: 'medical_services' },
};
