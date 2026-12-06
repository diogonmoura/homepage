// All site copy, EN and PT. Edit text here; pages read from this file.
// Rules: employer names only in biography, never tied to outcomes.
// Family only in general terms. No client data for builds.

export type Lang = 'en' | 'pt';

export const LINKEDIN = 'https://www.linkedin.com/in/diogonmoura';
export const EMAIL = 'contact@diogonmoura.com';

// Route map: page key -> path per language. The language switch uses this
// to land on the same page in the other language.
export const routes = {
  home: { en: '/', pt: '/pt/' },
  work: { en: '/work/', pt: '/pt/trabalho/' },
  builds: { en: '/builds/', pt: '/pt/construo/' },
  notebook: { en: '/notebook/', pt: '/pt/caderno/' },
  about: { en: '/about/', pt: '/pt/sobre/' },
  legal: { en: '/legal/', pt: '/pt/aviso-legal/' },
  privacy: { en: '/privacy/', pt: '/pt/privacidade/' },
} as const;
export type PageKey = keyof typeof routes;

export const ui = {
  en: {
    nav: { work: 'Work', builds: 'Builds', notebook: 'Notebook', about: 'About' },
    otherLang: 'PT',
    otherLangLabel: 'Ler em português',
    themeLabel: 'Switch between light and dark',
    linkedin: 'LinkedIn',
    messageMe: 'Message me on LinkedIn',
    skip: 'Skip to content',
    footer: { legal: 'Legal', privacy: 'Privacy', place: 'Porto' },
  },
  pt: {
    nav: { work: 'Trabalho', builds: 'Construo', notebook: 'Caderno', about: 'Sobre' },
    otherLang: 'EN',
    otherLangLabel: 'Read in English',
    themeLabel: 'Alternar entre claro e escuro',
    linkedin: 'LinkedIn',
    messageMe: 'Fala comigo no LinkedIn',
    skip: 'Saltar para o conteúdo',
    footer: { legal: 'Aviso legal', privacy: 'Privacidade', place: 'Porto' },
  },
};

export const meta = {
  home: {
    en: { title: 'Diogo N. Moura', description: 'Head of Corporate Strategy & Growth at Mercedes-Benz.io. Engineer by training, based in Porto. I turn messy problems and ideas into decisions, and at night into tools.' },
    pt: { title: 'Diogo N. Moura', description: 'Head of Corporate Strategy & Growth na Mercedes-Benz.io. Engenheiro de formação, no Porto. Transformo problemas e ideias confusas em decisões e, à noite, em ferramentas.' },
  },
  work: {
    en: { title: 'Work · Diogo N. Moura', description: 'Twelve years between engineering, consulting and corporate strategy.' },
    pt: { title: 'Trabalho · Diogo N. Moura', description: 'Doze anos entre engenharia, consultoria e estratégia corporativa.' },
  },
  builds: {
    en: { title: 'Builds · Diogo N. Moura', description: 'Small tools I build in the evenings, mostly with AI, to understand how things work.' },
    pt: { title: 'Construo · Diogo N. Moura', description: 'Pequenas ferramentas que construo à noite, quase sempre com IA, para perceber como as coisas funcionam.' },
  },
  notebook: {
    en: { title: 'Notebook · Diogo N. Moura', description: 'Notes on what I am learning and reading.' },
    pt: { title: 'Caderno · Diogo N. Moura', description: 'Notas sobre o que estou a aprender e a ler.' },
  },
  about: {
    en: { title: 'About · Diogo N. Moura', description: 'Engineer from Porto who ended up in strategy.' },
    pt: { title: 'Sobre · Diogo N. Moura', description: 'Engenheiro do Porto que acabou em estratégia.' },
  },
  legal: {
    en: { title: 'Legal notice · Diogo N. Moura', description: 'Publisher identification for diogonmoura.com.' },
    pt: { title: 'Aviso legal · Diogo N. Moura', description: 'Identificação do editor de diogonmoura.com.' },
  },
  privacy: {
    en: { title: 'Privacy · Diogo N. Moura', description: 'What this website collects about you: nothing.' },
    pt: { title: 'Privacidade · Diogo N. Moura', description: 'O que este sítio recolhe sobre si: nada.' },
  },
};

