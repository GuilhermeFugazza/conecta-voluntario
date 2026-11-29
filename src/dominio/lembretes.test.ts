import { umaAcao } from '@/testes/fabricas';

import { planejarLembrete } from './lembretes';

// ação de exemplo: sábado 05/12 às 9h, na Praia Brava
const acao = umaAcao();

describe('planejarLembrete', () => {
  it('avisa 24 horas antes quando há tempo para isso', () => {
    const lembrete = planejarLembrete(acao, new Date(2026, 11, 1, 10, 0));
    expect(lembrete).toEqual({
      quando: new Date(2026, 11, 4, 9, 0),
      titulo: 'Amanhã tem ação voluntária',
      corpo: 'Mutirão de limpeza da praia, às 09:00, em Praia Brava, Itajaí.',
    });
  });

  it('avisa 1 hora antes quando a inscrição foi feita em cima da hora', () => {
    const lembrete = planejarLembrete(acao, new Date(2026, 11, 5, 6, 0));
    expect(lembrete?.quando).toEqual(new Date(2026, 11, 5, 8, 0));
    expect(lembrete?.titulo).toBe('Sua ação começa em 1 hora');
  });

  it('não agenda nada quando falta menos de 1 hora', () => {
    expect(planejarLembrete(acao, new Date(2026, 11, 5, 8, 30))).toBeNull();
  });
});
