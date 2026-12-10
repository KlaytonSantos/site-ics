import { z } from 'zod';
import { entidadeBase, idSchema, paisSchema, textoSchema as texto } from './comum.ts';

export const numeroSchema = z.strictObject({
  valor: z.number(),
  /** Casas decimais ao mostrar o valor (padrão: nenhuma). */
  casas: z.number().int().min(0).optional(),
  prefixo: z.string().optional(),
  sufixo: z.string().optional(),
  rotulo: texto,
});

/** O gráfico ou a imagem de dados que acompanha o caso. Cada tipo tem seus campos. */
export const visualDeCasoSchema = z.discriminatedUnion('tipo', [
  z.strictObject({
    tipo: z.literal('waffle'),
    /** Total de escolas e quantas são urbanas; o restante é rural. */
    total: z.number().int().positive(),
    urbanas: z.number().int().min(0),
    descricao: texto,
    rotuloUrbanas: texto,
    rotuloRurais: texto,
  }),
  z.strictObject({
    tipo: z.literal('grafico-escrita'),
    titulo: texto,
    legenda: texto,
    rotuloComparacao: texto,
    rotuloCiclo: texto,
    ciclos: z.array(texto).min(2),
    comparacoes: z
      .array(
        z.strictObject({
          id: texto,
          rotulo: texto,
          series: z.array(
            z.strictObject({
              nome: texto,
              forte: z.boolean(),
              valores: z.array(z.number()).min(2),
            }),
          ),
        }),
      )
      .min(1),
  }),
  z.strictObject({ tipo: z.literal('contadores') }),
  z.strictObject({ tipo: z.literal('telas'), telas: z.array(idSchema).min(1) }),
  z.strictObject({
    tipo: z.literal('barras'),
    titulo: texto,
    barras: z.array(
      z.strictObject({ rotulo: texto, valor: z.number(), destaque: z.boolean().default(false) }),
    ),
  }),
  z.strictObject({ tipo: z.literal('mapa'), rotulo: texto }),
]);

/**
 * Caso de impacto. No arquivo .md, o texto longo fica no corpo, sob os títulos
 * "## Contexto", "## O que foi feito" e "## Resultado".
 */
export const casoSchema = z.strictObject({
  ...entidadeBase,
  /** Posição na lista de casos (1 aparece primeiro). */
  ordem: z.number().int().positive(),
  titulo: texto,
  /** Uma frase para cartões. */
  resumo: texto,
  lugar: texto,
  paises: z.array(paisSchema).min(1),
  periodo: texto,
  /** Id de uma imagem em content/midia. */
  foto: idSchema,
  /** Anotação à mão sobre a foto (opcional). */
  anotacao: z.string().nullable().default(null),
  destaque: numeroSchema,
  numeros: z.array(numeroSchema).min(1),
  /** Gráfico ou imagem de dados do caso. */
  visual: visualDeCasoSchema,
  /** Temas (content/temas) usados para listar trabalhos relacionados. */
  temas: z.array(idSchema).default([]),
  fonte: texto,
  // vêm do corpo do arquivo
  contexto: z.array(texto).min(1),
  feito: z.array(texto).min(1),
  resultado: texto,
});
