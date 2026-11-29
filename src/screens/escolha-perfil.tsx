import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { Aviso } from '@/components/aviso';
import { Botao } from '@/components/botao';
import { CampoTexto } from '@/components/campo-texto';
import { ICONES, Icone, type NomeIcone } from '@/components/icone';
import { Raio } from '@/constants/theme';
import { useApp } from '@/contexto/app-contexto';
import type { Perfil } from '@/dominio/tipos';
import { useCores } from '@/hooks/use-cores';

type Props = {
  onEntrou: (perfil: Perfil) => void;
};

function OpcaoPerfil(props: {
  titulo: string;
  texto: string;
  icone: NomeIcone;
  selecionada: boolean;
  onPress: () => void;
}) {
  const cores = useCores();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: props.selecionada }}
      onPress={props.onPress}
      style={{
        flexDirection: 'row',
        gap: 14,
        alignItems: 'center',
        padding: 16,
        borderRadius: Raio.lg,
        borderCurve: 'continuous',
        borderWidth: 2,
        borderColor: props.selecionada ? cores.primaria : cores.borda,
        backgroundColor: props.selecionada ? cores.primariaSuave : cores.superficie,
      }}>
      <View
        style={{
          width: 44,
          height: 44,
          borderRadius: 22,
          backgroundColor: props.selecionada ? cores.primaria : cores.superficieAlt,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Icone nome={props.icone} cor={props.selecionada ? cores.sobrePrimaria : cores.primaria} tamanho={22} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ color: cores.texto, fontSize: 17, fontWeight: '700' }}>{props.titulo}</Text>
        <Text style={{ color: cores.textoSecundario, fontSize: 14, lineHeight: 19 }}>{props.texto}</Text>
      </View>
    </Pressable>
  );
}

export function EscolhaPerfil({ onEntrou }: Props) {
  const cores = useCores();
  const { estado, entrar } = useApp();
  const [escolha, setEscolha] = useState<Perfil | null>(null);
  const [nome, setNome] = useState(estado.voluntario.nome);
  const [erro, setErro] = useState('');
  const ong = estado.ongs.find((o) => o.id === estado.ongId)!;

  function entrarComoVoluntario() {
    if (!nome.trim()) {
      setErro('Digite seu nome para continuar.');
      return;
    }
    entrar('voluntario', nome);
    onEntrou('voluntario');
  }

  function entrarComoOng() {
    entrar('ong');
    onEntrou('ong');
  }

  return (
    <ScrollView
      style={{ backgroundColor: cores.fundo }}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ padding: 24, paddingTop: 72, gap: 28 }}>
      <View style={{ gap: 10 }}>
        <View
          style={{
            width: 56,
            height: 56,
            borderRadius: 18,
            borderCurve: 'continuous',
            backgroundColor: cores.primaria,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Icone nome={{ ios: 'hands.sparkles.fill', android: 'volunteer_activism' }} cor={cores.sobrePrimaria} tamanho={30} />
        </View>
        <Text style={{ color: cores.texto, fontSize: 32, fontWeight: '800', letterSpacing: -0.5 }}>
          Conecta Voluntário
        </Text>
        <Text style={{ color: cores.textoSecundario, fontSize: 16, lineHeight: 23 }}>
          As ações voluntárias das ONGs de Itajaí e região em um lugar só, com lembrete, presença e
          certificado de horas.
        </Text>
      </View>

      <View style={{ gap: 12 }}>
        <OpcaoPerfil
          titulo="Quero ser voluntário"
          texto="Encontre ações, receba lembretes e junte suas horas."
          icone={ICONES.pessoas}
          selecionada={escolha === 'voluntario'}
          onPress={() => setEscolha('voluntario')}
        />
        <OpcaoPerfil
          titulo="Sou de uma ONG"
          texto="Divulgue ações, acompanhe a escala e registre a presença."
          icone={ICONES.ong}
          selecionada={escolha === 'ong'}
          onPress={() => setEscolha('ong')}
        />
      </View>

      {escolha === 'voluntario' ? (
        <View style={{ gap: 14 }}>
          <CampoTexto
            rotulo="Como você quer aparecer no certificado?"
            placeholder="Seu nome completo"
            value={nome}
            onChangeText={(texto) => {
              setNome(texto);
              setErro('');
            }}
            autoCapitalize="words"
            autoComplete="name"
            textContentType="name"
            returnKeyType="done"
            onSubmitEditing={entrarComoVoluntario}
          />
          {erro ? <Aviso tipo="erro" texto={erro} /> : null}
          <Botao titulo="Começar" onPress={entrarComoVoluntario} />
        </View>
      ) : null}

      {escolha === 'ong' ? (
        <View style={{ gap: 14 }}>
          <Text style={{ color: cores.textoSecundario, fontSize: 14, lineHeight: 20 }}>
            Nesta versão de demonstração o acesso de ONG entra direto como {ong.nome}, que já tem ações
            cadastradas.
          </Text>
          <Botao titulo={`Entrar como ${ong.nome}`} onPress={entrarComoOng} />
        </View>
      ) : null}
    </ScrollView>
  );
}
