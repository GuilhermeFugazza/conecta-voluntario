import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

import { Aviso } from '@/components/aviso';
import { Botao } from '@/components/botao';
import { Cartao } from '@/components/cartao';
import { EstadoVazio } from '@/components/estado-vazio';
import { ICONES, Icone } from '@/components/icone';
import { LinhaInfo } from '@/components/linha-info';
import { TagCausa } from '@/components/tag-causa';
import { Raio } from '@/constants/theme';
import { useApp } from '@/contexto/app-contexto';
import { fimDaAcao, situacaoDaAcao } from '@/dominio/acoes';
import { formatarDataLonga, formatarHora } from '@/dominio/formatacao';
import { escalaDaAcao } from '@/dominio/painel-ong';
import { conteudoDoQrCode, mensagemDoErroPresenca, presencaDisponivel } from '@/dominio/presenca';
import { useCores } from '@/hooks/use-cores';

type Props = {
  acaoId: string;
};

export function GerenciarAcao({ acaoId }: Props) {
  const cores = useCores();
  const { estado, agora, liberarPresenca, alternarPresenca } = useApp();
  const [erro, setErro] = useState('');

  const acao = estado.acoes.find((a) => a.id === acaoId);
  if (!acao) {
    return <EstadoVazio icone={ICONES.alerta} titulo="Ação não encontrada" texto="Volte para o painel." />;
  }

  const momento = agora();
  const disponivel = presencaDisponivel(acao, momento);
  const encerrada = situacaoDaAcao(acao, momento) === 'encerrada';
  const escala = escalaDaAcao(estado, acao.id);
  const presentes = escala.filter((l) => l.presente).length;
  const fim = fimDaAcao(acao).toISOString();

  function liberar() {
    const resultado = liberarPresenca(acaoId);
    setErro(resultado.ok ? '' : mensagemDoErroPresenca(resultado.erro));
  }

  function alternar(voluntarioId: string) {
    const resultado = alternarPresenca(acaoId, voluntarioId);
    setErro(resultado.ok ? '' : mensagemDoErroPresenca(resultado.erro));
  }

  return (
    <ScrollView
      style={{ backgroundColor: cores.fundo }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 40 }}>
      <View style={{ gap: 10 }}>
        <TagCausa causa={acao.causa} />
        <Text selectable style={{ color: cores.texto, fontSize: 24, fontWeight: '800' }}>
          {acao.titulo}
        </Text>
      </View>

      <Cartao>
        <LinhaInfo icone={ICONES.calendario} texto={formatarDataLonga(acao.inicio)} />
        <LinhaInfo icone={ICONES.relogio} texto={`${formatarHora(acao.inicio)} às ${formatarHora(fim)}`} />
        <LinhaInfo icone={ICONES.local} texto={acao.local} />
      </Cartao>

      <Cartao>
        <Text style={{ color: cores.texto, fontSize: 17, fontWeight: '700' }}>Presença</Text>
        {acao.codigoPresenca && disponivel ? (
          <View style={{ alignItems: 'center', gap: 12 }}>
            <Text style={{ color: cores.textoSecundario, fontSize: 14, textAlign: 'center' }}>
              Mostre o QR code ou diga o código para os voluntários.
            </Text>
            <View style={{ padding: 12, backgroundColor: '#FFFFFF', borderRadius: Raio.md }}>
              <QRCode value={conteudoDoQrCode(acao)} size={200} />
            </View>
            <Text
              testID="codigo-presenca"
              selectable
              style={{
                color: cores.texto,
                fontSize: 34,
                fontWeight: '800',
                letterSpacing: 8,
                fontVariant: ['tabular-nums'],
              }}>
              {acao.codigoPresenca}
            </Text>
          </View>
        ) : disponivel ? (
          <>
            <Text style={{ color: cores.textoSecundario, fontSize: 14, lineHeight: 20 }}>
              Libere a presença quando os voluntários chegarem. O app gera um código e um QR code.
            </Text>
            <Botao titulo="Liberar presença" icone={ICONES.qrcode} onPress={liberar} />
          </>
        ) : encerrada ? (
          <Text style={{ color: cores.textoSecundario, fontSize: 14, lineHeight: 20 }}>
            {`A ação terminou. ${presentes === 1 ? '1 voluntário teve' : `${presentes} voluntários tiveram`} a presença confirmada.`}
          </Text>
        ) : (
          <Text style={{ color: cores.textoSecundario, fontSize: 14, lineHeight: 20 }}>
            A presença pode ser liberada a partir de 30 minutos antes do início da ação.
          </Text>
        )}
      </Cartao>

      {erro ? <Aviso tipo="erro" texto={erro} /> : null}

      <View style={{ gap: 8 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <Text style={{ color: cores.texto, fontSize: 17, fontWeight: '700' }}>
            {`Escala (${escala.length} ${escala.length === 1 ? 'inscrito' : 'inscritos'})`}
          </Text>
          <Text style={{ color: cores.textoSecundario, fontSize: 13 }}>{`${presentes} presentes`}</Text>
        </View>
        {escala.length === 0 ? (
          <Text style={{ color: cores.textoSecundario, fontSize: 14 }}>Ninguém se inscreveu ainda.</Text>
        ) : (
          <View style={{ backgroundColor: cores.superficie, borderRadius: Raio.lg, overflow: 'hidden' }}>
            {escala.map((linha, indice) => {
              const nome = linha.voluntario.nome.trim() || 'Voluntário do app';
              const situacao = linha.presente ? 'presente' : 'aguardando';
              return (
                <Pressable
                  key={linha.inscricao.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${nome}, ${situacao}`}
                  accessibilityHint="Toque para marcar ou desmarcar a presença"
                  onPress={() => alternar(linha.voluntario.id)}
                  style={({ pressed }) => ({
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 14,
                    borderTopWidth: indice === 0 ? 0 : 1,
                    borderTopColor: cores.borda,
                    opacity: pressed ? 0.7 : 1,
                  })}>
                  <Text style={{ flex: 1, color: cores.texto, fontSize: 15 }}>{nome}</Text>
                  {linha.presente ? (
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                      <Icone nome={ICONES.check} cor={cores.sucesso} tamanho={16} />
                      <Text style={{ color: cores.sucesso, fontSize: 13, fontWeight: '600' }}>Presente</Text>
                    </View>
                  ) : (
                    <Text style={{ color: cores.textoSecundario, fontSize: 13 }}>Aguardando</Text>
                  )}
                </Pressable>
              );
            })}
          </View>
        )}
      </View>
    </ScrollView>
  );
}
