import { CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { Aviso } from '@/components/aviso';
import { Botao } from '@/components/botao';
import { CampoCodigo } from '@/components/campo-codigo';
import { EstadoVazio } from '@/components/estado-vazio';
import { ICONES, Icone } from '@/components/icone';
import { CoresDaMarca, Raio } from '@/constants/theme';
import { useApp } from '@/contexto/app-contexto';
import { formatarDuracao } from '@/dominio/formatacao';
import { lerQrCode, mensagemDoErroPresenca } from '@/dominio/presenca';
import { useCores } from '@/hooks/use-cores';

type Props = {
  acaoId: string;
  onConcluido: () => void;
};

export function ConfirmarPresenca({ acaoId, onConcluido }: Props) {
  const cores = useCores();
  const { estado, confirmarPresenca } = useApp();
  const [permissao, pedirPermissao] = useCameraPermissions();
  const [codigo, setCodigo] = useState('');
  const [erro, setErro] = useState('');
  const [confirmada, setConfirmada] = useState(false);
  const [lendo, setLendo] = useState(false);

  const acao = estado.acoes.find((a) => a.id === acaoId);
  if (!acao) {
    return <EstadoVazio icone={ICONES.alerta} titulo="Ação não encontrada" texto="Volte e escolha outra ação." />;
  }
  const ong = estado.ongs.find((o) => o.id === acao.ongId);

  function confirmar(codigoInformado: string) {
    const resultado = confirmarPresenca(acaoId, codigoInformado);
    if (resultado.ok) {
      setErro('');
      setConfirmada(true);
    } else {
      setErro(mensagemDoErroPresenca(resultado.erro));
    }
  }

  async function abrirCamera() {
    setErro('');
    if (!permissao?.granted) {
      const resposta = await pedirPermissao();
      if (!resposta.granted) {
        setErro('Sem acesso à câmera. Digite o código acima.');
        return;
      }
    }
    setLendo(true);
  }

  function aoLerQrCode(texto: string) {
    if (!lendo) return;
    setLendo(false);
    const lido = lerQrCode(texto);
    if (!lido || lido.acaoId !== acaoId) {
      setErro('Este QR code não é desta ação.');
      return;
    }
    setCodigo(lido.codigo);
    confirmar(lido.codigo);
  }

  if (confirmada) {
    return (
      <ScrollView
        style={{ backgroundColor: cores.fundo }}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ padding: 16, gap: 20, paddingTop: 32, paddingBottom: 48 }}>
        <View
          style={{
            backgroundColor: CoresDaMarca.verde,
            borderRadius: Raio.xl,
            borderCurve: 'continuous',
            paddingVertical: 32,
            paddingHorizontal: 24,
            alignItems: 'center',
            gap: 14,
          }}>
          <View
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              backgroundColor: CoresDaMarca.ambar,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Icone nome={{ ios: 'checkmark', android: 'check' }} cor={CoresDaMarca.verde} tamanho={34} />
          </View>
          <Text style={{ color: CoresDaMarca.branco, fontSize: 26, fontWeight: '700', letterSpacing: -0.6 }}>
            Presença confirmada!
          </Text>
          <Text style={{ color: CoresDaMarca.branco, fontSize: 16, textAlign: 'center', opacity: 0.85, lineHeight: 22 }}>
            {`${formatarDuracao(acao.duracaoMin)} foram somadas ao seu histórico.`}
          </Text>
          <View
            style={{
              alignSelf: 'stretch',
              marginTop: 6,
              paddingTop: 16,
              borderTopWidth: 1,
              borderTopColor: 'rgba(255, 255, 255, 0.15)',
              alignItems: 'center',
              gap: 2,
            }}>
            <Text style={{ color: CoresDaMarca.branco, fontSize: 15, fontWeight: '600', textAlign: 'center' }}>
              {acao.titulo}
            </Text>
            <Text style={{ color: CoresDaMarca.branco, fontSize: 13, opacity: 0.7 }}>{ong?.nome}</Text>
          </View>
        </View>
        <Botao titulo="Ver minhas horas" icone={ICONES.certificado} onPress={onConcluido} />
      </ScrollView>
    );
  }

  return (
    <ScrollView
      style={{ backgroundColor: cores.fundo }}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ padding: 16, gap: 20, paddingBottom: 48 }}>
      <View style={{ gap: 6, paddingHorizontal: 4, paddingTop: 4 }}>
        <Text style={{ color: cores.texto, fontSize: 24, fontWeight: '700', letterSpacing: -0.6, lineHeight: 30 }}>
          {acao.titulo}
        </Text>
        <Text style={{ color: cores.textoSecundario, fontSize: 15, lineHeight: 21 }}>
          A coordenação da ação passa um código de 6 letras ou mostra um QR code.
        </Text>
      </View>

      <CampoCodigo
        rotulo="Código de presença"
        valor={codigo}
        onMudar={(texto) => {
          setCodigo(texto);
          setErro('');
        }}
        onConcluir={() => confirmar(codigo)}
        erro={Boolean(erro)}
      />

      {erro ? <Aviso tipo="erro" texto={erro} /> : null}

      <Botao titulo="Confirmar" onPress={() => confirmar(codigo)} desabilitado={codigo.length === 0} />

      {lendo ? (
        <View style={{ gap: 10 }}>
          <View style={{ height: 300, borderRadius: Raio.lg, overflow: 'hidden', backgroundColor: '#000' }}>
            <CameraView
              style={{ flex: 1 }}
              facing="back"
              barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
              onBarcodeScanned={({ data }) => aoLerQrCode(data)}
            />
          </View>
          <Botao titulo="Fechar câmera" variante="secundaria" onPress={() => setLendo(false)} />
        </View>
      ) : (
        <Botao titulo="Ler QR code" variante="secundaria" icone={ICONES.qrcode} onPress={abrirCamera} />
      )}
    </ScrollView>
  );
}
