---
name: altis-mudanca
description: Formaliza um pedido de mudança do cliente (MUD) com análise de impacto em escopo, prazo, custo e requisitos, e gera o PDF e o DOCX. Use quando uma ata ou retorno do cliente tiver um pedido classificado como mudança, ou quando a pessoa disser "formalizar mudança", "pedido de mudança" ou "MUD".
---

# altis-mudanca — formalização de mudanças

Nenhuma mudança de escopo é especificada ou implementada antes de formalizada e aprovada.

**Quando há MUD.** Só quando o pedido altera escopo, prazo ou custo, ou causa perda de dados (princípio 4). Ajuste
simples, como corrigir um defeito do sistema atual, um texto, uma validação ou um filtro, não usa esta skill: fica
registrado na ata e na spec (**Decisões e alternativas** ou **Diferenças em relação ao legado**) com quem aceitou. Se o
pedido for um ajuste simples, diga isso e sugira `altis-especificar`. Na dúvida, pergunte ao gerente ou ao PO.

## Antes de começar

1. Leia `principios.md`, `gates.md`, `projeto.md` e `documentos.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.

## Passos

1. Encontre a origem do pedido (ata em `docs/projeto/atas/`, retorno do cliente ou mensagem) e cite-a.
2. Numere a mudança: próximo `MUD-nnn` em `docs/projeto/12-formalizacao-de-mudancas/`. Crie `MUD-nnn.md` a partir do
   template, com `identificador: MUD-<PROJETO>-nnn`.
3. Escreva a solicitação: o que muda, o motivo, e a diferença em relação ao que está acordado (cite RF, RN, documento
   de contratação ou plano de execução).
4. Faça a análise de impacto lendo o repositório e as specs:
   - requisitos afetados, novos ou removidos;
   - esforço estimado e efeito no cronograma (ou "A definir com o gerente");
   - riscos novos (proponha a entrada no plano de risco);
   - documentos que precisarão de nova versão.
5. Não registre valores, prazos ou aceite que a pessoa não informou.

## Gerar PDF e DOCX

```sh
python3 "${CLAUDE_PLUGIN_ROOT}/scripts/gerar_documento.py" ARQUIVO.md   # Codex: ../../scripts/ a partir desta skill
```

Precisa de `pandoc`, `libreoffice`, `python3-yaml`, `python3-docx` e `poppler-utils`. Sem essas ferramentas na máquina,
não instale nada: diga que o job `altis-documentos` do GitLab CI gera os arquivos no próximo push
(`ci/documentos.gitlab-ci.yml`). A saída fica em `dist/documentos/<identificador>_v<versao>.pdf` e `.docx`.

## Gates

1. O **gerente** revisa o impacto e decide se envia ao cliente.
2. **Gate: Mudança de escopo** (cliente): aprova ou recusa. Registre a decisão, quem decidiu e a data no documento e em `docs/historico.md`.
3. Aprovada, sugira `altis-especificar` para cada RF afetado e `altis-documento` para os documentos que mudam.
   Recusada, encerre sem tocar nas specs.

## Próximo passo

Consulte `fluxo.md` em `referencias/`. MUD autorizada pelo patrocinador: `altis-especificar` no RF afetado. Recusada ou pendente: o RF fica bloqueado em `specs/indice.md` e nada é executado.
