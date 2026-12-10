# Guia de edição dos textos

Para quem cuida do conteúdo do site. Você não precisa saber programar: todo texto que aparece no site está em arquivos dentro da pasta `content/`, e basta abrir o arquivo, mudar o texto e salvar.

Este guia vale para o site **Papel 3.0** desta pasta. A narrativa própria dele fica em `content/versoes/v4-papel-3/`. A tabela "Onde está o texto de cada seção" foi escrita para a versão Papel 3.0: use-a como mapa geral e, para achar um texto, procure uma palavra dele em `content/`.

## Como funciona, em uma frase

O site só **mostra** o que está em `content/`. Cores, desenhos e o jeito de organizar a página ficam no código; as palavras, os números e as imagens (com texto alternativo e crédito) ficam na pasta de conteúdo.

## O que há dentro de `content/`

| Pasta | O que guarda | Um arquivo é... |
|---|---|---|
| `global/` | Nome do site, e-mail, endereço, menu, rodapé, nomes dos tipos de trabalho e meses | um assunto (`site.yaml`, `navegacao.yaml`, `rodape.yaml`, `rotulos.yaml`) |
| `versoes/v4-papel-3/` | A narrativa **própria da Papel 3.0**: títulos, chamadas e textos de cada página | uma página (`inicio.yaml`, `sobre.yaml`...) |
| `casos/` | Os casos reais (Cametá, redação no papel...) | um caso (`.md`) |
| `pessoas/` | Quem pesquisa | uma pessoa (`.md`) |
| `instituicoes/` | Universidades e institutos | uma instituição (`.yaml`) |
| `itens/` | O acervo: publicações, apresentações, projetos e relatórios | um trabalho (`.md`) |
| `temas/` | Os temas de pesquisa usados como filtro | um tema (`.yaml`) |
| `principios/` | As cinco condições de projeto (Conformity, Disconnect...) | uma condição (`.yaml`) |
| `personas/` | Retratos compostos (Raimunda e outros), com o dia de aula e as dores, cada dor ligada a um princípio | uma persona (`.yaml`) |
| `usos/` | As aplicações da abordagem (correção no papel, tutor de matemática...): países, quem usa, a cadeia e os princípios | uma aplicação (`.md`) |
| `numeros/` | Números de contexto (44% das escolas, 29 alunos por computador...) | um número (`.yaml`) |
| `marcos/` | A linha do tempo da página Sobre | um marco (`.yaml`) |
| `glossario/` | As palavras do glossário | um termo (`.yaml`) |
| `paginas/` | Páginas novas, de texto livre | uma página (`.md`) |
| `midia/` | Informações de cada imagem: texto alternativo, crédito, permissão de uso | uma imagem (`.yaml`) |

**Por que assim?** O que é fato e vale para o projeto inteiro (um caso, uma pessoa) existe **uma vez só** e é usado por todas as versões do site. O que é contar a história de um jeito (o título da página inicial, a chamada de cada seção) é de cada versão e fica em `versoes/<nome-da-versão>/`. Assim, corrigir o nome de uma pessoa corrige em todo lugar, e cada versão pode ter a sua voz.

Dois tipos de arquivo:

- **`.yaml`**: campos curtos, no formato `nome-do-campo: texto`.
- **`.md`** (Markdown): um cabeçalho com campos curtos entre duas linhas `---`, e depois o texto longo, escrito normalmente.

## Editar um texto que já existe

