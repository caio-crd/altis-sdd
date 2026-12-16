# Dados fictícios

Um arquivo por entidade (`cotacoes.js`, `clientes.js`...). Regras:

- Só dados inventados: nomes como "Alfa Alimentos Ltda", e-mails `@exemplo.test`, CNPJs `00.000.000/0001-00`.
  Nunca copie dados reais do cliente ou do legado.
- Guarde o estado num array do módulo e exporte funções (`listar`, `obter`, `salvar`, `mudarStatus`) que as telas
  chamam. Toda função que altera dados chama `notificar()` de `utils/loja.js`; as telas chamam `useLoja()` para
  redesenhar. Assim criar, editar e mudar status funcionam durante a sessão e somem ao recarregar.
- Use os valores de domínio da spec (status, probabilidades, unidades) exatamente como escritos lá.
- Gere volume suficiente para exercitar paginação e filtros (ex.: 30 a 60 registros).
