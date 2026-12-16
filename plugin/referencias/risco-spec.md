# Risco da spec e aprovação automática

Decisão da reunião de revisão do processo (dezembro de 2026): revisar à mão toda spec gerada pela IA é lento e não escala. A spec de **baixo
risco** é aprovada automaticamente depois da revisão dos peixinhos. A de **alto impacto** continua indo para o
arquiteto. **Situação: em teste no piloto.** Os critérios abaixo são a primeira versão e serão calibrados com o uso.

## Quem classifica

1. `altis-especificar` propõe a classificação no campo **Risco** da spec, com a justificativa.
2. `altis-revisar-spec` confere a classificação depois da revisão dos peixinhos. Na dúvida, a spec é de **alto impacto**.
3. A classificação nunca é rebaixada para escapar da revisão humana. Só o arquiteto pode rebaixar, e a decisão vai para
   `docs/historico.md`.

## Alto impacto: basta um critério

| # | Critério | Exemplo |
| --- | --- | --- |
| A1 | A spec nasce de uma **mudança de escopo** (MUD) ou, em reconstrução, **diverge do legado** | Regra de cálculo diferente do sistema atual |
| A2 | Mexe na **arquitetura**: componente, serviço, integração externa, dependência nova ou RNF | Integração com ERP, fila nova |
| A3 | Altera **dados existentes**: migração de dados, remoção ou mudança de tipo de coluna, trigger, procedure | Mudar a chave de uma tabela |
| A4 | Toca **segurança ou dados sensíveis**: autenticação, permissões, dados pessoais (LGPD), segredos | Novo perfil de acesso |
| A5 | Envolve **dinheiro, fiscal ou contrato**: cálculo financeiro, imposto, faturamento, SLA com multa | Desconto por volume |
| A6 | Muda uma **regra compartilhada** (RN usada por outros RFs) ou um **contrato público** (API, arquivo trocado com terceiros) | Alterar RN-003 usada em três RFs |
| A7 | É **grande**: o requisito soma mais de 13 pontos, ou uma tarefa tem 8 pontos ou mais | Ver `estimativa.md` |
| A8 | Veio de **brainstorm interno** e cria comportamento que o cliente ainda não viu nem aprovou | Funcionalidade sugerida pela IA |
| A9 | A revisão deixou **dúvida**: achado contestado sem resolução, peixinho de compreensão não conseguiu explicar a spec, ou pendência aberta | — |

## Baixo risco: nenhum critério acima

Exemplos típicos: tela de cadastro ou listagem dentro de um módulo existente, filtro novo, campo novo sem migração de
dados, validação de formulário, texto e mensagem, relatório que só lê dados.

## O que acontece em cada caso

| Risco | Gate "Aprovar a spec do item" | Registro |
| --- | --- | --- |
| Baixo | **Agente**: `altis-revisar-spec` aprova quando os peixinhos passaram sem achado aberto e não há pendência. Faz o merge do MR da spec se `altis.json` permitir (`aprovacao.specBaixoRisco: "automatica"`). | Comentário no MR com a classificação e os critérios conferidos; status `aprovada` na spec e a nota `automática` em `specs/indice.md` |
| Alto | **Arquiteto**, como antes: MR da spec aguardando a revisão dele | Aprovação no MR |

Se `aprovacao.specBaixoRisco` for `"arquiteto"` em `altis.json`, toda spec vai para o arquiteto, como antes.

O risco também decide o **tamanho da revisão**: a spec de baixo risco passa por 3 peixinhos, a de alto impacto pelos
cinco estágios do `egm-review`, sempre em uma passada, com segunda rodada só quando há bloqueio. Ver `revisao-spec.md`.

## Rede de segurança

- `altis-status` lista as specs aprovadas automaticamente desde o último planejamento. O arquiteto pode reabrir qualquer
  uma antes de ela entrar na sprint.
- Se um bug no QA ou no cliente tiver origem numa spec aprovada automaticamente, registre em `docs/historico.md`. Esse
  histórico calibra os critérios.