export const home = {
  en: {
    h1: 'I turn messy problems and ideas into decisions. At night, into tools.',
    lede: 'Head of Corporate Strategy & Growth at Mercedes-Benz.io. Engineer by training. Based in Porto.',
    hint: 'Tap a line to see more.',
    now: 'Now',
    updated: 'Updated 1 December 2026',
    doors: [
      { key: 'work', title: 'What I did', text: 'Twelve years of strategy, consulting and operations' },
      { key: 'builds', title: 'What I build', text: 'Tools I make to learn how things work and to automate the boring tasks' },
      { key: 'notebook', title: 'What I learn', text: 'Notes on what I read and study' },
    ],
    recent: 'Recently built',
    allBuilds: 'All builds',
    close: 'Happy to talk strategy, AI, operations, technology, motorbikes, music and finance.',
  },
  pt: {
    h1: 'Transformo problemas e ideias confusas em decisões. À noite, em ferramentas.',
    lede: 'Head of Corporate Strategy & Growth na Mercedes-Benz.io. Engenheiro de formação. Vivo no Porto.',
    hint: 'Toca numa linha para ver mais.',
    now: 'Agora',
    updated: 'Atualizado a 1 de dezembro de 2026',
    doors: [
      { key: 'work', title: 'O que fiz', text: 'Doze anos de estratégia, consultoria e operações' },
      { key: 'builds', title: 'O que construo', text: 'Ferramentas que faço para perceber como as coisas funcionam e automatizar as tarefas aborrecidas' },
      { key: 'notebook', title: 'O que aprendo', text: 'Notas sobre o que leio e estudo' },
    ],
    recent: 'Construído recentemente',
    allBuilds: 'Ver tudo',
    close: 'Gosto de conversar sobre estratégia, IA, operações, tecnologia, motas, música e finanças.',
  },
};

export const now = {
  en: [
    { k: 'Working on', v: 'AI adoption at Mercedes-Benz.io', d: 'Turning AI pilots into everyday tools.' },
    { k: 'Building', v: 'Homelab and personal agent', d: 'My own assistant, running on a small server at home.' },
    { k: 'Learning', v: 'How strong product teams work', d: 'Discovery, the four risks, outcomes over features.' },
    { k: 'Reading', v: 'Inspired, by Marty Cagan', d: 'A classic on how good product teams work.' },
  ],
  pt: [
    { k: 'A trabalhar em', v: 'Adoção de IA na Mercedes-Benz.io', d: 'Transformar pilotos de IA em ferramentas do dia a dia.' },
    { k: 'A construir', v: 'Homelab e agente pessoal', d: 'O meu próprio assistente, a correr num pequeno servidor em casa.' },
    { k: 'A aprender', v: 'Como trabalham as boas equipas de produto', d: 'Discovery, os quatro riscos, resultados em vez de features.' },
    { k: 'A ler', v: 'Inspired, de Marty Cagan', d: 'Um clássico sobre como trabalham as boas equipas de produto.' },
  ],
};

export const work = {
  en: {
    h1: 'Twelve years between engineering, consulting and strategy.',
    lede: 'Consulting at Accenture and EY, then corporate strategy at Mercedes-Benz.io since 2021.',
    hint: 'Drag the year to travel through it.',
    year: 'Year',
    today: 'today',
    lanes: { edu: 'Education', work: 'Work' },
    between: 'Between chapters',
    studying: 'Studying engineering in Porto.',
    rolesTitle: 'Where I have worked',
    close: 'Happy to talk strategy, AI, operations, technology, motorbikes, music and finance.',
  },
  pt: {
    h1: 'Doze anos entre engenharia, consultoria e estratégia.',
    lede: 'Consultoria na Accenture e na EY e, desde 2021, estratégia corporativa na Mercedes-Benz.io.',
    hint: 'Arrasta o ano para viajar no tempo.',
    year: 'Ano',
    today: 'hoje',
    lanes: { edu: 'Formação', work: 'Trabalho' },
    between: 'Entre capítulos',
    studying: 'A estudar engenharia no Porto.',
    rolesTitle: 'Onde trabalhei',
    close: 'Gosto de conversar sobre estratégia, IA, operações, tecnologia, motas, música e finanças.',
  },
};

