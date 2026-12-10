/**
 * Leitura da pasta content/: um arquivo por entrada, em Markdown (texto longo com campos curtos
 * no cabeçalho) ou YAML/JSON (campos curtos). O idioma vem do nome do arquivo:
 * `cameta.md` é pt-BR; `cameta.en.md` é inglês; `cameta.es.md`, espanhol.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, parse as parseCaminho, resolve } from 'node:path';
import { LineCounter, parseDocument } from 'yaml';
import { ErroDeConteudo } from './erros.ts';
import { idiomaPadrao, idiomasDoSite, type IdiomaDoSite } from './schemas/comum.ts';

const extensoes = ['.md', '.yaml', '.yml', '.json'];

/** Pasta content/ do repositório (CONTENT_DIR sobrescreve). */
export function raizDeConteudo(): string {
  const env = process.env.CONTENT_DIR;
  if (env) return resolve(env);
  let atual = process.cwd();
  for (;;) {
    if (existsSync(join(atual, 'package.json')) && existsSync(join(atual, 'content'))) {
      return join(atual, 'content');
    }
    const pai = dirname(atual);
    if (pai === atual) break;
    atual = pai;
  }
  throw new ErroDeConteudo(
    'Não encontrei a pasta content/ do repositório. Rode o comando dentro do projeto ou defina CONTENT_DIR.',
  );
}

export interface ArquivoLido {
  /** Nome sem extensão nem idioma. Ex.: "cameta". */
  nome: string;
  /** Caminho para mensagens de erro, relativo à raiz do repositório. Ex.: content/casos/cameta.md */
  caminho: string;
  idioma: IdiomaDoSite;
  extensao: string;
  texto: string;
}

function separarIdioma(base: string): { nome: string; idioma: IdiomaDoSite } {
  const m = /^(.+)\.([a-z]{2}(?:-[A-Z]{2})?)$/.exec(base);
  if (m && (idiomasDoSite as readonly string[]).includes(m[2]!)) {
    return { nome: m[1]!, idioma: m[2] as IdiomaDoSite };
  }
  if (m && /^[a-z]{2}(?:-[A-Z]{2})?$/.test(m[2]!)) {
    throw new ErroDeConteudo(
      `O nome do arquivo "${base}" termina em ".${m[2]}", que não é um idioma do site (${idiomasDoSite.join(', ')}).`,
    );
  }
  return { nome: base, idioma: idiomaPadrao };
}

/**
 * Lista os arquivos de uma pasta de conteúdo, já escolhendo a versão do idioma pedido.
 * Se não houver tradução de uma entrada, vale o arquivo em pt-BR.
 */
export function lerPasta(pasta: string, idioma: IdiomaDoSite = idiomaPadrao): ArquivoLido[] {
  const raiz = raizDeConteudo();
  const dir = join(raiz, pasta);
  if (!existsSync(dir)) {
    throw new ErroDeConteudo(
      `A pasta content/${pasta} não existe. Crie a pasta e acrescente os arquivos.`,
    );
  }
  const grupos = new Map<string, Map<IdiomaDoSite, ArquivoLido>>();
  for (const entrada of readdirSync(dir, { withFileTypes: true })) {
    if (!entrada.isFile() || entrada.name.startsWith('.') || entrada.name.startsWith('_')) continue;
    const { name: base, ext } = parseCaminho(entrada.name);
    if (!extensoes.includes(ext)) {
      throw new ErroDeConteudo(
        `O arquivo content/${pasta}/${entrada.name} tem uma extensão que não é lida (use ${extensoes.join(', ')}).`,
      );
    }
    const { nome, idioma: idiomaDoArquivo } = separarIdioma(base);
    const caminho = `content/${pasta}/${entrada.name}`;
    const porIdioma = grupos.get(nome) ?? new Map<IdiomaDoSite, ArquivoLido>();
    if (porIdioma.has(idiomaDoArquivo)) {
      throw new ErroDeConteudo(
        `Há dois arquivos para "${nome}" no mesmo idioma: ${porIdioma.get(idiomaDoArquivo)!.caminho} e ${caminho}. Deixe só um.`,
      );
    }
    porIdioma.set(idiomaDoArquivo, {
      nome,
      caminho,
      idioma: idiomaDoArquivo,
      extensao: ext,
      texto: readFileSync(join(dir, entrada.name), 'utf8'),
    });
    grupos.set(nome, porIdioma);
  }
  const resultado: ArquivoLido[] = [];
  for (const [nome, porIdioma] of [...grupos].sort(([a], [b]) => a.localeCompare(b))) {
    const padrao = porIdioma.get(idiomaPadrao);
    if (!padrao) {
      const so = [...porIdioma.values()][0]!;
      throw new ErroDeConteudo(
        `Existe a tradução ${so.caminho}, mas falta o arquivo original em português (content/${pasta}/${nome}.*).`,
      );
    }
    resultado.push(porIdioma.get(idioma) ?? padrao);
  }
  return resultado;
}

