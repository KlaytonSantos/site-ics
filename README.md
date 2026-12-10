
# AIED Unplugged, Papel 3.0

Site da versão **Papel 3.0** do AIED Unplugged: uma página visual e informativa sobre o que é a abordagem, quem pesquisa, casos reais, acervo e contato. É um projeto Astro único e independente: não depende do comparador, do monorepo nem das outras versões.

## Requisitos

- Node 24 ou mais novo
- pnpm

## Como usar

```bash
pnpm install     # instala as dependências
pnpm dev         # servidor de desenvolvimento em http://localhost:4321/
pnpm build       # gera o site estático em dist/
pnpm preview     # serve o dist/ gerado
pnpm check       # verificação de tipos
```

Para publicar em uma subpasta em vez da raiz, defina `BASE_PATH` (por exemplo `BASE_PATH=/papel-3 pnpm build`).

## Onde editar os textos

Todo texto fica em `content/`, separado do código, e é validado a cada build (um erro aponta o arquivo e o campo).

- `content/versoes/v4-papel-3/`: a narrativa própria desta versão (início, casos, pessoas, acervo, sobre, contato, rótulos).
- `content/global/`: nome do site, menu, rodapé e rótulos gerais.
- `content/casos`, `pessoas`, `instituicoes`, `itens`, `usos`, `personas`, `midia` etc.: os dados do acervo.

Veja `docs/guia-de-edicao.md` para o passo a passo e `NOTAS.md` para as decisões de design desta versão. As imagens ficam em `public/img/`; o código, em `src/`; o modelo de dados e a validação, em `packages/content/`.

## Atenção antes de publicar

Os dados de pessoas, instituições e acervo são **de teste** (fictícios). Os créditos e as permissões de uso de várias fotos ainda precisam ser confirmados (veja `content/midia/`). Não publique antes dessa conferência.
