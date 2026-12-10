import {
  carregadorDeDocumentos,
  obterFonte,
  schemasGlobais,
  z,
} from '@aied/content';
import { defineCollection } from 'astro:content';
import { schemasDaFolha } from './content/schemas';
import { idiomaDoSite as idioma } from './lib/idioma';

const fonte = obterFonte();
const VERSAO = 'v4-papel-3';
const documento = z.looseObject({});

export const collections = {
  globais: defineCollection({
    loader: carregadorDeDocumentos('globais', () =>
      fonte.carregarDocumentos('global', schemasGlobais, { idioma }),
    ),
    schema: documento,
  }),
  textos: defineCollection({
    loader: carregadorDeDocumentos('textos', () =>
      fonte.carregarDocumentos(`versoes/${VERSAO}`, schemasDaFolha, { idioma }),
    ),
    schema: documento,
  }),
};
