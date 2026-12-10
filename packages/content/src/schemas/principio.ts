import { z } from 'zod';
import { entidadeBase, textoSchema as texto } from './comum.ts';

/** Condição de projeto (Conformity, Disconnect, Proxy, Multi-user, Unskillfulness). */
export const principioSchema = z.strictObject({
  ...entidadeBase,
  /** Posição na lista completa (a mais usada, em Sobre). */
  ordem: z.number().int().positive(),
  termo: texto,
  icone: texto,
  titulo: texto,
  texto,
  /** Forma curta, para cartões. */
  resumo: z.strictObject({ titulo: texto, texto }),
  /** Definição completa, como na publicação de referência (opcional). */
  definicao: texto.optional(),
});
