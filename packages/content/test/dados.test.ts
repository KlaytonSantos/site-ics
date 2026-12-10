import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  colecoes,
  criarFonteLocal,
  schemasGlobais,
  todasAsColecoes,
  validarRelacoesDeConteudo,
  type Acervo,
  type Conteudo,
} from '../src/index.ts';

const fonte = criarFonteLocal();

test('toda coleção em content/ cumpre o schema', async () => {
  for (const colecao of todasAsColecoes) {
    const lista = await fonte.carregar(colecao);
    // páginas de texto livre começam vazias: são acrescentadas por quem edita
    if (colecao !== 'paginas') assert.ok(lista.length > 0, `${colecao} vazia`);
  }
});

test('ids são únicos e toda relação aponta para algo que existe', async () => {
  const conteudo = Object.fromEntries(
    await Promise.all(todasAsColecoes.map(async (c) => [c, await fonte.carregar(c)])),
  ) as unknown as Conteudo;
  for (const colecao of todasAsColecoes) {
    const ids = conteudo[colecao].map((x) => x.id);
    assert.equal(new Set(ids).size, ids.length, `${colecao}: id repetido`);
  }
  assert.deepEqual(validarRelacoesDeConteudo(conteudo), []);
});

test('as quatro coleções do acervo continuam disponíveis (API usada pelas versões antigas)', async () => {
  assert.deepEqual([...colecoes].sort(), ['instituicoes', 'itens', 'pessoas', 'temas']);
  const acervo = Object.fromEntries(
    await Promise.all(colecoes.map(async (c) => [c, await fonte.carregar(c)])),
  ) as unknown as Acervo;
  assert.equal(acervo.itens.length, 100);
});

test('os quatro tipos de item estão representados', async () => {
  const tipos = new Set((await fonte.carregar('itens')).map((i) => i.tipo));
  assert.deepEqual([...tipos].sort(), ['apresentacao', 'projeto', 'publicacao', 'relatorio']);
});

test('textos globais cumprem os schemas', async () => {
  const globais = await fonte.carregarDocumentos('global', schemasGlobais);
  assert.equal(globais.site.nome, 'AIED Unplugged');
  assert.equal(globais.rotulos.meses.length, 12);
});

test('o corpo do caso vira contexto, passos e resultado', async () => {
  const casos = await fonte.carregar('casos');
  const cameta = casos.find((c) => c.slug === 'cameta');
  assert.ok(cameta);
  assert.equal(cameta.contexto.length, 2);
  assert.equal(cameta.feito.length, 3);
  assert.ok(cameta.resultado.startsWith('A rede passou'));
});
