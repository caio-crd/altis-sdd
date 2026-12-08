# Gestão do projeto no GitLab Issues

**Situação: proposta em teste.** Na reunião de 08/12/2026 a equipe decidiu tirar a gestão do Notion e todos os artefatos
ficam no repositório Git. A primeira ferramenta a testar para backlog e sprint é o **GitLab Issues**, que já faz parte da
stack. Se a equipe trocar de ferramenta, só este arquivo e a skill `altis-status` mudam.

## Onde fica cada coisa

| O quê | Onde |
| --- | --- |
| Spec, documentos, atas, decisões | Repositório: `specs/`, `docs/projeto/`, `docs/atas/`, `docs/decisoes/` |
| Backlog | Issues do projeto no GitLab: uma issue por requisito, título `M07-RF-001 — título` |
| Status do item | Rótulo `status::refinando`, `spec-aprovada`, `planejado`, `em-desenvolvimento`, `em-qa`, `concluido` |
| Tipo | Rótulo `tipo::rf`, `bug`, `duvida`, `mudanca` |
| Sprint | Rótulo `sprint::NN` e o quadro do projeto |
| Release | Milestone do GitLab, com o nome da versão (`v1.2.0`) |
| Pontos de complexidade | Peso (weight) da issue. Ver `estimativa.md` |

Cada issue aponta para a spec (`specs/<RF>/spec.md`) e a spec aponta para a issue no campo **Origem**. O repositório é a
fonte oficial do conteúdo; a issue é a fonte do andamento.

## Regras para as skills

- Ler issues, rótulos, milestones e quadros é livre.
- Criar ou alterar issues em lote (backlog inicial, planejamento) pede a confirmação da pessoa uma vez por lote.
- Se o MCP `gitlab` não tiver a ferramenta, mostre o texto da issue e peça que a pessoa o crie.
- Registre no repositório (`specs/indice.md`, `docs/historico.md`) o que a decisão de gate exige, como antes.

## Itens a validar na prática

- Nomes e conjunto de rótulos de status.
- Se o plano do GitLab da Altis oferece peso, milestones e quadros como descrito.
- Se o GitLab Issues basta ou se outra ferramenta de código aberto, auto-hospedada, será escolhida.
