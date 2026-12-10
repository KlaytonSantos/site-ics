/** Pequenas funções para montar frases a partir dos textos de content/. */

/**
 * Troca {nome} pelo valor correspondente. Se o texto pedir um valor que o site não fornece
 * (ex.: o editor escreveu {anno} em vez de {ano}), o erro diz qual chave está errada.
 */
export function preencher(modelo: string, valores: Record<string, string | number>): string {
  return modelo.replace(/\{(\w+)\}/g, (_, chave: string) => {
    const valor = valores[chave];
    if (valor === undefined) {
      throw new Error(
        `Um texto usa {${chave}}, mas esse valor não existe aqui. Valores aceitos: ${
          Object.keys(valores)
            .map((k) => `{${k}}`)
            .join(', ') || 'nenhum'
        }.\nTrecho do texto: "${modelo}"`,
      );
    }
    return String(valor);
  });
}

export interface Plural {
  um: string;
  outros: string;
}

/** "1 trabalho", "2 trabalhos": escolhe o singular só para 1. */
export function escolherPlural(n: number, p: Plural): string {
  return n === 1 ? p.um : p.outros;
}
