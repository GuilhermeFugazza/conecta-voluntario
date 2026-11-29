import { fireEvent, screen, within } from '@testing-library/react-native';

import { renderComApp } from '@/testes/render-com-app';

import { ListaAcoes } from './lista-acoes';

describe('lista de ações para o voluntário', () => {
  it('mostra as ações abertas e esconde as que já aconteceram', async () => {
    await renderComApp(<ListaAcoes onAbrirAcao={jest.fn()} />);
    expect(screen.getByText('Feira de adoção de cães e gatos')).toBeOnTheScreen();
    expect(screen.getByText('Apoio na campanha de vacinação')).toBeOnTheScreen();
    expect(screen.queryByText('Limpeza dos molhes')).toBeNull();
  });

  it('filtra pela causa escolhida', async () => {
    await renderComApp(<ListaAcoes onAbrirAcao={jest.fn()} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Animais' }));

    expect(screen.getByText('Feira de adoção de cães e gatos')).toBeOnTheScreen();
    expect(screen.queryByText('Apoio na campanha de vacinação')).toBeNull();
  });

  it('busca pelo texto digitado', async () => {
    await renderComApp(<ListaAcoes onAbrirAcao={jest.fn()} />);
    await fireEvent.changeText(screen.getByPlaceholderText('Buscar por ação, local ou ONG'), 'sopao');

    expect(screen.getByText('Sopão comunitário')).toBeOnTheScreen();
    expect(screen.queryByText('Feira de adoção de cães e gatos')).toBeNull();
  });

  it('avisa quando nada foi encontrado', async () => {
    await renderComApp(<ListaAcoes onAbrirAcao={jest.fn()} />);
    await fireEvent.changeText(screen.getByPlaceholderText('Buscar por ação, local ou ONG'), 'xyz');
    expect(screen.getByText('Nenhuma ação encontrada')).toBeOnTheScreen();
  });

  it('mostra vagas, ações lotadas e onde o voluntário já está inscrito', async () => {
    await renderComApp(<ListaAcoes onAbrirAcao={jest.fn()} />);

    const reforco = screen.getByRole('button', { name: /Reforço escolar de matemática/ });
    expect(within(reforco).getByText('Lotada')).toBeOnTheScreen();

    const feira = screen.getByRole('button', { name: /Feira de adoção/ });
    expect(within(feira).getByText('Inscrito')).toBeOnTheScreen();

    const contacao = screen.getByRole('button', { name: /Contação de histórias/ });
    expect(within(contacao).getByText('5 vagas')).toBeOnTheScreen();
  });

  it('abre a ação tocada', async () => {
    const onAbrirAcao = jest.fn();
    await renderComApp(<ListaAcoes onAbrirAcao={onAbrirAcao} />);
    await fireEvent.press(screen.getByRole('button', { name: /Contação de histórias/ }));
    expect(onAbrirAcao).toHaveBeenCalledWith('acao-contacao');
  });
});
