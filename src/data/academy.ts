export type PathwayStatus = "available" | "planned";
export type SkillLevel = "Beginner" | "Intermediate" | "Advanced" | "Beginner to Advanced";

export interface Pathway {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  level: SkillLevel;
  status: PathwayStatus;
  prerequisites: string[];
  curriculum: string[];
  outcomes: string[];
  tools: string[];
  projects: string[];
  relatedRoadmap?: string;
  keywords: string[];
}

export const academyBrand = {
  name: "TISH Academy",
  message: "Learn. Build. Earn.",
  tagline:
    "Practical technology training and mentorship for real-world projects, professional work, freelancing and digital business.",
  description:
    "TISH Academy is the technology education and mentorship platform under TISH (Daniel Mutinda), helping beginners and working professionals in Kenya and worldwide build practical digital skills through project-based learning.",
};

export const pathways: Pathway[] = [
  {
    slug: "computer-fundamentals-digital-literacy",
    title: "Computer Fundamentals & Digital Literacy",
    shortTitle: "Computer Fundamentals",
    tagline: "Start confidently from zero — understand computers, files, the internet and digital tools.",
    description:
      "A confidence-building foundation for complete beginners covering computer basics, file management, internet use, email, online safety and everyday digital tools.",
    level: "Beginner",
    status: "available",
    prerequisites: ["No prior experience required", "Access to a computer or smartphone"],
    curriculum: [
      "Computer hardware, operating systems and file management",
      "Using email, browsers, cloud storage and online forms",
      "Internet safety, passwords and responsible AI use",
      "Introduction to documents, spreadsheets and presentations",
      "Typing, organisation and basic troubleshooting",
    ],
    outcomes: [
      "Use a computer and the internet confidently",
      "Organise files, communicate professionally and stay safe online",
      "Prepare for programming and other digital skills pathways",
    ],
    tools: ["Windows / Linux / macOS", "Google Workspace", "Microsoft Office", "Web browser"],
    projects: ["Personal digital workspace setup", "Professional email and cloud folder system", "Digital safety checklist"],
    keywords: ["computer classes for beginners Kenya", "digital literacy training Nairobi", "basic computer skills"],
  },
  {
    slug: "programming-fundamentals",
    title: "Programming Fundamentals",
    shortTitle: "Programming Fundamentals",
    tagline: "Learn how code works through practical logic, problem-solving and small working programs.",
    description:
      "An introduction to programming concepts using beginner-friendly languages and exercises: variables, logic, loops, functions, data structures and problem solving.",
    level: "Beginner",
    status: "available",
    prerequisites: ["Basic computer literacy", "No prior coding experience required"],
    curriculum: [
      "Computational thinking and writing simple algorithms",
      "Variables, data types, conditionals and loops",
      "Functions, arrays, lists and objects",
      "Debugging, reading errors and testing small programs",
      "Building small console and web-based exercises",
    ],
    outcomes: [
      "Write readable programs using core programming concepts",
      "Break problems into logical steps and debug your code",
      "Choose your next pathway in web, mobile, AI or backend development",
    ],
    tools: ["JavaScript", "Python", "VS Code", "Browser developer tools"],
    projects: ["Number guessing game", "Simple calculator", "To-do list logic", "Student grade calculator"],
    relatedRoadmap: "frontend-developer",
    keywords: ["programming classes for beginners", "coding training Kenya", "learn programming Nairobi"],
  },
  {
    slug: "frontend-development",
    title: "Frontend Development",
    shortTitle: "Frontend Development",
    tagline: "Build responsive, accessible websites and interfaces users love to use.",
    description:
      "Learn to build modern web interfaces from scratch with HTML, CSS, JavaScript, React and Tailwind CSS, with a strong focus on real projects and responsive design.",
    level: "Beginner to Advanced",
    status: "available",
    prerequisites: ["Basic computer literacy", "Programming fundamentals is helpful but not mandatory"],
    curriculum: [
      "Semantic HTML, modern CSS and responsive layouts",
      "JavaScript fundamentals, DOM interaction and APIs",
      "React components, state, forms and routing",
      "Tailwind CSS, accessibility and performance basics",
      "Portfolio and deployable website projects",
    ],
    outcomes: [
      "Build responsive websites and interactive web applications",
      "Consume APIs and manage frontend state cleanly",
      "Publish a professional portfolio of live frontend projects",
    ],
    tools: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Tailwind CSS", "GitHub", "Vercel"],
    projects: ["Personal portfolio website", "Business landing page", "API-powered dashboard", "E-commerce storefront UI"],
    relatedRoadmap: "frontend-developer",
    keywords: ["web development courses in Kenya", "frontend developer training Nairobi", "HTML CSS JavaScript classes"],
  },
  {
    slug: "backend-development-databases",
    title: "Backend Development & Databases",
    shortTitle: "Backend & Databases",
    tagline: "Design APIs, model data and build the server-side systems behind real applications.",
    description:
      "Learn server-side programming, REST APIs, authentication, databases and system design using modern backend tools and real application scenarios.",
    level: "Intermediate",
    status: "available",
    prerequisites: ["Programming fundamentals", "Basic understanding of the web"],
    curriculum: [
      "Backend fundamentals with Node.js or Python/FastAPI",
      "REST API design, validation and authentication",
      "Relational databases, SQL and data modeling",
      "File storage, third-party integrations and security basics",
      "Testing, logging, deployment and performance basics",
    ],
    outcomes: [
      "Build secure REST APIs connected to databases",
      "Design clean data models and handle authentication",
      "Debug and deploy backend services confidently",
    ],
    tools: ["Node.js / FastAPI", "PostgreSQL / Supabase", "Postman", "Docker", "Git"],
    projects: ["REST API for a task manager", "Authentication and user roles system", "Database-backed inventory API", "Booking API"],
    relatedRoadmap: "backend-developer",
    keywords: ["backend development course Kenya", "API development training", "database course Nairobi"],
  },
  {
    slug: "full-stack-software-engineering",
    title: "Full-Stack Software Engineering",
    shortTitle: "Full-Stack Engineering",
    tagline: "Own a complete product from database and API to polished user interface and deployment.",
    description:
      "A comprehensive pathway combining frontend, backend, databases, DevOps fundamentals and product delivery through end-to-end projects.",
    level: "Intermediate",
    status: "available",
    prerequisites: ["Frontend basics", "Backend basics or equivalent experience"],
    curriculum: [
      "Full-stack architecture with Next.js and APIs",
      "Authentication, database design and server actions/routes",
      "Payments, file uploads, email and third-party integrations",
      "Git workflows, testing, security and performance",
      "Cloud deployment, monitoring and maintenance",
    ],
    outcomes: [
      "Plan and build complete full-stack applications",
      "Connect frontend, backend, databases and external services",
      "Deploy and maintain production-ready products",
    ],
    tools: ["Next.js", "TypeScript", "Node.js", "PostgreSQL / Supabase", "Docker", "Vercel / DigitalOcean"],
    projects: ["Full-stack SaaS starter", "Customer portal", "E-commerce platform", "Business management system"],
    relatedRoadmap: "full-stack-engineer",
    keywords: ["full stack developer training Kenya", "software engineering training Kenya", "full-stack course Nairobi"],
  },
  {
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    shortTitle: "Mobile App Development",
    tagline: "Build Android and iOS apps with Flutter and connect them to real backend services.",
    description:
      "Learn cross-platform mobile app development with Flutter and Dart, from UI layouts and state management to APIs, storage and publishing preparation.",
    level: "Beginner to Advanced",
    status: "available",
    prerequisites: ["Programming fundamentals", "A laptop capable of running Android Studio or VS Code"],
    curriculum: [
      "Dart fundamentals and Flutter widgets",
      "Responsive mobile layouts, navigation and state management",
      "Connecting apps to REST APIs and local storage",
      "Firebase/Supabase authentication and notifications",
      "Testing, debugging and app release preparation",
    ],
    outcomes: [
      "Build cross-platform Android and iOS apps with Flutter",
      "Connect mobile apps to secure backend APIs",
      "Prepare a portfolio app for testing and release",
    ],
    tools: ["Flutter", "Dart", "Android Studio / VS Code", "Firebase / Supabase", "Git"],
    projects: ["Personal finance tracker app", "Campus or business directory app", "Service booking app", "AI assistant companion app"],
    relatedRoadmap: "mobile-developer",
    keywords: ["mobile app development courses Kenya", "Flutter training Nairobi", "Android app development class"],
  },
  {
    slug: "artificial-intelligence-prompt-engineering",
    title: "Artificial Intelligence & Prompt Engineering",
    shortTitle: "AI & Prompt Engineering",
    tagline: "Use modern AI tools effectively and responsibly to learn, create and solve problems.",
    description:
      "A practical introduction to artificial intelligence, large language models and prompt engineering for everyday productivity, research, content and business work.",
    level: "Beginner",
    status: "available",
    prerequisites: ["Basic computer and internet skills", "No programming experience required"],
    curriculum: [
      "How modern AI and large language models work at a practical level",
      "Prompt structure: context, role, constraints, examples and iteration",
      "Using AI for research, writing, analysis and planning",
      "AI safety, verification, data privacy and responsible use",
      "Building repeatable prompt workflows for common tasks",
    ],
    outcomes: [
      "Write clear, effective prompts for different tasks",
      "Evaluate AI outputs critically and use them responsibly",
      "Apply AI tools to improve study, work and business productivity",
    ],
    tools: ["ChatGPT", "Claude", "Gemini", "NotebookLM", "Canva AI", "Google Workspace"],
    projects: ["Personal AI productivity workflow", "Prompt library for a business task", "AI-assisted research report"],
    relatedRoadmap: "ai-automation-specialist",
    keywords: ["artificial intelligence training Kenya", "AI courses Nairobi", "prompt engineering training"],
  },
  {
    slug: "ai-assisted-software-development",
    title: "AI-Assisted Software Development",
    shortTitle: "AI-Assisted Development",
    tagline: "Ship better software faster by pairing your engineering skills with modern AI coding tools.",
    description:
      "Learn a disciplined workflow for using AI coding assistants to plan features, write code, debug, review and document software without sacrificing quality.",
    level: "Intermediate",
    status: "available",
    prerequisites: ["Programming fundamentals", "Basic web or software development experience"],
    curriculum: [
      "How AI coding assistants fit into professional development workflows",
      "Writing technical briefs, constraints and acceptance criteria",
      "Using AI for scaffolding, refactoring, tests and debugging",
      "Reviewing AI-generated code for security and correctness",
      "Documentation, code review and responsible AI practices",
    ],
    outcomes: [
      "Use AI tools to accelerate real development tasks",
      "Review and improve AI-generated code critically",
      "Build projects faster while maintaining quality and ownership",
    ],
    tools: ["VS Code", "GitHub Copilot / Cursor / ChatGPT / Claude", "Git", "Testing frameworks"],
    projects: ["AI-assisted web feature implementation", "Automated test suite draft", "Code review checklist with AI workflow"],
    relatedRoadmap: "full-stack-engineer",
    keywords: ["AI assisted coding training", "AI for developers course Kenya", "programming with AI tools"],
  },
  {
    slug: "ai-business-automation",
    title: "AI & Business Automation",
    shortTitle: "AI Business Automation",
    tagline: "Automate repetitive work and build AI workflows that solve practical business problems.",
    description:
      "Learn to map business processes, integrate AI tools and APIs, and build automation systems that save time and improve customer follow-up.",
    level: "Beginner to Advanced",
    status: "available",
    prerequisites: ["Basic computer skills", "Programming fundamentals is helpful for advanced projects"],
    curriculum: [
      "Mapping business workflows and finding automation opportunities",
      "Connecting apps with webhooks, APIs and automation platforms",
      "AI chatbots and assistants for customer support and lead capture",
      "Automating content, reporting, invoicing and follow-up workflows",
      "Testing, safety, cost control and measuring business impact",
    ],
    outcomes: [
      "Identify and document useful automation opportunities",
      "Build practical AI and no-code/low-code business workflows",
      "Integrate AI assistants with business data and processes",
    ],
    tools: ["OpenAI / Claude APIs", "n8n / Make", "Google Apps Script", "Notion", "Webhooks", "Supabase"],
    projects: ["Automated lead follow-up workflow", "AI customer support assistant", "Business report automation", "Invoice reminder workflow"],
    relatedRoadmap: "ai-automation-specialist",
    keywords: ["AI automation course Kenya", "business automation training Nairobi", "AI chatbot training"],
  },
  {
    slug: "ui-ux-product-design",
    title: "UI/UX & Product Design",
    shortTitle: "UI/UX & Product Design",
    tagline: "Design clear, useful digital products from user research and wireframes to polished interfaces.",
    description:
      "A practical product design pathway covering UX thinking, user flows, wireframing, visual design, prototyping and design systems using Figma and modern UI principles.",
    level: "Beginner",
    status: "available",
    prerequisites: ["No design experience required", "Access to a computer for design work"],
    curriculum: [
      "User research, problem framing and product discovery",
      "User flows, information architecture and wireframing",
      "Visual hierarchy, typography, colour and accessibility",
      "Figma prototyping and interactive design",
      "Design systems, handoff and portfolio presentation",
    ],
    outcomes: [
      "Design clear user flows and responsive interfaces",
      "Create polished prototypes in Figma",
      "Present design decisions in a professional portfolio",
    ],
    tools: ["Figma", "Excalidraw", "Notion", "Unsplash", "Design systems"],
    projects: ["Mobile app redesign case study", "SaaS dashboard UI", "Landing page design system", "Usability review report"],
    relatedRoadmap: "ui-ux-designer",
    keywords: ["UI UX design course Kenya", "product design training Nairobi", "Figma classes"],
  },
  {
    slug: "git-github-version-control",
    title: "Git, GitHub & Version Control",
    shortTitle: "Git, GitHub & Version Control",
    tagline: "Track your code professionally, collaborate on teams and build a credible GitHub presence.",
    description:
      "Learn Git fundamentals and GitHub workflows used by professional software teams, including commits, branches, pull requests, collaboration and open-source basics.",
    level: "Beginner",
    status: "planned",
    prerequisites: ["Basic programming familiarity", "A computer with internet access"],
    curriculum: [
      "Git fundamentals: staging, commits, history and diffs",
      "Branching, merging and resolving conflicts",
      "GitHub repositories, issues and pull requests",
      "Collaboration workflows and code review basics",
      "GitHub profile and project presentation best practices",
    ],
    outcomes: [
      "Manage code changes confidently with Git",
      "Collaborate on GitHub repositories using professional workflows",
      "Present projects clearly through a well-structured GitHub profile",
    ],
    tools: ["Git", "GitHub", "VS Code", "GitHub Actions basics"],
    projects: ["Version-controlled personal project", "Collaborative pull request exercise", "Professional GitHub profile"],
    keywords: ["Git and GitHub course Kenya", "version control training", "learn Git"],
  },
  {
    slug: "linux-cloud-computing-devops",
    title: "Linux, Cloud Computing & DevOps",
    shortTitle: "Linux, Cloud & DevOps",
    tagline: "Understand servers, Linux, cloud deployment and the practical foundations of DevOps.",
    description:
      "A hands-on introduction to Linux command-line basics, servers, cloud hosting, containers, deployment workflows and monitoring.",
    level: "Intermediate",
    status: "planned",
    prerequisites: ["Basic programming or IT experience", "Familiarity with using a computer terminal is helpful"],
    curriculum: [
      "Linux filesystem, permissions and essential commands",
      "Networking basics, SSH, domains and DNS",
      "Cloud servers, deployment and environment configuration",
      "Docker containers and simple CI/CD pipelines",
      "Monitoring, backups and troubleshooting production services",
    ],
    outcomes: [
      "Navigate and administer a Linux server confidently",
      "Deploy and troubleshoot applications on cloud infrastructure",
      "Use containers and basic CI/CD workflows",
    ],
    tools: ["Linux", "Ubuntu", "Docker", "DigitalOcean / AWS", "GitHub Actions", "Nginx"],
    projects: ["Deploy a web app to a Linux VPS", "Dockerized full-stack application", "Automated deployment workflow"],
    keywords: ["Linux course Kenya", "cloud computing training Nairobi", "DevOps classes Kenya"],
  },
  {
    slug: "website-hosting-deployment",
    title: "Website Hosting & Deployment",
    shortTitle: "Website Hosting & Deployment",
    tagline: "Take websites and applications live with proper domains, hosting, HTTPS and maintenance.",
    description:
      "A practical course on hosting websites and modern web applications, connecting domains, managing DNS, deploying updates and keeping sites secure.",
    level: "Beginner",
    status: "planned",
    prerequisites: ["Basic computer skills", "Some experience building or managing a website is helpful"],
    curriculum: [
      "Domains, DNS records, subdomains and email configuration",
      "Shared hosting, VPS hosting and modern platform hosting",
      "Deploying static sites and Next.js applications",
      "HTTPS, SSL certificates, backups and security basics",
      "Monitoring uptime, troubleshooting and maintenance",
    ],
    outcomes: [
      "Publish a website to the internet confidently",
      "Configure domains, DNS and HTTPS correctly",
      "Maintain and troubleshoot live websites",
    ],
    tools: ["Vercel", "Netlify", "Truehost / cPanel", "Cloudflare", "DigitalOcean", "GitHub"],
    projects: ["Deploy a business website", "Domain and DNS configuration exercise", "Website maintenance checklist"],
    keywords: ["web hosting training Kenya", "deployment course Nairobi", "domain and hosting classes"],
  },
  {
    slug: "wordpress-website-development",
    title: "WordPress & Website Development",
    shortTitle: "WordPress Development",
    tagline: "Build professional business websites with WordPress, themes, plugins and client-ready workflows.",
    description:
      "Learn to plan, build, customise and maintain WordPress websites for businesses, organisations and entrepreneurs.",
    level: "Beginner",
    status: "available",
    prerequisites: ["Basic computer literacy", "No coding experience required"],
    curriculum: [
      "WordPress setup, hosting and site planning",
      "Themes, page builders, plugins and site structure",
      "Business website pages, blogs, forms and SEO basics",
      "WooCommerce and e-commerce foundations",
      "Maintenance, backups, security and client handover",
    ],
    outcomes: [
      "Build a complete professional WordPress website",
      "Customise themes and choose the right plugins safely",
      "Manage, maintain and hand over websites for clients",
    ],
    tools: ["WordPress", "Elementor / Gutenberg", "WooCommerce", "cPanel / Truehost", "LocalWP"],
    projects: ["Business website", "Portfolio or blog", "Small WooCommerce store", "Client maintenance checklist"],
    keywords: ["WordPress course Kenya", "website design training Nairobi", "WordPress developer training"],
  },
  {
    slug: "software-testing-debugging",
    title: "Software Testing & Debugging",
    shortTitle: "Testing & Debugging",
    tagline: "Find bugs systematically and deliver software you can trust.",
    description:
      "Learn practical techniques for preventing, finding and fixing software defects across frontend, backend and APIs.",
    level: "Intermediate",
    status: "planned",
    prerequisites: ["Programming fundamentals", "Basic web development experience"],
    curriculum: [
      "Reading errors, stack traces and debugging tools",
      "Manual testing plans, test cases and edge cases",
      "Unit and integration testing fundamentals",
      "API testing with Postman and automated scripts",
      "Quality checklists and bug reporting",
    ],
    outcomes: [
      "Debug code methodically across the stack",
      "Design and run practical test cases",
      "Improve release quality and confidence",
    ],
    tools: ["Browser DevTools", "Postman", "Jest / pytest", "GitHub Issues"],
    projects: ["Debug an existing application", "API test collection", "Test plan for a booking system", "Bug report portfolio"],
    keywords: ["software testing course Kenya", "QA training Nairobi", "debugging course"],
  },
  {
    slug: "freelancing-client-acquisition",
    title: "Freelancing & Client Acquisition",
    shortTitle: "Freelancing & Clients",
    tagline: "Turn your technical skills into professional services, proposals and long-term clients.",
    description:
      "Practical business skills for developers and designers: positioning, proposals, pricing, communication, project delivery and client retention.",
    level: "Beginner",
    status: "available",
    prerequisites: ["At least one practical digital skill or project", "Willingness to communicate with clients"],
    curriculum: [
      "Choosing a niche and defining your service offer",
      "Portfolio and profile setup for freelance platforms and direct outreach",
      "Proposals, scoping and pricing projects responsibly",
      "Client communication, contracts and managing expectations",
      "Delivery, reviews, referrals and repeat business",
    ],
    outcomes: [
      "Present a clear professional service offer",
      "Write scope-based proposals and price projects thoughtfully",
      "Manage client communication and project delivery professionally",
    ],
    tools: ["LinkedIn", "GitHub", "Google Docs", "Notion", "WhatsApp Business", "Figma"],
    projects: ["Service one-pager", "Sample proposal and scope document", "Freelance portfolio profile", "Client onboarding checklist"],
    keywords: ["freelancing course Kenya", "freelance developer training", "client acquisition training"],
  },
  {
    slug: "technology-entrepreneurship-digital-monetization",
    title: "Technology Entrepreneurship & Digital Monetization",
    shortTitle: "Tech Entrepreneurship",
    tagline: "Turn digital skills into products, services and sustainable business opportunities.",
    description:
      "Learn how to identify problems, validate digital product ideas, launch small products and build sustainable revenue streams with technology.",
    level: "Beginner to Advanced",
    status: "available",
    prerequisites: ["No prior business experience required", "Technology or professional skills are helpful"],
    curriculum: [
      "Finding real problems and validating ideas with potential customers",
      "Business models, pricing and basic financial planning",
      "Building an MVP and launching lean digital products",
      "Digital marketing, content and sales essentials",
      "Legal basics, operations and responsible business growth",
    ],
    outcomes: [
      "Evaluate a digital business idea critically",
      "Plan and launch a practical digital product or service",
      "Understand pricing, marketing and basic business operations",
    ],
    tools: ["Notion", "Google Workspace", "Canva", "Figma", "Stripe / Paystack / M-Pesa integrations (where applicable)"],
    projects: ["Business model canvas", "MVP launch plan", "Pricing and revenue model", "Landing page and customer validation survey"],
    keywords: ["digital business training Kenya", "tech entrepreneurship course", "digital monetization training"],
  },
];

