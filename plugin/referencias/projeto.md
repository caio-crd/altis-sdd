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
  "notion": { "projeto": "<url da página do projeto>", "backlog": "<url da base>", "atas": "<url da base>" },
  "ambientes": {
    "dev": { "branch": "develop" },
    "homologacaoInterna": { "branch": "homolog" },
    "homologacaoCliente": { "branch": "release", "responsavel": "cliente" }
  },
  "papeis": { "gerente": "", "arquiteto": "", "techLead": "", "qa": "", "design": "" }
}
```

`tipo` é `reconstrucao` quando o projeto reconstrói um sistema existente com paridade de comportamento; nesse caso
`legado` aponta para o código e a base de referência:

```json
"legado": { "repositorio": "<projeto no GitLab ou caminho>", "banco": "<cópia higienizada, só leitura>", "stack": "<tecnologias>" }
```

Campos vazios são permitidos. Uma skill que precisa de um campo vazio pergunta à pessoa e grava a resposta.

## Pastas

```
altis.json
docs/
  origem/        documento de contratação (somente leitura)
  projeto/       os 13 documentos da Altis em markdown
  decisoes/      decisões técnicas (uma por arquivo, AAAA-MM-DD-titulo.md)
  historico.md   decisões de gate que não ficam no GitLab nem no Notion
specs/
  indice.md      lista de módulos, RFs, RNs, RNFs e CTs com status
  M01-RF-001/
    spec.md
    revisao/     relatórios dos peixinhos (egm-review)
```
