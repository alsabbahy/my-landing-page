import GithubIcon from '../components/Icon/GithubIcon';
import LinkedInIcon from '../components/Icon/LinkedInIcon';
import StackOverflowIcon from '../components/Icon/StackOverflowIcon';
import {Credential, HomepageMeta, SkillGroup, Social, Span, Testimonial} from './dataDef';

/**
 * Content source: Staff-Agentic-Ahmed-Alsabbahy.pdf (also served at /assets/resume.pdf).
 * Site contact stays ahmed@alsabbahy.com with no phone number; the PDF keeps its own contact block.
 */

export const EMAIL = 'ahmed@alsabbahy.com';
export const RESUME_URL = '/assets/resume.pdf';
export const CALENDLY_URL = 'https://calendly.com/ahmed-alsabbahy/free-discussion-meeting';

export const homePageMeta: HomepageMeta = {
  title: 'Ahmed Alsabbahy, Senior Fullstack Engineer',
  description:
    'Senior fullstack engineer working at staff-level scope across Node.js, TypeScript, Python, and agentic AI systems. Remote from Giza, Egypt.',
  ogImageUrl: 'https://ahmed.alsabbahy.com/sabbahy.png',
  twitterCardType: 'summary_large_image',
  twitterTitle: 'Ahmed Alsabbahy, Senior Fullstack Engineer',
  twitterUrl: 'https://ahmed.alsabbahy.com',
  twitterDescription:
    'Payments, observability, and production AI: 8+ years building and running business-critical systems in Node.js/TypeScript, Python, and React.',
  twitterImageUrl: 'https://ahmed.alsabbahy.com/sabbahy.png',
};

