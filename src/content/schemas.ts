/**
 * Schemas dos textos próprios do site (content/versoes/v4-papel-3).
 */
import { z } from '@aied/content';

const texto = z.string().min(1);
const meta = z.strictObject({ titulo: texto, descricao: texto.optional() });

const comum = z.strictObject({
  base: z.strictObject({
    pularParaConteudo: texto,
    tituloDaInicio: texto,
    tituloDaPagina: texto,
    progressoDeLeitura: texto,
  }),
  cabecalho: z.strictObject({ paginaInicial: texto, menuPrincipal: texto, abrirMenu: texto }),
  rodape: z.strictObject({
    navegacao: texto,
    navegar: texto,
    contato: texto,
    faleConosco: texto,
    estaPagina: texto,
    pesoAntes: texto,
    pesoMarcador: texto,
    pesoDepois: texto,
    pesoUnidade: texto,
    offlineInicial: texto,
    offlineConectado: texto,
    offlineSemRede: texto,
  }),
  contato: z.strictObject({
    rotulo: texto,
    titulo: texto,
    texto,
    horaLocal: texto,
    expedienteAberto: texto,
    expedienteFechado: texto,
    rascunho: texto,
    nome: texto,
    instituicao: texto,
    mensagem: texto,
    enviar: texto,
    enviado: texto,
    aviso: texto,
  }),
});

const erro404 = z.strictObject({
  meta,
  anotacao: texto,
  titulo: texto,
  texto,
  botaoInicio: texto,
  botaoSecundario: texto,
});

const contato = z.strictObject({ meta });

/** Nome de cada arquivo utilizado em content/versoes/v4-papel-3/ e seu schema. */
export const schemasDaFolha = {
  comum,
  erro404,
  contato,
} as const;

export type TextosDaFolha = {
  [K in keyof typeof schemasDaFolha]: z.output<(typeof schemasDaFolha)[K]>;
};
