import { z } from 'zod';
import { entidadeBase, textoSchema as texto } from './comum.ts';

/** Um número de contexto (ex.: 44% das escolas têm internet adequada) com sua fonte. */
export const numeroDeContextoSchema = z.strictObject({
  ...entidadeBase,
  valor: z.number(),
  prefixo: z.string().optional(),
  sufixo: z.string().optional(),
  /** Texto para leitores de tela. */
  rotulo: texto,
  /** Texto que aparece ao lado do número. */
  texto,
  /** Valor de referência para comparação (ex.: 10 alunos por computador recomendados). */
  referencia: z.number().optional(),
  fonte: z.string().nullable().default(null),
});
