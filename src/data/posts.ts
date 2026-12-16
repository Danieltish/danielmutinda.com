export interface PostSection {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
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