// Timeline for the scrubber. Years are [start, end).
export const lanes = {
  edu: [
    { from: 2009, to: 2014.84, en: 'Mechanical Engineering, FEUP', pt: 'Engenharia Mecânica, FEUP' },
    { from: 2018, to: 2019, en: 'Applied Management, NOVA SBE', pt: 'Gestão Aplicada, NOVA SBE' },
    { from: 2022, to: 2023, en: 'Executive Presence, INSEAD', pt: 'Executive Presence, INSEAD' },
    { from: 2024, to: 2024.9, en: 'McKinsey Forward Program', pt: 'McKinsey Forward Program' },
  ],
  work: [
    { from: 2014.84, to: 2015.4, en: 'Sistavac', pt: 'Sistavac' },
    { from: 2015, to: 2017.8, en: 'Accenture', pt: 'Accenture' },
    { from: 2017.84, to: 2021, en: 'EY', pt: 'EY' },
    { from: 2021, to: 2026.99, en: 'Mercedes-Benz.io', pt: 'Mercedes-Benz.io' },
  ],
};

// Where I have worked, newest first. Kept short on purpose.
export const roles = [
  { from: 2021, to: 2026, org: 'Mercedes-Benz.io', when: { en: '2021 to now', pt: '2021 até hoje' }, role: { en: 'Head of Corporate Strategy and Growth', pt: 'Head of Corporate Strategy and Growth' }, en: 'Strategy, AI adoption and operations.', pt: 'Estratégia, adoção de IA e operações.' },
  { from: 2017, to: 2021, org: 'EY', when: { en: '2017 to 2021', pt: '2017 a 2021' }, role: { en: 'Senior Consultant', pt: 'Senior Consultant' }, en: 'Consulting in the energy sector, in Portugal, Angola and Mozambique.', pt: 'Consultoria no setor da energia, em Portugal, Angola e Moçambique.' },
  { from: 2015, to: 2017, org: 'Accenture', when: { en: '2015 to 2017', pt: '2015 a 2017' }, role: { en: 'Consultant', pt: 'Consultant' }, en: 'Consulting on HR technology projects, in Lisbon and Singapore.', pt: 'Consultoria em projetos de tecnologia de RH, em Lisboa e Singapura.' },
  { from: 2014, to: 2015, org: 'Sistavac', when: { en: '2014 to 2015', pt: '2014 a 2015' }, role: { en: 'Building automation engineer', pt: 'Engenheiro de automação de edifícios' }, en: '', pt: '' },
];

export const builds = {
  en: {
    h1: 'Things I build to understand how they work, and to automate the boring tasks.',
    lede: 'Small tools, these days mostly with AI, built in the evenings. Three of them up close.',
    hint: 'Type or use the arrow keys to explore.',
    placeholder: 'Search by name, problem or tech',
    all: 'All',
    none: 'No builds match. Try "AI" or "tracker".',
    status: 'Status',
    tech: 'Built with',
    areas: 'Areas',
    code: 'Code',
    site: 'Website',
    deep: 'Deep dive',
    deepTitle: 'Deep dives',
    problem: 'The problem',
    does: 'What it does',
    how: 'How it works',
    learned: 'What I learned',
    featured: 'Featured',
    more: 'Check my GitHub for more',
    others: 'Other smaller things I built along the way',
  },
  pt: {
    h1: 'Coisas que construo para perceber como funcionam e automatizar as tarefas aborrecidas.',
    lede: 'Pequenas ferramentas, (agora) quase sempre com IA, feitas à noite. Três delas em detalhe.',
    hint: 'Escreve ou usa as setas para explorar.',
    placeholder: 'Procura por nome, problema ou tecnologia',
    all: 'Tudo',
    none: 'Nada encontrado. Experimenta "IA" ou "tracker".',
    status: 'Estado',
    tech: 'Feito com',
    areas: 'Áreas',
    code: 'Código',
    deep: 'Em detalhe',
    deepTitle: 'Em detalhe',
    problem: 'O problema',
    does: 'O que faz',
    how: 'Como funciona',
    learned: 'O que aprendi',
    site: 'Site',
    featured: 'Em destaque',
    more: 'Vê mais no meu GitHub',
    others: 'Outras coisas mais pequenas que fui fazendo',
  },
};

