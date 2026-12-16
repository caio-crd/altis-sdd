# Hierarquia do trabalho e estimativa por pontos

Decisões das reuniões de 08/12/2026 (pontos de complexidade, não créditos de IA) e de revisão do processo, em dezembro de 2026 (hierarquia Módulo >
Requisito > Tarefa e regra dos 13 pontos). Créditos medem o custo da máquina e não permitem planejar sprint nem medir o
esforço humano, que importa nos projetos com desenvolvimento humano e de IA.

## Hierarquia

| Nível | O que é | ID | Onde vive | Pontos |
| --- | --- | --- | --- | --- |
| **Módulo** | Agrupamento de alto nível | `M07` | `specs/indice.md`; rótulo `modulo::M07` | Soma dos requisitos (informativo) |
| **Requisito** | Uma funcionalidade pedida pelo cliente, verificável pelo cliente | `M07-RF-001` | `specs/<RF>/spec.md`; uma issue | Soma das tarefas |
| **Tarefa** | Unidade de trabalho do desenvolvedor, pontuada (por exemplo, um endpoint, uma tela, uma migração) | `M07-RF-001-T01` | Seção **Tarefas** da spec; tarefa filha da issue | **Estimada aqui** |

O cliente aprova requisitos. O time planeja e executa tarefas.

## Regra de granularidade

- Escala das tarefas: **1, 2, 3, 5, 8, 13**.
- **Tarefa acima de 13 pontos é, na verdade, um requisito**: divida em tarefas menores. Se as partes fazem sentido
  para o cliente sozinhas, divida o requisito também.
- Tarefa de 8 ou 13 pontos é aceitável, mas pede uma frase de justificativa e torna a spec de alto impacto (ver
  `risco-spec.md`).

## Como estimar

1. `altis-especificar` deriva as tarefas do **Plano de implementação** e propõe os pontos de cada uma.
2. A complexidade considera: regras e casos de borda, integrações, incerteza, impacto em outros módulos e testes
   necessários. Não considera tempo de máquina nem quantidade de código gerado.
3. Grave os pontos na seção **Tarefas** da spec e no peso de cada tarefa no GitLab (ver `gestao.md`). Guarde `pontos_ia`
   e, depois do planejamento, `pontos_final`.
4. No planejamento da sprint, o time pode ajustar pontos, juntar ou dividir tarefas geradas pela IA. A decisão é do time.

## Para que serve

- Planejar a sprint: soma dos pontos das tarefas contra a capacidade (pontos por sprint) do time.
- Acompanhar o progresso e prever o cronograma pela média de pontos concluídos.
- Comparar `pontos_ia` com `pontos_final` para calibrar a estimativa.
- Estimativa macro na Concepção: ordem de grandeza por módulo, com a incerteza declarada.

A escala e a capacidade inicial são propostas a validar no primeiro projeto.
