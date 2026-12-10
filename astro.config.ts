import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');
// O pacote de conteúdo lê CONTENT_* de process.env durante o build (src/content.config.ts).
for (const chave of ['CONTENT_SOURCE', 'CONTENT_API_URL', 'CONTENT_API_TOKEN']) {
  process.env[chave] ??= env[chave];
}

export default defineConfig({
  output: 'static',
  // Para publicar numa subpasta, defina BASE_PATH (ex.: /papel-3); por padrão o site fica na raiz.
  base: env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
  server: { port: 4321 },
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@aied/content': fileURLToPath(new URL('./packages/content/src/index.ts', import.meta.url)),
      },
    },
  },
});
