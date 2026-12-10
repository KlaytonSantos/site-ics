import { ErroDeConteudo, validarComArquivo } from '../erros.ts';
import {
  validarColecao,
  type Documentos,
  type FonteDeConteudo,
  type OpcoesDeLeitura,
  type SchemasDeDocumentos,
} from '../fonte.ts';
import { idiomaPadrao } from '../schemas/comum.ts';

export interface OpcoesFonteApi {
  /** URL base da API, ex.: https://cms.exemplo.org/api/ */
  url: string;
  /** Token de leitura. Usado só no build, nunca exposto ao navegador. */
  token?: string | undefined;
}

/**
 * Lê as coleções de uma API HTTP:
 * - GET {url}/{colecao} devolve um array no formato dos schemas;
 * - GET {url}/documentos/{escopo} devolve { nome: documento } (escopo: "global" ou "versoes/<id>").
 * Em outros idiomas acrescenta ?idioma=en (ou es).
 * Um CMS que não entregue esse formato direto ganha um adaptador aqui, não nas páginas.
 */
export function criarFonteApi({ url, token }: OpcoesFonteApi): FonteDeConteudo {
  const base = url.endsWith('/') ? url : `${url}/`;
  const pedir = async (caminho: string, idioma: string): Promise<unknown> => {
    const alvo = new URL(caminho, base);
    if (idioma !== idiomaPadrao) alvo.searchParams.set('idioma', idioma);
    const resposta = await fetch(alvo, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!resposta.ok) {
      throw new ErroDeConteudo(
        `Falha ao carregar "${caminho}" da API: ${resposta.status} ${resposta.statusText}`,
      );
    }
    return resposta.json();
  };
  return {
    async carregar(colecao, opcoes = {}) {
      return validarColecao(colecao, await pedir(colecao, opcoes.idioma ?? idiomaPadrao));
    },
    async carregarDocumentos<S extends SchemasDeDocumentos>(
      escopo: string,
      schemas: S,
      opcoes: OpcoesDeLeitura = {},
    ) {
      const recebido = (await pedir(
        `documentos/${escopo}`,
        opcoes.idioma ?? idiomaPadrao,
      )) as Record<string, unknown>;
      const resultado: Record<string, unknown> = {};
      for (const [nome, schema] of Object.entries(schemas)) {
        resultado[nome] = validarComArquivo(
          `documento "${escopo}/${nome}" da API`,
          schema,
          recebido[nome],
        );
      }
      return resultado as Documentos<S>;
    },
  };
}
