---
name: altis-arquitetura
description: Conduz a preparação técnica: escreve o design de arquitetura com o elefante (egm-draft), revisa com peixinhos (egm-review), gera o documento de arquitetura e prepara a estrutura do repositório e do pipeline. Use quando a pessoa disser "arquitetura do projeto", "design técnico", "preparação técnica" ou "estrutura do repositório".
---

# altis-arquitetura — preparação técnica

## Antes de começar

1. Leia `principios.md`, `gates.md`, `projeto.md`, `fluxo.md` e `documentos.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.
3. Esta é uma das três frentes em paralelo da fase 1. Ela não espera as specs nem os protótipos, mas lê o que já existir.

## Passos

1. **Insumos.** Leia `docs/origem/`, o TAP, `specs/indice.md`, `docs/decisoes/` e as conclusões da POC. Em projeto de
   reconstrução (`tipo: reconstrucao`), leia também o legado e as decisões de stack do alvo.
2. **Direção.** Se houver dúvida entre abordagens, chame `egm-brainstorm` antes de escrever.
3. **Design com o EGM.** Chame `egm-draft` para escrever o design de arquitetura em `docs/projeto/07-arquitetura.md`, a
   partir do template. O design registra componentes, tecnologias, ambientes, requisitos não funcionais (`RNF-nnn`),
   decisões e alternativas. O que não estiver nos insumos fica "A definir", nunca suposição.
4. **Revisão.** Chame `egm-review` com peixinhos sem contexto, incluindo o estágio de prontidão para implementação.
   Trate os achados com `egm-resolve`. Se o ambiente não cria subagentes, pare e avise.
4.1 **Dados de teste.** O design define a massa de dados dos testes automatizados, dos testes de tela e dos casos de
   caracterização: **dados fictícios**, gerados por script versionado no repositório (seed ou fábricas), carregados do
   mesmo jeito em cada ambiente de teste e, em reconstrução, também no legado rodando localmente para comparação.
   Nunca uma cópia da produção, nem anonimizada: nenhum dado do cliente sai da base de origem (princípio 14). Os casos
   raros que só existem na produção ficam sem teste; registre isso como risco aceito no plano de risco, e quando um
   defeito real revelar um caso assim, acrescente-o à massa fictícia.
5. **Decisões.** Cada decisão técnica vira um arquivo em `docs/decisoes/AAAA-MM-DD-titulo.md`.
6. **Estrutura.** Proponha a árvore do repositório (pastas, branches de `altis.json`, padrões de código e de teste) e
   mostre antes de criar. Crie só com a confirmação da pessoa. Não crie o projeto no GitLab sem pedido explícito.
7. **Pipeline.** Quando a arquitetura estiver aprovada, sugira `altis-ci`.
8. **Documento.** Gere o PDF e o DOCX com `altis-documento` (documento de arquitetura) e comece o guia de deploy.
9. **Gate: aprovar arquitetura** (arquiteto). A skill nunca aprova. Registre a decisão conforme `gates.md`.

## Próximo passo

Consulte `fluxo.md`. Arquitetura aprovada: `altis-ci` e, com as outras frentes prontas, `altis-prontidao` modo
`primeira-sprint`. Achados que mudam o escopo: `altis-mudanca`.
