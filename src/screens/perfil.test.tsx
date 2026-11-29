import { fireEvent, screen } from '@testing-library/react-native';

import { renderComApp } from '@/testes/render-com-app';

import { TelaPerfil } from './perfil';

describe('perfil', () => {
  it('atualiza o nome usado no certificado', async () => {
    const { repositorio } = await renderComApp(<TelaPerfil onSair={jest.fn()} />);
    await fireEvent.changeText(screen.getByLabelText('Seu nome no certificado'), 'Ana Paula Souza');
    await fireEvent.press(screen.getByRole('button', { name: 'Salvar nome' }));

    expect(screen.getByText('Nome atualizado.')).toBeOnTheScreen();
    expect(repositorio.carregar()?.voluntario.nome).toBe('Ana Paula Souza');
  });

  it('volta para a escolha de perfil', async () => {
    const onSair = jest.fn();
    const { repositorio } = await renderComApp(<TelaPerfil onSair={onSair} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Trocar de perfil' }));

    expect(onSair).toHaveBeenCalled();
    expect(repositorio.carregar()?.perfil).toBeNull();
  });
});
