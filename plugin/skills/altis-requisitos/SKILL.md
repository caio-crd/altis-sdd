---
name: altis-requisitos
description: Compila as specs aprovadas no documento de Requisitos (REQ) do cliente e gera o PDF e o DOCX. Use quando a pessoa disser "atualizar o documento de requisitos", "gerar o REQ", "compilar requisitos" ou depois que um lote de specs for aprovado.
---

# altis-requisitos — documento de requisitos

O documento de requisitos não é escrito à mão nas seções de requisitos: ele é compilado das specs aprovadas, para que o
cliente leia exatamente o que vai ser implementado.

## Antes de começar

1. Leia `principios.md`, `gates.md`, `projeto.md` e `documentos.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.

## Passos

1. Se `docs/projeto/05-requisitos.md` não existe, crie a partir do template como em `altis-documento` e escreva à mão
   a visão geral e a lista de módulos. Os blocos entre `<!-- gerado: ... -->` e `<!-- /gerado: ... -->` não são
   editados à mão.
2. Confira em `specs/indice.md` quais specs estão **aprovadas** ou **implementadas**. Spec em rascunho ou revisão não
   entra. Avise a pessoa das que ficaram de fora.
3. Compile:

   ```sh
   python3 "${CLAUDE_PLUGIN_ROOT}/scripts/compilar_requisitos.py"   # Codex: ../../scripts/ a partir desta skill
   ```

   O script agrupa as RFs por módulo (campo `- Módulo:` da spec), inclui as RNFs de `specs/RNF-nnn/` e as regras de
   `specs/regras-compartilhadas.md`. Descrição, diferenças em relação ao legado (como "diferenças em relação ao
   sistema atual"), regras e critérios de aceite vão para o cliente, sem a coluna "Fonte no legado"; comportamento do
   legado, plano de implementação, decisões e pendências não vão.
4. Leia o resultado. Se uma spec aprovada tem pendência aberta que afeta o cliente, aponte antes de enviar. Se o
   script avisar que um trecho cita arquivo ou código do legado, reescreva o trecho na spec com o que o usuário vê e
   compile de novo.
5. Suba a versão conforme `documentos.md` se a anterior já foi enviada.

## Gerar PDF e DOCX

```sh
python3 "${CLAUDE_PLUGIN_ROOT}/scripts/gerar_documento.py" ARQUIVO.md   # Codex: ../../scripts/ a partir desta skill
```

Precisa de `pandoc`, `libreoffice`, `python3-yaml`, `python3-docx` e `poppler-utils`. Sem essas ferramentas na máquina,
não instale nada: diga que o job `altis-documentos` do GitLab CI gera os arquivos no próximo push
(`ci/documentos.gitlab-ci.yml`). A saída fica em `dist/documentos/<identificador>_v<versao>.pdf` e `.docx`.

## Enviar ao cliente

Mesmo envio e gate de `altis-documento`: o gerente confirma, e a **Revisão documental** do cliente tem 5 dias úteis, registrados em `docs/historico.md`.
Pedido de mudança que chegar na revisão vai para `altis-mudanca`; esclarecimento volta para `altis-especificar`.

## Próximo passo

Consulte `fluxo.md` em `referencias/`. Se o cliente comentar o documento, trate o comentário em `altis-ata` e depois em `altis-especificar`. Sem comentário, o documento segue a revisão documental de 5 dias úteis.
