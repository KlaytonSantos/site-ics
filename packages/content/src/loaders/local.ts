import { lerPasta } from '../arquivos.ts';
import { lerArquivo } from '../arquivos.ts';
import { carregarColecaoLocal } from '../colecoes-de-arquivo.ts';
import { ErroDeConteudo, validarComArquivo } from '../erros.ts';
import type {
  Documentos,
  FonteDeConteudo,
  OpcoesDeLeitura,
  SchemasDeDocumentos,
} from '../fonte.ts';
import { idiomaPadrao } from '../schemas/comum.ts';

/**
 * Lê a pasta content/ do repositório (um arquivo por entrada, em Markdown ou YAML),
 * validando cada arquivo pelo schema da coleção. Erros citam o arquivo e o campo.
 */
export function criarFonteLocal(): FonteDeConteudo {
  return {
    async carregar(colecao, opcoes = {}) {
      return carregarColecaoLocal(colecao, opcoes.idioma ?? idiomaPadrao);
    },

    async carregarDocumentos<S extends SchemasDeDocumentos>(
      escopo: string,
      schemas: S,
      opcoes: OpcoesDeLeitura = {},
    ): Promise<Documentos<S>> {
      const arquivos = lerPasta(escopo, opcoes.idioma ?? idiomaPadrao);
      const resultado: Record<string, unknown> = {};
      for (const arquivo of arquivos) {
        const schema = schemas[arquivo.nome];
        if (!schema) {
          throw new ErroDeConteudo(
            `O arquivo ${arquivo.caminho} não é reconhecido. Os nomes aceitos em content/${escopo}/ são: ${Object.keys(schemas).join(', ')}.`,
          );
        }
        resultado[arquivo.nome] = validarComArquivo(
          arquivo.caminho,
          schema,
          lerArquivo(arquivo).dados,
        );
      }
      const faltam = Object.keys(schemas).filter((nome) => !(nome in resultado));
      if (faltam.length) {
        throw new ErroDeConteudo(
          `Faltam arquivos em content/${escopo}/: ${faltam.map((n) => `${n}.yaml`).join(', ')}.`,
        );
      }
      return resultado as Documentos<S>;
    },
  };
}
