import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { Aviso } from '@/components/aviso';
import { Botao } from '@/components/botao';
import { Cartao } from '@/components/cartao';
import { EstadoVazio } from '@/components/estado-vazio';
import { ICONES, Icone } from '@/components/icone';
import { LinhaInfo } from '@/components/linha-info';
import { TagCausa } from '@/components/tag-causa';
import { useApp } from '@/contexto/app-contexto';
import { fimDaAcao, situacaoDaAcao, vagasRestantes } from '@/dominio/acoes';
import {
  formatarDataCurta,
  formatarDataLonga,
  formatarDuracao,
  formatarHora,
} from '@/dominio/formatacao';
import { mensagemDoErro, type ErroInscricao } from '@/dominio/inscricoes';
import { planejarLembrete } from '@/dominio/lembretes';
import { presencaDisponivel } from '@/dominio/presenca';
import { useCores } from '@/hooks/use-cores';

type Props = {
  acaoId: string;
  onConfirmarPresenca: (acaoId: string) => void;
};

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
  const inscricao = estado.inscricoes.find(
    (i) => i.acaoId === acao.id && i.voluntarioId === estado.voluntario.id,
  );
  const lembrete = inscricao ? planejarLembrete(acao, new Date(inscricao.inscritoEm)) : null;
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
      contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 40 }}>
      <View style={{ gap: 10 }}>
        <TagCausa causa={acao.causa} />
        <Text selectable style={{ color: cores.texto, fontSize: 26, fontWeight: '800', letterSpacing: -0.3 }}>
          {acao.titulo}
        </Text>
        <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
          <Icone nome={ICONES.ong} cor={cores.textoSecundario} tamanho={14} />
          <Text style={{ color: cores.textoSecundario, fontSize: 15 }}>{ong?.nome}</Text>
        </View>
      </View>

      <Cartao>
        <LinhaInfo icone={ICONES.calendario} texto={formatarDataLonga(acao.inicio)} detalhe={formatarDataCurta(acao.inicio)} />
        <LinhaInfo
          icone={ICONES.relogio}
          texto={`${formatarHora(acao.inicio)} às ${formatarHora(fim)}`}
          detalhe={`${formatarDuracao(acao.duracaoMin)} de duração`}
        />
        <LinhaInfo icone={ICONES.local} texto={acao.local} />
        <LinhaInfo icone={ICONES.pessoas} texto={`${vagas} de ${acao.vagas} vagas livres`} />
      </Cartao>

      <View style={{ gap: 6 }}>
        <Text style={{ color: cores.texto, fontSize: 17, fontWeight: '700' }}>Sobre a ação</Text>
        <Text selectable style={{ color: cores.texto, fontSize: 15, lineHeight: 22 }}>
          {acao.descricao}
        </Text>
      </View>

      <View style={{ gap: 10 }}>
        {inscricao?.presencaConfirmadaEm ? (
          <Aviso tipo="sucesso" texto="Presença confirmada. As horas já estão no seu histórico." />
        ) : inscricao ? (
          <>
            <Aviso tipo="sucesso" texto="Você está inscrito nesta ação" />
            {lembrete && lembrete.quando > momento ? (
              <Text style={{ color: cores.textoSecundario, fontSize: 13, textAlign: 'center' }}>
                Lembrete agendado para {formatarDataCurta(lembrete.quando.toISOString())} às{' '}
                {formatarHora(lembrete.quando.toISOString())}
              </Text>
            ) : null}
          </>
        ) : null}

        {erro ? <Aviso tipo="erro" texto={mensagemDoErro(erro)} /> : null}

        {inscricao && !inscricao.presencaConfirmadaEm && presencaDisponivel(acao, momento) ? (
          <Botao titulo="Confirmar presença" icone={ICONES.qrcode} onPress={() => onConfirmarPresenca(acao.id)} />
        ) : null}

        {situacao === 'aberta' && inscricao ? (
          <Botao titulo="Cancelar inscrição" variante="perigo" onPress={aoCancelar} />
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
    </ScrollView>
  );
}
