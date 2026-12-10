import type { z } from 'zod';
import {
  arquivoDeMidiaSchema,
  casoSchema,
  instituicaoSchema,
  itemSchema,
  marcoSchema,
  numeroDeContextoSchema,
  paginaSchema,
  personaSchema,
  pessoaSchema,
  principioSchema,
  temaSchema,
  termoSchema,
  usoSchema,
} from './schemas/index.ts';

/** Acervo de pesquisa: as quatro coleções originais. */
export const schemasDoAcervo = {
  itens: itemSchema,
  pessoas: pessoaSchema,
  instituicoes: instituicaoSchema,
  temas: temaSchema,
} as const;

/** Todas as coleções compartilhadas por todas as versões do site. */
export const schemasDeConteudo = {
  ...schemasDoAcervo,
  casos: casoSchema,
  paginas: paginaSchema,
  principios: principioSchema,
  personas: personaSchema,
  numeros: numeroDeContextoSchema,
  marcos: marcoSchema,
  glossario: termoSchema,
  midia: arquivoDeMidiaSchema,
  usos: usoSchema,
} as const satisfies Record<string, z.ZodType>;
