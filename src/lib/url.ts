const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/**
 * Caminho interno respeitando a base da versão (/ por padrão; BASE_PATH para subpasta).
 */
export function rota(caminho = ''): string {
  return base + caminho.replace(/^\/+/, '');
}
