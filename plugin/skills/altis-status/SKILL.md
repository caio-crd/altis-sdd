---
name: altis-status
description: Prepara a atualização de status do projeto para o Notion (sprint, itens, gates pendentes). Provisória até o processo no Notion ser documentado. Use quando a pessoa disser "atualizar o Notion", "status do projeto" ou "o que mudou na sprint".
---

# altis-status — status para o Notion (provisória)

## Antes de começar

1. Leia `principios.md`, `gates.md` e `projeto.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.
3. Leia `notion.md` em `referencias/`.

## Situação

O processo da Altis no Notion ainda não está documentado. Por isso esta skill **não escreve no Notion por conta
própria**.

## Passos

1. Junte o estado atual: `specs/indice.md`, MRs abertos e pipelines (MCP `gitlab`), `docs/historico.md`.
2. Escreva um resumo por item: RF, título, status, gate pendente e responsável, links da spec e do MR.
3. Mostre o resumo para a pessoa colar no Notion. Se ela pedir para escrever direto, confirme a página e as propriedades
   antes, usando o MCP `notion`.
4. Anote em `notion.md` (como sugestão para a documentação) qualquer estrutura do Notion que a pessoa explicar.
