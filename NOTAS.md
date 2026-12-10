# v4-papel-3 (Papel 2.0)

Versão feita a partir de uma cópia da Folha para corrigir o foco: o AIED Unplugged é uma abordagem com várias formas, em vários lugares, movida por cinco princípios. A correção de redação em papel continua aqui, como uma das seis aplicações. O plano completo, com a leitura crítica da Folha, está em `PLANO.md`.

## Como rodar

```sh
pnpm dev      # http://localhost:4321/
pnpm check
pnpm build    # BASE_PATH=/subpasta para publicar numa subpasta
```

Rotas (as mesmas das outras versões): `/`, `/casos`, `/casos/[slug]`, `/pessoas`, `/pessoas/[slug]`, `/acervo`, `/acervo/[slug]`, `/sobre`, `/contato`, `404`.

Depois de mudar `packages/content` (coleções novas), reinicie o `astro dev`: o servidor antigo responde 500 até recarregar a configuração de conteúdo.

## A Início

Do concreto ao abstrato: primeiro o movimento, depois os princípios. Depois da revisão do dono (ver "Correção de 12/11"), cada seção mostra pouco de saída e o detalhe aparece quando o visitante escolhe.

1. **O que é.** Título, uma frase, dois botões (aplicações e quem pesquisa) e a linha "Articulada pela Cátedra UNESCO UNITWIN · UFAL · USP · IA.Edu". Ao lado, três fotos (Cametá, Colômbia, o tutor de matemática) recortadas em quartos de círculo em torno de um mesmo centro, com um anel em quarto e dois pontos: o motivo da identidade, cheio. Cada legenda abre a aplicação daquela foto na seção seguinte. No celular, a composição vem entre o título e o texto.
2. **O movimento.** Seis peças, uma por aplicação (ícone, número, nome, países). Só a escolhida se abre: resumo, quem usa, situação, a cadeia do que entra ao que sai em ícones grandes (que se monta ao abrir), o anel com os princípios acesos e o link para o caso ou para Casos. No celular as peças rolam na horizontal, logo acima do painel.
3. **Quem pesquisa** (subiu da 6ª para a 3ª posição, em fundo escuro). A Cátedra e as suas três casas (UFAL, USP, IA.Edu), o mapa da rede com camadas e ranking, oito pessoas e as instituições com mais gente na rede, com caminhos para Pessoas e Acervo.
4. **Alcance.** Os números da rede pública brasileira em órbita em torno do nome, como no slide de impacto do deck; a parceria internacional com 5,1 mi e 1,8 mi e um ponto por país, por região (16, 12, 2). Uma linha leva a Casos; os cartões de caso saíram da Início.
5. **Por que existe.** O mapa das escolas sem conexão, ~100 anos, 44% e o pictograma de alunos por computador.
6. **Para quem.** Quatro personas para escolher; a escolhida mostra a ficha e as três dores, cada uma ligada (laranja → teal) à resposta e ao princípio, com o ícone dele.
7. **Os cinco princípios.** O anel grande agora traz o ícone de cada princípio no seu arco. Escolher no anel ou na lista acende o arco e abre a definição, com "aparece em N das 6 aplicações" e o ícone de cada uma (que leva à aplicação). Fecha com o que "unplugged" quer dizer e o jugaad.
8. **Divulgar o conceito.** A capa da publicação (de `docs/arquivo/estudo-visual/imagens/documentos/pdf-capa.png`, em `public/img/publicacao-capa.webp`) ao lado de como citar, com cópia, o artigo de 2023 e o Acervo. 9. **Fale conosco**, sem mudança.

O fluxo do app (os quatro passos com as telas reais e o dia de Raimunda) continua na página do caso **Redação corrigida no papel**. Casos mostra as aplicações em cartões completos acima da lista de casos.

## Correção de 12/11 (revisão do dono)

O que foi apontado e o que mudou:

