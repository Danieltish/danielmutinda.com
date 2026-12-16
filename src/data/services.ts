export type ServiceCategory =
  | "Development"
  | "AI & Automation"
  | "Design"
  | "Infrastructure"
  | "Consulting"
  | "Academy";

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  category: ServiceCategory;
  icon: string;
  tagline: string;
  summary: string;
  offers: string[];
  problems: string[];
  outcomes: string[];
  relatedProjects: string[];
  featured?: boolean;
}

export const serviceCategories: ServiceCategory[] = [
  "Development",
  "AI & Automation",
  "Design",
  "Infrastructure",
  "Consulting",
  "Academy",
];

export const services: Service[] = [
  {
    slug: "website-web-application-development",
    name: "Professional Website & Web Application Development",
    shortName: "Website & Web App Development",
    category: "Development",
    icon: "globe",
    tagline: "Fast, polished websites and web applications built for real business outcomes.",
    summary:
      "I design and build professional websites, customer portals, dashboards and full web applications using modern frameworks, clean interfaces and scalable architecture.",
    offers: [
      "Professional business and landing websites",
      "Full-stack web applications and customer portals",
      "Admin dashboards and internal business tools",
      "Responsive, accessible interfaces built with Next.js, React and Tailwind CSS",
      "Performance optimisation, deployment and ongoing maintenance",
    ],
    problems: [
      "An outdated or unclear website that does not convert visitors into enquiries",
      "Manual business processes that need to become reliable digital workflows",
      "Slow, unreliable web platforms that are hard to update or scale",
      "No in-house technical team to design, build and maintain a web product",
    ],
    outcomes: [
      "A professional online presence that builds trust",
      "Web applications tailored to your exact workflow",
      "Fast, mobile-first experiences with clean architecture",
      "A platform you can launch, maintain and grow",
    ],
    relatedProjects: ["callhub360", "farmmall", "dacafovy", "kahustle"],
    featured: true,
  },
  {
    slug: "mobile-app-development",
    name: "Android, iOS & Cross-Platform Mobile App Development",
    shortName: "Mobile App Development",
    category: "Development",
    icon: "smartphone",
    tagline: "Native-quality Android, iOS and cross-platform apps from concept to store or internal rollout.",
    summary:
      "I build mobile products for Android, iOS and cross-platform delivery, covering interface design, app architecture, APIs, integrations and deployment support.",
    offers: [
      "Cross-platform mobile apps with Flutter",
      "Android and iOS feature development",
      "Customer-facing apps, field tools and internal business apps",
      "Mobile backend APIs, authentication and third-party integrations",
      "App store preparation support and managed distribution for private apps",
    ],
    problems: [
      "Customers or field teams need a mobile-first way to access services",
      "A business process still depends on paper, spreadsheets or WhatsApp messages",
      "An existing app is slow, inconsistent or difficult to maintain",
      "You need a cross-platform product without building two separate native teams",
    ],
    outcomes: [
      "A polished mobile experience available on the devices your users have",
      "Shared codebase and consistent behaviour across Android and iOS",
      "Secure access to your backend, payments and business systems",
      "A maintainable app ready for release and future features",
    ],
    relatedProjects: ["callhub360"],
    featured: true,
  },
  {
    slug: "ai-business-automation",
    name: "Artificial Intelligence & Business Automation",
    shortName: "AI & Business Automation",
    category: "AI & Automation",
    icon: "sparkles",
    tagline: "Use AI and automation to remove repetitive work and move your business faster.",
    summary:
      "I identify repetitive workflows and build practical AI-powered systems that save time, improve follow-up and make business data more useful.",
    offers: [
      "AI-powered sales and customer follow-up workflows",
      "Business process automation and workflow design",
      "Document processing, summarisation and intelligent search",
      "AI-assisted content, reporting and internal tools",
      "Integration of AI features into existing web and mobile products",
    ],
    problems: [
      "Staff spend too much time on repetitive manual tasks",
      "Leads and customer follow-ups slip through the cracks",
      "Business data is scattered across tools and hard to act on",
      "You want to use AI but need a practical, business-focused implementation",
    ],
    outcomes: [
      "Automated workflows that reduce manual effort",
      "Faster response and follow-up with leads and customers",
      "AI features embedded in your product or operations",
      "Clear understanding of where automation creates real value",
    ],
    relatedProjects: ["sabbyai"],
    featured: true,
  },
  {
    slug: "ai-chatbots-intelligent-assistants",
    name: "AI Chatbots, Intelligent Assistants & Workflow Automation",
    shortName: "AI Chatbots & Intelligent Assistants",
    category: "AI & Automation",
    icon: "bot",
    tagline: "Always-available assistants that answer questions, qualify leads and trigger actions.",
    summary:
      "I build AI chatbots and intelligent assistants for websites, WhatsApp and internal teams, connected to your business knowledge and workflows.",
    offers: [
      "Website and WhatsApp AI assistants",
      "Lead qualification and appointment booking bots",
      "Internal knowledge assistants for teams",
      "Tool-connecting workflow automation with APIs and webhooks",
      "Human hand-off flows and conversation logging",
    ],
    problems: [
      "Customers ask the same questions repeatedly at all hours",
      "Leads arrive after hours and are never qualified or followed up",
      "Internal teams cannot quickly find policies, product details or answers",
      "You need automation that connects chatbots to real actions, not just replies",
    ],
    outcomes: [
      "Faster answers for customers without adding support headcount",
      "Qualified leads captured automatically and routed to you",
      "Automated workflows triggered by conversations and events",
      "A controlled assistant grounded in your own business information",
    ],
    relatedProjects: ["sabbyai"],
  },
  {
    slug: "ui-ux-product-design",
    name: "Professional UI/UX & Digital Product Design",
    shortName: "UI/UX & Product Design",
    category: "Design",
    icon: "palette",
    tagline: "Clear, premium interfaces that make complex products feel effortless.",
    summary:
      "I design websites, dashboards, mobile apps and SaaS products with strong visual hierarchy, intuitive user flows and a modern, consistent design system.",
    offers: [
      "User flows, wireframes and interactive prototypes",
      "Website and landing page design",
      "Mobile app and web application UI design",
      "Design systems and reusable component libraries",
      "UX reviews and redesigns of existing products",
    ],
    problems: [
      "Users find your product confusing, slow or hard to navigate",
      "The interface looks dated and does not reflect the quality of your business",
      "Different screens feel inconsistent as the product grows",
      "You need a clear product experience before investing in development",
    ],
    outcomes: [
      "A modern interface aligned with your brand and business goals",
      "Clear user journeys that reduce friction and drop-off",
      "Reusable design patterns for consistent future development",
      "A product that feels credible to customers and stakeholders",
    ],
    relatedProjects: ["callhub360", "farmmall", "dacafovy"],
    featured: true,
  },
  {
    slug: "startup-mvp-development",
    name: "Startup Development, MVP Development & SaaS Solutions",
    shortName: "Startups, MVPs & SaaS",
    category: "Development",
    icon: "rocket",
    tagline: "Turn an idea into a focused, launchable product without overengineering.",
    summary:
      "I help founders scope and build MVPs and SaaS products that validate the core idea quickly, with foundations that can grow into a full platform.",
    offers: [
      "MVP scoping and product roadmap definition",
      "Rapid design and full-stack MVP development",
      "Multi-tenant SaaS foundations, authentication and billing integrations",
      "Subscription, onboarding and user management flows",
      "Technical advisory for founders without a CTO",
    ],
    problems: [
      "You have a strong idea but are unsure what to build first",
      "A large custom build is too expensive before validating demand",
      "You need a technical partner who understands product and business",
      "Your early product needs a foundation that will not need a rewrite soon",
    ],
    outcomes: [
      "A focused MVP that tests the riskiest assumptions quickly",
      "A working product real users can try and give feedback on",
      "A scalable base for future features and investment discussions",
      "Clear technical decisions documented for the next stage",
    ],
    relatedProjects: ["sabbyai", "farmmall", "mseewa-servicenow"],
  },
  {
    slug: "api-development-integrations-payments",
    name: "API Development, Third-Party Integrations & Payment Systems",
    shortName: "APIs, Integrations & Payments",
    category: "Development",
    icon: "plug",
    tagline: "Connect your platforms, automate data flow and accept payments reliably.",
    summary:
      "I design and build APIs and integrate the services your business depends on — payments, messaging, CRMs, maps, identity and more.",
    offers: [
      "Custom REST API development and documentation",
      "Payment integrations and checkout workflows",
      "Third-party integrations such as SMS, email, messaging and CRM tools",
      "Webhooks, data synchronisation and automation between systems",
      "API security, authentication and access control",
    ],
    problems: [
      "Your systems do not share data and staff re-enter information manually",
      "You need to accept online payments or mobile money reliably",
      "An external platform needs to connect to your product through an API",
      "Existing integrations are unreliable or difficult to maintain",
    ],
    outcomes: [
      "Connected systems that exchange data automatically",
      "Secure, documented APIs your team or partners can use",
      "Reliable payment and communication flows",
      "Less manual work and fewer data-entry errors",
    ],
    relatedProjects: ["callhub360", "farmmall", "mseewa-servicenow"],
  },
  {
    slug: "backend-database-software-architecture",
    name: "Backend Development, Database Design & Software Architecture",
    shortName: "Backend & Software Architecture",
    category: "Development",
    icon: "database",
    tagline: "Robust backends, clean data models and architecture built to scale.",
    summary:
      "I design and build backend services, databases and system architecture that keep your product secure, fast and maintainable as it grows.",
    offers: [
      "Backend development with Node.js, FastAPI and Go",
      "Relational and cloud database design with PostgreSQL and Supabase",
      "Microservice and service-oriented architecture",
      "Authentication, permissions, logging and security best practices",
      "Architecture reviews and performance improvements",
    ],
    problems: [
      "Your application is slow, unstable or expensive to run as usage grows",
      "Data is duplicated, inconsistent or poorly structured",
      "The codebase is difficult for developers to understand and extend",
      "You need a senior technical review before scaling or raising investment",
    ],
    outcomes: [
      "A stable backend and database designed around your real domain",
      "Cleaner architecture that reduces bugs and maintenance cost",
      "Better performance, security and scalability",
      "Technical documentation your team can build on",
    ],
    relatedProjects: ["callhub360", "farmmall", "sabbyai"],
  },
  {
    slug: "telecommunications-voip-systems",
    name: "Telecommunications, VoIP & Communication Systems",
    shortName: "Telecom, VoIP & Communications",
    category: "Development",
    icon: "radio",
    tagline: "Voice platforms, WebRTC and communication infrastructure engineered for reliability.",
    summary:
      "I build and integrate VoIP and communication platforms, from SIP/FreePBX infrastructure to WebRTC calling experiences and scalable backend services.",
    offers: [
      "VoIP and call termination platform development",
      "FreePBX and SIP infrastructure integration",
      "WebRTC voice calling and real-time communication",
      "Microservice architectures for telecom workloads",
      "Communication platform maintenance and troubleshooting",
    ],
    problems: [
      "Your business needs reliable software for voice or call routing operations",
      "Existing telecom tools are fragmented, unstable or hard to scale",
      "You need WebRTC or VoIP integrated into a custom web or mobile product",
      "A calling platform needs better architecture and ongoing technical support",
    ],
    outcomes: [
      "Reliable voice and communication workflows",
      "A scalable microservice foundation for telecom products",
      "Integrated WebRTC calling experiences",
      "Expert support for complex communication infrastructure",
    ],
    relatedProjects: ["callhub360"],
  },
  {
    slug: "cloud-hosting-domain-deployment",
    name: "Cloud Infrastructure, Web Hosting, Domain Management & Deployment",
    shortName: "Cloud, Hosting & Deployment",
    category: "Infrastructure",
    icon: "cloud",
    tagline: "Reliable hosting, domains, deployment pipelines and cloud infrastructure set up properly.",
    summary:
      "I help businesses get online and stay online with the right hosting, domain, deployment and cloud setup for their website or application.",
    offers: [
      "Cloud hosting setup and migration",
      "Domain registration, DNS and email configuration guidance",
      "Deployment pipelines for Next.js, React and backend services",
      "Docker-based deployments and server configuration",
      "Monitoring, backups and security hardening",
    ],
    problems: [
      "Your website or app goes down often or is slow to load",
      "Nobody knows where the domain, DNS or hosting is managed",
      "Deploying updates is manual, risky or confusing",
      "You are paying for hosting that is poorly configured or oversized",
    ],
    outcomes: [
      "Professional hosting and domain setup you can rely on",
      "Smoother deployments with fewer manual steps",
      "Improved uptime, security and performance",
      "Clear ownership and documentation of your infrastructure",
    ],
    relatedProjects: ["callhub360", "dacafovy", "mseewa-servicenow"],
    featured: true,
  },
  {
    slug: "maintenance-troubleshooting-technical-support",
    name: "Software Maintenance, Troubleshooting & Technical Support",
    shortName: "Maintenance & Technical Support",
    category: "Infrastructure",
    icon: "wrench",
    tagline: "Dependable ongoing support so your digital products stay healthy and useful.",
    summary:
      "I provide hands-on maintenance, bug fixing, updates and technical support for websites, applications and business systems already in production.",
    offers: [
      "Bug investigation and fixing",
      "Software updates, dependency upgrades and security patches",
      "Website and application maintenance plans",
      "Performance troubleshooting and monitoring",
      "Remote technical support for business teams",
    ],
    problems: [
      "Your previous developer is unavailable and something has broken",
      "Updates and fixes keep getting delayed",
      "Your team needs a reliable technical contact for day-to-day issues",
      "An existing system needs care before it becomes a bigger risk",
    ],
    outcomes: [
      "Faster resolution of technical issues",
      "A healthier, more secure production system",
      "Predictable support from someone who understands your stack",
      "Continuity and peace of mind for your business",
    ],
    relatedProjects: ["kahustle", "dacafovy", "farmmall"],
    featured: true,
  },
  {
    slug: "technology-business-consulting",
    name: "Technology & Business Consulting",
    shortName: "Technology & Business Consulting",
    category: "Consulting",
    icon: "lightbulb",
    tagline: "Practical technology decisions aligned with your business and financial goals.",
    summary:
      "I advise founders, SMEs and organizations on technology strategy, product direction, digital transformation and technology investment.",
    offers: [
      "Technology strategy and digital transformation advisory",
      "Product discovery and feature prioritisation",
      "Software vendor and architecture reviews",
      "Digital tools and automation assessment",
      "Technology budgeting and roadmap planning",
    ],
    problems: [
      "You are unsure which technology investment will actually move the business forward",
      "Teams are using disconnected tools and wasting time",
      "A project is over budget or heading in the wrong direction",
      "You need an independent, experienced technical perspective",
    ],
    outcomes: [
      "A clear technology roadmap tied to business priorities",
      "Better decisions on build versus buy, stack and vendors",
      "Reduced waste and risk in technology spending",
      "Confidence in your next product or transformation step",
    ],
    relatedProjects: ["callhub360", "farmmall", "mseewa-servicenow"],
  },
  {
    slug: "ecommerce-marketplaces",
    name: "E-commerce Platforms & Digital Marketplaces",
    shortName: "E-commerce & Marketplaces",
    category: "Development",
    icon: "cart",
    tagline: "Online stores and marketplaces built for discovery, trust and smooth checkout.",
    summary:
      "I build e-commerce websites and digital marketplaces with product management, search, payments, orders and customer accounts.",
    offers: [
      "E-commerce websites and product catalogues",
      "Multi-vendor and service marketplaces",
      "Payment, delivery and order management integration",
      "Customer accounts, reviews and seller dashboards",
      "Performance optimisation and conversion improvements",
    ],
    problems: [
      "Customers cannot browse or buy from you online",
      "Your current store is hard to manage or slow on mobile",
      "You need a marketplace connecting buyers with sellers or service providers",
      "Orders and payments are handled manually",
    ],
    outcomes: [
      "A professional online selling channel",
      "Simpler product, order and customer management",
      "Secure online payment flows",
      "A marketplace experience built around your business model",
    ],
    relatedProjects: ["farmmall", "mseewa-servicenow"],
  },
  {
    slug: "business-management-systems-digital-transformation",
    name: "Business Management Systems & Digital Transformation",
    shortName: "Business Systems & Digital Transformation",
    category: "Development",
    icon: "building",
    tagline: "Replace manual processes with systems your team can rely on every day.",
    summary:
      "I build custom internal tools and management systems that digitise operations, improve visibility and help teams work more efficiently.",
    offers: [
      "Custom inventory, CRM, booking and operations systems",
      "Staff portals, approvals and reporting dashboards",
      "Data migration from spreadsheets and legacy tools",
      "Workflow automation and role-based access",
      "Team training and adoption support",
    ],
    problems: [
      "Operations run on spreadsheets, paper and scattered messaging",
      "Management lacks timely visibility into business performance",
      "Errors and duplicated work slow down your team",
      "Off-the-shelf software does not fit how your business actually works",
    ],
    outcomes: [
      "A system shaped around your real operations",
      "Centralised, searchable business data",
      "Less manual work, fewer errors and better reporting",
      "A team that is confident using digital tools",
    ],
    relatedProjects: ["farmmall", "mseewa-servicenow"],
  },
  {
    slug: "programming-ai-digital-skills-training",
    name: "Programming, AI & Digital Skills Training — TISH Academy",
    shortName: "TISH Academy Training",
    category: "Academy",
    icon: "graduation",
    tagline: "Practical, project-based training that helps people build real digital capability.",
    summary:
      "Through TISH Academy, I train individuals, students, professionals and teams in programming, AI tools and practical digital skills.",
    offers: [
      "Web development fundamentals and modern JavaScript",
      "AI productivity and AI-assisted development training",
      "Digital skills for entrepreneurs and small businesses",
      "Team upskilling and corporate workshops",
      "Project-based learning with practical assignments",
    ],
    problems: [
      "You want to learn tech skills but courses feel too theoretical",
      "Your team needs to adopt AI and digital tools effectively",
      "Students or staff lack practical, job-relevant technology skills",
      "You need a trainer who builds real products and teaches from experience",
    ],
    outcomes: [
      "Confidence using modern programming and AI tools",
      "Practical projects you can show and build on",
      "Better productivity for individuals and teams",
      "A clear path for further learning and career growth",
    ],
    relatedProjects: [],
    featured: true,
  },
  {
    slug: "technical-mentorship-career-development",
    name: "Technical Mentorship & Career Development",
    shortName: "Mentorship & Career Development",
    category: "Academy",
    icon: "compass",
    tagline: "Guidance for developers and technology professionals navigating their next step.",
    summary:
      "I mentor emerging developers and technology professionals on skills, projects, portfolio building, career direction and professional growth.",
    offers: [
      "One-on-one technical mentorship",
      "Portfolio and project feedback",
      "Career guidance for junior developers and career changers",
      "Code review and practical development coaching",
      "Interview and job-search preparation",
    ],
    problems: [
      "You are learning to code but feel stuck on what to build or learn next",
      "Your portfolio or CV is not opening doors",
      "You need honest, practical feedback from someone building software professionally",
      "You are moving into tech and need a clear roadmap",
    ],
    outcomes: [
      "A clearer direction and personal learning roadmap",
      "Stronger projects and portfolio presentation",
      "More confidence in technical interviews and professional communication",
      "Ongoing accountability and practical guidance",
    ],
    relatedProjects: [],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getFeaturedServices() {
  return services.filter((service) => service.featured);
}

export const serviceProcess: Record<string, string[]> = {
  "website-web-application-development": [
    "Discovery: clarify business goals, users, content, integrations and success measures.",
    "Scope & architecture: define pages, features, data model, technical stack and milestones.",
    "Design & build: create responsive interfaces and develop the frontend and backend in focused iterations.",
    "Testing & launch: check devices, accessibility, forms, performance, SEO and deploy to reliable hosting.",
    "Support & growth: monitor, maintain, update content and improve the product after launch.",
  ],
  "mobile-app-development": [
    "Product definition: identify the core mobile workflow, target devices and backend needs.",
    "UX & UI design: map mobile screens, navigation and responsive components.",
    "App development: build the Flutter application and connect secure APIs, storage and authentication.",
    "Testing: test on multiple screen sizes, handle errors and prepare release builds.",
    "Launch & support: support store submission or private distribution, monitor issues and iterate.",
  ],
  "ai-business-automation": [
    "Workflow audit: identify repetitive tasks, bottlenecks and high-value automation opportunities.",
    "Solution design: choose the right AI models, APIs, data flows and human checkpoints.",
    "Build & integrate: connect forms, messaging, databases, CRMs and AI assistants securely.",
    "Test & safeguard: validate outputs, add error handling, consent and privacy controls.",
    "Measure & improve: review time saved, quality and user feedback, then refine workflows.",
  ],
  "ui-ux-product-design": [
    "Discovery: understand users, business goals, brand and product constraints.",
    "Structure: define user flows, information architecture and low-fidelity wireframes.",
    "Visual design: create typography, colour, components and responsive high-fidelity screens.",
    "Prototype & test: build interactive Figma prototypes and gather usability feedback.",
    "Handoff: deliver organised design files, design system and developer-ready specifications.",
  ],
  "startup-mvp-development": [
    "Validation: define the riskiest assumptions and the smallest product that tests them.",
    "MVP scope: prioritise one core user workflow and a realistic launch timeline.",
    "Design & engineering: build the MVP with a scalable foundation and clean data model.",
    "Launch: deploy, onboard early users and collect structured feedback.",
    "Iterate: decide what to build next using real usage, not assumptions.",
  ],
  "cloud-hosting-domain-deployment": [
    "Audit: review domains, DNS, current hosting, deployments and security needs.",
    "Architecture: select appropriate hosting, database, storage and backup setup.",
    "Setup & migration: configure domains, DNS, SSL, environments and deployment pipelines.",
    "Hardening: add HTTPS, access controls, monitoring, backups and performance settings.",
    "Handover & support: document ownership and provide ongoing maintenance when needed.",
  ],
  "maintenance-troubleshooting-technical-support": [
    "Triage: reproduce the issue, assess impact and identify urgent risks.",
    "Diagnosis: inspect logs, code, dependencies, infrastructure and integrations.",
    "Fix: implement the smallest safe correction, test it and document the change.",
    "Prevent: add monitoring, updates, backups or tests to reduce repeat incidents.",
    "Support plan: agree response expectations and ongoing maintenance tasks.",
  ],
  "technology-business-consulting": [
    "Understand the business: clarify goals, operations, financial constraints and current tools.",
    "Assess the technology: review systems, costs, risks, workflows and team capability.",
    "Prioritise: identify high-impact improvements and realistic sequencing.",
    "Roadmap: deliver a clear plan covering build-versus-buy, budget, architecture and next steps.",
    "Guide delivery: support implementation, vendor selection or team hiring where needed.",
  ],
  "programming-ai-digital-skills-training": [
    "Goal setting: assess current level, learning goals, schedule and preferred pathway.",
    "Learning plan: recommend the right TISH Academy pathway and roadmap.",
    "Hands-on practice: work through guided exercises, projects and real scenarios.",
    "Feedback: get project reviews, corrections and mentorship.",
    "Portfolio & next steps: package work and plan progression toward professional or business goals.",
  ],
};

export const serviceFaqs: Record<string, { question: string; answer: string }[]> = {
  "website-web-application-development": [
    {
      question: "How much does website or web application development cost in Kenya?",
      answer:
        "Cost depends on scope, number of pages or features, integrations, content and support requirements. A professional business website is smaller in scope than a customer portal or booking platform. After a free consultation and scope review, you receive a clear proposal with deliverables, timeline and pricing.",
    },
    {
      question: "Do you work with clients in Nairobi, across Kenya and internationally?",
      answer:
        "Yes. TISH is based in Nairobi and works remotely with startups, SMEs and organizations across Kenya, Africa and internationally through WhatsApp, email and video calls.",
    },
    {
      question: "Can you redesign or fix an existing website or web application?",
      answer:
        "Yes. I review the current codebase, hosting, performance, usability and security, then recommend whether targeted improvements or a rebuild will deliver better value.",
    },
    {
      question: "Will my website be mobile-friendly and search-engine friendly?",
      answer:
        "Yes. Websites and web applications are built mobile-first with responsive layouts, fast loading images, semantic HTML, metadata, structured data and search-engine-friendly URLs where appropriate.",
    },
  ],
  "mobile-app-development": [
    {
      question: "Do you build Android and iOS apps?",
      answer:
        "Yes. I build cross-platform Android and iOS applications with Flutter, covering user interface, app architecture, APIs, authentication, payments or messaging integrations where required.",
    },
    {
      question: "Can you help with Play Store publication or private distribution?",
      answer:
        "I support release preparation and can guide Play Store submission requirements. For internal or client-only apps, I can prepare signed release builds for managed distribution.",
    },
    {
      question: "Do you build the backend for the mobile app too?",
      answer:
        "Yes. I design and develop secure backend APIs, databases and authentication so the app has a reliable foundation, or integrate with your existing backend.",
    },
    {
      question: "How long does a mobile app project take?",
      answer:
        "Timeline depends on features, design readiness, integrations and testing. After discovery, you receive a clear scope and milestone plan before development begins.",
    },
  ],
  "ai-business-automation": [
    {
      question: "What kinds of businesses can benefit from AI automation in Kenya?",
      answer:
        "Service businesses, sales teams, SMEs, training organizations, retailers and operations teams that handle repetitive enquiries, follow-ups, reporting, content, bookings or data entry can benefit from practical automation.",
    },
    {
      question: "Will AI replace my staff or handle everything automatically?",
      answer:
        "No. Effective automation supports your team by handling repetitive tasks and surfacing information. I design human checkpoints for sensitive actions, approvals and customer communication.",
    },
    {
      question: "Which tools do you use for AI automation?",
      answer:
        "The stack is chosen around your needs and budget — for example AI APIs, webhooks, automation platforms such as n8n or Make, Google Workspace tools, Supabase or Notion.",
    },
    {
      question: "Is my business data safe in an AI workflow?",
      answer:
        "I design workflows with least-privilege access, careful handling of credentials, data minimisation and clear boundaries on what may be sent to external AI services. Sensitive workflows can add approval steps and logging.",
    },
  ],
  "ui-ux-product-design": [
    {
      question: "Do you design websites, mobile apps and SaaS dashboards?",
      answer:
        "Yes. I design responsive websites, mobile app interfaces, dashboards, customer portals and complete product experiences using user flows, wireframes, visual design and interactive prototypes.",
    },
    {
      question: "Which design tools do you use?",
      answer:
        "I primarily work with Figma for interface design, components, design systems and prototyping, supported by research and planning tools.",
    },
    {
      question: "Can you redesign an existing product that feels outdated?",
      answer:
        "Yes. I review current usability, visual hierarchy, navigation and mobile experience, then propose a focused redesign that improves clarity without unnecessary disruption.",
    },
    {
      question: "Can you hand the design off to developers?",
      answer:
        "Yes. Designs are delivered with organised components, responsive states, design tokens and notes that developers can implement cleanly. I can also build the frontend.",
    },
  ],
  "startup-mvp-development": [
    {
      question: "What is an MVP and why does a startup need one?",
      answer:
        "An MVP is the smallest usable product that tests your most important business assumption with real users. Building less first reduces risk, saves budget and gives you real feedback before scaling.",
    },
    {
      question: "Can you help turn a rough idea into a product scope?",
      answer:
        "Yes. I help founders define the target user, core problem, must-have workflow, features to delay and the fastest realistic path to launch.",
    },
    {
      question: "Can the MVP grow into a full SaaS product?",
      answer:
        "Yes. I aim for a lean scope without sacrificing clean architecture, secure authentication and a sensible data model so future features do not require a full rewrite.",
    },
    {
      question: "Do you also handle deployment and early maintenance?",
      answer:
        "Yes. I deploy the MVP, configure domains and hosting, monitor launch issues and stay available for iteration and support.",
    },
  ],
  "cloud-hosting-domain-deployment": [
    {
      question: "Can you help me move my website to better hosting?",
      answer:
        "Yes. I review your current website, domain and hosting, plan a safe migration and handle deployment, SSL and DNS updates while minimising downtime.",
    },
    {
      question: "Do you configure domains, DNS and professional email?",
      answer:
        "Yes. I help with domain registration guidance, DNS records, subdomains, HTTPS certificates and configuring professional email where the chosen platform supports it.",
    },
    {
      question: "What hosting platforms do you work with?",
      answer:
        "I work with modern platforms such as Vercel and Netlify, VPS/cloud providers such as DigitalOcean, and traditional hosting environments including cPanel-based hosting.",
    },
    {
      question: "Will my website stay secure and backed up?",
      answer:
        "I configure HTTPS, access controls, backups and basic monitoring. Ongoing security updates and maintenance can be arranged as a support plan.",
    },
  ],
  "maintenance-troubleshooting-technical-support": [
    {
      question: "My website or app is broken — can you troubleshoot it?",
      answer:
        "Yes. I can investigate errors, broken features, slow performance, hosting issues, integrations and security concerns. I start with diagnosis and a clear explanation of what is wrong.",
    },
    {
      question: "What if my previous developer is unavailable?",
      answer:
        "I can review the existing codebase and systems, document what exists and help stabilise or continue the project even without the original developer.",
    },
    {
      question: "Do you offer ongoing maintenance for websites and applications?",
      answer:
        "Yes. I provide bug fixes, updates, backups, monitoring and ad-hoc technical support. The scope is agreed based on the platform and your needs.",
    },
    {
      question: "Do you support WordPress and custom-built applications?",
      answer:
        "Yes. I support WordPress websites, modern Next.js/React applications, Python/Node backends and cloud deployments.",
    },
  ],
  "technology-business-consulting": [
    {
      question: "When does a business need a technology consultant?",
      answer:
        "Common situations include choosing tools, planning a new digital product, controlling technology costs, digitising operations, reviewing an over-budget project or deciding whether to hire a development team.",
    },
    {
      question: "How is consulting different from hiring a developer?",
      answer:
        "Consulting focuses on decisions, priorities, architecture and roadmap before or during implementation. I can provide advisory support only, or also lead the design and build.",
    },
    {
      question: "Do you advise SMEs and established organizations?",
      answer:
        "Yes. I work with founders, SMEs, non-profits and established organizations in Kenya and internationally, adapting recommendations to your budget and context.",
    },
    {
      question: "What do you deliver after a consultation?",
      answer:
        "You receive clear, practical recommendations and, where appropriate, a scoped roadmap covering priorities, estimated effort, risks and next steps.",
    },
  ],
  "programming-ai-digital-skills-training": [
    {
      question: "Do I need experience to learn at TISH Academy?",
      answer:
        "No. Beginner pathways start with computer fundamentals and programming basics. Advanced pathways list their prerequisites clearly.",
    },
    {
      question: "How do I apply for TISH Academy?",
      answer:
        "Use the TISH Academy registration buttons on this page to open the official Google registration form. You can also request course information or join the waiting list through the academy page.",
    },
    {
      question: "Are classes available online and in Nairobi?",
      answer:
        "TISH Academy supports online and in-person options in Nairobi confirmed on application. Training is practical and project-based with mentorship.",
    },
    {
      question: "Will training guarantee me a job or income?",
      answer:
        "No. TISH Academy helps you build practical skills, projects, portfolio and career knowledge, but employment, freelance clients and income are not guaranteed.",
    },
  ],
};
