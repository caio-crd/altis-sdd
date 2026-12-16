// Dados do processo SDD da Altis Lab+.
// Fonte única do site: fases, etapas, gates, papéis, agentes, documentos e ferramentas.
// Base: fluxo de projetos v0.4 (reunião de 25/11/2026), reuniões de 08/12 e de dezembro de 2026 + Elephant-Goldfish Model (Google) + modelos de documentos da Altis.

window.ALTIS = {
  versao: "0.5.0",
  atualizado: "16/12/2026",

  // Ciclo de vida: Concepção (opcional) → Preparação → Sprint → Release. A trilha 4 é futura.
  fases: [
    {
      id: "concepcao",
      numero: 0,
      titulo: "Concepção",
      selo: "Pré-projeto · opcional",
      resumo: "Atas de reunião viram uma análise técnica que alimenta o TAP. Para projetos com requisitos imaturos.",
      intro: "Muitos projetos chegam sem requisitos claros, e a análise inicial exige um TAP assinado. A Concepção resolve isso: antes do TAP, as reuniões com o cliente viram atas, e o elefante transforma as atas numa análise técnica com escopo, módulos candidatos, direção técnica, estimativa macro, riscos e dúvidas. Quando o projeto parte de um sistema legado sem documentação, o Reversa extrai módulos e regras do código.",
      nota: "Projeto com requisitos claros pula esta fase e começa na Preparação. A Concepção não cria IDs definitivos nem issues: eles nascem na análise inicial, depois do TAP.",
      trilhas: [
        { id: "concepcao", titulo: "Da ata à análise técnica", etapas: ["atas-concepcao", "reversa", "analise-tecnica", "concepcao-suficiente", "insumos-tap"] }
      ]
    },
    {
      id: "inicio",
      numero: 1,
      titulo: "Preparação",
      selo: "Abertura · acontece uma vez",
      resumo: "Documento aprovado, kickoff, TAP e base inicial para desenvolver.",
      intro: "Abrir o projeto a partir de um documento aprovado, formalizar os alinhamentos no TAP (com a análise técnica da Concepção, quando houve) e preparar uma base suficiente para começar. Aqui nasce o elefante do projeto: a sessão que guarda o contexto e passa a ser a memória do projeto.",
      nota: "A saída é uma base suficiente, não um backlog completo. Depois que as sprints começam, o detalhamento continua no ciclo de desenvolvimento, sem voltar à iniciação.",
      trilhas: [
        { id: "abertura", titulo: "Abertura e descoberta", etapas: ["aprovado", "kickoff", "analise", "poc", "saidas", "base-inicial"] },
        { id: "preparacao", titulo: "Preparação em paralelo", paralelo: 3, etapas: ["refinar-primeiros", "prototipos", "preparacao-tecnica", "base-suficiente"] }
      ]
    },
    {
      id: "sprint",
      numero: 2,
      titulo: "Sprint",
      selo: "Desenvolvimento · ciclo contínuo",
      resumo: "Refinamento contínuo em paralelo com especificação, implementação, QA e review.",
      intro: "Executar as entregas conhecidas enquanto as conversas com o cliente detalham o restante. O refinamento é contínuo, roda em paralelo à execução e é conduzido pelo PO ou Scrum Master. A spec nasce de uma ata do cliente ou de um brainstorm interno com a IA e é dividida em tarefas pontuadas (Módulo > Requisito > Tarefa). Nenhum item vai para desenvolvimento sem spec revisada pelos peixinhos; a de baixo risco é aprovada automaticamente, a de alto impacto pelo arquiteto.",
      nota: "A iniciação não se repete. Mudança de escopo, prazo ou custo, ou que cause perda de dados, só segue depois da formalização (documento MUD); ajuste simples segue registrado na ata e na spec. Trabalhar apenas com informação suficiente, sem completar lacunas por dedução.",
      trilhas: [
        { id: "refinamento", titulo: "Refinamento contínuo", etapas: ["conversar", "especificar", "requisitos-vivos", "item-claro"] },
        { id: "execucao", titulo: "Execução", etapas: ["planejar", "desenvolver", "qa-caderno", "integrar", "liberar-interna", "qa-validar", "concluida", "review", "pacote"] }
      ]
    },
    {
      id: "versao",
      numero: 3,
      titulo: "Release",
      selo: "Entrega · a cada release",
      resumo: "Release aprovada internamente, disponibilizada e testada pelo cliente.",
      intro: "Receber uma release aprovada internamente, disponibilizá-la na homologação do cliente e obter a validação. A entrega é por release testável, não por tarefa nem por sprint. O processo automatizado termina aqui.",
      nota: "Produção, correção em produção e repasse aparecem para fechar o fluxo, mas ficam fora da automação inicial.",
      trilhas: [
        { id: "homologacao", titulo: "Homologação do cliente", etapas: ["pacote-aprovado", "disponibilizar", "cliente-testa", "cliente-aprovou", "ajustar"] },
        { id: "fora", titulo: "Fora do escopo inicial", etapas: ["producao", "correcao-producao", "repasse"] }
      ]
    },
    {
      id: "existentes",
      numero: 4,
      titulo: "Integração de projetos existentes",
      selo: "Futura · em desenho",
      resumo: "Trazer ao processo um projeto que já existe, sem documento de contratação novo.",
      intro: "Quarta trilha prevista pela equipe: levar um projeto em andamento para o processo SDD. Ainda não tem etapas definidas. A ferramenta escolhida para o inventário é o Reversa, que faz a engenharia reversa do código sem documentação e gera módulos e requisitos; o candidato ao primeiro uso é o MaxTrack, um sistema .NET MVC dos anos 2000. O piloto do NSALES, uma reconstrução com paridade, também ajuda a desenhá-la.",
      nota: "Fora do escopo desta versão. Os projetos de reconstrução já são atendidos pelas fases 1 a 3, com o campo tipo reconstrucao.",
      trilhas: [
        { id: "fora", titulo: "A definir", etapas: ["integrar-existentes"] }
      ]
    }
  ],

  // tipo: etapa | decisao | marco | opcional | fora
  // gate.hoje = quem decide hoje; gate.alvo = alvo na fábrica semiautônoma ("pessoa" | "agente")
  etapas: {
    "atas-concepcao": {
      titulo: "Reuniões de concepção", tipo: "etapa",
      descricao: "Conversar com o cliente sobre o problema, o objetivo e o que ele imagina, antes de existir TAP. Cada reunião vira uma ata.",
      skill: "altis-ata", egm: null, agentes: ["elefante"],
      faz: "Transforma a transcrição ou as notas de cada reunião em ata, com decisões e dúvidas. As atas são a entrada da Concepção.",
      entradas: "Reuniões com o cliente (transcrição ou notas) e documentos que ele enviou.",
      saidas: "Atas de concepção.",
      artefatos: ["Atas de concepção"],
      onde: "docs/concepcao/atas/ no repositório (ou numa pasta de trabalho, se o repositório ainda não existe)",
      gate: null
    },
    "reversa": {
      titulo: "Engenharia reversa do legado", tipo: "opcional",
      descricao: "Quando o projeto parte de um sistema sem documentação, extrair do código os módulos, as regras e os fluxos que ele já tem.",
      skill: null, egm: null, agentes: [],
      faz: "O Reversa roda numa cópia do legado, com agentes que leem o código e geram specs rastreáveis em _reversa_sdd/, sem alterar o sistema. A Altis usa essa saída como candidatos a módulos e requisitos, nunca como spec aprovada.",
      entradas: "Cópia do código legado, versionada.",
      saidas: "Módulos, regras e fluxos extraídos, com o arquivo e a linha de origem.",
      artefatos: ["Saída do Reversa"],
      onde: "docs/legado/reversa/ no repositório",
      gate: null
    },
    "analise-tecnica": {
      titulo: "Análise técnica", tipo: "etapa",
      descricao: "Transformar as atas (e, no legado, a saída do Reversa) numa análise técnica: escopo, módulos candidatos, direção técnica, estimativa macro, riscos e dúvidas.",
      skill: "altis-conceber", egm: "egm-brainstorm", agentes: ["elefante", "peixinho-compreensao"],
      faz: "O elefante faz o brainstorm técnico com as atas, compara alternativas e escreve a análise técnica, marcando a maturidade de cada módulo. Um peixinho lê só a análise e tenta explicar o projeto de volta. Não escreve código nem cria requisitos definitivos.",
      entradas: "Atas de concepção, documentos do cliente, saída do Reversa quando houver.",
      saidas: "Análise técnica com escopo, módulos e requisitos candidatos, direção técnica, estimativa macro em pontos, riscos, hipóteses para POC e dúvidas.",
      artefatos: ["Análise técnica"],
      onde: "docs/concepcao/analise-tecnica.md",
      gate: null
    },
    "concepcao-suficiente": {
      titulo: "Concepção suficiente?", tipo: "decisao",
      descricao: "Decidir se a análise técnica basta para escrever a proposta ou o TAP, ou se é preciso outra rodada com o cliente.",
      skill: "altis-conceber", egm: null, agentes: [],
      faz: "A skill apresenta a análise técnica, as dúvidas que bloqueiam o TAP e a recomendação, e para. Quem decide é o gerente com o arquiteto.",
      entradas: "Análise técnica e dúvidas abertas.",
      saidas: "Decisão: seguir para a proposta e o TAP, nova rodada com o cliente, ou arquivar.",
      artefatos: [],
      onde: "Fim da análise técnica",
      gate: { nome: "Concepção suficiente", hoje: "Gerente e arquiteto", alvo: "pessoa" }
    },
    "insumos-tap": {
      titulo: "Insumos para o TAP", tipo: "marco",
      descricao: "A análise técnica alimenta a proposta (quando ainda não existe) e o TAP oficial.",
      skill: null, egm: null, agentes: [],
      faz: "Marco: o gerente leva a seção O que vai para o TAP para a proposta e para o TAP. Com o contrato aprovado, altis-iniciar importa docs/concepcao/ e a Preparação começa.",
      entradas: "Análise técnica aceita.",
      saidas: "Escopo, limites, premissas e marcos para o TAP.",
      artefatos: [], onde: "docs/concepcao/", gate: null
    },
    "aprovado": {
      titulo: "Projeto aprovado", tipo: "marco",
      descricao: "Início a partir de um documento aprovado: PTEC, proposta comercial (PECOM) ou plano de trabalho.",
      skill: "altis-iniciar", egm: null, agentes: [],
      faz: "Abre o projeto no GitLab (repositório e issues) e importa o documento de contratação como referência somente leitura.",
      entradas: "Aprovação de um dos documentos de contratação; a análise técnica da Concepção, quando houve.",
      saidas: "Projeto aberto, documento de contratação em docs/origem/.",
      artefatos: ["Documento de contratação (PTEC, PECOM ou plano de trabalho)"],
      onde: "docs/origem/ no repositório (o original fica com o gerente)",
      gate: { nome: "Confirmar documento de contratação", hoje: "Gerente", alvo: "pessoa" }
    },
    "kickoff": {
      titulo: "Abertura com o cliente", tipo: "etapa",
      descricao: "Apresentar escopo macro e calendário, ajustar os alinhamentos considerando o prazo contratado e formalizar a abertura.",
      skill: "altis-documento", egm: null, agentes: ["elefante"],
      faz: "Rascunha o TAP, o plano de execução e o plano de risco a partir do documento aprovado e da ata do kickoff (altis-ata), e gera os PDFs no layout da Altis.",
      entradas: "Documento aprovado com escopo e prazo contratados e, quando houve Concepção, a análise técnica.",
      saidas: "TAP oficializado, apresentação, ata, calendário inicial, plano de execução e plano de risco iniciais.",
      artefatos: ["TAP", "PE", "PR"],
      onde: "docs/projeto/ no repositório; ata em docs/atas/",
      gate: { nome: "Oficializar o TAP", hoje: "Gerente e cliente", alvo: "pessoa" }
    },
    "analise": {
      titulo: "Análise inicial", tipo: "etapa",
      descricao: "Entender necessidades com o cliente e discutir requisitos, componentes, tecnologias e alternativas. Orientar a POC e incorporar seus resultados.",
      skill: "altis-analisar", egm: "egm-brainstorm", agentes: ["elefante"],
      faz: "Conduz a entrevista em rodadas com resposta recomendada, registra decisões e dúvidas e monta o backlog inicial por módulo (M01, M02…) com os requisitos conhecidos. Se houve Concepção, parte da análise técnica em vez de recomeçar. Em reconstrução de legado, lê a saída do Reversa. Não escreve código.",
      entradas: "Documento de contratação, TAP, ata do kickoff, análise técnica da Concepção, saída do Reversa, informações do cliente, resultados da POC.",
      saidas: "Backlog inicial em construção, decisões técnicas, dúvidas e hipóteses para a POC.",
      artefatos: ["Backlog inicial", "Decisões (docs/decisoes/)"],
      onde: "Issues do GitLab (backlog) + docs/decisoes/ no repositório",
      gate: null
    },
    "poc": {
      titulo: "POC, quando necessária", tipo: "opcional",
      descricao: "Investigar uma dúvida ou hipótese técnica apontada na análise e devolver resultados, limitações e novas dúvidas.",
      skill: "altis-desenvolver", egm: null, agentes: ["desenvolvedor"],
      faz: "Executa a hipótese num branch descartável (poc/*) e registra evidência. Quando o projeto exige pesquisa, altis-documento escreve o estado da arte.",
      entradas: "Dúvida ou hipótese técnica identificada na análise.",
      saidas: "Evidências, conclusões, limitações e novas informações para a análise.",
      artefatos: ["Relatório da POC", "EA"],
      onde: "GitLab (branch poc/*) + docs/projeto/",
      gate: { nome: "Aceitar a conclusão da POC", hoje: "Arquiteto", alvo: "pessoa" }
    },
    "saidas": {
      titulo: "Saídas iniciais suficientes?", tipo: "decisao",
      descricao: "Verificar se o backlog e a direção técnica iniciais permitem avançar. Se faltar informação, continuar a descoberta.",
      skill: "altis-prontidao", egm: "egm-review", agentes: ["peixinho-compreensao"],
      faz: "Um peixinho sem contexto lê só o TAP, o backlog, as decisões e a POC e tenta explicar o projeto de volta. A skill confere a checklist (módulos com descrição macro, primeiros itens refináveis, direção técnica registrada, dúvidas bloqueantes separadas) e escreve o parecer de prontidão.",
      entradas: "Backlog inicial, direção técnica e conclusões da POC.",
      saidas: "Parecer de prontidão com a recomendação: avançar ou continuar a análise.",
      artefatos: ["Parecer de prontidão"],
      onde: "docs/projeto/ no repositório",
      gate: { nome: "Saídas iniciais suficientes", hoje: "Gerente e arquiteto", alvo: "pessoa" }
    },
    "base-inicial": {
      titulo: "Base inicial do projeto", tipo: "marco",
      descricao: "Backlog inicial e direção técnica inicial. Não significa que todos os requisitos já estão detalhados.",
      skill: null, egm: null, agentes: [],
      faz: "Marco: libera, em paralelo, o refinamento dos primeiros itens, os protótipos e a preparação técnica.",
      entradas: "Resultados da análise inicial e da POC.",
      saidas: "Backlog minimamente organizado e ideia inicial de arquitetura, componentes e tecnologias.",
      artefatos: [], onde: "Issues do GitLab (backlog)", gate: null
    },
    "refinar-primeiros": {
      titulo: "Refinar os primeiros itens", tipo: "etapa",
      descricao: "Aprofundar o que já é conhecido e detalhar os primeiros itens necessários ao início do desenvolvimento.",
      skill: "altis-especificar", egm: "egm-draft", agentes: ["elefante"],
      faz: "Escreve a spec de cada requisito (M01-RF-001) com regras (RN), critérios de aceite e plano de implementação. Gera a versão inicial do documento de requisitos.",
      entradas: "Backlog inicial, decisões da descoberta e esclarecimentos do cliente.",
      saidas: "Primeiras specs e documento de requisitos v1, com lacunas identificadas.",
      artefatos: ["Spec do requisito", "REQ"],
      onde: "specs/ e docs/projeto/ no repositório",
      gate: null
    },
    "prototipos": {
      titulo: "Protótipos", tipo: "etapa",
      descricao: "Criar e validar telas a partir das informações disponíveis. Os protótipos continuam evoluindo durante as sprints.",
      skill: "altis-prototipar", egm: null, agentes: ["elefante"],
      faz: "altis-prototipar gera, a partir das specs, um protótipo navegável sobre o template de admin panel padrão (CoreUI Free React, MIT): telas com dados fictícios, filtros, formulários e regras simuladas, e marca como 'A definir' o que a spec não diz. O design ajusta, altis-documento mantém o documento de UX/UI com as capturas, e design e cliente validam.",
      entradas: "Requisitos, necessidades de interface e fluxos discutidos com o cliente.",
      saidas: "Protótipos e decisões de interface.",
      artefatos: ["UX"],
      onde: "prototipo/ no repositório (publicado no GitLab Pages ou como arquivo único) + docs/projeto/",
      gate: { nome: "Validar protótipos", hoje: "Design e cliente", alvo: "pessoa" }
    },
    "preparacao-tecnica": {
      titulo: "Preparação técnica", tipo: "etapa",
      descricao: "Definir arquitetura e preparar repositórios, estrutura inicial, ambientes e CI/CD.",
      skill: "altis-arquitetura", egm: "egm-draft + egm-review", agentes: ["elefante", "peixinhos-revisores"],
      faz: "O elefante escreve o design de arquitetura com egm-draft e os peixinhos revisam com egm-review. altis-arquitetura conduz o design, gera o documento de arquitetura e propõe a estrutura do repositório. altis-ci monta o pipeline do GitLab CI/CD com os runners definidos em altis.json.",
      entradas: "Direção arquitetural, componentes, tecnologias e necessidades do projeto.",
      saidas: "Documento de arquitetura, repositório, código-base e pipeline configurado.",
      artefatos: ["ARQ", "DEP"],
      onde: "GitLab",
      gate: { nome: "Aprovar arquitetura", hoje: "Arquiteto", alvo: "pessoa" }
    },
    "base-suficiente": {
      titulo: "Base suficiente para começar", tipo: "decisao",
      descricao: "Primeiros itens claros, estrutura inicial no repositório e informação suficiente para desenvolver.",
      skill: "altis-prontidao", egm: null, agentes: [],
      faz: "Confere a checklist de início: specs aprovadas para a primeira sprint, protótipos aplicáveis, pipeline verde no repositório.",
      entradas: "Backlog inicial, primeiros itens detalhados, protótipos e base técnica.",
      saidas: "Checklist de prontidão; início do ciclo das sprints.",
      artefatos: ["Checklist de prontidão"],
      onde: "docs/projeto/ no repositório",
      gate: { nome: "Liberar a primeira sprint", hoje: "Gerente", alvo: "agente" }
    },

    "conversar": {
      titulo: "Conversar com o cliente", tipo: "etapa",
      descricao: "Esclarecer necessidades, dúvidas e decisões dos módulos que ainda não estão especificados e registrar os acordos.",
      skill: "altis-ata", egm: null, agentes: ["elefante"],
      faz: "Transforma a transcrição ou as notas da reunião em ata, decisões e dúvidas, e classifica cada pedido: esclarecimento, mudança ou dúvida.",
      entradas: "Dúvidas do backlog, informações ausentes e retornos do cliente.",
      saidas: "Atas de análise, decisões, dúvidas pendentes e acordos.",
      artefatos: ["Ata de análise"],
      onde: "docs/atas/ no repositório",
      gate: { nome: "Validar ata", hoje: "Gerente", alvo: "agente" }
    },
    "especificar": {
      titulo: "Refinar requisitos e protótipos", tipo: "etapa",
      descricao: "Detalhar os itens conhecidos com base nos novos acordos ou num brainstorm interno com a IA e atualizar os protótipos. Distinguir esclarecimento e ajuste simples de mudança de escopo.",
      skill: "altis-especificar", egm: "egm-draft", agentes: ["elefante"],
      faz: "O elefante escreve ou atualiza a spec do requisito: problema, regras (RN), critérios de aceite, alternativas e plano de implementação com os arquivos a mudar. A entrada é uma ata do cliente ou, sem ata e dentro do escopo, um brainstorm interno com a IA (egm-brainstorm), registrado em docs/brainstorm/. Divide o plano em tarefas pontuadas (tarefa acima de 13 pontos é um requisito e é dividida) e propõe o risco da spec. Em reconstrução, lista as diferenças em relação ao legado, com motivo e decisão. Mudança de escopo vira um pedido de formalização (MUD) e fica pendente; ajuste simples não.",
      entradas: "Backlog, documento de requisitos, atas ou brainstorm interno, decisões e mudanças aprovadas.",
      saidas: "Specs mais detalhadas, critérios verificáveis, tarefas pontuadas, risco proposto, protótipos atualizados, pendências explícitas.",
      artefatos: ["Spec do requisito", "MUD (quando houver mudança)"],
      onde: "specs/ no repositório + issues do GitLab",
      gate: { nome: "Mudança de escopo", hoje: "Cliente", alvo: "pessoa" }
    },
    "requisitos-vivos": {
      titulo: "Backlog e requisitos vivos", tipo: "marco",
      descricao: "Atualizar backlog e documento de requisitos continuamente. Não atualizar PTEC, PECOM ou plano de trabalho.",
      skill: "altis-requisitos", egm: null, agentes: [],
      faz: "Regenera o documento de requisitos a partir das specs aprovadas e registra a evolução (inclusões, alterações, retiradas) na seção 05.",
      entradas: "Specs aprovadas e decisões validadas.",
      saidas: "Backlog atualizado e documento de requisitos versionado.",
      artefatos: ["REQ"],
      onde: "docs/projeto/ no repositório; backlog nas issues do GitLab",
      gate: { nome: "Revisão documental do cliente (5 dias úteis)", hoje: "Cliente", alvo: "pessoa" }
    },
    "item-claro": {
      titulo: "Item suficientemente claro?", tipo: "decisao",
      descricao: "Encaminhar ao planejamento somente itens com informação suficiente. Os demais continuam no refinamento; não deduzir regras ausentes.",
      skill: "altis-revisar-spec", egm: "egm-review + egm-resolve", agentes: ["peixinho-compreensao", "peixinho-critico", "peixinho-prontidao"],
      faz: "Peixinhos sem contexto revisam a spec em estágios: compreensão (consegue explicar de volta?), crítica antagônica (design, estrutura e estilo, com casos de borda e dependências ocultas) e prontidão para implementação (arquivos, estruturas e assinaturas presentes). O tamanho da revisão segue o risco: 3 peixinhos na spec de baixo risco e os cinco estágios na de alto impacto, mais um leitor de fidelidade ao legado em reconstrução. Cada peixinho lê só a spec e um resumo do contexto que ela cita, em uma passada; a segunda rodada só acontece quando há achado bloqueante. O elefante resolve os achados. Depois a skill confere o risco pelos critérios de alto impacto (mudança de escopo, arquitetura, dados existentes, segurança, dinheiro, regra compartilhada, tamanho, brainstorm sem validação do cliente, dúvida na revisão): sem nenhum, aprova e faz o merge; com algum, chama o arquiteto.",
      entradas: "Spec atualizada, regras conhecidas e pendências.",
      saidas: "Risco conferido; spec aprovada (automaticamente se o risco for baixo, pelo arquiteto se for alto), ou pendências devolvidas ao refinamento.",
      artefatos: ["Parecer de revisão", "Spec aprovada"],
      onde: "MR da spec no GitLab",
      gate: { nome: "Aprovar a spec do item", hoje: "Agente se o risco for baixo; arquiteto se for alto", alvo: "agente" }
    },
    "planejar": {
      titulo: "Planejar a sprint", tipo: "etapa",
      descricao: "Puxar do backlog as tarefas dos requisitos refinados, ajustar a estimativa e planejar a sprint nas issues do GitLab.",
      skill: "altis-status", egm: null, agentes: [],
      faz: "Lista os requisitos com spec aprovada e suas tarefas pontuadas, compara a soma com a capacidade do time e propõe a seleção, de preferência fechando requisitos inteiros. Mostra à parte as specs aprovadas automaticamente, que o arquiteto pode reabrir. Os desenvolvedores podem ajustar os pontos e as tarefas geradas pela IA. A seleção é do time.",
      entradas: "Itens com spec aprovada e pontos de complexidade, prioridades, dependências e capacidade em pontos por sprint.",
      saidas: "Sprint planejada nas issues do GitLab, com pontos e responsáveis.",
      artefatos: ["Sprint planejada"],
      onde: "Issues do GitLab",
      gate: { nome: "Fechar a sprint", hoje: "Gerente e time", alvo: "pessoa" }
    },
    "desenvolver": {
      titulo: "Desenvolvimento", tipo: "etapa",
      descricao: "Implementar o item, tarefa por tarefa, e executar os testes técnicos.",
      skill: "altis-desenvolver", egm: "egm-lite (bugs e ajustes pequenos)", agentes: ["desenvolvedor"],
      faz: "Segue o plano de implementação da spec: testes primeiro, implementação, compilação, lint e testes a cada passo. Bug e ajuste pequeno usam o egm-lite.",
      entradas: "Spec aprovada, protótipo, base técnica e padrões do projeto.",
      saidas: "Implementação e testes técnicos com resultados.",
      artefatos: ["Código", "Testes técnicos"],
      onde: "GitLab (branch do item)",
      gate: null
    },
    "qa-caderno": {
      titulo: "Preparação do QA", tipo: "etapa",
      descricao: "Criar e atualizar o caderno de testes e automatizar quando aplicável.",
      skill: "altis-qa-caderno", egm: null, agentes: ["qa"],
      faz: "Gera os casos CT-nnn a partir dos critérios de aceite de cada RF, com passos e resultado esperado, e automatiza o que for aplicável. Um peixinho revisa a cobertura.",
      entradas: "Requisitos detalhados, critérios de aceite e cenários conhecidos.",
      saidas: "Caderno de testes atualizado e testes automatizados.",
      artefatos: ["CT"],
      onde: "docs/projeto/ + testes no repositório",
      gate: { nome: "Cliente aprova os casos de teste", hoje: "QA e cliente", alvo: "pessoa" }
    },
    "integrar": {
      titulo: "Integrar em desenvolvimento", tipo: "etapa",
      descricao: "Merge para DEV, execução da CI e atualização do ambiente de desenvolvimento.",
      skill: "altis-mr", egm: null, agentes: ["revisor"],
      faz: "Abre o MR com a spec, o caminho de leitura e as evidências. Um revisor sem contexto revisa o código contra a spec; o pipeline do GitLab CI/CD roda e atualiza DEV.",
      entradas: "Código da funcionalidade, testes técnicos e base existente.",
      saidas: "MR revisado, pipeline verde, versão atualizada em DEV.",
      artefatos: ["MR", "Resultado da CI"],
      onde: "GitLab",
      gate: { nome: "Aprovar o MR", hoje: "Segundo desenvolvedor", alvo: "pessoa" }
    },
    "liberar-interna": {
      titulo: "Liberar para homologação interna", tipo: "etapa",
      descricao: "Avaliar se o item está disponível para teste e publicar na branch e no ambiente de homologação interna.",
      skill: "altis-liberar", egm: null, agentes: [],
      faz: "Confere pipeline verde e caderno aprovado e promove a versão para a homologação interna.",
      entradas: "Implementação integrada.",
      saidas: "Versão disponível na homologação interna.",
      artefatos: ["Versão na homologação interna"],
      onde: "GitLab CI/CD",
      gate: { nome: "Liberar para homologação interna", hoje: "Gerente e QA", alvo: "agente" }
    },
    "qa-validar": {
      titulo: "Validação interna / QA", tipo: "decisao",
      descricao: "Executar o caderno no ambiente interno, registrar evidências e devolver defeitos para correção e reteste.",
      skill: "altis-qa-executar", egm: null, agentes: ["qa"],
      faz: "Executa os testes automatizados e registra resultados e evidências no registro de execução. O QA faz a parte exploratória e aprova.",
      entradas: "Versão na homologação interna, critérios de aceite e caderno.",
      saidas: "Aprovação interna com evidências, ou defeitos para correção.",
      artefatos: ["Registro de execução dos testes", "Defeitos (issues)"],
      onde: "GitLab (issues)",
      gate: { nome: "QA aprovou", hoje: "QA", alvo: "agente" }
    },
    "concluida": {
      titulo: "Task concluída internamente", tipo: "marco",
      descricao: "Elegível para compor uma versão. A versão ainda depende da homologação do cliente.",
      skill: "altis-status", egm: null, agentes: [],
      faz: "Atualiza o status da issue no GitLab e fecha o item.",
      entradas: "Aprovação do QA.", saidas: "Item concluído.",
      artefatos: [], onde: "Issues do GitLab", gate: null
    },
    "review": {
      titulo: "Review com o cliente", tipo: "etapa",
      descricao: "Ao final da sprint, mostrar entregas e pendências e consultar prioridades para a próxima sprint.",
      skill: "altis-status", egm: null, agentes: [],
      faz: "Monta a pauta com entregas, pendências e decisões a tomar. O resultado da conversa vira ata com altis-ata.",
      entradas: "Entregas, resultados da validação interna e pendências.",
      saidas: "Feedback, prioridades e decisões para o próximo planejamento.",
      artefatos: ["Pauta e registro da review"],
      onde: "Issues do GitLab; ata em docs/atas/",
      gate: { nome: "Review da sprint", hoje: "Cliente", alvo: "pessoa" }
    },
    "pacote": {
      titulo: "Fechar a release para o cliente", tipo: "etapa",
      descricao: "Agrupar os itens aprovados internamente numa release testável. A entrega é por release, não por tarefa nem por sprint, porque um item isolado do backlog pode não ser testável sozinho. A cadência segue o ritmo de revisão do cliente.",
      skill: "altis-pacote", egm: null, agentes: [],
      faz: "Agrupa os itens numa release, fecha o milestone no GitLab, cria a tag, gera o changelog e o documento de entregas, versões e testes.",
      entradas: "Itens aprovados internamente e resultados da review.",
      saidas: "Release identificada e pronta para a homologação do cliente.",
      artefatos: ["ENT", "Tag no GitLab"],
      onde: "GitLab + docs/projeto/",
      gate: { nome: "Fechar a release", hoje: "Gerente", alvo: "pessoa" }
    },

    "pacote-aprovado": {
      titulo: "Release aprovada internamente", tipo: "marco",
      descricao: "Resultado da integração e do QA, selecionado para homologação do cliente.",
      skill: null, egm: null, agentes: [],
      faz: "Marco de entrada da fase de versão.",
      entradas: "Release fechada.", saidas: "Release pronta para a homologação do cliente.",
      artefatos: [], onde: "GitLab", gate: null
    },
    "disponibilizar": {
      titulo: "Disponibilizar ao cliente", tipo: "etapa",
      descricao: "Promover a release para a branch e o ambiente de homologação do cliente, seguindo o procedimento do projeto.",
      skill: "altis-homologar", egm: null, agentes: [],
      faz: "Dispara o pipeline de deploy na homologação do cliente, confere a versão publicada e envia o documento ENT com o caderno e o registro de execução.",
      entradas: "Release aprovada e guia de deploy.",
      saidas: "Versão identificada na homologação do cliente.",
      artefatos: ["ENT", "DEP"],
      onde: "GitLab CI/CD",
      gate: { nome: "Autorizar deploy na homologação do cliente", hoje: "Gerente", alvo: "pessoa" }
    },
    "cliente-testa": {
      titulo: "Cliente testa a versão", tipo: "etapa",
      descricao: "Validar o funcionamento da versão disponibilizada.",
      skill: "altis-retorno", egm: null, agentes: [],
      faz: "Organiza o retorno do cliente e classifica cada ocorrência em BUG, MUDANÇA ou DÚVIDA.",
      entradas: "Versão na homologação do cliente e escopo da entrega.",
      saidas: "Aprovação registrada ou solicitações de ajuste.",
      artefatos: ["Retorno classificado"],
      onde: "GitLab (issues)",
      gate: null
    },
    "cliente-aprovou": {
      titulo: "Cliente aprovou?", tipo: "decisao",
      descricao: "Sem aprovação, analisar o retorno e definir os ajustes.",
      skill: null, egm: null, agentes: [],
      faz: "Decisão do cliente.",
      entradas: "Resultado dos testes do cliente.", saidas: "Aceite da versão ou ajustes.",
      artefatos: [], onde: "Issues do GitLab",
      gate: { nome: "Aceite da versão", hoje: "Cliente", alvo: "pessoa" }
    },
    "ajustar": {
      titulo: "Analisar e ajustar", tipo: "etapa",
      descricao: "Defeito: corrigir e retestar com QA. Mudança de requisito: refinar, avaliar impacto e planejar.",
      skill: "altis-desenvolver", egm: "egm-lite", agentes: ["desenvolvedor"],
      faz: "BUG vai para a próxima sprint com egm-lite. MUDANÇA volta ao refinamento contínuo com formalização (MUD). DÚVIDA recebe esclarecimento.",
      entradas: "Retorno do cliente e evidências.",
      saidas: "Correção retestada ou mudança analisada e planejada.",
      artefatos: ["Correção", "MUD"],
      onde: "GitLab",
      gate: null
    },

    "integrar-existentes": {
      titulo: "Integrar um projeto existente", tipo: "fora",
      descricao: "Levar um projeto que já existe para o processo: inventário do que há, specs a partir do comportamento atual e criação do backlog.",
      skill: null, egm: null, agentes: [],
      faz: "A definir. O inventário do que existe será feito com o Reversa (candidato: MaxTrack). Hoje, use as fases 1 a 3 com tipo reconstrucao quando o projeto for reconstruído com paridade.",
      entradas: "A definir.", saidas: "A definir.", artefatos: [], onde: "A definir", gate: null
    },
    "producao": {
      titulo: "Publicar em produção", tipo: "fora",
      descricao: "Após a aprovação, a equipe do cliente publica no ambiente dela, conforme o guia de deploy.",
      skill: null, egm: null, agentes: [], faz: "Fora da automação inicial. A Altis apoia quando combinado.",
      entradas: "Versão aprovada e guia de deploy.", saidas: "Versão em produção.",
      artefatos: ["DEP"], onde: "Ambiente do cliente", gate: { nome: "Publicação em produção", hoje: "Cliente", alvo: "pessoa" }
    },
    "correcao-producao": {
      titulo: "Correção em produção", tipo: "fora",
      descricao: "Registrar, corrigir, testar e validar antes de republicar. O caminho de urgência ainda será definido.",
      skill: null, egm: null, agentes: [], faz: "Fora da automação inicial.",
      entradas: "Problema registrado em produção.", saidas: "Correção validada para republicação.",
      artefatos: [], onde: "GitLab", gate: null
    },
    "repasse": {
      titulo: "Repasse e encerramento", tipo: "fora",
      descricao: "Entregar o repasse técnico, o código no repositório do cliente, o documento de requisitos e o manual do usuário.",
      skill: "altis-documento", egm: null, agentes: [], faz: "Fora da automação do fluxo. altis-documento gera o manual do usuário e o termo de aceite geral; o repasse técnico fica com o time.",
      entradas: "Código, documentação e informações técnicas consolidados.", saidas: "Repasse entregue e aceite formal.",
      artefatos: ["MAN", "REQ", "TAG"], onde: "Repositório do cliente", gate: { nome: "Aceite geral", hoje: "Cliente", alvo: "pessoa" }
    }
  },

  papeis: [
    { nome: "Gerente", faz: "Planeja, acompanha dependências, comunica o andamento e encaminha decisões. Oficializa o TAP, fecha releases e autoriza o deploy na homologação do cliente." },
    { nome: "Arquiteto", faz: "Papel único que reúne o antigo tech lead. Decide com o gerente se a Concepção basta, define e aprova a arquitetura, aceita conclusões de POC, decide com o gerente se a base inicial é suficiente e aprova as specs de alto impacto. As de baixo risco são aprovadas automaticamente, e ele pode reabri-las antes da sprint." },
    { nome: "PO / Scrum Master", faz: "Conduz o refinamento contínuo do backlog, em paralelo à execução: prioriza, esclarece com o cliente e leva à sprint só itens refinados e pontuados." },
    { nome: "Desenvolvedor", faz: "Puxa o item, conduz o agente desenvolvedor e responde pelo MR. Um segundo desenvolvedor aprova o MR." },
    { nome: "QA", faz: "Revisa o caderno de testes, faz o teste exploratório e aprova a validação interna." },
    { nome: "Design", faz: "Valida protótipos e decisões de interface." },
    { nome: "Cliente", faz: "Aprova documentos (5 dias úteis de revisão), autoriza mudanças de escopo (o patrocinador do projeto aprova o documento de mudança), aprova os casos de teste e aceita cada versão." }
  ],

  agentes: [
    { id: "elefante", nome: "Elefante", tipo: "elefante", faz: "Sessão longa com todo o contexto do projeto: documento aprovado, atas, decisões e specs. Entrevista, debate alternativas e escreve specs e designs. Não escreve código." },
    { id: "peixinho-compreensao", nome: "Peixinho de compreensão", tipo: "peixinho", faz: "Lê só o documento, sem a conversa anterior, e explica de volta a arquitetura e a intenção. Se não consegue, o documento está ambíguo." },
    { id: "peixinho-critico", nome: "Peixinho crítico", tipo: "peixinho", faz: "Revisor antagônico: procura casos de borda, dependências ocultas e lacunas lógicas." },
    { id: "peixinho-prontidao", nome: "Peixinho de prontidão", tipo: "peixinho", faz: "Decide se a spec pode ser transcrita em código: arquivos, estruturas de dados e assinaturas presentes e sem ambiguidade." },
    { id: "peixinhos-revisores", nome: "Peixinhos revisores", tipo: "peixinho", faz: "O conjunto dos peixinhos acima (compreensão, crítico e prontidão), usado em designs maiores, como a arquitetura." },
    { id: "desenvolvedor", nome: "Desenvolvedor", tipo: "executor", faz: "Implementa a spec aprovada com testes primeiro e checagens a cada passo (compilar, lint, testes)." },
    { id: "revisor", nome: "Revisor de código", tipo: "peixinho", faz: "Revisa o MR em contexto isolado, contra a spec, sem ter participado da implementação." },
    { id: "qa", nome: "QA", tipo: "executor", faz: "Gera casos de teste a partir dos critérios de aceite, automatiza e executa, registrando evidências." }
  ],

  documentos: [
    { n: "01", sigla: "TAP", titulo: "Termo de abertura do projeto", quando: "Abertura", skill: "altis-documento", fonte: "Documento aprovado + ata do kickoff" },
    { n: "02", sigla: "PE", titulo: "Plano de execução", quando: "Abertura, revisado nas sprints", skill: "altis-documento", fonte: "TAP, calendário, equipe" },
    { n: "03", sigla: "EA", titulo: "Estado da arte", quando: "Descoberta, quando houver pesquisa", skill: "altis-documento", fonte: "POC, referências" },
    { n: "04", sigla: "PR", titulo: "Plano de risco", quando: "Abertura, vivo", skill: "altis-documento", fonte: "TAP, PE, atas" },
    { n: "05", sigla: "REQ", titulo: "Documento de requisitos", quando: "Refinamento, vivo", skill: "altis-requisitos", fonte: "Specs aprovadas (RF, RN, RNF)" },
    { n: "06", sigla: "UX", titulo: "Documento de UX/UI", quando: "Preparação e sprints", skill: "altis-documento", fonte: "Protótipos + requisitos" },
    { n: "07", sigla: "ARQ", titulo: "Documento de arquitetura", quando: "Preparação técnica", skill: "altis-documento", fonte: "Design do EGM + repositório" },
    { n: "08", sigla: "CT", titulo: "Caderno de testes", quando: "Sprints, antes da versão", skill: "altis-qa-caderno", fonte: "Critérios de aceite dos RF" },
    { n: "09", sigla: "MAN", titulo: "Manual do usuário", quando: "Sprints e repasse", skill: "altis-documento", fonte: "Requisitos + telas" },
    { n: "10", sigla: "DEP", titulo: "Guia de deploy", quando: "Preparação e versão", skill: "altis-documento", fonte: "Pipeline do GitLab CI/CD + arquitetura" },
    { n: "11", sigla: "TAG", titulo: "Termo de aceite geral", quando: "Encerramento", skill: "altis-documento", fonte: "Entregas e repasses registrados" },
    { n: "12", sigla: "MUD", titulo: "Formalização de mudanças", quando: "Quando houver mudança", skill: "altis-mudanca", fonte: "Pedido do cliente + análise de impacto" },
    { n: "13", sigla: "ENT", titulo: "Entregas, versões e testes", quando: "A cada release", skill: "altis-pacote", fonte: "Tag, changelog, execução dos testes" }
  ],

  ferramentas: [
    { nome: "GitLab.com", uso: "Repositório, specs, documentos, MRs, issues de defeito", mcp: "MCP oficial do GitLab", situacao: "ativo", link: "https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/mcp_server/" },
    { nome: "GitLab CI/CD", uso: "Pipeline, deploy em DEV, homologação interna e homologação do cliente, geração dos documentos em PDF/DOCX", mcp: "MCP do GitLab (pipelines e jobs)", situacao: "ativo", nota: "Leitura livre; disparo de deploy só com gate.", link: "https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/mcp_server/" },
    { nome: "GitLab Issues", uso: "Backlog, sprint (rótulos e quadro), releases (milestones) e pontos de complexidade (peso no Premium, rótulo pontos::N no Free)", mcp: "MCP do GitLab (issues)", situacao: "ativo", nota: "Em teste. A equipe decidiu tirar a gestão do Notion; se outra ferramenta de código aberto for escolhida, só esta linha e a skill altis-status mudam.", link: "https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/mcp_server/" },
    { nome: "CoreUI Free React Admin Template", uso: "Base dos protótipos navegáveis (React 19, Bootstrap 5, MIT)", mcp: "Não precisa: altis-prototipar usa o template fixado na v5.7.0", situacao: "ativo", nota: "Só os componentes gratuitos. Protótipos em React por decisão da equipe (16/12/2026).", link: "https://github.com/coreui/coreui-free-react-admin-template" },
    { nome: "Reversa", uso: "Engenharia reversa de sistemas legados sem documentação: extrai módulos, regras e fluxos do código para a Concepção, a reconstrução e a trilha de projetos existentes", mcp: "Não usa MCP: instala agentes no repositório do legado (npx reversa install)", situacao: "pendente", nota: "Decidido em dezembro de 2026; candidato ao primeiro uso: MaxTrack (.NET MVC). Roda sempre numa cópia do legado.", link: "https://github.com/sandeco/reversa" },
    { nome: "Ferramenta de design", uso: "Protótipos", mcp: "A definir", situacao: "pendente" },
    { nome: "Transcrição de reuniões", uso: "Atas com o cliente", mcp: "A definir", situacao: "pendente" }
  ],

  glossario: [
    ["O método", "SDD", "Spec-Driven Development", "Desenvolvimento orientado a especificação: a spec aprovada vem antes do código e é o contrato que o agente implementa."],
    ["O método", "EGM", "Elephant-Goldfish Model", "Método do Google em que um agente com contexto (elefante) escreve e agentes sem contexto (peixinhos) revisam. A Altis usa as skills dele nas etapas de especificação e revisão."],
    ["O método", "Elefante", "", "Sessão de agente com todo o contexto do projeto: documento de contratação, atas, decisões e código. Escreve specs e designs, não código."],
    ["O método", "Peixinho", "Goldfish", "Subagente que nunca viu a conversa e lê só o documento revisado. Se ele não entende a spec, o cliente e o desenvolvedor também não entenderiam."],
    ["O método", "Spec", "Especificação", "Documento de um requisito (por exemplo M01-RF-001) com descrição, regras, critérios de aceite, decisões, pendências e plano de implementação. Vive em specs/ no repositório."],
    ["O método", "Gate", "Portão", "Ponto do fluxo que só avança com uma decisão. Pode ser de uma pessoa ou de um agente com evidência."],
    ["O método", "HITM", "Human in the middle", "Pessoa no meio do processo: o ponto em que um humano precisa decidir. Na fábrica semiautônoma, é o gate."],
    ["O método", "Fábrica semiautônoma", "", "Visão de longo prazo: agentes rodando na nuvem e pessoas entrando só nos gates."],
    ["O método", "Trilha completa e trilha leve", "", "A completa (brainstorm, draft, review, resolve) vale para requisito novo e mudança. A leve (egm-lite) vale para bug, ajuste pequeno e refactor."],
    ["O método", "egm-brainstorm, egm-draft, egm-review, egm-resolve, egm-lite", "", "Skills do EGM. Brainstorm explora abordagens, draft escreve o documento, review chama os peixinhos, resolve trata os achados, lite é o caminho curto."],
    ["O método", "Ciclo de vida", "", "Concepção (opcional, antes do TAP) → Preparação → Sprint → Release. A trilha de projetos existentes é futura."],
    ["O método", "Concepção", "Pré-projeto", "Fase opcional antes do TAP, para projetos com requisitos imaturos. Entrada: atas de reunião. Saída: análise técnica que alimenta o TAP."],
    ["Etapas e ambientes", "Análise técnica", "", "Documento interno da Concepção com escopo, módulos candidatos, direção técnica, estimativa macro, riscos e dúvidas. Fica em docs/concepcao/."],
    ["O método", "Brainstorm interno", "", "Sessão do time com a IA (egm-brainstorm) que gera ou detalha uma spec sem ata do cliente. Vale para o que está no escopo; o que for novo para o cliente é alto impacto."],
    ["O método", "Risco da spec", "", "Classificação baixo ou alto de cada spec, por critérios fixos. Baixo risco é aprovado automaticamente depois dos peixinhos; alto impacto vai para o arquiteto."],
    ["Identificadores", "Tarefa", "", "Unidade de trabalho do desenvolvedor dentro de um requisito, como um endpoint ou uma tela, identificada como M01-RF-001-T01. É o que recebe pontos. Acima de 13 pontos, é um requisito e deve ser dividida."],
    ["Plugin e ferramentas", "Reversa", "", "Ferramenta de código aberto que faz a engenharia reversa de um sistema legado e gera specs a partir do código, sem alterá-lo."],
    ["O método", "Paridade", "", "Em projeto de reconstrução, o sistema novo faz o que o legado faz, exceto nas diferenças listadas na spec, cada uma com motivo e decisão."],
    ["O método", "Diferenças em relação ao legado", "", "Seção da spec de reconstrução com cada ponto em que o sistema novo se comporta diferente do atual, como a correção de um defeito. Vai para o documento de requisitos na linguagem do cliente, sem citar o código antigo."],
    ["O método", "Ajuste simples", "", "Pedido que muda um detalhe sem mexer no compromisso, como corrigir um defeito do sistema atual, um texto ou um filtro. Fica registrado na ata e na spec, sem MUD."],
    ["O método", "Dados fictícios", "", "Massa de dados criada para os testes, gerada por script no repositório. Testes, protótipos e evidências nunca usam dados do cliente, nem anonimizados."],
    ["O método", "Teste de caracterização", "", "Teste que aplica a mesma entrada fictícia ao sistema antigo e ao novo e compara os resultados. Prova a paridade."],
    ["O método", "Piloto", "", "Execução do processo num projeto real para validar skills, gates e documentos antes de adotar em todos."],
    ["Plugin e ferramentas", "Plugin", "", "Pacote instalado no Claude Code ou no Codex com as skills altis-*, os agentes, os templates dos documentos e a ligação com o GitLab."],
    ["Plugin e ferramentas", "Skill", "", "Instrução que o agente segue numa etapa. Por exemplo, altis-especificar escreve a spec de um requisito."],
    ["Plugin e ferramentas", "Agente e subagente", "", "Agente é a sessão de IA que executa uma skill. Subagente é um agente aberto por outro, sem a conversa anterior."],
    ["Plugin e ferramentas", "MCP", "Model Context Protocol", "Conexão padrão entre o agente e uma ferramenta. O plugin declara o MCP do GitLab."],
    ["Plugin e ferramentas", "CI/CD", "Integração e entrega contínuas", "Pipeline automático do GitLab que roda testes, gera os documentos e atualiza os ambientes a cada alteração."],
    ["Plugin e ferramentas", "Pipeline", "", "Sequência de jobs do GitLab CI/CD que roda a cada push ou MR."],
    ["Plugin e ferramentas", "MR", "Merge request", "Pedido de integração de uma branch no GitLab. É onde acontecem a revisão e a aprovação do código e da spec."],
    ["Plugin e ferramentas", "Branch e tag", "", "Branch é uma linha de trabalho no repositório. Tag marca uma versão entregue, por exemplo v1.2.0."],
    ["Plugin e ferramentas", "Changelog", "", "Lista do que mudou em cada versão."],
    ["Plugin e ferramentas", "GitLab Issues", "", "Onde ficam o backlog, a sprint, as releases e o status do projeto, em issues, rótulos e milestones. Spec, documentos e atas ficam no repositório."],
    ["O método", "Pontos de complexidade", "", "Medida de estimativa de cada tarefa, na escala 1, 2, 3, 5, 8, 13, proposta pela IA e ajustada pelo time. O requisito soma as suas tarefas. Serve para planejar a sprint e medir o esforço humano. Não é crédito de IA."],
    ["Etapas e ambientes", "Release", "", "Conjunto de itens aprovados internamente que o cliente consegue testar. A entrega ao cliente é por release, não por tarefa nem por sprint."],
    ["Plugin e ferramentas", "PDF e DOCX", "", "Formatos em que os documentos para o cliente são gerados a partir do markdown."],
    ["Identificadores", "M01", "Módulo", "Agrupamento de alto nível de requisitos. Dois dígitos, sequencial por projeto. Hierarquia: Módulo > Requisito > Tarefa."],
    ["Identificadores", "RF", "Requisito funcional", "Funcionalidade verificável, identificada como M01-RF-001. O número do RF é sequencial no projeto, não no módulo."],
    ["Identificadores", "RN", "Regra de negócio", "Regra ou condição de funcionamento, identificada como RN-003. Pode ser compartilhada entre RFs."],
    ["Identificadores", "RNF", "Requisito não funcional", "Condição de desempenho, segurança, disponibilidade e similares, identificada como RNF-001."],
    ["Identificadores", "CT", "Caso de teste", "Caso do caderno de testes, identificado como CT-001 e sempre ligado a um RF. Também é a sigla do documento Caderno de testes."],
    ["Identificadores", "Critério de aceite", "", "Condição observável que prova que um requisito foi atendido. Cada critério vira pelo menos um caso de teste."],
    ["Documentos da Altis", "Documento de contratação", "", "O que fecha o projeto com o cliente: PTEC, PECOM ou plano de trabalho. Nunca é reescrito."],
    ["Documentos da Altis", "PTEC", "Proposta técnica", "Documento de contratação com o escopo, os limites, as premissas, os riscos e o cronograma."],
    ["Documentos da Altis", "PECOM", "Proposta comercial", "Documento de contratação com a parte comercial."],
    ["Documentos da Altis", "TAP", "Termo de abertura do projeto", "Formaliza o início, o escopo macro, os limites e a definição de pronto."],
    ["Documentos da Altis", "PE", "Plano de execução", "Como o projeto será conduzido: cronograma, comunicação, controle de mudanças e política de testes."],
    ["Documentos da Altis", "EA", "Estado da arte", "Pesquisa e comparação de referências, com data de consulta."],
    ["Documentos da Altis", "PR", "Plano de risco", "Riscos, estratégias e respostas, com responsável."],
    ["Documentos da Altis", "REQ", "Documento de requisitos", "Funcionalidades, regras e critérios de aceite. É compilado das specs aprovadas."],
    ["Documentos da Altis", "UX/UI", "Experiência e interface do usuário", "Documento com os protótipos e as decisões de interface."],
    ["Documentos da Altis", "ARQ", "Documento de arquitetura", "Organização técnica: componentes, tecnologias e ambientes."],
    ["Documentos da Altis", "MAN", "Manual do usuário", "Orienta o usuário nas tarefas previstas para a solução."],
    ["Documentos da Altis", "DEP", "Guia de deploy", "Instalação, disponibilização e atualização da solução."],
    ["Documentos da Altis", "TAG", "Termo de aceite geral", "Registra o aceite global e o encerramento do projeto."],
    ["Documentos da Altis", "MUD", "Formalização de mudanças", "Registra o pedido de mudança (escopo, prazo, custo ou perda de dados), os impactos, as alternativas e a decisão. Sem MUD aprovado, a mudança não é executada. Ajuste simples não precisa de MUD."],
    ["Documentos da Altis", "ENT", "Entregas, versões e testes", "Comunica cada release enviada ao cliente: conteúdo, testes e como avaliar."],
    ["Documentos da Altis", "Revisão documental", "", "O cliente tem 5 dias úteis para revisar cada documento enviado. Aprovação por falta de resposta só vale com acordo expresso registrado."],
    ["Etapas e ambientes", "POC", "Prova de conceito", "Experimento técnico, feito em branch descartável, para testar uma hipótese da análise."],
    ["Etapas e ambientes", "Backlog vivo", "", "Trabalho previsto que continua sendo detalhado durante as sprints."],
    ["Etapas e ambientes", "Base inicial suficiente", "", "O básico para começar: backlog macro, primeiros itens detalhados e estrutura técnica inicial."],
    ["Etapas e ambientes", "Parecer de prontidão", "", "Página curta com a recomendação de avançar ou continuar a análise, usada nos gates de início."],
    ["Etapas e ambientes", "DEV", "Ambiente de desenvolvimento", "Atualizado pelo pipeline a cada integração aprovada."],
    ["Etapas e ambientes", "Homologação interna", "", "Ambiente da Altis onde o QA roda o caderno de testes antes de enviar ao cliente."],
    ["Etapas e ambientes", "Homologação do cliente", "", "Ambiente onde o cliente avalia a versão. O deploy exige autorização do gerente."],
    ["Etapas e ambientes", "BUG, MUDANÇA e DÚVIDA", "", "Classificação do retorno do cliente: divergência do acordado, alteração do compromisso ou pedido de esclarecimento."],
    ["Papéis", "Gerente, arquiteto, PO ou Scrum Master, QA, design, cliente", "", "Os papéis que decidem nos gates. O PO ou Scrum Master conduz o refinamento contínuo; o arquiteto também aprova as specs. A página Papéis e agentes mostra o que cada um decide."]
  ]
};
