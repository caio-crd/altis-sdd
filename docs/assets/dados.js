// Dados do processo SDD da Altis Lab+.
// Fonte única do site: fases, etapas, gates, papéis, agentes, documentos e ferramentas.
// Base: fluxo de projetos v0.4 (reunião de 25/11/2026) + Elephant-Goldfish Model (Google) + modelos de documentos da Altis.

window.ALTIS = {
  versao: "0.2.0",
  atualizado: "04/12/2026",

  fases: [
    {
      id: "inicio",
      numero: 1,
      titulo: "Início e preparação",
      selo: "Iniciação · acontece uma vez",
      resumo: "Documento aprovado, kickoff, TAP e base inicial para desenvolver.",
      intro: "Abrir o projeto a partir de um documento aprovado, formalizar os alinhamentos no TAP e preparar uma base suficiente para começar. Aqui nasce o elefante do projeto: a sessão que guarda o contexto e passa a ser a memória do projeto.",
      nota: "A saída é uma base suficiente, não um backlog completo. Depois que as sprints começam, o detalhamento continua no ciclo de desenvolvimento, sem voltar à iniciação.",
      trilhas: [
        { id: "abertura", titulo: "Abertura e descoberta", etapas: ["aprovado", "kickoff", "analise", "poc", "saidas", "base-inicial"] },
        { id: "preparacao", titulo: "Preparação em paralelo", etapas: ["refinar-primeiros", "prototipos", "preparacao-tecnica", "base-suficiente"] }
      ]
    },
    {
      id: "sprint",
      numero: 2,
      titulo: "Ciclo da sprint",
      selo: "Desenvolvimento · ciclo contínuo",
      resumo: "Refinamento contínuo em paralelo com especificação, implementação, QA e review.",
      intro: "Executar as entregas conhecidas enquanto as conversas com o cliente detalham o restante. Nenhum item vai para desenvolvimento sem spec revisada pelos peixinhos.",
      nota: "A iniciação não se repete. Mudança de escopo só segue depois da formalização (documento MUD). Trabalhar apenas com informação suficiente, sem completar lacunas por dedução.",
      trilhas: [
        { id: "refinamento", titulo: "Refinamento contínuo", etapas: ["conversar", "especificar", "requisitos-vivos", "item-claro"] },
        { id: "execucao", titulo: "Execução", etapas: ["planejar", "desenvolver", "qa-caderno", "integrar", "liberar-interna", "qa-validar", "concluida", "review", "pacote"] }
      ]
    },
    {
      id: "versao",
      numero: 3,
      titulo: "Versão até a homologação do cliente",
      selo: "Entrega · a cada pacote",
      resumo: "Pacote aprovado internamente, disponibilizado e testado pelo cliente.",
      intro: "Receber um pacote aprovado internamente, disponibilizá-lo na homologação do cliente e obter a validação. O processo automatizado termina aqui.",
      nota: "Produção, correção em produção e repasse aparecem para fechar o fluxo, mas ficam fora da automação inicial.",
      trilhas: [
        { id: "homologacao", titulo: "Homologação do cliente", etapas: ["pacote-aprovado", "disponibilizar", "cliente-testa", "cliente-aprovou", "ajustar"] },
        { id: "fora", titulo: "Fora do escopo inicial", etapas: ["producao", "correcao-producao", "repasse"] }
      ]
    }
  ],

  // tipo: etapa | decisao | marco | opcional | fora
  // gate.hoje = quem decide hoje; gate.alvo = alvo na fábrica semiautônoma ("pessoa" | "agente")
  etapas: {
    "aprovado": {
      titulo: "Projeto aprovado", tipo: "marco",
      descricao: "Início a partir de um documento aprovado: PTEC, proposta comercial (PECOM) ou plano de trabalho.",
      skill: "altis-iniciar", egm: null, agentes: [],
      faz: "Abre o projeto no Notion e no GitLab e importa o documento de contratação como referência somente leitura.",
      entradas: "Aprovação de um dos documentos de contratação.",
      saidas: "Projeto aberto, documento de contratação em docs/origem/.",
      artefatos: ["Documento de contratação (PTEC, PECOM ou plano de trabalho)"],
      onde: "Notion (original) + docs/origem/ no repositório",
      gate: { nome: "Confirmar documento de contratação", hoje: "Gerente", alvo: "pessoa" }
    },
    "kickoff": {
      titulo: "Abertura com o cliente", tipo: "etapa",
      descricao: "Apresentar escopo macro e calendário, ajustar os alinhamentos considerando o prazo contratado e formalizar a abertura.",
      skill: "altis-documento", egm: null, agentes: ["elefante"],
      faz: "Rascunha o TAP, o plano de execução e o plano de risco a partir do documento aprovado e da ata do kickoff (altis-ata), e gera os PDFs no layout da Altis.",
      entradas: "Documento aprovado com escopo e prazo contratados.",
      saidas: "TAP oficializado, apresentação, ata, calendário inicial, plano de execução e plano de risco iniciais.",
      artefatos: ["TAP", "PE", "PR"],
      onde: "docs/projeto/ no repositório; registro da reunião no Notion",
      gate: { nome: "Oficializar o TAP", hoje: "Gerente e cliente", alvo: "pessoa" }
    },
    "analise": {
      titulo: "Análise inicial", tipo: "etapa",
      descricao: "Entender necessidades com o cliente e discutir requisitos, componentes, tecnologias e alternativas. Orientar a POC e incorporar seus resultados.",
      skill: "altis-analisar", egm: "egm-brainstorm", agentes: ["elefante"],
      faz: "Conduz a entrevista em rodadas com resposta recomendada, registra decisões e dúvidas e monta o backlog inicial por módulo (M01, M02…). Não escreve código.",
      entradas: "Documento de contratação, TAP, ata do kickoff, informações do cliente, resultados da POC.",
      saidas: "Backlog inicial em construção, decisões técnicas, dúvidas e hipóteses para a POC.",
      artefatos: ["Backlog inicial", "Decisões (docs/decisoes/)"],
      onde: "Notion (backlog) + docs/decisoes/ no repositório",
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
      onde: "Página do projeto no Notion",
      gate: { nome: "Saídas iniciais suficientes", hoje: "Gerente e arquiteto", alvo: "pessoa" }
    },
    "base-inicial": {
      titulo: "Base inicial do projeto", tipo: "marco",
      descricao: "Backlog inicial e direção técnica inicial. Não significa que todos os requisitos já estão detalhados.",
      skill: null, egm: null, agentes: [],
      faz: "Marco: libera, em paralelo, o refinamento dos primeiros itens, os protótipos e a preparação técnica.",
      entradas: "Resultados da análise inicial e da POC.",
      saidas: "Backlog minimamente organizado e ideia inicial de arquitetura, componentes e tecnologias.",
      artefatos: [], onde: "Notion", gate: null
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
      skill: "altis-documento", egm: null, agentes: ["elefante"],
      faz: "Os protótipos são feitos pelo design. A skill mantém o documento de UX/UI a partir deles e das specs. O design valida.",
      entradas: "Requisitos, necessidades de interface e fluxos discutidos com o cliente.",
      saidas: "Protótipos e decisões de interface.",
      artefatos: ["UX"],
      onde: "Ferramenta de design (a definir) + docs/projeto/",
      gate: { nome: "Validar protótipos", hoje: "Design e cliente", alvo: "pessoa" }
    },
    "preparacao-tecnica": {
      titulo: "Preparação técnica", tipo: "etapa",
      descricao: "Definir arquitetura e preparar repositórios, estrutura inicial, ambientes e CI/CD.",
      skill: "altis-documento", egm: "egm-draft + egm-review", agentes: ["elefante", "peixinhos-revisores"],
      faz: "O elefante escreve o design de arquitetura com egm-draft e os peixinhos revisam com egm-review. altis-documento gera o documento de arquitetura e começa o guia de deploy. Repositório, estrutura inicial e pipeline do GitLab CI/CD ficam com o time nesta versão.",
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
      onde: "Notion",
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
      onde: "Notion",
      gate: { nome: "Validar ata", hoje: "Gerente", alvo: "agente" }
    },
    "especificar": {
      titulo: "Refinar requisitos e protótipos", tipo: "etapa",
      descricao: "Detalhar os itens conhecidos com base nos novos acordos e atualizar os protótipos. Distinguir esclarecimento de mudança de escopo.",
      skill: "altis-especificar", egm: "egm-draft", agentes: ["elefante"],
      faz: "O elefante escreve ou atualiza a spec do requisito: problema, regras (RN), critérios de aceite, alternativas e plano de implementação com os arquivos a mudar. Mudança de escopo vira um pedido de formalização (MUD) e fica pendente.",
      entradas: "Backlog, documento de requisitos, atas, decisões e mudanças aprovadas.",
      saidas: "Specs mais detalhadas, critérios verificáveis, protótipos atualizados, pendências explícitas.",
      artefatos: ["Spec do requisito", "MUD (quando houver mudança)"],
      onde: "specs/ no repositório + Notion",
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
      onde: "docs/projeto/ no repositório; backlog no Notion",
      gate: { nome: "Revisão documental do cliente (5 dias úteis)", hoje: "Cliente", alvo: "pessoa" }
    },
    "item-claro": {
      titulo: "Item suficientemente claro?", tipo: "decisao",
      descricao: "Encaminhar ao planejamento somente itens com informação suficiente. Os demais continuam no refinamento; não deduzir regras ausentes.",
      skill: "altis-revisar-spec", egm: "egm-review + egm-resolve", agentes: ["peixinho-compreensao", "peixinho-critico", "peixinho-prontidao"],
      faz: "Três peixinhos sem contexto revisam a spec: compreensão (consegue explicar de volta?), crítica antagônica (casos de borda, dependências ocultas) e prontidão para implementação (arquivos, estruturas e assinaturas presentes). O elefante resolve os achados.",
      entradas: "Spec atualizada, regras conhecidas e pendências.",
      saidas: "Spec aprovada, ou pendências devolvidas ao refinamento.",
      artefatos: ["Parecer de revisão", "Spec aprovada"],
      onde: "MR da spec no GitLab",
      gate: { nome: "Aprovar a spec do item", hoje: "Tech lead", alvo: "pessoa" }
    },
    "planejar": {
      titulo: "Planejar a sprint", tipo: "etapa",
      descricao: "Selecionar itens com informação suficiente, planejar a sprint e registrar as atividades no Notion.",
      skill: "altis-status", egm: null, agentes: [],
      faz: "Lista os itens com spec aprovada e o que falta nos demais. A seleção é do time; o registro no Notion entra quando o processo do Notion estiver documentado.",
      entradas: "Itens com spec aprovada, prioridades, dependências e capacidade.",
      saidas: "Atividades selecionadas e registradas no Notion.",
      artefatos: ["Sprint planejada"],
      onde: "Notion",
      gate: { nome: "Fechar a sprint", hoje: "Gerente e time", alvo: "pessoa" }
    },
    "desenvolver": {
      titulo: "Desenvolvimento", tipo: "etapa",
      descricao: "Implementar o item e executar os testes técnicos.",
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
      onde: "GitLab (issues) + Notion",
      gate: { nome: "QA aprovou", hoje: "QA", alvo: "agente" }
    },
    "concluida": {
      titulo: "Task concluída internamente", tipo: "marco",
      descricao: "Elegível para compor uma versão. A versão ainda depende da homologação do cliente.",
      skill: "altis-status", egm: null, agentes: [],
      faz: "Atualiza o status no Notion e fecha o item.",
      entradas: "Aprovação do QA.", saidas: "Item concluído.",
      artefatos: [], onde: "Notion", gate: null
    },
    "review": {
      titulo: "Review com o cliente", tipo: "etapa",
      descricao: "Ao final da sprint, mostrar entregas e pendências e consultar prioridades para a próxima sprint.",
      skill: "altis-status", egm: null, agentes: [],
      faz: "Monta a pauta com entregas, pendências e decisões a tomar. O resultado da conversa vira ata com altis-ata.",
      entradas: "Entregas, resultados da validação interna e pendências.",
      saidas: "Feedback, prioridades e decisões para o próximo planejamento.",
      artefatos: ["Pauta e registro da review"],
      onde: "Notion",
      gate: { nome: "Review da sprint", hoje: "Cliente", alvo: "pessoa" }
    },
    "pacote": {
      titulo: "Preparar pacote para o cliente", tipo: "etapa",
      descricao: "Selecionar itens aprovados internamente e apresentados na review. A cadência é combinada com o cliente.",
      skill: "altis-pacote", egm: null, agentes: [],
      faz: "Agrupa os itens, cria a tag no GitLab, gera o changelog e o documento de entregas, versões e testes.",
      entradas: "Itens aprovados internamente e resultados da review.",
      saidas: "Pacote identificado e pronto para a homologação do cliente.",
      artefatos: ["ENT", "Tag no GitLab"],
      onde: "GitLab + docs/projeto/",
      gate: { nome: "Fechar o pacote", hoje: "Gerente", alvo: "pessoa" }
    },

    "pacote-aprovado": {
      titulo: "Pacote aprovado internamente", tipo: "marco",
      descricao: "Resultado da integração e do QA, selecionado para homologação do cliente.",
      skill: null, egm: null, agentes: [],
      faz: "Marco de entrada da fase de versão.",
      entradas: "Pacote fechado.", saidas: "Pacote pronto para a homologação do cliente.",
      artefatos: [], onde: "GitLab", gate: null
    },
    "disponibilizar": {
      titulo: "Disponibilizar ao cliente", tipo: "etapa",
      descricao: "Promover o pacote para a branch e o ambiente de homologação do cliente, seguindo o procedimento do projeto.",
      skill: "altis-homologar", egm: null, agentes: [],
      faz: "Dispara o pipeline de deploy na homologação do cliente, confere a versão publicada e envia o documento ENT com o caderno e o registro de execução.",
      entradas: "Pacote aprovado e guia de deploy.",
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
      onde: "Notion + GitLab (issues)",
      gate: null
    },
    "cliente-aprovou": {
      titulo: "Cliente aprovou?", tipo: "decisao",
      descricao: "Sem aprovação, analisar o retorno e definir os ajustes.",
      skill: null, egm: null, agentes: [],
      faz: "Decisão do cliente.",
      entradas: "Resultado dos testes do cliente.", saidas: "Aceite da versão ou ajustes.",
      artefatos: [], onde: "Notion",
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
      onde: "GitLab + Notion",
      gate: null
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
    { nome: "Gerente", faz: "Planeja, acompanha dependências, comunica o andamento e encaminha decisões. Oficializa o TAP, fecha pacotes e autoriza o deploy na homologação do cliente." },
    { nome: "Arquiteto", faz: "Define e aprova a arquitetura, aceita conclusões de POC e decide, com o gerente, se a base inicial é suficiente." },
    { nome: "Tech lead", faz: "Aprova a spec de cada requisito antes de ela ir para o desenvolvimento." },
    { nome: "Desenvolvedor", faz: "Puxa o item, conduz o agente desenvolvedor e responde pelo MR. Um segundo desenvolvedor aprova o MR." },
    { nome: "QA", faz: "Revisa o caderno de testes, faz o teste exploratório e aprova a validação interna." },
    { nome: "Design", faz: "Valida protótipos e decisões de interface." },
    { nome: "Cliente", faz: "Aprova documentos (5 dias úteis de revisão), autoriza mudanças de escopo, aprova os casos de teste e aceita cada versão." }
  ],

  agentes: [
    { id: "elefante", nome: "Elefante", tipo: "elefante", faz: "Sessão longa com todo o contexto do projeto: documento aprovado, atas, decisões e specs. Entrevista, debate alternativas e escreve specs e designs. Não escreve código." },
    { id: "peixinho-compreensao", nome: "Peixinho de compreensão", tipo: "peixinho", faz: "Lê só o documento, sem a conversa anterior, e explica de volta a arquitetura e a intenção. Se não consegue, o documento está ambíguo." },
    { id: "peixinho-critico", nome: "Peixinho crítico", tipo: "peixinho", faz: "Revisor antagônico: procura casos de borda, dependências ocultas e lacunas lógicas." },
    { id: "peixinho-prontidao", nome: "Peixinho de prontidão", tipo: "peixinho", faz: "Decide se a spec pode ser transcrita em código: arquivos, estruturas de dados e assinaturas presentes e sem ambiguidade." },
    { id: "peixinhos-revisores", nome: "Peixinhos revisores", tipo: "peixinho", faz: "O conjunto dos três peixinhos acima, usado em designs maiores, como a arquitetura." },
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
    { n: "13", sigla: "ENT", titulo: "Entregas, versões e testes", quando: "A cada pacote", skill: "altis-pacote", fonte: "Tag, changelog, execução dos testes" }
  ],

  ferramentas: [
    { nome: "GitLab.com", uso: "Repositório, specs, documentos, MRs, issues de defeito", mcp: "MCP oficial do GitLab", situacao: "ativo", link: "https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/mcp_server/" },
    { nome: "GitLab CI/CD", uso: "Pipeline, deploy em DEV, homologação interna e homologação do cliente, geração dos documentos em PDF/DOCX", mcp: "MCP do GitLab (pipelines e jobs)", situacao: "ativo", nota: "Leitura livre; disparo de deploy só com gate.", link: "https://docs.gitlab.com/user/gitlab_duo/model_context_protocol/mcp_server/" },
    { nome: "Notion", uso: "Backlog, sprints, atas, status, acervo do projeto", mcp: "MCP hospedado do Notion", situacao: "declarado", nota: "As skills entram quando o processo no Notion estiver documentado.", link: "https://developers.notion.com/guides/mcp/get-started-with-mcp" },
    { nome: "Ferramenta de design", uso: "Protótipos", mcp: "A definir", situacao: "pendente" },
    { nome: "Transcrição de reuniões", uso: "Atas com o cliente", mcp: "A definir", situacao: "pendente" }
  ],

  glossario: [
    ["SDD", "Spec-Driven Development: a spec aprovada vem antes do código e é o contrato que o agente implementa."],
    ["EGM", "Elephant-Goldfish Model, do Google: o elefante desenha com contexto, os peixinhos revisam sem contexto, a pessoa decide."],
    ["Elefante", "Sessão de agente com todo o contexto do projeto. Escreve specs e designs, não código."],
    ["Peixinho", "Subagente sem a conversa anterior. Revisa documentos com olhos novos."],
    ["Spec", "Especificação de um requisito (M01-RF-001): problema, regras, critérios de aceite, alternativas e plano de implementação. Vive em specs/ no repositório."],
    ["HITM", "Human in the middle: ponto em que uma pessoa precisa decidir."],
    ["Gate", "Ponto de decisão do fluxo. Pode ser de pessoa ou de agente com evidência."],
    ["Módulo (M01)", "Agrupamento de requisitos no documento de requisitos."],
    ["RF", "Requisito funcional, identificado como M01-RF-001."],
    ["RN", "Regra de negócio ou condição de funcionamento, identificada como RN-003."],
    ["RNF", "Requisito não funcional, identificado como RNF-001."],
    ["CT", "Caso de teste do caderno, identificado como CT-001 e ligado a um RF."],
    ["TAP", "Termo de abertura do projeto."],
    ["PTEC / PECOM", "Documentos de contratação: proposta técnica e proposta comercial. Nunca são reescritos."],
    ["MUD", "Formalização de mudanças: registra pedido, impactos, alternativas e decisão."],
    ["ENT", "Entregas, versões e testes: comunica cada pacote enviado ao cliente."],
    ["Backlog vivo", "Trabalho previsto que continua sendo detalhado durante as sprints."],
    ["Base inicial suficiente", "O básico para começar: backlog macro, primeiros itens detalhados e estrutura técnica inicial."],
    ["Parecer de prontidão", "Página curta no Notion com a recomendação de avançar ou continuar a análise, usada nos gates de início."],
    ["BUG / MUDANÇA / DÚVIDA", "Classificação do retorno do cliente: divergência do acordado, alteração do compromisso ou pedido de esclarecimento."]
  ]
};
