import { FlatList, Text, View } from 'react-native';

import { Botao } from '@/components/botao';
import { CartaoAcao } from '@/components/cartao-acao';
import { EstadoVazio } from '@/components/estado-vazio';
import { ICONES } from '@/components/icone';
import { useApp } from '@/contexto/app-contexto';
import { vagasRestantes } from '@/dominio/acoes';
import { agendaDoVoluntario } from '@/dominio/inscricoes';
import { presencaDisponivel } from '@/dominio/presenca';
import { useCores } from '@/hooks/use-cores';

type Props = {
  onAbrirAcao: (acaoId: string) => void;
  onConfirmarPresenca: (acaoId: string) => void;
  onExplorar: () => void;
};

export function Agenda({ onAbrirAcao, onConfirmarPresenca, onExplorar }: Props) {
  const cores = useCores();
  const { estado, agora } = useApp();
  const momento = agora();
  const itens = agendaDoVoluntario(estado, momento);

  return (
    <FlatList
      style={{ backgroundColor: cores.fundo }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{ padding: 16, gap: 12 }}
      data={itens}
      keyExtractor={(item) => item.acao.id}
      ListHeaderComponent={
        itens.length > 0 ? (
          <Text style={{ color: cores.textoSecundario, fontSize: 14 }}>
            Suas próximas ações. Você recebe um lembrete antes de cada uma.
          </Text>
        ) : undefined
      }
      ListEmptyComponent={
        <EstadoVazio
          icone={ICONES.calendario}
          titulo="Sua agenda está vazia"
          texto="Quando você se inscrever em uma ação, ela aparece aqui.">
          <Botao titulo="Ver ações" onPress={onExplorar} />
        </EstadoVazio>
      }
      renderItem={({ item }) => {
        const podeConfirmar =
          !item.inscricao.presencaConfirmadaEm && presencaDisponivel(item.acao, momento);
        return (
          <View style={{ gap: 8 }}>
            <CartaoAcao
              acao={item.acao}
              ong={item.ong}
              vagas={vagasRestantes(item.acao, estado.inscricoes)}
              inscrito
              agora={momento}
              onPress={() => onAbrirAcao(item.acao.id)}
            />
            {podeConfirmar ? (
              <Botao
                titulo="Confirmar presença"
                icone={ICONES.qrcode}
                onPress={() => onConfirmarPresenca(item.acao.id)}
              />
            ) : null}
          </View>
        );
      }}
    />
  );
}
