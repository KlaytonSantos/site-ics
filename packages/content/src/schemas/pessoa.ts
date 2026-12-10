import { z } from 'zod';
import { entidadeBase, idSchema, midiaSchema, paisSchema } from './comum.ts';

export const pessoaSchema = z.object({
  ...entidadeBase,
  nome: z.string().min(1),
  papel: z.string().min(1),
  instituicao: idSchema.nullable().default(null),
  pais: paisSchema,
  areas: z.array(z.string()).default([]),
  /** Biografia curta em Markdown. */
  bio: z.string().nullable().default(null),
  links: z
    .object({
      orcid: z.string().nullable().default(null),
      lattes: z.url().nullable().default(null),
      site: z.url().nullable().default(null),
    })
    .default({ orcid: null, lattes: null, site: null }),
  foto: midiaSchema.nullable().default(null),
});
