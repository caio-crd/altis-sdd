# GitLab.com no processo

A Altis usa GitLab.com e GitLab CI/CD. O plugin declara o MCP `gitlabpr` (`mcp-gitlabpr`, via `uvx`), que cuida dos
merge requests. O resto vai por `git` e `glab`.

## Quem faz o quê

O `mcp-gitlabpr` só trabalha com MRs do projeto da pasta (lido do remote `origin`). Ele não faz push, não cria
branch e não cuida de issues, rótulos, milestones nem pipelines.

| Operação | Ferramenta |
| --- | --- |
| Listar, ver (com diffs), criar e mesclar MR | MCP `gitlabpr`: `gitlab_listar_mrs`, `gitlab_obter_mr`, `gitlab_criar_mr`, `gitlab_mesclar_mr` |
| Branch, commit e push | `git` |
| Issues, rótulos, milestones | `glab issue`, `glab label`, `glab api projects/:id/milestones` |
| Pipelines e jobs | `glab ci status`, `glab ci view`, `glab ci run` |

`gitlab_mesclar_mr` faz o merge de verdade: chame-a só depois da decisão da pessoa no gate. O MR em rascunho usa o prefixo `Draft:` no título. Passe sempre `pasta` (raiz do workspace) nas ferramentas do MCP.

## Configuração

O servidor lê três variáveis de ambiente, definidas por cada pessoa. Nenhum valor vai para o repositório.

| Variável | Valor |
| --- | --- |
| `GITLAB_API_URL` | `https://gitlab.com` (padrão do plugin) ou a URL do seu GitLab |
| `GITLAB_API_TOKEN` | token pessoal com o escopo `api` (Preferências, Tokens de acesso). Defina validade curta e renove |
| `UV_SYSTEM_CERTS` | `true` (o plugin já define, para usar os certificados do sistema) |

Requisito: `uv` instalado (`brew install uv`). No macOS, apps abertos pelo Dock não herdam o `export` do shell: abra o
`claude` pelo terminal. Para não deixar o token no perfil do shell, guarde-o no Keychain e exporte só na sessão, por exemplo
`export GITLAB_API_TOKEN=$(security find-generic-password -s gitlab-token -w)`.

## Acesso ao restante (`glab`)

O `glab` usa o mesmo token.

1. Instale e autentique: `brew install glab`, depois `glab auth login --hostname gitlab.com` com o token acima
   (escopos `api` e `write_repository`). O `glab auth setup-git` configura o `git` para fazer push com ele.
   O `glab` vem com `git_protocol` em `ssh`. Sem chave SSH, rode `glab config set git_protocol https --host gitlab.com`
   antes do `glab auth setup-git`, senão o push falha.
2. Confira com `glab auth status` e `glab repo view <grupo/projeto>`.
3. Comandos mais usados:

| Operação | Comando |
| --- | --- |
| Criar issue | `glab issue create -t "<título>" -l "<rótulos>" -m "<milestone>"` |
| Rótulo e milestone | `glab label create`, `glab api projects/:id/milestones -f title=vX.Y.Z` |
| Branch e push | `git switch -c rf/<RF>` e `git push -u origin rf/<RF>` |
| Pipeline e jobs | `glab ci status`, `glab ci view`, `glab ci run` |
| Issues abertas | `glab issue list -l "status::*"` |

4. Mesmas regras de gate: merge, aprovação, tags e jobs de deploy só com a decisão da pessoa.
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
