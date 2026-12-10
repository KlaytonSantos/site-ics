import { z } from 'zod';
import { entidadeBase, paisSchema } from './comum.ts';

export const instituicaoSchema = z.object({
  ...entidadeBase,
  nome: z.string().min(1),
  sigla: z.string().nullable().default(null),
  pais: paisSchema,
  cidade: z.string().nullable().default(null),
  site: z.url().nullable().default(null),
});
