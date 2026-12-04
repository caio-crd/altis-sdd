---
name: altis-qa-executar
description: Executa o caderno de testes na homologação interna com o agente de QA e registra resultados e evidências. Use quando a pessoa disser "rodar o caderno", "executar os testes de QA", "validação interna" ou depois de altis-liberar.
---

# altis-qa-executar — validação interna

## Antes de começar

1. Leia `principios.md`, `gates.md` e `projeto.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.

## Passos

1. Identifique a versão na homologação interna e os casos `CT` dos RFs incluídos.
2. Chame o agente `altis-qa` em contexto novo, modo execução. Fora do Claude Code, use `agents/altis-qa.md`.
3. Grave o registro de execução em `docs/projeto/execucao-testes/<versao>.md`: por caso, data, resultado, evidência e
   defeito.
4. Para cada caso reprovado, abra uma issue no GitLab (rótulo `bug`, RF no título) pelo MCP `gitlab`.
5. **Gate: QA aprovou** (agente com evidência para o automatizado). Se todos os casos automatizados passaram, registre
   isso. Os casos manuais e o teste exploratório continuam com o QA: peça a aprovação dele.
6. **Próximo passo.** Reprovado: `altis-desenvolver` com a issue. Aprovado: o item está concluído internamente e pode
   entrar num pacote.
