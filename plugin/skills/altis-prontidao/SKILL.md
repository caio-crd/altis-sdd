---
name: altis-prontidao
description: Verifica se o projeto pode avançar nos gates de início ("saídas iniciais suficientes?" e "base suficiente para começar"). Um peixinho sem contexto lê os artefatos e a skill escreve o parecer de prontidão. Use quando a pessoa disser "podemos avançar?", "a base está pronta?", "parecer de prontidão" ou "liberar a primeira sprint".
---

# altis-prontidao — parecer de prontidão

## Antes de começar

1. Leia `principios.md`, `gates.md` e `projeto.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.

## Modos

- `base-inicial`: gate "Saídas iniciais suficientes?". Decisão de **pessoa** (gerente e arquiteto).
- `primeira-sprint`: gate "Base suficiente para começar". Decisão do **gerente**. A skill confere a checklist e recomenda
  (candidato a agente com evidência na fábrica semiautônoma); só registra a liberação depois da confirmação do gerente.

Pergunte o modo se a pessoa não disser.

## Passos

1. Monte a lista de arquivos: `docs/origem/`, TAP, `specs/indice.md`, `docs/decisoes/`, relatório da POC e, no modo
   `primeira-sprint`, as specs aprovadas, o documento de arquitetura e o último pipeline da branch base (`glab ci status`).
2. Chame o agente `altis-prontidao` em **contexto novo** (subagente) com a lista de arquivos e o modo. Se o ambiente não
   permitir subagente, pare: a checagem precisa de um leitor sem contexto. Fora do Claude Code, crie o subagente com o
   conteúdo de `agents/altis-prontidao.md` (na raiz do plugin) como instrução.
3. Grave o resultado em `docs/projeto/prontidao-<modo>-AAAA-MM-DD.md`.
4. **Gate.**
   - `base-inicial`: apresente a recomendação e pare. Quem decide é o gerente com o arquiteto. Registre a decisão em
     `docs/historico.md` quando a pessoa informar.
   - `primeira-sprint`: se todos os itens passaram, registre "primeira sprint liberada por checagem" em
     `docs/historico.md` com o link do parecer. Se algum falhou, liste o que falta e peça a decisão do gerente.
5. Grave o parecer em `docs/projeto/` (ou `docs/historico.md`) e mostre o texto para a pessoa.

## Próximo passo

Consulte `fluxo.md` em `referencias/`. Modo `base-inicial` aceito: as três frentes em paralelo (specs, protótipos, arquitetura e pipeline). Não aceito: volte a `altis-analisar`. Modo `primeira-sprint` liberado: `altis-status` modo `planejar`. Se faltar algo, indique a frente que falta.
