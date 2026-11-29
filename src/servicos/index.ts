import type { Servicos } from '@/contexto/app-contexto';

import { repositorioDoAparelho } from './armazenamento';
import { lembretesDoAparelho } from './lembretes';

export const servicosReais: Servicos = {
  repositorio: repositorioDoAparelho,
  relogio: () => new Date(),
  lembretes: lembretesDoAparelho,
};
