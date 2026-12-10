/**
 * Carregamento simplificado dos textos globais e de interface do site ICS.
 */
import type { Navegacao, Rodape, Site } from '@aied/content';
import { getCollection } from 'astro:content';
import type { TextosDaFolha } from '../content/schemas';

export type Secao = string | null;

export interface Conteudo {
  site: Site;
  navegacao: Navegacao;
  rodape: Rodape;
  t: TextosDaFolha;
}

let cache: Promise<Conteudo> | undefined;

async function montar(): Promise<Conteudo> {
  const documentos = async <T>(nome: 'globais' | 'textos') =>
    Object.fromEntries(
      ((await getCollection(nome)) as { id: string; data: unknown }[]).map((e) => [e.id, e.data]),
    ) as T;

  const [globais, t] = await Promise.all([
    documentos<{ site: Site; navegacao: Navegacao; rodape: Rodape }>('globais'),
    documentos<TextosDaFolha>('textos'),
  ]);

  return {
    ...globais,
    t,
  };
}

export function carregarConteudo(): Promise<Conteudo> {
  if (import.meta.env.DEV) return montar();
  cache ??= montar();
  return cache;
}
