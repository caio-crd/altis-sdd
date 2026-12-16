---
name: altis-especificar
description: Escreve ou atualiza a spec de um requisito (M01-RF-001) com o elefante, usando egm-draft e o modelo de spec da Altis, a partir de uma ata do cliente ou de um brainstorm interno com a IA. Divide o requisito em tarefas pontuadas e classifica o risco. Use quando a pessoa disser "especificar o requisito", "escrever a spec", "refinar o RF", "detalhar o item", "brainstorm do requisito" ou trouxer um esclarecimento do cliente para um RF.
---

# altis-especificar — spec do requisito (elefante)

## Antes de começar

1. Leia `principios.md`, `gates.md` e `projeto.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.
3. Leia `spec.md`, `ids.md`, `estimativa.md` e `risco-spec.md` em `referencias/`.

## Passos

1. **Qual RF.** Identifique o RF pelo ID ou título em `specs/indice.md`. Se for um RF novo, atribua o próximo número
   conforme `ids.md` e confirme com a pessoa.
2. **Esclarecimento, ajuste simples ou mudança?** (princípio 4)
   - **Esclarecimento** ou **ajuste simples** (corrigir um defeito do sistema atual, um texto, uma validação, um
     filtro): siga sem MUD e registre a decisão, com quem aceitou, em **Decisões e alternativas** ou, em reconstrução,
     em **Diferenças em relação ao legado**.
   - **Mudança** (altera escopo, prazo ou custo, ou causa perda de dados) sem MUD autorizado: **pare**. Crie só a
     lista de impactos para a formalização e marque o RF como bloqueado em `specs/indice.md`.
   - Na dúvida, pergunte ao gerente ou ao PO. Não abra MUD por conta própria para um ajuste simples.
2.1 **Entrada: ata ou brainstorm interno.** A spec parte de uma ata do cliente (`docs/atas/`) ou de um brainstorm interno.
   Sem ata, e com o item dentro do escopo, rode `egm-brainstorm` (`/egm:egm-brainstorm` no Claude Code) com o
   contexto do item e grave o resultado em `docs/brainstorm/AAAA-MM-DD-tema.md`, com quem participou. O campo **Origem**
   aponta para a ata ou para esse arquivo. Comportamento que o brainstorm criou e o cliente não viu é critério A8 de
   `risco-spec.md`; o que mudar escopo, prazo ou custo segue o passo 2.
3. **Contexto do elefante.** Leia a spec atual (se existir), as atas e decisões ligadas ao RF, o protótipo aplicável,
   o documento de arquitetura e o código relevante.
4. **Rascunho com o EGM.** Chame `egm-draft` (`/egm:egm-draft` no Claude Code; selecione no Codex) pedindo que o
   documento siga **exatamente** as seções do modelo em `referencias/spec.md` e seja gravado em
   `specs/<RF>/spec.md`. O plano de implementação deve citar os arquivos reais do repositório.
   Em projeto de **reconstrução** (`tipo: reconstrucao` em `altis.json`), antes do rascunho leia no legado o código,
   as triggers, as procedures e as consultas do RF. Preencha **Fonte no legado** e **Comportamento do legado** com
   citações (arquivo e linha). O que o código não deixa claro vira pergunta em **Pendências** para a referência
   técnica do cliente, nunca suposição.
   Defeitos achados no legado não são corrigidos em silêncio. Para cada um que a spec propõe corrigir, e para qualquer
   outro comportamento que o sistema novo terá diferente do atual, escreva uma linha em **Diferenças em relação ao
   legado** (regras em `referencias/spec.md`): o que o usuário vê hoje, o que verá no sistema novo, o motivo e a
   decisão. Quando a decisão ainda não existe, pergunte ao cliente pela ata, com a proposta e a opção de manter igual,
   e deixe a linha "a confirmar" em **Pendências**.
5. **Conferência da Altis**, antes de entregar:
   - todo critério de aceite é falsificável;
   - toda regra tem ID `RN-nnn` novo ou reutilizado;
   - nada foi deduzido: o que falta está em **Pendências**;
   - o campo **Origem** aponta para atas ou decisões reais, pelo caminho entre crases e sem link Markdown (link faz a
     revisão ler o arquivo inteiro; ver `revisao-spec.md`);
   - em reconstrução, **Fonte no legado** cita faixas de linhas (`arquivo:inicio-fim`), não arquivos inteiros;
   - em reconstrução, toda regra cita o trecho do legado e todo critério pode ser verificado comparando legado e
     sistema novo com a mesma entrada;
   - em reconstrução, todo ponto em que a spec se afasta de **Comportamento do legado** está em **Diferenças em
     relação ao legado**, com decisão e com um critério de aceite que descreve o resultado novo;
   - **Descrição**, **Diferenças**, **Regras** e **Critérios** falam do que o usuário vê: arquivo, tabela, trigger,
     função ou trecho de código só na coluna **Fonte no legado** e em **Comportamento do legado**, que não vão para o
     cliente.
5.1 **Tarefas e complexidade.** Divida o plano de implementação em tarefas (`<RF>-T01`…), cada uma uma unidade de trabalho
   do desenvolvedor, e proponha os pontos de cada tarefa (escala em `estimativa.md`). Tarefa acima de 13 pontos é um
   requisito: divida. O campo **Complexidade** da spec é a soma. A equipe ajusta no planejamento. Não use créditos de
   IA como medida.
5.2 **Risco.** Classifique a spec pelos critérios de `risco-spec.md` e preencha o campo **Risco** com os critérios que se
   aplicam. Na dúvida, alto.
6. Atualize `specs/indice.md` (status `em revisão`, RNs e pendências) e crie a branch `rf/<RF>-<resumo>`.
7. **Próximo passo.** `altis-revisar-spec` com o caminho da spec.

## Trilha leve

Para bug, ajuste pequeno ou refactor, não use esta skill: use `egm-lite` direto e depois `altis-mr`.
