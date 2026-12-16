export interface Project {
  slug: string;
  name: string;
  category: string;
  categoryGroup: string;
  tagline: string;
  description: string;
  problem: string;
  approach: string;
  challenges: string[];
  contribution: string[];
  outcomes: string[];
  techStack: string[];
  logo: string;
  image?: string;
  imageAlt?: string;
  link: string;
  linkLabel: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "callhub360",
    name: "CallHub360",
    category: "Telecommunications & VoIP",
    categoryGroup: "Telecom & VoIP",
    tagline: "A calling platform for international call termination, built on scalable microservices and WebRTC audio.",
    description:
      "A comprehensive calling platform engineered specifically for terminating international calls. Built with a highly scalable microservice architecture, it handles cross-border communication with crystal-clear WebRTC audio integration.",
    problem:
      "International call termination requires a reliable, scalable platform that can route calls across borders while maintaining clear audio quality and resilient backend services.",
    approach:
      "I engineered a calling platform around a microservice architecture, combining a modern web frontend, high-performance backend services, a Flutter client and WebRTC/FreePBX voice integration, all containerised for deployment.",
    challenges: [
      "Coordinating low-latency voice across WebRTC, FreePBX and backend services",
      "Designing scalable microservice boundaries for cross-border call routing",
      "Maintaining reliable call quality and consistent deployment with Docker",
    ],
    contribution: [
      "Product architecture and full-stack development",
      "Microservice backend built with FastAPI and Go",
      "Flutter client application",
      "WebRTC voice integration and FreePBX connectivity",
      "Docker-based deployment on DigitalOcean",
      "Ongoing platform maintenance and operations",
    ],
    outcomes: [
      "Live calling platform at dev.callhub360.com",
      "Cross-border call termination supported by a scalable microservice architecture",
      "Crystal-clear WebRTC audio integrated into the calling experience",
      "Containerised deployment designed for reliability and growth",
    ],
    techStack: ["Next.js", "FastAPI", "Go (Microservices)", "Flutter", "Docker", "FreePBX", "WebRTC", "DigitalOcean"],
    logo: "/callhub360-logo.png",
    image: "/callhub360-screenshot.jpg",
    imageAlt: "CallHub360 calling platform website",
    link: "https://dev.callhub360.com/",
    linkLabel: "Visit Live Platform",
    featured: true,
  },
  {
    slug: "sabbyai",
    name: "SabbyAI",
    category: "AI & SaaS",
    categoryGroup: "AI & SaaS",
    tagline: "An AI-powered sales platform that turns prospect conversations into timely, personal follow-ups.",
    description:
      "An AI-powered sales platform that helps sellers turn their contacts into customers. It tracks every prospect interaction, remembers client facts and photos, and automatically follows up with the right message at the right time.",
    problem:
      "Sellers struggle to remember every detail about prospects, keep track of interactions and follow up consistently at the right moment.",
    approach:
      "I built an AI-powered sales workspace that centralises prospect history and uses AI-assisted workflows to remind sellers of important facts and suggest timely follow-ups.",
    challenges: [
      "Keeping prospect context and memories accurate across interactions",
      "Turning scattered sales notes into useful, timely follow-up suggestions",
      "Delivering a responsive product experience on a lean React and Vite stack",
    ],
    contribution: [
      "Full-stack product development with React, TypeScript and Vite",
      "Interface built with Tailwind CSS and shadcn/ui",
      "Supabase backend and data layer",
      "AI-assisted prospect memory and follow-up workflows",
    ],
    outcomes: [
      "Live AI sales platform at sabbyai.vercel.app",
      "Centralised prospect interactions, facts and photos",
      "Timely follow-up prompts based on prospect context",
      "A focused workflow that helps sellers convert contacts into customers",
    ],
    techStack: ["React 18 + TypeScript", "Vite 5 (SWC)", "Tailwind CSS + shadcn/ui", "Supabase"],
    logo: "/sabbyai-logo.svg",
    link: "https://sabbyai.vercel.app/",
    linkLabel: "Visit Live Product",
    featured: true,
  },
  {
    slug: "farmmall",
    name: "FarmMall",
    category: "Agritech",
    categoryGroup: "Web Platforms",
    tagline: "A digital farming platform helping potato farmers track costs, manage production and protect their data.",
    description:
      "A leading digital farming platform designed specifically for potato farmers, helping them track costs, manage production and maximise profits. Integrated with Supabase to securely safeguard clients' data.",
    problem:
      "Potato farmers needed a practical digital tool to track production costs, manage farming operations and keep business records secure.",
    approach:
      "I built a full-stack farming platform with a Next.js and React frontend, a Django backend and Supabase for secure data storage and authentication.",
    challenges: [
      "Translating practical farming workflows into a simple cost and production model",
      "Integrating a Next.js frontend with a Django backend and Supabase data layer",
      "Structuring farmer records so data stays organised, usable and secure",
    ],
    contribution: [
      "Frontend development with Next.js and React",
      "Django backend development",
      "Supabase data and secure storage integration",
      "Workflow design for cost tracking and production management",
    ],
    outcomes: [
      "Live digital farming platform at farmmall.co.ke",
      "Farmers can track costs and manage production records digitally",
      "Client data safeguarded with Supabase",
      "A foundation for data-driven farming decisions",
    ],
    techStack: ["Next.js", "Django (Backend)", "Supabase", "React"],
    logo: "/farmmall-logo.png",
    image: "/farmmall-screenshot.jpg",
    imageAlt: "FarmMall digital farming platform website",
    link: "https://farmmall.co.ke/",
    linkLabel: "Visit Live Platform",
    featured: true,
  },
  {
    slug: "dacafovy",
    name: "Dacafovy",
    category: "Professional Services",
    categoryGroup: "Business & Web",
    tagline: "A professional landing page for networking, CCTV and electrical installation services.",
    description:
      "A custom-made landing page for an organization specializing in professional networking, CCTV and electrical installation services across Nairobi and nearby areas.",
    problem:
      "Dacafovy needed a credible online presence that clearly presented its services and made it easy for local customers to make contact.",
    approach:
      "I designed and built a responsive landing page with a focused service structure, clean modern interface and conversion-friendly contact paths.",
    challenges: [
      "Communicating multiple technical services clearly in one focused page",
      "Creating a fast, mobile-friendly experience for local customers",
      "Combining design, deployment, domain and hosting setup in one delivery",
    ],
    contribution: [
      "React frontend development",
      "Tailwind CSS and shadcn/ui interface design",
      "Responsive landing page layout and content structure",
      "Deployment on Vercel with domain management via Truehost",
    ],
    outcomes: [
      "Live business website at dacafovy.com",
      "Clear presentation of networking, CCTV and electrical services",
      "Mobile-friendly experience for customers across Nairobi",
      "A professional digital touchpoint for the business",
    ],
    techStack: ["React", "JavaScript", "Tailwind CSS", "shadcn/ui", "Vercel", "Truehost"],
    logo: "/dacafovy-logo.png",
    image: "/dacafovy-screenshot.jpg",
    imageAlt: "Dacafovy networking and CCTV services website",
    link: "https://dacafovy.com/",
    linkLabel: "Visit Live Website",
    featured: true,
  },
  {
    slug: "mseewa-servicenow",
    name: "Mseewa ServiceNow",
    category: "Marketplace & Community",
    categoryGroup: "Marketplace",
    tagline: "A service platform connecting small businesses and entrepreneurs with local service providers.",
    description:
      "A service platform that connects small businesses and entrepreneurs with local service providers, making it easier to discover and access the services they need.",
    problem:
      "Small businesses and entrepreneurs needed a trusted, accessible way to find local service providers and connect with them.",
    approach:
      "I built a service discovery platform with a FastAPI backend and a responsive frontend using Vue.js, React, Tailwind CSS and shadcn/ui components.",
    challenges: [
      "Designing service discovery that works clearly for customers and providers",
      "Coordinating a FastAPI backend with Vue.js and React frontend components",
      "Keeping complex service listings understandable on mobile and desktop",
    ],
    contribution: [
      "FastAPI backend development",
      "Frontend development with Vue.js and React",
      "UI components with shadcn/ui and Tailwind CSS",
      "Service listing and discovery workflows",
      "Platform deployment",
    ],
    outcomes: [
      "Live platform at mseewa-service-now.vercel.app",
      "Connects small businesses and entrepreneurs with local service providers",
      "Clear, accessible service discovery experience",
      "A scalable base for growing the service network",
    ],
    techStack: ["FastAPI", "Vue.js", "React", "shadcn/ui", "Tailwind CSS"],
    logo: "/mseewa-logo.png",
    link: "https://mseewa-service-now.vercel.app/",
    linkLabel: "Visit Live Platform",
    featured: true,
  },
  {
    slug: "kahustle",
    name: "Kahustle",
    category: "Online Classifieds & Marketplace",
    categoryGroup: "Community",
    tagline: "A Kenyan-owned online classifieds platform for cars, property, jobs, construction freelancers and services.",
    description:
      "Kahustle is a Kenyan-owned classifieds marketplace where people can browse and post listings across cars, properties, careers, construction freelancers and other services.",
    problem:
      "Buyers, sellers and service providers needed a local digital marketplace to list, discover and connect around classifieds and professional opportunities.",
    approach:
      "I built and customised a dynamic WordPress platform with PHP to organise classifieds categories, listings, search and content management for the Kenyan market.",
    challenges: [
      "Organising diverse classifieds categories such as cars, property, jobs and services",
      "Customising WordPress structure for local listing and content workflows",
      "Keeping the marketplace usable across mobile and desktop devices",
    ],
    contribution: [
      "WordPress platform development and customisation with PHP",
      "Classifieds category and content structure configuration",
      "Site setup, deployment and technical support",
    ],
    outcomes: [
      "Live classifieds platform at kahustle.co.ke",
      "Public listings across cars, properties, careers, construction freelancers and services",
      "A maintainable WordPress content platform the team can update",
      "Ongoing technical support",
    ],
    techStack: ["WordPress", "PHP"],
    logo: "/kahustle-logo.png",
    image: "/kahustle-screenshot.jpg",
    imageAlt: "Kahustle online classifieds platform website",
    link: "https://kahustle.co.ke/",
    linkLabel: "Visit Live Platform",
    featured: true,
  },
];

export const projectCategories = ["All", ...Array.from(new Set(projects.map((project) => project.categoryGroup)))];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsBySlugs(slugs: string[]) {
  return slugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is Project => Boolean(project));
}
