# Protótipos

## Base padrão

Todo protótipo da Altis parte do **CoreUI Free Vue Admin Template v5.6.0** (licença MIT,
https://github.com/coreui/coreui-free-vue-admin-template), com Vue 3, Vite e Bootstrap 5. A versão é fixada em
`scripts/prototipo_base.sh`. O script remove as telas de demonstração e aplica a camada Altis de `prototipo/base/`:

| Peça | Para que serve |
| --- | --- |
| `src/telas.js` | Registro único das telas: gera rotas, menu e o roteiro de revisão (tela inicial). |
| `TabelaDados.vue` | Listagem com busca sem acento, ordenação por coluna, paginação e itens por página. |
| `CabecalhoTela.vue`, `RefRequisito.vue` | Título da tela e os IDs de requisito que ela representa. |
| `ADefinir.vue` | Marca o que a spec não define. O protótipo não inventa regra. |
| `AvisoPrototipo.vue` | Faixa fixa: protótipo, dados fictícios, nada é gravado. |
| Seletor de perfil no cabeçalho | Simula perfis e permissões da spec. |
| `npm run build:arquivo` | Gera um único HTML que abre sem servidor, para enviar ao cliente. |

### Por que este template

- **Licença.** MIT e mantido (versão 5.6.0 de 2026). O PrimeVue, base do Sakai, passou a ter licença comercial na
  versão 5, o que não serve de padrão para uma empresa.
- **Stack.** Vue 3 e Vite, como a stack padrão (Java no back-end, Vue no front-end). O mesmo CoreUI existe em Bootstrap
  puro, React e Angular, então o visual do protótipo se reproduz em projetos de outra stack (o NSALES usa Bootstrap 5).
- **Admin genérico.** Sidebar, cabeçalho, breadcrumb, cards, formulários, tabelas, modais, abas e tema claro e escuro,
  que cobrem quase toda tela de sistema de gestão.
- **Limite.** Os componentes avançados (Smart Table, Date Range Picker, Multi Select) são Pro e não entram. A
  `TabelaDados` da camada Altis cobre a listagem.

Alternativas avaliadas em 2026-12: Sakai (PrimeVue 4, MIT, mas a linha 5 é comercial), Materio (Vuetify, MIT, sem
atualização desde janeiro de 2025), AdminLTE 4 (Bootstrap puro, sem Vue).

## Onde fica no projeto

```
prototipo/
  src/telas.js        telas, rotas e RFs
  src/views/<modulo>/ uma tela por arquivo
  src/mocks/          dados fictícios e operações simuladas
  telas.md            roteiro de revisão (seção 03 do documento de UX/UI)
  capturas/           capturas geradas por verificar_prototipo.mjs
```

`prototipo/` fica no repositório do projeto, ao lado de `specs/`, e segue as mesmas branches. Não versione
`node_modules/`, `dist/` e `dist-arquivo/`.

## Regras

- Dados só fictícios. Nunca copie dados de clientes, do legado ou da base de produção.
- Protótipo não é código de produção. Na sprint, o front-end do sistema é escrito do zero com a arquitetura aprovada,
  usando o protótipo como referência visual e de comportamento.
- Cada tela cita os RFs (`RefRequisito`), e cada comportamento simulado cita a regra no código.
- Mudança pedida na validação que altera a spec volta para `altis-especificar`; a que altera escopo, para `altis-mudanca`.

## Exemplo

`exemplos/prototipo-nsales/` no repositório do plugin: lista e detalhe da Cotação Expressa (M07-RF-002 e M07-RF-003) e
a aba Linha do tempo (M07-RF-001), com os critérios CA-01 a CA-07 simulados.
