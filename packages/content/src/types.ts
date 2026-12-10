import type { z } from 'zod';
import type {
  arquivoDeMidiaSchema,
  casoSchema,
  formatosDeItem,
  idiomaSchema,
  instituicaoSchema,
  itemSchema,
  linkSchema,
  marcoSchema,
  midiaSchema,
  numeroDeContextoSchema,
  paginaSchema,
  personaSchema,
  pessoaSchema,
  principioSchema,
  temaSchema,
  termoSchema,
  tiposDeItem,
  usoSchema,
} from './schemas/index.ts';

export type Item = z.infer<typeof itemSchema>;
export type Pessoa = z.infer<typeof pessoaSchema>;
export type Instituicao = z.infer<typeof instituicaoSchema>;
export type Tema = z.infer<typeof temaSchema>;
export type Link = z.infer<typeof linkSchema>;
export type Midia = z.infer<typeof midiaSchema>;
export type Idioma = z.infer<typeof idiomaSchema>;
export type TipoDeItem = (typeof tiposDeItem)[number];
export type FormatoDeItem = (typeof formatosDeItem)[number];
export type Caso = z.infer<typeof casoSchema>;
export type Pagina = z.infer<typeof paginaSchema>;
export type Persona = z.infer<typeof personaSchema>;
export type Principio = z.infer<typeof principioSchema>;
export type NumeroDeContexto = z.infer<typeof numeroDeContextoSchema>;
export type Marco = z.infer<typeof marcoSchema>;
export type Termo = z.infer<typeof termoSchema>;
export type ArquivoDeMidia = z.infer<typeof arquivoDeMidiaSchema>;
export type Uso = z.infer<typeof usoSchema>;

/** O acervo de pesquisa (as quatro coleções originais). */
export interface Acervo {
  itens: Item[];
  pessoas: Pessoa[];
  instituicoes: Instituicao[];
  temas: Tema[];
}

export type Colecao = keyof Acervo;

/** Tudo o que é compartilhado entre as versões do site. */
export interface Conteudo extends Acervo {
  casos: Caso[];
  paginas: Pagina[];
  principios: Principio[];
  personas: Persona[];
  numeros: NumeroDeContexto[];
  marcos: Marco[];
  glossario: Termo[];
  midia: ArquivoDeMidia[];
  usos: Uso[];
}

export type ColecaoDeConteudo = keyof Conteudo;
