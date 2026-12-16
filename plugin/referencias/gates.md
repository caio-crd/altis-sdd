# Gates

Um gate é um ponto em que o fluxo só avança com uma decisão. Quase todo gate é decidido por uma pessoa: as skills conferem a evidência e recomendam. A exceção, decidida na reunião de revisão do processo (dezembro de 2026) e em teste no piloto, é a **spec de baixo risco**, aprovada pelo agente depois da revisão dos peixinhos (ver `risco-spec.md`). Os demais gates marcados como Agente na fábrica semiautônoma só passam a ser decididos por agente depois de um piloto bem-sucedido e de uma decisão da gestão.

| Gate | Etapa | Decide hoje | Na fábrica semiautônoma | Como a skill trata |
| --- | --- | --- | --- | --- |
| Concepção suficiente | Concepção (opcional) | Gerente e arquiteto | Pessoa | `altis-conceber` entrega a análise técnica e para |
| Confirmar documento de contratação | Projeto aprovado | Gerente | Pessoa | `altis-iniciar` pede confirmação |
| Oficializar o TAP | Abertura | Gerente e cliente | Pessoa | Documento enviado para revisão do cliente |
| Aceitar a conclusão da POC | POC | Arquiteto | Pessoa | Relatório da POC aguarda aprovação |
| Saídas iniciais suficientes | Análise inicial | Gerente e arquiteto | Pessoa | `altis-prontidao` escreve o parecer e para |
| Validar protótipos | Protótipos | Design e cliente | Pessoa | — |
| Aprovar arquitetura | Preparação técnica | Arquiteto | Pessoa | MR do documento de arquitetura |
| Liberar a primeira sprint | Base suficiente | Gerente | **Agente** | `altis-prontidao` verifica a checklist e recomenda; o gerente decide |
| Validar ata | Conversar com o cliente | Gerente | **Agente** | `altis-ata` recomenda; o gerente decide, com atenção a mudança de escopo |
| Mudança de escopo | Refinamento | Cliente | Pessoa | Documento MUD; o item fica bloqueado até a autorização |
| Revisão documental | Requisitos vivos | Cliente | Pessoa | 5 dias úteis; aprovação tácita só com acordo expresso |
| Aprovar a spec do item | Item claro? | **Agente** se o risco for baixo; arquiteto se for alto | **Agente** (baixo risco) | `altis-revisar-spec` classifica o risco (`risco-spec.md`); baixo risco aprova e faz merge do MR da spec; alto impacto espera o arquiteto |
| Fechar a sprint | Planejar | Gerente e time | Pessoa | — |
| Cliente aprova os casos de teste | Preparação do QA | QA e cliente | Pessoa | Caderno enviado para revisão |
| Aprovar o MR | Integrar | Segundo desenvolvedor | Pessoa | `altis-mr` abre o MR e pede revisor diferente do autor |
| Liberar para homologação interna | Liberar | Gerente e QA | **Agente** | `altis-liberar` confere a evidência; promove só com a confirmação da pessoa |
| QA aprovou | Validação interna | QA | **Agente** | Agente roda o automatizado e registra evidência; o QA aprova |
| Review da sprint | Review | Cliente | Pessoa | — |
| Fechar a release | Release | Gerente | Pessoa | `altis-pacote` monta a release e espera a confirmação |
| Autorizar deploy na homologação do cliente | Disponibilizar | Gerente | Pessoa | `altis-homologar` só dispara com a autorização registrada |
| Aceite da versão | Cliente aprovou? | Cliente | Pessoa | — |

## Como registrar uma decisão de gate

- No GitLab: aprovação do MR ou comentário do responsável no MR.
- Nas issues do GitLab: comentário do responsável na issue e mudança do rótulo de status (ver `gestao.md`).
- Em `docs/historico.md` quando a decisão não cabe nos dois acima: data, gate, quem decidiu, decisão, link.
