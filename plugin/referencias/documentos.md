# Documentos da Altis

Os 13 documentos são markdown em `docs/projeto/`, um arquivo por documento, criados a partir de `templates/` do
plugin. O PDF e o DOCX no layout da Altis são gerados por `scripts/gerar_documento.py` (localmente) ou pelo job
`altis-documentos` do GitLab CI (`ci/documentos.gitlab-ci.yml`). Nunca edite o PDF ou o DOCX: corrija o markdown.

## Catálogo

| # | Arquivo | Documento | Quem escreve | Fonte |
| --- | --- | --- | --- | --- |
| 01 | `01-tap.md` | Termo de abertura (TAP) | `altis-documento` | Documento de contratação + ata do kickoff |
| 02 | `02-plano-execucao.md` | Plano de execução (PE) | `altis-documento` | TAP, calendário, equipe, acordos de comunicação |
| 03 | `03-estado-da-arte.md` | Estado da arte (EA) | `altis-documento` | POC e referências consultadas (com data de consulta) |
| 04 | `04-plano-de-risco.md` | Plano de risco (PR) | `altis-documento` | TAP, PE, atas |
| 05 | `05-requisitos.md` | Requisitos (REQ) | `altis-requisitos` | Specs aprovadas; seções 03 e 04 geradas |
| 06 | `06-ux-ui.md` | UX/UI (UX) | `altis-documento` | Protótipos de `altis-prototipar` (capturas e `prototipo/telas.md`) + RFs |
| 07 | `07-arquitetura.md` | Arquitetura (ARQ) | `altis-documento` | Design de arquitetura revisado com o EGM + repositório |
| 08 | `08-caderno-de-testes.md` | Caderno de testes (CT) | `altis-qa-caderno` | Critérios de aceite das specs aprovadas |
| 09 | `09-manual-do-usuario.md` | Manual do usuário (MAN) | `altis-documento` | RFs implementados + telas |
| 10 | `10-guia-de-deploy.md` | Guia de deploy (DEP) | `altis-documento` | `.gitlab-ci.yml`, arquitetura, ambientes de `altis.json` |
| 11 | `11-termo-de-aceite-geral.md` | Termo de aceite geral (TAG) | `altis-documento` | Entregas e repasses registrados |
| 12 | `12-formalizacao-de-mudancas/MUD-nnn.md` | Formalização de mudanças (MUD) | `altis-mudanca` | Pedido do cliente + análise de impacto |
| 13 | `13-entregas/<versao>.md` | Entregas, versões e testes (ENT) | `altis-pacote` | Tag, changelog, CT, registro de execução |

MUD e ENT têm um arquivo por mudança e por release.

## Regras comuns

1. **Identificação.** `identificador` = `SIGLA-PROJETO-nnn` (ex.: `REQ-TUTUBE-001`). MUD usa a numeração da mudança.
2. **Versão.** Toda alteração enviada ao cliente sobe `versao` e ganha uma linha em `historico` com data e resumo do que
   mudou. Correção antes do envio não sobe versão.
3. **Aprovação.** Os campos de `aprovacao` só são preenchidos com a aprovação real (nome, cargo, data). Nunca preencha
   assinatura ou data que não ocorreu.
4. **Revisão do cliente.** Ao enviar, registre em `docs/historico.md`: documento, versão, data de envio, data-limite
   (5 dias úteis a partir do primeiro dia útil após o envio) e canal. A aprovação por falta de resposta só vale se o
   acordo expresso estiver registrado.
5. **Instruções.** Comentários `<!-- instrução: ... -->` dos templates orientam quem escreve e somem no PDF. Remova os
   que já foram atendidos.
6. **Nada inventado.** Campo sem informação fica vazio ou com "A definir", nunca com suposição. Vale para datas,
   nomes, versões de sistema e prazos.
7. **Referências.** Cada documento cita, em "Referências e anexos", os documentos e versões de que depende.
8. **Linguagem.** Frases curtas, voz ativa, sem adjetivos promocionais. O cliente é sempre citado pelo nome de
   `altis.json`.
