# Modelo de spec de requisito

Arquivo: `specs/<RF>/spec.md`, por exemplo `specs/M02-RF-005/spec.md`.
As seções até **Pendências** alimentam o documento de requisitos e o caderno de testes. O **Plano de implementação**
é para o agente desenvolvedor e não vai para o cliente.

```markdown
# M02-RF-005 — Compartilhar vídeos com as crianças

- Módulo: M02 — Catálogo e permissões
- Status: rascunho | em revisão | aprovada | implementada
- Origem: <atas do cliente ou brainstorm interno (docs/brainstorm/), decisões e documentos que sustentam o requisito, com link>
- Tipo: novo | mudança (MUD-<PROJETO>-nnn) | correção
- Fonte no legado: <só em projeto de reconstrução: arquivos, triggers, procedures e telas do legado, com caminho>

## Complexidade

`pontos_ia: <soma das tarefas>` · `pontos_final: <preenchido no planejamento>` · justificativa em uma linha.

## Risco

`risco: baixo | alto` · critérios de `risco-spec.md` que se aplicam (A1 a A9) ou "nenhum" · justificativa em uma linha.

## Descrição
<o que o requisito permite ao usuário, em 2 a 4 frases, na linguagem do documento de requisitos>

## Comportamento do legado
<só em projeto de reconstrução: o que o sistema atual faz hoje, com citação do trecho de origem (arquivo e linha,
trigger, procedure, consulta). Fica no repositório e não vai para o documento de requisitos.>

## Regras e condições
| ID | Regra ou condição |
| --- | --- |
| RN-nnn | <regra verificável> |

## Critérios de aceite
- <condição observável que prova que o requisito foi atendido>

## Fora do escopo
- <o que este requisito não cobre, para evitar dedução>

## Decisões e alternativas
- <decisão tomada, alternativa descartada e motivo>

## Pendências
- [ ] <informação que falta do cliente; o requisito não fica "aprovado" com pendência que bloqueia>

## Plano de implementação
### Arquivos a mudar
- `<caminho>` — <o que muda>
### Estruturas de dados e assinaturas
<tipos, tabelas, endpoints e assinaturas exatas>
### Testes
<pontos de teste, um por critério de aceite, escritos antes do código>
### Ordem dos passos
1. <passo pequeno, verificável>

## Tarefas
| ID | Tarefa | Passos do plano | pontos_ia | pontos_final |
| --- | --- | --- | --- | --- |
| M02-RF-005-T01 | <unidade de trabalho do desenvolvedor, por exemplo um endpoint> | 1, 2 | 3 | |
```

## Regras

- **Origem.** A entrada da spec é uma **ata** de conversa com o cliente (`docs/atas/`) ou um **brainstorm interno** com a
  IA (`egm-brainstorm`, registrado em `docs/brainstorm/AAAA-MM-DD-tema.md`). Brainstorm detalha o que já está no
  escopo; comportamento novo, que o cliente não viu, deixa a spec de alto impacto (critério A8 de `risco-spec.md`) e,
  se mudar escopo, prazo ou custo, exige MUD.
- **Tarefas.** Cada tarefa cobre passos do plano de implementação e tem no máximo 13 pontos. Acima disso, divida (ver
  `estimativa.md`). A seção **Tarefas** fica fora do documento de requisitos, como o plano.
- **Risco.** O campo **Risco** decide quem aprova a spec: agente (baixo) ou arquiteto (alto). Ver `risco-spec.md`.

- Em projeto de reconstrução (`"tipo": "reconstrucao"` em `altis.json`), a fonte da verdade é o comportamento do
  legado. Cada regra cita o trecho do legado que a sustenta, e cada critério de aceite é verificável por um teste de
  caracterização: a mesma entrada no legado e no sistema novo produz o mesmo resultado. Diferença intencional em
  relação ao legado é mudança e exige MUD.
- Cada critério de aceite precisa ser falsificável: alguém consegue mostrar que ele **não** foi atendido.
- Nada no plano de implementação contradiz uma regra `RN`.
- A seção **Plano de implementação** é o limite que o `egm-review` usa para separar a revisão da funcionalidade
  (estágios 5 a 8) da revisão de prontidão para implementação (estágio 9).
