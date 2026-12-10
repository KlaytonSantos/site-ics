import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { criarFonteLocal, ErroDeConteudo } from '../src/index.ts';

/** Cria uma pasta content/ temporária e roda o teste apontando CONTENT_DIR para ela. */
async function comConteudo(arquivos: Record<string, string>, teste: () => Promise<void>) {
  const raiz = mkdtempSync(join(tmpdir(), 'aied-content-'));
  for (const [caminho, texto] of Object.entries(arquivos)) {
    const destino = join(raiz, caminho);
    mkdirSync(join(destino, '..'), { recursive: true });
    writeFileSync(destino, texto);
  }
  const antes = process.env.CONTENT_DIR;
  process.env.CONTENT_DIR = raiz;
  try {
    await teste();
  } finally {
    if (antes === undefined) delete process.env.CONTENT_DIR;
    else process.env.CONTENT_DIR = antes;
    rmSync(raiz, { recursive: true, force: true });
  }
}

const tema = (extra = '') =>
  `id: t1\nstatus: publicado\natualizadoEm: 2026-11-07\nnome: Tema um\n${extra}`;

test('campo faltando: a mensagem diz o arquivo e o campo, em português', async () => {
  await comConteudo(
    { 'temas/um.yaml': 'id: t1\nstatus: publicado\natualizadoEm: 2026-11-07\n' },
    async () => {
      await assert.rejects(
        () => criarFonteLocal().carregar('temas'),
        (e: Error) => {
          assert.ok(e instanceof ErroDeConteudo);
          assert.match(e.message, /content\/temas\/um\.yaml/);
          assert.match(e.message, /campo "nome": este campo é obrigatório e está faltando/);
          return true;
        },
      );
    },
  );
});

test('formato errado e nome de campo desconhecido são apontados', async () => {
  await comConteudo({ 'temas/um.yaml': tema('descricao: [um, dois]\nnomee: x\n') }, async () => {
    await assert.rejects(
      () => criarFonteLocal().carregar('temas'),
      (e: Error) => {
        assert.match(e.message, /campo "descricao": deveria ser texto, mas está como uma lista/);
        assert.match(e.message, /nomee/);
        return true;
      },
    );
  });
});

test('YAML mal escrito: indica o arquivo e a linha', async () => {
  await comConteudo({ 'temas/um.yaml': 'id: t1\nnome: "sem fechar\n' }, async () => {
    await assert.rejects(
      () => criarFonteLocal().carregar('temas'),
      (e: Error) => {
        assert.match(e.message, /content\/temas\/um\.yaml, linha \d+/);
        return true;
      },
    );
  });
});

test('slug repetido é recusado', async () => {
  await comConteudo(
    {
      'temas/um.yaml': tema(),
      'temas/dois.yaml':
        tema().replace('id: t1', 'id: t2').replace('Tema um', 'Tema dois') + 'slug: um\n',
    },
    async () => {
      await assert.rejects(() => criarFonteLocal().carregar('temas'), /repetido/);
    },
  );
});

test('idioma: usa a tradução quando existe e o pt-BR quando não existe', async () => {
  await comConteudo(
    {
      'temas/um.yaml': tema(),
      'temas/um.en.yaml': tema().replace('Tema um', 'Theme one'),
      'temas/dois.yaml': tema().replace('id: t1', 'id: t2').replace('Tema um', 'Tema dois'),
    },
    async () => {
      const fonte = criarFonteLocal();
      const pt = await fonte.carregar('temas');
      assert.deepEqual(
        pt.map((t) => t.nome),
        ['Tema dois', 'Tema um'],
      );
      const en = await fonte.carregar('temas', { idioma: 'en' });
      assert.deepEqual(
        en.map((t) => t.nome),
        ['Tema dois', 'Theme one'],
      );
    },
  );
});

test('tradução sem o original em português é recusada', async () => {
  await comConteudo({ 'temas/um.en.yaml': tema() }, async () => {
    await assert.rejects(
      () => criarFonteLocal().carregar('temas'),
      /falta o arquivo original em português/,
    );
  });
});

test('caso sem a seção "Resultado" no corpo é recusado com mensagem clara', async () => {
  const frontmatter = `---\nid: c\nordem: 1\nstatus: publicado\natualizadoEm: 2026-11-07\ntitulo: T\nresumo: R\nlugar: L\npaises: [BR]\nperiodo: P\nfoto: f\ndestaque: {valor: 1, rotulo: x}\nnumeros: [{valor: 1, rotulo: x}]\nvisual: {tipo: contadores}\nfonte: F\n---\n`;
  await comConteudo(
    { 'casos/c.md': `${frontmatter}\n## Contexto\n\nTexto.\n\n## O que foi feito\n\n1. Passo.\n` },
    async () => {
      await assert.rejects(
        () => criarFonteLocal().carregar('casos'),
        /falta a seção "## Resultado"/,
      );
    },
  );
});
