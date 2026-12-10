/**
 * Ponte com as coleções de conteúdo do Astro (content layer). Cada app usa estas funções em
 * src/content.config.ts, sem repetir código. Não importa o Astro: só descreve o formato do loader.
 */
import { join } from 'node:path';
import { raizDeConteudo } from './arquivos.ts';
import { somentePublicados } from './publicados.ts';

interface ContextoDoLoader {
  store: {
    clear(): void;
    set(entrada: { id: string; data: Record<string, unknown>; digest?: string | number }): unknown;
  };
  parseData(opcoes: {
    id: string;
    data: Record<string, unknown>;
  }): Promise<Record<string, unknown>>;
  generateDigest(dados: unknown): string;
  watcher?: {
    add(caminho: string): unknown;
    on(evento: string, ouvinte: (caminho: string) => void): unknown;
  };
  logger: { error(mensagem: string): void };
}

export interface CarregadorDoAstro {
  name: string;
  load(contexto: ContextoDoLoader): Promise<void>;
}

/**
 * Cria um loader do Astro a partir de uma função que devolve as entradas (cada uma com `id`).
 * Recarrega sozinho no `astro dev` quando um arquivo de content/ muda.
 */
export function carregadorDoAstro(
  nome: string,
  carregar: () => Promise<readonly { id: string }[]>,
): CarregadorDoAstro {
  return {
    name: nome,
    async load({ store, parseData, generateDigest, watcher, logger }) {
      const sincronizar = async () => {
        const entradas = await carregar();
        store.clear();
        for (const entrada of entradas) {
          const dados = entrada as unknown as Record<string, unknown>;
          const data = await parseData({ id: entrada.id, data: dados });
          store.set({ id: entrada.id, data, digest: generateDigest(dados) });
        }
      };
      await sincronizar();
      if (watcher) {
        const pasta = raizDeConteudo();
        watcher.add(pasta);
        const aoMudar = (caminho: string) => {
          if (!caminho.startsWith(join(pasta, '/'))) return;
          sincronizar().catch((e: unknown) =>
            logger.error(e instanceof Error ? e.message : String(e)),
          );
        };
        for (const evento of ['change', 'add', 'unlink']) watcher.on(evento, aoMudar);
      }
    },
  };
}

/** Loader de uma coleção de entidades, só com o que está publicado. */
export function carregadorDeColecao<T extends { id: string; status: string }>(
  nome: string,
  carregar: () => Promise<T[]>,
): CarregadorDoAstro {
  return carregadorDoAstro(nome, async () => somentePublicados(await carregar()));
}

/** Loader de documentos avulsos (um por nome), cada um com `id` igual ao nome do arquivo. */
export function carregadorDeDocumentos(
  nome: string,
  carregar: () => Promise<Record<string, unknown>>,
): CarregadorDoAstro {
  return carregadorDoAstro(nome, async () =>
    Object.entries(await carregar()).map(([id, doc]) => ({ id, ...(doc as object) })),
  );
}
