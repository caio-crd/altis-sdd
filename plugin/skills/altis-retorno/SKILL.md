---
name: altis-retorno
description: Organiza o retorno do cliente sobre uma versão e classifica cada ocorrência em BUG, MUDANÇA ou DÚVIDA, com o encaminhamento de cada uma. Use quando a pessoa disser "retorno do cliente", "o cliente reportou", "bugs da homologação" ou colar o retorno da avaliação.
---

# altis-retorno — retorno do cliente

## Antes de começar

1. Leia `principios.md`, `gates.md` e `projeto.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.

## Classificação (plano de execução, seção 12)

- **BUG**: o resultado diverge do que foi acordado (spec aprovada, critério de aceite, caso de teste).
- **MUDANÇA**: pedido de alteração do compromisso (escopo, prazo ou custo, ou perda de dados). Segue análise de impacto
  e formalização (MUD) antes de qualquer execução. Pedido de ajuste simples, que não mexe no compromisso, não é MUDANÇA:
  vai para `altis-especificar`, que registra o ajuste na spec do RF afetado, e depois para a trilha leve.
- **DÚVIDA**: é preciso esclarecer o uso ou uma definição.

## Passos

1. Para cada ocorrência, encontre o RF e o CT relacionados e compare o relatado com a spec aprovada. A classificação
   vem dessa comparação, não do tom do pedido.
2. Grave `docs/projeto/retornos/<versao>.md` com: ocorrência, RF, CT, classificação, justificativa e encaminhamento.
3. Encaminhamento:
   - BUG → issue no GitLab (rótulo `bug`) planejada para a próxima sprint;
   - MUDANÇA → lista de impactos para o documento MUD; nada é executado antes da autorização;
   - DÚVIDA → resposta proposta para o gerente enviar.
4. Classificações discutíveis ficam marcadas "a confirmar com o gerente".
5. Respeite os prazos acordados: o envio de nova versão não reinicia o prazo de avaliação já iniciado.

## Próximo passo

Consulte `fluxo.md` em `referencias/`. BUG: `altis-desenvolver` na trilha leve, depois `altis-mr`, `altis-qa-executar` e nova release em `altis-pacote`. MUDANÇA: `altis-mudanca`. DÚVIDA: `altis-ata`. Cliente aprovou: registre o aceite da versão.