- **Enciclopédia, sem hierarquia.** A Início caiu de 13.700 para 9.600 px em 1440 (25.800 para 16.100 no celular). Seis cartões completos, quatro personas com doze dores e cinco definições abertas viraram três seletores: uma aplicação, uma persona e um princípio por vez. Títulos maiores e mais pesados (Montserrat 800; h1 até 3,1 rem, h2 2,75 rem) para a hierarquia voltar a ler de longe.
- **Identidade e ícones.** O anel em quarto voltou como forma (a composição da capa, o canto da peça escolhida, o arco no alto da seção da rede, a órbita do alcance); os ícones voltaram nas aplicações, nos princípios (no anel e na lista), nas dores e nas casas da Cátedra.
- **Repetição de casos.** Saíram da Início os seis cartões de caso, o bloco do resultado de escrita e as barras da Colômbia, que já estão em Casos e nas páginas de cada caso. A tira de números da capa saiu também: repetia o alcance.
- **Quem pesquisa escondido.** Subiu para logo depois das aplicações, com a Cátedra e as instituições à vista, não só pessoas.
- **Mantido:** a ordem movimento → princípios, o mapa das escolas sem conexão, o mapa da rede, o anel dos princípios, o pictograma, o contato, as páginas internas (Acervo e Casos sem mudança).

Mecânica: um seletor genérico em `src/scripts/site.ts` (`data-seletor`, `data-opcao`, `data-painel`, `data-abrir="grupo:id"` para abrir de qualquer lugar; setas do teclado; sem JavaScript, todos os painéis aparecem). Componentes novos ou reescritos: `Abertura`, `SeletorUsos`, `PersonaCartao` (agora o seletor de personas) e `FiguraPrincipios`. Textos novos em `content/versoes/v4-papel-3/inicio.yaml` (ícone de cada aplicação, casas da Cátedra, regiões da parceria, capa), com schema em `src/content/schemas.ts` e conferência dos ids e ícones em `src/lib/conteudo.ts`.

O servidor de desenvolvimento não relê `content/` sozinho: depois de editar um YAML, reinicie o `astro dev`.

## Identidade: o que mudou e por quê

