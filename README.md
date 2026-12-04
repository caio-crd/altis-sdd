# Altis SDD

Processo de desenvolvimento orientado a especificação (SDD) da Altis Lab+, do projeto aprovado à homologação do cliente.

O processo mantém as três fases do fluxo de projetos da Altis (início e preparação, ciclo da sprint, versão) e usa o
[Elephant-Goldfish Model](https://github.com/google/elephant-goldfish-model) do Google dentro delas: cada requisito é
especificado por um agente com contexto (elefante), revisado por agentes sem contexto (peixinhos) e aprovado por uma
pessoa antes de virar código.

## Conteúdo

| Pasta | O que tem | Situação |
| --- | --- | --- |
| `docs/` | Site do processo (GitHub Pages) | Proposta v0.2.0 |
| `plugin/` | Plugin para Claude Code e Codex: skills `altis-*`, agentes, MCPs do GitLab e do Notion | v0.2.0 |
| `plugin/templates/` | Os 13 documentos da Altis em markdown | v0.2.0 |
| `plugin/scripts/` | Geração de PDF e DOCX no layout da Altis e compilação do documento de requisitos | v0.2.0 |
| `plugin/ci/` | Job do GitLab CI que gera os documentos | v0.2.0 |

## Ver o site localmente

Abra `docs/index.html` no navegador. Não há build: o conteúdo vem de `docs/assets/dados.js`, que é a fonte única de
fases, etapas, gates, papéis, agentes, documentos e ferramentas.

Para publicar, ative o GitHub Pages em *Settings → Pages* com a pasta `/docs` da branch `main`.

## Instalar o plugin

Veja [plugin/README.md](plugin/README.md). Resumo para o Claude Code:

```sh
claude plugin marketplace add google/elephant-goldfish-model
claude plugin install egm@egm
claude plugin marketplace add caio-crd/altis-sdd
claude plugin install altis@altis
```
