/**
 * Texto simples para HTML: **destaque** e [texto](/caminho).
 */
import { rota } from './url';

export type EstiloDeDestaque = 'marca' | 'negrito' | 'numero' | 'branco';

const estilos: Record<EstiloDeDestaque, [string, string]> = {
  marca: ['<span class="marca">', '</span>'],
  negrito: ['<strong>', '</strong>'],
  numero: ['<strong class="font-tech text-base">', '</strong>'],
  branco: ['<strong class="text-white">', '</strong>'],
};

const CLASSE_LINK = 'font-semibold text-deep underline underline-offset-4';

function escaparHtml(texto: string): string {
  return texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function rico(texto: string, destaque: EstiloDeDestaque = 'marca'): string {
  const [abre, fecha] = estilos[destaque];
  return escaparHtml(texto)
    .replace(
      /\[([^\]]+)\]\((\/[^)\s]*)\)/g,
      (_, rotulo: string, caminho: string) =>
        `<a href="${rota(caminho)}" class="${CLASSE_LINK}">${rotulo}</a>`,
    )
    .replace(/\*\*(.+?)\*\*/g, (_, t: string) => `${abre}${t}${fecha}`);
}