export function getPathway(slug: string) {
  return pathways.find((pathway) => pathway.slug === slug);
}

export interface RoadmapModule {
  id: string;
  title: string;
  description: string;
  topics: string[];
  exercise: string;
  milestone: string;
}

export interface Roadmap {
  slug: string;
  title: string;
  role: string;
  description: string;
  level: SkillLevel;
  pathwaySlug: string;
  modules: RoadmapModule[];
}

export const roadmaps: Roadmap[] = [
  {
    slug: "frontend-developer",
    title: "Frontend Developer Roadmap",
    role: "Frontend Developer",
    description:
      "A structured beginner-to-job-ready path from first web page to responsive, API-driven React applications.",
    level: "Beginner to Advanced",
    pathwaySlug: "frontend-development",
    modules: [
      {
        id: "fe-1",
        title: "Web Foundations",
        description: "Understand how the web works and build your first accessible HTML pages.",
        topics: ["Browser and HTTP basics", "Semantic HTML", "CSS box model", "Responsive layout"],
        exercise: "Build a mobile-first personal profile page using semantic HTML and CSS.",
        milestone: "A responsive profile page deployed online.",
      },
      {
        id: "fe-2",
        title: "JavaScript Fundamentals",
        description: "Learn programming logic and make pages interactive.",
        topics: ["Variables and data types", "Functions and scope", "Arrays and objects", "DOM events"],
        exercise: "Build a to-do list with filtering and local storage.",
        milestone: "A working interactive to-do application.",
      },
      {
        id: "fe-3",
        title: "Modern CSS & Tooling",
        description: "Create polished interfaces with modern layout and styling tools.",
        topics: ["Flexbox and Grid", "Tailwind CSS", "Design tokens", "Accessibility basics"],
        exercise: "Recreate a business landing page with accessible components.",
        milestone: "A professional responsive landing page.",
      },
      {
        id: "fe-4",
        title: "React & APIs",
        description: "Build component-based applications that consume real data.",
        topics: ["Components and props", "State and effects", "Forms and validation", "Fetching REST APIs"],
        exercise: "Build a weather or movie dashboard with loading and error states.",
        milestone: "An API-powered React application.",
      },
      {
        id: "fe-5",
        title: "Portfolio & Deployment",
        description: "Package your work, deploy it and present your skills confidently.",
        topics: ["Next.js basics", "Performance", "GitHub portfolio", "Deployment and domains"],
        exercise: "Publish a portfolio with three documented projects and live links.",
        milestone: "Live portfolio ready for clients or employers.",
      },
    ],
  },
  {
    slug: "backend-developer",
    title: "Backend Developer Roadmap",
    role: "Backend Developer",
    description:
      "Learn to design APIs, model data and run reliable server-side applications from development to deployment.",
    level: "Intermediate",
    pathwaySlug: "backend-development-databases",
    modules: [
      {
        id: "be-1",
        title: "Programming & Web Basics",
        description: "Build a solid programming base and understand how web requests work.",
        topics: ["Language fundamentals", "HTTP and REST", "JSON and status codes", "Command line basics"],
        exercise: "Create a small command-line tool and call a public API with code.",
        milestone: "Working small program that calls an external API.",
      },
      {
        id: "be-2",
        title: "APIs & Validation",
        description: "Design and build your first robust API endpoints.",
        topics: ["Routing", "Request validation", "Error handling", "Authentication basics"],
        exercise: "Build a task management API with CRUD endpoints and validation.",
        milestone: "Tested REST API documented in a README.",
      },
      {
        id: "be-3",
        title: "Databases & Data Modeling",
        description: "Store and query data properly using relational databases.",
        topics: ["SQL queries", "Schema design", "Relationships", "Migrations and seeding"],
        exercise: "Connect the task API to PostgreSQL or Supabase with users and tasks.",
        milestone: "Persistent database-backed API.",
      },
      {
        id: "be-4",
        title: "Security & Integrations",
        description: "Protect APIs and integrate external services.",
        topics: ["Password hashing and sessions/JWT", "Roles and permissions", "File uploads", "Email and payment webhooks"],
        exercise: "Add authentication and role-based access to the API.",
        milestone: "Secured API with user authentication.",
      },
      {
        id: "be-5",
        title: "Testing & Deployment",
        description: "Ship your backend with confidence and keep it healthy.",
        topics: ["API testing", "Environment variables", "Docker basics", "Logging and deployment"],
        exercise: "Deploy the API with tests and environment-based configuration.",
        milestone: "Live, tested backend service.",
      },
    ],
  },
  {
    slug: "full-stack-engineer",
    title: "Full-Stack Engineer Roadmap",
    role: "Full-Stack Software Engineer",
    description:
      "Combine frontend, backend and deployment skills to build and ship complete software products.",
    level: "Intermediate",
    pathwaySlug: "full-stack-software-engineering",
    modules: [
      {
        id: "fs-1",
        title: "Frontend Foundation",
        description: "Build clean responsive interfaces with HTML, CSS, JavaScript and React.",
        topics: ["HTML/CSS", "JavaScript", "React basics", "Responsive UI"],
        exercise: "Create a responsive multi-page product landing experience.",
        milestone: "Polished responsive frontend.",
      },
      {
        id: "fs-2",
        title: "Backend & Data",
        description: "Build APIs and connect them to secure databases.",
        topics: ["REST APIs", "Authentication", "SQL and schema design", "Server validation"],
        exercise: "Create a full CRUD API with users and protected routes.",
        milestone: "Database-backed API with auth.",
      },
      {
        id: "fs-3",
        title: "Integration & Product Features",
        description: "Connect everything into a real product workflow.",
        topics: ["Next.js full-stack patterns", "File uploads", "Payments/email integrations", "Search and filters"],
        exercise: "Build a booking or inventory system with authentication and admin views.",
        milestone: "Working full-stack MVP.",
      },
      {
        id: "fs-4",
        title: "Quality & DevOps Basics",
        description: "Test, secure and deploy your product.",
        topics: ["Testing", "Git workflows", "Docker basics", "CI/CD and environment config"],
        exercise: "Add tests and deploy via a repeatable workflow.",
        milestone: "Tested and deployed full-stack product.",
      },
      {
        id: "fs-5",
        title: "Product Delivery & Portfolio",
        description: "Present a complete product like a professional engineer.",
        topics: ["Architecture documentation", "Performance", "Monitoring", "Case study writing"],
        exercise: "Publish a full case study with screenshots, live link and architecture notes.",
        milestone: "Portfolio-ready full-stack case study.",
      },
    ],
  },
  {
    slug: "mobile-developer",
    title: "Mobile Developer Roadmap",
    role: "Mobile App Developer",
    description:
      "Progress from mobile UI fundamentals to API-connected Flutter applications ready for testing and release.",
    level: "Beginner to Advanced",
    pathwaySlug: "mobile-application-development",
    modules: [
      {
        id: "mo-1",
        title: "Dart & Flutter Fundamentals",
        description: "Set up your tools and learn the building blocks of Flutter apps.",
        topics: ["Dart syntax", "Widgets and layouts", "Navigation", "Assets and theming"],
        exercise: "Build a multi-screen personal profile app.",
        milestone: "Runnable Flutter UI with navigation.",
      },
      {
        id: "mo-2",
        title: "State & Local Data",
        description: "Make apps interactive and persist data on the device.",
        topics: ["State management basics", "Forms and validation", "Lists and search", "Local storage"],
        exercise: "Build a notes or expense tracking app with saved entries.",
        milestone: "Interactive app that stores user data locally.",
      },
      {
        id: "mo-3",
        title: "APIs & Backend",
        description: "Connect your app to real services and authentication.",
        topics: ["HTTP requests", "JSON models", "Authentication", "Error and loading states"],
        exercise: "Build an app that consumes a public or custom API.",
        milestone: "API-connected mobile app.",
      },
      {
        id: "mo-4",
        title: "Testing & Release Prep",
        description: "Prepare a reliable app for users and app store review.",
        topics: ["Debugging", "Basic widget tests", "App icons and splash screens", "Release readiness checklist"],
        exercise: "Polish and package a portfolio app for Android testing.",
        milestone: "Release-ready portfolio application.",
      },
    ],
  },
  {
    slug: "ai-automation-specialist",
    title: "AI Automation Specialist Roadmap",
    role: "AI & Automation Specialist",
    description:
      "Learn AI prompting, business workflow analysis and practical automation systems for real organizations.",
    level: "Beginner to Advanced",
    pathwaySlug: "ai-business-automation",
    modules: [
      {
        id: "ai-1",
        title: "AI Fundamentals & Prompting",
        description: "Understand AI capabilities, limits and effective prompt patterns.",
        topics: ["LLM basics", "Prompt structure", "Verification and safety", "AI for research and content"],
        exercise: "Build a reusable prompt library for five business tasks.",
        milestone: "Documented AI productivity workflow.",
      },
      {
        id: "ai-2",
        title: "Process Mapping & Automation",
        description: "Find valuable workflows and design reliable automations.",
        topics: ["Workflow mapping", "Triggers and actions", "Webhooks", "No-code/low-code automation"],
        exercise: "Automate a lead capture to notification workflow.",
        milestone: "Working simple automation.",
      },
      {
        id: "ai-3",
        title: "AI Assistants & Integrations",
        description: "Connect AI to business data and communication channels.",
        topics: ["Chatbot flows", "Knowledge bases", "APIs", "Human handoff and logging"],
        exercise: "Build a customer FAQ assistant prototype.",
        milestone: "Functional AI assistant prototype.",
      },
      {
        id: "ai-4",
        title: "Business Impact & Delivery",
        description: "Package automation as a reliable service.",
        topics: ["Cost monitoring", "Failure handling", "Security and privacy", "Client handover documentation"],
        exercise: "Write an automation proposal with scope, risks and maintenance plan.",
        milestone: "Client-ready automation case study.",
      },
    ],
  },
  {
    slug: "ui-ux-designer",
    title: "UI/UX Designer Roadmap",
    role: "UI/UX & Product Designer",
    description:
      "Develop research, interaction design, visual design and portfolio skills for digital products.",
    level: "Beginner to Advanced",
    pathwaySlug: "ui-ux-product-design",
    modules: [
      {
        id: "ux-1",
        title: "UX Foundations",
        description: "Learn how to understand users and frame product problems.",
        topics: ["User research", "Problem statements", "Personas", "User journeys"],
        exercise: "Research a real business and document a clear user problem.",
        milestone: "Research summary and problem statement.",
      },
      {
        id: "ux-2",
        title: "Structure & Wireframes",
        description: "Turn user needs into clear information architecture and flows.",
        topics: ["User flows", "Information architecture", "Low-fidelity wireframes", "Usability principles"],
        exercise: "Create wireframes for a mobile booking flow.",
        milestone: "Complete wireframe flow.",
      },
      {
        id: "ux-3",
        title: "Visual Design & Prototyping",
        description: "Design polished interfaces and interactive prototypes in Figma.",
        topics: ["Typography and colour", "Layout and hierarchy", "Components and variants", "Clickable prototypes"],
        exercise: "Design high-fidelity screens and prototype the core flow in Figma.",
        milestone: "Interactive high-fidelity prototype.",
      },
      {
        id: "ux-4",
        title: "Design Systems & Portfolio",
        description: "Create consistent designs and present your thinking compellingly.",
        topics: ["Reusable components", "Accessibility checks", "Developer handoff", "Case study presentation"],
        exercise: "Publish a portfolio case study with research, wireframes and final design.",
        milestone: "Professional UI/UX case study.",
      },
    ],
  },
];

