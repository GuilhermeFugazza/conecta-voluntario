import { criarRepositorio } from '@/armazenamento/repositorio';

/** No navegador o localStorage já existe; o expo-sqlite fica só para iOS e Android. */
export const repositorioDoAparelho = criarRepositorio(globalThis.localStorage);
