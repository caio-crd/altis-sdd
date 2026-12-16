---
name: altis-status
description: Planeja a sprint, monta o status do projeto e a pauta da review a partir das issues do GitLab, com pontos de complexidade e releases. Use quando a pessoa disser "planejar a sprint", "status do projeto", "o que mudou na sprint" ou "pauta da review".
---

# altis-status — planejamento, status e review no GitLab Issues

## Antes de começar

1. Leia `principios.md`, `gates.md`, `projeto.md`, `gestao.md`, `estimativa.md` e `risco-spec.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.

## Modos

- `planejar`: monta a proposta da sprint.
- `status`: resume o andamento.
- `review`: monta a pauta da review com o cliente.

Pergunte o modo se a pessoa não disser.

## Passos

1. Junte o estado: issues, rótulos, milestones e quadro (MCP `gitlab`), `specs/indice.md`, MRs abertos, pipelines e
   `docs/historico.md`.
2. **planejar.** Liste os requisitos com spec aprovada e as tarefas pontuadas de cada um, a capacidade (pontos por
   sprint) e as dependências. Proponha a seleção de tarefas sem passar da capacidade, de preferência fechando
   requisitos inteiros, e mostre o que falta nos demais itens. Itens sem spec aprovada ou sem tarefas pontuadas não
   entram. Os desenvolvedores podem ajustar pontos, juntar ou dividir tarefas; tarefa acima de 13 pontos é dividida.
   Liste à parte as specs **aprovadas automaticamente** (baixo risco) desde o último planejamento, para o arquiteto
   reabrir alguma se quiser (ver `risco-spec.md`).
   **Gate: Fechar a sprint** (gerente e time). Só depois da confirmação, aplique o rótulo `sprint::NN` e os responsáveis,
   uma confirmação por lote.
3. **status.** Escreva um resumo por módulo e requisito: RF, título, pontos (feitos/total das tarefas), status, risco,
   gate pendente e responsável, links da spec e do MR.
   Some os pontos concluídos na sprint e na release.
4. **review.** Monte a pauta com as entregas da release em andamento, as pendências e as decisões a tomar. O resultado da
   conversa vira ata com `altis-ata`.
5. Mostre o resultado. Escrita nas issues só com a confirmação da pessoa.

## Próximo passo

Consulte `fluxo.md` em `referencias/`. Modo `planejar` com a sprint fechada: `altis-desenvolver`. Modo `review`: o resultado da conversa com o cliente vai para `altis-ata`, e o feedback volta ao refinamento.
