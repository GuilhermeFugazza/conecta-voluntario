import { fireEvent, screen } from '@testing-library/react-native';

import { criarEstadoInicial } from '@/dados/estado-inicial';
import { AGORA_PADRAO, renderComApp } from '@/testes/render-com-app';

import { DetalheAcao } from './detalhe-acao';

describe('detalhe da ação (voluntário)', () => {
  it('mostra as informações da ação', async () => {
    await renderComApp(<DetalheAcao acaoId="acao-contacao" onConfirmarPresenca={jest.fn()} />);
    expect(screen.getByText('Contação de histórias na biblioteca comunitária')).toBeOnTheScreen();
    expect(screen.getByText('Instituto Ler Juntos')).toBeOnTheScreen();
    expect(screen.getByText('Biblioteca comunitária, bairro São Vicente')).toBeOnTheScreen();
    expect(screen.getByText('5 de 8 vagas livres')).toBeOnTheScreen();
  });

  it('inscreve o voluntário e agenda o lembrete', async () => {
    const { lembretes } = await renderComApp(
      <DetalheAcao acaoId="acao-contacao" onConfirmarPresenca={jest.fn()} />,
    );

    await fireEvent.press(screen.getByRole('button', { name: 'Quero participar' }));

    expect(screen.getByText('Você está inscrito nesta ação')).toBeOnTheScreen();
    expect(screen.getByText('4 de 8 vagas livres')).toBeOnTheScreen();
    expect(lembretes.agendar).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'acao-contacao' }),
      expect.objectContaining({ titulo: 'Amanhã tem ação voluntária' }),
    );
  });

  it('cancela a inscrição e o lembrete', async () => {
    const { lembretes } = await renderComApp(
      <DetalheAcao acaoId="acao-contacao" onConfirmarPresenca={jest.fn()} />,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Quero participar' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Cancelar inscrição' }));

    expect(screen.getByRole('button', { name: 'Quero participar' })).toBeOnTheScreen();
    expect(lembretes.cancelar).toHaveBeenCalledWith('acao-contacao');
  });

  it('bloqueia a inscrição quando a ação está lotada', async () => {
    await renderComApp(<DetalheAcao acaoId="acao-reforco" onConfirmarPresenca={jest.fn()} />);
    expect(screen.getByRole('button', { name: 'Vagas esgotadas' })).toBeDisabled();
  });

  it('explica quando o horário bate com outra inscrição', async () => {
    const estado = { ...criarEstadoInicial(AGORA_PADRAO), perfil: 'voluntario' as const };
    const feira = estado.acoes.find((a) => a.id === 'acao-feira-adocao')!;
    estado.acoes.push({ ...feira, id: 'acao-mesmo-horario', titulo: 'Pintura da creche', vagas: 5 });

    await renderComApp(<DetalheAcao acaoId="acao-mesmo-horario" onConfirmarPresenca={jest.fn()} />, {
      estado,
    });
    await fireEvent.press(screen.getByRole('button', { name: 'Quero participar' }));

    expect(screen.getByText('Você já tem outra ação no mesmo horário.')).toBeOnTheScreen();
  });

  it('oferece a confirmação de presença no dia da ação', async () => {
    const onConfirmarPresenca = jest.fn();
    await renderComApp(
      <DetalheAcao acaoId="acao-limpeza-brava" onConfirmarPresenca={onConfirmarPresenca} />,
    );
    await fireEvent.press(screen.getByRole('button', { name: 'Confirmar presença' }));
    expect(onConfirmarPresenca).toHaveBeenCalledWith('acao-limpeza-brava');
  });
});
