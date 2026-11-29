export type Causa = 'educacao' | 'meio-ambiente' | 'animais' | 'assistencia-social' | 'saude';

export type Perfil = 'voluntario' | 'ong';

export type Ong = {
  id: string;
  nome: string;
  cidade: string;
};

export type Voluntario = {
  id: string;
  nome: string;
};

export type Acao = {
  id: string;
  ongId: string;
  titulo: string;
  causa: Causa;
  descricao: string;
  local: string;
  /** data e hora de início em ISO 8601 */
  inicio: string;
  duracaoMin: number;
  vagas: number;
  /** código que a ONG libera no dia para os voluntários confirmarem presença */
  codigoPresenca?: string;
};

export type Inscricao = {
  id: string;
  acaoId: string;
  voluntarioId: string;
  inscritoEm: string;
  presencaConfirmadaEm?: string;
};

export type EstadoApp = {
  perfil: Perfil | null;
  voluntario: Voluntario;
  /** ONG que está usando o app no perfil "ong" */
  ongId: string;
  ongs: Ong[];
  voluntarios: Voluntario[];
  acoes: Acao[];
  inscricoes: Inscricao[];
};

export type Resultado<T, E extends string = string> =
  | { ok: true; valor: T }
  | { ok: false; erro: E };
