# Protótipos

## Base padrão

Todo protótipo da Altis parte do **CoreUI Free React Admin Template v5.7.0** (licença MIT,
https://github.com/coreui/coreui-free-react-admin-template), com React 19, Vite e Bootstrap 5. A equipe escolheu
React para os protótipos em 16/12/2026. A versão é fixada em `scripts/prototipo_base.sh`. O script remove as telas de
demonstração e aplica a camada Altis de `prototipo/base/`:

| Peça | Para que serve |
| --- | --- |
| `src/telas.js` | Registro único das telas: gera rotas, menu e o roteiro de revisão (tela inicial). |
| `TabelaDados.jsx` | Listagem com busca sem acento, ordenação por coluna, paginação e itens por página. |
| `CabecalhoTela.jsx`, `RefRequisito.jsx` | Título da tela e os IDs de requisito que ela representa. |
| `ADefinir.jsx` | Marca o que a spec não define. O protótipo não inventa regra. |
| `AvisoPrototipo.jsx` | Faixa fixa: protótipo, dados fictícios, nada é gravado. |
| `utils/loja.js` | `notificar()` e `useLoja()`: os mocks avisam as telas quando os dados mudam. |
| Seletor de perfil no cabeçalho | Simula perfis e permissões da spec (estado `perfil` no Redux). |
| `npm run build:arquivo` | Gera um único HTML que abre sem servidor, para enviar ao cliente. |

### Por que este template

- **Licença.** MIT e mantido (versão 5.7.0 de 2026). Só os componentes gratuitos entram.
- **Stack.** React e Vite. O mesmo CoreUI existe em Bootstrap puro, Vue e Angular, então o visual do protótipo se
  reproduz em projetos de outra stack (o NSALES usa Bootstrap 5).
- **Admin genérico.** Sidebar, cabeçalho, breadcrumb, cards, formulários, tabelas, modais, abas e tema claro e escuro,
  que cobrem quase toda tela de sistema de gestão.
- **Limite.** Os componentes avançados (Smart Table, Date Range Picker, Multi Select) são Pro e não entram. A
  `TabelaDados` da camada Altis cobre a listagem.

Alternativas avaliadas em 2026-12: templates com shadcn/ui (MIT, mas Tailwind e sem um template de referência estável),
react-admin (MIT, voltado a CRUD com back-end, mais pesado para protótipo), Sakai/PrimeReact (o PrimeReact 11 passou a
ter licença comercial da PrimeTek).

## Onde fica no projeto

```
prototipo/
  src/telas.js        telas, rotas e RFs
  src/views/<modulo>/ uma tela por arquivo .jsx
  src/mocks/          dados fictícios e operações simuladas
  telas.md            roteiro de revisão (seção 03 do documento de UX/UI)
  capturas/           capturas geradas por verificar_prototipo.mjs
```

`prototipo/` fica no repositório do projeto, ao lado de `specs/`, e segue as mesmas branches. Não versione
`node_modules/`, `dist/` e `dist-arquivo/`.

## Regras

- Dados só fictícios. Nunca copie dados de clientes, do legado ou da base de produção.
- Protótipo não é código de produção. Na sprint, o front-end do sistema é escrito com a arquitetura aprovada, usando o
  protótipo como referência visual e de comportamento.
- Cada tela cita os RFs (`RefRequisito`), e cada comportamento simulado cita a regra no código.
- Mudança pedida na validação que altera a spec volta para `altis-especificar`; a que altera escopo, para `altis-mudanca`.

## Exemplo

`exemplos/prototipo-nsales/` no repositório do plugin: lista e detalhe da Cotação Expressa (M07-RF-002 e M07-RF-003) e
a aba Linha do tempo (M07-RF-001), com os critérios CA-01 a CA-07 simulados.
