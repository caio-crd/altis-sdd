---
name: altis
description: Guia do processo SDD da Altis. Mostra em que etapa o projeto está, o que falta para o próximo gate e qual skill usar. Use quando a pessoa disser "onde estou?", "próxima etapa", "o que falta?", "como funciona o processo?" ou não souber qual skill chamar.
---

# altis — guia do processo

## Antes de começar

1. Leia `principios.md`, `gates.md`, `projeto.md` e `fluxo.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.

## O que fazer

1. Leia `specs/indice.md` e liste os RFs por status: rascunho, em revisão, aprovada, implementada.
2. Verifique no GitLab (MCP `gitlab`) os MRs abertos do projeto e o estado do último pipeline de cada ambiente.
3. Responda em até 12 linhas:
   - a fase atual (Início e preparação, Ciclo da sprint ou Versão);
   - os itens parados num gate e quem precisa decidir (ver `gates.md`);
   - a próxima ação recomendada, com a skill que a executa.
4. Use as transições de `fluxo.md`: diga o que pode rodar agora, lembrando que cada requisito segue a sua linha e que um gate pendente bloqueia só o item dele.

## Mapa das skills

| Etapa | Skill |
| --- | --- |
| Abrir o projeto | `altis-iniciar` |
| Análise inicial (com `egm-brainstorm`) | `altis-analisar` |
| Saídas iniciais suficientes · base para a primeira sprint | `altis-prontidao` |
| Conversa com o cliente → ata | `altis-ata` |
| Escrever a spec de um RF (com `egm-draft`) | `altis-especificar` |
| Revisar a spec com peixinhos (com `egm-review`) | `altis-revisar-spec` |
| Implementar uma spec aprovada | `altis-desenvolver` |
| Abrir o MR com revisão sem contexto | `altis-mr` |
| Liberar para a homologação interna | `altis-liberar` |
| Executar o caderno e registrar evidências | `altis-qa-executar` |
| Publicar na homologação do cliente | `altis-homologar` |
| Classificar o retorno do cliente | `altis-retorno` |
| Planejar a sprint, status e review (issues do GitLab) | `altis-status` |
| Documentos do cliente (TAP, PE, EA, PR, UX, ARQ, MAN, DEP, TAG) | `altis-documento` |
| Compilar o documento de requisitos | `altis-requisitos` |
| Caderno de testes | `altis-qa-caderno` |
| Formalizar uma mudança de escopo | `altis-mudanca` |
| Fechar o pacote da versão | `altis-pacote` |

O site do processo, com o fluxo completo, está em https://caio-crd.github.io/altis-sdd/.
