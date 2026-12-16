---
name: altis-conceber
description: Conduz a fase de Concepção, antes do TAP, para projetos com requisitos imaturos. Lê as atas das reuniões com o cliente, faz o brainstorm técnico com o elefante (egm-brainstorm) e escreve a análise técnica que alimenta o TAP. Use quando a pessoa disser "concepção", "pré-projeto", "análise técnica", "o cliente ainda não sabe o que quer" ou "preparar a proposta".
---

# altis-conceber — concepção (pré-projeto)

## Antes de começar

1. Leia `principios.md`, `gates.md`, `analise-tecnica.md`, `estimativa.md` e `reversa.md` em `referencias/` na raiz do
   plugin (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Esta skill **não** exige `altis.json`: a Concepção acontece antes do TAP e, muitas vezes, antes do contrato. Trabalhe
   em `docs/concepcao/` no repositório do projeto, ou numa pasta de trabalho se o repositório ainda não existir.

## Passos

1. **Atas.** Junte as atas das reuniões de concepção em `docs/concepcao/atas/` (uma transcrição ou nota crua vira ata
   com `altis-ata`). Sem ata, pare: a Concepção parte do que o cliente disse. Diga à pessoa o que leu.
2. **Legado.** Se o projeto reconstrói ou evolui um sistema sem documentação, proponha rodar o Reversa numa cópia do
   legado, conforme `reversa.md`, e use `_reversa_sdd/` (copiado para `docs/legado/reversa/`) como entrada. Não rode o
   Reversa sem a confirmação da pessoa.
3. **Brainstorm.** Chame `egm-brainstorm` (`/egm:egm-brainstorm` no Claude Code; selecione no Codex) com as atas, os
   documentos do cliente e a saída do Reversa. Objetivo: entender o problema, os módulos candidatos, a direção técnica
   e as alternativas, **sem escrever código**. Compare a direção técnica com a stack padrão da Altis quando ela existir.
4. **Análise técnica.** Escreva `docs/concepcao/analise-tecnica.md` seguindo `analise-tecnica.md`: escopo dentro e fora,
   módulos e requisitos candidatos com a maturidade de cada um, direção técnica, estimativa macro em pontos com a
   incerteza, riscos, hipóteses para POC e dúvidas. Marque cada dúvida como **bloqueia o TAP** ou **pode esperar a
   análise inicial**.
5. **Revisão sem contexto.** Peça a um peixinho (subagente sem a conversa) que leia só a análise técnica e explique de
   volta o projeto. O que ele não entender volta para o passo 4. Sem subagente, avise que a revisão não foi feita.
6. **Gate: concepção suficiente** (gerente e arquiteto). Mostre a análise e a recomendação: seguir para a proposta ou
   o TAP, ou fazer outra rodada com o cliente. A skill não decide. Registre a decisão no fim da análise técnica.
7. **Próximo passo.** Com o gate decidido, o gerente leva a seção **O que vai para o TAP** para a proposta ou para o
   TAP. Com o contrato aprovado, `altis-iniciar`, que importa `docs/concepcao/`.

## Não fazer

- Não criar IDs `RF` definitivos, issues nem branches: os IDs nascem em `altis-analisar`, depois do TAP.
- Não especificar requisitos. A Concepção decide se e como o projeto começa, não o detalhe de cada item.
- Não preencher o que o cliente não disse. Vira dúvida.
