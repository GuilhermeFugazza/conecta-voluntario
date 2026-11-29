import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { Aviso } from '@/components/aviso';
import { Botao } from '@/components/botao';
import { CampoTexto } from '@/components/campo-texto';
import { Cartao } from '@/components/cartao';
import { useApp } from '@/contexto/app-contexto';
import { useCores } from '@/hooks/use-cores';

type Props = {
  onSair: () => void;
};

export function TelaPerfil({ onSair }: Props) {
  const cores = useCores();
  const { estado, atualizarNome, sair, restaurarDemonstracao } = useApp();
  const [nome, setNome] = useState(estado.voluntario.nome);
  const [aviso, setAviso] = useState<{ tipo: 'erro' | 'sucesso'; texto: string } | null>(null);
  const ong = estado.ongs.find((o) => o.id === estado.ongId);
  const ehOng = estado.perfil === 'ong';

  function salvarNome() {
    if (!nome.trim()) {
      setAviso({ tipo: 'erro', texto: 'Digite seu nome.' });
      return;
    }
    atualizarNome(nome);
    setAviso({ tipo: 'sucesso', texto: 'Nome atualizado.' });
  }

  function trocarDePerfil() {
    sair();
    onSair();
  }

  function restaurar() {
    restaurarDemonstracao();
    setAviso({ tipo: 'sucesso', texto: 'Dados de demonstração restaurados.' });
  }

  return (
    <ScrollView
      style={{ backgroundColor: cores.fundo }}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 40 }}>
      {ehOng ? (
        <Cartao style={{ gap: 4 }}>
          <Text style={{ color: cores.textoSecundario, fontSize: 13 }}>Você está usando o app como</Text>
          <Text style={{ color: cores.texto, fontSize: 18, fontWeight: '700' }}>{ong?.nome}</Text>
          <Text style={{ color: cores.textoSecundario, fontSize: 14 }}>{ong?.cidade}</Text>
        </Cartao>
      ) : (
        <Cartao>
          <CampoTexto
            rotulo="Seu nome no certificado"
            placeholder="Seu nome completo"
            value={nome}
            onChangeText={(texto) => {
              setNome(texto);
              setAviso(null);
            }}
            autoCapitalize="words"
            autoComplete="name"
            textContentType="name"
            returnKeyType="done"
            onSubmitEditing={salvarNome}
          />
          <Botao titulo="Salvar nome" onPress={salvarNome} />
        </Cartao>
      )}

      {aviso ? <Aviso tipo={aviso.tipo} texto={aviso.texto} /> : null}

      <View style={{ gap: 10 }}>
        <Botao titulo="Trocar de perfil" variante="secundaria" onPress={trocarDePerfil} />
        <Botao titulo="Restaurar dados de demonstração" variante="perigo" onPress={restaurar} />
        <Text style={{ color: cores.textoSecundario, fontSize: 13, textAlign: 'center', lineHeight: 18 }}>
          Os dados ficam salvos só neste aparelho. Restaurar apaga as inscrições e ações criadas e volta
          para os exemplos.
        </Text>
      </View>
    </ScrollView>
  );
}
