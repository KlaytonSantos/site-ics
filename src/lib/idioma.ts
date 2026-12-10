import type { IdiomaDoSite } from '@aied/content';

/**
 * Idioma desta publicação do site. O conteúdo vem de content/ neste idioma (com pt-BR como
 * reserva, entrada por entrada) e as datas, números e nomes de países seguem a mesma língua.
 * Para publicar em inglês ou espanhol: troque aqui, acrescente os arquivos .en/.es em content/
 * e use Astro i18n para as rotas (ver docs/guia-de-edicao.md).
 */
export const idiomaDoSite: IdiomaDoSite = 'pt-BR';
