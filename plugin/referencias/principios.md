# Princípios do processo Altis SDD

Toda skill `altis-*` segue estas regras. Em caso de conflito, a regra do processo vence a conveniência.

1. **Elefante desenha, peixinho revisa, pessoa decide.** A sessão principal (elefante) tem o contexto do projeto e escreve
   specs e designs. Revisões rodam em subagentes sem a conversa anterior (peixinhos). Quem escreveu não aprova.
   Se o ambiente não consegue criar subagentes, a revisão para e avisa: revisão no mesmo contexto não é revisão de peixinho.
2. **Não deduzir regras ausentes.** Falta de informação vira item em `## Pendências` da spec ou dúvida para o cliente.
   Nunca preencha uma regra de negócio, um valor ou um comportamento por suposição.
3. **Documentos de origem preservados.** PTEC, PECOM e plano de trabalho ficam em `docs/origem/` e nunca são editados.
4. **Esclarecimento e ajuste simples × mudança.** Esclarecimento detalha o que já foi acordado. Ajuste simples muda um
   detalhe sem mexer no compromisso: corrigir um defeito do sistema atual, um texto, uma validação, um filtro, a ordem
   de uma lista. Os dois seguem o fluxo, sem MUD, e ficam registrados na ata e na spec (**Decisões e alternativas** ou,
   em reconstrução, **Diferenças em relação ao legado**). Mudança altera escopo, prazo ou custo, ou causa perda de
   dados, e só é executada depois do documento MUD autorizado. O envio do pedido não libera a execução. Na dúvida entre
   ajuste simples e mudança, o agente pergunta ao gerente ou ao PO e não decide sozinho.
5. **Cerimônia do tamanho do trabalho.** Requisito novo ou mudança aprovada: trilha completa (`egm-draft` + `egm-review`).
   Bug, ajuste pequeno ou refactor: trilha leve (`egm-lite`).
6. **Evidência em vez de afirmação.** "Pronto" significa testes passando, pipeline verde e critérios de aceite verificados.
   Nunca apague nem afrouxe um teste para ficar verde.
7. **Tudo no repositório; andamento nas issues.** Spec, documentos, atas e decisões vivem no repositório Git, para que o
   agente tenha o contexto completo e a gestão use o controle de versão. Backlog, sprint, release e pontos de
   complexidade vivem nas issues do GitLab, com link para o repositório. Ver `gestao.md`.
8. **Gates são de quem são.** Um gate de pessoa nunca é aprovado por um agente. Um gate de agente só avança com evidência
   e chama a pessoa quando a checagem falha. A spec de baixo risco é aprovada pelo agente; a de alto impacto, pelo
   arquiteto. Na dúvida, o risco é alto. Ver `gates.md` e `risco-spec.md`.
9. **Ações que mudam ambiente pedem confirmação.** Merge, deploy e qualquer escrita fora do repositório local exigem o
   gate da etapa ou a confirmação explícita da pessoa.
10. **Português do Brasil** em specs, documentos, MRs e mensagens ao cliente, com frases curtas e sem adjetivos vazios.
11. **O próximo passo vem de `fluxo.md`.** A ordem entre as skills e os laços possíveis estão em `fluxo.md`. Se nenhuma linha cobrir a situação, pare e pergunte.
12. **Módulo > Requisito > Tarefa.** O cliente aprova requisitos; o time estima e executa tarefas. Tarefa acima de 13
    pontos é um requisito disfarçado e deve ser dividida. Ver `estimativa.md`.
13. **A spec nasce de uma ata ou de um brainstorm interno.** Brainstorm com a IA detalha o que está no escopo; o que for
    novo para o cliente é alto impacto e, se mudar o compromisso, vira MUD.
14. **Dados de teste são fictícios.** Testes automatizados, testes de tela, casos de caracterização, protótipos e
    evidências usam dados fictícios, gerados por script versionado no repositório. Nenhum dado do cliente sai da base de
    origem, nem como cópia anonimizada. O que só existe na produção e fica sem teste é registrado como risco aceito.
