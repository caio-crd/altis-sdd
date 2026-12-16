# Roteiro de revisão do protótipo — NSALES

Mesma lista da tela inicial do protótipo, para a seção 03 do documento de UX/UI. Mantenha alinhada com `src/telas.js`.

| Fluxo ou telas | Perfil e plataforma | O que revisar | IDs do 05 | Acesso |
| --- | --- | --- | --- | --- |
| Cotações Expressas (lista) | Vendedor, web | Colunas, filtros, ordem padrão (mais recentes no topo), busca e paginação. | M07-RF-002 | `#/m07/cotacoes` · `capturas/01-cotacoes-expressas.png` |
| Cotação Expressa (detalhe, aba Cotação) | Vendedor, web | Campos e quando aparecem: Distribuidor só em Enviado ao Distribuidor, Motivo da Perda só em Perdido. | M07-RF-003 | `#/m07/cotacoes/30` · `capturas/02-cotacao-expressa.png` |
| Cotação Expressa (aba Linha do tempo) | Vendedor; perfil sem permissão não vê a aba | Editar, mudar status pelo kanban e gerar oportunidade, e conferir as linhas novas (CA-01 a CA-07). | M07-RF-001 | `#/m07/cotacoes/30`, aba Linha do tempo |

## Critérios simulados (M07-RF-001)

Conferidos com Playwright em 16/12/2026 na cotação TESTE-0031:

| CA | Ação no protótipo | Resultado |
| --- | --- | --- |
| CA-01 | Mudar status (kanban) para Perdido com motivo | 2 linhas: Status e Motivo da Perda, com o último usuário do formulário |
| CA-02 | Salvar o formulário sem mudar nada, duas vezes no mesmo dia | 1ª vez: só Data de Validade; 2ª vez: nenhuma |
| CA-03 | Apagar Notas do Rodapé da Cotação | 1 linha, valor novo vazio |
| CA-04 | Mudar só a caixa das Notas do Rodapé | Nenhuma linha (comportamento CI_AI; pendência 2) |
| CA-06 | Gerar oportunidade | 1 linha de Status com valor novo 5 |
| CA-07 | Trocar o perfil para "Sem permissão" | A aba Linha do tempo some |

CA-05 (itens, distribuidores, anexos e criação) não tem ação no protótipo, porque essas telas não fazem parte dele.
CA-08 (paridade com a base) não se aplica a protótipo.
