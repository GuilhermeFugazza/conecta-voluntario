export type GeradorDeId = () => string;

let contador = 0;

export function gerarIdPadrao(prefixo: string): GeradorDeId {
  return () => {
    contador += 1;
    return `${prefixo}-${Date.now().toString(36)}-${contador}`;
  };
}