export const statusLabel = {
  active: { en: 'Active', pt: 'Ativo' },
  paused: { en: 'Paused', pt: 'Em pausa' },
  finished: { en: 'Finished', pt: 'Terminado' },
};
export const tagLabel = {
  ai: { en: 'AI', pt: 'IA' },
  web: { en: 'Web', pt: 'Web' },
  data: { en: 'Data', pt: 'Dados' },
  infra: { en: 'Infra', pt: 'Infra' },
  mobile: { en: 'Mobile', pt: 'Mobile' },
};

// Order matters: first four appear in "Recently built" on the home page. Featured ones are picked below.
export const projects = [
  { status: 'active', tech: 'Self hosted, Claude', tags: ['ai', 'infra'], en: ['Homelab and personal agent', 'A small server at home running my own assistant and automations.'], pt: ['Homelab e agente pessoal', 'Um pequeno servidor em casa com o meu próprio assistente e automações.'] },
  { status: 'active', tech: 'Python, HTML', tags: ['ai', 'data'], en: ['Skill Flow', 'Maps AI agent skills across a software lifecycle, refreshed daily.'], pt: ['Skill Flow', 'Mapeia skills de agentes de IA ao longo do ciclo de vida do software, atualizado todos os dias.'] },
  { status: 'active', tech: 'Claude Code, Python, Typst', tags: ['ai'], url: 'https://github.com/diogonmoura/jobkit', en: ['jobkit', 'An open source Claude Code plugin for job searching: tailors a CV to each posting, renders it as a PDF and tracks applications.'], pt: ['jobkit', 'Um plugin open source de Claude Code para procurar emprego: adapta o CV a cada anúncio, gera o PDF e acompanha as candidaturas.'] },
  { status: 'active', tech: 'Flutter, REST API', tags: ['mobile', 'data'], url: 'https://allfi.app', en: ['allfi', 'A finance app for personal and shared expenses, for couples, home or trips: bill splitting, balances and monthly reports.'], pt: ['allfi', 'Uma app de finanças para despesas pessoais e partilhadas, a dois, em casa ou em viagem: divisão de contas, saldos e relatórios mensais.'] },
  { status: 'active', tech: 'React, TypeScript', tags: ['data', 'web'], en: ['Staffing planner', 'A forecasting tool that predicts which open roles will be filled late, and what that means for revenue.'], pt: ['Planeador de staffing', 'Uma ferramenta de previsão que antecipa que funções em aberto vão ser preenchidas tarde, e o que isso significa para a receita.'] },
  { status: 'active', tech: 'Supabase, Vercel', tags: ['web', 'data'], en: ['Studio coach', 'Progress tracking for a personal training studio.'], pt: ['Studio coach', 'Acompanhamento de progresso para um estúdio de treino personalizado.'] },
  { status: 'active', tech: 'Postgres, Vercel', tags: ['web', 'data'], en: ['House search tracker', 'A shared board to compare houses and decide together.'], pt: ['Tracker de procura de casa', 'Um quadro partilhado para comparar casas e decidir em conjunto.'] },
  { status: 'active', tech: 'Neon, Vercel', tags: ['web', 'data'], en: ['Meal planner', 'Plans the week of meals and the shopping list for a family.'], pt: ['Planeador de refeições', 'Planeia as refeições da semana e a lista de compras de uma família.'] },
  { status: 'active', tech: 'Playwright, TypeScript', tags: ['web'], en: ['Grocery agent', 'Turns the shopping list on my phone into a filled supermarket cart, ready for me to review. It never checks out on its own.'], pt: ['Agente de compras', 'Transforma a lista de compras do telemóvel num carrinho de supermercado preenchido, pronto para eu rever. Nunca finaliza a compra sozinho.'] },
  { status: 'active', tech: 'Claude Code', tags: ['ai'], url: 'https://github.com/diogonmoura/PublicOS', en: ['Personal OS', 'Captures my recurring work as AI skills, and promotes the ones that prove themselves to agents that run on their own.'], pt: ['Sistema operativo pessoal', 'Guarda o meu trabalho recorrente como skills de IA, e promove as que provam valor a agentes que correm sozinhos.'] },
  { status: 'finished', tech: 'React', tags: ['ai', 'web'], en: ['Claude mastery console', 'A gamified course I built for myself to learn Claude across Chat, Cowork and Code: modules, checks and small builds.'], pt: ['Claude mastery console', 'Um curso gamificado que fiz para mim, para aprender Claude no Chat, no Cowork e no Code: módulos, testes e pequenas construções.'] },
  { status: 'finished', tech: 'FastAPI, Next.js', tags: ['ai', 'web'], en: ['Geo scanner', 'Checked whether AI answer engines recommend a given brand.'], pt: ['Geo scanner', 'Verificava se os motores de resposta de IA recomendam uma marca.'] },
  { status: 'finished', tech: 'Flutter, Node.js', tags: ['mobile'], en: ['Oldo', 'A startup app for dog owners: see which dogs are out walking nearby, log walks and keep track of services. The startup has since stopped.'], pt: ['Oldo', 'Uma app de startup para donos de cães: ver que cães andam a passear por perto, registar passeios e acompanhar serviços. A startup entretanto parou.'] },
];

