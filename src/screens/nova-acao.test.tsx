import { fireEvent, screen } from '@testing-library/react-native';

import { criarEstadoInicial } from '@/dados/estado-inicial';
import { AGORA_PADRAO, renderComApp } from '@/testes/render-com-app';

import { NovaAcao } from './nova-acao';

const estadoOng = { ...criarEstadoInicial(AGORA_PADRAO), perfil: 'ong' as const };

describe('cadastro de nova ação (ONG)', () => {
  it('mostra os erros quando o formulário está incompleto', async () => {
    const onCriada = jest.fn();
    await renderComApp(<NovaAcao onCriada={onCriada} />, { estado: estadoOng });
    await fireEvent.press(screen.getByRole('button', { name: 'Publicar ação' }));

    expect(screen.getByText('Dê um título com pelo menos 5 letras.')).toBeOnTheScreen();
    expect(screen.getByText('Escolha a causa da ação.')).toBeOnTheScreen();
    expect(screen.getByText('Informe de 1 a 500 vagas.')).toBeOnTheScreen();
    expect(onCriada).not.toHaveBeenCalled();
  });

  it('publica a ação quando está tudo certo', async () => {
    const onCriada = jest.fn();
    const { repositorio } = await renderComApp(<NovaAcao onCriada={onCriada} />, { estado: estadoOng });

    await fireEvent.changeText(screen.getByLabelText('Título'), 'Pintura do muro da creche');
    await fireEvent.press(screen.getByRole('button', { name: 'Educação' }));
    await fireEvent.changeText(screen.getByLabelText('Descrição'), 'Pintar o muro com as crianças.');
    await fireEvent.changeText(screen.getByLabelText('Local'), 'Creche do bairro Cordeiros');
    await fireEvent.changeText(screen.getByLabelText('Data'), '15122026');
    await fireEvent.changeText(screen.getByLabelText('Horário'), '1400');
    await fireEvent.press(screen.getByRole('button', { name: '3h' }));
    await fireEvent.changeText(screen.getByLabelText('Vagas'), '10');
    await fireEvent.press(screen.getByRole('button', { name: 'Publicar ação' }));

    expect(onCriada).toHaveBeenCalledWith(expect.any(String));
    const salva = repositorio.carregar()?.acoes.find((a) => a.titulo === 'Pintura do muro da creche');
    expect(salva).toMatchObject({
      ongId: 'ong-mar-limpo',
      causa: 'educacao',
      duracaoMin: 180,
      vagas: 10,
      inicio: new Date(2026, 11, 15, 14, 0).toISOString(),
    });
  });
});
