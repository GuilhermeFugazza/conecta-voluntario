import { fireEvent, screen, within } from '@testing-library/react-native';

import { criarEstadoInicial } from '@/dados/estado-inicial';
import { AGORA_PADRAO, renderComApp } from '@/testes/render-com-app';

import { PainelOng } from './painel-ong';

const estadoOng = { ...criarEstadoInicial(AGORA_PADRAO), perfil: 'ong' as const };

describe('painel da ONG', () => {
  it('mostra só as ações da própria ONG, separando próximas e encerradas', async () => {
    await renderComApp(<PainelOng onAbrirAcao={jest.fn()} />, { estado: estadoOng });
    expect(screen.getByText('Próximas ações')).toBeOnTheScreen();
    expect(screen.getByText('Mutirão de limpeza na Praia Brava')).toBeOnTheScreen();
    expect(screen.getByText('Ações encerradas')).toBeOnTheScreen();
    expect(screen.getByText('Limpeza dos molhes')).toBeOnTheScreen();
    expect(screen.queryByText('Feira de adoção de cães e gatos')).toBeNull();
  });

  it('mostra quantas vagas já foram preenchidas', async () => {
    await renderComApp(<PainelOng onAbrirAcao={jest.fn()} />, { estado: estadoOng });
    const mutirao = screen.getByRole('button', { name: /Mutirão de limpeza/ });
    expect(within(mutirao).getByText('7 de 15 vagas preenchidas')).toBeOnTheScreen();
  });

  it('abre a ação para gerenciar', async () => {
    const onAbrirAcao = jest.fn();
    await renderComApp(<PainelOng onAbrirAcao={onAbrirAcao} />, { estado: estadoOng });
    await fireEvent.press(screen.getByRole('button', { name: /Plantio de mudas/ }));
    expect(onAbrirAcao).toHaveBeenCalledWith('acao-plantio');
  });
});