// Shown on the Builds page and the home page, in this order.
export const featured = ['Staffing planner', 'allfi', 'jobkit'];
export const GITHUB = 'https://github.com/diogonmoura';

// Longer write ups, keyed by the project's English name. Images use fictional data.
export const deepDives: Record<string, {
  images: { src: string; w: number; h: number; alt: { en: string; pt: string } }[];
  en: { problem: string; does: string[]; how: string; learned: string };
  pt: { problem: string; does: string[]; how: string; learned: string };
}> = {
  jobkit: {
    images: [
      { src: '/builds/jobkit-tracker.webp', w: 1150, h: 900, alt: { en: 'jobkit tracker with applications that need a follow up, response stats and a company watchlist, all with fictional data', pt: 'Tracker do jobkit com candidaturas a precisar de seguimento, estatísticas de resposta e lista de empresas, tudo com dados fictícios' } },
      { src: '/builds/jobkit-applications.webp', w: 1150, h: 900, alt: { en: 'jobkit applications table with status, last contact and dated events, with fictional data', pt: 'Tabela de candidaturas do jobkit com estado, último contacto e eventos datados, com dados fictícios' } },
    ],
    en: {
      problem: 'A job search means rewriting the CV for every posting and losing track of who replied.',
      does: ['Tailors the CV to each posting and renders it as a PDF.', 'Checks the CV the way an applicant tracking system reads it.', 'Keeps a plain log of applications and flags the ones that have gone quiet.', 'Watches company job boards for new openings.'],
      how: 'A Claude Code plugin in Python and Typst. Everything lives in local files you can edit by hand, with a small web UI that only runs on your own machine.',
      learned: 'For personal tools, a file you can edit by hand beats a database. It makes the tool easy to trust and easy to fix.',
    },
    pt: {
      problem: 'Procurar emprego obriga a reescrever o CV para cada anúncio e a perder o fio a quem respondeu.',
      does: ['Adapta o CV a cada anúncio e gera o PDF.', 'Verifica o CV como um sistema de recrutamento o lê.', 'Mantém um registo simples das candidaturas e assinala as que ficaram em silêncio.', 'Acompanha as páginas de emprego das empresas à procura de novas vagas.'],
      how: 'Um plugin de Claude Code em Python e Typst. Tudo vive em ficheiros locais que se editam à mão, com uma pequena interface web que só corre na tua máquina.',
      learned: 'Em ferramentas pessoais, um ficheiro editável à mão vale mais do que uma base de dados. Torna a ferramenta fácil de confiar e fácil de corrigir.',
    },
  },
  allfi: {
    images: [
      { src: '/builds/allfi-groups.webp', w: 535, h: 1120, alt: { en: 'allfi groups screen with a shared home group and its balance', pt: 'Ecrã de grupos da allfi com um grupo de casa partilhado e o respetivo saldo' } },
      { src: '/builds/allfi-activity.webp', w: 590, h: 975, alt: { en: 'allfi activity screen with expenses by category', pt: 'Ecrã de atividade da allfi com despesas por categoria' } },
    ],
    en: {
      problem: 'Shared expenses, at home, on trips or as a couple, always end in the same question: who owes whom?',
      does: ['Tracks expenses, income and investments, with statistics by category.', 'Creates groups to share costs, split equally or with custom amounts.', 'Shows the balance between people and settles debts.'],
      how: 'A Flutter app, with a public site at allfi.app.',
      learned: 'I started it before AI coding was a thing. An engineer built the app, and I learned Flutter to follow the work closely and discuss it in its own terms.',
    },
    pt: {
      problem: 'Despesas partilhadas, em casa, em viagem ou a dois, acabam sempre na mesma pergunta: quem deve a quem?',
      does: ['Regista despesas, rendimentos e investimentos, com estatísticas por categoria.', 'Cria grupos para dividir custos, por igual ou com valores à medida.', 'Mostra o saldo entre pessoas e liquida as dívidas.'],
      how: 'Uma app em Flutter, com site público em allfi.app.',
      learned: 'Comecei-a antes de programar com IA ser uma coisa. Um engenheiro desenvolveu a app, e eu aprendi Flutter para acompanhar o trabalho de perto e discuti-lo nos seus próprios termos.',
    },
  },
  'Staffing planner': {
    images: [],
    en: {
      problem: 'Open roles lived in tickets, and timing was a gut call. Nobody could tell early which roles would be filled late, or how much planned revenue that put at risk.',
      does: [
        'Gives every open role a status (on time, at risk, overdue) with a one line reason.',
        'Predicts when each role will be filled, from how long similar roles actually took. When the history is too thin, it says so instead of guessing.',
        'Finds internal people who are free in time, and ranks who could be moved at the lowest cost to the portfolio.',
        'Counts open roles as planned revenue, so a late hire shows up as revenue that slips.',
      ],
      how: 'React and TypeScript, on top of a resource planning tool. All the rules are pure functions covered by tests. Each user connects their own issue tracker, and the imported data stays in their browser.',
      learned: 'A status with a one line reason earned more trust than a score. Saying "not enough history" beat a confident guess. And staffing decisions get prioritised once they are expressed in revenue, not just dates.',
    },
    pt: {
      problem: 'As funções em aberto viviam em tickets, e o timing era decidido a olho. Ninguém conseguia ver cedo que funções iam ser preenchidas tarde, nem quanta receita planeada ficava em risco.',
      does: [
        'Dá a cada função em aberto um estado (a tempo, em risco, atrasada) com uma razão numa linha.',
        'Prevê quando cada função vai ser preenchida, a partir do tempo que funções semelhantes realmente demoraram. Quando o histórico é curto, diz isso em vez de adivinhar.',
        'Encontra pessoas internas livres a tempo, e prioriza quem poderia ser movido com menor custo para o portefólio.',
        'Conta as funções em aberto como receita planeada, por isso uma contratação tardia aparece como receita que derrapa.',
      ],
      how: 'React e TypeScript, sobre uma ferramenta de planeamento de recursos. Todas as regras são funções puras cobertas por testes. Cada utilizador liga o seu próprio issue tracker, e os dados importados ficam no browser.',
      learned: 'Um estado com uma razão numa linha ganhou mais confiança do que uma pontuação. Dizer "não há histórico suficiente" foi melhor do que um palpite confiante. E as decisões de staffing passam a ser prioridade quando são expressas em receita, não só em datas.',
    },
  },
};

