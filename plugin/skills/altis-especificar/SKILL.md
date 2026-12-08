---
name: altis-especificar
description: Escreve ou atualiza a spec de um requisito (M01-RF-001) com o elefante, usando egm-draft e o modelo de spec da Altis. Use quando a pessoa disser "especificar o requisito", "escrever a spec", "refinar o RF", "detalhar o item" ou trouxer um esclarecimento do cliente para um RF.
---

# altis-especificar — spec do requisito (elefante)

## Antes de começar

1. Leia `principios.md`, `gates.md` e `projeto.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.
3. Leia `spec.md` e `ids.md` em `referencias/`.

## Passos

1. **Qual RF.** Identifique o RF pelo ID ou título em `specs/indice.md`. Se for um RF novo, atribua o próximo número
   conforme `ids.md` e confirme com a pessoa.
2. **Mudança ou esclarecimento?** Se o pedido altera escopo, prazo ou custo e não há MUD autorizado, **pare**: crie só a
   lista de impactos para a formalização e marque o RF como bloqueado em `specs/indice.md`.
3. **Contexto do elefante.** Leia a spec atual (se existir), as atas e decisões ligadas ao RF, o protótipo aplicável,
   o documento de arquitetura e o código relevante.
4. **Rascunho com o EGM.** Chame `egm-draft` (`/egm:egm-draft` no Claude Code; selecione no Codex) pedindo que o
   documento siga **exatamente** as seções do modelo em `referencias/spec.md` e seja gravado em
   `specs/<RF>/spec.md`. O plano de implementação deve citar os arquivos reais do repositório.
   Em projeto de **reconstrução** (`tipo: reconstrucao` em `altis.json`), antes do rascunho leia no legado o código,
   as triggers, as procedures e as consultas do RF. Preencha **Fonte no legado** e **Comportamento do legado** com
   citações (arquivo e linha). O que o código não deixa claro vira pergunta em **Pendências** para a referência
   técnica do cliente, nunca suposição.
5. **Conferência da Altis**, antes de entregar:
   - todo critério de aceite é falsificável;
   - toda regra tem ID `RN-nnn` novo ou reutilizado;
   - nada foi deduzido: o que falta está em **Pendências**;
   - o campo **Origem** aponta para atas ou decisões reais;
   - em reconstrução, toda regra cita o trecho do legado e todo critério pode ser verificado comparando legado e
     sistema novo com a mesma entrada.
5.1 **Complexidade.** Proponha os pontos do requisito (escala em `estimativa.md`) e grave no campo **Complexidade** da spec. A equipe ajusta no planejamento. Não use créditos de IA como medida.
6. Atualize `specs/indice.md` (status `em revisão`, RNs e pendências) e crie a branch `rf/<RF>-<resumo>`.
7. **Próximo passo.** `altis-revisar-spec` com o caminho da spec.

## Trilha leve

Para bug, ajuste pequeno ou refactor, não use esta skill: use `egm-lite` direto e depois `altis-mr`.
