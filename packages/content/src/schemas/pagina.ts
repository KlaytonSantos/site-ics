import { z } from 'zod';
import { entidadeBase, textoSchema as texto } from './comum.ts';

/**
 * Página de texto livre (ex.: uma página "Imprensa" ou "Política de dados"). O texto fica no
 * corpo do arquivo .md, em Markdown simples: parágrafos, "## Subtítulo", listas com hífen,
 * **destaque** e links.
 */
export const paginaSchema = z.strictObject({
  ...entidadeBase,
  titulo: texto,
  /** Resumo para buscadores e redes sociais (opcional). */
  descricao: z.string().optional(),
  /** Vem do corpo do arquivo. */
  corpo: texto,
});
