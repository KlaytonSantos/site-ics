import { z } from 'zod';
import { idSchema, paisSchema, textoSchema as texto } from './comum.ts';

/** Textos e dados globais: valem para todas as versões do site. Ficam em content/global/. */

export const siteSchema = z.strictObject({
  nome: texto,
  /** O nome em duas partes, como aparece na marca: "AIED" e "Unplugged". */
  marca: z.strictObject({ inicio: texto, fim: texto }),
  descricao: texto,
  /** Endereço de contato opcional. */
  email: z.email().optional(),
  endereco: texto,
  /** Fuso horário do contato, para mostrar a hora local da equipe. */
  fusoContato: texto,
});

export const navegacaoSchema = z.strictObject({
  itens: z
    .array(
      z.strictObject({
        /** Nome da seção (inicio, casos, pessoas, acervo, sobre) ou o endereço de uma página nova. */
        secao: texto,
        rotulo: texto,
        /** Caminho sem barra inicial; vazio é a página inicial. */
        caminho: z.string(),
      }),
    )
    .min(1),
  /** Botão de contato, no cabeçalho e no rodapé. */
  contato: z.strictObject({ rotulo: texto, caminho: texto }),
});

export const rodapeSchema = z.strictObject({
  /** Frase curta sobre o projeto. */
  resumo: texto,
  iniciativa: z.strictObject({
    rotulo: texto,
    /** Ids de imagens (content/midia): os logos de quem faz o projeto. */
    parceiros: z.array(idSchema).min(1),
    instituicoes: texto,
  }),
  creditos: texto,
  /** "{ano}" e "{site}" são trocados pelo ano corrente e pelo nome do site. */
  direitos: texto,
});

const rotuloDeTipo = z.strictObject({ singular: texto, plural: texto });

export const rotulosSchema = z.strictObject({
  tipos: z.strictObject({
    publicacao: rotuloDeTipo,
    apresentacao: rotuloDeTipo,
    projeto: rotuloDeTipo,
    relatorio: rotuloDeTipo,
  }),
  formatos: z.record(z.string(), texto),
  situacoes: z.record(z.string(), texto),
  tiposDeLink: z.record(z.string(), texto),
  /** Continente de cada país (código ISO) que aparece nos dados, para agrupar listas. */
  continentes: z.record(paisSchema, texto),
  /** Rótulo usado quando o país não está em `continentes`. */
  continenteOutros: texto,
  meses: z.array(texto).length(12),
});

/** Nomes dos arquivos de content/global/ e o schema de cada um. */
export const schemasGlobais = {
  site: siteSchema,
  navegacao: navegacaoSchema,
  rodape: rodapeSchema,
  rotulos: rotulosSchema,
} as const;

export type Site = z.infer<typeof siteSchema>;
export type Navegacao = z.infer<typeof navegacaoSchema>;
export type Rodape = z.infer<typeof rodapeSchema>;
export type Rotulos = z.infer<typeof rotulosSchema>;
