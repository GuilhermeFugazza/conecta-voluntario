import { Pressable, ScrollView, Text, View } from 'react-native';

import { BlocoData } from '@/components/bloco-data';
import { Botao } from '@/components/botao';
import { EstadoVazio } from '@/components/estado-vazio';
import { Grupo } from '@/components/grupo';
import { ICONES, Icone } from '@/components/icone';
import { TagCausa } from '@/components/tag-causa';
import { TituloSecao } from '@/components/titulo-secao';
import { Raio, Sombra } from '@/constants/theme';
import { useApp } from '@/contexto/app-contexto';
import { contagemRegressiva } from '@/dominio/acoes';
import { formatarDiaRelativo, formatarDuracao, formatarHora } from '@/dominio/formatacao';
import { historicoDeHoras } from '@/dominio/horas';
import { agendaDoVoluntario, type ItemAgenda } from '@/dominio/inscricoes';
import { presencaDisponivel } from '@/dominio/presenca';
import { useCores } from '@/hooks/use-cores';

type Props = {
  onAbrirAcao: (acaoId: string) => void;
  onConfirmarPresenca: (acaoId: string) => void;
  onExplorar: () => void;
};

function quandoE(item: ItemAgenda, agora: Date) {
  return `${formatarDiaRelativo(item.acao.inicio, agora)} · ${formatarHora(item.acao.inicio)}`;
}

function podeConfirmar(item: ItemAgenda, agora: Date) {
  return !item.inscricao.presencaConfirmadaEm && presencaDisponivel(item.acao, agora);
}

function Numero({ valor, rotulo }: { valor: string; rotulo: string }) {
  const cores = useCores();
  return (
    <View style={{ flex: 1, gap: 2 }}>
      <Text
        style={{
          color: cores.texto,
          fontSize: 28,
          fontWeight: '700',
          letterSpacing: -0.8,
          fontVariant: ['tabular-nums'],
        }}>
        {valor}
      </Text>
      <Text style={{ color: cores.textoSecundario, fontSize: 13 }}>{rotulo}</Text>
    </View>
  );
}

function ProximaAcao({
  item,
  agora,
  onAbrir,
  onConfirmar,
}: {
  item: ItemAgenda;
  agora: Date;
  onAbrir: () => void;
  onConfirmar: () => void;
}) {
  const cores = useCores();
  const contagem = contagemRegressiva(item.acao, agora);
  const quando = quandoE(item, agora);
  const confirmada = Boolean(item.inscricao.presencaConfirmadaEm);

  return (
    <View
      style={{
        backgroundColor: cores.superficie,
        borderRadius: Raio.xl,
        borderCurve: 'continuous',
        boxShadow: Sombra.cartao,
        overflow: 'hidden',
      }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${item.acao.titulo}, ${quando}`}
        onPress={onAbrir}
        style={({ pressed }) => ({
          padding: 20,
          gap: 14,
          backgroundColor: pressed ? cores.superficieAlt : 'transparent',
        })}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <TagCausa causa={item.acao.causa} />
          {contagem ? (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 6,
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: Raio.pill,
                backgroundColor: cores.primariaSuave,
              }}>
              <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: cores.primaria }} />
              <Text style={{ color: cores.primaria, fontSize: 13, fontWeight: '600' }}>{contagem}</Text>
            </View>
          ) : null}
        </View>

        <View style={{ gap: 4 }}>
          <Text style={{ color: cores.texto, fontSize: 22, fontWeight: '700', letterSpacing: -0.4, lineHeight: 28 }}>
            {item.acao.titulo}
          </Text>
          <Text style={{ color: cores.textoSecundario, fontSize: 15 }}>{item.ong?.nome}</Text>
        </View>

        <View style={{ flexDirection: 'row', gap: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Icone nome={ICONES.relogio} cor={cores.textoSecundario} tamanho={14} />
            <Text style={{ color: cores.texto, fontSize: 14, fontWeight: '500' }}>{quando}</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 1 }}>
            <Icone nome={ICONES.local} cor={cores.textoSecundario} tamanho={14} />
            <Text numberOfLines={1} style={{ flexShrink: 1, color: cores.texto, fontSize: 14, fontWeight: '500' }}>
              {item.acao.local.split(',')[0]}
            </Text>
          </View>
        </View>
      </Pressable>

      {podeConfirmar(item, agora) ? (
        <View style={{ paddingHorizontal: 20, paddingBottom: 20 }}>
          <Botao titulo="Confirmar presença" icone={ICONES.qrcode} onPress={onConfirmar} />
        </View>
      ) : confirmada ? (
        <View style={{ paddingHorizontal: 20, paddingBottom: 18, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Icone nome={ICONES.check} cor={cores.sucesso} tamanho={16} />
          <Text style={{ color: cores.sucesso, fontSize: 14, fontWeight: '600' }}>Presença confirmada</Text>
        </View>
      ) : null}
    </View>
  );
}

function LinhaAgenda({
  item,
  agora,
  onAbrir,
  onConfirmar,
}: {
  item: ItemAgenda;
  agora: Date;
  onAbrir: () => void;
  onConfirmar: () => void;
}) {
  const cores = useCores();
  const quando = quandoE(item, agora);
  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${item.acao.titulo}, ${quando}`}
        onPress={onAbrir}
        style={({ pressed }) => ({
          flexDirection: 'row',
          alignItems: 'center',
          gap: 14,
          padding: 14,
          backgroundColor: pressed ? cores.superficieAlt : 'transparent',
        })}>
        <BlocoData iso={item.acao.inicio} />
        <View style={{ flex: 1, gap: 3 }}>
          <Text numberOfLines={2} style={{ color: cores.texto, fontSize: 16, fontWeight: '600', letterSpacing: -0.2 }}>
            {item.acao.titulo}
          </Text>
          <Text numberOfLines={1} style={{ color: cores.textoSecundario, fontSize: 14 }}>
            {`${formatarHora(item.acao.inicio)} · ${item.ong?.nome ?? ''}`}
          </Text>
        </View>
        <Icone nome={ICONES.seta} cor={cores.textoTerciario} tamanho={13} />
      </Pressable>
      {podeConfirmar(item, agora) ? (
        <View style={{ paddingHorizontal: 14, paddingBottom: 14 }}>
          <Botao titulo="Confirmar presença" tamanho="sm" icone={ICONES.qrcode} onPress={onConfirmar} />
        </View>
      ) : null}
    </View>
  );
}

