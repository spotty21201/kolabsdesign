export type SeoLandingPage = {
  slug: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  description: string;
  keywords: string[];
  intro: string;
  sections: Array<{
    heading: string;
    body: string[];
  }>;
  relatedWork: string[];
  cta: string;
};

export const SEO_LANDING_PAGES: SeoLandingPage[] = [
  {
    slug: 'doddy-samiaji',
    eyebrow: 'People / Founder',
    title: 'Doddy Samiaji — Land Development Intelligence, AI Design, and Real Estate AI',
    shortTitle: 'Doddy Samiaji',
    description:
      'Doddy Samiaji leads Kolabs.Design, an AI think tank for land development intelligence, AI master planning, real estate feasibility, and capital deployment decisions in Indonesia.',
    keywords: [
      'Doddy Samiaji',
      'Doddy Samiaji Kolabs',
      'Doddy Samiaji real estate',
      'Doddy Samiaji AI',
      'Doddy Samiaji master planning',
      'land development intelligence',
      'real estate AI Indonesia',
    ],
    intro:
      'Doddy Samiaji is the founder and principal behind Kolabs.Design, a decision intelligence practice focused on land, real estate, infrastructure, AI design, and capital deployment in Indonesia.',
    sections: [
      {
        heading: 'Decision intelligence for complex land questions',
        body: [
          'Doddy works where conventional strategy decks and feasibility spreadsheets often fail: early-stage land and development decisions with incomplete information, changing regulations, political uncertainty, and competing stakeholder interests.',
          'Kolabs.Design turns those uncertain conditions into decision assets: simulators, assumptions maps, feasibility cases, scenario models, and board-ready briefs that help leaders choose, defer, redesign, or walk away with more confidence.',
        ],
      },
      {
        heading: 'AI design as a disciplined development tool',
        body: [
          'For Kolabs.Design, AI design is not decoration. It is a way to accelerate the hard parts of planning: testing product mixes, comparing land-use scenarios, translating constraints into options, and making assumptions visible before capital is committed.',
          'Doddy’s work connects generative AI, master planning, real estate feasibility, and executive decision-making so project teams can move faster without hiding risk.',
        ],
      },
      {
        heading: 'Indonesia context, global-grade decision logic',
        body: [
          'The Kolabs.Design approach is grounded in Indonesia’s realities: rupiah volatility, infrastructure timing, SOE and conglomerate decision cycles, changing consumer demand, and the gap between design ambition and development feasibility.',
          'The goal is practical intelligence: outputs that can be used in meetings, investment committees, workshops, and early development gates.',
        ],
      },
    ],
    relatedWork: ['MasterPlan Kickstart', 'Mixed Use Destination Kickstart', 'Residential Master Planning Simulator'],
    cta: 'Discuss a land, master planning, or real estate AI decision with Kolabs.Design.',
  },
  {
    slug: 'land-development-intelligence',
    eyebrow: 'SEO Topic / Land Strategy',
    title: 'Land Development Intelligence for Real Estate Feasibility and Capital Deployment',
    shortTitle: 'Land Development Intelligence',
    description:
      'Land development intelligence helps owners, developers, and investors turn site constraints, market assumptions, infrastructure timing, and capital requirements into clearer go/no-go decisions.',
    keywords: [
      'land development intelligence',
      'land development feasibility',
      'real estate decision intelligence',
      'land acquisition feasibility',
      'land value optimization',
      'residual land value analysis',
      'real estate feasibility Indonesia',
    ],
    intro:
      'Land development intelligence is the practice of turning uncertain land, market, planning, infrastructure, and capital assumptions into decisions that leaders can defend.',
    sections: [
      {
        heading: 'Why land decisions need intelligence before design',
        body: [
          'A land parcel can look attractive on location, size, or asking price but still fail once density, absorption, infrastructure cost, parking, product mix, and financing assumptions are tested together.',
          'Land development intelligence brings those variables into one decision frame. Instead of jumping straight to design, teams test what must be true for a site to work.',
        ],
      },
      {
        heading: 'What Kolabs.Design tests',
        body: [
          'Kolabs.Design focuses on early decision pressure: acquisition price, residual land value, product mix, GFA, NLA, phasing, capex, revenue, ROI, payback, stakeholder alignment, and go/no-go scenarios.',
          'The output can be a lightweight simulator, feasibility memo, assumption stress test, workshop, or executive brief depending on how much certainty the decision requires.',
        ],
      },
      {
        heading: 'Designed for Indonesian development conditions',
        body: [
          'Indonesia’s land and property market requires more than generic underwriting. Project teams must navigate local demand, infrastructure gaps, permitting risk, family or corporate ownership structures, currency pressure, and changing capital appetite.',
          'Kolabs.Design builds tools and cases that make those constraints visible early, when changes are cheaper and decisions are still flexible.',
        ],
      },
    ],
    relatedWork: ['Mixed Use Destination Kickstart', 'MasterPlan Kickstart', 'Neo Development Simulator'],
    cta: 'Use land development intelligence before committing design budget or acquisition capital.',
  },
  {
    slug: 'ai-master-planning',
    eyebrow: 'SEO Topic / Master Planning',
    title: 'AI Master Planning for Land Use, Product Mix, and Development Scenarios',
    shortTitle: 'AI Master Planning',
    description:
      'AI master planning helps development teams test land-use programs, product mix, yield, feasibility, and scenario trade-offs before locking a master plan.',
    keywords: [
      'AI master planning',
      'AI masterplan',
      'AI master planning tool',
      'AI urban planning',
      'AI urban design',
      'AI land use planning',
      'master planning simulator',
      'residential master planning simulator',
    ],
    intro:
      'AI master planning uses generative AI, structured assumptions, and simulation logic to help teams compare land-use scenarios before a conventional master plan becomes expensive to change.',
    sections: [
      {
        heading: 'From one master plan to many tested scenarios',
        body: [
          'Traditional master planning often moves too quickly from site ambition to one preferred scheme. AI master planning expands the option space: multiple product mixes, density assumptions, phasing strategies, and commercial outcomes can be compared early.',
          'This does not replace urban designers, architects, or planners. It gives them a stronger decision frame before design effort is spent on the wrong question.',
        ],
      },
      {
        heading: 'Where AI helps most',
        body: [
          'AI is useful when teams need to structure options, summarize constraints, generate comparable scenarios, and convert fuzzy assumptions into visible trade-offs.',
          'For development leaders, the value is not the AI itself. The value is faster clarity on what land-use direction is feasible, fundable, explainable, and worth developing further.',
        ],
      },
      {
        heading: 'Kolabs.Design master planning outputs',
        body: [
          'Kolabs.Design builds lightweight master planning simulators, FS-lite snapshots, product mix tests, and assumption stress tests for residential, mixed-use, destination, and infrastructure-linked development questions.',
          'The result is a decision-ready starting point: what to test, what to reject, what to price, and what to design next.',
        ],
      },
    ],
    relatedWork: ['Residential Master Planning Simulator', 'MasterPlan Kickstart', 'Mixed Use Destination Kickstart'],
    cta: 'Explore AI master planning before locking product mix, density, and development direction.',
  },
  {
    slug: 'real-estate-ai',
    eyebrow: 'SEO Topic / Real Estate AI',
    title: 'Real Estate AI for Feasibility, Underwriting, and Development Decisions',
    shortTitle: 'Real Estate AI',
    description:
      'Real estate AI can help developers and investors test feasibility, underwriting, site strategy, product mix, ROI, and capital deployment decisions faster.',
    keywords: [
      'real estate AI',
      'AI real estate',
      'AI for real estate',
      'real estate AI tools',
      'real estate feasibility AI',
      'AI property development',
      'AI real estate development',
      'AI real estate underwriting',
    ],
    intro:
      'Real estate AI becomes useful when it improves decisions: which site to buy, what to build, what assumptions to trust, when to walk away, and how to explain the trade-offs to capital and stakeholders.',
    sections: [
      {
        heading: 'Beyond generic AI tools',
        body: [
          'Many AI tools generate text, images, or dashboards. Real estate development needs more: a structured way to connect site constraints, demand assumptions, capital costs, revenue, phasing, operations, and stakeholder logic.',
          'Kolabs.Design focuses on AI that produces decision assets rather than novelty outputs.',
        ],
      },
      {
        heading: 'Real estate AI use cases',
        body: [
          'High-value use cases include feasibility screening, ROI and payback scenario testing, residual land value analysis, underwriting support, product mix comparison, operating model stress tests, and executive briefing automation.',
          'These are the questions where faster iteration can change the decision before major time or capital is committed.',
        ],
      },
      {
        heading: 'How Kolabs.Design applies AI',
        body: [
          'Kolabs.Design combines domain logic, structured assumptions, generative AI, and human review to build practical tools for Indonesian development, infrastructure, and capital deployment contexts.',
          'The goal is clear: help real estate leaders make better decisions earlier, with visible assumptions and usable outputs.',
        ],
      },
    ],
    relatedWork: ['PadelJKT', 'Pak KoSim — Kos Yield & ROI Simulator', 'Mixed Use Destination Kickstart'],
    cta: 'Apply real estate AI to a live feasibility, underwriting, or development decision.',
  },
];

export function getSeoLandingPage(slug: string) {
  return SEO_LANDING_PAGES.find((page) => page.slug === slug);
}
