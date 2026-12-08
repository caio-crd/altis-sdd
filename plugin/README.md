# Plugin Altis SDD

Plugin do processo SDD da Altis Lab+ para **Claude Code** e **Codex**. Ele conduz cada requisito do projeto aprovado até
a homologação do cliente: a spec é escrita pelo elefante, revisada por peixinhos sem contexto, aprovada por uma pessoa e
só então implementada.

O processo completo está em https://caio-crd.github.io/altis-sdd/.

## Dependência: Elephant-Goldfish Model

As etapas de especificação e revisão usam as skills do [Elephant-Goldfish Model](https://github.com/google/elephant-goldfish-model)
(`egm-brainstorm`, `egm-draft`, `egm-review`, `egm-resolve`, `egm-lite`). Instale os dois plugins.

## Instalação

### Claude Code

```sh
claude plugin marketplace add google/elephant-goldfish-model
claude plugin install egm@egm
claude plugin marketplace add caio-crd/altis-sdd
claude plugin install altis@altis
```

Antes de abrir a sessão, instale `uv` e `glab` (`brew install uv glab`), crie um token pessoal do GitLab com o escopo `api` e
defina as variáveis no terminal de onde abrir o `claude`:

```sh
export GITLAB_API_URL=https://gitlab.com
export GITLAB_API_TOKEN=<seu token>
glab auth login --hostname gitlab.com
```

O plugin sobe o MCP `gitlabpr` com essas variáveis, e o `glab` cuida de issues e pipelines. Detalhes e escopos em
[gitlab.md](referencias/gitlab.md#configuração).

### Codex

```sh
codex plugin marketplace add google/elephant-goldfish-model
codex plugin add egm@egm
codex plugin marketplace add caio-crd/altis-sdd
codex plugin add altis@altis
```

Configure o MCP conforme [mcp-ferramentas.md](mcp-ferramentas.md#codex).

## Começando

Num projeto novo, peça "iniciar projeto" (`altis-iniciar`). Num projeto em andamento, pergunte "onde estou?" (`altis`).

## Skills

| Skill | Etapa do fluxo | Gate que respeita |
| --- | --- | --- |
| `altis` | Guia: em que etapa o projeto está e qual skill usar | — |
| `altis-iniciar` | Projeto aprovado | Confirmar documento de contratação (gerente) |
| `altis-analisar` | Análise inicial, com `egm-brainstorm` | — |
| `altis-prontidao` | Saídas iniciais suficientes · base para a primeira sprint | Gerente e arquiteto · agente com evidência |
| `altis-ata` | Conversar com o cliente | Validar ata (agente; gerente se houver mudança) |
| `altis-especificar` | Refinar requisitos, com `egm-draft` | Mudança de escopo (cliente) |
| `altis-revisar-spec` | Item suficientemente claro?, com `egm-review` e `egm-resolve` | Aprovar a spec (arquiteto) |
| `altis-desenvolver` | Desenvolvimento | — |
| `altis-mr` | Integrar em desenvolvimento | Aprovar o MR (segundo desenvolvedor) |
| `altis-liberar` | Liberar para homologação interna | Gerente e QA; a skill confere a evidência |
| `altis-qa-executar` | Validação interna / QA | QA aprova; o agente roda o automatizado |
| `altis-homologar` | Disponibilizar ao cliente | Autorizar deploy (gerente) |
| `altis-retorno` | Cliente testa a versão | — |
| `altis-status` | Planejar a sprint, status e review, nas issues do GitLab | Fechar a sprint (gerente e time) |
| `altis-arquitetura` | Preparação técnica, com `egm-draft` e `egm-review` | Aprovar arquitetura (arquiteto) |
| `altis-ci` | Pipeline do GitLab CI/CD e runners | — |
| `altis-documento` | Abertura, preparação técnica, repasse | Revisão documental (cliente) |
| `altis-requisitos` | Requisitos vivos | Revisão documental (cliente) |
| `altis-qa-caderno` | Preparação do QA | Cliente aprova os casos de teste |
| `altis-mudanca` | Mudança de escopo | Mudança de escopo (cliente) |
| `altis-pacote` | Pacote da versão | Fechar o pacote (gerente) |

## Documentos da Altis

Os 13 documentos entregues ao cliente são markdown em `docs/projeto/` do projeto, criados a partir de
[`templates/`](templates). O PDF e o DOCX no layout da Altis (capa, cabeçalho, controle de versões, sumário e aprovação)
saem de [`scripts/gerar_documento.py`](scripts/gerar_documento.py):

```sh
python3 scripts/gerar_documento.py docs/projeto/01-tap.md   # gera dist/documentos/TAP-PROJETO-001_v0.1.pdf e .docx
```

Precisa de `pandoc`, LibreOffice, `python3-yaml`, `python3-docx` e `poppler-utils`. No GitLab, inclua
[`ci/documentos.gitlab-ci.yml`](ci/documentos.gitlab-ci.yml) no `.gitlab-ci.yml` do projeto para gerar os documentos a
cada push. O documento de requisitos é compilado das specs aprovadas por
[`scripts/compilar_requisitos.py`](scripts/compilar_requisitos.py). Catálogo e regras em
[`referencias/documentos.md`](referencias/documentos.md).

## Agentes

| Agente | Papel |
| --- | --- |
| `altis-desenvolvedor` | Implementa a spec aprovada com testes primeiro |
| `altis-revisor-codigo` | Peixinho: revisa o diff contra a spec, sem contexto |
| `altis-qa` | Gera casos de teste e executa os automatizados com evidência |
| `altis-prontidao` | Peixinho: explica o projeto de volta e confere a checklist de início |

Os peixinhos que revisam specs (compreensão, crítico, prontidão para implementação) vêm do plugin `egm`.

## Referências

Regras que todas as skills seguem, em [`referencias/`](referencias): princípios, gates, IDs, modelo de spec,
estrutura do projeto (`altis.json`), documentos e GitLab (código, issues e pipelines). Ferramentas e MCPs em [mcp-ferramentas.md](mcp-ferramentas.md).
