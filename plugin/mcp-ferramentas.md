# Ferramentas e servidores MCP

O plugin declara todas as ferramentas que a Altis usa no processo. A gestão saiu do Notion em 08/12/2026 e passou para o GitLab Issues, em teste. Uma ferramenta pode estar ativa (as skills usam),
declarada (o MCP está configurado, mas as skills ainda não dependem dele) ou pendente (ainda não há MCP escolhido).

| Ferramenta | Situação | MCP | Uso |
| --- | --- | --- | --- |
| GitLab.com | Ativo | `gitlabpr` (`mcp-gitlabpr`, stdio via `uvx`) para MRs; `git` e `glab` para o resto | Repositório, MRs |
| GitLab CI/CD | Ativo | `glab ci` | Pipelines, jobs, deploy com gate |
| GitLab Issues | Ativo, em teste | `glab issue`, `glab label`, `glab api` | Backlog, sprint, releases (milestones) e pontos de complexidade |
| Ferramenta de design | Pendente | — | Protótipos |
| Transcrição de reuniões | Pendente | — | Atas |

O `mcp-gitlabpr` cobre só merge requests (listar, obter, criar e mesclar) e usa um token pessoal com o escopo `api`.
Issues, rótulos, milestones e pipelines passam pelo `glab`. A configuração está em
[gitlab.md](referencias/gitlab.md#configuração).

## Claude Code

O plugin traz `.mcp.json` com o servidor `gitlabpr`. Defina `GITLAB_API_TOKEN` (e `GITLAB_API_URL`, se não for o
gitlab.com) no ambiente do terminal de onde abre o `claude`. Nunca grave o token no repositório.

## Codex

O manifesto do plugin para o Codex registra só as skills. Configure o MCP em `~/.codex/config.toml`:

```toml
[mcp_servers.gitlabpr]
command = "uvx"
args = ["mcp-gitlabpr@latest"]
env_vars = ["GITLAB_API_URL", "GITLAB_API_TOKEN", "UV_SYSTEM_CERTS"]
```

## Limites a considerar

O `mcp-gitlabpr` só trabalha no projeto do remote `origin` da pasta informada. O `glab` usa os limites normais da API
do GitLab.com.

Fontes: [mcp-gitlabpr](https://github.com/dxaraujo/mcp-gitlabpr)