export function getRoadmap(slug: string) {
  return roadmaps.find((roadmap) => roadmap.slug === slug);
}

export interface AcademyProjectIdea {
  slug: string;
  title: string;
  level: SkillLevel;
  category: string;
  description: string;
  skills: string[];
  technologies: string[];
}

export const academyProjects: AcademyProjectIdea[] = [
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio Website",
    level: "Beginner",
    category: "Web",
    description: "A responsive portfolio presenting your bio, skills, projects, contact form and downloadable CV.",
    skills: ["HTML/CSS", "Responsive design", "Content presentation", "Deployment"],
    technologies: ["HTML", "CSS", "JavaScript", "Vercel / Netlify"],
  },
  {
    slug: "business-website",
    title: "Business Website",
    level: "Beginner",
    category: "Web",
    description: "A professional multi-section website for a local business with services, gallery, testimonials section and inquiry form.",
    skills: ["Requirements gathering", "UI layout", "Forms", "SEO basics"],
    technologies: ["Next.js or WordPress", "Tailwind CSS", "Contact form"],
  },
  {
    slug: "ecommerce-platform",
    title: "E-commerce Platform",
    level: "Intermediate",
    category: "Full-Stack",
    description: "An online store with product catalogue, cart, checkout, orders and admin product management.",
    skills: ["Data modeling", "Authentication", "Payments", "Dashboard design"],
    technologies: ["Next.js", "PostgreSQL / Supabase", "Payment API", "Tailwind CSS"],
  },
  {
    slug: "mobile-finance-app",
    title: "Mobile Finance Tracker",
    level: "Beginner to Advanced",
    category: "Mobile",
    description: "A cross-platform mobile app for tracking income, expenses, budgets and simple reports.",
    skills: ["Mobile UI", "State management", "Local storage", "Charts"],
    technologies: ["Flutter", "Dart", "SQLite / Supabase"],
  },
  {
    slug: "business-management-system",
    title: "Business Management System",
    level: "Intermediate",
    category: "Full-Stack",
    description: "A web system for inventory, customers, invoices, staff roles and business reporting.",
    skills: ["CRUD", "Role-based access", "Reporting", "Workflow design"],
    technologies: ["Next.js", "FastAPI or Node.js", "PostgreSQL"],
  },
  {
    slug: "ai-chatbot",
    title: "AI Chatbot",
    level: "Intermediate",
    category: "AI",
    description: "A website or WhatsApp-style assistant that answers common questions using a controlled knowledge base.",
    skills: ["Prompt design", "API integration", "Conversation flows", "Safety and logging"],
    technologies: ["OpenAI / Claude API", "Next.js or n8n", "Supabase"],
  },
  {
    slug: "business-automation-system",
    title: "Business Automation System",
    level: "Intermediate",
    category: "AI & Automation",
    description: "An automation workflow that captures leads, sends notifications, creates records and follows up automatically.",
    skills: ["Workflow mapping", "Webhooks", "Email/WhatsApp integrations", "Error handling"],
    technologies: ["n8n / Make", "Google Apps Script", "Notion / Airtable", "Webhooks"],
  },
  {
    slug: "rest-api",
    title: "REST API",
    level: "Beginner to Advanced",
    category: "Backend",
    description: "A documented, authenticated API with validation, database persistence and automated tests.",
    skills: ["API design", "Databases", "Authentication", "Testing"],
    technologies: ["FastAPI or Node.js", "PostgreSQL", "Postman", "Docker"],
  },
  {
    slug: "database-application",
    title: "Database-Driven Application",
    level: "Beginner to Advanced",
    category: "Backend",
    description: "A practical system such as a booking, clinic, school or inventory app with search, filters and reports.",
    skills: ["Schema design", "Relationships", "Queries", "Admin UI"],
    technologies: ["React / Vue / Next.js", "SQL", "Supabase / PostgreSQL"],
  },
  {
    slug: "full-stack-saas",
    title: "Full-Stack SaaS Product",
    level: "Advanced",
    category: "Full-Stack",
    description: "A subscription-style web product with onboarding, authentication, core workflow, billing and admin controls.",
    skills: ["Product thinking", "Multi-user data", "Payments", "Deployment", "Maintenance"],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Stripe / Paystack"],
  },
];

