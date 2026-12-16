# Modelo de spec de requisito

Arquivo: `specs/<RF>/spec.md`, por exemplo `specs/M02-RF-005/spec.md`.
**Descrição**, **Diferenças em relação ao legado**, **Regras e condições** e **Critérios de aceite** vão para o
documento de requisitos (sem a coluna "Fonte no legado") e alimentam o caderno de testes. **Comportamento do legado**,
**Decisões**, **Pendências**, o **Plano de implementação** e as **Tarefas** ficam no repositório e não vão para o cliente.

```markdown
# M02-RF-005 — Compartilhar vídeos com as crianças

- Módulo: M02 — Catálogo e permissões
- Status: rascunho | em revisão | aprovada | implementada
- Origem: <atas do cliente ou brainstorm interno (docs/brainstorm/), decisões e documentos que sustentam o requisito, com o caminho entre crases>
- Tipo: novo | mudança (MUD-<PROJETO>-nnn) | correção
- Fonte no legado: <só em projeto de reconstrução: arquivos, triggers, procedures e telas do legado, com caminho e faixa de linhas>

## Complexidade

`pontos_ia: <soma das tarefas>` · `pontos_final: <preenchido no planejamento>` · justificativa em uma linha.

## Risco

`risco: baixo | alto` · critérios de `risco-spec.md` que se aplicam (A1 a A9) ou "nenhum" · justificativa em uma linha.

## Descrição
<o que o requisito permite ao usuário, em 2 a 4 frases, na linguagem do documento de requisitos>

## Comportamento do legado
<só em projeto de reconstrução: o que o sistema atual faz hoje, com citação do trecho de origem (arquivo e linha,
trigger, procedure, consulta). Fica no repositório e não vai para o documento de requisitos.>

## Diferenças em relação ao legado
<só em projeto de reconstrução, e só quando a spec propõe que o sistema novo se comporte diferente do atual.
Sem diferença, escreva "Nenhuma: o sistema novo reproduz o comportamento atual.">

| ID | Hoje | No sistema novo | Motivo | Decisão | Fonte no legado |
| --- | --- | --- | --- | --- | --- |
| DL-01 | Quem só pode visualizar abre a cotação e recebe "Acesso Negado". | Quem pode visualizar também abre a cotação. | Defeito: a permissão de visualizar não vale no detalhe. | Ajuste simples, aceito na ata de 2026-12-15 | `<arquivo>:<linha>` |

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
  Ele também decide o tamanho da revisão dos peixinhos (`revisao-spec.md`).
- **Citações sem link.** Outras specs, atas, decisões, protótipos e a MUD são citados pelo caminho entre crases, por
  exemplo `docs/atas/2026-12-09-respostas.md` #12, e não por link Markdown. O `egm-review` acrescenta ao contexto de
  cada peixinho todo arquivo com link na spec, e isso multiplica o custo da revisão. Os trechos que o peixinho precisa
  vão em `specs/<RF>/revisao/contexto.md`.
- **Fonte no legado com faixa de linhas.** Cite `arquivo:inicio-fim`, não o arquivo inteiro, salvo arquivo curto (até
  300 linhas). A revisão monta o excerto do legado a partir dessas faixas.

- Em projeto de reconstrução (`"tipo": "reconstrucao"` em `altis.json`), a fonte da verdade é o comportamento do
  legado. Cada regra cita o trecho do legado que a sustenta, e cada critério de aceite é verificável por um teste de
  caracterização: a mesma entrada no legado e no sistema novo produz o mesmo resultado, exceto nas diferenças listadas.
- **Diferenças em relação ao legado.** Ler o legado revela defeitos: filtro que dá erro, item que some quando a
  descrição tem aspas, "Acesso Negado" para quem só visualiza. A spec pode propor corrigi-los, mas toda diferença
  intencional fica nesta seção, uma por linha, para quem aprova aceitar cada uma sabendo o que muda:
  - **Hoje** e **No sistema novo** descrevem o que o usuário vê, na linguagem do documento de requisitos. Nada de
    arquivo, tabela, trigger, função, consulta ou trecho de código: isso vai só na coluna **Fonte no legado** e em
    **Comportamento do legado**, que ficam no repositório.
  - **Motivo**: defeito, segurança, consistência com outra tela ou decisão do cliente.
  - **Decisão**: correção de defeito e ajuste simples não precisam de MUD e citam quem aceitou (ata com o cliente,
    ou o PO quando o cliente delegou). Diferença que muda escopo, prazo ou custo, ou causa perda de dados, cita a
    `MUD-<PROJETO>-nnn` aprovada. Sem decisão, escreva "a confirmar" e repita o item em **Pendências** como
    bloqueante.
  - Cada diferença tem pelo menos um critério de aceite que descreve o resultado novo.
  - Diferença que não está na seção é defeito, no MR e no QA.
  - Spec com diferença é de alto impacto (critério A1 de `risco-spec.md`) e vai para o arquiteto.
- Cada critério de aceite precisa ser falsificável: alguém consegue mostrar que ele **não** foi atendido.
- Nada no plano de implementação contradiz uma regra `RN`.
- A seção **Plano de implementação** é o limite que o `egm-review` usa para separar a revisão da funcionalidade
  (estágios 5 a 8) da revisão de prontidão para implementação (estágio 9).
