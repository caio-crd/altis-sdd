---
name: altis-liberar
description: Promove uma versão para a homologação interna quando o pipeline está verde e o caderno de testes está aprovado. Use quando a pessoa disser "liberar para QA", "subir para homologação interna" ou "disponibilizar para teste interno".
---

# altis-liberar — homologação interna

## Antes de começar

1. Leia `principios.md`, `gates.md` e `projeto.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.

## Gate de agente com evidência

Este gate passa a ser do agente na fábrica semiautônoma. A skill só promove se **todas** as condições forem verdadeiras;
se alguma falhar, ela para e chama o gerente e o QA:

- [ ] último pipeline da branch base verde (MCP `gitlab`);
- [ ] todos os RFs incluídos estão `implementada` em `specs/indice.md`;
- [ ] o caderno de testes desses RFs foi aprovado pelo cliente (registro em `docs/historico.md` ou no documento CT);
- [ ] nenhum MR dos RFs incluídos está aberto.

## Passos

1. Liste os RFs que entram e confira a checklist acima, mostrando a evidência de cada item.
2. **Enquanto o processo estiver no estágio 1** (agentes no ambiente do desenvolvedor), peça confirmação da pessoa antes
   de promover, mesmo com a checklist verde.
3. Promova para a branch de `ambientes.homologacaoInterna` de `altis.json` conforme o procedimento do projeto
   (merge da branch base ou job manual do pipeline) e acompanhe o pipeline.
4. Registre a liberação em `docs/historico.md` com versão, RFs e link do pipeline.
5. **Próximo passo.** `altis-qa-executar`.
