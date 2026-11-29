import { fireEvent, screen } from '@testing-library/react-native';

import { criarEstadoInicial } from '@/dados/estado-inicial';
import { AGORA_PADRAO, renderComApp } from '@/testes/render-com-app';

import { MinhasHoras } from './minhas-horas';

describe('minhas horas', () => {
  it('mostra o total de horas e as participações', async () => {
    await renderComApp(<MinhasHoras onAbrirCertificado={jest.fn()} />);
    expect(screen.getByText('7h30')).toBeOnTheScreen();
    expect(screen.getByText('em 3 ações')).toBeOnTheScreen();
    expect(screen.getByText('Oficina de leitura para crianças')).toBeOnTheScreen();
  });

  it('abre o certificado da participação tocada', async () => {
    const onAbrirCertificado = jest.fn();
    await renderComApp(<MinhasHoras onAbrirCertificado={onAbrirCertificado} />);
    await fireEvent.press(screen.getByRole('button', { name: /Limpeza dos molhes/ }));
    expect(onAbrirCertificado).toHaveBeenCalledWith('acao-molhes');
  });

  it('explica como ganhar horas quando ainda não há nenhuma', async () => {
    const estado = { ...criarEstadoInicial(AGORA_PADRAO), perfil: 'voluntario' as const, inscricoes: [] };
    await renderComApp(<MinhasHoras onAbrirCertificado={jest.fn()} />, { estado });
    expect(screen.getByText('Você ainda não tem horas registradas')).toBeOnTheScreen();
  });
});
