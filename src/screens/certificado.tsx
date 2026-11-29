import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { Aviso } from '@/components/aviso';
import { Botao } from '@/components/botao';
import { Cartao } from '@/components/cartao';
import { EstadoVazio } from '@/components/estado-vazio';
import { ICONES, Icone } from '@/components/icone';
import { useApp } from '@/contexto/app-contexto';
import { gerarCertificado, htmlDoCertificado } from '@/dominio/horas';
import { useCores } from '@/hooks/use-cores';

type Props = {
  acaoId: string;
};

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
      contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 40 }}>
      <Cartao style={{ gap: 16, padding: 22, borderTopWidth: 6, borderTopColor: cores.primaria }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Icone nome={ICONES.certificado} cor={cores.primaria} tamanho={22} />
          <Text
            style={{
              color: cores.primaria,
              fontSize: 12,
              fontWeight: '700',
              letterSpacing: 2,
              textTransform: 'uppercase',
            }}>
            Conecta Voluntário
          </Text>
        </View>
        <Text style={{ color: cores.texto, fontSize: 22, fontWeight: '700', letterSpacing: -0.4 }}>
          Certificado de trabalho voluntário
        </Text>
        <Text selectable style={{ color: cores.texto, fontSize: 16, lineHeight: 24 }}>
          {certificado.texto}
        </Text>
        <View style={{ gap: 2 }}>
          <Text style={{ color: cores.textoSecundario, fontSize: 12 }}>Código de validação</Text>
          <Text
            selectable
            style={{ color: cores.texto, fontSize: 15, fontWeight: '700', fontFamily: 'Menlo', letterSpacing: 1 }}>
            {certificado.codigo}
          </Text>
        </View>
      </Cartao>

      {erro ? <Aviso tipo="erro" texto={erro} /> : null}

      <Botao
        titulo="Compartilhar PDF"
        icone={ICONES.compartilhar}
        carregando={gerando}
        onPress={compartilhar}
      />
    </ScrollView>
  );
}
