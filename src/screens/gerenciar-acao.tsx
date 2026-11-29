import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

import { Avatar } from '@/components/avatar';
import { Aviso } from '@/components/aviso';
import { BlocoData } from '@/components/bloco-data';
import { Botao } from '@/components/botao';
import { Cartao } from '@/components/cartao';
import { EstadoVazio } from '@/components/estado-vazio';
import { Grupo } from '@/components/grupo';
import { ICONES, Icone } from '@/components/icone';
import { TagCausa } from '@/components/tag-causa';
import { TituloSecao } from '@/components/titulo-secao';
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
      contentContainerStyle={{ padding: 16, gap: 24, paddingBottom: 48 }}>
      <View style={{ gap: 12, paddingHorizontal: 4, paddingTop: 4 }}>
        <TagCausa causa={acao.causa} />
        <Text selectable style={{ color: cores.texto, fontSize: 28, fontWeight: '700', letterSpacing: -0.7, lineHeight: 34 }}>
          {acao.titulo}
        </Text>
      </View>

      <Cartao style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <BlocoData iso={acao.inicio} cor={cores.causa[acao.causa]} solido={disponivel} />
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ color: cores.texto, fontSize: 16, fontWeight: '600' }}>
            {`${formatarHora(acao.inicio)} às ${formatarHora(fim)}`}
          </Text>
          <Text numberOfLines={1} style={{ color: cores.textoSecundario, fontSize: 13 }}>
            {`${formatarDataLonga(acao.inicio)} · ${acao.local}`}
          </Text>
        </View>
      </Cartao>

      <View style={{ gap: 12 }}>
        <TituloSecao texto="Presença" />
        <Cartao style={{ padding: 20 }}>
          {acao.codigoPresenca && disponivel ? (
            <View style={{ alignItems: 'center', gap: 16 }}>
              <View style={{ padding: 14, backgroundColor: '#FFFFFF', borderRadius: Raio.md }}>
                <QRCode value={conteudoDoQrCode(acao)} size={196} />
              </View>
              <View style={{ alignItems: 'center', gap: 4 }}>
                <Text style={{ color: cores.textoSecundario, fontSize: 13, fontWeight: '600', letterSpacing: 0.4 }}>
                  CÓDIGO DE PRESENÇA
                </Text>
                <Text
                  testID="codigo-presenca"
                  selectable
                  style={{
                    color: cores.texto,
                    fontSize: 36,
                    fontWeight: '700',
                    letterSpacing: 8,
                    fontVariant: ['tabular-nums'],
                  }}>
                  {acao.codigoPresenca}
                </Text>
              </View>
              <Text style={{ color: cores.textoSecundario, fontSize: 14, textAlign: 'center', lineHeight: 20 }}>
                Os voluntários leem o QR code ou digitam o código no app.
              </Text>
            </View>
          ) : disponivel ? (
            <View style={{ gap: 14 }}>
              <Text style={{ color: cores.texto, fontSize: 15, lineHeight: 21 }}>
                Quando os voluntários chegarem, libere a presença. O app gera um código e um QR code para eles.
              </Text>
              <Botao titulo="Liberar presença" icone={ICONES.qrcode} onPress={liberar} />
            </View>
          ) : encerrada ? (
            <Text style={{ color: cores.textoSecundario, fontSize: 15, lineHeight: 21 }}>
              {`A ação terminou. ${presentes === 1 ? '1 voluntário teve' : `${presentes} voluntários tiveram`} a presença confirmada.`}
            </Text>
          ) : (
            <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
              <Icone nome={ICONES.relogio} cor={cores.textoSecundario} tamanho={17} />
              <Text style={{ flex: 1, color: cores.textoSecundario, fontSize: 15, lineHeight: 21 }}>
                A presença pode ser liberada a partir de 30 minutos antes do início da ação.
              </Text>
            </View>
          )}
        </Cartao>
      </View>

      {erro ? <Aviso tipo="erro" texto={erro} /> : null}

      <View style={{ gap: 12 }}>
        <TituloSecao
          texto={`Escala (${escala.length} ${escala.length === 1 ? 'inscrito' : 'inscritos'})`}
          detalhe={escala.length > 0 ? `${presentes} presentes` : undefined}
        />
        {escala.length === 0 ? (
          <Text style={{ color: cores.textoSecundario, fontSize: 15, paddingHorizontal: 4 }}>Ninguém se inscreveu ainda.</Text>
        ) : (
          <Grupo recuo={64}>
            {escala.map((linha) => {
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
                    paddingVertical: 12,
                    backgroundColor: pressed ? cores.superficieAlt : 'transparent',
                  })}>
                  <Avatar nome={nome} tamanho={36} />
                  <Text style={{ flex: 1, color: cores.texto, fontSize: 16 }}>{nome}</Text>
                  {linha.presente ? (
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                      <Icone nome={ICONES.check} cor={cores.sucesso} tamanho={18} />
                      <Text style={{ color: cores.sucesso, fontSize: 14, fontWeight: '600' }}>Presente</Text>
                    </View>
                  ) : (
                    <View
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 11,
                        borderWidth: 1.5,
                        borderColor: cores.textoTerciario,
                      }}
                    />
                  )}
                </Pressable>
              );
            })}
          </Grupo>
        )}
      </View>
    </ScrollView>
  );
}
