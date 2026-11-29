import { fireEvent, screen } from '@testing-library/react-native';

import { criarEstadoInicial } from '@/dados/estado-inicial';
import { AGORA_PADRAO, renderComApp } from '@/testes/render-com-app';

import { Agenda } from './agenda';

const props = { onAbrirAcao: jest.fn(), onConfirmarPresenca: jest.fn(), onExplorar: jest.fn() };

describe('agenda do voluntário', () => {
  it('lista só as ações em que o voluntário está inscrito', async () => {
    await renderComApp(<Agenda {...props} />);
    expect(screen.getByText('Mutirão de limpeza na Praia Brava')).toBeOnTheScreen();
    expect(screen.getByText('Feira de adoção de cães e gatos')).toBeOnTheScreen();
    expect(screen.queryByText('Contação de histórias na biblioteca comunitária')).toBeNull();
    expect(screen.getByText('Hoje · 10:30')).toBeOnTheScreen();
  });

  it('leva para a confirmação de presença da ação de hoje', async () => {
    const onConfirmarPresenca = jest.fn();
    await renderComApp(<Agenda {...props} onConfirmarPresenca={onConfirmarPresenca} />);
    await fireEvent.press(screen.getByRole('button', { name: 'Confirmar presença' }));
    expect(onConfirmarPresenca).toHaveBeenCalledWith('acao-limpeza-brava');
  });

  it('cumprimenta o voluntário pelo primeiro nome', async () => {
    const estado = {
      ...criarEstadoInicial(AGORA_PADRAO),
      perfil: 'voluntario' as const,
      voluntario: { id: 'vol-eu', nome: 'Ana Souza' },
    };
    await renderComApp(<Agenda {...props} />, { estado });
    expect(screen.getByText('Bom dia, Ana')).toBeOnTheScreen();
    expect(screen.getByText('terça-feira, 1 de dezembro')).toBeOnTheScreen();
  });

  it('destaca a próxima ação com quanto tempo falta para começar', async () => {
    await renderComApp(<Agenda {...props} />);
    expect(screen.getByText('Próxima ação')).toBeOnTheScreen();
    expect(screen.getByText('Começa em 23 min')).toBeOnTheScreen();
  });

  it('mostra o total de horas já feitas', async () => {
    await renderComApp(<Agenda {...props} />);
    expect(screen.getByText('7h30')).toBeOnTheScreen();
    expect(screen.getByText('horas voluntárias')).toBeOnTheScreen();
  });

  it('mostra um convite quando a agenda está vazia', async () => {
    const onExplorar = jest.fn();
    const estado = { ...criarEstadoInicial(AGORA_PADRAO), perfil: 'voluntario' as const, inscricoes: [] };
    await renderComApp(<Agenda {...props} onExplorar={onExplorar} />, { estado });

    expect(screen.getByText('Sua agenda está vazia')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Ver ações' }));
    expect(onExplorar).toHaveBeenCalled();
  });
});
