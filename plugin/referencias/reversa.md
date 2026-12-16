# Reversa: engenharia reversa de sistemas legados

Decisão da reunião de revisão do processo (dezembro de 2026): projetos com sistema legado sem documentação usam o
[Reversa](https://github.com/sandeco/reversa) para extrair módulos, regras de negócio e fluxos do código. Candidato ao
primeiro uso: **MaxTrack** (.NET MVC dos anos 2000). **Situação: proposta, ainda não testada na Altis.**

## O que é

Framework de código aberto que instala agentes no repositório do legado (Claude Code, Codex e outros) e gera specs
rastreáveis a partir do código. Ele só escreve em `.reversa/` e em `_reversa_sdd/`; não altera os arquivos do sistema.
Requer Node.js 18+.

## Quando usar

| Situação | Onde entra |
| --- | --- |
| Concepção de um projeto que reconstrói ou evolui um legado | `altis-conceber`: a saída do Reversa alimenta a análise técnica |
| Reconstrução com paridade (`tipo: reconstrucao`) | `altis-analisar` e `altis-especificar` leem a saída como fonte do **Comportamento do legado** |
| Trazer um projeto existente para o processo (trilha 4) | Inventário inicial de módulos e requisitos |

## Como rodar

Sempre numa **cópia** do legado, nunca no repositório de produção do cliente, com tudo commitado antes:

```sh
cd <copia-do-legado>
npx reversa install     # instala os agentes e cria .reversa/
# no Claude Code: /reversa   ·   no Codex: reversa
```

## Como a Altis usa a saída

1. Copie `_reversa_sdd/` para `docs/legado/reversa/` no repositório do projeto. É material de leitura, não documento
   do cliente.
2. Os módulos e requisitos que o Reversa encontrou viram **candidatos** a `M` e `RF` na análise técnica ou no
   `specs/indice.md`. Nenhum vira requisito sem passar pela spec da Altis e pela revisão dos peixinhos.
3. Toda regra extraída cita o arquivo e a linha do legado, como já exige `spec.md` para reconstrução. O que o Reversa
   não conseguiu explicar vira pendência para a referência técnica do cliente.
4. O código do legado pode ter credenciais. Não copie código nem configuração para `docs/`; copie só a saída do Reversa
   e revise antes do commit.
