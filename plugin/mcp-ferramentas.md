# Ferramentas e servidores MCP

O plugin declara todas as ferramentas que a Altis usa no processo. Uma ferramenta pode estar ativa (as skills usam),
declarada (o MCP está configurado, mas as skills ainda não dependem dele) ou pendente (ainda não há MCP escolhido).

| Ferramenta | Situação | MCP | Uso |
| --- | --- | --- | --- |
| GitLab.com | Ativo | `gitlab` — https://gitlab.com/api/v4/mcp (oficial, GA, todos os planos) | Repositório, MRs, issues |
| GitLab CI/CD | Ativo | o mesmo `gitlab` (toolset `ci`) | Pipelines, jobs, deploy com gate |
| Notion | Declarado | `notion` — https://mcp.notion.com/mcp (oficial, hospedado) | Backlog, sprints, atas, status |
| Ferramenta de design | Pendente | — | Protótipos |
| Transcrição de reuniões | Pendente | — | Atas |

Os dois servidores usam OAuth no navegador na primeira conexão. Tokens de acesso pessoal do GitLab não funcionam com o
MCP oficial: a autorização precisa do escopo `mcp`, concedido pelo próprio fluxo OAuth.

## Claude Code

O plugin já traz `.mcp.json` com os dois servidores. Depois de instalar o plugin, rode `/mcp`, escolha `gitlab` e
`notion` e autorize no navegador.

## Codex

O manifesto do plugin para o Codex registra só as skills. Configure os MCPs em `~/.codex/config.toml`:

```toml
[features]
"rmcp_client" = true

[mcp_servers.gitlab]
url = "https://gitlab.com/api/v4/mcp"

[mcp_servers.notion]
url = "https://mcp.notion.com/mcp"
```

Depois rode `codex mcp login gitlab` e `codex mcp login notion`.

## Limites a considerar

O GitLab.com limita o MCP a 60 chamadas por minuto por usuário e 3.600 por hora no plano Free (5.000 no Premium e
Ultimate). Skills que varrem muitos MRs ou pipelines devem preferir uma consulta por lista a várias por item.

Fontes: [MCP do GitLab](https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/mcp_server/) ·
[MCP do Notion](https://developers.notion.com/guides/mcp/get-started-with-mcp)