- **O bege saiu da identidade geral.** O fundo `papel` com grão era a voz da sala de aula da Folha, mas cobria o site inteiro e amarrava o projeto ao app de redação; é também a cor que o dono associa a visual de IA. A base agora é branco-frio (`paper`, `surface`), com seções alternadas num cinza azulado tirado de `ink` (`nevoa`, #eef4f5) e seções escuras em `ink`. A rampa teal e ciano da identidade continua sendo a cor do projeto.
- **Um acento quente com função:** `falta` (#c2471f; claro #f39a72 sobre fundo escuro) marca só o que falta: os pontos das escolas sem conexão, Vichada nas barras, os 29 alunos por computador, as dores das personas. Vem do laranja da Figura 1 e do vermelho de "sem conexão" do Giga. Regra: laranja é condição, teal é resposta. Substitui a "caneta".
- **Papel só onde pertence:** a folha pautada com letra de aluno (Caveat) aparece só atrás do celular, no passo a passo do caso da redação, porque ali ela é o objeto real.
- **Tipografia:** as mesmas famílias da identidade, mais sóbrias: Montserrat em 700 e tamanhos menores (antes 800 e maiores), Plus Jakarta Sans no texto, Saira só em rótulos e números.
- **Saíram:** anotações manuscritas, marca-texto, molduras de "visão computacional" nas fotos, pontos pulsando, traços de caneta desenhados, o círculo que revelava o mapa a partir de Cametá (agora um fade: a lacuna não tem centro).
- **Motivo:** o anel em quarto segue na marca e nos rótulos; o anel em quintos é o motivo dos princípios.

Isso evolui `docs/identidade.md`, que não foi alterado: a decisão espera a aprovação do dono.

## Efeitos que ficaram, e a função de cada um

- Seletores de aplicação, persona e princípio: uma coisa de cada vez, painel que entra com um deslize curto, cadeia que se monta da esquerda para a direita. Sem JavaScript tudo aparece.
- Capa: as três fotos e o anel nascem do centro comum, uma depois da outra.
- Alcance: o círculo pontilhado da órbita gira devagar; os pontos dos países acendem em sequência.
- Camadas e ranking do mapa-múndi; mapa da rede na Início em tema claro.
- Revelação em cascata mais curta (10 px, 0,5 s) e contadores só nos números de alcance (corrigido: o contador mostrava casas decimais durante a animação em números inteiros).
- Passo a passo do celular e alternância "Hoje / Com a correção no papel": só na página do caso da redação.
- Anel de progresso para voltar ao topo, cópia de e-mail e de referências, service worker e peso da página (herdados da Folha).

## Conteúdo e modelo

Nenhum texto visível está em componente ou página. Narrativa em `content/versoes/v4-papel-3/` (schema em `src/content/schemas.ts`); fatos em `content/`.

Mudanças no modelo compartilhado (`packages/content`), sem efeito nas outras versões (todas constroem; `check` da Folha sem erros; testes do pacote passam):

- **Coleção nova `usos`** (`schemas/uso.ts`, pasta `content/usos/`, entrada em `pastasPorColecao`): aplicação com países, quem usa, cadeia, princípios, situação, caso, foto, fonte e texto no corpo.
- **`persona`:** novos `ordem`, `pais`, `fonte` e `dores` (dor, princípio, resposta); `idade` e `citacao` opcionais; `dia` com padrão vazio. Raimunda continua igual para a Folha.
- **`principio`:** novo `definicao` (texto da publicação, traduzido).
- **Relações:** aplicações → princípios, casos e mídia; dores → princípios. `usos` é opcional em `validarRelacoesDeConteudo`, para as versões que não a leem.
- Conteúdo novo: seis aplicações em `content/usos/`, três personas em `content/personas/`, `dores` em Raimunda, `definicao` nos cinco princípios.
- `docs/arquitetura.md` e `docs/guia-de-edicao.md` ganharam só a linha da pasta `usos/` e a descrição nova de `personas/`.

## O que depende da equipe

- **Princípios de cada aplicação** e **princípio de cada dor**: são leituras dos textos da publicação UNESCO UNITWIN; confirmar.
- **Personas:** Andrés (Colômbia), Lin (China) e Cláudia (secretaria municipal no Brasil) são composições novas, com nomes inventados e dores tiradas dos desafios de cada país na publicação; sem idade e sem falas. A interface diz que são compostas. Validar com quem conhece cada contexto.
- **Fotos:** não há fotos da China nem da África do Sul; as aplicações desses países aparecem sem foto. A foto de Uganda é do deck (escola de assentamento) e está legendada como um dos 30 países do programa, não como local de uma aplicação. Créditos e permissões seguem `a-confirmar` em `content/midia/`.
- **Datas:** a publicação diz que a Cátedra foi lançada em 2025; `content/marcos/2026.yaml` (compartilhado, usado pela Folha) diz 2026. Não alterei o marco para não mudar a Folha.
- **Artigo de 2023:** os autores (Isotani, Bittencourt, Challco, Dermeval e Mello) vêm de `docs/arquivo/estudo-visual/documentos.md`; a publicação cita só "Isotani et al., 2023". Conferir a referência completa.
- **"Previsão de risco de evasão"** e **"LLM Unplugged"** aparecem num slide do deck sem descrição; ficaram fora das aplicações.
- **Números:** alcance no Brasil e na parceria, 5,1 mi e 1,8 mi, "~100 anos" (deck) e os da publicação continuam a confirmar e datar. "~100 anos" (deck) e "mais de 50 anos para o acesso, cerca de 75 para as habilidades" (publicação) não batem; escolher um.
- **Rede:** pessoas e instituições do acervo são fictícias (16 países); a página não usa mais essa contagem como título, para não contradizer os 30 países da parceria.
- E-mail de contato e uso dos logos seguem pendentes, como na Folha.

## Limites desta versão

- `@fontsource-variable/caveat` continua como dependência (só a folha do caso a usa).
- Sem testes Playwright. Capturas de revisão foram feitas com Playwright e o Chrome do sistema, fora do repositório.
- A capa da publicação usada em Divulgar vem do PDF; confirmar o uso da imagem com a Cátedra.
- No celular, o mapa da rede fica pequeno e o ranking por país, longo; ficou como está porque o componente é o mesmo das páginas internas.
- A página Casos diz "6 aplicações da abordagem em 31 países" (soma de países de aplicações e da parceria); não foi alterada nesta correção.
