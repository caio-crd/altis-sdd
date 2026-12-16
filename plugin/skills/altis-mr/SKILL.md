---
name: altis-mr
description: Abre o MR de código no GitLab com a spec, o caminho de leitura e as evidências, e faz a revisão por um revisor sem contexto antes do segundo desenvolvedor. Use quando a pessoa disser "abrir o MR", "mandar para revisão" ou depois de altis-desenvolver.
---

# altis-mr — MR revisado

## Antes de começar

1. Leia `principios.md`, `gates.md` e `projeto.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.
3. Leia `gitlab.md` em `referencias/`.

## Passos

1. **Pré-checagem.** Testes, lint e compilação verdes na branch do item. Se não, pare.
2. **Revisão sem contexto.** Chame o agente `altis-revisor-codigo` em contexto novo com o caminho da spec, a branch
   base e a branch do item. Fora do Claude Code, use `agents/altis-revisor-codigo.md` como instrução do subagente.
   Achados 🔴 voltam para o autor antes do MR.
3. **MR.** Faça push da branch e abra o MR pelo MCP `gitlab` (rascunho até a pessoa confirmar), com:
   - título `feat: <RF>-T<nn> — <título da tarefa>` (ou `fix:` para bug);
   - link da spec e do MR da spec;
   - **caminho de leitura**: a ordem sugerida para ler os arquivos;
   - critérios de aceite como checklist, cada um com o teste que o cobre;
   - evidências: comandos rodados, resultado, link do pipeline;
   - relatório do revisor sem contexto, com os achados tratados.
4. **Gate: aprovar o MR** (segundo desenvolvedor). Peça revisão a um desenvolvedor diferente do autor. A skill nunca
   aprova nem faz merge.
5. **Depois do merge.** Acompanhe o pipeline de DEV pelo MCP e informe o resultado. Feche a tarefa. Quando a última
   tarefa do RF entrar, marque o RF como `implementada`.
6. **Próximo passo.** Próxima tarefa do RF em `altis-desenvolver`; com todas integradas, `altis-liberar`.
