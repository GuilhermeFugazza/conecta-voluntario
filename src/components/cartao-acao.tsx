import { Pressable, Text, View } from 'react-native';

import { Raio } from '@/constants/theme';
import { formatarDiaRelativo, formatarHora } from '@/dominio/formatacao';
import type { Acao, Ong } from '@/dominio/tipos';
import { useCores } from '@/hooks/use-cores';

import { ICONES, Icone } from './icone';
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
        backgroundColor: cores.superficie,
        borderRadius: Raio.lg,
        borderCurve: 'continuous',
        padding: 16,
        gap: 10,
        opacity: pressed ? 0.85 : 1,
        boxShadow: '0 1px 3px rgba(16, 32, 28, 0.08)',
      })}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <TagCausa causa={acao.causa} />
        <View style={{ flexDirection: 'row', gap: 6 }}>
          {inscrito ? <Selo texto="Inscrito" cor={cores.sucesso} fundo={cores.sucessoSuave} /> : null}
          <Selo
            texto={textoDeVagas(vagas)}
            cor={vagas === 0 ? cores.erro : cores.textoSecundario}
            fundo={vagas === 0 ? cores.erroSuave : cores.superficieAlt}
          />
        </View>
      </View>
      <View style={{ gap: 3 }}>
        <Text style={{ color: cores.texto, fontSize: 17, fontWeight: '700' }}>{acao.titulo}</Text>
        <Text style={{ color: cores.textoSecundario, fontSize: 14 }}>{ong?.nome}</Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 16, flexWrap: 'wrap' }}>
        <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center' }}>
          <Icone nome={ICONES.calendario} cor={cores.primaria} tamanho={14} />
          <Text style={{ color: cores.texto, fontSize: 13, fontWeight: '500' }}>{quando}</Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center', flexShrink: 1 }}>
          <Icone nome={ICONES.local} cor={cores.primaria} tamanho={14} />
          <Text numberOfLines={1} style={{ color: cores.texto, fontSize: 13, flexShrink: 1 }}>
            {acao.local}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
