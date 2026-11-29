import { fireEvent, screen } from '@testing-library/react-native';

import { criarEstadoInicial } from '@/dados/estado-inicial';
import { AGORA_PADRAO, renderComApp } from '@/testes/render-com-app';

import { GerenciarAcao } from './gerenciar-acao';

const estadoOng = { ...criarEstadoInicial(AGORA_PADRAO), perfil: 'ong' as const };

describe('gerenciar ação (ONG)', () => {
  it('libera a presença e mostra o código para os voluntários', async () => {
    await renderComApp(<GerenciarAcao acaoId="acao-limpeza-brava" />, { estado: estadoOng });
    await fireEvent.press(screen.getByRole('button', { name: 'Liberar presença' }));

    expect(screen.getByTestId('codigo-presenca')).toHaveTextContent(/^[A-HJ-NP-Z2-9]{6}$/);
    expect(screen.queryByRole('button', { name: 'Liberar presença' })).toBeNull();
  });

  it('mostra a escala e deixa marcar presença manualmente', async () => {
    await renderComApp(<GerenciarAcao acaoId="acao-limpeza-brava" />, { estado: estadoOng });
    expect(screen.getByText('Escala (7 inscritos)')).toBeOnTheScreen();

    await fireEvent.press(screen.getByRole('button', { name: 'Bruno Lima, aguardando' }));
    expect(screen.getByRole('button', { name: 'Bruno Lima, presente' })).toBeOnTheScreen();
  });

  it('explica quando ainda não dá para liberar a presença', async () => {
    await renderComApp(<GerenciarAcao acaoId="acao-plantio" />, { estado: estadoOng });
    expect(screen.queryByRole('button', { name: 'Liberar presença' })).toBeNull();
    expect(screen.getByText(/a partir de 30 minutos antes do início/)).toBeOnTheScreen();
  });
});