export const SectionId = {
  Ask: 'ask',
  Trace: 'trace',
  Skills: 'skills',
  About: 'about',
  Contact: 'contact',
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

export const navSections: {id: SectionId; label: string}[] = [
  {id: SectionId.Trace, label: 'Career trace'},
  {id: SectionId.Skills, label: 'Skills'},
  {id: SectionId.About, label: 'About'},
  {id: SectionId.Contact, label: 'Contact'},
];

export const tagline =
  'Senior fullstack engineer at staff-level scope, working in Node.js, TypeScript, Python, and agentic AI systems.';

export const summary = [
  "For 8+ years I've built and run business-critical systems in Node.js/TypeScript, Python, and React.",
  'Most recently I owned orders, checkout, payments, and partner APIs on a live multi-tenant commerce platform (dozens of merchants, 10K+ orders a day), plus the LGTM/OpenTelemetry stack that cut incident diagnosis from hours to minutes. I also ship production AI: a Whisper ASR + LLM medical-notes pipeline and agentic n8n automations with human review.',
];

export const skillGroups: SkillGroup[] = [
  {name: 'Core backend', skills: ['Node.js', 'TypeScript', 'NestJS', 'Express', 'Python', 'FastAPI', 'Django']},
  {
    name: 'AI and agentic',
    skills: [
      'LLM pipelines',
      'Prompt orchestration',
      'Whisper ASR',
      'Agentic automation (n8n, human-in-the-loop)',
      'MCP tool integrations',
      'Claude / Cursor / Copilot workflows',
      'Eval-minded iteration',
    ],
  },
  {
    name: 'Architecture',
    skills: [
      'Microservices',
      'Event-driven (Kafka / BullMQ)',
      'Clean Architecture',
      'DDD',
      'REST',
      'GraphQL',
      'gRPC',
      'WebSockets',
      'TDD',
    ],
  },
  {name: 'Data', skills: ['PostgreSQL', 'Prisma', 'SQLAlchemy', 'Drizzle', 'Redis', 'MongoDB', 'DynamoDB']},
  {
    name: 'DevOps and infra',
    skills: ['Kubernetes', 'Terraform', 'Docker', 'AWS', 'CI/CD', 'Feature-flagged rollouts'],
  },
  {
    name: 'Frontend',
    skills: ['React', 'Next.js', 'Redux', 'TanStack Router/Query', 'Dashboards and admin UIs'],
  },
  {
    name: 'Observability',
    skills: [
      'LGTM (Loki, Grafana, Tempo, Mimir)',
      'OpenTelemetry',
      'Fluent Bit',
      'Correlation IDs',
      'Production alerting',
      'MTTR reduction',
    ],
  },
];

export const spans: Span[] = [
  {
    id: 'netguru',
    kind: 'role',
    title: 'Senior Software Engineer',
    org: 'Netguru',
    period: 'Apr 2025 – Present',
    start: '2025-04',
    end: null,
    location: 'Remote, B2B cooperation agreement',
    note: 'Client engagement: DigitalZone (Iraq), Apr 2025 – Jul 2026. The agreement remains in place with no active client since.',
    bullets: [
      'Owned production NestJS/TypeScript microservices for a multi-tenant commerce platform serving dozens of merchants at 10K+ orders a day: consumer, merchant, and dashboard APIs across catalog, checkout, and order flows.',
      'Took Checkout.com payments live end to end and operated the order and payment pipelines on Prisma/PostgreSQL + BullMQ/Redis: payment sessions, signed webhooks, abandoned-session processors, and payment-method routing under live traffic.',
      'Built and maintained partner API integrations and internal operational surfaces; delivered roadmap features with Product through SRS, technical plans, code review, and mentoring, working daily in Claude/Cursor agentic coding workflows.',
      'Owned the LGTM observability stack end to end (Loki, Grafana, Tempo, Mimir): OTel Collector + Fluent Bit, Winston structured logging with correlation IDs, and business span processors (orderId, variantId, user context), cutting incident diagnosis from hours to minutes on ECS production services.',
    ],
    tags: [
      'Node.js',
      'TypeScript',
      'NestJS',
      'Microservices',
      'Event-driven (Kafka / BullMQ)',
      'PostgreSQL',
      'Prisma',
      'Redis',
      'AWS',
      'Claude / Cursor / Copilot workflows',
      'LGTM (Loki, Grafana, Tempo, Mimir)',
      'OpenTelemetry',
      'Fluent Bit',
      'Correlation IDs',
      'MTTR reduction',
    ],
  },
  {
    id: 'lxt',
    kind: 'role',
    title: 'Senior Backend Engineer',
    org: 'LXT',
    period: 'Nov 2023 – Oct 2025',
    start: '2023-11',
    end: '2025-10',
    location: 'Egypt, remote',
    note: 'AI training-data company.',
    bullets: [
      'Led end-to-end design and delivery of backend products powering AI training-data workflows, across Python and Node services used by internal teams and enterprise clients; improved throughput and latency of core APIs while keeping production stable.',
      'Architected REST microservices with clean architecture, TDD, and integration testing; owned estimations and architectural decisions with Product, tightening delivery cycles.',
      'Championed observability (structured logging, correlation IDs, distributed tracing), cutting operational bottlenecks and MTTR across services.',
      'Mentored juniors through 1:1s, PR reviews, and knowledge-sharing; set delivery standards for remote teams.',
    ],
    tags: [
      'Python',
      'Node.js',
      'REST',
      'Microservices',
      'Clean Architecture',
      'TDD',
      'Correlation IDs',
      'MTTR reduction',
    ],
  },
  {
    id: 'sword',
    kind: 'role',
    title: 'Senior Fullstack Developer',
    org: 'Sword Software Solutions',
    period: 'Jul 2023 – Oct 2023',
    start: '2023-07',
    end: '2023-10',
    location: 'Egypt',
    bullets: [
      'Designed RESTful APIs (Django/Node) for internal and partner consumption; modernized legacy React modules used as internal and product tooling.',
      'Integrated DataDog for server-side request logging; took part in architecture and API design with stakeholders.',
    ],
    tags: ['Django', 'Node.js', 'REST', 'React'],
  },
  {
    id: 'amjaad',
    kind: 'role',
    title: 'Backend Engineer',
    org: 'Amjaad Technology',
    period: 'Feb 2022 – Jul 2023',
    start: '2022-02',
    end: '2023-07',
    location: 'Cairo, Egypt',
    bullets: [
      'Reduced API latency by 33% by rewriting critical services in Node.js; migrated auth to JWT + 2FA.',
      'Built NestJS microservices for Payments and Notifications; integrated Paymob and Fawry (POS and online) on live commerce flows.',
      'Acting Senior from Feb 2023: monthly 1:1s, code reviews, and mentoring; Agile practices improved productivity by about 20%.',
    ],
    tags: ['Node.js', 'NestJS', 'Microservices'],
  },
  {
    id: 'symbios',
    kind: 'role',
    title: 'Software Engineer',
    org: 'Symbios Consulting',
    period: 'Jan 2021 – Feb 2022',
    start: '2021-01',
    end: '2022-02',
    bullets: [
      'Built full-stack MERN/Django apps and internal automation (RPA invoicing, an Azure ML audio service) with CI/CD on Heroku.',
    ],
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Django', 'CI/CD'],
  },
  {
    id: 'override',
    kind: 'role',
    title: 'Backend Engineer',
    org: 'Override eg',
    period: 'Aug 2020 – Dec 2020',
    start: '2020-08',
    end: '2020-12',
    location: 'Cairo, Egypt',
    bullets: [
      'Built NestJS/Node REST backends for hiring, delivery, e-learning, and e-commerce products; integrated PayPal across production apps.',
    ],
    tags: ['NestJS', 'Node.js', 'REST'],
  },
  {
    id: 'chartiai',
    kind: 'project',
    title: 'ChartiAI',
    org: 'Medical AI note platform',
    period: '2024 – Present',
    start: '2024-01',
    end: null,
    note: 'Contract product engineering on a client-owned product, built for the physician founder who owns it.',
    bullets: [
      'Built production AI workflows: Whisper ASR + LLM summarization for automated clinical SOAP notes, with prompt orchestration and cost-aware inference.',
      'Delivered the clinician platform and admin tooling (RBAC, plans, Stripe) in React/TypeScript on FastAPI/PostgreSQL, treating AI features as product with iteration loops and guardrails.',
    ],
    tags: [
      'Whisper ASR',
      'LLM pipelines',
      'Prompt orchestration',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'React',
      'TypeScript',
      'Dashboards and admin UIs',
    ],
  },
  {
    id: 'n8n',
    kind: 'project',
    title: 'n8n Lead-Gen',
    org: 'Agentic automation system',
    period: '2026',
    start: '2026-01',
    end: '2026-12',
    bullets: [
      'Designed agentic pipelines (ingest, LLM qualification, prioritized outreach drafts) with eval-friendly human-in-the-loop approve and reject.',
      'Self-hosted n8n + PostgreSQL + a Next.js dashboard, composing tools and workflows in the style of MCP agent stacks.',
    ],
    tags: [
      'Agentic automation (n8n, human-in-the-loop)',
      'LLM pipelines',
      'Eval-minded iteration',
      'PostgreSQL',
      'Next.js',
      'Dashboards and admin UIs',
    ],
  },
  {
    id: 'khuta',
    kind: 'project',
    title: 'Khuta',
    org: 'Multi-tenant logistics and inventory platform (KSA)',
    period: '2025 – Present',
    start: '2025-01',
    end: null,
    bullets: [
      'Architected a pnpm monorepo: Next.js 15 (React 19) + NestJS 11 for shipments, fleet, and real-time driver and inventory workflows on Supabase/PostgreSQL with Drizzle ORM, TypeScript end to end.',
    ],
    tags: ['Next.js', 'React', 'NestJS', 'TypeScript', 'PostgreSQL', 'Drizzle'],
  },
  {
    id: 'abmfy',
    kind: 'project',
    title: 'ABMFY',
    org: 'Event-driven multi-tenant backend',
    period: '2025 – Present',
    start: '2025-01',
    end: null,
    bullets: [
      'Designed a NestJS/TypeScript platform with BullMQ workers, Prisma/PostgreSQL, Redis, webhooks, and Socket.IO live updates; observability-first (OTel + LGTM) with rate limits, quiet hours, and audit trails.',
    ],
    tags: [
      'NestJS',
      'TypeScript',
      'Event-driven (Kafka / BullMQ)',
      'Prisma',
      'PostgreSQL',
      'Redis',
      'WebSockets',
      'OpenTelemetry',
      'LGTM (Loki, Grafana, Tempo, Mimir)',
    ],
  },
  {
    id: 'zillog',
    kind: 'project',
    title: 'Zillog',
    org: 'Multi-tenant observability SaaS',
    period: '2025',
    start: '2025-01',
    end: '2025-12',
    note: 'Founder and architect.',
    bullets: ['Designed a NestJS/Next.js + LGTM platform with tenant-isolated logs, usage metering, and billing.'],
    tags: ['NestJS', 'Next.js', 'LGTM (Loki, Grafana, Tempo, Mimir)'],
  },
  {
    id: 'vors',
    kind: 'project',
    title: 'VORS.AI',
    org: 'Conversational AI for civil and construction scope',
    period: '2023 – 2024',
    start: '2023-01',
    end: '2024-12',
    note: 'Freelance.',
    bullets: [
      'Built NestJS + React conversational AI for variation orders and civil-engineering scope questions; shipped the dashboard and backend with structured AI responses.',
    ],
    tags: ['NestJS', 'React', 'LLM pipelines', 'Dashboards and admin UIs'],
  },
  {
    id: 'icarica',
    kind: 'project',
    title: 'iCarica',
    org: 'EV charging microservices (OCPI)',
    period: 'Sep 2022 – Jan 2023',
    start: '2022-09',
    end: '2023-01',
    bullets: [
      'Built an OCPI protocol server and REST microservices on AWS/PostgreSQL; +40% performance and −50% response time after a production refactor.',
    ],
    tags: ['AWS', 'PostgreSQL', 'REST', 'Microservices'],
  },
];

export const credentials: Credential[] = [
  {
    title: 'B.Sc. Electrical & Electronics Engineering, Computer Engineering',
    issuer: 'Modern Academy Maadi, Cairo',
    year: '2018',
  },
  {title: 'ALX AI Career Essentials', issuer: 'ALX Africa', year: '2024'},
  {title: 'Advanced Cloud Developer Nanodegree', issuer: 'Udacity', year: '2022'},
  {title: 'Building RESTful APIs with Node.js & Express', issuer: 'LinkedIn', year: '2022'},
];

export const workingFacts: {label: string; text: string}[] = [
  {label: 'Based in', text: 'Giza, Egypt'},
  {label: 'Works', text: '100% remote, Africa/Cairo (UTC+2/+3) with flexible overlap'},
  {label: 'Languages', text: 'Arabic (native), English (advanced, written and spoken)'},
];

export const testimonial: Testimonial = {
  name: 'Aly Abdelrahman',
  text: 'Ahmed is a great team leader with a lot of software & hardware skills which allow him to be an effective team member also with a lot of soft skills he makes any project organized and good planned',
};

export const socialLinks: Social[] = [
  {label: 'LinkedIn', Icon: LinkedInIcon, href: 'https://www.linkedin.com/in/ahmedmostafaalsabbahy/'},
  {label: 'GitHub', Icon: GithubIcon, href: 'https://github.com/alsabbahy'},
  {label: 'Stack Overflow', Icon: StackOverflowIcon, href: 'https://stackoverflow.com/users/13487030/ahmed-alsabbahy'},
];

export const askPresets: {label: string; query: string}[] = [
  {label: 'What is he working on now?', query: 'present'},
  {label: 'Payments in production', query: 'payments checkout paymob fawry paypal stripe'},
  {label: 'Shipped AI and agents', query: 'llm whisper agentic'},
  {label: 'Observability and incidents', query: 'observability lgtm tracing mttr'},
];
