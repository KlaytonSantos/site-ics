import { z } from 'zod';
import {
  dataSchema,
  entidadeBase,
  idSchema,
  idiomaSchema,
  linkSchema,
  paisSchema,
} from './comum.ts';

export const tiposDeItem = ['publicacao', 'apresentacao', 'projeto', 'relatorio'] as const;

export const formatosDeItem = [
  // publicação
  'artigo',
  'capitulo',
  'resumo-estendido',
  'tese',
  // relatório
  'relatorio-tecnico',
  // apresentação
  'slides',
  'video',
  'poster',
  'comunicacao-oral',
] as const;

/**
 * Item do acervo: publicação, apresentação, projeto ou relatório.
 * Relações são sempre por id (autores → pessoa, instituicoes → instituicao, temas → tema).
 * Campos específicos de um tipo são opcionais e ficam nulos nos demais.
 */
export const itemSchema = z.object({
  ...entidadeBase,
  tipo: z.enum(tiposDeItem),
  formato: z.enum(formatosDeItem).nullable().default(null),
  titulo: z.string().min(1),
  /** Resumo em Markdown. */
  resumo: z.string().min(1),
  autores: z.array(idSchema).min(1),
  instituicoes: z.array(idSchema).default([]),
  /** Onde foi publicado ou apresentado (revista, anais, evento, repositório). */
  veiculo: z.string().nullable().default(null),
  dataPublicacao: dataSchema,
  adicionadoEm: dataSchema,
  idioma: idiomaSchema,
  /** Países onde o estudo ou projeto aconteceu. */
  paises: z.array(paisSchema).default([]),
  temas: z.array(idSchema).min(1),
  palavrasChave: z.array(z.string()).default([]),
  acessoAberto: z.boolean(),
  doi: z.string().nullable().default(null),
  licenca: z.string().nullable().default(null),
  links: z.array(linkSchema).default([]),
  /** Itens relacionados (ex.: publicações de um projeto). */
  relacionados: z.array(idSchema).default([]),
  // específicos por tipo
  paginas: z.number().int().positive().nullable().default(null),
  duracaoMin: z.number().int().positive().nullable().default(null),
  situacao: z.enum(['planejado', 'em-andamento', 'concluido']).nullable().default(null),
});
