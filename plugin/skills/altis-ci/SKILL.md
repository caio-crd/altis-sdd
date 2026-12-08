---
name: altis-ci
description: Cria ou ajusta o pipeline do GitLab CI/CD do projeto (build, testes, lint, geração de documentos e deploys por ambiente com gate) usando os runners definidos em altis.json. Use quando a pessoa disser "pipeline", "gitlab-ci", "runners" ou "deploy do projeto".
---

# altis-ci — pipeline do projeto

## Antes de começar

1. Leia `principios.md`, `gates.md`, `projeto.md`, `gitlab.md` e `fluxo.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto, em especial `ambientes` e `ci.runners`. Se não existir, pare e sugira `altis-iniciar`.
3. Leia o documento de arquitetura (`docs/projeto/07-arquitetura.md`) para saber a stack. Sem ele, pare e sugira `altis-arquitetura`.

## Runners

Os runners ficam em `altis.json` (`ci.runners`), por ambiente, com as tags. **Se estiverem vazios, pergunte à pessoa os
nomes e as tags dos runners e grave a resposta.** Nunca invente um nome de runner.

## Passos

1. **Modelo.** Parta de `ci/pipeline-modelo.gitlab-ci.yml` (raiz do plugin). Ele define os estágios: `build`, `teste`,
   `qualidade`, `documentos`, `dev`, `homologacao-interna` e `homologacao-cliente`.
2. **Adaptar à stack.** Preencha os comandos de build, testes e lint conforme o documento de arquitetura. O que a
   arquitetura não define fica comentado como "A definir", nunca como comando inventado.
3. **Documentos.** Inclua o job `altis-documentos` (`ci/documentos.gitlab-ci.yml`).
4. **Deploys.** O deploy em `dev` roda no merge. Os de `homologacao-interna` e `homologacao-cliente` são `when: manual`,
   e o último só depois da autorização do gerente. A skill nunca dispara o deploy.
5. **Mostre o `.gitlab-ci.yml`** antes de gravar e grave só com a confirmação da pessoa. Abra o MR do pipeline em
   rascunho; mudanças de configuração do projeto pedem confirmação.
6. **Verificação.** Peça que o pipeline rode no MR e confira o resultado (`glab ci status`). Pipeline verde é a evidência.

## Próximo passo

Consulte `fluxo.md`. Pipeline verde e arquitetura aprovada: `altis-prontidao` modo `primeira-sprint`.
