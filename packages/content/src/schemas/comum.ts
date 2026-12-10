import { z } from 'zod';

/** Identificador estável, gerado pela fonte de dados (CMS ou arquivo local). Nunca muda. */
export const idSchema = z.string().min(1);

/** Slug em kebab-case, usado nas rotas. Pode mudar; o id não. */
export const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug em kebab-case');

/** Data no formato ISO 8601 (AAAA-MM-DD). */
export const dataSchema = z.iso.date();

/** Código de país ISO 3166-1 alfa-2. O nome é obtido com Intl.DisplayNames no idioma da página. */
export const paisSchema = z.string().regex(/^[A-Z]{2}$/, 'código ISO 3166-1 alfa-2');

export const idiomaSchema = z.enum(['pt', 'en', 'es']);

/** Estado editorial. Os sites publicam só o que está como "publicado". */
export const statusSchema = z.enum(['rascunho', 'publicado']);

/** Mídia como objeto (e não caminho solto), no formato que um CMS entrega. */
export const midiaSchema = z.object({
  url: z.string().min(1),
  alt: z.string(),
  largura: z.number().int().positive(),
  altura: z.number().int().positive(),
});

export const linkSchema = z.object({
  tipo: z.enum(['doi', 'pdf', 'site', 'repositorio', 'video', 'slides', 'dados']),
  url: z.url(),
  rotulo: z.string().nullable().default(null),
});

/** Campos que toda entidade editável tem. */
export const entidadeBase = {
  id: idSchema,
  slug: slugSchema,
  status: statusSchema,
  atualizadoEm: dataSchema,
};

/** Idiomas do site. pt-BR é o padrão; en e es entram sem mudar a estrutura (ver docs/guia-de-edicao.md). */
export const idiomasDoSite = ['pt-BR', 'en', 'es'] as const;
export const idiomaDoSiteSchema = z.enum(idiomasDoSite);
export const idiomaPadrao = 'pt-BR' as const satisfies (typeof idiomasDoSite)[number];
export type IdiomaDoSite = (typeof idiomasDoSite)[number];

/** Texto que o editor escreve: não pode ficar vazio. */
export const textoSchema = z.string().min(1);

/** Singular e plural de uma unidade ("1 trabalho", "2 trabalhos"). */
export const pluralSchema = z.strictObject({ um: textoSchema, outros: textoSchema });
