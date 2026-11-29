import { Pressable, ScrollView, Text, View } from 'react-native';

import { EstadoVazio } from '@/components/estado-vazio';
import { ICONES, Icone } from '@/components/icone';
import { Selo } from '@/components/selo';
import { TagCausa } from '@/components/tag-causa';
import { Raio } from '@/constants/theme';
import { useApp } from '@/contexto/app-contexto';
import { formatarDiaRelativo, formatarHora } from '@/dominio/formatacao';
import { acoesDaOng, type ResumoAcaoOng } from '@/dominio/painel-ong';
import { presencaDisponivel } from '@/dominio/presenca';
import { useCores } from '@/hooks/use-cores';

type Props = {
  onAbrirAcao: (acaoId: string) => void;
};

function CartaoResumo({
  resumo,
  agora,
  encerrada,
  onPress,
}: {
  resumo: ResumoAcaoOng;
  agora: Date;
  encerrada: boolean;
  onPress: () => void;
}) {
  const cores = useCores();
  const { acao, inscritos, presentes } = resumo;
  const quando = `${formatarDiaRelativo(acao.inicio, agora)} · ${formatarHora(acao.inicio)}`;
  const preenchidas = `${inscritos} de ${acao.vagas} vagas preenchidas`;
  const progresso = acao.vagas > 0 ? Math.min(1, inscritos / acao.vagas) : 0;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${acao.titulo}, ${quando}, ${preenchidas}`}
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
        {!encerrada && presencaDisponivel(acao, agora) ? (
          <Selo texto="Hoje" cor={cores.destaque} fundo={cores.destaqueSuave} />
        ) : null}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Text style={{ flex: 1, color: cores.texto, fontSize: 17, fontWeight: '700' }}>{acao.titulo}</Text>
        <Icone nome={ICONES.seta} cor={cores.textoSecundario} tamanho={14} />
      </View>
      <View style={{ flexDirection: 'row', gap: 5, alignItems: 'center' }}>
        <Icone nome={ICONES.calendario} cor={cores.primaria} tamanho={14} />
        <Text style={{ color: cores.texto, fontSize: 13, fontWeight: '500' }}>{quando}</Text>
      </View>
      <View style={{ gap: 6 }}>
        <View style={{ height: 6, borderRadius: 3, backgroundColor: cores.superficieAlt, overflow: 'hidden' }}>
          <View style={{ width: `${progresso * 100}%`, height: 6, backgroundColor: cores.primaria }} />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ color: cores.textoSecundario, fontSize: 13 }}>{preenchidas}</Text>
          {encerrada ? (
            <Text style={{ color: cores.textoSecundario, fontSize: 13 }}>
              {presentes === 1 ? '1 presente' : `${presentes} presentes`}
            </Text>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

function TituloSecao({ texto }: { texto: string }) {
  const cores = useCores();
  return (
    <Text accessibilityRole="header" style={{ color: cores.texto, fontSize: 20, fontWeight: '800', marginTop: 8 }}>
      {texto}
    </Text>
  );
}

export function PainelOng({ onAbrirAcao }: Props) {
  const cores = useCores();
  const { estado, agora } = useApp();
  const momento = agora();
  const { proximas, encerradas } = acoesDaOng(estado, momento);

  return (
    <ScrollView
      style={{ backgroundColor: cores.fundo }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 40 }}>
      <TituloSecao texto="Próximas ações" />
      {proximas.length === 0 ? (
        <EstadoVazio
          icone={ICONES.calendario}
          titulo="Nenhuma ação marcada"
          texto="Use a aba Nova ação para divulgar a próxima."
        />
      ) : (
        proximas.map((r) => (
          <CartaoResumo
            key={r.acao.id}
            resumo={r}
            agora={momento}
            encerrada={false}
            onPress={() => onAbrirAcao(r.acao.id)}
          />
        ))
      )}

      {encerradas.length > 0 ? (
        <>
          <TituloSecao texto="Ações encerradas" />
          {encerradas.map((r) => (
            <CartaoResumo
              key={r.acao.id}
              resumo={r}
              agora={momento}
              encerrada
              onPress={() => onAbrirAcao(r.acao.id)}
            />
          ))}
        </>
      ) : null}
    </ScrollView>
  );
}
