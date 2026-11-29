import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Aviso } from '@/components/aviso';
import { Botao } from '@/components/botao';
import { EstadoVazio } from '@/components/estado-vazio';
import { ICONES } from '@/components/icone';
import { Marca } from '@/components/marca';
import { Raio, Sombra } from '@/constants/theme';
import { useApp } from '@/contexto/app-contexto';
import { gerarCertificado, htmlDoCertificado } from '@/dominio/horas';
import { useCores } from '@/hooks/use-cores';

type Props = {
  acaoId: string;
};

function Dado({ rotulo, valor }: { rotulo: string; valor: string }) {
  const cores = useCores();
  return (
    <View style={{ flex: 1, gap: 3 }}>
      <Text style={{ color: cores.textoSecundario, fontSize: 11, fontWeight: '600', letterSpacing: 0.6, textTransform: 'uppercase' }}>
        {rotulo}
      </Text>
      <Text selectable style={{ color: cores.texto, fontSize: 15, fontWeight: '600' }}>
        {valor}
      </Text>
    </View>
  );
}

export function TelaCertificado({ acaoId }: Props) {
  const cores = useCores();
  const { estado } = useApp();
  const [gerando, setGerando] = useState(false);
  const [erro, setErro] = useState('');

  const resultado = gerarCertificado(estado, acaoId);
  if (!resultado.ok) {
    return (
      <EstadoVazio
        icone={ICONES.certificado}
        titulo="Certificado indisponível"
        texto="O certificado sai depois que a sua presença na ação é confirmada."
      />
    );
  }
  const certificado = resultado.valor;

  async function compartilhar() {
    setErro('');
    setGerando(true);
    try {
      const { uri } = await Print.printToFileAsync({ html: htmlDoCertificado(certificado) });
      await Sharing.shareAsync(uri, {
        mimeType: 'application/pdf',
        UTI: 'com.adobe.pdf',
        dialogTitle: 'Certificado de trabalho voluntário',
      });
    } catch {
      setErro('Não foi possível gerar o PDF. Tente de novo.');
    } finally {
      setGerando(false);
    }
  }

  return (
    <ScrollView
      style={{ backgroundColor: cores.fundo }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 48 }}>
      {/* prévia do documento, com o mesmo conteúdo do PDF */}
      <View
        style={{
          backgroundColor: cores.superficie,
          borderRadius: Raio.lg,
          borderCurve: 'continuous',
          boxShadow: Sombra.cartao,
          padding: 24,
          gap: 22,
        }}>
        <Marca />

        <View style={{ gap: 4 }}>
          <Text style={{ color: cores.textoSecundario, fontSize: 12, fontWeight: '600', letterSpacing: 1.2 }}>
            CERTIFICADO
          </Text>
          <Text style={{ color: cores.texto, fontSize: 26, fontWeight: '700', letterSpacing: -0.7, lineHeight: 31 }}>
            Trabalho voluntário
          </Text>
        </View>

        <Text selectable style={{ color: cores.texto, fontSize: 16, lineHeight: 25 }}>
          {certificado.texto}
        </Text>

        <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: cores.borda }} />

        <View style={{ flexDirection: 'row', gap: 16 }}>
          <Dado rotulo="Carga horária" valor={certificado.cargaHoraria} />
          <Dado rotulo="Data" valor={certificado.data} />
        </View>

        <View style={{ gap: 3 }}>
          <Text style={{ color: cores.textoSecundario, fontSize: 11, fontWeight: '600', letterSpacing: 0.6 }}>
            CÓDIGO DE VALIDAÇÃO
          </Text>
          <Text
            selectable
            style={{ color: cores.texto, fontSize: 17, fontWeight: '700', letterSpacing: 1.5, fontVariant: ['tabular-nums'] }}>
            {certificado.codigo}
          </Text>
        </View>
      </View>

      {erro ? <Aviso tipo="erro" texto={erro} /> : null}

      <Botao titulo="Compartilhar PDF" icone={ICONES.compartilhar} carregando={gerando} onPress={compartilhar} />
    </ScrollView>
  );
}
