# Identificadores

Os IDs seguem os modelos de documentos da Altis e ligam o que o cliente aprovou ao que foi testado.

| ID | O que é | Exemplo | Regra |
| --- | --- | --- | --- |
| Módulo | Agrupamento de requisitos | `M01` | Dois dígitos, sequencial por projeto |
| Requisito funcional | Uma funcionalidade verificável | `M01-RF-001` | Número do RF é sequencial **no projeto**, não no módulo (M02 começa em RF-004 se M01 terminou em RF-003) |
| Tarefa | Unidade de trabalho pontuada de um RF | `M01-RF-001-T01` | Sequencial dentro do RF; no máximo 13 pontos (ver `estimativa.md`) |
| Regra | Regra de negócio ou condição | `RN-003` | Sequencial no projeto; pode ser compartilhada entre RFs (seção 04.1 do REQ) |
| Não funcional | Requisito não funcional | `RNF-001` | Sequencial no projeto |
| Caso de teste | Caso do caderno de testes | `CT-001` | Sequencial no projeto; sempre ligado a um RF |
| Documento | Documento da Altis | `REQ-TUTUBE-001` | `SIGLA-PROJETO-nnn`; a sigla do projeto vem de `altis.json` |
| Mudança | Formalização de mudança | `MUD-TUTUBE-001` | Uma por pedido de mudança |

## Onde cada ID nasce

- `M` e `RF`: na análise inicial (`altis-analisar`) ou no refinamento, quando o backlog ganha um item novo. A Concepção
  (`altis-conceber`) só propõe módulos e requisitos **candidatos**, sem ID definitivo.
- Tarefas `T01`…: na spec do RF (`altis-especificar`), a partir do plano de implementação.
- `RN` e critérios de aceite: na spec do RF (`altis-especificar`).
- `RNF`: na spec de arquitetura (`altis-arquitetura`) ou numa spec de RF quando a condição é específica dele.
- `CT`: gerados a partir dos critérios de aceite (`altis-qa-caderno`).

## Como achar o próximo número

Leia `specs/indice.md` (mantido por `altis-especificar`). Se não existir, procure o maior número usado em `specs/` e em
`docs/projeto/`. Nunca reutilize um número retirado: o histórico do documento de requisitos precisa continuar legível.
