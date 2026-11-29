import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { Avatar } from '@/components/avatar';
import { Aviso } from '@/components/aviso';
import { Botao } from '@/components/botao';
import { CabecalhoTela } from '@/components/cabecalho-tela';
import { CampoTexto } from '@/components/campo-texto';
import { Grupo } from '@/components/grupo';
import { ICONES, Icone, type NomeIcone } from '@/components/icone';
import { useApp } from '@/contexto/app-contexto';
import { useCores } from '@/hooks/use-cores';

type Props = {
  onSair: () => void;
};

function LinhaDeAcao({
  titulo,
  icone,
  perigo,
  onPress,
}: {
  titulo: string;
  icone: NomeIcone;
  perigo?: boolean;
  onPress: () => void;
}) {
  const cores = useCores();
  const cor = perigo ? cores.erro : cores.texto;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={titulo}
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 15,
        paddingHorizontal: 16,
        backgroundColor: pressed ? cores.superficieAlt : 'transparent',
      })}>
      <Icone nome={icone} cor={cor} tamanho={18} />
      <Text style={{ flex: 1, color: cor, fontSize: 16 }}>{titulo}</Text>
      {!perigo ? <Icone nome={ICONES.seta} cor={cores.textoTerciario} tamanho={13} /> : null}
    </Pressable>
  );
}

export function TelaPerfil({ onSair }: Props) {
  const cores = useCores();
  const { estado, atualizarNome, sair, restaurarDemonstracao } = useApp();
  const [nome, setNome] = useState(estado.voluntario.nome);
  const [aviso, setAviso] = useState<{ tipo: 'erro' | 'sucesso'; texto: string } | null>(null);
  const ong = estado.ongs.find((o) => o.id === estado.ongId);
  const ehOng = estado.perfil === 'ong';
  const nomeExibido = ehOng ? (ong?.nome ?? '') : estado.voluntario.nome || 'Voluntário';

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
      contentContainerStyle={{ padding: 16, gap: 28, paddingBottom: 48 }}>
      <CabecalhoTela titulo={ehOng ? 'Conta' : 'Perfil'} />
      <View style={{ alignItems: 'center', gap: 10 }}>
        <Avatar nome={nomeExibido} tamanho={76} />
        <View style={{ alignItems: 'center', gap: 2 }}>
          <Text style={{ color: cores.texto, fontSize: 22, fontWeight: '700', letterSpacing: -0.4 }}>{nomeExibido}</Text>
          <Text style={{ color: cores.textoSecundario, fontSize: 14 }}>
            {ehOng ? `ONG · ${ong?.cidade ?? ''}` : 'Voluntário'}
          </Text>
        </View>
      </View>

      {!ehOng ? (
        <View style={{ gap: 12 }}>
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
          <Botao titulo="Salvar nome" variante="secundaria" onPress={salvarNome} />
        </View>
      ) : null}

      {aviso ? <Aviso tipo={aviso.tipo} texto={aviso.texto} /> : null}

      <View style={{ gap: 8 }}>
        <Grupo recuo={46}>
          <LinhaDeAcao titulo="Trocar de perfil" icone={{ ios: 'arrow.left.arrow.right', android: 'swap_horiz' }} onPress={trocarDePerfil} />
          <LinhaDeAcao
            titulo="Restaurar dados de demonstração"
            icone={{ ios: 'arrow.counterclockwise', android: 'restart_alt' }}
            perigo
            onPress={restaurar}
          />
        </Grupo>
        <Text style={{ color: cores.textoSecundario, fontSize: 13, lineHeight: 18, paddingHorizontal: 16 }}>
          Os dados ficam só neste aparelho. Restaurar apaga as inscrições e as ações criadas.
        </Text>
      </View>
    </ScrollView>
  );
}
