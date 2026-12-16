---
name: altis-analisar
description: Conduz a análise inicial do projeto com o elefante (egm-brainstorm) e monta o backlog inicial por módulo com IDs M e RF. Use quando a pessoa disser "análise inicial", "montar o backlog", "descoberta do projeto" ou "entender o que o cliente precisa".
---

# altis-analisar — análise inicial (elefante)

## Antes de começar

1. Leia `principios.md`, `gates.md` e `projeto.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.
3. Leia `ids.md`, `estimativa.md` e `reversa.md` em `referencias/`.

## Passos

1. **Contexto do elefante.** Leia o documento de contratação (`docs/origem/`), o TAP e a ata do kickoff
   (`docs/projeto/`), a análise técnica da Concepção (`docs/concepcao/`, quando houve), a saída do Reversa
   (`docs/legado/reversa/`, quando houver legado) e as decisões já registradas (`docs/decisoes/`). Diga à pessoa o que
   leu. Se houve Concepção, parta dela: a análise inicial confirma e detalha, não recomeça.
   Em reconstrução de legado sem documentação e sem saída do Reversa, proponha rodá-lo antes (ver `reversa.md`).
2. **Brainstorm.** Chame a skill `egm-brainstorm` do plugin Elephant-Goldfish (`/egm:egm-brainstorm` no Claude Code;
   selecione `egm-brainstorm` no Codex) passando como contexto os arquivos acima e este objetivo: entender necessidades,
   módulos, componentes, tecnologias e alternativas, **sem escrever código**. Se o plugin `egm` não estiver
   instalado, pare e indique a instalação no README do plugin Altis.
3. **Backlog inicial.** A partir do concept brief do brainstorm, escreva `specs/indice.md` com:
   - módulos `M01`, `M02`… com uma descrição macro cada (Módulo > Requisito > Tarefa; ver `estimativa.md`);
   - RFs conhecidos `M01-RF-001`… com título e status `rascunho`;
   - dúvidas abertas, cada uma marcada como **bloqueia o início** ou **pode esperar as sprints**;
   - hipóteses técnicas que pedem POC.
4. **Decisões.** Cada decisão técnica tomada vira um arquivo em `docs/decisoes/AAAA-MM-DD-titulo.md` com contexto,
   decisão, alternativas e consequências.
5. **Issues do GitLab.** Proponha uma issue por RF conhecido, conforme `gestao.md`. Crie as issues só depois da confirmação da pessoa, uma vez para o lote.
6. **Próximo passo.** Se houver hipótese técnica, sugira a POC. Senão, `altis-prontidao` no modo `base-inicial`.

## Não fazer

- Não especificar todos os módulos agora: a análise inicial entrega uma base suficiente, não o backlog completo.
- Não preencher regra de negócio que o cliente não disse. Vira dúvida.
