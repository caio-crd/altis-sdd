# Modelo de spec de requisito

Arquivo: `specs/<RF>/spec.md`, por exemplo `specs/M02-RF-005/spec.md`.
As seções até **Pendências** alimentam o documento de requisitos e o caderno de testes. O **Plano de implementação**
é para o agente desenvolvedor e não vai para o cliente.

```markdown
# M02-RF-005 — Compartilhar vídeos com as crianças

- Módulo: M02 — Catálogo e permissões
- Status: rascunho | em revisão | aprovada | implementada
- Origem: <atas, decisões e documentos que sustentam o requisito, com link>
- Tipo: novo | mudança (MUD-<PROJETO>-nnn) | correção

## Descrição
<o que o requisito permite ao usuário, em 2 a 4 frases, na linguagem do documento de requisitos>

## Regras e condições
| ID | Regra ou condição |
| --- | --- |
| RN-nnn | <regra verificável> |

## Critérios de aceite
- <condição observável que prova que o requisito foi atendido>

## Fora do escopo
- <o que este requisito não cobre, para evitar dedução>

## Decisões e alternativas
- <decisão tomada, alternativa descartada e motivo>

## Pendências
- [ ] <informação que falta do cliente; o requisito não fica "aprovado" com pendência que bloqueia>

## Plano de implementação
### Arquivos a mudar
- `<caminho>` — <o que muda>
### Estruturas de dados e assinaturas
<tipos, tabelas, endpoints e assinaturas exatas>
### Testes
<pontos de teste, um por critério de aceite, escritos antes do código>
### Ordem dos passos
1. <passo pequeno, verificável>
```

## Regras

- Cada critério de aceite precisa ser falsificável: alguém consegue mostrar que ele **não** foi atendido.
- Nada no plano de implementação contradiz uma regra `RN`.
- A seção **Plano de implementação** é o limite que o `egm-review` usa para separar a revisão da funcionalidade
  (estágios 5 a 8) da revisão de prontidão para implementação (estágio 9).
