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
    en: { title: 'Work · Diogo N. Moura', description: 'Twelve years across consulting and corporate leadership: AI strategy, programme recovery, cost transformation and scaling.' },
    pt: { title: 'Trabalho · Diogo N. Moura', description: 'Doze anos entre consultoria e liderança em empresa: estratégia de IA, recuperação de programas, transformação de custos e crescimento.' },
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
    { k: 'Working on', v: 'AI adoption at Mercedes-Benz.io', d: 'Turning AI pilots into everyday tools, and shaping new business models now that AI compresses the effort it takes to produce work.' },
    { k: 'Building', v: 'Homelab and personal agent', d: 'My own assistant, running on a small server at home.' },
    { k: 'Learning', v: 'How strong product teams work', d: 'Discovery, the four risks, outcomes over features.' },
    { k: 'Reading', v: 'Inspired, by Marty Cagan', d: 'A classic on how good product teams work.' },
  ],
  pt: [
    { k: 'A trabalhar em', v: 'Adoção de IA na Mercedes-Benz.io', d: 'Transformar pilotos de IA em ferramentas do dia a dia, e desenhar novos modelos de negócio agora que a IA comprime o esforço de produzir.' },
    { k: 'A construir', v: 'Homelab e agente pessoal', d: 'O meu próprio assistente, a correr num pequeno servidor em casa.' },
    { k: 'A aprender', v: 'Como trabalham as boas equipas de produto', d: 'Discovery, os quatro riscos, resultados em vez de features.' },
    { k: 'A ler', v: 'Inspired, de Marty Cagan', d: 'Um clássico sobre como trabalham as boas equipas de produto.' },
  ],
};