export function Agenda({ onAbrirAcao, onConfirmarPresenca, onExplorar }: Props) {
  const cores = useCores();
  const { estado, agora } = useApp();
  const momento = agora();
  const itens = agendaDoVoluntario(estado, momento);
  const horas = historicoDeHoras(estado);
  const [proxima, ...demais] = itens;

  return (
    <ScrollView
      style={{ backgroundColor: cores.fundo }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 16, gap: 28, paddingBottom: 48 }}>
      <View
        style={{
          flexDirection: 'row',
          backgroundColor: cores.superficie,
          borderRadius: Raio.lg,
          borderCurve: 'continuous',
          boxShadow: Sombra.cartao,
          paddingVertical: 16,
          paddingHorizontal: 20,
          gap: 16,
        }}>
        <Numero valor={formatarDuracao(horas.totalMin)} rotulo="horas voluntárias" />
        <View style={{ width: 1, backgroundColor: cores.borda }} />
        <Numero valor={String(itens.length)} rotulo={itens.length === 1 ? 'ação agendada' : 'ações agendadas'} />
      </View>

      {proxima ? (
        <>
          <View style={{ gap: 12 }}>
            <TituloSecao texto="Próxima ação" />
            <ProximaAcao
              item={proxima}
              agora={momento}
              onAbrir={() => onAbrirAcao(proxima.acao.id)}
              onConfirmar={() => onConfirmarPresenca(proxima.acao.id)}
            />
          </View>

          {demais.length > 0 ? (
            <View style={{ gap: 12 }}>
              <TituloSecao texto="Depois" />
              <Grupo recuo={80}>
                {demais.map((item) => (
                  <LinhaAgenda
                    key={item.acao.id}
                    item={item}
                    agora={momento}
                    onAbrir={() => onAbrirAcao(item.acao.id)}
                    onConfirmar={() => onConfirmarPresenca(item.acao.id)}
                  />
                ))}
              </Grupo>
            </View>
          ) : null}
        </>
      ) : (
        <EstadoVazio
          icone={ICONES.calendario}
          titulo="Sua agenda está vazia"
          texto="Escolha uma ação perto de você. Ela aparece aqui, e o app avisa antes de começar.">
          <Botao titulo="Ver ações" onPress={onExplorar} />
        </EstadoVazio>
      )}
    </ScrollView>
  );
}
