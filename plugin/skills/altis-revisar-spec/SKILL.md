---
name: altis-revisar-spec
description: Revisa a spec de um requisito com peixinhos sem contexto (egm-review e egm-resolve), confere o risco, aprova automaticamente a spec de baixo risco e manda a de alto impacto para o arquiteto. Use quando a pessoa disser "revisar a spec", "o item está claro?", "passar pelos peixinhos" ou depois de altis-especificar.
---

# altis-revisar-spec — revisão pelos peixinhos

## Antes de começar

1. Leia `principios.md`, `gates.md` e `projeto.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.
3. Leia `risco-spec.md` em `referencias/`.

## Passos

1. **Spec.** Confirme o caminho `specs/<RF>/spec.md` e que o status é `em revisão`. Pendência que bloqueia não impede
   a revisão: os peixinhos costumam achar mais perguntas, e é melhor levá-las ao cliente de uma vez. Ela impede só a
   aprovação (passo 5).
2. **Revisão EGM.** Chame `egm-review` (`/egm:egm-review` no Claude Code) com:
   - `TargetFile`: a spec;
   - `GoldfishContext`: `referencias/spec.md` do plugin, `docs/projeto/` (requisitos e arquitetura) e os arquivos
     citados no plano de implementação;
   - divisão: a seção `## Plano de implementação` é o início do `DetailedRange` (informe a linha ao egm-review);
   - modo: interativo, com os cinco estágios.
   Os relatórios vão para `specs/<RF>/revisao/`. Use `egm-resolve` para tratar os achados, aplicando só as correções
   que a pessoa aprovar.
2.1 **Diferenças em relação ao legado** (só em reconstrução). Depois do `egm-resolve`, confira você mesmo, comparando
   **Comportamento do legado** com regras e critérios:
   - todo ponto em que a spec se afasta do legado está listado na seção, inclusive os que os peixinhos propuseram;
     o que faltar, acrescente ou volte para `altis-especificar`;
   - cada linha tem decisão (ajuste simples com quem aceitou, ou `MUD-<PROJETO>-nnn` aprovada) ou está "a confirmar"
     em **Pendências**; diferença que muda escopo, prazo ou custo, ou causa perda de dados, sem MUD bloqueia a aprovação;
   - **Descrição**, **Diferenças**, **Regras** e **Critérios** não citam arquivo, tabela, trigger, função ou código
     do legado. Rode `compilar_requisitos.py` num diretório temporário se quiser o aviso automático.
3. **Sem subagente, sem revisão.** Se o ambiente não criar subagentes de contexto novo, pare e avise. Revisão no mesmo
   contexto não substitui os peixinhos.
4. **MR da spec.** Faça commit de `specs/<RF>/` e de `specs/indice.md` e abra um MR em rascunho pelo MCP `gitlab`:
   título `spec: <RF> — <título>`, descrição com o resumo da revisão e os achados resolvidos e contestados. Em
   reconstrução, a descrição lista as **diferenças em relação ao legado**, numeradas, uma frase cada, na linguagem do
   cliente. Quem aprova a spec aprova essa lista; peça o aceite dela de forma explícita.
5. **Risco.** Confira o campo **Risco** contra os critérios A1 a A9 de `risco-spec.md`, agora com os relatórios dos
   peixinhos. Corrija para cima se algum critério se aplica; nunca rebaixe sozinho. Aplique o rótulo `risco::baixo` ou
   `risco::alto` na issue do RF.
6. **Gate: aprovar a spec do item.**
   - **Baixo risco**, peixinhos sem achado aberto, sem pendência e `aprovacao.specBaixoRisco` igual a `automatica` em
     `altis.json`: a skill aprova. No MR, marque o RF como `aprovada` na spec e em `specs/indice.md` (com a nota
     `automática`) e registre em `docs/historico.md`. Comente a classificação e os critérios conferidos, tire o MR do
     rascunho e faça o merge.
   - **Alto impacto**, ou `specBaixoRisco` igual a `arquiteto`: peça a revisão do arquiteto definido em `altis.json`.
     A skill não aprova nem faz merge. Depois da aprovação, marque o RF como `aprovada`.
   - Com pendência bloqueante aberta, o MR fica em rascunho e o item volta para o refinamento até a resposta, em
     qualquer risco.
7. **Próximo passo.** RF aprovado entra no planejamento da sprint e na atualização do documento de requisitos e do
   caderno de testes.
