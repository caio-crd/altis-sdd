# Revisão da spec: tamanho, contexto e rodadas

Usado por `altis-revisar-spec`. Situação: **em teste no piloto** (plugin 0.5.0, dezembro de 2026).

No piloto NSALES, a revisão de uma spec chegou a levar mais de 12 minutos e boa parte da cota de tokens da pessoa. O
custo vinha de três lugares: cada peixinho lia muito mais do que a spec precisava (o `egm-review` acrescenta ao contexto
todo arquivo com link na spec, e a skill mandava ler `docs/projeto/` inteiro), o peixinho de legado explorava arquivos
do sistema atual com centenas de KB, e o modo interativo do `egm-review` repete a crítica até duas rodadas seguidas
sem achado (até cinco rodadas por estágio).

O que este arquivo muda, sem trocar o modelo dos peixinhos (eles usam o mesmo modelo da sessão) e sem abrir mão das
duas regras de sempre: **sem subagente, sem revisão**, e **uma pessoa decide o gate** (salvo a aprovação automática
de baixo risco, em `risco-spec.md`).

## 1. Revisão proporcional ao risco

Antes de chamar os peixinhos, confira o campo **Risco** da spec contra os critérios **A1 a A8** de `risco-spec.md`.
Pode subir o risco, nunca baixar. Escolha o perfil:

| Perfil | Quando | Leitores da primeira rodada | Peixinhos |
| --- | --- | --- | --- |
| **Baixo risco** | Nenhum critério de A1 a A8 | Estágio 6 (compreensão), estágio 7 só com o crítico de design, estágio 9 só com o de prontidão | 3 |
| **Alto impacto** | Algum critério de A1 a A8 | Os cinco estágios do `egm-review` (5 a 9), com todos os leitores de cada estágio | 10 |
| **Reconstrução** (soma ao perfil) | `tipo: reconstrucao` em `altis.json` | Mais o leitor de fidelidade ao legado (`referencias/revisores/fidelidade-legado.md`) | +1 |

- Em todos os perfis, cada estágio roda **uma vez**, em passada única, como no modo `uninterrupted` do `egm-review`
  (para o alto impacto, chame o `egm-review` com `Step: uninterrupted`). Não use o modo interativo nem o
  `egm-review-loop` até convergir: a repetição fica a cargo da regra de rodadas (seção 3).
- Chame os leitores por despacho direto, sem o `egm-synthesizer`, que seria mais um subagente por estágio. O
  elefante junta os relatórios no consolidado.
- No baixo risco, a estrutura da spec é conferida sem peixinho: rode `compilar_requisitos.py` num diretório temporário.
  Seção faltando ou detalhe do legado no texto do cliente é achado.
- Se a revisão mostrar que algum critério de A1 a A8 se aplica, a spec vira de alto impacto: rode **só** os leitores do
  perfil alto que ainda não rodaram, uma vez, sobre a spec atual. Não refaça os que já rodaram.

## 2. Contexto mínimo por peixinho

O peixinho lê só o que a spec precisa. Antes da primeira rodada, o elefante monta `specs/<RF>/revisao/contexto.md`,
de no máximo 15 KB, com:

1. as regras `RN` e os critérios de outras specs que esta spec cita, copiados com o ID (só as linhas, não a spec inteira);
2. a `MUD-<PROJETO>-nnn` que ela cita, inteira se for curta, ou só a parte que trata deste RF;
3. os itens de ata e as decisões citados em **Origem**, uma linha cada, com o arquivo;
4. o trecho da arquitetura que o plano de implementação usa (camadas, padrões, nomes de pastas), não o documento todo;
5. no fim, a lista do que ficou de fora, para o peixinho saber que existe e marcar "não verificado" se precisar.

O `GoldfishContext` passado ao `egm-review` é só `referencias/spec.md` do plugin e esse `contexto.md`. Não passe
`docs/projeto/` inteiro, o documento de requisitos nem outras specs inteiras. O estágio 6 (compreensão) continua sem
contexto nenhum, como manda o EGM.

Como o `egm-review` acrescenta ao contexto todo arquivo local com link na spec, a spec cita outras specs, atas,
decisões e protótipos **pelo caminho entre crases**, não por link Markdown (regra em `spec.md`). Se a spec tiver links,
troque por crases antes da revisão.

**Legado.** O leitor de fidelidade não explora o sistema atual. O elefante monta um excerto só com os trechos citados em
**Fonte no legado** e em **Comportamento do legado** (arquivo e intervalo de linhas, com 10 linhas de folga em volta)
e grava em `revisao/<RF>/legado.md` dentro da pasta da cópia do legado, fora do Git (no piloto NSALES,
`_entrada/revisao/<RF>/legado.md`), porque o código do legado não entra no repositório. Arquivo
citado inteiro entra só se tiver até 300 linhas; acima disso, peça a faixa de linhas à spec. O leitor pode abrir no
máximo 3 trechos fora do excerto, por busca, e lista quais abriu.

## 3. Rodadas

1. **Rodada 1.** Os leitores do perfil, em paralelo quando o ambiente permitir.
2. **Tratamento.** `egm-resolve` sobre o relatório consolidado. Aplique só as correções que a pessoa aprovar.
3. **Rodada 2 só com bloqueio.** Se a rodada 1 teve achado 🔴 bloqueante, rode de novo **só os leitores que
   levantaram bloqueio**, sobre a spec corrigida, uma vez. Sem bloqueio, não há rodada 2: o elefante confere as
   correções dos achados 🟡 e lista no MR o que mudou.
4. **Sem rodada 3.** Bloqueio que sobra na rodada 2, ou achado contestado sem resolução, é o critério A9: a spec vai
   para o arquiteto com o achado aberto no MR.

## 4. Relatórios curtos

Cada peixinho recebe no pedido estas regras de formato:

- **Achados primeiro.** Nada de resumo da spec, elogio ou repetição do que ela diz.
- No máximo **10 achados** por leitor, do mais grave para o menos: 🔴 bloqueia (Blocker), 🟡 deve ser corrigido (Major), 🟢 sugestão (Nit).
  Se houver mais, cite só a contagem dos 🟢 que ficaram de fora.
- Cada achado em até 3 linhas: seção da spec e uma citação curta (até 15 palavras), o problema em uma frase e a
  correção proposta em uma frase.
- Relatório de cada leitor com até 60 linhas. Na compreensão, cada paráfrase exigida pelo EGM tem até 120 palavras.
- O relatório consolidado (`consolidated_review_report.md`) tem até 40 linhas: tabela de rodadas (leitores, 🔴, 🟡,
  🟢), achados resolvidos, contestados e limites da revisão.

## 5. Registro no MR

A descrição do MR da spec informa o perfil usado, os leitores de cada rodada e se houve rodada 2. Assim o arquiteto
sabe o que foi revisado e o histórico calibra os perfis.
