import { useState } from 'react';
import { FlatList, ScrollView, Text, TextInput, View } from 'react-native';

import { CabecalhoTela } from '@/components/cabecalho-tela';
import { CartaoAcao } from '@/components/cartao-acao';
import { Chip } from '@/components/chip';
import { EstadoVazio } from '@/components/estado-vazio';
import { ICONES, Icone } from '@/components/icone';
import { Raio, Sombra } from '@/constants/theme';
import { useApp } from '@/contexto/app-contexto';
import { CAUSAS, filtrarAcoesDisponiveis, vagasRestantes } from '@/dominio/acoes';
import { estaInscrito } from '@/dominio/inscricoes';
import type { Causa } from '@/dominio/tipos';
import { useCores } from '@/hooks/use-cores';

type Props = {
  onAbrirAcao: (acaoId: string) => void;
};

export function ListaAcoes({ onAbrirAcao }: Props) {
  const cores = useCores();
  const { estado, agora } = useApp();
  const [busca, setBusca] = useState('');
  const [causa, setCausa] = useState<Causa | undefined>();
  const momento = agora();

  const acoes = filtrarAcoesDisponiveis(estado.acoes, estado.ongs, { busca, causa }, momento);

  const cabecalho = (
    <View style={{ gap: 14, paddingBottom: 6 }}>
      <CabecalhoTela titulo="Buscar" subtitulo="Ações voluntárias em Itajaí e região" />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10,
          backgroundColor: cores.superficie,
          borderRadius: Raio.md,
          borderCurve: 'continuous',
          boxShadow: Sombra.cartao,
          paddingHorizontal: 14,
        }}>
        <Icone nome={ICONES.busca} cor={cores.textoTerciario} tamanho={17} />
        <TextInput
          value={busca}
          onChangeText={setBusca}
          placeholder="Buscar por ação, local ou ONG"
          placeholderTextColor={cores.textoTerciario}
          selectionColor={cores.primaria}
          clearButtonMode="while-editing"
          returnKeyType="search"
          style={{ flex: 1, paddingVertical: 13, fontSize: 16, color: cores.texto }}
        />
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginHorizontal: -16 }}
        contentContainerStyle={{ gap: 8, paddingHorizontal: 16 }}>
        <Chip rotulo="Todas" selecionado={!causa} onPress={() => setCausa(undefined)} />
        {CAUSAS.map((c) => (
          <Chip
            key={c.id}
            rotulo={c.nome}
            cor={cores.causa[c.id]}
            selecionado={causa === c.id}
            onPress={() => setCausa(causa === c.id ? undefined : c.id)}
          />
        ))}
      </ScrollView>
      {acoes.length > 0 ? (
        <Text style={{ color: cores.textoSecundario, fontSize: 13, fontWeight: '600', paddingHorizontal: 4, marginTop: 4 }}>
          {acoes.length === 1 ? '1 ação com inscrições abertas' : `${acoes.length} ações com inscrições abertas`}
        </Text>
      ) : null}
    </View>
  );

  return (
    <FlatList
      style={{ backgroundColor: cores.fundo }}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      contentContainerStyle={{ padding: 16, gap: 10, paddingBottom: 48 }}
      data={acoes}
      keyExtractor={(acao) => acao.id}
      ListHeaderComponent={cabecalho}
      ListEmptyComponent={
        <EstadoVazio
          icone={ICONES.busca}
          titulo="Nenhuma ação encontrada"
          texto="Tente outra palavra ou escolha outra causa."
        />
      }
      renderItem={({ item }) => (
        <CartaoAcao
          acao={item}
          ong={estado.ongs.find((o) => o.id === item.ongId)}
          vagas={vagasRestantes(item, estado.inscricoes)}
          inscrito={estaInscrito(estado, item.id)}
          agora={momento}
          onPress={() => onAbrirAcao(item.id)}
        />
      )}
    />
  );
}
