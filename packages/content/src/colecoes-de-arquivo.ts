import type { z } from 'zod';
import { lerArquivo, lerPasta, type ArquivoLido } from './arquivos.ts';
import { corpoDeCaso } from './corpo.ts';
import { ErroDeConteudo, estrito, validarComArquivo } from './erros.ts';
import { schemasDeConteudo } from './schemas-de-conteudo.ts';
import type { ColecaoDeConteudo, Conteudo } from './types.ts';
import { idiomaPadrao, type IdiomaDoSite } from './schemas/comum.ts';

type Dados = Record<string, unknown>;

interface Registro {
  /** Pasta dentro de content/. */
  pasta: string;
  /** Passa o corpo do Markdown para os campos da entrada. */
  corpo?: (dados: Dados, corpo: string, caminho: string) => void;
}

/** Onde cada coleção mora em content/ e como o corpo do arquivo vira campo. */
export const pastasPorColecao: Record<ColecaoDeConteudo, Registro> = {
  itens: {
    pasta: 'itens',
    corpo: (d, corpo) => {
      if (corpo) d.resumo = corpo;
    },
  },
  pessoas: {
    pasta: 'pessoas',
    corpo: (d, corpo) => {
      d.bio = corpo || (d.bio ?? null);
    },
  },
  instituicoes: { pasta: 'instituicoes' },
  temas: { pasta: 'temas' },
  casos: {
    pasta: 'casos',
    corpo: (d, corpo, caminho) => Object.assign(d, corpoDeCaso(corpo, caminho)),
  },
  paginas: {
    pasta: 'paginas',
    corpo: (d, corpo) => {
      d.corpo = corpo;
    },
  },
  principios: { pasta: 'principios' },
  personas: { pasta: 'personas' },
  numeros: { pasta: 'numeros' },
  marcos: { pasta: 'marcos' },
  glossario: { pasta: 'glossario' },
  midia: { pasta: 'midia' },
  usos: {
    pasta: 'usos',
    corpo: (d, corpo) => {
      d.texto = corpo || (d.texto ?? null);
    },
  },
};

function montar(colecao: ColecaoDeConteudo, arquivo: ArquivoLido): unknown {
  const { dados, corpo } = lerArquivo(arquivo);
  // O nome do arquivo é o slug; o id, se não for escrito, é igual ao slug.
  if (colecao !== 'midia') dados.slug ??= arquivo.nome;
  dados.id ??= arquivo.nome;
  const registro = pastasPorColecao[colecao];
  if (corpo !== null && registro.corpo) registro.corpo(dados, corpo, arquivo.caminho);
  return dados;
}

/** Lê e valida todas as entradas de uma coleção a partir de content/. */
export function carregarColecaoLocal<C extends ColecaoDeConteudo>(
  colecao: C,
  idioma: IdiomaDoSite = idiomaPadrao,
): Conteudo[C] {
  const schema = estrito(schemasDeConteudo[colecao] as z.ZodType) as z.ZodType;
  const vistos = new Map<string, string>();
  const lista = lerPasta(pastasPorColecao[colecao].pasta, idioma).map((arquivo) => {
    const entrada = validarComArquivo(arquivo.caminho, schema, montar(colecao, arquivo)) as {
      id: string;
      slug?: string;
    };
    for (const chave of [`id:${entrada.id}`, ...(entrada.slug ? [`slug:${entrada.slug}`] : [])]) {
      const antes = vistos.get(chave);
      if (antes) {
        throw new ErroDeConteudo(
          `Erro no conteúdo: ${chave.replace(':', ' ')} "${chave.split(':')[1]}" repetido em ${antes} e ${arquivo.caminho}. Cada um precisa ser único.`,
        );
      }
      vistos.set(chave, arquivo.caminho);
    }
    return entrada;
  });
  return lista as unknown as Conteudo[C];
}
