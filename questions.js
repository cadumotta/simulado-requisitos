// Banco de questões - extraído das provas anteriores (Aprender3 - UnB)
// type "multi" = múltipla escolha (uma ou mais corretas)
// type "match" = associação (ligar item à categoria correta)

// ============================================
// UNIDADE 2 - Caps 6, 7, 8, 9
// ============================================
const QUESTIONS_U2 = [
  {
    id: 1,
    type: "multi",
    text: "Sobre a técnica de Walkthrough, marque as assertivas corretas:",
    options: [
      "É muito popular em alguns processos ágeis, como o XP.",
      "São reuniões informais para a avaliação dos produtos elaborados.",
      "É, normalmente, utilizada para a elicitação e gerenciamento dos requisitos.",
      "São úteis principalmente para requisitos e modelos.",
      "Possui o objetivo de comunicar ou receber a aprovação dos requisitos."
    ],
    correct: [1, 3, 4]
  },
  {
    id: 2,
    type: "match",
    text: "A partir das técnicas de elicitação e descoberta de requisitos, associe seus possíveis resultados:",
    pairs: [
      { left: "Product Backlog Building", correctRight: "User Story" },
      { left: "Lean Inception", correctRight: "Canvas MVP" },
      { left: "Design Thinking", correctRight: "Personas" },
      { left: "Workshop de Requisitos", correctRight: "Declaração de Problema e Necessidades" }
    ]
  },
  {
    id: 3,
    type: "multi",
    text: "Quais são técnicas apropriadas para a verificação de requisitos?",
    options: [
      "Execução do código para validar requisitos não implementados.",
      "Walkthrough e peer-review progressivo.",
      "Revisão por pares e inspeção estruturada.",
      "Checklists e Definition of Ready (DoR)."
    ],
    correct: [1, 2, 3]
  },
  {
    id: 4,
    type: "multi",
    text: "Sobre as técnicas de análise de requisitos, qual das alternativas melhor diferencia Análise de Domínio de Requisitos e Análise de Objetivos de Domínio?",
    options: [
      "A análise de objetivos de domínio é dispensável quando os requisitos já estão bem documentados.",
      "A análise de objetivos de domínio estabelece o vínculo entre os requisitos e os objetivos do negócio.",
      "A análise de domínio de requisitos visa definir requisitos de forma mais detalhada e verificável.",
      "A análise de domínio de requisitos e a análise de objetivos de domínio são equivalentes."
    ],
    correct: [1, 2]
  },
  {
    id: 5,
    type: "multi",
    text: "Marque o conjunto de cartões (histórias de usuário) que estão escritos corretamente:",
    options: [
      "Eu, como gerente do banco Itaú desejo gerar estatísticas sobre as movimentações financeiras dos clientes pessoa jurídica do banco para que eu seja capaz de entender o volume de transações estão ocorrendo no banco.",
      "Eu, como cliente do banco Itaú desejo cadastrar contas de terceiros para que seja possível realizar transações de transferência bancária.",
      "Eu, como gerente do banco Itaú desejo visualizar uma lista de clientes para que possa gerenciar melhor a carteira de clientes do banco.",
      "Eu, como cliente do banco Itaú desejo recuperar minha senha para poder acessar a minha conta no aplicativo móvel.",
      "Eu, como cliente do banco Itaú desejo visualizar e gerar graficamente informações detalhadas sobre o meu extrato bancário (conta corrente e poupança), visando gerenciar melhor os meus gastos."
    ],
    correct: [1, 2, 3]
  },
  {
    id: 6,
    type: "multi",
    text: "Sobre a execução da Engenharia de Requisitos (ER) em abordagens dirigidas a plano e ágeis, marque as assertivas corretas:",
    options: [
      "Nas abordagens dirigidas a plano, tende-se a realizar um maior esforço de ER no início dos projetos.",
      "As abordagens ágeis e dirigidas a plano realizam um conjunto diferente de atividades de ER.",
      "As abordagens ágeis e dirigidas a plano realizam o mesmo conjunto de atividades de ER.",
      "Nas abordagens ágeis o esforço de ER tende a ser nivelado durante todo o projeto.",
      "As abordagens ágeis realizam um conjunto menor de atividades de ER.",
      "As abordagens ágeis realizam um conjunto maior de atividades de ER."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 7,
    type: "multi",
    text: "Marque as assertivas corretas sobre requisitos e linguagem natural:",
    options: [
      "A linguagem natural é a notação menos utilizada para escrever requisitos de um sistema de software.",
      "A interoperabilidade entre sistemas pode restringir ou impor novos requisitos a um produto de software.",
      "A utilização da linguagem natural como notação para a escrita de requisitos de software supõe que o leitor compreenda a linguagem técnica da engenharia de software.",
      "A linguagem natural usada para registrar requisitos pode, potencialmente ser vaga e ambígua, e sua interpretação depende da experiência do leitor.",
      "Os requisitos de sistema podem ser organizados de acordo com os diferentes subsistemas que compõem o produto a ser desenvolvido."
    ],
    correct: [1, 3, 4]
  },
  {
    id: 8,
    type: "multi",
    text: "Quais ações devem ser realizadas ao identificar a necessidade de alteração em um requisito?",
    options: [
      "Implementação imediata da mudança sem necessidade de revisão.",
      "Ajuste na rastreabilidade para garantir que a mudança seja acompanhada.",
      "Avaliação dos impactos da mudança nos demais requisitos do sistema.",
      "Comunicação com os stakeholders para validar a necessidade da alteração."
    ],
    correct: [1, 2, 3]
  },
  {
    id: 9,
    type: "multi",
    text: "Quais benefícios os métodos formais trazem para a Engenharia de Requisitos?",
    options: [
      "Melhor garantia de consistência e completude dos requisitos.",
      "Maior flexibilidade na escrita dos requisitos.",
      "Redução de ambiguidade através de notações rigorosas.",
      "Auxílio na verificação de requisitos críticos."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 10,
    type: "multi",
    text: "Quais são os impactos dos diferentes níveis de abstração na declaração de requisitos?",
    options: [
      "A relação entre requisitos abstratos e específicos pode ser estruturada para facilitar entendimento.",
      "A organização hierárquica de requisitos facilita a rastreabilidade e refinamento.",
      "Todos os requisitos devem ser sempre declarados no menor nível de abstração possível.",
      "Requisitos abstratos podem ser úteis para alinhar objetivos estratégicos antes de detalhar funcionalidades específicas."
    ],
    correct: [0, 1, 3]
  },
  {
    id: 11,
    type: "multi",
    text: "Como a abordagem de desenvolvimento impacta a declaração de requisitos?",
    options: [
      "A abordagem utilizada não afeta a forma como os requisitos são declarados.",
      "Métodos híbridos podem combinar requisitos detalhados e incrementais.",
      "Métodos ágeis geralmente exigem requisitos mais flexíveis e menos detalhados inicialmente.",
      "A abordagem preditiva requer requisitos bem definidos antes do início do desenvolvimento."
    ],
    correct: [1, 2, 3]
  },
  {
    id: 12,
    type: "multi",
    text: "De acordo com Marsicano (2023), marque as assertivas corretas sobre elicitação e descoberta de requisitos:",
    options: [
      "A elicitação e descoberta refere-se apenas a identificação de requisitos funcionais (RFs) e requisitos não funcionais (RNFs).",
      "A elicitação e descoberta podem ser realizadas, por meio de várias fontes de informação como, por exemplo, stakeholders, documentos, ferramentas (IA), softwares e sistemas existentes.",
      "A elicitação e descoberta também envolve descobrir quem são os interessados, seus problemas, necessidades, desejos e expectativas, além de outros fatores que podem representar possibilidades ou restrições ao produto de software.",
      "Para o desenvolvimento de um produto novo, a elicitação e descoberta deve ser a terceira ou quarta atividade da ER a ser realizada."
    ],
    correct: [1, 2]
  },
  {
    id: 13,
    type: "multi",
    text: "Quais estratégias podem ser aplicadas para gerenciar mudanças nos requisitos?",
    options: [
      "Priorização contínua baseada no impacto das mudanças.",
      "Evitar mudanças nos requisitos para garantir estabilidade no desenvolvimento.",
      "Uso de um processo formal de controle de mudanças.",
      "Análise de impacto das mudanças antes da implementação."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 14,
    type: "multi",
    text: "Marque as assertivas corretas, de acordo com Marsicano (2023), sobre a atividade de declaração de requisitos:",
    options: [
      "Refere-se a comunicação dos requisitos entre os envolvidos, por meio de linguagem natural, estruturada ou não, de maneira escrita e/ou oral (face a face, áudio, vídeo) em diferentes níveis de granularidade.",
      "Devem ser declarados apenas os requisitos funcionais (RFs).",
      "Os requisitos podem ser declarados por meio de protótipos e/ou diagramas.",
      "Devem ser declarados todos os requisitos funcionais (RFs) e não funcionais (RNFs)."
    ],
    correct: [0, 3]
  },
  {
    id: 15,
    type: "multi",
    text: "Sobre as necessidades e desejos que os stakeholders possuem sobre um produto, marque as assertivas corretas:",
    options: [
      "Os desejos dos usuários podem não estar alinhados ao problema identificado, para ser resolvido pelo produto de software.",
      "Os desejos dos usuários podem não estar alinhados com as restrições do projeto.",
      "Os desejos dos usuários sempre estão alinhados com as restrições do projeto.",
      "Os desejos dos usuários não geram custos desnecessários ao projeto e produto de software.",
      "Os desejos dos usuários não geram retrabalho ao projeto e produto de software.",
      "Os desejos dos usuários podem inviabilizar o desenvolvimento de uma solução."
    ],
    correct: [0, 1, 5]
  },
  {
    id: 16,
    type: "match",
    text: "Faça as associações corretas entre as descrições e as técnicas de elicitação:",
    pairs: [
      { left: "Possui o objetivo de criar consenso sobre escopo, riscos e características chaves do produto de software e, acelera o processo de elicitação e descoberta.", correctRight: "Workshop de Requisitos" },
      { left: "É uma técnica simples e direta que, na maior parte das vezes estabelece o início da comunicação.", correctRight: "Entrevista" },
      { left: "É uma técnica que pode ajudar a equipe a gerar ideias e discutir possíveis soluções para o produto de software, ajudando a pensar fora da caixa e encontrar soluções inovadoras.", correctRight: "Brainstorming" }
    ]
  },
  {
    id: 17,
    type: "multi",
    text: "São exemplos de registros de requisitos de sistema:",
    options: [
      "O cadastro de clientes da loja poderá ser realizado apenas por vendedores do tipo 'vendedores balcão'. Tal cadastro deve ser realizado apenas no momento da formalização da compra, caso o cliente ainda não possua cadastro na loja.",
      "O sistema deverá conter o registro de todos os vendedores da loja.",
      "O sistema deverá realizar o controle do estoque da loja. Ou seja, o que existe, atualmente, o que está em falta, o que foi vendido, e o que precisa de reposição.",
      "O cadastro de clientes deve ser composto das seguintes informações: nome completo do cliente, cpf, rg, endereço e cep. O nome completo do cliente não poderá possuir caracteres especiais ou números. O cpf e o rg deverão ser compostos apenas por números. O endereço não poderá possuir caracteres especiais. O cep deverá conter apenas números."
    ],
    correct: [0, 3]
  },
  {
    id: 18,
    type: "multi",
    text: "Por que a rastreabilidade de requisitos é essencial na Engenharia de Requisitos?",
    options: [
      "Garante que todas as funcionalidades sejam implementadas corretamente.",
      "Melhora a capacidade de auditoria e conformidade do projeto.",
      "Elimina a necessidade de testes formais de validação.",
      "Facilita a análise de impacto caso um requisito precise ser modificado."
    ],
    correct: [1, 3]
  },
  {
    id: 19,
    type: "multi",
    text: "Por que a Engenharia de Requisitos é considerada uma atividade crítica no desenvolvimento de software?",
    options: [
      "Ajuda a evitar falhas no projeto ao garantir que os requisitos estão bem definidos desde o início.",
      "Torna desnecessária a documentação formal de requisitos.",
      "Facilita a comunicação entre todas as partes interessadas do projeto.",
      "Contribui para a redução de custos ao minimizar mudanças tardias e retrabalho."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 20,
    type: "multi",
    text: "Marque as assertivas corretas, de acordo com Marsicano (2023), sobre a atividade de análise e consenso:",
    options: [
      "O consenso refere-se a obter um acordo / conciliar os requisitos, a partir das diversas fontes de informação.",
      "A análise e consenso não deve ser realizada em paralelo com a elicitação e descoberta.",
      "A análise e consenso deve ser realizada após a declaração de requisitos.",
      "A análise envolve analisar os requisitos em sua forma 'bruta', onde eles nem sempre fazem sentido, podem estar inconsistentes, podem ser vagos ou simplesmente errados."
    ],
    correct: [0, 3]
  },
  {
    id: 21,
    type: "match",
    text: "Faça as associações corretas sobre os tipos de perguntas a serem utilizadas em uma entrevista:",
    pairs: [
      { left: "Quem está por trás do pedido deste trabalho? Quem usará a solução? Qual o benefício econômico de uma solução bem-sucedida? Há outra fonte de informação para a solução requerida?", correctRight: "Perguntas de livre contexto" },
      { left: "Você é a pessoa certa para responder a essas perguntas? Suas respostas são oficiais? Minhas perguntas são pertinentes ao problema que você tem? Estou fazendo perguntas demais?", correctRight: "Perguntas de efetividade" },
      { left: "Como você caracterizaria um 'bom' resultado que seria gerado por uma solução bem-sucedida? Qual problema essa solução resolverá? Você poderá mostrar-me o ambiente em que a solução será usada?", correctRight: "Perguntas para compreensão do problema" }
    ]
  },
  {
    id: 22,
    type: "multi",
    text: "Marque os atributos de uma boa história de usuário (INVEST):",
    options: [
      "Independente, Negociável e Valorável.",
      "Estimável, Pequena e Organizável.",
      "Organizável, Negociável e Valorável.",
      "Independente, Observável e Valorável.",
      "Estimável, Pequena e Testável."
    ],
    correct: [0, 4]
  },
  {
    id: 23,
    type: "multi",
    text: "O que deve ser considerado ao priorizar requisitos?",
    options: [
      "Preferências subjetivas dos desenvolvedores.",
      "Valor de negócio e impacto no produto final.",
      "Dependências entre os requisitos e restrições técnicas.",
      "Complexidade técnica e custo de implementação."
    ],
    correct: [1, 2, 3]
  },
  {
    id: 24,
    type: "match",
    text: "A partir das técnicas de declaração de requisitos, associe seus possíveis resultados:",
    pairs: [
      { left: "Behavior Driven Development (BDD)", correctRight: "Descrição de Cenários" },
      { left: "User Story Mapping (USM)", correctRight: "Conjunto de Atividades e Objetivos" },
      { left: "Product Backlog Building (PBB)", correctRight: "Conjunto de User Story" }
    ]
  },
  {
    id: 25,
    type: "multi",
    text: "O Design Sprint pode ser utilizado para elicitação e análise de requisitos. Sobre essa técnica, marque a(s) alternativa(s) correta(s):",
    options: [
      "É uma abordagem estruturada que ocorre em um curto período de tempo.",
      "Facilita o alinhamento entre equipe técnica e stakeholders.",
      "Permite validar rapidamente soluções antes da implementação.",
      "Deve ser utilizada apenas em projetos pequenos e de baixa complexidade."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 26,
    type: "multi",
    text: "De acordo com Marsicano (2023) as atividades da disciplina de Engenharia de Requisitos (ER) são:",
    options: [
      "Verificação, detalhamento e organização de requisitos.",
      "Representação, verificação e validação, e organização e atualização.",
      "Elicitação, análise e design de requisitos.",
      "Elicitação e descoberta, análise e consenso de requisitos, e declaração."
    ],
    correct: [1, 3]
  },
  {
    id: 27,
    type: "multi",
    text: "Sobre o Entendimento do Problema, marque as assertivas corretas:",
    options: [
      "O entendimento do problema é uma etapa do desenvolvimento de software que pode ser não realizada, uma vez que o cliente é totalmente capaz de dizer a equipe o que fazer, sem declarar o seu problema de negócio.",
      "A falta de entendimento do problema correto pode levar ao sucesso do projeto, mas falha do produto.",
      "Um problema de negócios pode ser pequeno, como uma reclamação do usuário de que alguma tarefa demora muito, ou pode ser tão grande quanto os desafios de negócios no nível da organização.",
      "Um problema de negócios é qualquer problema que impeça o negócio de atingir seus objetivos ou explorar uma oportunidade."
    ],
    correct: [1, 2, 3]
  },
  {
    id: 28,
    type: "multi",
    text: "Quais são erros comuns na declaração de requisitos?",
    options: [
      "Especificação de soluções em vez de necessidades do usuário.",
      "Requisitos vagos ou ambíguos, dificultando a implementação correta.",
      "Escrita excessivamente técnica, impedindo a compreensão dos stakeholders.",
      "Uso de linguagens formais para garantir que todos os usuários entendam os requisitos."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 29,
    type: "match",
    text: "Sobre as técnicas Design Sprint e Design Thinking, faça as associações corretas:",
    pairs: [
      { left: "É estruturada para ser um processo rápido, geralmente realizado em cinco dias consecutivos.", correctRight: "Design Sprint" },
      { left: "Não tem um prazo específico e pode se adequar às restrições do projeto.", correctRight: "Design Thinking" },
      { left: "É mais adequada para projetos que exigem resultados rápidos e tangíveis e pode ser menos adaptável a contextos que requerem uma abordagem mais aprofundada ou exploratória.", correctRight: "Design Sprint" },
      { left: "Pode ser adaptada e personalizada para atender às necessidades específicas de um projeto ou contexto.", correctRight: "Design Thinking" },
      { left: "Abordagem mais estruturada e prescritiva.", correctRight: "Design Sprint" },
      { left: "Abordagem mais aberta e exploratória.", correctRight: "Design Thinking" }
    ]
  },
  {
    id: 30,
    type: "multi",
    text: "Sobre a técnica de Inspeção, marque as assertivas corretas:",
    options: [
      "A técnica de inspeção deve ser utilizada para o gerenciamento dos requisitos de um produto de software.",
      "O momento de se realizar uma inspeção é quando o engenheiro terminou todo o desenvolvimento do produto e corrigiu todos os defeitos óbvios.",
      "As reuniões de inspeção são informais. Nelas, os desenvolvedores guiam os presentes através do produto construído.",
      "A técnica de inspeção não possui o objetivo corrigir problemas e sim, encontrá-los para que o desenvolvedor corrija depois."
    ],
    correct: [1, 3]
  },
  {
    id: 31,
    type: "multi",
    text: "Quais são as diferenças entre requisitos funcionais e não funcionais?",
    options: [
      "Requisitos funcionais definem o que o sistema deve fazer.",
      "Requisitos não funcionais não afetam a experiência do usuário.",
      "Ambos os tipos de requisitos devem ser descritos de forma idêntica.",
      "Requisitos não funcionais especificam restrições e características de qualidade."
    ],
    correct: [0, 3]
  },
  {
    id: 32,
    type: "multi",
    text: "Quais critérios ajudam a garantir a qualidade da especificação de um caso de uso?",
    options: [
      "Alinhamento com os objetivos de negócio do sistema.",
      "Clareza na descrição dos fluxos de eventos.",
      "Evitar a inclusão de fluxos alternativos para simplificar a documentação.",
      "Definição precisa de pré-condições e pós-condições."
    ],
    correct: [0, 1, 3]
  },
  {
    id: 33,
    type: "multi",
    text: "Sobre Histórias de Usuários, marque as opções corretas:",
    options: [
      "Uma história de usuário possui duas partes: cartão e critérios de aceitação.",
      "Todas as histórias de um produto devem ser identificadas no início do projeto.",
      "As histórias de usuário representam pequenos incrementos de uma funcionalidade, que podem ser desenvolvidas em um período de dias a semanas.",
      "Detalhes do comportamento do sistema não aparecem no cartão.",
      "Histórias de usuários são especificações detalhadas dos requisitos de software."
    ],
    correct: [2, 3]
  },
  {
    id: 34,
    type: "multi",
    text: "Na fase de elicitação e descoberta de requisitos, é comum a combinação de técnicas. Qual das alternativas abaixo melhor representa esse conceito?",
    options: [
      "Apenas técnicas quantitativas, como questionários, devem ser usadas para garantir precisão.",
      "A utilização de múltiplas técnicas reduz a confiabilidade dos requisitos levantados.",
      "A combinação de técnicas como observação, entrevistas e prototipagem pode melhorar a compreensão dos requisitos.",
      "Técnicas como entrevistas e brainstorming devem ser usadas isoladamente para evitar conflitos."
    ],
    correct: [2]
  },
  {
    id: 35,
    type: "multi",
    text: "Quais técnicas podem ser usadas para priorizar requisitos de um sistema?",
    options: [
      "Análise Custo-Benefício, que avalia o impacto dos requisitos com base em investimento e retorno.",
      "Técnica de Votação Rápida, que considera a opinião de um único especialista da equipe.",
      "Método 100 pontos, em que stakeholders distribuem pontos entre requisitos concorrentes.",
      "MoSCoW, que classifica requisitos como 'Obrigatório', 'Importante', 'Desejável' ou 'Não necessário'."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 36,
    type: "multi",
    text: "Quais tipos de revisões são utilizadas na validação de requisitos?",
    options: [
      "Revisões formais estruturadas com moderador.",
      "Revisões obrigatórias que eliminam a necessidade de testes posteriores.",
      "Revisões informais conduzidas de maneira ad-hoc.",
      "Revisões colaborativas com participação de múltiplos stakeholders."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 37,
    type: "multi",
    text: "Sobre elicitação e descoberta de requisitos, quais afirmativas são verdadeiras?",
    options: [
      "Ambas as atividades buscam entender necessidades do usuário.",
      "Descoberta envolve técnicas investigativas para identificar requisitos ocultos.",
      "A descoberta pode ser auxiliada por análise documental e engenharia reversa.",
      "Elicitação se baseia apenas na coleta direta de requisitos declarados pelos stakeholders."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 38,
    type: "multi",
    text: "Sobre o conceito 'definição de preparado' (Definition of Ready - DoR), marque os itens que podem ser verificados:",
    options: [
      "O PBI está representado por uma história de usuário?",
      "O PBI está coberto por testes unitários?",
      "O PBI possui informação necessária para ser trabalhado?",
      "O PBI cabe em uma escopo do Produto?",
      "As dependências do PBI estão identificadas (se houver)?",
      "O PBI está representado por um caso de uso?"
    ],
    correct: [0, 2, 4]
  },
  {
    id: 39,
    type: "multi",
    text: "Qual das opções a seguir representa estratégias eficazes para resolver conflitos entre requisitos?",
    options: [
      "Eliminação automática do requisito menos votado.",
      "Refinamento contínuo dos requisitos até atingir um consenso.",
      "Negociação com os stakeholders para alinhar objetivos e expectativas.",
      "Priorização baseada em critérios como valor de negócio e viabilidade técnica."
    ],
    correct: [1, 2, 3]
  },
  {
    id: 40,
    type: "multi",
    text: "Por que a comunicação é um dos desafios mais críticos na Engenharia de Requisitos?",
    options: [
      "Linguagens estruturadas e diagramas ajudam a reduzir ambiguidades na comunicação.",
      "Falhas na comunicação podem levar a requisitos incorretos e desalinhados.",
      "O uso de notações formais elimina completamente falhas de comunicação.",
      "A comunicação eficaz reduz retrabalho e facilita o alinhamento entre equipes."
    ],
    correct: [1, 3]
  },
  {
    id: 41,
    type: "multi",
    text: "Quais técnicas ajudam a alcançar consenso sobre requisitos entre stakeholders?",
    options: [
      "Product Backlog Building (PBB).",
      "Joint Application Development (JAD).",
      "Snow Cards e Workshops de Requisitos.",
      "Desenvolvimento incremental antes da definição dos requisitos."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 42,
    type: "multi",
    text: "Sobre o Backlog do Produto (projetos ágeis), marque as opções corretas:",
    options: [
      "Deve ser progressivamente refinado durante o decorrer do projeto, em acordo com a sua prioridade.",
      "Em uma longa fase de requisitos iniciais, uma equipe ágil deve construir o backlog do produto.",
      "É uma lista priorizada do trabalho que deve ser feito para dar vida a um produto.",
      "O backlog do produto é composto apenas por requisitos funcionais, os quais deverão ser implementados para dar vida ao produto.",
      "Utiliza a sigla DEEP para guiar os atributos de um backlog."
    ],
    correct: [0, 2, 4]
  },
  {
    id: 43,
    type: "match",
    text: "Sobre os tipos de conflitos de requisitos, faça as associações corretas:",
    pairs: [
      { left: "Conflito de informações entre dois ou mais stakeholders e/ou fontes de informações.", correctRight: "Conflito de Dados" },
      { left: "Caracterizado quando partes interessadas rejeitam o requisito uma da outra, e tentam forçar seus requisitos ao produto.", correctRight: "Conflito de Relacionamento" },
      { left: "É caracterizado pela diferença de valores que orientam a condução dos stakeholders em relação aos requisitos.", correctRight: "Conflito de Valores" },
      { left: "Conflito entre dois ou mais stakeholders com objetivos e/ou interesses diferentes.", correctRight: "Conflito de Interesses" },
      { left: "Quando partes interessadas com nível de autoridade e poder (hierarquia) divergem dos requisitos.", correctRight: "Conflito Estrutural" }
    ]
  },
  {
    id: 44,
    type: "multi",
    text: "O que caracteriza um requisito de alta qualidade?",
    options: [
      "Consistência com os demais requisitos do sistema.",
      "Escrita exclusiva em linguagem técnica avançada.",
      "Testabilidade e verificabilidade.",
      "Clareza e ausência de ambiguidades."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 45,
    type: "multi",
    text: "O que caracteriza um backlog de requisitos eficaz?",
    options: [
      "Deve ser atualizado continuamente conforme mudanças no projeto.",
      "Precisa ser organizado de forma priorizada e iterativa.",
      "O backlog é um artefato estático, sem necessidade de revisões constantes.",
      "Deve conter apenas requisitos funcionais bem detalhados."
    ],
    correct: [0, 1]
  },
  {
    id: 46,
    type: "multi",
    text: "Sobre a técnica de Grupo Focal, marque as assertivas corretas:",
    options: [
      "É um método que visa ajudar a alinhar um grupo de pessoas e definir o produto mínimo viável (MVP) de um produto de software.",
      "Dentre as desvantagens do grupo focal, tem-se: dinâmicas de grupo e personalidades dominantes; dificuldade de organização e condução; análise e interpretação.",
      "É uma técnica estruturada que acelera para a inovação e solução de problemas, inspirada no Design Thinking.",
      "É uma técnica de pesquisa qualitativa que envolve a reunião de um pequeno grupo de stakeholders (geralmente entre 6 e 12 pessoas).",
      "Dentre as vantagens do grupo focal, tem-se: exploração de diferentes perspectivas; identificação de requisitos não óbvios ou implícitos; feedback rápido e direto.",
      "É uma abordagem centrada no usuário para a descoberta de requisitos."
    ],
    correct: [1, 3, 4]
  },
  {
    id: 47,
    type: "multi",
    text: "Sobre as técnicas de verificação e validação de requisitos, marque as assertivas corretas:",
    options: [
      "Dentre as técnicas ad-hoc utilizadas para a verificação e validação de requisitos, está a inspeção.",
      "As técnicas Baseadas em Perspectivas (PBR) são frequentemente utilizadas, tanto para verificação e validação, quanto para o gerenciamento de requisitos.",
      "Checklists são considerados técnicas de leitura para a verificação e validação de requisitos.",
      "Walkthrough, inspeção, revisão individual e peer-review progressiva são técnicas de verificação e validação de requisitos."
    ],
    correct: [2, 3]
  },
  {
    id: 48,
    type: "match",
    text: "A partir das técnicas de verificação e validação, associe seus possíveis resultados:",
    pairs: [
      { left: "Análise de Qualidade de Requisitos", correctRight: "Resultados INVEST" },
      { left: "Roteiro de Verificação", correctRight: "Resultados da Inspeção" },
      { left: "Peer-Review Progressiva", correctRight: "Resultados da Revisão" }
    ]
  },
  {
    id: 49,
    type: "multi",
    text: "Sobre o backlog do produto, marque as opções corretas:",
    options: [
      "Os itens do backlog devem estar priorizados do maior valor de negócio para o menor valor de negócio para que os itens mais importantes sejam detalhados e implementados antes dos menos importantes.",
      "Requisitos emergentes são requisitos não identificados no início do projeto, quando a equipe constrói o backlog inicial do produto.",
      "Os itens de maior prioridade devem ser mais detalhados e os itens de menor prioridade não precisam de muitos detalhes.",
      "Se todos os itens do Backlog estiverem estimados pela equipe, o PO terá mais facilidade em priorizar o backlog e terá melhor previsibilidade do projeto.",
      "O Product Backlog é um artefato vivo, isto é, deve mudar frequentemente de acordo com as mudanças de negócio. Novos itens são incluídos, itens antigos são removidos ou modificados."
    ],
    correct: [0, 1, 2, 3, 4]
  },
  {
    id: 50,
    type: "multi",
    text: "Marque as opções corretas sobre o backlog do produto:",
    options: [
      "Ser capaz de liberar incrementos do produto com antecedência e com frequência deve influenciar a priorização do backlog do produto.",
      "O risco é uma parte intrínseca do desenvolvimento de software; correlacionado ao risco está a incerteza. Quanto mais incerteza houver, mais arriscado será o projeto. A incerteza, por sua vez, é causada pela falta de conhecimento.",
      "Combinar vários itens dependentes em um maior e dividir os itens de maneira diferente são duas técnicas comuns para lidar com histórias de usuários dependentes.",
      "Dependências restringem a liberdade de priorizar o backlog do produto e influenciam as estimativas de esforço.",
      "Um item de backlog possui valor de negócio, se for necessário para dar vida ao produto."
    ],
    correct: [0, 1, 2, 3, 4]
  },
  {
    id: 51,
    type: "multi",
    text: "Marque o conjunto de critérios de aceitação que estão escritos adequadamente:",
    options: [
      "A consulta de clientes deve ser realizada por meio dos parâmetros: tipo de cliente (pessoa física ou pessoa jurídica) e status do cliente (ativo ou inativo).",
      "O sistema deve utilizar a arquitetura MVC.",
      "A lista de clientes deve ser exibida em ordem alfabética.",
      "O gráfico a ser exibido deve ser do tipo 'barras'.",
      "O sistema deve permitir o cadastro e edição de clientes."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 52,
    type: "multi",
    text: "Quais são as principais atividades da engenharia de requisitos?",
    options: [
      "Elicitação e Descoberta.",
      "Análise e Consenso.",
      "Implementação e Deploy.",
      "Representação e Verificação."
    ],
    correct: [0, 1, 3]
  },
  {
    id: 53,
    type: "multi",
    text: "Quais das seguintes técnicas são adequadas para priorizar itens do backlog?",
    options: [
      "Stack Ranking, onde itens são ordenados individualmente em uma lista.",
      "Weighted Shortest Job First (WSJF), que combina custo e impacto.",
      "Priorização baseada apenas na facilidade de implementação.",
      "Kano Model, que classifica funcionalidades de acordo com o impacto na satisfação do usuário."
    ],
    correct: [0, 1, 3]
  },
  {
    id: 54,
    type: "multi",
    text: "Sobre a análise de problema, marque as assertivas corretas:",
    options: [
      "Após identificado o possível problema é preciso obter um acordo entre as partes, sobre o mesmo.",
      "Se não for possível agrupar as causas de um problema, o problema identificado não estará correto.",
      "Se as causas de um problema são muito numerosas, você estará identificando o problema de maneira incorreta.",
      "Para identificar adequadamente um problema busque, também identificar e mapear as suas causas."
    ],
    correct: [0, 3]
  },
  {
    id: 55,
    type: "multi",
    text: "Quais são as características essenciais de uma história de usuário?",
    options: [
      "Deve incluir diagramas UML para ser compreendida corretamente.",
      "Pode seguir o formato 'Como <usuário>, quero <objetivo>, para <benefício>'.",
      "Precisa conter critérios de aceitação bem definidos.",
      "Deve ser escrita de forma clara e objetiva, evitando ambiguidade."
    ],
    correct: [1, 2, 3]
  },
  {
    id: 56,
    type: "multi",
    text: "Quais são exemplos de representações semiformais de requisitos?",
    options: [
      "Linguagem natural sem estruturação.",
      "Diagramas UML.",
      "Diagramas de fluxo de dados (DFD).",
      "BPMN para modelagem de processos."
    ],
    correct: [1, 2, 3]
  },
  {
    id: 57,
    type: "multi",
    text: "No modelo de temas, épicos e histórias de usuário, qual é a estrutura correta?",
    options: [
      "Épicos são histórias pequenas que não podem ser subdivididas.",
      "Temas agrupam múltiplos épicos.",
      "Todos os temas precisam ter épicos associados.",
      "Histórias de usuário não precisam conter critérios de aceitação."
    ],
    correct: [1]
  },
  {
    id: 58,
    type: "multi",
    text: "Em um processo de inspeção de requisitos, quais são as principais responsabilidades dos participantes?",
    options: [
      "O autor é responsável por revisar e corrigir os problemas encontrados.",
      "O moderador lidera a inspeção e assegura que as diretrizes sejam seguidas.",
      "O inspetor examina os requisitos e identifica possíveis problemas.",
      "O leitor implementa diretamente os requisitos para validar sua viabilidade."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 59,
    type: "multi",
    text: "Quais técnicas podem ser utilizadas para priorizar requisitos de software?",
    options: [
      "Weighted Shortest Job First (WSJF).",
      "Kano Model, para classificar requisitos com base na satisfação do usuário.",
      "MoSCoW (Must have, Should have, Could have, Won't have).",
      "Ordenação alfabética dos requisitos com base na descrição textual."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 60,
    type: "match",
    text: "A partir das técnicas de análise e consenso, associe seus possíveis resultados:",
    pairs: [
      { left: "DEEP", correctRight: "Backlog de Requisitos" },
      { left: "Product Backlog Building (PBB)", correctRight: "Canvas PBB" },
      { left: "Decomposição Funcional", correctRight: "Mapa de Rastreabilidade" }
    ]
  },
  {
    id: 61,
    type: "multi",
    text: "Como a granularidade dos requisitos influencia sua organização?",
    options: [
      "Requisitos de alto nível são mais genéricos, enquanto os de baixo nível são mais detalhados.",
      "A granularidade afeta a rastreabilidade dos requisitos ao longo do ciclo de vida do software.",
      "Requisitos muito detalhados podem dificultar a compreensão dos stakeholders não técnicos.",
      "Requisitos de baixo nível são sempre melhores para elicitação de requisitos."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 62,
    type: "multi",
    text: "Sobre o backlog do produto, marque as opções corretas:",
    options: [
      "As conversas sobre o backlog possuem o objetivo de fornecer uma visão geral em relação aos itens do backlog do produto que a equipe precisa desenvolver durante a sprint.",
      "Uma boa prática para cuidar do backlog, refere-se a utilizar cerca de 1% do tempo da sprint para fazer essa arrumação. Isso deve ser realizado sempre com a participação de todos os membros da equipe, incluindo o dono do produto.",
      "No Iceberg Backlog, os itens que se encontram na base possuem menos níveis de detalhe (mas, suficientes para serem estimados e priorizados).",
      "As estimativas dos itens do backlog são precisas e geralmente expressas em pontos por história ou dias ideais.",
      "Os itens mais importantes e com maior prioridade deverão ser detalhados e implementados primeiro."
    ],
    correct: [2, 4]
  },
  {
    id: 63,
    type: "multi",
    text: "Marque as assertivas corretas, de acordo com Marsicano (2023), sobre a atividade de organização e atualização de requisitos:",
    options: [
      "Referem-se a manter o conjunto de requisitos do produto, adequadamente, organizados e atualizados ao longo do tempo.",
      "A Organização visa estabelecer a maneira como os requisitos do produto serão estruturados (lista, mapa), rastreados, refinados e priorizados com base no framework de requisitos adequado ao produto e/ou projeto.",
      "A Atualização visa manter a organização dos requisitos sempre em seu estado mais atual, diante das possíveis mudanças e consenso entre as fontes de requisitos.",
      "A Organização de requisitos visa estruturar as histórias de usuário em uma lista, mantendo-as rastreadas dentro dos seus épicos, refinadas e priorizadas.",
      "A Organização e Atualização de requisitos deve ser realizada sempre durante a execução das sprints.",
      "A Atualização visa manter a organização dos requisitos, sempre que possível, em seu estado mais atual, diante das possíveis mudanças e consenso entre as fontes de requisitos."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 64,
    type: "multi",
    text: "Como a prototipagem pode contribuir para a elicitação de requisitos?",
    options: [
      "Prototipação é útil apenas na fase final do projeto.",
      "Reduz o risco de desenvolver um produto desalinhado com as expectativas dos usuários.",
      "Prototipação permite testar ideias e validar conceitos antes da implementação completa.",
      "Ajuda stakeholders a visualizar o sistema e identificar melhorias nos requisitos."
    ],
    correct: [1, 2, 3]
  },
  {
    id: 65,
    type: "multi",
    text: "Tanto no início de um projeto, quanto durante o seu desenvolvimento é natural que os stakeholders falem das suas necessidades e desejos sobre o produto de software. Neste contexto, marque as assertivas corretas:",
    options: [
      "As necessidades estão relacionadas às características do produto de software que não são fundamentais, embora possam afetar o valor de negócio do produto, podem ser inseridas em um momento futuro, ou até mesmo serem descartadas.",
      "Os desejos estão relacionados às características do produto de software que não são fundamentais, embora possam afetar o valor de negócio do produto, podem ser inseridos em um momento futuro, ou até mesmo serem descartados.",
      "Os desejos estão relacionados às características do produto de software que são fundamentais, sem as quais o valor de negócio do produto pode ser afetado negativamente.",
      "As necessidades estão relacionadas às características do produto de software que são fundamentais, sem as quais o valor de negócio do produto pode ser afetado negativamente."
    ],
    correct: [1, 3]
  },
  {
    id: 66,
    type: "multi",
    text: "Sobre linguagem estruturada para requisitos, marque as assertivas corretas:",
    options: [
      "As notações que adotam linguagem estruturada usam modelos para especificar requisitos de sistema.",
      "A linguagem estruturada não deve ser utilizada para requisitos de sistemas, mas apenas para requisitos de usuários.",
      "A linguagem natural estruturada é uma maneira de escrever os requisitos de sistema, de modo que estes sejam registrados em uma forma padrão ao invés de em texto livre.",
      "A linguagem estruturada assemelha-se com a estrutura de uma user story.",
      "A especificação estruturada mantém a maior parte da expressividade e da clareza da linguagem natural, mas garante que alguma uniformidade seja imposta à especificação."
    ],
    correct: [0, 2, 4]
  },
  {
    id: 67,
    type: "multi",
    text: "Qual é a principal diferença entre verificação e validação de requisitos?",
    options: [
      "A verificação é focada na conformidade do requisito com padrões e documentos, enquanto a validação é focada na adequação do requisito ao contexto do negócio.",
      "Verificação verifica se os requisitos estão corretamente escritos e formatados, enquanto a validação confirma se os requisitos atendem às necessidades do usuário.",
      "Verificação e validação são processos intercambiáveis que podem ser usados de maneira equivalente.",
      "A validação ocorre antes da verificação no ciclo de vida da engenharia de requisitos."
    ],
    correct: [0, 1]
  }
];

// Apelido p/ compatibilidade
const QUESTION_BANK = QUESTIONS_U2;

// ============================================
// UNIDADE 3 - Caps 10 (Representação) e 11
// Questões da prova U3 (excluindo PBB e BDD) + questões próprias do livro
// ============================================
const QUESTIONS_U3 = [
  {
    id: 101,
    type: "multi",
    text: "Como o User Story Mapping (USM) se relaciona com as atividades da Engenharia de Requisitos?",
    options: [
      "A construção do USM está diretamente alinhada à Análise e Consenso, pois permite visualizar e negociar histórias de usuário.",
      "A segmentação de histórias no USM apoia a Organização e Atualização contínua dos requisitos no backlog.",
      "O USM auxilia na organização dos requisitos em uma estrutura sequencial que facilita a priorização e entrega incremental.",
      "O USM substitui completamente outras técnicas de elicitação, pois captura todas as informações necessárias sobre requisitos."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 102,
    type: "multi",
    text: "Quais são erros comuns ao modelar casos de uso?",
    options: [
      "Incluir regras de negócio e lógica interna dentro do diagrama de casos de uso.",
      "Definir casos de uso de forma clara, separando fluxos básicos e alternativos.",
      "Criar casos de uso excessivamente detalhados, dificultando a leitura e compreensão.",
      "Relacionar atores apenas a um único caso de uso."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 103,
    type: "multi",
    text: "Sobre diagrama de casos de uso, marque as respostas corretas:",
    options: [
      "Tem por objetivo apresentar uma visão externa das funções e serviços que o sistema deverá oferecer aos usuários, sem se preocupar em como tais funções serão implementadas.",
      "Não deve ser apresentado durante reuniões iniciais com os clientes, pois serve apenas para a equipe de desenvolvimento.",
      "Serve de base para a modelagem de outros diagramas.",
      "Tem por objetivo apresentar uma visão interna das funções e serviços que o sistema deverá oferecer aos usuários, preocupando-se em como tais funções serão implementadas."
    ],
    correct: [0, 2]
  },
  {
    id: 104,
    type: "multi",
    text: "Quais são os benefícios do Mapa de Histórias no desenvolvimento ágil?",
    options: [
      "Exclui automaticamente histórias que não fazem parte do escopo inicial do projeto.",
      "Facilita a priorização e desenvolvimento de incrementos de software.",
      "Ajuda a identificar dependências entre histórias e ajustar a ordem de desenvolvimento.",
      "Fornece uma visão clara de onde cada história de usuário se encaixa no sistema."
    ],
    correct: [1, 2, 3]
  },
  {
    id: 105,
    type: "multi",
    text: "Qual das opções melhor descreve a relação entre UML e SysML?",
    options: [
      "Nenhuma das duas linguagens é adequada para representar requisitos.",
      "UML é uma linguagem de modelagem unificada, enquanto SysML é focada em sistemas complexos.",
      "SysML é uma extensão da UML voltada para engenharia de sistemas.",
      "UML e SysML são idênticas e podem ser usadas sem distinção."
    ],
    correct: [1, 2]
  },
  {
    id: 106,
    type: "multi",
    text: "Quais das seguintes opções são características do User Story Mapping (USM)?",
    options: [
      "Prioriza histórias apenas com base no tempo de desenvolvimento estimado.",
      "Organiza histórias de usuário em um fluxo narrativo da esquerda para a direita.",
      "Facilita a colaboração e comunicação entre equipe e stakeholders.",
      "Ajuda a visualizar o backlog do produto como uma jornada completa."
    ],
    correct: [1, 2, 3]
  },
  {
    id: 107,
    type: "multi",
    text: "Por que o refinamento contínuo do backlog é essencial no desenvolvimento ágil?",
    options: [
      "Garante que as histórias estejam bem definidas antes do desenvolvimento.",
      "Permite ajustes conforme novas informações e mudanças no projeto.",
      "Reduz a necessidade de revisões constantes ao longo do projeto.",
      "Facilita a comunicação e alinhamento entre equipe e stakeholders."
    ],
    correct: [0, 1, 3]
  },
  {
    id: 108,
    type: "multi",
    text: "No diagrama de casos de uso, quais das seguintes afirmativas são corretas?",
    options: [
      "Os atores são representados por retângulos.",
      "O diagrama de casos de uso representa a interface do usuário.",
      "Os casos de uso são representados por elipses.",
      "Linhas conectam atores aos casos de uso que eles interagem."
    ],
    correct: [2, 3]
  },
  {
    id: 109,
    type: "multi",
    text: "Como deve ser nomeado um caso de uso?",
    options: [
      "Usando frases longas e detalhadas que expliquem completamente sua funcionalidade.",
      "No formato 'Verbo no infinitivo + Objeto' (exemplo: 'Realizar Pagamento').",
      "De forma técnica, refletindo diretamente a implementação do sistema.",
      "Apenas com uma palavra para facilitar a leitura (exemplo: 'Pagamento')."
    ],
    correct: [1]
  },
  {
    id: 110,
    type: "multi",
    text: "Como o USM pode ser utilizado na validação de requisitos, em comparação às atividades de Engenharia de Requisitos?",
    options: [
      "O USM permite que os requisitos sejam testados de forma incremental, validando funcionalidades prioritárias antes das demais.",
      "A validação no USM ocorre ao garantir que as histórias estejam alinhadas à jornada do usuário e ao objetivo do produto.",
      "O USM elimina a necessidade de feedback contínuo dos stakeholders, pois todas as histórias são definidas no início do projeto.",
      "A estrutura colaborativa do USM permite ajustes contínuos com base no feedback dos usuários, melhorando a validação dos requisitos."
    ],
    correct: [0, 1, 3]
  },
  {
    id: 111,
    type: "multi",
    text: "Sobre a especificação de casos de uso, marque as respostas corretas:",
    options: [
      "As exceções do fluxo básico devem ser tratadas no próprio fluxo.",
      "O fluxo básico ou caminho feliz, normalmente não possui condições ou ramificações.",
      "Os passos de um fluxo de eventos deve conter apenas as ações do ator.",
      "Uma breve descrição de caso de uso não deve possuir referências ao glossário e a novos conceitos (se houver).",
      "Em uma especificação de caso de uso (real), uma estrutura adequada para o artefato seria: Breve Descrição, Fluxo de Caso de Uso (Fluxo Básico e Fluxos Alternativos), Pré-condições, Pós-condições, Pontos de Extensão e Protótipo Visual."
    ],
    correct: [1, 4]
  },
  {
    id: 112,
    type: "multi",
    text: "De que maneira o USM ajuda na representação de requisitos, considerando atividades da Engenharia de Requisitos?",
    options: [
      "O USM permite estruturar requisitos por meio de temas, épicos e histórias, facilitando o refinamento do backlog.",
      "A estrutura do USM dispensa a necessidade de outros modelos de representação, como diagramas de casos de uso e prototipagem.",
      "O USM organiza as histórias de usuário de forma visual e narrativa, facilitando a compreensão dos fluxos do sistema.",
      "A visualização sequencial do USM ajuda na identificação de lacunas e inconsistências nos requisitos."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 113,
    type: "multi",
    text: "Sobre o diagrama de casos de uso, marque as assertivas corretas:",
    options: [
      "É uma representação incompleta do mundo real.",
      "É considerado o mais detalhado e rigoroso diagrama da UML.",
      "É considerado o mais abstrato e mais flexível diagrama da UML.",
      "Apresenta um conjunto de atores, casos de uso e seus relacionamentos.",
      "É utilizado, principalmente, nas fases de elicitação e análise de requisitos."
    ],
    correct: [0, 2, 3, 4]
  },
  {
    id: 114,
    type: "multi",
    text: "Quais são os principais tipos de relacionamentos entre casos de uso?",
    options: [
      "Relacionamento 'Extend' para modelar funcionalidades opcionais.",
      "Relacionamento 'Include' para reutilização de comportamento comum.",
      "Todos os relacionamentos entre casos de uso são bidirecionais.",
      "Generalização para agrupar casos de uso semelhantes sob um caso de uso mais genérico."
    ],
    correct: [0, 1, 3]
  },
  {
    id: 115,
    type: "multi",
    text: "Sobre a relação entre atores e casos de uso, assinale as afirmativas corretas:",
    options: [
      "Todos os atores são humanos que interagem com o sistema.",
      "Um caso de uso pode ter múltiplos atores associados a ele.",
      "Um ator pode representar um sistema externo que interage com o sistema modelado.",
      "Um ator representa um papel externo ao sistema, como um usuário ou outro sistema."
    ],
    correct: [1, 2, 3]
  },
  {
    id: 116,
    type: "multi",
    text: "Sobre os diferentes tipos de relacionamento entre casos de uso, marque a(s) alternativa(s) correta(s):",
    options: [
      "O relacionamento de generalização entre casos de uso é representado por uma linha contínua com uma seta fechada, indicando que um caso de uso filho herda as características de um caso de uso pai.",
      "O relacionamento entre dois casos de uso sempre deve ser representado por linhas contínuas, independentemente do tipo de relação.",
      "O relacionamento 'include' representa um comportamento obrigatório e é representado por uma linha tracejada com seta aberta apontando para o caso de uso incluído.",
      "O relacionamento 'extend' representa um comportamento opcional, sendo representado por uma linha tracejada com seta aberta apontando para o caso de uso base."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 117,
    type: "multi",
    text: "Quais são algumas técnicas comuns para representar requisitos?",
    options: [
      "Documentação exclusivamente textual.",
      "Prototipagem e Storyboards.",
      "Modelagem de domínio.",
      "Diagramas UML e SysML."
    ],
    correct: [1, 2, 3]
  },
  {
    id: 118,
    type: "multi",
    text: "Como a priorização eficaz do backlog impacta o sucesso do produto?",
    options: [
      "Evita mudanças no escopo do projeto, garantindo que todas as funcionalidades sejam entregues conforme planejado.",
      "Torna desnecessária a revisão contínua do backlog, pois a prioridade é fixa.",
      "Garante a entrega de funcionalidades com maior valor para os usuários e negócio.",
      "Ajuda a manter o foco no que realmente é necessário, reduzindo desperdício."
    ],
    correct: [2, 3]
  },
  {
    id: 119,
    type: "multi",
    text: "Quais das opções a seguir representam tipos de atores em um diagrama de casos de uso?",
    options: [
      "Classes do sistema.",
      "Usuários humanos.",
      "Dispositivos de hardware.",
      "Sistemas externos."
    ],
    correct: [1, 2, 3]
  },
  {
    id: 120,
    type: "multi",
    text: "Como o Mapa de Histórias se alinha ao Manifesto Ágil?",
    options: [
      "Facilita a colaboração entre cliente e equipe, ao invés de depender apenas de contratos rígidos.",
      "Ajuda a equipe a responder rapidamente a mudanças ao invés de seguir um plano fixo.",
      "Mantém o foco na documentação extensa para garantir a rastreabilidade dos requisitos.",
      "Elimina a necessidade de planejamento contínuo, pois o backlog já está definido."
    ],
    correct: [0, 1]
  },
  {
    id: 121,
    type: "multi",
    text: "Quais são diferenças entre Casos de Uso e User Stories?",
    options: [
      "User Stories exigem sempre uma descrição detalhada dos fluxos de interação.",
      "Casos de Uso e User Stories são equivalentes e podem ser usados de maneira intercambiável.",
      "User Stories enfatizam valor para o usuário, enquanto Casos de Uso modelam fluxos completos de interação.",
      "Casos de Uso são mais detalhados, enquanto User Stories são mais concisas e ágeis."
    ],
    correct: [2, 3]
  },
  {
    id: 122,
    type: "multi",
    text: "Quais são elementos fundamentais para a especificação de um caso de uso?",
    options: [
      "Fluxo principal e fluxos alternativos.",
      "Definição de pré-condições e pós-condições.",
      "Nome e breve descrição.",
      "Código-fonte da implementação correspondente."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 123,
    type: "multi",
    text: "Como as personas contribuem para a escrita de histórias de usuário eficazes?",
    options: [
      "Facilitam a priorização de funcionalidades com base nas necessidades dos usuários.",
      "Contribuem para a criação de histórias mais realistas e alinhadas com a experiência do usuário.",
      "Permitem definir melhor os objetivos e motivações dos usuários.",
      "Eliminam a necessidade de discussões com stakeholders durante a definição do backlog."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 124,
    type: "multi",
    text: "Quais elementos compõem um Diagrama de Casos de Uso?",
    options: [
      "Casos de uso.",
      "Regras de negócio detalhadas.",
      "Atores.",
      "Relacionamentos entre atores e casos de uso."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 125,
    type: "multi",
    text: "Como o USM auxilia na organização e atualização dos requisitos dentro da Engenharia de Requisitos?",
    options: [
      "A estrutura sequencial do USM elimina a necessidade de refinamento do backlog, pois os requisitos são definidos uma única vez.",
      "O USM facilita a visualização das histórias de usuário em relação ao fluxo de uso do sistema, melhorando a compreensão dos requisitos.",
      "O USM ajuda a estruturar incrementos de entrega, conectando requisitos às versões do produto e ao roadmap.",
      "O USM permite que as histórias de usuário sejam priorizadas com base na jornada do usuário e no valor para o negócio."
    ],
    correct: [1, 2, 3]
  },
  {
    id: 126,
    type: "multi",
    text: "Sobre a representação de atores em um diagrama de casos de uso:",
    options: [
      "Um ator abstrato pode representar a parte comum de múltiplos atores concretos.",
      "Um ator pode interagir com múltiplos casos de uso.",
      "Atores podem ser humanos, dispositivos ou sistemas externos.",
      "Cada ator pode ter apenas um único caso de uso associado."
    ],
    correct: [0, 1, 2]
  },

  // ===== Questões próprias - Capítulo 10 (Representação) =====
  {
    id: 127,
    type: "multi",
    text: "Sobre o propósito de representar requisitos (Capítulo 10), marque as assertivas corretas:",
    options: [
      "A representação reduz a distância entre o que se entende e o que se comunica.",
      "Elimina completamente a necessidade de validação com stakeholders.",
      "Ao tentar estruturar graficamente um comportamento, lacunas conceituais tornam-se visíveis.",
      "Permite analisar, discutir e validar requisitos de modo coletivo."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 128,
    type: "multi",
    text: "Segundo o livro, em quais tipos as representações de requisitos podem ser classificadas?",
    options: [
      "Informais",
      "Semiformais",
      "Subjetivas",
      "Formais"
    ],
    correct: [0, 1, 3]
  },
  {
    id: 129,
    type: "multi",
    text: "Sobre as representações sistêmicas (contextuais), marque as assertivas corretas:",
    options: [
      "Rich Pictures combinam ícones, metáforas e anotações curtas para retratar o sistema e seu entorno.",
      "O Diagrama de Contexto representa o sistema como uma entidade central ('caixa preta') cercada por atores e sistemas externos.",
      "O Mapa de Stakeholders categoriza atores conforme sua influência e interesse.",
      "O Modelo de Fronteira é útil apenas para sistemas de pequeno porte e ambientes simples."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 130,
    type: "multi",
    text: "Sobre o uso de sketches na Engenharia de Requisitos:",
    options: [
      "São esboços visuais simples para iterar e descartar facilmente alternativas.",
      "Devem ser sempre de alta fidelidade para impressionar os stakeholders.",
      "Quanto mais rústico o desenho, mais seguro o participante se sente para sugerir mudanças.",
      "Servem para tornar o produto real o suficiente para provocar reação dos stakeholders."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 131,
    type: "multi",
    text: "Sobre storyboards na Engenharia de Requisitos:",
    options: [
      "São uma narrativa visual estruturada composta por uma sequência de quadros.",
      "Cada quadro representa um momento da jornada (antes, durante e depois do uso).",
      "Devem conter o máximo de quadros possível para serem exaustivos.",
      "Combinam elementos visuais com narrativa textual, criando empatia."
    ],
    correct: [0, 1, 3]
  },
  {
    id: 132,
    type: "multi",
    text: "Sobre Mockups e Protótipos de baixa fidelidade:",
    options: [
      "Mockups são representações visuais estáticas que mostram a aparência e o layout.",
      "Protótipos de baixa fidelidade permitem explorar fluxos de interação.",
      "Mockups são sempre superiores a protótipos para validar comportamento dinâmico.",
      "Protótipos de baixa fidelidade são considerados throwaway prototypes - artefatos descartáveis."
    ],
    correct: [0, 1, 3]
  },
  {
    id: 133,
    type: "multi",
    text: "Sobre os mapas usados como representações cognitivas (conceituais/colaborativas):",
    options: [
      "Mapas de Afinidades consolidam resultados de oficinas agrupando ideias por similaridade temática.",
      "Mapas Mentais são representações radiais em torno de um conceito central.",
      "Mapas Conceituais usam ligações rotuladas para representar proposições.",
      "Esses mapas substituem completamente as representações semiformais e formais."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 134,
    type: "multi",
    text: "Sobre as notações comuns em representações semiformais:",
    options: [
      "UML é amplamente usada para representar comportamento e estrutura do sistema.",
      "BPMN é específica para modelagem de processos de negócio.",
      "SysML é uma extensão da UML voltada para sistemas complexos e multidisciplinares.",
      "DFD não pode ser usada na Engenharia de Requisitos."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 135,
    type: "multi",
    text: "Sobre o uso de BPMN na Engenharia de Requisitos:",
    options: [
      "É eficaz para representar interações entre áreas, papéis e sistemas.",
      "Sua aplicação é valiosa para entender o contexto organizacional e dependências entre atividades.",
      "Deve sempre representar componentes técnicos detalhados como classes e algoritmos.",
      "Conecta requisitos de negócio e requisitos de sistema de forma coerente."
    ],
    correct: [0, 1, 3]
  },
  {
    id: 136,
    type: "multi",
    text: "Sobre os Diagramas de Atividades (UML) usados na ER:",
    options: [
      "Expressam o fluxo de ações e decisões que ocorrem em um processo ou requisito funcional.",
      "Permitem visualizar regras de negócio, exceções e dependências.",
      "São usados exclusivamente para representar a estrutura interna de classes do sistema.",
      "Suas swimlanes ajudam a distinguir papéis e responsabilidades."
    ],
    correct: [0, 1, 3]
  },
  {
    id: 137,
    type: "multi",
    text: "Sobre quando utilizar representações formais:",
    options: [
      "A aplicação deve ser seletiva, orientada a risco e à criticidade do requisito.",
      "Devem ser aplicadas em todos os requisitos do sistema, independentemente do risco.",
      "São adequadas em requisitos com complexidade lógica significativa ou propensão a interpretação divergente.",
      "São especialmente úteis em sistemas críticos onde testes isolados são insuficientes."
    ],
    correct: [0, 2, 3]
  },
  {
    id: 138,
    type: "multi",
    text: "Sobre as famílias de técnicas formais de representação:",
    options: [
      "Lógicas e restrições formais (invariantes e contratos).",
      "Métodos formais baseados em modelos (Z, VDM, B).",
      "Modelos de comportamento, concorrência e tempo (máquinas de estados, lógica temporal).",
      "Apenas notações gráficas como UML e BPMN."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 139,
    type: "multi",
    text: "Sobre invariantes e contratos (Design by Contract) em representações formais:",
    options: [
      "Um invariante é uma regra que deve ser verdadeira sempre, em qualquer estado válido do sistema.",
      "Contratos descrevem uma operação por meio de pré-condição e pós-condição.",
      "Contratos prescrevem como implementar a operação internamente.",
      "Invariantes protegem a consistência global; contratos protegem a correção local das operações."
    ],
    correct: [0, 1, 3]
  },
  {
    id: 140,
    type: "multi",
    text: "Sobre os riscos de uso inadequado de representações formais:",
    options: [
      "Overformalização: formalizar áreas de baixo risco, gerando custo sem ganho proporcional.",
      "Isolamento técnico: criar artefato paralelo desconectado da base de requisitos.",
      "Garantia absoluta de eliminar todos os problemas de comunicação do projeto.",
      "Ruptura com stakeholders quando o rigor substitui a comunicação."
    ],
    correct: [0, 1, 3]
  },
  {
    id: 141,
    type: "multi",
    text: "Sobre as fronteiras entre ER, Design e Arquitetura segundo o SWEBOK v4.0:",
    options: [
      "Software Requirements foca em definir o que o sistema deve fazer, sob quais restrições e com que qualidade.",
      "Software Design detalha como cada parte do sistema atenderá aos requisitos definidos.",
      "Software Architecture estabelece decisões estruturais de alto nível e relações entre componentes.",
      "Os três domínios usam exatamente as mesmas representações, sem distinção de propósito."
    ],
    correct: [0, 1, 2]
  },
  {
    id: 142,
    type: "match",
    text: "Associe cada foco de representação ao seu propósito principal:",
    pairs: [
      { left: "Contextual", correctRight: "Define o escopo do sistema e suas interações com o ambiente" },
      { left: "Comportamental", correctRight: "Descreve ações, eventos e respostas observáveis do sistema" },
      { left: "Informacional", correctRight: "Representa conceitos, entidades e relações do domínio" },
      { left: "Experiencial", correctRight: "Ilustra a jornada do usuário e interações percebidas" },
      { left: "Formal", correctRight: "Expressa requisitos de forma matemática ou lógica" }
    ]
  },
  {
    id: 143,
    type: "match",
    text: "Associe cada notação semiformal ao seu uso predominante:",
    pairs: [
      { left: "UML", correctRight: "Comportamento e estrutura do sistema" },
      { left: "BPMN", correctRight: "Modelagem de processos de negócio" },
      { left: "SysML", correctRight: "Sistemas complexos e multidisciplinares" },
      { left: "DFD", correctRight: "Trocas e transformações de dados" }
    ]
  }
];
