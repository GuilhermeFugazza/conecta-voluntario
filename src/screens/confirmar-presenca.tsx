import { CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { Aviso } from '@/components/aviso';
import { Botao } from '@/components/botao';
import { CampoTexto } from '@/components/campo-texto';
import { EstadoVazio } from '@/components/estado-vazio';
import { ICONES, Icone } from '@/components/icone';
import { Raio } from '@/constants/theme';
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
        setErro('Sem acesso à câmera. Digite o código no campo acima.');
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
        contentContainerStyle={{ padding: 24, gap: 16, alignItems: 'center', paddingTop: 48 }}>
        <Icone nome={ICONES.check} cor={cores.sucesso} tamanho={64} />
        <Text style={{ color: cores.texto, fontSize: 24, fontWeight: '700', letterSpacing: -0.4 }}>Presença confirmada!</Text>
        <Text style={{ color: cores.textoSecundario, fontSize: 16, textAlign: 'center' }}>
          {`${formatarDuracao(acao.duracaoMin)} foram somadas ao seu histórico.`}
        </Text>
        <View style={{ alignSelf: 'stretch', marginTop: 8 }}>
          <Botao titulo="Ver minhas horas" icone={ICONES.certificado} onPress={onConcluido} />
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      style={{ backgroundColor: cores.fundo }}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 40 }}>
      <View style={{ gap: 6 }}>
        <Text style={{ color: cores.texto, fontSize: 22, fontWeight: '700', letterSpacing: -0.4 }}>{acao.titulo}</Text>
        <Text style={{ color: cores.textoSecundario, fontSize: 15, lineHeight: 21 }}>
          Peça o código de 6 letras para a coordenação da ação ou leia o QR code que ela mostrar.
        </Text>
      </View>

      <CampoTexto
        rotulo="Código de presença"
        placeholder="Ex.: K7P2QM"
        value={codigo}
        onChangeText={(texto) => {
          setCodigo(texto.toUpperCase());
          setErro('');
        }}
        autoCapitalize="characters"
        autoCorrect={false}
        maxLength={6}
        returnKeyType="done"
        onSubmitEditing={() => confirmar(codigo)}
        style={{ fontSize: 22, letterSpacing: 6, fontWeight: '700', textAlign: 'center' }}
      />

      {erro ? <Aviso tipo="erro" texto={erro} /> : null}

      <Botao titulo="Confirmar" onPress={() => confirmar(codigo)} />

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
