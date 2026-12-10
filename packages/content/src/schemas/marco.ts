import { z } from 'zod';
import { entidadeBase, textoSchema as texto } from './comum.ts';

/** Marco da linha do tempo do projeto. */
export const marcoSchema = z.strictObject({
  ...entidadeBase,
  ordem: z.number().int().positive(),
  ano: texto,
  titulo: texto,
  texto,
});

/** Palavra do glossário. */
export const termoSchema = z.strictObject({
  ...entidadeBase,
  ordem: z.number().int().positive(),
  termo: texto,
  definicao: texto,
});
