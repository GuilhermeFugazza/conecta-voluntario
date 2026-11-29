import { fireEvent, screen } from '@testing-library/react-native';

import { criarEstadoInicial } from '@/dados/estado-inicial';
import { AGORA_PADRAO, renderComApp } from '@/testes/render-com-app';

import { ConfirmarPresenca } from './confirmar-presenca';

function estadoComCodigo(codigo?: string) {
  const estado = { ...criarEstadoInicial(AGORA_PADRAO), perfil: 'voluntario' as const };
  estado.acoes = estado.acoes.map((a) =>
    a.id === 'acao-limpeza-brava' ? { ...a, codigoPresenca: codigo } : a,
  );
  return estado;
}

async function digitarEConfirmar(codigo: string) {
  await fireEvent.changeText(screen.getByLabelText('Código de presença'), codigo);
  await fireEvent.press(screen.getByRole('button', { name: 'Confirmar' }));
}

describe('confirmação de presença', () => {
  it('confirma com o código certo e mostra as horas ganhas', async () => {
    const onConcluido = jest.fn();
    await renderComApp(<ConfirmarPresenca acaoId="acao-limpeza-brava" onConcluido={onConcluido} />, {
      estado: estadoComCodigo('K7P2QM'),
    });

    await digitarEConfirmar('k7p2qm');

    expect(screen.getByText('Presença confirmada!')).toBeOnTheScreen();
    expect(screen.getByText('3h foram somadas ao seu histórico.')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Ver minhas horas' }));
    expect(onConcluido).toHaveBeenCalled();
  });

  it('avisa quando o código está errado', async () => {
    await renderComApp(<ConfirmarPresenca acaoId="acao-limpeza-brava" onConcluido={jest.fn()} />, {
      estado: estadoComCodigo('K7P2QM'),
    });
    await digitarEConfirmar('AAAAAA');
    expect(screen.getByText('Código incorreto. Confira com a coordenação da ação.')).toBeOnTheScreen();
  });

  it('avisa quando a ONG ainda não liberou a presença', async () => {
    await renderComApp(<ConfirmarPresenca acaoId="acao-limpeza-brava" onConcluido={jest.fn()} />, {
      estado: estadoComCodigo(undefined),
    });
    await digitarEConfirmar('K7P2QM');
    expect(screen.getByText(/A ONG ainda não liberou a presença/)).toBeOnTheScreen();
  });
});
