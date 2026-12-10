import { z } from 'zod';
import { validarComArquivo } from './erros.ts';
import { schemasDeConteudo, schemasDoAcervo } from './schemas-de-conteudo.ts';
import type { IdiomaDoSite } from './schemas/comum.ts';
import type { ColecaoDeConteudo, Conteudo } from './types.ts';

// Mensagens padrão do zod em português.
z.config(z.locales.ptBR());

/** Schema de cada coleção do acervo. É o contrato que qualquer fonte (arquivo local ou CMS) precisa cumprir. */
export const schemasPorColecao = schemasDoAcervo;

export { schemasDeConteudo };

/** As coleções do acervo de pesquisa (itens, pessoas, instituições e temas). */
export const colecoes = Object.keys(schemasDoAcervo) as (keyof typeof schemasDoAcervo)[];

/** Todas as coleções compartilhadas, inclusive casos, princípios, personas, números, marcos, glossário e mídia. */
export const todasAsColecoes = Object.keys(schemasDeConteudo) as ColecaoDeConteudo[];

export interface OpcoesDeLeitura {
  /** Idioma do conteúdo. Padrão: pt-BR. Sem tradução de uma entrada, vale o texto em pt-BR. */
  idioma?: IdiomaDoSite;
}

/** Schemas dos documentos avulsos de uma pasta (ex.: content/global ou content/versoes/v4-papel-3). */
export type SchemasDeDocumentos = Record<string, z.ZodType>;

export type Documentos<S extends SchemasDeDocumentos> = { [K in keyof S]: z.output<S[K]> };

/**
 * Fonte de conteúdo. Os sites só falam com esta interface; trocar os arquivos de content/ por um
 * CMS é trocar a implementação, sem mudar nenhuma página.
 */
export interface FonteDeConteudo {
  /** Coleções de entidades (casos, pessoas, itens...). */
  carregar<C extends ColecaoDeConteudo>(colecao: C, opcoes?: OpcoesDeLeitura): Promise<Conteudo[C]>;
  /**
   * Documentos avulsos de um escopo: textos globais (`global`) ou a narrativa de uma versão
   * (`versoes/<id>`). Cada documento é validado pelo schema de mesmo nome.
   */
  carregarDocumentos<S extends SchemasDeDocumentos>(
    escopo: string,
    schemas: S,
    opcoes?: OpcoesDeLeitura,
  ): Promise<Documentos<S>>;
}

export function validarColecao<C extends ColecaoDeConteudo>(
  colecao: C,
  dados: unknown,
): Conteudo[C] {
  return validarComArquivo(
    `coleção "${colecao}"`,
    z.array(schemasDeConteudo[colecao] as z.ZodType),
    dados,
  ) as Conteudo[C];
}
