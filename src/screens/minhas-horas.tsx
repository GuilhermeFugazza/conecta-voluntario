import { FlatList, Pressable, Text, View } from 'react-native';

import { Cartao } from '@/components/cartao';
import { EstadoVazio } from '@/components/estado-vazio';
import { ICONES, Icone } from '@/components/icone';
import { TagCausa } from '@/components/tag-causa';
import { Raio } from '@/constants/theme';
import { useApp } from '@/contexto/app-contexto';
import { formatarDataCurta, formatarDuracao } from '@/dominio/formatacao';
import { historicoDeHoras } from '@/dominio/horas';
import { useCores } from '@/hooks/use-cores';

type Props = {
  onAbrirCertificado: (acaoId: string) => void;
};

export function MinhasHoras({ onAbrirCertificado }: Props) {
  const cores = useCores();
  const { estado } = useApp();
  const historico = historicoDeHoras(estado);
  const quantidade = historico.participacoes.length;

  return (
    <FlatList
      style={{ backgroundColor: cores.fundo }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 16, gap: 12 }}
      data={historico.participacoes}
      keyExtractor={(p) => p.inscricao.id}
      ListHeaderComponent={
        quantidade > 0 ? (
          <View style={{ gap: 16, paddingBottom: 4 }}>
            <Cartao style={{ backgroundColor: cores.primaria, gap: 4 }}>
              <Text style={{ color: cores.sobrePrimaria, fontSize: 14, fontWeight: '600', opacity: 0.85 }}>
                Total de horas voluntárias
              </Text>
              <Text
                style={{
                  color: cores.sobrePrimaria,
                  fontSize: 44,
                  fontWeight: '800',
                  fontVariant: ['tabular-nums'],
                }}>
                {formatarDuracao(historico.totalMin)}
              </Text>
              <Text style={{ color: cores.sobrePrimaria, fontSize: 15, opacity: 0.85 }}>
                {quantidade === 1 ? 'em 1 ação' : `em ${quantidade} ações`}
              </Text>
            </Cartao>
            <Text style={{ color: cores.textoSecundario, fontSize: 14 }}>
              Toque em uma participação para ver o certificado.
            </Text>
          </View>
        ) : undefined
      }
      ListEmptyComponent={
        <EstadoVazio
          icone={ICONES.certificado}
          titulo="Você ainda não tem horas registradas"
          texto="Participe de uma ação e confirme a presença com o código da ONG. As horas aparecem aqui."
        />
      }
      renderItem={({ item }) => (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${item.acao.titulo}, ${formatarDuracao(item.minutos)}, ver certificado`}
          onPress={() => onAbrirCertificado(item.acao.id)}
          style={({ pressed }) => ({
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            backgroundColor: cores.superficie,
            borderRadius: Raio.lg,
            borderCurve: 'continuous',
            padding: 16,
            opacity: pressed ? 0.85 : 1,
            boxShadow: '0 1px 3px rgba(16, 32, 28, 0.08)',
          })}>
          <View style={{ flex: 1, gap: 6 }}>
            <TagCausa causa={item.acao.causa} />
            <Text style={{ color: cores.texto, fontSize: 16, fontWeight: '700' }}>{item.acao.titulo}</Text>
            <Text style={{ color: cores.textoSecundario, fontSize: 13 }}>
              {`${item.ong?.nome ?? ''} · ${formatarDataCurta(item.acao.inicio)}`}
            </Text>
          </View>
          <Text style={{ color: cores.primaria, fontSize: 17, fontWeight: '800' }}>
            {formatarDuracao(item.minutos)}
          </Text>
          <Icone nome={ICONES.seta} cor={cores.textoSecundario} tamanho={14} />
        </Pressable>
      )}
    />
  );
}
