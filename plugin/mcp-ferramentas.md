# Ferramentas e servidores MCP

O plugin declara todas as ferramentas que a Altis usa no processo. A gestão saiu do Notion em 08/12/2026 e passou para o GitLab Issues, em teste. Uma ferramenta pode estar ativa (as skills usam),
declarada (o MCP está configurado, mas as skills ainda não dependem dele) ou pendente (ainda não há MCP escolhido).

| Ferramenta | Situação | MCP | Uso |
| --- | --- | --- | --- |
| GitLab.com | Ativo | `gitlab` — https://gitlab.com/api/v4/mcp (oficial, GA, todos os planos) | Repositório, MRs, issues |
| GitLab CI/CD | Ativo | o mesmo `gitlab` (toolset `ci`) | Pipelines, jobs, deploy com gate |
| GitLab Issues | Ativo, em teste | o mesmo `gitlab` | Backlog, sprint, releases (milestones) e pontos de complexidade |
| CoreUI Free React Admin Template v5.7.0 (MIT) | Ativo | Não precisa | Base dos protótipos (`altis-prototipar`, ver `referencias/prototipo.md`) |
| Transcrição de reuniões | Pendente | — | Atas |

O servidor usa OAuth no navegador na primeira conexão. Tokens de acesso pessoal do GitLab não funcionam com o
MCP oficial: a autorização precisa do escopo `mcp`, concedido pelo próprio fluxo OAuth.

## Claude Code

O plugin já traz `.mcp.json` com o servidor do GitLab. Depois de instalar o plugin, rode `/mcp`, escolha `gitlab` e
autorize no navegador.

## Codex

O manifesto do plugin para o Codex registra só as skills. Configure os MCPs em `~/.codex/config.toml`:

```toml
[features]
"rmcp_client" = true

[mcp_servers.gitlab]
url = "https://gitlab.com/api/v4/mcp"
```

Depois rode `codex mcp login gitlab`.

## Limites a considerar

O GitLab.com limita o MCP a 60 chamadas por minuto por usuário e 3.600 por hora no plano Free (5.000 no Premium e
Ultimate). Skills que varrem muitos MRs, issues ou pipelines devem preferir uma consulta por lista a várias por item.

Fontes: [MCP do GitLab](https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/mcp_server/)

