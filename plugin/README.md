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

Abra uma sessão nova e rode `/mcp` para autorizar o GitLab e o Notion no navegador.

### Codex

```sh
codex plugin marketplace add google/elephant-goldfish-model
codex plugin add egm@egm
codex plugin marketplace add caio-crd/altis-sdd
codex plugin add altis@altis
```

Configure os MCPs conforme [mcp-ferramentas.md](mcp-ferramentas.md#codex).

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
| `altis-revisar-spec` | Item suficientemente claro?, com `egm-review` e `egm-resolve` | Aprovar a spec (tech lead) |
| `altis-desenvolver` | Desenvolvimento | — |
| `altis-mr` | Integrar em desenvolvimento | Aprovar o MR (segundo desenvolvedor) |
| `altis-liberar` | Liberar para homologação interna | Agente com evidência |
| `altis-qa-executar` | Validação interna / QA | Agente para o automatizado; QA para o exploratório |
| `altis-homologar` | Disponibilizar ao cliente | Autorizar deploy (gerente) |
| `altis-retorno` | Cliente testa a versão | — |
| `altis-status` | Status no Notion (provisória) | — |

As skills que geram os 13 documentos da Altis (TAP, plano de execução, requisitos, caderno de testes e os demais)
entram na próxima versão do plugin, junto com os templates.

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
estrutura do projeto (`altis.json`), GitLab e Notion. Ferramentas e MCPs em [mcp-ferramentas.md](mcp-ferramentas.md).
