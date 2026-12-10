import { z } from 'zod';
import { entidadeBase, idSchema, paisSchema, textoSchema as texto } from './comum.ts';

export const momentoSchema = z.strictObject({
  hora: texto,
  /** Nome do ícone (ex.: barco, escola, folha, camera, chip, impressora, sem-sinal, relogio, pessoas). */
  icone: texto,
  hoje: z.strictObject({ texto, dor: z.string().optional() }),
  com: z.strictObject({ texto, ganho: z.string().optional() }),
});

/** Uma dor da persona e o princípio que responde a ela. */
export const dorSchema = z.strictObject({
  dor: texto,
  /** Id de content/principios. */
  principio: idSchema,
  /** O que a abordagem faz diante dessa dor. */
  resposta: texto,
});

/** Persona de projeto: retrato composto das pessoas com quem o projeto trabalha. */
export const personaSchema = z.strictObject({
  ...entidadeBase,
  /** Posição na lista (1 aparece primeiro). */
  ordem: z.number().int().positive().default(1),
  nome: texto,
  /** Nome completo, usado nas iniciais do retrato. */
  nomeCompleto: texto,
  idade: z.number().int().positive().optional(),
  papel: texto,
  lugar: texto,
  pais: paisSchema.optional(),
  citacao: texto.optional(),
  ficha: z.array(z.strictObject({ rotulo: texto, valor: texto })).min(1),
  /** Um dia de aula, como é hoje e com o AIED Unplugged (opcional). */
  dia: z.array(momentoSchema).default([]),
  /** Dores que a abordagem enfrenta, cada uma ligada a um princípio. */
  dores: z.array(dorSchema).default([]),
  /** De onde vem a composição (estudos, relatos). */
  fonte: texto.optional(),
});
