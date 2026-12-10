import { z } from 'zod';
import { entidadeBase } from './comum.ts';

/** Tema de pesquisa, usado como filtro do acervo. */
export const temaSchema = z.object({
  ...entidadeBase,
  nome: z.string().min(1),
  descricao: z.string().nullable().default(null),
});
