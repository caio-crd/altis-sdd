# GitLab.com no processo

A Altis usa GitLab.com e GitLab CI/CD. As skills acessam o GitLab pelo MCP `gitlab` declarado no plugin e, quando ele
não estiver disponível, pelo `glab` na linha de comando, se instalado.

## Convenções

- Branch do item: `rf/M02-RF-005-compartilhar-videos` (spec e código) ou `bug/<issue>-<resumo>`.
- MR da spec: título `spec: M02-RF-005 — Compartilhar vídeos`; contém só `specs/` e `docs/`.
- MR do código: título `feat: M02-RF-005 — Compartilhar vídeos`; descrição com link da spec, caminho de leitura,
  evidências (testes, pipeline) e critérios de aceite marcados.
- Defeitos do QA e do cliente: issues com rótulo `bug` e o RF afetado no título.
- Releases: milestone `vX.Y.Z` no GitLab e tag `vX.Y.Z` na branch da homologação do cliente.
- Backlog, sprint e pontos: issues, rótulos e peso, conforme `gestao.md`.

## Vários itens ao mesmo tempo

- Um requisito, uma branch, um MR, uma issue. Dois RFs nunca compartilham branch.
- `specs/indice.md` é atualizado por quem fecha o MR do RF, para evitar conflito entre itens em paralelo. Em conflito
  no índice, resolva mantendo as linhas de todos os RFs.
- Um gate pendente bloqueia só o RF dele. A aprovação de um item não depende da de outro, salvo dependência declarada
  na spec.
- Mudanças em `docs/projeto/` seguem o mesmo MR do item que as causou.

## O que as skills podem fazer sem gate

Ler projetos, arquivos, MRs, issues, pipelines e jobs; criar branch; abrir MR em rascunho; comentar em MR; criar issue.

## O que exige gate ou confirmação

Merge, aprovação de MR, disparo de job de deploy, criação de tag e qualquer mudança de configuração do projeto.