export const work = {
  en: {
    h1: 'Twelve years in the rooms where decisions get made.',
    lede: 'Six years in consulting at Accenture and EY, and since 2021 corporate strategy at Mercedes-Benz.io, where I lead a team of seven across Portugal and Germany.',
    hint: 'Drag the year to travel through it.',
    year: 'Year',
    today: 'today',
    lanes: { edu: 'Education', work: 'Work' },
    between: 'Between chapters',
    studying: 'Studying engineering in Porto.',
    stats: [
      { b: '55%', s: 'cut in annual costs' },
      { b: '4 → 50+', s: 'people in year one of a second Portugal office' },
      { b: '3,000+', s: 'employees reached by change programmes' },
      { b: '25+', s: 'countries in a technology roll-out' },
    ],
    chaptersTitle: 'Chapters',
    close: 'Happy to talk strategy, AI, operations, technology, motorbikes, music and finance.',
  },
  pt: {
    h1: 'Doze anos nas salas onde se tomam decisões.',
    lede: 'Seis anos em consultoria na Accenture e na EY e, desde 2021, estratégia corporativa na Mercedes-Benz.io, onde lidero uma equipa de sete entre Portugal e a Alemanha.',
    hint: 'Arrasta o ano para viajar no tempo.',
    year: 'Ano',
    today: 'hoje',
    lanes: { edu: 'Formação', work: 'Trabalho' },
    between: 'Entre capítulos',
    studying: 'A estudar engenharia no Porto.',
    stats: [
      { b: '55%', s: 'de redução nos custos anuais' },
      { b: '4 → 50+', s: 'pessoas no primeiro ano de um segundo escritório em Portugal' },
      { b: '3.000+', s: 'colaboradores abrangidos por programas de mudança' },
      { b: '25+', s: 'países na implementação de tecnologia' },
    ],
    chaptersTitle: 'Capítulos',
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

export const chapters = [
  {
    en: { h: 'Corporate leadership', w: '2021 to now' },
    pt: { h: 'Liderança em empresa', w: '2021 até hoje' },
    items: [
      { year: 2026, when: { en: '2026', pt: '2026' }, en: ["Shaped the company's approach to AI: wrote the first draft of the internal AI strategy and lead its adoption across corporate functions", "Governance, priorities and a few internal tools that took some manual work off people's plates."], pt: ["Dei forma à abordagem da empresa à IA: escrevi a primeira versão da estratégia interna de IA e lidero a sua adoção nas funções corporativas", "Governance, prioridades e algumas ferramentas internas que tiraram trabalho manual às pessoas."] },
      { year: 2025, when: { en: '2025 to now', pt: '2025 até hoje' }, en: ['Took over a Data Warehouse programme that had gone off track and got it into production', "Reset governance with the developer team and won back the stakeholders. Starting over or stopping the programme were both on the table. We needed neither."], pt: ['Peguei num programa de Data Warehouse que tinha derrapado e levei-o até produção', 'Com a equipa de desenvolvimento, refiz a governance e recuperei a confiança dos stakeholders. Recomeçar do zero ou parar o programa chegaram a estar em cima da mesa. Não foi preciso nem uma coisa nem outra.'] },
      { year: 0, when: { en: 'For the board', pt: 'Para o board' }, en: ['Assessed expansion into Eastern Europe and Latin America', "Market entry risk, regulation and how we'd staff it, written up so the board could make the call."], pt: ['Avaliei a entrada na Europa de Leste e na América Latina', 'Risco de entrada, enquadramento regulatório e como íamos ter pessoas lá, preparado para o board decidir.'] },
      { year: 2024, when: { en: '2024', pt: '2024' }, en: ["Completed the McKinsey Forward Program", "A structured programme on problem solving, communication and leading through change, done alongside the day job. It gave names and tools to things I had been doing by instinct."], pt: ["Fiz o McKinsey Forward Program", "Um programa estruturado sobre resolução de problemas, comunicação e liderar em mudança, feito em paralelo com o trabalho. Deu nomes e ferramentas a coisas que eu já fazia por instinto."] },
      { year: 2023, when: { en: '2023', pt: '2023' }, en: ['Cut annual costs with external partners by 55% without breaking the operation', 'Restructured partnerships, used the resources we had better, and resized the organisation where it had grown out of proportion.'], pt: ['Reduzi os custos anuais com parceiros externos em 55% sem partir a operação', 'Estruturei parcerias, aproveitámos melhor os recursos que já tínhamos e ajustámos a organização onde tinha crescido desproporcionalmente.'] },
      { year: 2022, when: { en: '2022 to now', pt: '2022 até hoje' }, en: ["Took over the staffing pipeline and Global Staffing, the senior leaders' forum for allocating people", 'In a time and materials business, the right people in the right place is most of the job. The group forecasts demand and capacity and solves the hardest cases.'], pt: ['Assumi o pipeline de staffing e o Global Staffing, o fórum de líderes seniores para a alocação de pessoas', 'Num negócio de time and materials, ter as pessoas certas no sítio certo é quase tudo. O grupo prevê procura e capacidade e resolve os casos mais difíceis.'] },
      { year: 2021, when: { en: '2021', pt: '2021' }, en: ['Set up a second office in Portugal and the workforce plan behind it', 'The local team grew from 4 to more than 50 in the first year.'], pt: ['Montei um segundo escritório em Portugal e o plano de pessoas por trás dele', 'A equipa local cresceu de 4 para mais de 50 no primeiro ano.'] },
    ],
  },
  {
    en: { h: 'Consulting', w: '2015 to 2021' },
    pt: { h: 'Consultoria', w: '2015 a 2021' },
    items: [
      { year: 2020, when: { en: '2020', pt: '2020' }, en: ['Wrote a 10 year technology and innovation roadmap for a major electricity utility', "Presented to the management board and the C-level. It set the utility's long term investment priorities."], pt: ['Escrevi um roadmap de tecnologia e inovação a 10 anos para uma grande elétrica', 'Apresentado à administração e ao C-level. Definiu as prioridades de investimento da empresa a longo prazo.'] },
      { year: 2019, when: { en: '2019', pt: '2019' }, en: ["Part of the team that ran change management for a digital programme reaching every employee of an energy company", "More than 3,000 people. Training, communication and the patient work of getting new habits to stick."], pt: ["Fiz parte da equipa de gestão da mudança de um programa digital que chegou a todos os colaboradores de uma empresa de energia", "Mais de 3.000 pessoas. Formação, comunicação e o trabalho paciente de fazer os novos hábitos pegarem."] },
      { year: 2018, when: { en: '2018 to 2021', pt: '2018 a 2021' }, en: ["Part of the founding team of EY's Energy practice", 'Ran client projects and business development in Portugal, Angola and Mozambique.'], pt: ['Fiz parte da equipa que fundou a área de Energia da EY', 'Geri projetos e desenvolvimento de negócio em Portugal, Angola e Moçambique.'] },
      { year: 2017, when: { en: '2017 to 2018', pt: '2017 a 2018' }, en: ['Part of the PMO for a large software roll-out at a PSI20 company', "15+ projects at once, alongside the client's IT Director. Mostly cadence, dependencies and resolving conflicts."], pt: ['Fiz parte do PMO de uma grande implementação de software numa empresa do PSI20', 'Mais de 15 projetos em simultâneo, lado a lado com o Diretor de IT do cliente. Sobretudo ritmo, dependências e resolução de conflitos.'] },
      { year: 2016, when: { en: '2016', pt: '2016' }, en: ['Rolled out Workday HR across 25+ countries', "Led teams in 8 Asia Pacific countries, based in Lisbon and Singapore. That's where I learned international roll-outs are won in the details, and that they rarely plan for the culture clash between countries."], pt: ['Fiz o rollout de Workday em mais de 25 países', 'Com equipas em 8 países da Ásia-Pacífico, entre Lisboa e Singapura. Foi aí que aprendi que os roll-outs internacionais se ganham nos detalhes, e que quase nunca contam com o choque cultural entre países.'] },
      { year: 2015, when: { en: '2015', pt: '2015' }, en: ['Started in consulting on an SAP HCM project for an energy company', 'Mostly learning how large programmes run, from the inside.'], pt: ['Comecei em consultoria num projeto de SAP HCM para uma empresa de energia', 'Sobretudo a aprender, por dentro, como funcionam os grandes programas.'] },
    ],
  },
  {
    en: { h: 'Engineering', w: '2009 to 2015' },
    pt: { h: 'Engenharia', w: '2009 a 2015' },
    items: [
      { year: 2014, when: { en: '2014 to 2015', pt: '2014 a 2015' }, en: ['Building automation engineer at Sistavac', 'My first job, at an engineering company.'], pt: ['Engenheiro de automação de edifícios na Sistavac', 'O meu primeiro emprego, numa empresa de engenharia.'] },
      { year: 2009, when: { en: '2009 to 2014', pt: '2009 a 2014' }, en: ['Integrated Master in Mechanical Engineering', 'Faculty of Engineering, University of Porto.'], pt: ['Mestrado Integrado em Engenharia Mecânica', 'Faculdade de Engenharia da Universidade do Porto.'] },
    ],
  },
];

export const builds = {
  en: {
    h1: 'Things I build to understand how they work, and to automate the boring tasks.',
    lede: 'Small tools, these days mostly with AI, built in the evenings. Most I use every day. A few are finished.',
    hint: 'Type or use the arrow keys to explore.',
    placeholder: 'Search by name, problem or tech',
    all: 'All',
    none: 'No builds match. Try "AI" or "tracker".',
    status: 'Status',
    tech: 'Built with',
    areas: 'Areas',
  },
  pt: {
    h1: 'Coisas que construo para perceber como funcionam e automatizar as tarefas aborrecidas.',
    lede: 'Pequenas ferramentas, (agora) quase sempre com IA, feitas à noite. A maioria uso todos os dias. Algumas já terminaram.',
    hint: 'Escreve ou usa as setas para explorar.',
    placeholder: 'Procura por nome, problema ou tecnologia',
    all: 'Tudo',
    none: 'Nada encontrado. Experimenta "IA" ou "tracker".',
    status: 'Estado',
    tech: 'Feito com',
    areas: 'Áreas',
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

// Order matters: first four appear in "Recently built" on the home page.
export const projects = [
  { status: 'active', tech: 'Self hosted, Claude', tags: ['ai', 'infra'], en: ['Homelab and personal agent', 'A small server at home running my own assistant and automations.'], pt: ['Homelab e agente pessoal', 'Um pequeno servidor em casa com o meu próprio assistente e automações.'] },
  { status: 'active', tech: 'Python, HTML', tags: ['ai', 'data'], en: ['Skill Flow', 'Maps AI agent skills across a software lifecycle, refreshed daily.'], pt: ['Skill Flow', 'Mapeia skills de agentes de IA ao longo do ciclo de vida do software, atualizado todos os dias.'] },
  { status: 'active', tech: 'Flutter, REST API', tags: ['mobile', 'data'], en: ['allfi', 'A finance app for couples: personal and shared expenses, bill splitting and monthly reports.'], pt: ['allfi', 'Uma app de finanças para casais: despesas pessoais e partilhadas, divisão de contas e relatórios mensais.'] },
  { status: 'active', tech: 'Supabase, Vercel', tags: ['web', 'data'], en: ['Studio coach', 'Progress tracking for a personal training studio.'], pt: ['Studio coach', 'Acompanhamento de progresso para um estúdio de treino personalizado.'] },
  { status: 'active', tech: 'Postgres, Vercel', tags: ['web', 'data'], en: ['House search tracker', 'A shared board to compare houses and decide together.'], pt: ['Tracker de procura de casa', 'Um quadro partilhado para comparar casas e decidir em conjunto.'] },
  { status: 'active', tech: 'Neon, Vercel', tags: ['web', 'data'], en: ['Meal planner', 'Plans the week of meals and the shopping list for a family.'], pt: ['Planeador de refeições', 'Planeia as refeições da semana e a lista de compras de uma família.'] },
  { status: 'active', tech: 'Playwright, TypeScript', tags: ['web'], en: ['Grocery agent', 'Turns the shopping list on my phone into a filled supermarket cart, ready for me to review. It never checks out on its own.'], pt: ['Agente de compras', 'Transforma a lista de compras do telemóvel num carrinho de supermercado preenchido, pronto para eu rever. Nunca finaliza a compra sozinho.'] },
  { status: 'finished', tech: 'FastAPI, Next.js', tags: ['ai', 'web'], en: ['Geo scanner', 'Checked whether AI answer engines recommend a given brand.'], pt: ['Geo scanner', 'Verificava se os motores de resposta de IA recomendam uma marca.'] },
];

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
      'After six months as a building automation engineer at Sistavac, I moved into consulting at Accenture, rolling out Workday from Lisbon and Singapore. Then four years at EY, where I helped start the Energy practice and worked with utilities in Portugal, Angola and Mozambique. Since 2021 I have been at Mercedes-Benz.io, where I became Head of Corporate Strategy & Growth, leading a team of seven across Portugal and Germany and working directly with the CEO.',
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
      'Depois de seis meses como engenheiro de automação de edifícios na Sistavac, passei para consultoria na Accenture, a implementar Workday a partir de Lisboa e Singapura. Seguiram-se quatro anos na EY, onde ajudei a lançar a área de Energia e trabalhei com elétricas em Portugal, Angola e Moçambique. Desde 2021 estou na Mercedes-Benz.io, onde cheguei a Head of Corporate Strategy & Growth, a liderar uma equipa de sete pessoas entre Portugal e a Alemanha e a trabalhar diretamente com o CEO.',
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
