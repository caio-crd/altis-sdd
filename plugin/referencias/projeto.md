# Estrutura de um projeto Altis

## `altis.json` na raiz do repositório do projeto

Criado por `altis-iniciar`. As skills leem este arquivo antes de qualquer coisa.

```json
{
  "projeto": "TUTUBE",
  "nome": "TuTube",
  "tipo": "novo | reconstrucao",
  "cliente": "#EmpresaDoCliente",
  "contratacao": { "tipo": "PTEC | PECOM | plano de trabalho", "arquivo": "docs/origem/<arquivo>" },
  "gitlab": { "projeto": "altis/tutube", "branchBase": "main" },
  "gestao": { "ferramenta": "gitlab-issues", "quadro": "<url do quadro de issues>" },
  "ci": { "runners": { "build": [], "dev": [], "homologacaoInterna": [], "homologacaoCliente": [] } },
  "ambientes": {
    "dev": { "branch": "develop" },
    "homologacaoInterna": { "branch": "homolog" },
    "homologacaoCliente": { "branch": "release", "responsavel": "cliente" }
  },
  "papeis": { "gerente": "", "arquiteto": "", "po": "", "qa": "", "design": "" },
  "aprovacao": { "specBaixoRisco": "automatica | arquiteto" }
}
```

`tipo` é `reconstrucao` quando o projeto reconstrói um sistema existente com paridade de comportamento; nesse caso
`legado` aponta para o código e a base de referência:

```json
"legado": { "repositorio": "<projeto no GitLab ou caminho>", "banco": "<base de referência, só leitura; os dados não saem dela>", "stack": "<tecnologias>", "reversa": "docs/legado/reversa/" }
```

`legado.reversa` aponta para a saída do Reversa, quando ele foi usado (ver `reversa.md`).

`legado.banco` serve para ler a estrutura (tabelas, triggers, procedures) e confirmar comportamento. Os dados dele não
são copiados para testes, protótipos ou evidências, nem anonimizados: os testes usam dados fictícios (princípio 14).

`aprovacao.specBaixoRisco` diz quem aprova a spec de baixo risco: `automatica` (padrão, decisão de dezembro de 2026) ou
`arquiteto`. A spec de alto impacto vai sempre para o arquiteto. Ver `risco-spec.md`.

O arquiteto acumula o que antes era do tech lead. `po` é o PO ou Scrum Master que conduz o refinamento.

`ci.runners` guarda as tags dos GitLab Runners por ambiente; `altis-ci` pergunta quando estiverem vazias.

Campos vazios são permitidos. Uma skill que precisa de um campo vazio pergunta à pessoa e grava a resposta.

## Pastas

```
altis.json
docs/
  concepcao/     fase de Concepção, quando houve: atas/ e analise-tecnica.md
  origem/        documento de contratação (somente leitura)
  projeto/       os 13 documentos da Altis em markdown
  atas/          atas das conversas com o cliente (AAAA-MM-DD-assunto.md)
  brainstorm/    brainstorms internos com a IA que originam specs (AAAA-MM-DD-tema.md)
  decisoes/      decisões técnicas (uma por arquivo, AAAA-MM-DD-titulo.md)
  legado/        só em projeto com legado: reversa/ (saída do Reversa)
  historico.md   decisões de gate que não ficam no GitLab
specs/
  indice.md      lista de módulos, RFs, RNs, RNFs e CTs com status
  M01-RF-001/
    spec.md
    revisao/     contexto.md (trechos que os peixinhos leem) e relatórios dos peixinhos (egm-review)
prototipo/       protótipo navegável (altis-prototipar); ver prototipo.md
```
