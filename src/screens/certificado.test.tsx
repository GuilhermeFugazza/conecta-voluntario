import { fireEvent, screen } from '@testing-library/react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

import { criarEstadoInicial } from '@/dados/estado-inicial';
import { AGORA_PADRAO, renderComApp } from '@/testes/render-com-app';

import { TelaCertificado } from './certificado';

const estado = {
  ...criarEstadoInicial(AGORA_PADRAO),
  perfil: 'voluntario' as const,
  voluntario: { id: 'vol-eu', nome: 'Ana Souza' },
};

describe('certificado', () => {
  it('mostra o texto do certificado com o nome do voluntário', async () => {
    await renderComApp(<TelaCertificado acaoId="acao-molhes" />, { estado });
    expect(screen.getByText(/^Certificamos que Ana Souza participou/)).toBeOnTheScreen();
    expect(screen.getByText(/^CV-/)).toBeOnTheScreen();
  });

  it('gera o PDF e abre o compartilhamento', async () => {
    await renderComApp(<TelaCertificado acaoId="acao-molhes" />, { estado });
    await fireEvent.press(screen.getByRole('button', { name: 'Compartilhar PDF' }));

    expect(Print.printToFileAsync).toHaveBeenCalledWith(
      expect.objectContaining({ html: expect.stringContaining('Ana Souza') }),
    );
    expect(Sharing.shareAsync).toHaveBeenCalledWith('file:///certificado.pdf', expect.anything());
  });

  it('não mostra certificado de ação sem presença', async () => {
    await renderComApp(<TelaCertificado acaoId="acao-contacao" />, { estado });
    expect(screen.getByText('Certificado indisponível')).toBeOnTheScreen();
  });
});
