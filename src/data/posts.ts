export interface PostSection {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  relatedLinks?: { label: string; href: string }[];
  sections: PostSection[];
}

export const posts: Post[] = [
  {
    slug: "shipping-features-faster-with-ai-pair-programming",
    title: "Shipping Product Features Faster with AI Pair Programming",
    excerpt:
      "A practical workflow for planning, coding and reviewing features with AI while keeping quality high.",
    date: "2026-05-10",
    readTime: "5 min read",
    tags: ["AI", "Product Development", "Engineering"],
    sections: [
      {
        paragraphs: [
          "AI coding tools are most useful when they amplify a clear engineering process — not when they replace it. The teams that ship faster with AI pair programming start with a well-defined problem, a small scope and a strong review habit.",
        ],
      },
      {
        heading: "Start with a written brief",
        paragraphs: [
          "Before touching code, define the user problem, the acceptance criteria and the boundaries of the change. A concise brief gives both you and your AI assistant the context needed to produce focused suggestions instead of generic code.",
        ],
        bullets: [
          "Describe the user outcome in one paragraph",
          "List the files and modules likely to be affected",
          "State what must not change",
          "Define how you will verify the feature works",
        ],
      },
      {
        heading: "Keep changes small and reviewable",
        paragraphs: [
          "Ask for small, incremental changes and review each one before moving on. Treat AI-generated code like code from a new teammate: read it carefully, check edge cases and make sure it matches the project's conventions.",
        ],
      },
      {
        heading: "Use AI for speed, keep ownership of quality",
        paragraphs: [
          "AI is excellent for drafting boilerplate, writing tests, exploring approaches and explaining unfamiliar errors. Final decisions on architecture, security and user experience still belong to the engineer. That balance is where both speed and quality come from.",
        ],
      },
    ],
  },
  {
    slug: "from-idea-to-mvp-building-saas-products-users-want",
    title: "From Idea to MVP: Building SaaS Products That Users Actually Want",
    excerpt:
      "How to validate assumptions early, scope ruthlessly and launch faster without overengineering.",
    date: "2026-04-21",
    readTime: "6 min read",
    tags: ["Startups", "MVP", "SaaS"],
    sections: [
      {
        paragraphs: [
          "Most early products fail not because the code is bad, but because they solve a problem nobody is willing to pay to solve. An MVP exists to test that assumption as quickly and cheaply as possible.",
        ],
      },
      {
        heading: "Identify the riskiest assumption",
        paragraphs: [
          "Before building, write down what must be true for the product to succeed. It might be that customers will pay a monthly fee, that they will change an existing habit, or that suppliers will list their services. Then design the smallest product that tests the riskiest assumption.",
        ],
      },
      {
        heading: "Scope around one core workflow",
        paragraphs: [
          "A good MVP does one important job end to end. Resist the temptation to add dashboards, notification settings and advanced roles before anyone has used the core workflow. Those features become much easier to prioritise once real usage data exists.",
        ],
        bullets: [
          "Choose one primary user and one job to be done",
          "Ship the shortest path from sign-up to value",
          "Use manual processes behind the scenes where it makes sense",
          "Talk to every early user and watch where they get stuck",
        ],
      },
      {
        heading: "Build foundations you can grow on",
        paragraphs: [
          "Small does not mean fragile. Choose a stack and data model you can maintain, keep authentication and payments secure, and write clear code. The goal is a lean product with a foundation that can support the next version without a full rewrite.",
        ],
      },
    ],
  },
  {
    slug: "designing-scalable-nextjs-architectures",
    title: "Designing Scalable Next.js Architectures for Growing Teams",
    excerpt:
      "Lessons from structuring app routes, components and data boundaries for long-term maintainability.",
    date: "2026-03-30",
    readTime: "6 min read",
    tags: ["Next.js", "Architecture", "Software Engineering"],
    sections: [
      {
        paragraphs: [
          "A Next.js codebase can scale smoothly or turn into a tangle of coupled components. The difference usually comes down to clear boundaries: between routes, between UI and data access, and between business logic and external services.",
        ],
      },
      {
        heading: "Let routes describe features",
        paragraphs: [
          "Use the App Router to group files by product feature and route. Keep route files focused on composition and data loading, and move reusable UI into components. When a feature changes, the files you need should sit close together.",
        ],
      },
      {
        heading: "Separate data access from presentation",
        paragraphs: [
          "Centralise database queries, third-party API calls and content fetching in dedicated modules. Server components can then request only the data they need, while client components stay focused on interaction and state.",
        ],
        bullets: [
          "Keep shared types and domain models in one place",
          "Validate external input at the boundary",
          "Avoid leaking secrets into client bundles",
          "Make loading and error states intentional",
        ],
      },
      {
        heading: "Optimise after the structure is clear",
        paragraphs: [
          "Fast sites come from good defaults: server rendering where appropriate, images optimised with the Next.js Image component, minimal client JavaScript and thoughtful caching. Build for clarity first, then measure and optimise the real bottlenecks.",
        ],
      },
    ],
  },
  {
    slug: "improving-developer-experience-with-better-tooling-and-ci",
    title: "Improving Developer Experience with Better Tooling and CI",
    excerpt:
      "Small DX improvements that cut feedback loops and help teams ship confidently every sprint.",
    date: "2026-03-08",
    readTime: "5 min read",
    tags: ["Developer Experience", "CI/CD", "Teams"],
    sections: [
      {
        paragraphs: [
          "Developer experience is not a luxury. When feedback loops are slow or environment setup is fragile, quality drops and releases become stressful. Small, consistent improvements compound quickly.",
        ],
      },
      {
        heading: "Make the fast path the default",
        paragraphs: [
          "A new contributor should be able to install dependencies, start the app and run checks with a couple of documented commands. Consistent formatting, linting and type checking catch issues before they reach review.",
        ],
      },
      {
        heading: "Automate the checks you repeat",
        paragraphs: [
          "Continuous integration should run type checks, linting, tests and builds on every pull request. Keep the pipeline fast enough to give feedback while the change is still fresh in the author's mind.",
        ],
        bullets: [
          "Run the fastest checks first",
          "Cache dependencies and build output",
          "Block merges on failing required checks",
          "Keep preview deployments for visual review",
        ],
      },
      {
        heading: "Invest in clear documentation",
        paragraphs: [
          "A short README covering setup, architecture and deployment decisions saves hours of repeated questions. Documentation is part of the product and should evolve with the code.",
        ],
      },
    ],
  },
  {
    slug: "how-much-does-website-development-cost-in-kenya",
    title: "How Much Does Website Development Cost in Kenya? A Practical Planning Guide",
    excerpt:
      "Understand what drives website and web application costs in Kenya — scope, design, integrations, content, hosting and support — and how to budget sensibly.",
    date: "2026-06-12",
    readTime: "7 min read",
    tags: ["Web Development", "Business", "Kenya"],
    relatedLinks: [
      { label: "Website & Web Application Development", href: "/services/website-web-application-development" },
      { label: "Request a project quote", href: "/?intent=request-quote#contact" },
    ],
    sections: [
      {
        paragraphs: [
          "If you are comparing website quotes in Kenya, the cheapest and most expensive proposals are rarely comparing the same thing. One quote may be for a five-page brochure site with a contact form; another may be a booking platform with user accounts, payments and an admin dashboard. Before discussing price, define what the website actually needs to do for your business.",
        ],
      },
      {
        heading: "What actually drives the cost",
        bullets: [
          "Number and complexity of pages or application screens",
          "Custom design versus customising an existing theme",
          "User accounts, dashboards, payments, SMS or WhatsApp integrations",
          "Content readiness — copy, images, product data and legal pages",
          "Hosting, domain, SSL, email and ongoing maintenance",
          "Testing, accessibility, SEO foundations and performance work",
        ],
      },
      {
        heading: "Typical project categories",
        bullets: [
          "Professional business website: clear services, credibility, enquiry forms and mobile responsiveness",
          "Content-managed website: team can update pages, blog posts or listings without code",
          "E-commerce or booking system: products/services, orders, payments and notifications",
          "Custom web application: dashboards, roles, databases, workflows and integrations",
          "Redesign or rescue project: improve performance, security, usability or fix an existing build",
        ],
      },
      {
        heading: "Questions to ask before paying a deposit",
        bullets: [
          "What exactly is included in the scope, and what counts as extra work?",
          "Who owns the domain, hosting, code and content?",
          "What support is included after launch?",
          "How will enquiries, payments or bookings be tested before launch?",
          "Will the site be fast on mobile and ready for search engines?",
        ],
      },
      {
        heading: "Budget for the whole lifecycle",
        paragraphs: [
          "A website is a business asset, not a one-off purchase. Plan for the build, domain and hosting, professional email if needed, maintenance, backups and periodic improvements. A clear scope and a practical support plan usually cost less than rebuilding a rushed project later.",
          "If you would like a scope-based proposal for a website or web application, share your goals, must-have features and timeline through the contact form.",
        ],
      },
    ],
  },
  {
    slug: "website-vs-web-app-vs-mobile-app",
    title: "Website vs Web App vs Mobile App: What Does Your Business Actually Need?",
    excerpt:
      "A practical guide to choosing the right first digital product for your business — without overbuilding or wasting budget.",
    date: "2026-07-03",
    readTime: "6 min read",
    tags: ["Product Strategy", "Web Development", "Mobile Apps"],
    relatedLinks: [
      { label: "Website & Web App Development", href: "/services/website-web-application-development" },
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
      { label: "Startup & MVP Development", href: "/services/startup-mvp-development" },
    ],
    sections: [
      {
        paragraphs: [
          "Businesses often ask for an app when the real need is a clear website, a simple web application or a mobile-friendly workflow. Choosing the right format first saves money and gets you to value sooner.",
        ],
      },
      {
        heading: "Start with how customers will use it",
        bullets: [
          "A website is best for credibility, information, service discovery, content and enquiries.",
          "A web application fits dashboards, portals, booking, payments, internal tools and data workflows.",
          "A mobile app fits repeat, on-the-go use, offline or device features, notifications and field work.",
          "A web app that works well on mobile can often validate demand before investing in native app distribution.",
        ],
      },
      {
        heading: "Consider distribution and maintenance",
        paragraphs: [
          "A website or web app is opened through a link and updates centrally. A mobile app adds store submission, device testing and release management — worthwhile when the mobile experience is core to the product.",
          "For many startups and SMEs, a focused responsive web product is the fastest path to testing the idea with real users. If the workflow proves valuable, a Flutter mobile app can be added on top of the same backend.",
        ],
      },
      {
        heading: "A sensible sequence",
        bullets: [
          "Define the core problem and the one action you need users to take",
          "Launch the smallest useful version with clear contact or conversion paths",
          "Measure real behaviour and gather feedback",
          "Expand into accounts, payments, automation or mobile features based on evidence",
        ],
      },
    ],
  },
  {
    slug: "ai-automation-for-kenyan-smes-practical-workflows",
    title: "AI Automation for Kenyan SMEs: Practical Workflows You Can Start With",
    excerpt:
      "Where AI and automation actually help small and medium businesses — from lead follow-up to customer support, reporting and invoicing reminders.",
    date: "2026-08-14",
    readTime: "7 min read",
    tags: ["AI", "Business Automation", "SMEs"],
    relatedLinks: [
      { label: "AI & Business Automation", href: "/services/ai-business-automation" },
      { label: "AI & Business Automation Pathway", href: "/academy/courses/ai-business-automation" },
    ],
    sections: [
      {
        paragraphs: [
          "AI is most useful for a business when applied to a specific, repetitive workflow rather than bought as a vague experiment. The first step is to list tasks that happen every day or every week and ask: which of these are slow, inconsistent or easy to forget?",
        ],
      },
      {
        heading: "Practical starting workflows",
        bullets: [
          "Lead capture to follow-up: form or WhatsApp enquiry creates a record, notifies the owner and schedules a reminder.",
          "Customer FAQ assistant: answers common questions from a controlled knowledge base and hands complex cases to a human.",
          "Content and reporting: draft simple reports, summaries or social posts from structured business data for review.",
          "Invoicing and payment reminders: automatically remind clients when an invoice is due.",
          "Internal knowledge search: help staff find policies, prices or product details quickly.",
        ],
      },
      {
        heading: "Design for reliability and trust",
        paragraphs: [
          "Good automation has clear inputs, predictable steps, error handling and a person responsible for exceptions. Avoid letting AI make irreversible decisions without review. Add approvals for sensitive messages, keep customer consent in mind and avoid sending confidential business data to tools you have not approved.",
        ],
      },
      {
        heading: "Start small and measure",
        bullets: [
          "Pick one workflow with clear time savings or revenue impact",
          "Document the current manual process before automating it",
          "Test with real examples and edge cases",
          "Track response consistency, time spent and customer feedback",
          "Expand only after the first workflow is stable",
        ],
      },
    ],
  },
  {
    slug: "business-digitization-guide-for-growing-smes",
    title: "Business Digitization for Growing SMEs: A Practical Roadmap",
    excerpt:
      "Move beyond scattered spreadsheets and WhatsApp messages with a sensible sequence for digitising operations, records and customer service.",
    date: "2026-09-09",
    readTime: "6 min read",
    tags: ["Digital Transformation", "SMEs", "Business Systems"],
    relatedLinks: [
      { label: "Business Management Systems", href: "/services/business-management-systems-digital-transformation" },
      { label: "Technology & Business Consulting", href: "/services/technology-business-consulting" },
    ],
    sections: [
      {
        paragraphs: [
          "Digital transformation does not mean buying every tool at once. For most growing businesses, it means making information easier to find, work easier to track and customer communication more reliable.",
        ],
      },
      {
        heading: "Assess where work gets stuck",
        bullets: [
          "Orders, bookings or enquiries getting lost in personal chats",
          "Stock, invoices or payments tracked in disconnected spreadsheets",
          "Managers waiting too long for simple business reports",
          "Staff repeating the same data entry in multiple tools",
          "Customer records existing only on one employee's phone",
        ],
      },
      {
        heading: "Sequence the improvements",
        bullets: [
          "Organise files, cloud storage and shared communication first",
          "Digitalise the most painful core record or workflow",
          "Add simple reporting and access roles",
          "Automate reminders and repetitive notifications",
          "Train the team and document how each system is used",
        ],
      },
      {
        heading: "Build versus buy",
        paragraphs: [
          "Off-the-shelf tools are often enough for accounting or communication. A custom system makes sense when your workflow is a real competitive advantage or when existing tools force costly workarounds. A practical consultant helps you choose the simpler option when it solves the problem.",
        ],
      },
    ],
  },
  {
    slug: "start-software-engineering-career-kenya-without-cs-degree",
    title: "How to Start a Software Engineering Career in Kenya Without a Computer Science Degree",
    excerpt:
      "A practical, honest learning path for beginners in Kenya: foundations, projects, GitHub, mentorship and how to present your skills to employers or clients.",
    date: "2026-10-05",
    readTime: "8 min read",
    tags: ["Career", "Programming", "TISH Academy"],
    relatedLinks: [
      { label: "Explore TISH Academy pathways", href: "/academy#pathways" },
      { label: "TISH Academy learning roadmaps", href: "/academy#roadmaps" },
      { label: "Programming fundamentals course", href: "/academy/courses/programming-fundamentals" },
    ],
    sections: [
      {
        paragraphs: [
          "You do not need a computer science degree to become a useful software developer, but you do need consistent practice, real projects and honest feedback. Employers and clients increasingly care about what you can build, how you communicate and how you solve problems.",
        ],
      },
      {
        heading: "Start with foundations",
        bullets: [
          "Learn basic computer literacy, files, browsers and how the web works",
          "Study programming fundamentals with one language before jumping between many",
          "Learn HTML, CSS and JavaScript to build visible projects early",
          "Understand Git and GitHub so your work is tracked and shareable",
        ],
      },
      {
        heading: "Build projects that prove ability",
        bullets: [
          "A polished personal portfolio website",
          "A small application with forms, validation and stored data",
          "A project connected to a real API or database",
          "A rebuild or improvement of a local business website",
        ],
      },
      {
        heading: "Show your work professionally",
        paragraphs: [
          "A GitHub profile with clear README files, live links and well-documented projects can matter more than a list of courses. Write short case studies explaining the problem, your contribution, what broke and how you fixed it.",
        ],
      },
      {
        heading: "Get feedback and practical experience",
        paragraphs: [
          "Join a structured mentorship programme, contribute to real projects and ask for code reviews. Freelance work, internships and junior roles are easier to earn once you can show working projects and communicate clearly. Be honest about your level and focus on one pathway long enough to become useful.",
          "TISH Academy offers beginner-friendly pathways, roadmaps, free resources and mentorship for learners in Kenya and internationally.",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function formatPostDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
