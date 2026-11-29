import 'expo-sqlite/localStorage/install';

import { criarRepositorio } from '@/armazenamento/repositorio';

/** localStorage do expo-sqlite: os dados ficam salvos no aparelho. */
export const repositorioDoAparelho = criarRepositorio(globalThis.localStorage);
