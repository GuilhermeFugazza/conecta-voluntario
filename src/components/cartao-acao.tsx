import { Pressable, Text, View } from 'react-native';

import { Raio, Sombra } from '@/constants/theme';
import { formatarDiaRelativo, formatarHora } from '@/dominio/formatacao';
import type { Acao, Ong } from '@/dominio/tipos';
import { useCores } from '@/hooks/use-cores';

import { BlocoData } from './bloco-data';
import { Selo } from './selo';
import { TagCausa } from './tag-causa';

type Props = {
  acao: Acao;
  ong: Ong | undefined;
  vagas: number;
  inscrito: boolean;
  agora: Date;
  onPress: () => void;
};

export function textoDeVagas(vagas: number) {
  if (vagas === 0) return 'Lotada';
  return vagas === 1 ? '1 vaga' : `${vagas} vagas`;
}

export function CartaoAcao({ acao, ong, vagas, inscrito, agora, onPress }: Props) {
  const cores = useCores();
  const quando = `${formatarDiaRelativo(acao.inicio, agora)} · ${formatarHora(acao.inicio)}`;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${acao.titulo}, ${ong?.nome ?? ''}, ${quando}`}
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        gap: 14,
        backgroundColor: pressed ? cores.superficieAlt : cores.superficie,
        borderRadius: Raio.lg,
        borderCurve: 'continuous',
        padding: 14,
        boxShadow: Sombra.cartao,
      })}>
      <BlocoData iso={acao.inicio} cor={cores.causa[acao.causa]} />
      <View style={{ flex: 1, gap: 6 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <TagCausa causa={acao.causa} />
          {inscrito ? <Selo texto="Inscrito" cor={cores.sucesso} fundo={cores.sucessoSuave} /> : null}
        </View>
        <Text numberOfLines={2} style={{ color: cores.texto, fontSize: 16, fontWeight: '600', letterSpacing: -0.2, lineHeight: 21 }}>
          {acao.titulo}
        </Text>
        <Text numberOfLines={1} style={{ color: cores.textoSecundario, fontSize: 14 }}>
          {ong?.nome}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginTop: 2 }}>
          <Text numberOfLines={1} style={{ flexShrink: 1, color: cores.textoSecundario, fontSize: 13 }}>
            {`${quando} · ${acao.local.split(',')[0]}`}
          </Text>
          <Text
            style={{
              color: vagas === 0 ? cores.erro : vagas <= 3 ? cores.destaque : cores.textoSecundario,
              fontSize: 13,
              fontWeight: '600',
            }}>
            {textoDeVagas(vagas)}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
