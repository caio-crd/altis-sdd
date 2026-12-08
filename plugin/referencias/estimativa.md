# Estimativa por pontos de complexidade

Decisão da reunião de 08/12/2026: as tarefas são estimadas em **pontos de complexidade**, não em créditos de IA.
Créditos medem o custo da máquina e não permitem planejar sprint nem medir o esforço humano, que importa nos projetos
com desenvolvimento humano e de IA.

## Como estimar

1. Quem escreve a spec (`altis-especificar`) propõe os pontos do requisito na escala **1, 2, 3, 5, 8, 13**.
2. A complexidade considera: regras e casos de borda, integrações, incerteza, impacto em outros módulos e testes
   necessários. Não considera tempo de máquina nem quantidade de código gerado.
3. Acima de 13 pontos o requisito é dividido em outros menores.
4. Grave em `specs/<RF>/spec.md` (campo **Complexidade**) e no peso da issue. Guarde `pontos_ia` e, depois do
   planejamento, `pontos_final`.
5. No planejamento da sprint, a equipe pode ajustar os pontos e as tarefas geradas pela IA. A decisão é do time.

## Para que serve

- Planejar a sprint: soma dos pontos contra a capacidade (pontos por sprint) do time.
- Acompanhar o progresso e prever o cronograma pela média de pontos concluídos.
- Comparar `pontos_ia` com `pontos_final` para calibrar a estimativa.

A escala e a capacidade inicial são propostas a validar no primeiro projeto.
