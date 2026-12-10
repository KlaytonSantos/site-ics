import { criarFonteApi } from './loaders/api.ts';
import { criarFonteLocal } from './loaders/local.ts';
import type { FonteDeConteudo } from './fonte.ts';

export * from './schemas/index.ts';
export * from './types.ts';
export {
  colecoes,
  schemasPorColecao,
  schemasDeConteudo,
  todasAsColecoes,
  validarColecao,
  type Documentos,
  type FonteDeConteudo,
  type OpcoesDeLeitura,
  type SchemasDeDocumentos,
} from './fonte.ts';
export { criarFonteLocal } from './loaders/local.ts';
export { criarFonteApi, type OpcoesFonteApi } from './loaders/api.ts';
export { validarRelacoes, validarRelacoesDeConteudo } from './relacoes.ts';
export { somentePublicados } from './publicados.ts';
export { ErroDeConteudo, validarComArquivo } from './erros.ts';
export { carregadorDoAstro, carregadorDeColecao, carregadorDeDocumentos } from './astro.ts';
export { raizDeConteudo } from './arquivos.ts';

export interface AmbienteDeConteudo {
  /** "local" (padrão) lê a pasta content/; "api" lê de CONTENT_API_URL. */
  CONTENT_SOURCE?: string | undefined;
  CONTENT_API_URL?: string | undefined;
  CONTENT_API_TOKEN?: string | undefined;
}

/** Escolhe a fonte de conteúdo pelas variáveis de ambiente do build. */
export function obterFonte(ambiente: AmbienteDeConteudo = process.env): FonteDeConteudo {
  if (ambiente.CONTENT_SOURCE === 'api') {
    if (!ambiente.CONTENT_API_URL) throw new Error('CONTENT_SOURCE=api exige CONTENT_API_URL');
    return criarFonteApi({ url: ambiente.CONTENT_API_URL, token: ambiente.CONTENT_API_TOKEN });
  }
  return criarFonteLocal();
}
export { z } from 'zod';