const explicacoesDeYaml: Record<string, string> = {
  TAB_AS_INDENT: 'foi usada a tecla Tab para recuar o texto; use espaços.',
  DUPLICATE_KEY: 'o mesmo campo aparece duas vezes; apague ou renomeie um deles.',
  MISSING_CHAR: 'falta fechar aspas, colchete ou chave.',
  BAD_INDENT: 'o recuo (espaços no início da linha) está errado.',
  BLOCK_AS_IMPLICIT_KEY: 'falta ":" depois do nome do campo, ou o recuo está errado.',
  MULTILINE_IMPLICIT_KEY: 'o nome do campo ocupa mais de uma linha.',
  BLOCK_IN_FLOW: 'a lista ou o bloco entre [ ] ou { } está mal fechado.',
  UNEXPECTED_TOKEN: 'há um caractere inesperado; texto com ":" ou aspas deve ficar entre aspas.',
};

function explicarYaml(codigo: string, original: string): string {
  const base = explicacoesDeYaml[codigo] ?? `problema de escrita (${original}).`;
  return `${base} Confira o recuo, as aspas e os dois-pontos; texto com dois-pontos ou aspas pode ir num bloco ">-".`;
}

export function lerYaml(
  arquivo: ArquivoLido,
  texto = arquivo.texto,
  deslocamento = 0,
): Record<string, unknown> {
  if (arquivo.extensao === '.json') {
    try {
      return asObjeto(arquivo, JSON.parse(texto));
    } catch (e) {
      throw new ErroDeConteudo(
        `Erro de escrita no arquivo ${arquivo.caminho}: ${(e as Error).message}`,
      );
    }
  }
  const linhas = new LineCounter();
  const doc = parseDocument(texto, { uniqueKeys: true, lineCounter: linhas });
  const erro = doc.errors[0];
  if (erro) {
    const linha = linhas.linePos(erro.pos[0]).line + deslocamento;
    throw new ErroDeConteudo(
      `Erro de escrita no arquivo ${arquivo.caminho}, linha ${linha}: ${explicarYaml(erro.code, erro.message.split('\n')[0]!)}`,
    );
  }
  return asObjeto(arquivo, doc.toJS());
}

function asObjeto(arquivo: ArquivoLido, valor: unknown): Record<string, unknown> {
  if (valor === null || valor === undefined) return {};
  if (typeof valor !== 'object' || Array.isArray(valor)) {
    throw new ErroDeConteudo(
      `O arquivo ${arquivo.caminho} deveria começar com campos (nome: valor), não com uma lista ou texto solto.`,
    );
  }
  return valor as Record<string, unknown>;
}

/** Separa o cabeçalho (entre ---) do corpo de um arquivo Markdown. */
export function lerMarkdown(arquivo: ArquivoLido): {
  dados: Record<string, unknown>;
  corpo: string;
} {
  const texto = arquivo.texto.replace(/^﻿/, '').replace(/\r\n/g, '\n');
  const m = /^---[ \t]*\n([\s\S]*?)\n---[ \t]*(?:\n|$)/.exec(texto);
  if (!m) {
    if (/^---/.test(texto)) {
      throw new ErroDeConteudo(
        `O arquivo ${arquivo.caminho} abre o cabeçalho com "---" mas não o fecha. Feche com outra linha "---".`,
      );
    }
    return { dados: {}, corpo: texto };
  }
  const linhasAntes = 1;
  return {
    dados: lerYaml(arquivo, m[1]!, linhasAntes),
    corpo: texto.slice(m[0].length).trim(),
  };
}

/** Lê o arquivo como dados + corpo (corpo só existe em Markdown). */
export function lerArquivo(arquivo: ArquivoLido): {
  dados: Record<string, unknown>;
  corpo: string | null;
} {
  if (arquivo.extensao === '.md') return lerMarkdown(arquivo);
  return { dados: lerYaml(arquivo), corpo: null };
}
