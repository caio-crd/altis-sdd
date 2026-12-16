---
name: altis-ata
description: Transforma a transcrição ou as notas de uma conversa com o cliente em ata, decisões e dúvidas, e classifica cada pedido em esclarecimento, ajuste simples, mudança ou dúvida. Use quando a pessoa disser "fazer a ata", "reunião com o cliente", "transcrição da reunião" ou colar notas de uma conversa.
---

# altis-ata — ata de análise

## Antes de começar

1. Leia `principios.md`, `gates.md` e `projeto.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.

## Passos

1. Peça a transcrição, as notas ou o link da reunião. Pergunte data, participantes e assunto se não estiverem no texto.
2. Escreva a ata em `docs/projeto/atas/AAAA-MM-DD-assunto.md` com:
   - participantes, data, assunto;
   - **decisões** (o que foi acordado, com quem decidiu);
   - **pedidos do cliente**, cada um classificado:
     - **esclarecimento**: detalha algo já acordado → indica o RF afetado;
     - **ajuste simples**: muda um detalhe sem mexer no compromisso (corrigir defeito do sistema atual, texto,
       validação, filtro) → indica o RF afetado e quem aceitou; não precisa de MUD;
     - **mudança**: altera escopo, prazo ou custo, ou causa perda de dados → precisa de formalização (MUD) antes de
       qualquer execução;
     - **dúvida**: falta informação → fica pendente com responsável;
   - **pendências** com responsável e prazo, quando ditos na reunião.
3. Só registre o que foi dito. Onde a transcrição for ambígua, marque "a confirmar" em vez de interpretar.
4. **Gate: validar ata** (decisão do gerente; a skill recomenda). Se não houver nenhum pedido classificado como
   **mudança**, recomende a publicação. Se houver, destaque isso ao gerente. Publique só após a confirmação dele.
5. Grave a ata em `docs/atas/AAAA-MM-DD-assunto.md` no repositório e mostre o texto para a pessoa.
6. **Próximo passo.** Para cada esclarecimento e ajuste simples, sugira `altis-especificar` no RF afetado. Para cada mudança, sugira a
   formalização (documento MUD).
