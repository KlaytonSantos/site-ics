import { ErroDeConteudo } from './erros.ts';

/** Junta as linhas de um parágrafo numa só. */
function paragrafos(bloco: string): string[] {
  return bloco
    .split(/\n{2,}/)
    .map((p) =>
      p
        .split('\n')
        .map((l) => l.trim())
        .join(' ')
        .trim(),
    )
    .filter(Boolean);
}

function itensDeLista(bloco: string): string[] {
  const itens: string[] = [];
  for (const linha of bloco.split('\n')) {
    const m = /^\s*(?:\d+[.)]|[-*])\s+(.*)$/.exec(linha);
    if (m) itens.push(m[1]!.trim());
    else if (linha.trim() && itens.length) itens[itens.length - 1] += ` ${linha.trim()}`;
  }
  return itens;
}

/** Divide o corpo em seções pelos títulos "## Nome". */
export function secoesDoCorpo(corpo: string): Map<string, string> {
  const mapa = new Map<string, string>();
  const partes = corpo.split(/^## +/m);
  for (const parte of partes.slice(1)) {
    const quebra = parte.indexOf('\n');
    const titulo = (quebra < 0 ? parte : parte.slice(0, quebra)).trim().toLowerCase();
    mapa.set(titulo, quebra < 0 ? '' : parte.slice(quebra + 1).trim());
  }
  return mapa;
}

/**
 * Corpo de um caso: três seções com título fixo.
 *   ## Contexto            parágrafos separados por linha em branco
 *   ## O que foi feito     lista numerada (1. 2. 3.) ou com hífens
 *   ## Resultado           um parágrafo
 */
export function corpoDeCaso(
  corpo: string,
  arquivo: string,
): {
  contexto: string[];
  feito: string[];
  resultado: string;
} {
  const secoes = secoesDoCorpo(corpo);
  const exigir = (titulo: string): string => {
    const t = secoes.get(titulo.toLowerCase());
    if (t === undefined || !t.trim()) {
      throw new ErroDeConteudo(
        `Erro no conteúdo do arquivo ${arquivo}\n  • falta a seção "## ${titulo}" no texto do caso (ou ela está vazia).\nOs títulos aceitos são: "## Contexto", "## O que foi feito" e "## Resultado".`,
      );
    }
    return t;
  };
  return {
    contexto: paragrafos(exigir('Contexto')),
    feito: itensDeLista(exigir('O que foi feito')),
    resultado: paragrafos(exigir('Resultado')).join('\n\n'),
  };
}
