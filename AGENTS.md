# Diretrizes de Desenvolvimento — Hack Brasil 2026 Starter Kit

Este documento define as regras, convenções e limitações para o desenvolvimento neste projeto.

## 1. Visão Geral
Este é um *starter kit* web moderno baseado em **React**, **Vite** e **Tailwind CSS**. O objetivo é fornecer uma base rápida e escalável para projetos.

## 2. Estrutura do Projeto (`src/`)
- `assets/`: Arquivos estáticos (imagens, ícones, fontes).
- `components/`: Componentes de UI reutilizáveis.
- `config/`: Configurações do projeto, incluindo `appConfig.js` para configurações globais.
- `pages/`: Componentes que representam páginas completas.

## 3. Diretrizes de Desenvolvimento
1.  **Prioridade ao Reuso**: Antes de criar qualquer novo componente, verifique exaustivamente a pasta `src/components/` para reutilizar componentes existentes. Se uma solução já existir, adapte-a ou estenda-a em vez de duplicar código ou criar novos componentes desnecessários.
2.  **Leitura Prévia**: Sempre leia os arquivos relacionados antes de editar.
3.  **Mudanças Focadas**: Faça mudanças pequenas e focadas. Trabalhe em uma tarefa por vez.
4.  **Transparência**: Ao final de cada alteração, explique em poucas linhas o que mudou e quais arquivos foram tocados.
5.  **Ambiguidade**: Se a tarefa for ambígua, pergunte antes de implementar.

## 4. Código e Estilização
- **Estilização**: Priorize o uso de **Tailwind CSS**. Se o uso do Bootstrap for necessário, mantenha-o estritamente isolado para evitar conflitos de estilo.
- **Estilização Dinâmica**: Utilize o arquivo `/src/config/appConfig.js` para gerenciar temas, cores e configurações dinâmicas da UI.
- **Convenções**: Mantenha a consistência de estilo. Siga as regras de *linting* configuradas e mantenha o código limpo.
- **React**: Utilize estritamente componentes funcionais com *Hooks*.

## 5. Limitações Críticas
- **Dependências**: Não instale nem remova pacotes ou dependências.
- **Configuração**: Não altere `package.json`, `tailwind.config.js` ou qualquer configuração de *build*.
- **Integridade**: Não apague arquivos nem reescreva componentes inteiros. Utilize a ferramenta de edição de forma precisa e localizada.
- **Segurança**: Não acesse, altere, imprima ou exiba arquivos `.env`, chaves de API ou segredos.
- **Git**: Não realize `git commit` nem `git push`. As revisões devem ser feitas via `git diff`.

---

<!-- graft:start -->
## Graft — repo context graph

This repo is indexed in `graft/`: small linked markdown nodes that explain each
system and carry exact file:line spans, kept in sync with the code through git.

For ANY task here — understanding how something works, finding where code lives,
or scoping a change — get context from the graph before grepping or opening
source files. Re-ask freely (it's cheap) and reuse literal identifiers you
already have (symbol, error string, file name) as the query. New to this repo?
Run `graft map` first — a token-budgeted orientation (dir clusters, hubs,
hotspots), no LLM, no key.

- Run `graft ask "<your question>" --source` → ranked nodes with the relevant
  code spans inlined (each hit's ≤8-line crux by default; `--full` for whole
  definitions when the crux isn't enough). Match the tool to the task shape:
  for understanding or editing, the top node IS the answer — cite its
  `covers:` file:line spans and edit straight from `--source`. For
  exhaustive tasks ("every occurrence / every caller of this pattern"), ranked
  results are top-N, not complete — run `graft grep "<literal>"` instead
  (exhaustive over indexed files, grouped by enclosing symbol), falling back
  to raw `grep -rn` only for unindexed files.
- `graft skeleton <file>` → every definition's signature + span, ~10× cheaper
  than reading the file; use it to skim an API surface.
- `graft callers <symbol>` gives precomputed, exact edges — who calls this.
  Add `--direction out` for what it calls, or `--depth N` to walk
  transitively for the full blast radius. For structural questions, skip
  ranking and use this directly.
- Or browse: `graft/INDEX.md` lists every node; follow the links.
- Monorepos and folders of multiple repos rank fairly across sub-projects —
  hits carry `[scope/]` labels naming which one they're from. Narrow with
  `graft ask "<task>" --in <scope>/` once you know where you're working.

If a returned span is truncated ("+N more lines"), open the file at that exact
range before finalizing. Only open source files when a node genuinely lacks a
needed detail, and then at the exact file:line the node points to — never
re-read whole files.

After big code changes, refresh the graph with `graft build` (deterministic,
no API key, $0).
<!-- graft:end -->
