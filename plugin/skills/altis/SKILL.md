---
name: altis
description: Guia do processo SDD da Altis. Mostra em que etapa o projeto está, o que falta para o próximo gate e qual skill usar. Use quando a pessoa disser "onde estou?", "próxima etapa", "o que falta?", "como funciona o processo?" ou não souber qual skill chamar.
---

# altis — guia do processo

## Antes de começar

1. Leia `principios.md`, `gates.md`, `projeto.md`, `fluxo.md` e `risco-spec.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir e houver `docs/concepcao/`, o projeto está na Concepção: siga
   `altis-conceber`. Se não existir nada, pergunte se os requisitos estão maduros: sim, `altis-iniciar`; não,
   `altis-conceber`.

## O que fazer

1. Leia `specs/indice.md` e liste os RFs por status: rascunho, em revisão, aprovada, implementada.
2. Verifique no GitLab (MCP `gitlab`) os MRs abertos, o estado do último pipeline de cada ambiente e as issues do
   projeto (rótulos de status, sprint, milestone e pontos; ver `gestao.md`). Se o MCP não responder, use só o
   repositório e diga que o andamento das issues ficou de fora.
3. Para cada item, use as transições de `fluxo.md` e descubra **o que pode rodar agora**. Cada requisito segue a sua
   linha, e um gate pendente bloqueia só o item dele.
4. Responda em até 15 linhas:
   - a fase atual (Concepção, Preparação, Sprint ou Release) e, na sprint, a sprint e a release em andamento;
   - os itens parados num gate, quem precisa decidir (ver `gates.md`) e o que está bloqueado por mudança de escopo
     ou por pendência do cliente;
   - o que pode rodar agora, por item, com a skill que executa;
   - o que está em paralelo: refinamento de um lado e execução do outro.
5. Se `fluxo.md` não cobrir a situação, diga isso e pergunte, sem inventar a próxima etapa.

## Mapa das skills

| Etapa | Skill |
| --- | --- |
| Concepção: atas → análise técnica que alimenta o TAP (com `egm-brainstorm` e, no legado, Reversa) | `altis-conceber` |
| Abrir o projeto | `altis-iniciar` |
| Análise inicial (com `egm-brainstorm`) | `altis-analisar` |
| Saídas iniciais suficientes · base para a primeira sprint | `altis-prontidao` |
| Conversa com o cliente → ata | `altis-ata` |
| Escrever a spec de um RF (com `egm-draft`) | `altis-especificar` |
| Revisar a spec com peixinhos (com `egm-review`) e aprovar a de baixo risco | `altis-revisar-spec` |
| Implementar uma spec aprovada | `altis-desenvolver` |
| Abrir o MR com revisão sem contexto | `altis-mr` |
| Liberar para a homologação interna | `altis-liberar` |
| Executar o caderno e registrar evidências | `altis-qa-executar` |
| Publicar na homologação do cliente | `altis-homologar` |
| Classificar o retorno do cliente | `altis-retorno` |
| Planejar a sprint, status e review (issues do GitLab) | `altis-status` |
| Protótipo navegável das telas a partir das specs | `altis-prototipar` |
| Preparação técnica: arquitetura, repositório | `altis-arquitetura` |
| Pipeline e runners do GitLab CI/CD | `altis-ci` |
| Documentos do cliente (TAP, PE, EA, PR, UX, MAN, DEP, TAG) | `altis-documento` |
| Compilar o documento de requisitos | `altis-requisitos` |
| Caderno de testes | `altis-qa-caderno` |
| Formalizar uma mudança de escopo | `altis-mudanca` |
| Fechar a release (versão testável) | `altis-pacote` |

O site do processo, com o fluxo completo, está em https://caio-crd.github.io/altis-sdd/.
