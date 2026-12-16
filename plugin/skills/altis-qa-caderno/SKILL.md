---
name: altis-qa-caderno
description: Gera e mantém o Caderno de testes (CT) a partir dos critérios de aceite das specs aprovadas, com o agente altis-qa, e gera o PDF e o DOCX. Use quando a pessoa disser "caderno de testes", "gerar casos de teste", "CTs da sprint" ou antes de enviar uma versão ao cliente.
---

# altis-qa-caderno — caderno de testes

## Antes de começar

1. Leia `principios.md`, `gates.md`, `projeto.md` e `documentos.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.

## Passos

1. Liste as specs aprovadas ou implementadas que ainda não têm casos no caderno (`docs/projeto/08-caderno-de-testes.md`;
   crie a partir do template se não existir).
2. Chame o agente `altis-qa` em modo caderno, uma vez por spec, passando só a spec e o trecho atual do caderno. Ele
   devolve casos `CT-nnn` (numeração sequencial do projeto, ver `ids.md`) com requisito ligado, objetivo,
   pré-condições, passos e resultado esperado, e marca quais podem ser automatizados.
3. Insira os casos na seção 03, sob `### <RF> — <título>`, sem renumerar casos existentes. Caso de RF alterado
   ganha nova versão do caso, não um número novo.
   Em projeto de **reconstrução**, peça também os **casos de caracterização**: entradas da massa **fictícia** do
   projeto (ver `altis-arquitetura`), carregadas igualmente no legado e no sistema novo, o resultado que o legado
   produz hoje (capturado e guardado como evidência) e a comparação com o sistema novo. Nas **Diferenças em relação ao
   legado** da spec, o caso confere o resultado novo, não o do legado. Esses casos são automatizados sempre que
   possível e rodam a cada versão.
3.1 **Dados.** Pré-condições e evidências usam só dados fictícios. Nunca copie dados de produção ou do legado, nem
   anonimizados (princípio 14). Se um caso precisa de uma situação que a massa não tem, acrescente-a ao script da massa.
4. Confira a cobertura: todo critério de aceite tem pelo menos um caso. Liste os que faltam.
5. Atualize `specs/indice.md` com os CTs de cada RF.

## Gerar PDF e DOCX

```sh
python3 "${CLAUDE_PLUGIN_ROOT}/scripts/gerar_documento.py" ARQUIVO.md   # Codex: ../../scripts/ a partir desta skill
```

Precisa de `pandoc`, `libreoffice`, `python3-yaml`, `python3-docx` e `poppler-utils`. Sem essas ferramentas na máquina,
não instale nada: diga que o job `altis-documentos` do GitLab CI gera os arquivos no próximo push
(`ci/documentos.gitlab-ci.yml`). A saída fica em `dist/documentos/<identificador>_v<versao>.pdf` e `.docx`.

## Aprovação do cliente

**Gate: Cliente aprova os casos de teste** (QA e cliente) antes do envio da versão que ele cobre. Registre o envio e o prazo em
`docs/historico.md` como em `altis-documento`. A execução dos casos fica com `altis-qa-executar`.

## Próximo passo

Consulte `fluxo.md` em `referencias/`. Caderno aprovado pelo cliente: está pronto para `altis-qa-executar` quando a versão chegar à homologação interna. Se o cliente pedir ajuste nos casos, volte a esta skill.