1. Descubra em qual arquivo ele está (veja a tabela [Onde está o texto de cada seção da Papel 3.0](#onde-está-o-texto-de-cada-seção-da-folha)). Dica: procure uma palavra do texto em todos os arquivos de `content/` com a busca do seu editor.
2. Abra o arquivo (qualquer editor de texto serve; o ideal é o VS Code).
3. Mude **só o que vem depois dos dois-pontos**. Não apague o nome do campo, nem os dois-pontos.
4. Salve. Veja o resultado (seção [Ver o resultado](#ver-o-resultado)).

Exemplo, em `content/versoes/v4-papel-3/inicio.yaml`:

```yaml
abertura:
  selo: IA na educação · baixa conectividade
  titulo: Inteligência artificial para a escola onde **a internet não chega**.
```

Para trocar o título, mude só a frase depois de `titulo:`.

### Regras de escrita (leia uma vez)

1. **Recuo com espaços.** O espaço no começo da linha mostra a qual grupo o campo pertence. Nunca use a tecla Tab; use espaços e mantenha o mesmo recuo dos campos vizinhos.
2. **Dois-pontos e aspas.** Se o seu texto tiver dois-pontos (`:`), aspas ou começar com `{`, `[`, `*`, `&` ou `-`, coloque o texto inteiro entre aspas duplas: `titulo: "Atenção: novo prazo"`. Se o texto tiver aspas duplas por dentro, use o formato de bloco abaixo.
3. **Texto longo ou com muitos sinais:** use o formato de bloco. Escreva `>-` depois do campo e o texto na linha seguinte, com recuo:

   ```yaml
   texto: >-
     Aqui vai o texto, com "aspas", dois-pontos: e o que mais precisar.
     Pode quebrar a linha: o site junta tudo num parágrafo só.
   ```

4. **Lista de itens** começa cada item com um hífen:

   ```yaml
   paragrafos:
     - Primeiro parágrafo.
     - Segundo parágrafo.
   ```

5. **Números** (valor, ordem, idade) não levam aspas nem letras. Datas são `AAAA-MM-DD`, por exemplo `2026-11-07`.
6. **Textos com `{algo}`.** Algumas frases têm valores que o site preenche sozinho, como `{n} casos` ou `{pessoas} pessoas em {paises} países`. Mude as palavras ao redor, mas **não apague nem mude o que está entre chaves**.
7. **Comentários.** Linhas que começam com `#` são notas para você; o site as ignora.

### Destaque e links dentro de um texto

Você nunca escreve HTML. Há duas marcas:

| Para fazer | Escreva | O que o site faz |
|---|---|---|
| Destacar uma palavra ou frase | `**assim**` | Aplica o destaque da versão (na Papel 3.0, o marca-texto nos títulos e o negrito nos números) |
| Ligar a outra página do site | `[Pessoas](/pessoas)` | Cria o link, respeitando o endereço onde o site está publicado |
| Ligar a outro site (só nas páginas novas) | `[texto](https://exemplo.org)` | Cria o link |

Exemplo: `O que a IA pode fazer **hoje**, numa escola sem internet?`

## Onde está o texto de cada seção da Papel 3.0

Os arquivos `versoes/v4-papel-3/*.yaml` estão em `content/versoes/v4-papel-3/`.

| Seção do site | O que muda lá | Arquivo |
|---|---|---|
| **Todas as páginas**: nome do site, e-mail, endereço, fuso do contato | Nome, descrição, e-mail, endereço | `global/site.yaml` |
| **Menu** (cabeçalho, menu do celular, rodapé) e botão "Fale conosco" | Nomes dos itens do menu | `global/navegacao.yaml` |
| **Cabeçalho**: textos para leitores de tela; título da aba do navegador; "Pular para o conteúdo" | Rótulos técnicos | `versoes/v4-papel-3/comum.yaml` (`cabecalho`, `base`) |
| **Rodapé**: frase do projeto, "Uma iniciativa de", créditos, direitos | Textos do rodapé | `global/rodape.yaml` |
| **Rodapé**: "Navegar", "Contato", "Esta página", avisos de leitura offline | Rótulos do rodapé | `versoes/v4-papel-3/comum.yaml` (`rodape`) |
| **Início, abertura** (selo, título, texto, botões, legendas da foto) | Textos de abertura e rótulos dos quatro números | `versoes/v4-papel-3/inicio.yaml` (`abertura`) |
| **Início, O problema** (título, texto, legenda e fonte do mapa, foto da sala) | Textos da seção | `versoes/v4-papel-3/inicio.yaml` (`lacuna`) |
| **Início, os três números** (44%, 29, ~100) | Valor, texto e fonte | `numeros/*.yaml` |
| **Início, Para quem** (título e texto) | Textos da seção e dos botões "Hoje / Com AIED Unplugged" | `versoes/v4-papel-3/inicio.yaml` (`persona`) |
| **Início, a ficha e o dia da Raimunda** | Idade, ficha, citação, cada momento do dia | `personas/raimunda.yaml` |
| **Início, O que é: Papel, foto, IA, papel** | Título, texto, os quatro passos, a folha de caderno | `versoes/v4-papel-3/inicio.yaml` (`comoFunciona`) |
| **Início, "Desenhado para as condições reais"** | Forma curta de cada condição | `principios/*.yaml` (campo `resumo`) |
| **Início, Casos reais** | Títulos, legendas e botões da seção | `versoes/v4-papel-3/inicio.yaml` (`casos`) |
| **Início, Quem pesquisa** | Título, texto, cartões "Todas as pessoas" e "Acervo" | `versoes/v4-papel-3/inicio.yaml` (`rede`) |
| **Fale conosco** (na Início e na página de contato): textos, assuntos, formulário, mensagens de expediente | Todos os textos do bloco | `versoes/v4-papel-3/comum.yaml` (`contato`) |
| **Fale conosco, página**: título da aba e descrição | Meta | `versoes/v4-papel-3/contato.yaml` |
| **Casos, lista**: título, texto, mapa | Textos da página | `versoes/v4-papel-3/casos.yaml` |
| **Casos, cada caso**: título, números, contexto, o que foi feito, resultado, fonte, gráfico | Tudo do caso | `casos/<nome>.md` |
| **Casos, rótulos da página de um caso** ("Contexto", "Resultado", "Próximo caso"...) | Rótulos | `versoes/v4-papel-3/casos.yaml` (`detalhe`) |
| **Pessoas, lista**: título, texto, filtros, "Instituições" | Textos da página | `versoes/v4-papel-3/pessoas.yaml` |
| **Pessoas, cada pessoa**: nome, papel, áreas, biografia, links | Dados da pessoa | `pessoas/<nome>.md` |
| **Instituições** | Nome, cidade, país, site | `instituicoes/<nome>.yaml` |
| **Pessoas, rótulos da página de uma pessoa** ("Escreve com", "Trabalhos"...) | Rótulos | `versoes/v4-papel-3/pessoas.yaml` (`detalhe`) |
| **Acervo, lista**: título, texto, filtros | Textos da página | `versoes/v4-papel-3/acervo.yaml` |
| **Acervo, cada trabalho**: título, resumo, autores, temas, links | Dados do trabalho | `itens/<nome>.md` |
| **Acervo, rótulos** ("Artigo", "Em andamento", nomes dos meses, continentes) | Rótulos | `global/rotulos.yaml` |
| **Acervo, rótulos da página de um trabalho** ("Como citar", "Resumo"...) e palavras da referência ("DOI:") | Rótulos | `versoes/v4-papel-3/acervo.yaml` (`detalhe`), `versoes/v4-papel-3/comum.yaml` (`citacao`) |
| **Temas** (filtro do acervo) | Nome e descrição | `temas/<nome>.yaml` |
| **Sobre**: abertura, gráfico do salto, títulos das seções, "Quem faz" | Textos da página | `versoes/v4-papel-3/sobre.yaml` |
| **Sobre, linha do tempo** | Ano, título e texto de cada marco | `marcos/*.yaml` |
| **Sobre, as cinco condições de projeto** | Termo, título e texto | `principios/*.yaml` |
| **Sobre, glossário** | Termo e definição | `glossario/*.yaml` |
| **Página "não encontrada"** (404) | Textos | `versoes/v4-papel-3/erro404.yaml` |
| **Descrição de cada imagem** (texto alternativo), crédito e permissão | Informações da imagem | `midia/<nome>.yaml` |
| **Legendas de mapas e frases escritas à mão sobre as fotos** | Textos curtos | no arquivo da página que mostra a foto (`inicio.yaml`, `casos/*.md`) |

## Acrescentar coisas novas

Regra geral: **copie um arquivo parecido, mude o nome do arquivo e os campos**. O nome do arquivo (sem a extensão) vira o endereço: `casos/novo-caso.md` aparece em `/casos/novo-caso`. Use só letras minúsculas sem acento, números e hífens.

Todo conteúdo tem `status`:

- `publicado`: aparece no site.
- `rascunho`: fica guardado, mas **não aparece**. Use enquanto escreve.

E tem `atualizadoEm`: a data da última mudança, no formato `AAAA-MM-DD`.

### Um caso

1. Copie `content/casos/cameta.md` para `content/casos/<nome-do-caso>.md`.
2. No cabeçalho (entre os `---`), mude `id`, `slug` (igual ao nome do arquivo), `ordem` (posição na lista: 1 aparece primeiro), `titulo`, `resumo`, `lugar`, `paises` (códigos de duas letras: `BR`, `CO`), `periodo`, `destaque`, `numeros`, `temas` (nomes de arquivos em `content/temas/`) e `fonte`.
3. `foto`: o nome de uma imagem cadastrada em `content/midia/` (veja [Uma imagem](#uma-imagem)).
4. `visual`: o gráfico do caso. `tipo: contadores` mostra os `numeros` do caso e não precisa de mais nada. Os outros tipos (`waffle`, `grafico-escrita`, `telas`, `barras`, `mapa`) têm campos próprios; copie de um caso que já usa o tipo.
5. Depois dos `---`, escreva as três seções, **com estes títulos exatos**:

   ```markdown
   ## Contexto

   Um parágrafo. Linha em branco para começar outro.

   ## O que foi feito

   1. Primeiro passo.
   2. Segundo passo.

   ## Resultado

   Um parágrafo com o resultado.
   ```

### Uma pessoa

1. Copie `content/pessoas/heitor-ramos.md` para `content/pessoas/<nome-sobrenome>.md`.
2. Mude `id` (um nome único, como `p41`), `slug` (igual ao nome do arquivo), `nome`, `papel`, `instituicao` (o `id` de uma instituição de `content/instituicoes/`), `pais` e `areas`.
3. A biografia é o texto depois dos `---` (pode ficar vazio). `links` aceita `orcid`, `lattes` e `site`.

### Uma instituição

Copie qualquer arquivo de `content/instituicoes/`, mude `id`, `slug`, `nome`, `pais`, `cidade`, `sigla` e `site`. Se o país ainda não está em `global/rotulos.yaml` (seção `continentes`), acrescente-o ali.

### Um trabalho do acervo

Copie um arquivo de `content/itens/`. O resumo é o texto depois dos `---`. `autores` lista os `id` das pessoas; `temas`, os nomes dos arquivos de `content/temas/`; `tipo` é `publicacao`, `apresentacao`, `projeto` ou `relatorio`.

### Uma página nova

1. Copie `content/paginas/_modelo.md` para `content/paginas/<nome-da-pagina>.md` (sem o `_`).
2. Preencha `id` (igual ao nome), `status: publicado`, `atualizadoEm`, `titulo` e `descricao`.
3. Escreva o texto depois dos `---`: parágrafos, `## Subtítulo`, listas com hífen, `**destaque**` e links.
4. A página aparece em `/<nome-da-pagina>`. Para pô-la no menu, acrescente um item em `global/navegacao.yaml` com `secao` e `caminho` iguais ao nome da página.

Não use como nome: `casos`, `pessoas`, `acervo`, `sobre`, `contato`, `404`.

### Uma imagem

1. Coloque o arquivo da imagem na pasta pública da versão (na Papel 3.0, `public/img/`).
2. Crie `content/midia/<nome>.yaml` copiando outro. Preencha `arquivo` (caminho a partir de `public/`), `alt`, `credito`, `permissao`, `largura` e `altura`.
3. **`alt`** descreve a imagem para quem não a vê, em uma frase. Se a imagem for só enfeite, escreva `alt: ""` e `decorativa: true`.
4. **`permissao`** é uma destas: `confirmada`, `a-confirmar`, `dominio-publico`, `licenca-aberta`, `nao-se-aplica`. Na dúvida, `a-confirmar`, e use `nota` para dizer o que falta.

## Se você errar um campo

O site confere todos os arquivos quando é montado. Se algo estiver errado, **ele não é publicado quebrado**: a montagem para e mostra uma mensagem em português dizendo **qual arquivo** e **qual campo**. Você corrige, salva e tenta de novo.

Exemplos reais:

| O que aconteceu | A mensagem diz |
|---|---|
| Apagou uma linha obrigatória | `Erro no conteúdo do arquivo content/versoes/v4-papel-3/inicio.yaml` / `campo "abertura.botaoCasos": este campo é obrigatório e está faltando.` |
| Escreveu letras onde vai número | `Erro no conteúdo do arquivo content/numeros/escolas-com-internet-adequada.yaml` / `campo "valor": deveria ser número, mas está como texto.` |
| Escreveu um valor que não existe na lista | `campo "tipo": o valor "livro" não é aceito. Valores aceitos: "publicacao", "apresentacao", "projeto", "relatorio".` |
| Errou o nome de um campo | `campo(s) que não existem neste tipo de conteúdo: nomee. Confira a grafia do nome.` |
| Esqueceu de fechar aspas, usou Tab ou deixou o recuo errado | `Erro de escrita no arquivo content/temas/um.yaml, linha 2: falta fechar aspas, colchete ou chave.` |
| Escreveu o nome de um tema, pessoa ou imagem que não existe | `casos/cameta → temas/educacao-rural não existe` |
| Esqueceu uma das seções de um caso | `falta a seção "## Resultado" no texto do caso (ou ela está vazia).` |
| Dois arquivos com o mesmo `id` ou `slug` | `slug "cameta" repetido em content/casos/a.md e content/casos/b.md. Cada um precisa ser único.` |
| Um texto usa `{algo}` que não existe | `Um texto usa {anno}, mas esse valor não existe aqui. Valores aceitos: {ano}, {site}.` |
| Esqueceu o texto alternativo de uma imagem | `campo "alt": toda imagem precisa de texto alternativo (alt); se for só enfeite, marque decorativa: true` |

O que o site **não** consegue conferir é se o texto está bom. Releia antes de publicar.

## Ver o resultado

Quem monta o site (uma vez) deixa a pasta do projeto pronta. Depois, num terminal aberto na pasta do projeto:

```sh
pnpm dev
```

Abra `http://localhost:4321/` no navegador. **Cada vez que você salva um arquivo de `content/`, a página no navegador se atualiza sozinha.** Se houver erro num arquivo, a mensagem aparece no terminal.

Para conferir tudo de uma vez, como será publicado:

```sh
pnpm build
```

Se terminar sem erro, está certo. 

## Outros idiomas

O site hoje é em português do Brasil (`pt-BR`). A estrutura já comporta inglês (`en`) e espanhol (`es`) sem mexer em nada do que existe:

- Para traduzir um arquivo, crie uma cópia com o idioma antes da extensão: `casos/cameta.md` vira `casos/cameta.en.md`; `versoes/v4-papel-3/inicio.yaml` vira `inicio.en.yaml`. A cópia tem os mesmos campos, com os textos traduzidos.
- O que não for traduzido continua aparecendo em português, arquivo por arquivo. Nada quebra.
- O arquivo em português é sempre obrigatório.
- Publicar o site em outro idioma é uma decisão de montagem (uma troca de configuração e de endereços feita por quem desenvolve). Os textos já ficam prontos.

## O que **não** se edita por aqui

Cores, tipos de letra, posição dos blocos, animações e o desenho dos gráficos ficam no código das versões. Se você precisar de um bloco novo ou de outro gráfico, peça a quem desenvolve; os textos desse bloco entrarão em `content/` do mesmo jeito.
