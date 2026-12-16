# Transições entre as skills

Esta tabela é a fonte do fluxo: quem decide qual skill roda depois de qual, e o que acontece quando algo volta.
A skill `altis` e as páginas de fluxo do site leem as mesmas regras. Os laços estão marcados com **volta**.

## Fase 1 · início e preparação (uma vez)

| De | Condição | Para |
| --- | --- | --- |
| `altis-iniciar` | gate "confirmar documento de contratação" decidido | `altis-documento` (kickoff, TAP, plano de execução e de risco) |
| `altis-documento` (TAP) | gate "oficializar o TAP" decidido | `altis-analisar` |
| `altis-arquitetura` | arquiteto aprova a arquitetura | `altis-ci`; com as outras frentes prontas, `altis-prontidao` modo `primeira-sprint` |
| `altis-ci` | pipeline verde | `altis-prontidao` modo `primeira-sprint` |
| `altis-prototipar` | design e cliente validam os protótipos | com as outras frentes prontas, `altis-prontidao` modo `primeira-sprint` |
| `altis-prototipar` | validação pede mudança na spec ou no escopo | `altis-especificar` ou `altis-mudanca` |
| `altis-analisar` | há hipótese técnica | POC (`altis-desenvolver`, modo POC); depois **volta** para `altis-analisar` |
| `altis-analisar` | sem hipótese técnica | `altis-prontidao` modo `base-inicial` |
| `altis-prontidao` (base-inicial) | gerente e arquiteto aceitam | as três frentes em paralelo (abaixo) |
| `altis-prontidao` (base-inicial) | não aceitam | **volta** para `altis-analisar` |
| `altis-prontidao` (primeira-sprint) | checklist completa e gerente libera | `altis-status` modo `planejar` |
| `altis-prontidao` (primeira-sprint) | falta algo | **volta** para a frente que falta |

**Três frentes em paralelo**, sem ordem entre si: specs dos primeiros itens (`altis-especificar` e `altis-revisar-spec`),
protótipos (`altis-prototipar`, com o design) e arquitetura, repositório e pipeline (`altis-arquitetura`, depois `altis-ci`). A fase só
fecha em `altis-prontidao` modo `primeira-sprint`.

## Fase 2 · sprint

Refinamento e execução andam em paralelo. A ponte entre os dois é o **item pronto**: spec aprovada e pontos de complexidade.

| De | Condição | Para |
| --- | --- | --- |
| `altis-ata` | pedido é esclarecimento | `altis-especificar` no RF afetado |
| `altis-ata` | pedido é mudança de escopo | `altis-mudanca` |
| `altis-ata` | é dúvida sem resposta | pergunta ao cliente; com a resposta, **volta** para `altis-ata` |
| `altis-mudanca` | MUD autorizada pelo patrocinador | `altis-especificar` |
| `altis-mudanca` | MUD recusada ou pendente | o RF fica bloqueado em `specs/indice.md` |
| `altis-especificar` | spec escrita | `altis-revisar-spec` |
| `altis-especificar` | o pedido altera escopo, prazo ou custo sem MUD | `altis-mudanca` |
| `altis-revisar-spec` | achado exige mudar a spec | **volta** para `altis-especificar` |
| `altis-revisar-spec` | pendência bloqueante do cliente | MR em rascunho; pergunta ao cliente em `altis-ata`; com a resposta, **volta** para `altis-revisar-spec` |
| `altis-revisar-spec` | arquiteto aprova a spec | `altis-requisitos`, `altis-qa-caderno` e o planejamento |
| `altis-requisitos` | cliente comenta o documento | `altis-ata`, depois `altis-especificar` |
| `altis-qa-caderno` | cliente pede ajuste nos casos | **volta** para `altis-qa-caderno` |
| `altis-status` (planejar) | gate "fechar a sprint" decidido | `altis-desenvolver` |
| `altis-desenvolver` | implementação pronta | `altis-mr` |
| `altis-mr` | revisão reprova | **volta** para `altis-desenvolver` |
| `altis-mr` | segundo desenvolvedor aprova | `altis-liberar` |
| `altis-liberar` | checklist falha | **volta** para `altis-desenvolver`, ou espera o caderno aprovado |
| `altis-liberar` | gerente e QA confirmam | `altis-qa-executar` |
| `altis-qa-executar` | QA reprova | issue de bug; **volta** para `altis-desenvolver` |
| `altis-qa-executar` | QA aprova | item concluído; entra numa release |
| `altis-status` (review) | review feita com o cliente | `altis-ata`; o feedback **volta** ao refinamento |

## Fase 3 · release e entrega

| De | Condição | Para |
| --- | --- | --- |
| `altis-pacote` | gerente fecha a release | `altis-homologar` |
| `altis-homologar` | gerente autoriza o deploy | `altis-retorno` |
| `altis-retorno` | ocorrência é BUG | `altis-desenvolver` (trilha leve), `altis-mr`, `altis-qa-executar`, nova release; **volta** para `altis-pacote` |
| `altis-retorno` | ocorrência é MUDANÇA | `altis-mudanca` |
| `altis-retorno` | ocorrência é DÚVIDA | `altis-ata` |
| `altis-retorno` | cliente aprova | aceite da versão; produção, correção em produção e repasse ficam com o time e o cliente, fora da automação inicial |

## O que pode rodar agora

1. Cada requisito segue a sua própria linha. Vários RFs podem estar em estágios diferentes ao mesmo tempo, cada um com
   sua branch e sua issue.
2. Refinamento e execução não se esperam. Um item só entra em `altis-status` (planejar) com spec aprovada e pontos.
3. Um gate pendente bloqueia só o item dele.
4. Uma mudança de escopo sem MUD autorizado bloqueia o RF até a autorização.
5. Uma pendência bloqueante bloqueia só a aprovação da spec. A revisão continua.
6. A sprint não espera a homologação do cliente. O retorno entra na sprint seguinte.

## Como as skills usam este arquivo

Ao terminar, a skill indica o **Próximo passo** conforme a condição que encontrou. Se não houver uma linha que cubra a
situação, ela para e pergunta à pessoa, sem inventar a transição.
