/** Mantém só o que está publicado. Rascunhos ficam para uma futura pré-visualização. */
export function somentePublicados<T extends { status: string }>(lista: T[]): T[] {
  return lista.filter((x) => x.status === 'publicado');
}
