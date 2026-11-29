// Os ícones nativos (SF Symbols / Material) não existem no ambiente do Jest,
// então trocamos o componente por um que não desenha nada.
jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));
