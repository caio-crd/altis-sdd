---
name: altis-documento
description: Cria ou atualiza um dos documentos da Altis para o cliente (TAP, plano de execução, estado da arte, plano de risco, UX/UI, arquitetura, manual, guia de deploy, termo de aceite) a partir do template, e gera o PDF e o DOCX no layout da Altis. Use quando a pessoa disser "gerar o TAP", "atualizar o plano de risco", "documento de arquitetura", "nova versão do documento" ou "enviar documento ao cliente".
---

# altis-documento — documentos do projeto

Requisitos, caderno de testes, mudanças e entregas têm skills próprias: `altis-requisitos`, `altis-qa-caderno`,
`altis-mudanca` e `altis-pacote`. Esta skill cuida dos demais.

## Antes de começar

1. Leia `principios.md`, `gates.md`, `projeto.md` e `documentos.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.

## Criar

1. Identifique o documento pela sigla ou pelo nome no catálogo de `documentos.md`.
2. Se `docs/projeto/<arquivo>` não existe, copie o template de `templates/` do plugin e troque `{{PROJETO}}` por
   `projeto`, `{{CLIENTE}}` por `cliente` (de `altis.json`) e `{{DATA}}` pela data de hoje (DD/MM/AAAA).
3. Preencha as seções com a fonte indicada no catálogo. Leia as fontes de verdade (`docs/origem/`, atas, specs,
   `docs/decisoes/`, `.gitlab-ci.yml`) e cite cada uma em "Referências e anexos".
4. O que não estiver nas fontes fica "A definir". Liste para a pessoa o que ficou em aberto e quem deve responder.
5. Remova os comentários `<!-- instrução: -->` atendidos.

## Atualizar

1. Leia o documento atual e a última linha de `historico`.
2. Se a última versão já foi enviada ao cliente (ver `docs/historico.md`), suba `versao` (0.1 → 0.2; 1.0 após a
   aprovação) e acrescente uma linha em `historico` com a data e o que mudou. Se ainda não foi enviada, edite sem subir.
3. Limpe `aprovacao` quando subir a versão: a aprovação anterior não vale para a nova.

## Gerar PDF e DOCX

```sh
python3 "${CLAUDE_PLUGIN_ROOT}/scripts/gerar_documento.py" ARQUIVO.md   # Codex: ../../scripts/ a partir desta skill
```

Precisa de `pandoc`, `libreoffice`, `python3-yaml`, `python3-docx` e `poppler-utils`. Sem essas ferramentas na máquina,
não instale nada: diga que o job `altis-documentos` do GitLab CI gera os arquivos no próximo push
(`ci/documentos.gitlab-ci.yml`). A saída fica em `dist/documentos/<identificador>_v<versao>.pdf` e `.docx`.

## Enviar ao cliente

O gerente confirma o envio: mostre o PDF e o resumo do que mudou e espere. Depois do envio começa o gate **Revisão documental** (cliente):

1. Registre em `docs/historico.md`: documento, versão, data de envio, data-limite de revisão (5 dias úteis a partir do
   primeiro dia útil após o envio) e canal.
2. Quando o cliente aprovar, preencha `aprovacao` com nome, cargo e data reais e gere o PDF de novo.
3. Nunca dê o documento por aprovado por falta de resposta sem o acordo expresso registrado.

## Próximo passo

Sugira o que o fluxo pede depois do documento: kickoff → `altis-analisar`; arquitetura → `altis-arquitetura` (design e revisão) e depois `altis-prontidao`;
guia de deploy → `altis-homologar`; termo de aceite → encerramento.
