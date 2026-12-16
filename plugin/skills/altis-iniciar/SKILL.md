---
name: altis-iniciar
description: Abre um projeto no processo SDD da Altis a partir do documento de contratação aprovado (PTEC, PECOM ou plano de trabalho). Cria altis.json, as pastas e o índice de specs. Use quando a pessoa disser "iniciar projeto", "configurar o projeto na Altis", "projeto aprovado" ou quando altis.json não existir.
---

# altis-iniciar — abrir o projeto

Leia `principios.md` e `projeto.md` em `referencias/` na raiz do plugin
(Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).

## Passos

1. **Documento de contratação.** Peça o arquivo (PTEC, PECOM ou plano de trabalho). Copie para `docs/origem/` sem editar.
   Se a pessoa só tiver um link, registre o link em `altis.json` e peça uma cópia para a pasta.
2. **Dados do projeto.** Pergunte, numa única mensagem, o que não estiver no documento: sigla do projeto (usada nos IDs,
   por exemplo `TUTUBE`), nome, cliente, projeto no GitLab.com, branch base, branches dos ambientes e nomes dos papéis
   (gerente, arquiteto, PO ou Scrum Master, QA, design) e quem aprova a spec de baixo risco (`aprovacao.specBaixoRisco`,
   padrão `automatica`; ver `risco-spec.md`). Campos sem resposta ficam vazios.
2.1 **Concepção.** Se houve Concepção, mova a pasta `docs/concepcao/` (atas e análise técnica) para o repositório do
   projeto sem editar e use a análise técnica para preencher o que der dos dados acima.
3. **Estrutura.** Crie `altis.json`, `docs/projeto/`, `docs/atas/`, `docs/decisoes/`, `docs/historico.md` e `specs/indice.md`
   conforme `projeto.md`. Mostre a árvore criada antes de gravar e grave só com a confirmação.
4. **Gate: confirmar documento de contratação.** Registre em `docs/historico.md` quem confirmou e quando. A skill não
   confirma sozinha.
5. **Próximo passo.** Sugira a abertura com o cliente (kickoff, TAP e plano de execução) e, depois, `altis-analisar`.

## Não fazer

- Não criar projetos nem issues no GitLab sem pedido explícito.
- Não resumir nem reinterpretar o documento de contratação dentro de `docs/origem/`.
