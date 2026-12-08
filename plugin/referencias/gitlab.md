# GitLab.com no processo

A Altis usa GitLab.com e GitLab CI/CD. As skills acessam o GitLab pelo MCP `gitlab` declarado no plugin e, quando ele
não estiver disponível ou a autenticação OAuth falhar, pelo `glab` na linha de comando. Onde uma skill diz "MCP `gitlab`",
leia "MCP ou `glab`".

## Acesso sem o MCP (`glab`)

O MCP só aceita OAuth com escopo `mcp`. Um token pessoal não serve para ele, mas serve para o `glab` e para o `git`.

1. Instale e autentique: `brew install glab`, depois `glab auth login --hostname gitlab.com` com um token pessoal de
   escopos `api` e `write_repository`. O `glab auth setup-git` configura o `git` para fazer push com o mesmo token.
   O `glab` vem com `git_protocol` em `ssh`. Sem chave SSH, rode `glab config set git_protocol https --host gitlab.com`
   antes do `glab auth setup-git`, senão o push falha.
2. Confira com `glab auth status` e `glab repo view <grupo/projeto>`.
3. Operações equivalentes:

| Operação | Comando |
| --- | --- |
| Criar issue | `glab issue create -t "<título>" -l "<rótulos>" -m "<milestone>"` |
| Rótulo e milestone | `glab label create`, `glab api projects/:id/milestones -f title=vX.Y.Z` |
| Branch e push | `git switch -c rf/<RF>` e `git push -u origin rf/<RF>` |
| MR em rascunho | `glab mr create --draft -t "<título>" -d "<descrição>"` |
| Pipeline e jobs | `glab ci status`, `glab ci view`, `glab ci run` |
| Issues e MRs abertos | `glab issue list -l "status::*"`, `glab mr list` |

4. Mesmas regras de gate: `glab mr merge`, `glab mr approve`, tags e jobs de deploy só com a decisão da pessoa.
5. Peso de issue é recurso Premium. No plano Free, registre os pontos com o rótulo `pontos::N`.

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

## Se o OAuth do MCP for recusado

Mensagem típica: "Got new credentials, but plugin:altis:gitlab rejected them on reconnect". Causa provável: cadastros
duplicados do cliente no GitLab. Em Preferências, Aplicativos, revogue todas as entradas
"[Unverified Dynamic Application] Claude Code (plugin:altis:gitlab)". Depois rode `claude mcp remove gitlab` se
existir uma entrada local com o mesmo nome, reinicie o Claude Code e reautentique em `/mcp`. O GitLab limita o cadastro
a 10 por hora por IP, então evite repetir a tentativa em sequência. Se continuar recusando, use o `glab`.
