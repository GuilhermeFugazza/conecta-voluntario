import { Pressable, ScrollView, Text, View } from 'react-native';

import { CabecalhoTela } from '@/components/cabecalho-tela';
import { EstadoVazio } from '@/components/estado-vazio';
import { Grupo } from '@/components/grupo';
import { ICONES, Icone } from '@/components/icone';
import { TituloSecao } from '@/components/titulo-secao';
import { Raio, Sombra } from '@/constants/theme';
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

  if (quantidade === 0) {
    return (
      <ScrollView
        style={{ backgroundColor: cores.fundo }}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ padding: 16 }}>
        <CabecalhoTela titulo="Suas horas" />
        <EstadoVazio
          icone={ICONES.certificado}
          titulo="Você ainda não tem horas registradas"
          texto="Participe de uma ação e confirme a presença com o código da ONG. As horas e o certificado aparecem aqui."
        />
      </ScrollView>
    );
  }

  return (
    <ScrollView
      style={{ backgroundColor: cores.fundo }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 16, gap: 28, paddingBottom: 48 }}>
      <CabecalhoTela titulo="Suas horas" />
      <View
        style={{
          backgroundColor: cores.superficie,
          borderRadius: Raio.xl,
          borderCurve: 'continuous',
          boxShadow: Sombra.cartao,
          padding: 22,
          gap: 4,
        }}>
        <Text style={{ color: cores.textoSecundario, fontSize: 14, fontWeight: '500' }}>Tempo doado</Text>
        <Text
          style={{
            color: cores.texto,
            fontSize: 52,
            fontWeight: '700',
            letterSpacing: -2,
            fontVariant: ['tabular-nums'],
          }}>
          {formatarDuracao(historico.totalMin)}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Icone nome={ICONES.certificado} cor={cores.primaria} tamanho={15} />
          <Text style={{ color: cores.primaria, fontSize: 14, fontWeight: '600' }}>
            {quantidade === 1 ? 'em 1 ação' : `em ${quantidade} ações`}
          </Text>
        </View>
      </View>

      <View style={{ gap: 12 }}>
        <TituloSecao texto="Certificados" detalhe={String(quantidade)} />
        <Grupo>
          {historico.participacoes.map((p) => (
            <Pressable
              key={p.inscricao.id}
              accessibilityRole="button"
              accessibilityLabel={`${p.acao.titulo}, ${formatarDuracao(p.minutos)}, ver certificado`}
              onPress={() => onAbrirCertificado(p.acao.id)}
              style={({ pressed }) => ({
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                paddingVertical: 14,
                paddingHorizontal: 16,
                backgroundColor: pressed ? cores.superficieAlt : 'transparent',
              })}>
              <View style={{ flex: 1, gap: 3 }}>
                <Text numberOfLines={2} style={{ color: cores.texto, fontSize: 16, fontWeight: '600', letterSpacing: -0.2 }}>
                  {p.acao.titulo}
                </Text>
                <Text numberOfLines={1} style={{ color: cores.textoSecundario, fontSize: 13 }}>
                  {`${formatarDataCurta(p.acao.inicio)} · ${p.ong?.nome ?? ''}`}
                </Text>
              </View>
              <Text style={{ color: cores.texto, fontSize: 15, fontWeight: '600', fontVariant: ['tabular-nums'] }}>
                {formatarDuracao(p.minutos)}
              </Text>
              <Icone nome={ICONES.seta} cor={cores.textoTerciario} tamanho={13} />
            </Pressable>
          ))}
        </Grupo>
      </View>
    </ScrollView>
  );
}
