---
name: altis-desenvolver
description: Implementa uma spec aprovada com o agente desenvolvedor, testes primeiro e checagens a cada passo. Use quando a pessoa disser "desenvolver o RF", "implementar a spec", "puxar o item" ou "corrigir o bug".
---

# altis-desenvolver — implementação

## Antes de começar

1. Leia `principios.md`, `gates.md` e `projeto.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.

## Modos

- **Item** (padrão): implementa uma spec aprovada, nos passos abaixo.
- **POC**: valida uma hipótese técnica levantada na análise inicial. Peça a hipótese, o critério de sucesso e o limite
  de tempo. Use branch `poc/<resumo>`, escreva só o necessário para provar ou refutar, e registre em
  `docs/decisoes/` a hipótese, o resultado, as evidências e as limitações. O código da POC não vira produto sem spec.
  **Gate: aceitar a conclusão da POC** (arquiteto). Depois, volte a `altis-analisar`.

## Passos

1. **Spec aprovada.** Confirme em `specs/indice.md` que o RF está `aprovada`. Se não estiver, pare e indique
   `altis-revisar-spec`. Bug do QA ou do cliente: use `egm-lite` em vez da spec completa e siga do passo 4.
1.1 **Tarefa.** Trabalhe uma tarefa por vez (`<RF>-T01`…, seção **Tarefas** da spec), na ordem do plano. Se o RF tem uma
   tarefa só, a tarefa é o RF.
2. **Branch.** Crie ou atualize `rf/<RF>-T<nn>-<resumo>` (ou `rf/<RF>-<resumo>` para RF de uma tarefa) a partir da
   branch base de `altis.json`.
3. **Autonomia.** Pergunte à pessoa como ela quer conduzir:
   - **supervisionada**: a pessoa revisa cada passo do plano;
   - **autopilot**: o agente segue o plano inteiro e entrega no fim.
4. **Implementação.** Chame o agente `altis-desenvolvedor` em contexto novo com o caminho da spec. Fora do Claude Code,
   crie o subagente com o conteúdo de `agents/altis-desenvolvedor.md` (na raiz do plugin) como instrução.
5. **Verificação.** Confira o relatório do agente: compilação, lint e testes verdes, um teste por critério de aceite,
   nenhum teste removido. Rode os testes você mesmo antes de aceitar o relatório.
6. **Pendências.** Se o agente parou por ambiguidade, leve as pendências para a spec (`altis-especificar`). Não
   complete a regra por conta própria.
7. **Próximo passo.** `altis-mr`.