export const admissionsInfo = {
  cohorts: [] as { name: string; startDate: string; deadline: string; spaces?: string }[],
  nextCohortNote:
    "Upcoming cohort dates are shared with applicants after interest is confirmed. Apply or join the waiting list to receive the next confirmed intake.",
  applicationDeadlineNote: "Application deadlines are communicated per cohort to applicants.",
  durationNote: "Duration varies by pathway and learning format. Exact timelines are confirmed during consultation.",
  feesNote: "Training fees are shared after a pathway consultation. No fee is collected through this website.",
  formatNote: "Online and in-person training options in Nairobi are confirmed on application, subject to pathway.",
  entryRequirementsNote:
    "Beginner pathways require basic computer literacy and access to a computer. Intermediate pathways list specific prerequisites.",
  equipmentNote: "A working laptop or desktop computer and reliable internet connection are recommended.",
  spacesNote: "Only a limited number of students are accepted per cohort to protect mentorship quality.",
  applicationProcess: [
    "Submit your application using the official TISH Academy application form.",
    "TISH reviews your background, goals and pathway fit.",
    "If there is a fit, you are invited for a short consultation or assessment.",
    "Accepted students receive confirmed dates, fees, equipment guidance and next steps.",
  ],
};

export const careerResources = [
  {
    title: "Build a professional portfolio",
    description: "Present 3 focused projects with problem, approach, screenshots, live links and what you personally built.",
  },
  {
    title: "Create a strong GitHub profile",
    description: "Use clear repositories, README files, commit history and pinned projects that match your target role.",
  },
  {
    title: "LinkedIn personal branding",
    description: "Use a clear headline, skills, project links and consistent posts showing what you are learning and building.",
  },
  {
    title: "Prepare a professional CV",
    description: "Keep it concise, results-focused and tailored to the role, highlighting projects, tools and relevant experience.",
  },
  {
    title: "Find freelance clients",
    description: "Combine a clear niche, proof of work, direct outreach, referrals and trustworthy communication.",
  },
  {
    title: "Price software projects",
    description: "Scope deliverables, estimate time, account for revisions and support, and use clear milestones.",
  },
  {
    title: "Technical interview preparation",
    description: "Practice fundamentals, problem-solving explanations, project walkthroughs and practical coding tasks.",
  },
  {
    title: "Remote work opportunities",
    description: "Communicate clearly in writing, manage time independently and build a portfolio that works across time zones.",
  },
  {
    title: "Build and launch digital products",
    description: "Validate a small problem, build an MVP, collect user feedback and improve before expanding.",
  },
  {
    title: "Start a technology business",
    description: "Understand customers, pricing, operations, delivery and responsible growth — with realistic expectations.",
  },
];

