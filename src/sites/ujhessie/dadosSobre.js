// Conteúdo da página "Sobre mim" (/sobre) do Ujhessie.
// Edite aqui os textos, ferramentas, experiências e cursos — a página lê tudo deste arquivo.

// O botão "Baixar currículo" aponta para este caminho.
// Salve o PDF em public/curriculo-jesse-rodrigues.pdf para o download funcionar.
export const CURRICULO_PDF = "/curriculo-jesse-rodrigues.pdf";
export const CURRICULO_NOME = "curriculo-jesse-rodrigues.pdf";

export const WHATSAPP_UJHESSIE = "https://wa.me/5598988740103";

// Destaques curtos exibidos na seção simplificada da Home
export const destaquesSobre = [
    "200+ projetos entregues",
    "Freelancer desde 2022",
    "Tecnologia · Design · Gestão",
];

// Frases da seção "Quem sou" na página /sobre
export const paragrafosQuemSou = [
    "Sou um profissional versátil, com experiência em rotinas administrativas, organização de processos, suporte operacional e atendimento, aliado a conhecimentos em tecnologia, desenvolvimento e design.",
    "Tenho facilidade para organizar fluxos, solucionar problemas, lidar com múltiplas demandas e utilizar ferramentas digitais para melhorar processos e resultados. Desde 2022, atuo como freelancer e já desenvolvi mais de 200 projetos — de sites e sistemas a lojas virtuais e peças de design.",
    "Busco oportunidades em que possa contribuir com minhas diferentes habilidades, continuar aprendendo e assumir novos desafios.",
];

// Links de contato da página /sobre
export const contatosSobre = [
    {
        rotulo: "WhatsApp",
        valor: "(98) 98874-0103",
        href: WHATSAPP_UJHESSIE,
        icone: "whatsapp",
        externo: true,
    },
    {
        rotulo: "E-mail",
        valor: "juniorrodrigues4502@gmail.com",
        href: "mailto:juniorrodrigues4502@gmail.com",
        icone: "email",
    },
    {
        rotulo: "LinkedIn",
        valor: "in/jesserodrigues4502",
        href: "https://www.linkedin.com/in/jesserodrigues4502",
        icone: "linkedin",
        externo: true,
    },
    {
        rotulo: "Portfólio",
        valor: "ujhessie.vercel.app",
        href: "https://ujhessie.vercel.app",
        icone: "portfolio",
        externo: true,
    },
];

// Ferramentas, tecnologias e habilidades — agrupadas por área (pílulas na página)
export const gruposFerramentas = [
    {
        titulo: "Desenvolvimento",
        descricao: "Sites, sistemas, automações e integrações.",
        icone: "codigo",
        itens: [
            "React",
            "JavaScript",
            "Node.js",
            "Python",
            "PHP",
            "HTML",
            "CSS",
            "WordPress",
            "APIs",
            "Bancos de dados",
            "Automações",
            "Inteligência Artificial",
        ],
    },
    {
        titulo: "Design",
        descricao: "Interfaces, identidade visual e materiais gráficos.",
        icone: "design",
        itens: [
            "Photoshop",
            "Canva",
            "Figma",
            "Web Design",
            "Identidade visual",
            "Materiais gráficos",
        ],
    },
    {
        titulo: "Produtividade e gestão",
        descricao: "Ferramentas do dia a dia e organização de processos.",
        icone: "gestao",
        itens: [
            "Excel",
            "Pacote Office",
            "Gestão de projetos",
            "Organização de processos",
            "Controle de atividades",
            "Atendimento",
            "Vendas",
            "Suporte operacional",
        ],
    },
];

// Experiência profissional (da mais recente para a mais antiga)
export const experiencias = [
    {
        periodo: "2022 – Atual",
        atual: true,
        cargo: "Desenvolvedor · Web Designer · Designer",
        empresa: "Freelancer",
        descricao:
            "Atuação no desenvolvimento de sites, sistemas, lojas virtuais e soluções digitais personalizadas, além de projetos de design e identidade visual. Mais de 200 projetos desenvolvidos, utilizando tecnologias, automações e Inteligência Artificial para criar soluções e otimizar processos.",
    },
    {
        periodo: "2024 – 2025",
        cargo: "Auxiliar de Oficina · Assistente de Garantia · Auxiliar Administrativo",
        empresa: "Duvel Distribuidoras de Peças e Veículos",
        descricao:
            "Atuação na organização do fluxo de trabalho, distribuição de tarefas e acompanhamento de ordens de serviço. Suporte ao chefe de oficina e ao gerente de serviços, além de atuação em processos de garantia, documentação, planilhas e controles administrativos.",
    },
    {
        periodo: "2021",
        cargo: "Atendente · Auxiliar Administrativo · Vendedor",
        empresa: "Estilo Lanches",
        descricao:
            "Atuação com atendimento ao cliente, vendas, operação de caixa e rotinas administrativas. Responsável também por controle de estoque, reposição de produtos, pagamentos e organização operacional, atuando em diferentes demandas do estabelecimento.",
    },
];

// Formação acadêmica
export const formacao = {
    curso: "Licenciatura em Física",
    instituicao: "Universidade Federal do Maranhão (UFMA)",
    situacao: "Ensino superior incompleto",
};

// Cursos e capacitações
export const cursos = [
    {
        titulo: "Formação multidisciplinar",
        descricao: "",
    },
    {
        titulo: "Gestão eficaz de projetos e equipes",
        descricao: "Santander",
    },
    {
        titulo: "Formação Full Stack",
        descricao:
            "Front-end e Back-end, Bancos de Dados, SaaS, WordPress e outros.",
    },
];

// Idioma
export const idioma = {
    nome: "Inglês",
    nivel: "Intermediário",
};
