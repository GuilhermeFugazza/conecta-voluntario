import { useState } from 'react';
import { FlatList, ScrollView, TextInput, View } from 'react-native';

import { CartaoAcao } from '@/components/cartao-acao';
import { Chip } from '@/components/chip';
import { EstadoVazio } from '@/components/estado-vazio';
import { ICONES, Icone } from '@/components/icone';
import { Raio } from '@/constants/theme';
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
    <View style={{ gap: 12, paddingBottom: 4 }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
          backgroundColor: cores.superficie,
          borderRadius: Raio.md,
          borderCurve: 'continuous',
          borderWidth: 1,
          borderColor: cores.borda,
          paddingHorizontal: 12,
        }}>
        <Icone nome={ICONES.busca} cor={cores.textoSecundario} tamanho={16} />
        <TextInput
          value={busca}
          onChangeText={setBusca}
          placeholder="Buscar por ação, local ou ONG"
          placeholderTextColor={cores.textoSecundario}
          clearButtonMode="while-editing"
          returnKeyType="search"
          style={{ flex: 1, paddingVertical: 11, fontSize: 16, color: cores.texto }}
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
    </View>
  );

  return (
    <FlatList
      style={{ backgroundColor: cores.fundo }}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      contentContainerStyle={{ padding: 16, gap: 12 }}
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
