---
name: altis-prototipar
description: Gera ou atualiza o protótipo navegável das telas de um ou mais requisitos (M07-RF-002), a partir das specs, sobre o template de admin panel padrão da Altis (CoreUI Free React, MIT). Use quando a pessoa disser "prototipar", "protótipo da tela", "gerar layout", "mockup funcional" ou "telas para o cliente validar".
---

# altis-prototipar — protótipo navegável a partir da spec

O protótipo é a frente de design da fase 1 e serve ao gate **Validar protótipos** (design e cliente). Ele mostra as
telas com dados fictícios e comportamento simulado: filtros, ordenação, paginação, formulários, mudanças de status e
campos que aparecem conforme o estado. Não tem back-end e não é o início do sistema.

## Antes de começar

1. Leia `principios.md`, `gates.md`, `projeto.md` e `prototipo.md` em `referencias/` na raiz do plugin
   (Claude Code: `${CLAUDE_PLUGIN_ROOT}/referencias/`; Codex: `../../referencias/` a partir desta skill).
2. Leia `altis.json` na raiz do projeto. Se não existir, pare e sugira `altis-iniciar`.
3. Confira `node` 20 ou mais novo e `npm`. Sem eles, pare e avise.

## Passos

1. **Quais requisitos.** Identifique os RFs pelo ID ou pelo módulo em `specs/indice.md`. Leia cada `spec.md`, as atas e
   as decisões ligadas e o que o projeto já tiver de UX (`docs/projeto/06-ux-ui.md`). Spec em rascunho serve, mas o
   protótipo herda as pendências dela (passo 5).
2. **Base.** Se `prototipo/` não existir na raiz do projeto, crie com
   `bash <raiz do plugin>/scripts/prototipo_base.sh prototipo <SIGLA> "<nome>" "<cliente>"`, usando `projeto`, `nome`
   e `cliente` de `altis.json`, e rode `npm install` em `prototipo/`. Preencha `perfis` em
   `prototipo/src/prototipo.config.js` com os perfis das specs (inclua um sem permissão quando a spec tiver regra de
   acesso). Nunca troque o template nem a versão fixada no script sem decisão do arquiteto em `docs/decisoes/`.
3. **Telas.** Para cada RF, liste as telas que ele pede (lista, detalhe, formulário, modal, aba) e mostre a lista à
   pessoa antes de escrever. Cada tela vira:
   - um componente React em `prototipo/src/views/<modulo>/<Tela>.jsx` (ex.: `views/m07/CotacoesLista.jsx`);
   - uma entrada em `prototipo/src/telas.js` com `caminho`, `nome`, `componente` (`React.lazy`), `requisitos`,
     `revisar`, `modulo` e, para rotas com parâmetro, `exemplo`. Menu, rotas e roteiro de revisão saem daí.
4. **Dados e comportamento.** Escreva os dados fictícios e as operações em `prototipo/src/mocks/<entidade>.js`, conforme
   `prototipo/src/mocks/README.md`: toda função que altera dados chama `notificar()`, e as telas usam `useLoja()`
   para redesenhar. Cada regra (RN) e critério de aceite (CA) que se vê na tela deve funcionar no
   protótipo: um filtro filtra, uma mudança de status grava o que a regra manda, um campo condicional aparece só no
   estado certo, um perfil sem permissão não vê o que a regra esconde. Comente no código o ID da regra que cada trecho
   simula.
5. **Fidelidade à spec.** Rótulos, colunas, filtros, domínios e ordem padrão vêm da spec, com a grafia dela. O que a
   spec não diz não se inventa: marque na tela com `<ADefinir motivo="..."/>` e liste no relatório. Pendência aberta
   na spec aparece como `ADefinir` com o número da pendência. Marque cada tela e bloco com `RefRequisito`.
6. **Componentes.** Use o layout e os componentes gratuitos de `@coreui/react` (CCard, CForm*, CTable, CModal, CNav,
   CBadge, CToast), ícones de `@coreui/icons` e os da camada Altis: `TabelaDados` para listagens, `CabecalhoTela`,
   `RefRequisito`, `ADefinir`. O perfil simulado está no Redux (`useSelector((s) => s.perfil)`). Não use componentes
   Pro do CoreUI nem bibliotecas novas sem pedir.
7. **Verificação.** Em `prototipo/`, rode `npm run build` (sem erros) e, com `npm run serve` no ar,
   `node <raiz do plugin>/scripts/verificar_prototipo.mjs http://localhost:4173/ capturas`. O script abre cada tela do
   roteiro, falha com erro de JavaScript ou rota quebrada e salva capturas. Percorra no navegador, com Playwright ou à
   mão, cada CA que o protótipo simula e anote o resultado.
8. **Roteiro.** Atualize `prototipo/telas.md` (mesma tabela da seção 03 do documento de UX/UI) e, com `altis-documento`,
   as seções 02 a 04 de `docs/projeto/06-ux-ui.md`, usando as capturas.
9. **Entrega.** `npm run build:arquivo` gera `prototipo/dist-arquivo/index.html`, um único arquivo que abre sem
   servidor, para enviar ao cliente. Para publicar, use o job do GitLab Pages de `ci/prototipo.gitlab-ci.yml`.
10. **Gate: validar protótipos** (design e cliente). A skill nunca aprova. Registre a decisão conforme `gates.md`. Ajustes
    pedidos pelo cliente que mudam a spec voltam para `altis-especificar`; os que mudam escopo, para `altis-mudanca`.

## Relatório ao final

Telas criadas ou alteradas (rota e RFs), CAs simulados e o resultado de cada um, itens `A definir`, e o caminho do
arquivo único e das capturas.

## Próximo passo

Consulte `fluxo.md`. Protótipo validado: a frente de design está pronta para `altis-prontidao` modo `primeira-sprint`.
Na sprint, `altis-desenvolver` usa o protótipo como referência de tela, não como código de produção.
