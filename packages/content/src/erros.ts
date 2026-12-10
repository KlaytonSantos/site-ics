import { z } from 'zod';

/** Erro de conteúdo: a mensagem é escrita para quem edita os textos, em português. */
export class ErroDeConteudo extends Error {
  override name = 'ErroDeConteudo';
}

const tiposEmPortugues: Record<string, string> = {
  string: 'texto',
  number: 'número',
  boolean: 'verdadeiro ou falso (true/false)',
  array: 'uma lista',
  object: 'um bloco de campos',
  null: 'vazio (null)',
};

function tipoDe(valor: unknown): string {
  if (valor === null) return 'vazio';
  if (Array.isArray(valor)) return 'uma lista';
  switch (typeof valor) {
    case 'string':
      return 'texto';
    case 'number':
      return 'número';
    case 'boolean':
      return 'verdadeiro ou falso';
    case 'object':
      return 'um bloco de campos';
    default:
      return typeof valor;
  }
}

function caminhoDoCampo(caminho: PropertyKey[]): string {
  return caminho.map(String).join('.') || '(arquivo inteiro)';
}

function descreverProblema(p: z.core.$ZodIssue & { input?: unknown }): string {
  switch (p.code) {
    case 'invalid_type': {
      if (p.input === undefined) return 'este campo é obrigatório e está faltando.';
      const esperado = tiposEmPortugues[p.expected] ?? p.expected;
      return `deveria ser ${esperado}, mas está como ${tipoDe(p.input)}.`;
    }
    case 'invalid_value': {
      const aceitos = p.values.map((v) => JSON.stringify(v)).join(', ');
      return `o valor ${JSON.stringify(p.input)} não é aceito. Valores aceitos: ${aceitos}.`;
    }
    case 'unrecognized_keys':
      return `campo(s) que não existem neste tipo de conteúdo: ${p.keys.join(', ')}. Confira a grafia do nome.`;
    case 'too_small':
      if (p.origin === 'string') return 'não pode ficar vazio.';
      if (p.origin === 'array') return `precisa ter pelo menos ${String(p.minimum)} item(ns).`;
      return `o valor é pequeno demais (mínimo ${String(p.minimum)}).`;
    case 'too_big':
      return `o valor é grande demais (máximo ${String(p.maximum)}).`;
    default:
      return `${p.message}.`.replace(/\.\.$/, '.');
  }
}

/** Monta a mensagem de um erro de validação, dizendo qual arquivo e qual campo. */
export function mensagemDeValidacao(arquivo: string, erro: z.ZodError): string {
  const linhas = erro.issues.map(
    (p) => `  • campo "${caminhoDoCampo(p.path)}": ${descreverProblema(p)}`,
  );
  return [
    `Erro no conteúdo do arquivo ${arquivo}`,
    ...linhas,
    'Abra o arquivo, corrija o campo indicado e salve. Veja docs/guia-de-edicao.md.',
  ].join('\n');
}

/** Valida um dado e, se falhar, lança um erro em português que cita o arquivo. */
export function validarComArquivo<S extends z.ZodType>(
  arquivo: string,
  schema: S,
  dados: unknown,
): z.output<S> {
  const resultado = schema.safeParse(dados, { reportInput: true });
  if (!resultado.success) throw new ErroDeConteudo(mensagemDeValidacao(arquivo, resultado.error));
  return resultado.data;
}

/** Torna o schema rígido: campos escritos com nome errado viram erro em vez de serem ignorados. */
export function estrito<S extends z.ZodType>(schema: S): z.ZodType<z.output<S>> {
  return (schema instanceof z.ZodObject ? schema.strict() : schema) as z.ZodType<z.output<S>>;
}
