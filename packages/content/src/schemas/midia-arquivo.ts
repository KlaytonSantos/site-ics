import { z } from 'zod';
import { idSchema, textoSchema as texto } from './comum.ts';

/**
 * Metadados de uma imagem do site: texto alternativo, crédito e permissão de uso.
 * O arquivo de imagem em si fica na pasta pública da app (`arquivo` é relativo a ela).
 */
export const permissoesDeUso = [
  'confirmada',
  'a-confirmar',
  'dominio-publico',
  'licenca-aberta',
  'nao-se-aplica',
] as const;

export const arquivoDeMidiaSchema = z
  .strictObject({
    id: idSchema,
    /** Caminho do arquivo, relativo à pasta pública da app. Ex.: img/barcos-escola.webp */
    arquivo: texto,
    /** Outros tamanhos do mesmo arquivo, para o navegador escolher (srcset). */
    variantes: z
      .array(z.strictObject({ arquivo: texto, largura: z.number().int().positive() }))
      .default([]),
    /** Descrição para quem não vê a imagem. Só pode ficar vazia se `decorativa` for verdadeiro. */
    alt: z.string().default(''),
    /** Imagem só de enfeite: leitores de tela a ignoram. */
    decorativa: z.boolean().default(false),
    /** Quem tirou a foto ou produziu o material. */
    credito: z.string().nullable().default(null),
    /** Situação da autorização de uso. */
    permissao: z.enum(permissoesDeUso),
    licenca: z.string().nullable().default(null),
    largura: z.number().int().positive(),
    altura: z.number().int().positive(),
    /** Observação livre (ex.: o que falta confirmar). */
    nota: z.string().nullable().default(null),
    atualizadoEm: z.iso.date().optional(),
  })
  .refine((m) => m.decorativa || m.alt.trim().length > 0, {
    path: ['alt'],
    message:
      'toda imagem precisa de texto alternativo (alt); se for só enfeite, marque decorativa: true',
  });
