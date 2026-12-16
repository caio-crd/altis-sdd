# Modelo da análise técnica (fase de Concepção)

Arquivo: `docs/concepcao/analise-tecnica.md`. Escrito por `altis-conceber`. É documento interno da Altis: alimenta o TAP
e, quando ainda não existe, a proposta (PTEC, PECOM ou plano de trabalho). Não é um dos 13 documentos do cliente.

```markdown
# Análise técnica — <nome do projeto>

- Versão: 0.1 · Data: AAAA-MM-DD
- Fontes: <atas em docs/concepcao/atas/, documentos do cliente, saída do Reversa quando houver legado>
- Status: rascunho | em revisão | suficiente

## Problema e objetivo
<o que o cliente quer resolver, em 3 a 6 frases, com as palavras dele>

## Escopo proposto
### Dentro
- <o que o projeto entrega>
### Fora
- <o que não entra, para não virar dedução>

## Módulos e requisitos candidatos
| Módulo | Descrição macro | Requisitos candidatos | Maturidade |
| --- | --- | --- | --- |
| M01 — <nome> | <uma frase> | <lista curta> | clara · parcial · imatura |

## Direção técnica
<stack proposta (padrão da Altis ou justificativa para fugir dele), componentes, integrações, ambientes>

## Sistema legado
<só se houver: tecnologia, tamanho, o que o Reversa extraiu, o que não ficou claro>

## Alternativas consideradas
- <alternativa, por que foi descartada>

## Estimativa macro
<ordem de grandeza por módulo em pontos de complexidade (ver estimativa.md), com a incerteza declarada>

## Riscos
| Risco | Impacto | Resposta proposta |
| --- | --- | --- |

## Hipóteses que pedem POC
- <hipótese e critério de sucesso>

## Dúvidas para o cliente
- [ ] <pergunta> — bloqueia o TAP | pode esperar a análise inicial

## O que vai para o TAP
<resumo de escopo, limites, premissas e marcos que o gerente leva para o TAP>
```

## Regras

- Não deduzir: o que o cliente não disse vira dúvida, como em toda a Altis.
- Módulo com maturidade **imatura** não recebe requisitos detalhados; fica como dúvida ou como hipótese.
- A análise técnica não cria IDs `RF` definitivos. Os IDs nascem na análise inicial (`altis-analisar`), depois do TAP.
