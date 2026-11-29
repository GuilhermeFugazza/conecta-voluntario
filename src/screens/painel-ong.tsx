import { Pressable, ScrollView, Text, View } from 'react-native';

import { BlocoData } from '@/components/bloco-data';
import { CabecalhoTela } from '@/components/cabecalho-tela';
import { Marca } from '@/components/marca';
import { EstadoVazio } from '@/components/estado-vazio';
import { ICONES } from '@/components/icone';
import { Selo } from '@/components/selo';
import { TituloSecao } from '@/components/titulo-secao';
import { Raio, Sombra } from '@/constants/theme';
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
  const hoje = !encerrada && presencaDisponivel(acao, agora);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${acao.titulo}, ${quando}, ${preenchidas}`}
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        gap: 14,
        backgroundColor: pressed ? cores.superficieAlt : cores.superficie,
        borderRadius: Raio.lg,
        borderCurve: 'continuous',
        boxShadow: Sombra.cartao,
        padding: 14,
        opacity: encerrada ? 0.85 : 1,
      })}>
      <BlocoData iso={acao.inicio} cor={cores.causa[acao.causa]} solido={hoje} />
      <View style={{ flex: 1, gap: 6 }}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
          <Text numberOfLines={2} style={{ flex: 1, color: cores.texto, fontSize: 16, fontWeight: '600', letterSpacing: -0.2 }}>
            {acao.titulo}
          </Text>
          {hoje ? <Selo texto="Agora" cor={cores.primaria} fundo={cores.primariaSuave} /> : null}
        </View>
        <Text style={{ color: cores.textoSecundario, fontSize: 13 }}>{quando}</Text>
        <View style={{ gap: 6, marginTop: 4 }}>
          <View style={{ height: 4, borderRadius: 2, backgroundColor: cores.superficieAlt, overflow: 'hidden' }}>
            <View
              style={{ width: `${progresso * 100}%`, height: 4, borderRadius: 2, backgroundColor: cores.primaria }}
            />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: cores.textoSecundario, fontSize: 13 }}>{preenchidas}</Text>
            {encerrada ? (
              <Text style={{ color: cores.textoSecundario, fontSize: 13, fontWeight: '600' }}>
                {presentes === 1 ? '1 presente' : `${presentes} presentes`}
              </Text>
            ) : null}
          </View>
        </View>
      </View>
    </Pressable>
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
      contentContainerStyle={{ padding: 16, gap: 28, paddingBottom: 48 }}>
      <CabecalhoTela
        esquerda={<Marca />}
        sobretitulo={estado.ongs.find((o) => o.id === estado.ongId)?.nome}
        titulo="Painel"
      />
      <View style={{ gap: 10 }}>
        <TituloSecao texto="Próximas ações" detalhe={proximas.length > 0 ? String(proximas.length) : undefined} />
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
      </View>

      {encerradas.length > 0 ? (
        <View style={{ gap: 10 }}>
          <TituloSecao texto="Ações encerradas" detalhe={String(encerradas.length)} />
          {encerradas.map((r) => (
            <CartaoResumo
              key={r.acao.id}
              resumo={r}
              agora={momento}
              encerrada
              onPress={() => onAbrirAcao(r.acao.id)}
            />
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
}
