import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/avatar';
import { Aviso } from '@/components/aviso';
import { BlocoData } from '@/components/bloco-data';
import { Botao } from '@/components/botao';
import { EstadoVazio } from '@/components/estado-vazio';
import { ICONES, Icone } from '@/components/icone';
import { LinhaInfo } from '@/components/linha-info';
import { TagCausa } from '@/components/tag-causa';
import { Raio, Sombra } from '@/constants/theme';
import { useApp } from '@/contexto/app-contexto';
import { contagemRegressiva, fimDaAcao, situacaoDaAcao, vagasRestantes } from '@/dominio/acoes';
import { formatarDataCurta, formatarDataLonga, formatarDuracao, formatarHora } from '@/dominio/formatacao';
import { mensagemDoErro, type ErroInscricao } from '@/dominio/inscricoes';
import { planejarLembrete } from '@/dominio/lembretes';
import { presencaDisponivel } from '@/dominio/presenca';
import { useCores } from '@/hooks/use-cores';

type Props = {
  acaoId: string;
  onConfirmarPresenca: (acaoId: string) => void;
};

function Divisor() {
  const cores = useCores();
  return <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: cores.borda }} />;
}

export function DetalheAcao({ acaoId, onConfirmarPresenca }: Props) {
  const cores = useCores();
  const { estado, agora, inscrever, cancelar } = useApp();
  const [erro, setErro] = useState<ErroInscricao | null>(null);

  const acao = estado.acoes.find((a) => a.id === acaoId);
  if (!acao) {
    return (
      <EstadoVazio icone={ICONES.alerta} titulo="Ação não encontrada" texto="Ela pode ter sido removida pela ONG." />
    );
  }

  const momento = agora();
  const ong = estado.ongs.find((o) => o.id === acao.ongId);
  const situacao = situacaoDaAcao(acao, momento);
  const vagas = vagasRestantes(acao, estado.inscricoes);
  const ocupacao = acao.vagas > 0 ? (acao.vagas - vagas) / acao.vagas : 1;
  const inscricao = estado.inscricoes.find(
    (i) => i.acaoId === acao.id && i.voluntarioId === estado.voluntario.id,
  );
  const lembrete = inscricao ? planejarLembrete(acao, new Date(inscricao.inscritoEm)) : null;
  const contagem = contagemRegressiva(acao, momento);
  const fim = fimDaAcao(acao).toISOString();

  function aoInscrever() {
    const resultado = inscrever(acaoId);
    setErro(resultado.ok ? null : resultado.erro);
  }

  function aoCancelar() {
    const resultado = cancelar(acaoId);
    setErro(resultado.ok ? null : resultado.erro);
  }

  return (
    <ScrollView
      style={{ backgroundColor: cores.fundo }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 16, gap: 24, paddingBottom: 48 }}>
      {/* cabeçalho */}
      <View style={{ gap: 14, paddingHorizontal: 4, paddingTop: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <TagCausa causa={acao.causa} />
          {contagem ? (
            <Text style={{ color: cores.primaria, fontSize: 13, fontWeight: '600' }}>{contagem}</Text>
          ) : null}
        </View>
        <Text
          selectable
          style={{ color: cores.texto, fontSize: 30, fontWeight: '700', letterSpacing: -0.8, lineHeight: 36 }}>
          {acao.titulo}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Avatar nome={ong?.nome ?? ''} tamanho={34} />
          <View style={{ gap: 1 }}>
            <Text style={{ color: cores.texto, fontSize: 15, fontWeight: '600' }}>{ong?.nome}</Text>
            <Text style={{ color: cores.textoSecundario, fontSize: 13 }}>{`ONG em ${ong?.cidade ?? ''}`}</Text>
          </View>
        </View>
      </View>

      {/* ingresso: quando, onde e vagas */}
      <View
        style={{
          backgroundColor: cores.superficie,
          borderRadius: Raio.xl,
          borderCurve: 'continuous',
          boxShadow: Sombra.cartao,
          padding: 18,
          gap: 16,
        }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <BlocoData iso={acao.inicio} tamanho="lg" cor={cores.causa[acao.causa]} solido={situacao !== 'encerrada'} />
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={{ color: cores.texto, fontSize: 18, fontWeight: '700', letterSpacing: -0.3 }}>
              {`${formatarHora(acao.inicio)} às ${formatarHora(fim)}`}
            </Text>
            <Text style={{ color: cores.textoSecundario, fontSize: 14 }}>
              {`${formatarDataLonga(acao.inicio)} · ${formatarDuracao(acao.duracaoMin)}`}
            </Text>
          </View>
        </View>

        <Divisor />
        <LinhaInfo icone={ICONES.local} texto={acao.local} detalhe="Ponto de encontro" />
        <Divisor />

        <View style={{ gap: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <Text style={{ color: cores.texto, fontSize: 15, fontWeight: '600' }}>{`${vagas} de ${acao.vagas} vagas livres`}</Text>
            {vagas > 0 && vagas <= 3 ? (
              <Text style={{ color: cores.destaque, fontSize: 13, fontWeight: '600' }}>Últimas vagas</Text>
            ) : null}
          </View>
          <View style={{ height: 6, borderRadius: 3, backgroundColor: cores.superficieAlt, overflow: 'hidden' }}>
            <View
              style={{
                width: `${Math.round(ocupacao * 100)}%`,
                height: 6,
                borderRadius: 3,
                backgroundColor: vagas === 0 ? cores.erro : cores.primaria,
              }}
            />
          </View>
        </View>
      </View>

      {/* situação e ação principal, logo abaixo do ingresso para não precisar rolar */}
      <View style={{ gap: 12 }}>
        {inscricao?.presencaConfirmadaEm ? (
          <Aviso tipo="sucesso" texto="Presença confirmada. As horas já estão no seu histórico." />
        ) : inscricao ? (
          <View style={{ gap: 6 }}>
            <Aviso tipo="sucesso" texto="Você está inscrito nesta ação" />
            {lembrete && lembrete.quando > momento ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                <Icone nome={ICONES.sino} cor={cores.textoSecundario} tamanho={13} />
                <Text style={{ color: cores.textoSecundario, fontSize: 13 }}>
                  {`Lembrete em ${formatarDataCurta(lembrete.quando.toISOString())} às ${formatarHora(lembrete.quando.toISOString())}`}
                </Text>
              </View>
            ) : null}
          </View>
        ) : null}

        {erro ? <Aviso tipo="erro" texto={mensagemDoErro(erro)} /> : null}

        {inscricao && !inscricao.presencaConfirmadaEm && presencaDisponivel(acao, momento) ? (
          <Botao titulo="Confirmar presença" icone={ICONES.qrcode} onPress={() => onConfirmarPresenca(acao.id)} />
        ) : null}

        {situacao === 'aberta' && !inscricao ? (
          vagas > 0 ? (
            <Botao titulo="Quero participar" onPress={aoInscrever} />
          ) : (
            <Botao titulo="Vagas esgotadas" desabilitado onPress={() => {}} />
          )
        ) : null}

        {situacao !== 'aberta' && !inscricao ? (
          <Aviso tipo="info" texto="As inscrições para esta ação estão encerradas." />
        ) : null}
      </View>

      {/* descrição */}
      <View style={{ gap: 8, paddingHorizontal: 4 }}>
        <Text style={{ color: cores.texto, fontSize: 20, fontWeight: '700', letterSpacing: -0.3 }}>Sobre a ação</Text>
        <Text selectable style={{ color: cores.texto, fontSize: 16, lineHeight: 24, opacity: 0.85 }}>
          {acao.descricao}
        </Text>
      </View>

      {/* cancelar fica no fim: é a ação menos comum e não deve competir com a principal */}
      {situacao === 'aberta' && inscricao ? (
        <Botao titulo="Cancelar inscrição" variante="textoPerigo" onPress={aoCancelar} style={{ minHeight: 44 }} />
      ) : null}
    </ScrollView>
  );
}
