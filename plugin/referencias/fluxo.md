# Transições entre as skills

Esta tabela é a fonte do fluxo: quem decide qual skill roda depois de qual, e o que acontece quando algo volta.
A skill `altis` e as páginas de fluxo do site leem as mesmas regras. Os laços estão marcados com **volta**.

O ciclo de vida do projeto é **Concepção (opcional) → Preparação → Sprint → Release**. A trilha 4, de projetos
existentes, é futura.

## Fase 0 · concepção (opcional, antes do TAP)

Para projetos com requisitos imaturos. Entrada: atas de reunião com o cliente. Saída: análise técnica que alimenta o TAP
(e a proposta, quando ainda não existe).

| De | Condição | Para |
| --- | --- | --- |
| `altis-ata` | reunião de concepção registrada em `docs/concepcao/atas/` | `altis-conceber` |
| `altis-conceber` | há sistema legado sem documentação | Reversa (ver `reversa.md`); depois **volta** para `altis-conceber` |
| `altis-conceber` | análise técnica com dúvida que bloqueia o TAP | pergunta ao cliente em `altis-ata`; com a resposta, **volta** para `altis-conceber` |
| `altis-conceber` | gate "concepção suficiente" decidido | proposta ou TAP; com contrato aprovado, `altis-iniciar` |
| `altis-conceber` | o cliente desiste ou adia | fim; a análise fica arquivada em `docs/concepcao/` |

Projeto com requisitos claros pula a fase 0 e começa em `altis-iniciar`.

## Fase 1 · preparação (uma vez)

| De | Condição | Para |
| --- | --- | --- |
| `altis-iniciar` | gate "confirmar documento de contratação" decidido | `altis-documento` (kickoff, TAP, plano de execução e de risco) |
| `altis-documento` (TAP) | gate "oficializar o TAP" decidido | `altis-analisar` |
| `altis-analisar` | projeto de reconstrução com legado e sem saída do Reversa | Reversa (ver `reversa.md`); depois **volta** para `altis-analisar` |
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
| `altis-ata` | pedido é esclarecimento ou ajuste simples (sem MUD, princípio 4) | `altis-especificar` no RF afetado |
| `altis-especificar` (brainstorm interno) | não há ata, mas o item está no escopo e a IA pode detalhar | `egm-brainstorm` registrado em `docs/brainstorm/`; depois `altis-especificar` |
| `altis-ata` | pedido é mudança: escopo, prazo, custo ou perda de dados | `altis-mudanca` |
| `altis-ata` | é dúvida sem resposta | pergunta ao cliente; com a resposta, **volta** para `altis-ata` |
| `altis-mudanca` | MUD autorizada pelo patrocinador | `altis-especificar` |
| `altis-mudanca` | MUD recusada ou pendente | o RF fica bloqueado em `specs/indice.md` |
| `altis-especificar` | spec escrita | `altis-revisar-spec` |
| `altis-especificar` | o pedido altera escopo, prazo ou custo, ou causa perda de dados, sem MUD | `altis-mudanca` |
| `altis-especificar` | em reconstrução, a spec propõe comportamento diferente do legado | linha em **Diferenças em relação ao legado** com decisão; sem decisão, pergunta ao cliente em `altis-ata` |
| `altis-revisar-spec` | achado exige mudar a spec | **volta** para `altis-especificar` |
| `altis-revisar-spec` | pendência bloqueante do cliente | MR em rascunho; pergunta ao cliente em `altis-ata`; com a resposta, **volta** para `altis-revisar-spec` |
| `altis-revisar-spec` | risco **baixo** (`risco-spec.md`), peixinhos sem achado aberto e sem pendência | aprovação automática; `altis-requisitos`, `altis-qa-caderno` e o planejamento |
| `altis-revisar-spec` | risco **alto** | MR da spec para o arquiteto |
| `altis-revisar-spec` | arquiteto aprova a spec | `altis-requisitos`, `altis-qa-caderno` e o planejamento |
| `altis-requisitos` | cliente comenta o documento | `altis-ata`, depois `altis-especificar` |
| `altis-qa-caderno` | cliente pede ajuste nos casos | **volta** para `altis-qa-caderno` |
| `altis-status` (planejar) | gate "fechar a sprint" decidido | `altis-desenvolver`, tarefa por tarefa |
| `altis-desenvolver` | implementação pronta | `altis-mr` |
| `altis-mr` | revisão reprova | **volta** para `altis-desenvolver` |
| `altis-mr` | segundo desenvolvedor aprova e ainda há tarefas do RF | `altis-desenvolver` na próxima tarefa |
| `altis-mr` | segundo desenvolvedor aprova a última tarefa do RF | `altis-liberar` |
| `altis-liberar` | checklist falha | **volta** para `altis-desenvolver`, ou espera o caderno aprovado |
| `altis-liberar` | gerente e QA confirmam | `altis-qa-executar` |
| `altis-qa-executar` | QA reprova | issue de bug; **volta** para `altis-desenvolver` |
| `altis-qa-executar` | QA aprova | item concluído; entra numa release |
| `altis-status` (review) | review feita com o cliente | `altis-ata`; o feedback **volta** ao refinamento |

## Fase 3 · release

| De | Condição | Para |
| --- | --- | --- |
| `altis-pacote` | gerente fecha a release | `altis-homologar` |
| `altis-homologar` | gerente autoriza o deploy | `altis-retorno` |
| `altis-retorno` | ocorrência é BUG | `altis-desenvolver` (trilha leve), `altis-mr`, `altis-qa-executar`, nova release; **volta** para `altis-pacote` |
| `altis-retorno` | ocorrência é MUDANÇA | `altis-mudanca` |
| `altis-retorno` | pedido é ajuste simples, sem mexer no compromisso | `altis-especificar` registra na spec, sem MUD; depois `altis-desenvolver` (trilha leve) |
| `altis-retorno` | ocorrência é DÚVIDA | `altis-ata` |
| `altis-retorno` | cliente aprova | aceite da versão; produção, correção em produção e repasse ficam com o time e o cliente, fora da automação inicial |

## O que pode rodar agora

1. Cada requisito segue a sua própria linha. Vários RFs podem estar em estágios diferentes ao mesmo tempo, cada um com
   sua branch e sua issue.
2. Refinamento e execução não se esperam. Um item só entra em `altis-status` (planejar) com spec aprovada e tarefas
   pontuadas.
3. Um gate pendente bloqueia só o item dele.
4. Uma mudança de escopo sem MUD autorizado bloqueia o RF até a autorização.
5. Uma pendência bloqueante bloqueia só a aprovação da spec. A revisão continua.
6. A sprint não espera a homologação do cliente. O retorno entra na sprint seguinte.
7. A Concepção não cria IDs definitivos nem issues. Os IDs `M` e `RF` nascem na análise inicial, depois do TAP.

## Como as skills usam este arquivo

Ao terminar, a skill indica o **Próximo passo** conforme a condição que encontrou. Se não houver uma linha que cubra a
situação, ela para e pergunta à pessoa, sem inventar a transição.
