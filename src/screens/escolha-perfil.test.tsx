import { fireEvent, screen } from '@testing-library/react-native';

import { criarEstadoInicial } from '@/dados/estado-inicial';
import { AGORA_PADRAO, renderComApp } from '@/testes/render-com-app';

import { EscolhaPerfil } from './escolha-perfil';

const estadoNovo = criarEstadoInicial(AGORA_PADRAO);

describe('tela de escolha de perfil', () => {
  it('mostra as duas formas de usar o app', async () => {
    await renderComApp(<EscolhaPerfil onEntrou={jest.fn()} />, { estado: estadoNovo });
    expect(screen.getByText('Quero ser voluntário')).toBeOnTheScreen();
    expect(screen.getByText('Sou de uma ONG')).toBeOnTheScreen();
  });

  it('pede o nome do voluntário antes de entrar', async () => {
    const onEntrou = jest.fn();
    await renderComApp(<EscolhaPerfil onEntrou={onEntrou} />, { estado: estadoNovo });

    await fireEvent.press(screen.getByText('Quero ser voluntário'));
    await fireEvent.press(screen.getByRole('button', { name: 'Começar' }));

    expect(screen.getByText('Digite seu nome para continuar.')).toBeOnTheScreen();
    expect(onEntrou).not.toHaveBeenCalled();
  });

  it('entra como voluntário e guarda o nome para o certificado', async () => {
    const onEntrou = jest.fn();
    const { repositorio } = await renderComApp(<EscolhaPerfil onEntrou={onEntrou} />, {
      estado: estadoNovo,
    });

    await fireEvent.press(screen.getByText('Quero ser voluntário'));
    await fireEvent.changeText(screen.getByPlaceholderText('Seu nome completo'), '  Ana Souza ');
    await fireEvent.press(screen.getByRole('button', { name: 'Começar' }));

    expect(onEntrou).toHaveBeenCalledWith('voluntario');
    expect(repositorio.carregar()).toMatchObject({
      perfil: 'voluntario',
      voluntario: { nome: 'Ana Souza' },
    });
  });

  it('entra como ONG', async () => {
    const onEntrou = jest.fn();
    await renderComApp(<EscolhaPerfil onEntrou={onEntrou} />, { estado: estadoNovo });

    await fireEvent.press(screen.getByText('Sou de uma ONG'));
    await fireEvent.press(screen.getByRole('button', { name: 'Entrar como Associação Mar Limpo' }));

    expect(onEntrou).toHaveBeenCalledWith('ong');
  });
});
