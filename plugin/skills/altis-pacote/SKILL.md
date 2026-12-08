---
name: altis-pacote
description: Monta a release (versão testável)  para o cliente, com o documento de Entregas, versões e testes (ENT), changelog, tag no GitLab e resultado dos testes, e gera o PDF e o DOCX. Use quando a pessoa disser "fechar a versão", "pacote da versão", "registro de entrega" ou antes de altis-homologar.
---

# altis-pacote — release testável: entregas, versões e testes

## Antes de começar

1. Leia `principios.md`, `gates.md`, `projeto.md` e `documentos.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.

## Passos

0. A entrega ao cliente é por **release**, não por tarefa nem por sprint: um item isolado pode não ser testável sozinho. Agrupe itens que formem algo que o cliente consiga testar.
1. Pergunte a versão (ex.: `1.2.0`) se não foi dita. Confira que `altis-qa-executar` já rodou para ela e que o
   caderno de testes cobrindo a versão foi aprovado pelo cliente. Se faltar algo, pare e diga o quê.
2. Liste o que entra: MRs integrados desde a última tag (`gitlab_listar_mrs` com `estado=merged` ou `git log <tag-anterior>..HEAD`), RFs e
   correções ligados a cada MR, MUDs aprovadas incluídas.
3. Crie `docs/projeto/13-entregas/<versao>.md` a partir do template, com `identificador: ENT-<PROJETO>-nnn`
   (sequencial por release) e preencha:
   - itens entregues por RF, com a referência do MR;
   - resultado da execução dos CTs (aprovado, reprovado, bloqueado, pendente), com link da evidência;
   - defeitos conhecidos e o que fica para a próxima versão;
   - instruções para o cliente testar e prazo de avaliação (30 dias, salvo o que o plano de execução disser).
4. Acrescente a versão no `CHANGELOG.md` do projeto.

## Gerar PDF e DOCX

```sh
python3 "${CLAUDE_PLUGIN_ROOT}/scripts/gerar_documento.py" ARQUIVO.md   # Codex: ../../scripts/ a partir desta skill
```

Precisa de `pandoc`, `libreoffice`, `python3-yaml`, `python3-docx` e `poppler-utils`. Sem essas ferramentas na máquina,
não instale nada: diga que o job `altis-documentos` do GitLab CI gera os arquivos no próximo push
(`ci/documentos.gitlab-ci.yml`). A saída fica em `dist/documentos/<identificador>_v<versao>.pdf` e `.docx`.

## Gate e tag

**Gate: Fechar a release** (gerente). Mostre a release e espere a confirmação. Depois:

0. Feche o milestone da versão no GitLab.
1. Crie a tag `v<versao>` na branch de homologação do cliente (`altis.json` → `ambientes.homologacaoCliente.branch`).
2. Sugira `altis-homologar` para o deploy no ambiente do cliente. O retorno do cliente entra por `altis-retorno`.
