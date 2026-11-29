import {
  aplicarMascaraData,
  aplicarMascaraHora,
  formatarDataCurta,
  formatarDataLonga,
  formatarDiaRelativo,
  formatarDuracao,
  formatarHoje,
  formatarHora,
  saudacao,
} from './formatacao';

// 05/12/2026 é um sábado
const sabado9h = new Date(2026, 11, 5, 9, 0).toISOString();

describe('formatarDuracao', () => {
  it('mostra minutos quando é menos de uma hora', () => {
    expect(formatarDuracao(45)).toBe('45 min');
  });

  it('mostra só as horas quando é hora cheia', () => {
    expect(formatarDuracao(60)).toBe('1h');
    expect(formatarDuracao(240)).toBe('4h');
  });

  it('mostra horas e minutos com dois dígitos', () => {
    expect(formatarDuracao(90)).toBe('1h30');
    expect(formatarDuracao(125)).toBe('2h05');
  });
});

describe('datas e horas', () => {
  it('formata a hora com dois dígitos', () => {
    expect(formatarHora(sabado9h)).toBe('09:00');
  });

  it('formata a data curta com o dia da semana', () => {
    expect(formatarDataCurta(sabado9h)).toBe('sáb., 05/12');
  });

  it('formata a data por extenso', () => {
    expect(formatarDataLonga(sabado9h)).toBe('5 de dezembro de 2026');
  });

  it('usa "Hoje" e "Amanhã" quando faz sentido', () => {
    const agora = new Date(2026, 11, 5, 7, 30);
    expect(formatarDiaRelativo(sabado9h, agora)).toBe('Hoje');
    expect(formatarDiaRelativo(sabado9h, new Date(2026, 11, 4, 22, 0))).toBe('Amanhã');
    expect(formatarDiaRelativo(sabado9h, new Date(2026, 11, 1, 10, 0))).toBe('sáb., 05/12');
  });
});

describe('máscaras dos campos do formulário', () => {
  it('coloca as barras na data enquanto a pessoa digita', () => {
    expect(aplicarMascaraData('0')).toBe('0');
    expect(aplicarMascaraData('0612')).toBe('06/12');
    expect(aplicarMascaraData('06122026')).toBe('06/12/2026');
    expect(aplicarMascaraData('06/12/20269')).toBe('06/12/2026');
  });

  it('coloca os dois pontos na hora e ignora letras', () => {
    expect(aplicarMascaraHora('09')).toBe('09');
    expect(aplicarMascaraHora('0930')).toBe('09:30');
    expect(aplicarMascaraHora('9a3')).toBe('93');
  });
});

describe('saudacao', () => {
  it('diz bom dia de manhã', () => {
    expect(saudacao(new Date(2026, 11, 1, 7, 30))).toBe('Bom dia');
  });

  it('diz boa tarde depois do meio-dia', () => {
    expect(saudacao(new Date(2026, 11, 1, 12, 0))).toBe('Boa tarde');
  });

  it('diz boa noite a partir das 18h e de madrugada', () => {
    expect(saudacao(new Date(2026, 11, 1, 18, 0))).toBe('Boa noite');
    expect(saudacao(new Date(2026, 11, 1, 3, 0))).toBe('Boa noite');
  });
});

describe('formatarHoje', () => {
  it('escreve o dia da semana e a data por extenso', () => {
    expect(formatarHoje(new Date(2026, 11, 1, 10, 0))).toBe('terça-feira, 1 de dezembro');
  });
});
