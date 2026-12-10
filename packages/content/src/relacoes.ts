import type { Acervo, Conteudo } from './types.ts';

/** Confere se toda relação por id aponta para uma entidade que existe. Devolve a lista de erros. */
export function validarRelacoes(acervo: Acervo): string[] {
  const erros: string[] = [];
  const ids = {
    itens: new Set(acervo.itens.map((x) => x.id)),
    pessoas: new Set(acervo.pessoas.map((x) => x.id)),
    instituicoes: new Set(acervo.instituicoes.map((x) => x.id)),
    temas: new Set(acervo.temas.map((x) => x.id)),
  };
  const conferir = (origem: string, alvo: keyof typeof ids, id: string | null) => {
    if (id !== null && !ids[alvo].has(id)) erros.push(`${origem} → ${alvo}/${id} não existe`);
  };

  for (const item of acervo.itens) {
    const origem = `itens/${item.id}`;
    item.autores.forEach((id) => conferir(origem, 'pessoas', id));
    item.instituicoes.forEach((id) => conferir(origem, 'instituicoes', id));
    item.temas.forEach((id) => conferir(origem, 'temas', id));
    item.relacionados.forEach((id) => conferir(origem, 'itens', id));
  }
  for (const pessoa of acervo.pessoas) {
    conferir(`pessoas/${pessoa.id}`, 'instituicoes', pessoa.instituicao);
  }

  for (const [colecao, lista] of Object.entries(acervo) as [keyof Acervo, { slug?: string }[]][]) {
    const vistos = new Set<string>();
    for (const { slug } of lista) {
      if (slug === undefined) continue;
      if (vistos.has(slug)) erros.push(`${colecao}: slug repetido "${slug}"`);
      vistos.add(slug);
    }
  }
  return erros;
}

/**
 * Relações das coleções novas: casos → temas e mídia; telas de casos → mídia; aplicações → princípios,
 * casos e mídia; dores das personas → princípios. `usos` é opcional para as versões que não o leem.
 */
export function validarRelacoesDeConteudo(
  c: Omit<Conteudo, 'usos'> & Partial<Pick<Conteudo, 'usos'>>,
): string[] {
  const erros = validarRelacoes(c);
  const temas = new Set(c.temas.map((x) => x.id));
  const midia = new Set(c.midia.map((x) => x.id));
  const principios = new Set(c.principios.map((x) => x.id));
  const casos = new Set(c.casos.map((x) => x.id));
  for (const uso of c.usos ?? []) {
    const origem = `usos/${uso.slug}`;
    uso.principios.forEach(
      (p) => !principios.has(p) && erros.push(`${origem} → principios/${p} não existe`),
    );
    if (uso.caso !== null && !casos.has(uso.caso)) {
      erros.push(`${origem} → casos/${uso.caso} não existe`);
    }
    if (uso.foto !== null && !midia.has(uso.foto)) {
      erros.push(`${origem} → midia/${uso.foto} não existe`);
    }
  }
  for (const persona of c.personas) {
    for (const dor of persona.dores) {
      if (!principios.has(dor.principio)) {
        erros.push(`personas/${persona.slug} → principios/${dor.principio} não existe`);
      }
    }
  }
  for (const caso of c.casos) {
    const origem = `casos/${caso.slug}`;
    caso.temas.forEach((t) => !temas.has(t) && erros.push(`${origem} → temas/${t} não existe`));
    if (!midia.has(caso.foto)) erros.push(`${origem} → midia/${caso.foto} não existe`);
    if (caso.visual.tipo === 'telas') {
      caso.visual.telas.forEach(
        (m) => !midia.has(m) && erros.push(`${origem} → midia/${m} não existe`),
      );
    }
  }
  return erros;
}
