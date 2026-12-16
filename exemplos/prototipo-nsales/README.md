# Protótipo NSALES — NSALES — CRM NOVUS

Protótipo navegável das telas do projeto NSALES — CRM NOVUS (NOVUS Produtos Eletrônicos), gerado pela skill `altis-prototipar` do plugin
Altis SDD. Serve para validar o entendimento dos requisitos com o cliente antes do desenvolvimento. **Não é o
sistema**: não há back-end, e todos os dados são fictícios e ficam só na memória do navegador.

## Origem deste exemplo

Gerado pela skill `altis-prototipar` para testar a base: as telas da Cotação Expressa do piloto NSALES. A lista
(M07-RF-002) e o detalhe (M07-RF-003) seguem os protótipos estáticos de 15/12/2026; a aba Linha do tempo segue a spec
M07-RF-001 (revisão 2), com as pendências da spec marcadas como "A definir". O resultado de cada critério de aceite
está em `telas.md`.

## Rodar

```sh
npm install
npm start              # http://localhost:3000
npm run build          # dist/ para publicar (GitLab Pages ou servidor estático)
npm run build:arquivo  # dist-arquivo/index.html: um único arquivo para enviar ao cliente
npm run serve          # serve o dist/ em http://localhost:4173
```

## Onde está cada coisa

| Caminho | O que é |
| --- | --- |
| `src/telas.js` | Registro das telas: rota, título, requisitos (IDs do 05), o que revisar e menu. Rotas, menu e tela inicial saem daqui. |
| `src/views/<módulo>/` | Uma tela por arquivo `.jsx`. |
| `src/mocks/` | Dados fictícios e as operações simuladas (criar, editar, mudar status). |
| `src/components/TabelaDados.jsx` | Tabela com busca, ordenação, paginação e itens por página. |
| `src/components/RefRequisito.jsx`, `ADefinir.jsx`, `AvisoPrototipo.jsx`, `CabecalhoTela.jsx` | Marcação de requisito, lacuna "A definir", aviso de protótipo e título da tela. |
| `telas.md` | Roteiro de revisão com o cliente (vai para a seção 03 do documento de UX/UI). |

## Base

Layout do [CoreUI Free React Admin Template](https://github.com/coreui/coreui-free-react-admin-template) v5.7.0 (MIT),
com React 19, Vite e Bootstrap 5. Use só os componentes gratuitos de `@coreui/react`; os componentes Pro (Smart Table,
Date Range Picker, Multi Select) não estão disponíveis.