export const instructorHighlights = {
  name: "Daniel Mutinda (TISH)",
  title: "Founder & Lead Instructor, TISH Academy",
  bio: [
    "Daniel Mutinda — known as TISH — is a full-stack software engineer, product builder, technology consultant and educator with a background spanning technology, finance and business.",
    "He builds and maintains real-world products across telecommunications, AI, agritech, professional services and marketplaces, and teaches through practical, project-based mentorship.",
  ],
  expertise: [
    "Full-stack software engineering",
    "Artificial intelligence and business automation",
    "Product development and UI/UX",
    "Telecommunications and VoIP systems",
    "Cloud infrastructure and technical support",
    "Technology and business consulting",
    "Finance and entrepreneurship",
  ],
  projects: ["callhub360", "farmmall", "sabbyai"],
};

export const academyFaqs = [
  {
    question: "Who is TISH Academy for?",
    answer:
      "TISH Academy is for complete beginners, students, career changers, developers upgrading their skills, entrepreneurs and teams who want practical technology skills taught through real projects.",
  },
  {
    question: "Do I need prior programming experience?",
    answer:
      "No. Computer Fundamentals, Computer Literacy, Programming Fundamentals and UI/UX pathways are beginner-friendly. Intermediate pathways such as backend and full-stack list their prerequisites clearly on each course page.",
  },
  {
    question: "How do I apply for a cohort?",
    answer:
      "Use any Apply for Next Cohort button to open the official TISH Academy Google registration form. If cohort dates are not yet announced, join the waiting list or request course information and you will be contacted when the next intake is confirmed.",
  },
  {
    question: "How much does training cost?",
    answer:
      "Fees vary by pathway and format. Fees are shared after a pathway consultation and are not collected through this website. Request course information to discuss current options.",
  },
  {
    question: "What is the training format?",
    answer:
      "Training is practical and project-based, with online and in-person options in Nairobi confirmed on application. Students work through guided modules, exercises and portfolio projects with mentorship.",
  },
  {
    question: "Will I get a job or guaranteed income after training?",
    answer:
      "No. TISH Academy helps you build practical skills, projects, professional presentation and career knowledge, but does not guarantee employment, clients or income. Your results depend on your effort, quality of work and market conditions.",
  },
  {
    question: "What equipment do I need?",
    answer:
      "A working laptop or desktop computer and reliable internet are recommended. Some introductory digital literacy activities can be practised on a smartphone.",
  },
  {
    question: "Can I learn before paying or applying?",
    answer:
      "Yes. Explore the free learning roadmaps on this page without registration. You can also use the free resource centre, learning tools, project ideas and quizzes to start learning right away.",
  },
];

export interface AcademyTestimonial {
  quote: string;
  name: string;
  program: string;
}

export const academyTestimonials: AcademyTestimonial[] = [];
export const academyStudentProjects: { title: string; description: string; author: string }[] = [];
export const academySuccessStories: { title: string; description: string }[] = [];
export const academyCommunityActivities: { title: string; description: string }[] = [];

export const academyLeadInterests = [
  { value: "apply-next-cohort", label: "Apply for Next Cohort" },
  { value: "waiting-list", label: "Join the Waiting List" },
  { value: "course-information", label: "Request Course Information" },
  { value: "career-consultation", label: "Book a Free Career Consultation" },
  { value: "join-community", label: "Join the TISH Academy Community" },
  { value: "intro-class", label: "Introductory Class Interest" },
  { value: "general-question", label: "General Academy Question" },
];

export const computerLiteracyLevels = [
  "Complete beginner",
  "Basic computer use",
  "Comfortable with computers and internet",
  "Experienced with some coding",
];

export const educationBackgrounds = [
  "Secondary school / high school",
  "Certificate / diploma",
  "Undergraduate / bachelor's degree",
  "Postgraduate",
  "Self-taught / other",
  "Prefer not to say",
];
