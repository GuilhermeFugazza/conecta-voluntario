// Módulos nativos que não existem no ambiente do Jest são trocados por versões simples.

jest.mock('expo-symbols', () => ({
  SymbolView: () => null,
}));

jest.mock('react-native-qrcode-svg', () => () => null);

jest.mock('expo-camera', () => ({
  CameraView: () => null,
  useCameraPermissions: () => [{ granted: true }, jest.fn()],
}));

jest.mock('expo-print', () => ({
  printToFileAsync: jest.fn(async () => ({ uri: 'file:///certificado.pdf' })),
}));

jest.mock('expo-sharing', () => ({
  isAvailableAsync: jest.fn(async () => true),
  shareAsync: jest.fn(async () => {}),
}));
