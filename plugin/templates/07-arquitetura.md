---
documento: ARQ
titulo: Documento de arquitetura
projeto: "{{PROJETO}}"
cliente: "{{CLIENTE}}"
identificador: ARQ-{{PROJETO}}-001
versao: "0.1"
sumario: true
historico:
  - versao: "0.1"
    data: "{{DATA}}"
    resumo: Versão inicial.
aprovacao:
  responsavel: ""
  cargo: ""
  empresa: "{{CLIENTE}}"
  data: ""
---

## 01. Objetivo do documento

Representar a organização técnica da solução e a relação entre seus atores, componentes, tecnologias e ambientes.

## 02. Cenário atual

O cenário de partida ajuda a entender o que já existe e quais partes da solução serão aproveitadas, alteradas ou integradas ao projeto.

<!-- instrução: o que existe hoje e o que a solução substitui ou integra. -->

## 03. Diagrama geral da solução, topologia e ambientes

O diagrama mostra onde a solução é acessada, como suas partes se distribuem e por quais conexões as informações passam.

![Figura 1. Visão geral da solução.](arquitetura/visao-geral.png)

<!-- instrução: 2 parágrafos lendo o diagrama: onde cada usuário acessa e por onde passam as informações. -->

Os ambientes de teste usam somente dados fictícios, criados para os testes. Nenhum dado do cliente é copiado para esses ambientes, nem de forma anonimizada.

<!-- instrução: como a massa fictícia é gerada e carregada em cada ambiente; o que fica sem teste por não existir na massa fictícia. -->

## 04. Componentes, tecnologias e comunicação

Os componentes são as partes técnicas que desempenham funções na solução e se comunicam para atender aos usuários. A tabela complementa o diagrama ao apresentar a função de cada componente, as tecnologias adotadas e os detalhes de comunicação que afetam o funcionamento da solução.

| Componente | Função | Tecnologia | Detalhe relevante |
| --- | --- | --- | --- |
| | | | |

## 05. Organização interna da solução

A organização interna destaca as divisões do código que ajudam a localizar uma mudança e a entender onde ela precisa ser verificada.

<!-- instrução: por componente, como o código está dividido e onde cada tipo de mudança precisa ser verificado. -->

## Referências e anexos

Os materiais relacionados a seguir complementam este documento e permitem consultar o detalhamento pertinente ao projeto.

| ID / referência | Título ou identificação | Versão/data | Local de acesso | Relação com este documento |
| --- | --- | --- | --- | --- |
| <!-- ex.: D01 --> | <!-- ex.: TAP-PROJETO-001 --> | | Pasta do projeto | |
