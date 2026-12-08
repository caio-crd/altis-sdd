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

## O que as skills podem fazer sem gate

Ler projetos, arquivos, MRs, issues, pipelines e jobs; criar branch; abrir MR em rascunho; comentar em MR; criar issue.

## O que exige gate ou confirmação

Merge, aprovação de MR, disparo de job de deploy, criação de tag e qualquer mudança de configuração do projeto.
