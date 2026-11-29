import { Pressable, ScrollView, Text, View } from 'react-native';

import { Avatar } from '@/components/avatar';
import { BlocoData } from '@/components/bloco-data';
import { Botao } from '@/components/botao';
import { CabecalhoTela } from '@/components/cabecalho-tela';
import { EstadoVazio } from '@/components/estado-vazio';
import { Grupo } from '@/components/grupo';
import { ICONES, Icone, type NomeIcone } from '@/components/icone';
import { Marca } from '@/components/marca';
import { TituloSecao } from '@/components/titulo-secao';
import { Raio, Sombra } from '@/constants/theme';
import { useApp } from '@/contexto/app-contexto';
import { contagemRegressiva, nomeDaCausa } from '@/dominio/acoes';
import { formatarDiaRelativo, formatarDuracao, formatarHoje, formatarHora, saudacao } from '@/dominio/formatacao';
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

function Indicador({
  valor,
  rotulo,
  icone,
  cor,
  fundo,
}: {
  valor: string;
  rotulo: string;
  icone: NomeIcone;
  cor: string;
  fundo: string;
}) {
  const cores = useCores();
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: cores.superficie,
        borderRadius: Raio.lg,
        borderCurve: 'continuous',
        boxShadow: Sombra.cartao,
        padding: 16,
        gap: 12,
      }}>
      <View
        style={{
          width: 34,
          height: 34,
          borderRadius: 11,
          borderCurve: 'continuous',
          backgroundColor: fundo,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Icone nome={icone} cor={cor} tamanho={17} />
      </View>
      <View style={{ gap: 1 }}>
        <Text
          style={{ color: cores.texto, fontSize: 26, fontWeight: '700', letterSpacing: -0.8, fontVariant: ['tabular-nums'] }}>
          {valor}
        </Text>
        <Text style={{ color: cores.textoSecundario, fontSize: 13 }}>{rotulo}</Text>
      </View>
    </View>
  );
}

/** Cartão verde da marca com a ação mais próxima. */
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
  const claro = cores.sobrePrimaria;

  return (
    <View
      style={{
        backgroundColor: cores.primaria,
        borderRadius: Raio.xl,
        borderCurve: 'continuous',
        overflow: 'hidden',
      }}>
      {/* círculos decorativos discretos, para o cartão não ficar chapado */}
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          width: 220,
          height: 220,
          borderRadius: 110,
          right: -70,
          top: -90,
          backgroundColor: claro,
          opacity: 0.07,
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          width: 120,
          height: 120,
          borderRadius: 60,
          right: 40,
          top: 70,
          backgroundColor: claro,
          opacity: 0.05,
        }}
      />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${item.acao.titulo}, ${quando}`}
        onPress={onAbrir}
        style={({ pressed }) => ({ padding: 20, gap: 16, opacity: pressed ? 0.85 : 1 })}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <Text style={{ color: claro, fontSize: 13, fontWeight: '600', opacity: 0.8 }}>
            {nomeDaCausa(item.acao.causa)}
          </Text>
          {contagem ? (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 6,
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: Raio.pill,
                backgroundColor: cores.destaqueSuave,
              }}>
              <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: cores.destaque }} />
              <Text style={{ color: cores.destaque, fontSize: 13, fontWeight: '700' }}>{contagem}</Text>
            </View>
          ) : null}
        </View>

        <View style={{ gap: 4 }}>
          <Text style={{ color: claro, fontSize: 24, fontWeight: '700', letterSpacing: -0.6, lineHeight: 30 }}>
            {item.acao.titulo}
          </Text>
          <Text style={{ color: claro, fontSize: 15, opacity: 0.75 }}>{item.ong?.nome}</Text>
        </View>

        <View style={{ flexDirection: 'row', gap: 18 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Icone nome={ICONES.relogio} cor={claro} tamanho={14} />
            <Text style={{ color: claro, fontSize: 14, fontWeight: '600' }}>{quando}</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 1 }}>
            <Icone nome={ICONES.local} cor={claro} tamanho={14} />
            <Text numberOfLines={1} style={{ flexShrink: 1, color: claro, fontSize: 14, fontWeight: '600' }}>
              {item.acao.local.split(',')[0]}
            </Text>
          </View>
        </View>
      </Pressable>

      {podeConfirmar(item, agora) ? (
        <View style={{ paddingHorizontal: 20, paddingBottom: 20 }}>
          <Botao titulo="Confirmar presença" variante="clara" icone={ICONES.qrcode} onPress={onConfirmar} />
        </View>
      ) : confirmada ? (
        <View style={{ paddingHorizontal: 20, paddingBottom: 18, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Icone nome={ICONES.check} cor={claro} tamanho={16} />
          <Text style={{ color: claro, fontSize: 14, fontWeight: '600' }}>Presença confirmada</Text>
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
  const primeiroNome = estado.voluntario.nome.trim().split(/\s+/)[0];
  const ola = primeiroNome ? `${saudacao(momento)}, ${primeiroNome}` : saudacao(momento);

  return (
    <ScrollView
      style={{ backgroundColor: cores.fundo }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 16, gap: 28, paddingBottom: 48 }}>
      <CabecalhoTela
        esquerda={<Marca />}
        direita={<Avatar nome={estado.voluntario.nome || 'Voluntário'} tamanho={36} />}
        sobretitulo={formatarHoje(momento)}
        titulo={ola}
      />

      {proxima ? (
        <View style={{ gap: 12 }}>
          <TituloSecao texto="Próxima ação" />
          <ProximaAcao
            item={proxima}
            agora={momento}
            onAbrir={() => onAbrirAcao(proxima.acao.id)}
            onConfirmar={() => onConfirmarPresenca(proxima.acao.id)}
          />
        </View>
      ) : null}

      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Indicador
          valor={formatarDuracao(horas.totalMin)}
          rotulo="horas voluntárias"
          icone={ICONES.certificado}
          cor={cores.destaque}
          fundo={cores.destaqueSuave}
        />
        <Indicador
          valor={String(itens.length)}
          rotulo={itens.length === 1 ? 'ação agendada' : 'ações agendadas'}
          icone={ICONES.calendario}
          cor={cores.primaria}
          fundo={cores.primariaSuave}
        />
      </View>

      {proxima ? (
        demais.length > 0 ? (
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
        ) : null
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