export const notebook = {
  en: { h1: 'Notebook', lede: 'What I am learning and reading, when there is something worth writing down. Short notes, not essays.' },
  pt: { h1: 'Caderno', lede: 'O que estou a aprender e a ler, quando há alguma coisa que valha a pena registar. Notas curtas, não ensaios.' },
};

export const entryType = { learning: { en: 'Learning', pt: 'A aprender' }, reading: { en: 'Reading', pt: 'A ler' } };

export const months = [
  {
    en: 'December 2026', pt: 'Dezembro de 2026',
    entries: [
      { type: 'reading', en: ['Inspired, by Marty Cagan', 'How the best product companies build products customers love.'], pt: ['Inspired, de Marty Cagan', 'Como as melhores empresas de produto constroem produtos de que os clientes gostam.'] },
      { type: 'learning', en: ['How strong product teams work', 'Discovery before delivery, the four risks, and outcomes over features.'], pt: ['Como trabalham as boas equipas de produto', 'Discovery antes de delivery, os quatro riscos, e resultados em vez de features.'] },
    ],
  },
];

export const about = {
  en: {
    h1: 'Engineer who ended up in strategy.',
    body: [
      'After six months as a building automation engineer at Sistavac, I moved into consulting, first at Accenture and then at EY. Since 2021 I have been at Mercedes-Benz.io, where I am Head of Corporate Strategy & Growth.',
      'The work tends to follow the same pattern. A problem nobody has framed properly, and busy people who have to decide without the right information.',
      'Outside work I build things, mostly digital. My homelab has been running for eight years and these days it is mostly where I try out new tools. I live in Porto with my family.',
    ],
    photo: 'Diogo N. Moura, smiling, in a light overshirt in front of a wooden wall',
    cols: [
      { h: 'How I think', l: ['Useful AI changes a decision, cuts cost or fits an existing workflow.', 'A decision beats a 60 slide deck.', 'The boring details decide whether a rollout lands.', 'I connect ideas quickly; the systems I build help me finish them.'] },
      { h: 'Education', l: ['Integrated Master, Mechanical Engineering, FEUP', 'Post graduation, Applied Management, NOVA SBE, with distinction', 'Executive Presence and Influence, INSEAD', 'McKinsey Forward Program', 'Claude certifications (Anthropic), Certified SAFe Agilist'] },
      { h: 'Languages', l: ['Portuguese, native', 'English, full proficiency', 'Spanish, basic'] },
    ],
    close: 'Say hello.',
  },
  pt: {
    h1: 'Engenheiro que acabou em estratégia.',
    body: [
      'Depois de seis meses como engenheiro de automação de edifícios na Sistavac, passei para consultoria, primeiro na Accenture e depois na EY. Desde 2021 estou na Mercedes-Benz.io, onde sou Head of Corporate Strategy & Growth.',
      'O trabalho costuma ter o mesmo formato. Um problema que ninguém enquadrou bem, pessoas ocupadas que têm de decidir mas não têm a informação correta.',
      'Fora do trabalho, construo coisas essencialmente digitais. Tenho um homelab a correr há oito anos e hoje serve sobretudo para experimentar ferramentas novas. Vivo no Porto com a minha família.',
    ],
    photo: 'Diogo N. Moura, a sorrir, de sobrecamisa clara em frente a uma parede de madeira',
    cols: [
      { h: 'Como penso', l: ['IA útil muda uma decisão, reduz custos ou encaixa num processo que já existe.', 'Uma decisão vale mais do que um deck de 60 slides.', 'São os detalhes aborrecidos que decidem se uma implementação resulta.', 'Ligo ideias depressa; os sistemas que construo ajudam-me a acabá-las.'] },
      { h: 'Formação', l: ['Mestrado Integrado em Engenharia Mecânica, FEUP', 'Pós-graduação em Gestão Aplicada, NOVA SBE, com distinção', 'Executive Presence and Influence, INSEAD', 'McKinsey Forward Program', 'Certificações Claude (Anthropic), SAFe Agilist'] },
      { h: 'Línguas', l: ['Português, nativo', 'Inglês, fluente', 'Espanhol, básico'] },
    ],
    close: 'Diz olá.',
  },
};
