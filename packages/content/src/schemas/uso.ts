import { z } from 'zod';
import { entidadeBase, idSchema, paisSchema, textoSchema as texto } from './comum.ts';

/** Um passo da cadeia de uma aplicação: o que entra, o que acontece, o que sai. */
export const passoDeUsoSchema = z.strictObject({
  rotulo: texto,
  /** Nome do ícone (ex.: folha, camera, chip, impressora, livro, escola, professor, sincronizar). */
  icone: texto,
});

/**
 * Aplicação (use case) da abordagem: uma forma concreta que o conceito toma num contexto.
 * No arquivo .md, o corpo é o texto longo da aplicação (opcional).
 */
export const usoSchema = z.strictObject({
  ...entidadeBase,
  /** Posição na lista (1 aparece primeiro). */
  ordem: z.number().int().positive(),
  titulo: texto,
  /** Uma frase para cartões. */
  resumo: texto,
  paises: z.array(paisSchema).min(1),
  /** Quem opera ou se beneficia diretamente (ex.: "Professor", "Redes de ensino"). */
  quem: texto,
  /** A cadeia da aplicação, do que entra ao que sai. */
  cadeia: z.array(passoDeUsoSchema).min(2),
  /** Ids de content/principios que a aplicação põe em prática. */
  principios: z.array(idSchema).min(1),
  /** Em que pé está (ex.: "Em uso em redes públicas"). */
  situacao: texto,
  /** Caso real relacionado, se houver (id de content/casos). */
  caso: idSchema.nullable().default(null),
  /** Imagem de content/midia, se houver. */
  foto: idSchema.nullable().default(null),
  fonte: texto,
  /** Vem do corpo do arquivo. */
  texto: z.string().nullable().default(null),
});
