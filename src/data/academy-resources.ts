export type ResourceDifficulty = "Beginner" | "Intermediate" | "Advanced";

export interface ResourceSection {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
  code?: string;
}

export interface AcademyResource {
  slug: string;
  title: string;
  description: string;
  category: string;
  difficulty: ResourceDifficulty;
  technologies: string[];
  format: string;
  readingTime: string;
  externalUrl?: string;
  externalLabel?: string;
  downloadUrl?: string;
  relatedPathway?: string;
  sections: ResourceSection[];
}

export const resourceCategories = [
  "Tutorial",
  "Exercise & Challenge",
  "Learning Roadmap",
  "Free Platform",
  "Developer Tool",
  "Cheat Sheet",
  "AI Prompt",
  "Interview Prep",
  "Portfolio Guide",
  "Freelancing & Career",
  "Project Ideas",
  "Article",
];

export const resources: AcademyResource[] = [
  {
    slug: "computer-basics-guide",
    title: "Computer Basics for Absolute Beginners",
    description: "A friendly starter guide to computer parts, operating systems, files, folders and everyday computer confidence.",
    category: "Tutorial",
    difficulty: "Beginner",
    technologies: ["Computer Literacy"],
    format: "Guide",
    readingTime: "7 min read",
    relatedPathway: "computer-fundamentals-digital-literacy",
    sections: [
      {
        heading: "Know the essentials",
        paragraphs: ["A computer is made of hardware you can touch and software that tells it what to do. You do not need to understand every technical detail before you start using one productively."],
        bullets: [
          "Input devices: keyboard, mouse, touchscreen, microphone",
          "Output devices: screen, speakers, printer",
          "Storage: internal drive, external drive, cloud storage",
          "Software: operating system, browser, documents and apps",
        ],
      },
      {
        heading: "Practice checklist",
        bullets: [
          "Turn the computer on and sign in safely",
          "Create folders for Documents, Projects and Downloads",
          "Connect to Wi-Fi and open a website in a browser",
          "Write and save a short document, then find it again",
          "Send an email with a correctly named attachment",
        ],
      },
    ],
  },
  {
    slug: "what-is-version-control",
    title: "What Is Version Control? Git Explained Simply",
    description: "Understand why developers use Git and GitHub, and what commits, branches and repositories actually mean.",
    category: "Article",
    difficulty: "Beginner",
    technologies: ["Git", "GitHub"],
    format: "Article",
    readingTime: "5 min read",
    relatedPathway: "git-github-version-control",
    sections: [
      {
        heading: "Why version control matters",
        paragraphs: ["Version control records changes to your files over time. Instead of copying project folders into 'final', 'final-2' and 'final-final', Git keeps a clean history of what changed, when and why."],
      },
      {
        heading: "Core ideas",
        bullets: [
          "Repository: the project folder tracked by Git",
          "Commit: a saved snapshot with a message",
          "Branch: a separate line of work for a feature or fix",
          "Remote: a hosted copy such as GitHub",
          "Pull request: a request to review and merge changes",
        ],
      },
      {
        heading: "Starter commands",
        code: "git init\ngit status\ngit add .\ngit commit -m \"Add homepage layout\"\ngit branch -M main\ngit remote add origin <repository-url>\ngit push -u origin main",
      },
    ],
  },
  {
    slug: "how-websites-work",
    title: "How Websites Work: From Browser to Server",
    description: "A beginner-friendly overview of browsers, HTTP, HTML/CSS/JavaScript, servers and deployment.",
    category: "Article",
    difficulty: "Beginner",
    technologies: ["Web", "HTML", "JavaScript"],
    format: "Article",
    readingTime: "6 min read",
    relatedPathway: "frontend-development",
    sections: [
      {
        heading: "The request-response journey",
        paragraphs: ["When you open a website, your browser sends an HTTP request to a server using the domain name. The server responds with HTML, CSS, JavaScript, images and data. The browser then renders the page and runs JavaScript."],
      },
      {
        heading: "Three core languages",
        bullets: [
          "HTML defines structure and meaning",
          "CSS controls layout, colour and visual style",
          "JavaScript adds logic, interactivity and data fetching",
        ],
      },
      {
        heading: "Where full-stack fits",
        paragraphs: ["Frontend code runs in the user's browser. Backend code runs on a server and talks to databases, payment services and external APIs. Full-stack developers understand both sides and how they connect securely."],
      },
    ],
  },
  {
    slug: "javascript-basics-tutorial",
    title: "JavaScript Basics Tutorial with Examples",
    description: "Learn variables, conditionals, loops, functions and arrays with short practical examples.",
    category: "Tutorial",
    difficulty: "Beginner",
    technologies: ["JavaScript"],
    format: "Tutorial",
    readingTime: "10 min read",
    relatedPathway: "programming-fundamentals",
    sections: [
      {
        heading: "Store and transform data",
        code: "const name = \"Amina\";\nlet score = 75;\nconst passed = score >= 50;\nconsole.log(`${name} passed: ${passed}`);",
      },
      {
        heading: "Make decisions and repeat work",
        code: "for (let i = 1; i <= 5; i++) {\n  console.log(`Step ${i}`);\n}\n\nif (score >= 80) {\n  console.log(\"Great work\");\n} else {\n  console.log(\"Keep practising\");\n}",
      },
      {
        heading: "Practice task",
        bullets: [
          "Write a function that takes a list of numbers and returns the total.",
          "Write a function that converts a price from KES to USD given an exchange rate.",
          "Build a simple grade calculator using if/else statements.",
        ],
      },
    ],
  },
  {
    slug: "html-css-practice-exercises",
    title: "HTML & CSS Practice Exercises",
    description: "Five progressive exercises for building semantic, responsive and accessible web pages.",
    category: "Exercise & Challenge",
    difficulty: "Beginner",
    technologies: ["HTML", "CSS"],
    format: "Exercises",
    readingTime: "45 min practice",
    relatedPathway: "frontend-development",
    sections: [
      {
        heading: "Exercises",
        bullets: [
          "Build a semantic personal profile page with header, about section and contact details.",
          "Recreate a pricing card with a badge, features list and call-to-action button.",
          "Build a responsive navigation bar with a mobile menu.",
          "Create a photo gallery using CSS Grid that collapses cleanly on small screens.",
          "Recreate a simple landing hero section with accessible headings, images and focus styles.",
        ],
      },
      {
        heading: "Quality checklist",
        bullets: [
          "Every image has meaningful alt text",
          "Headings follow a logical order",
          "Buttons and links have visible keyboard focus styles",
          "Layout works at 360px, 768px and 1280px",
        ],
      },
    ],
  },
  {
    slug: "python-practice-exercises",
    title: "Python Practice Exercises for Beginners",
    description: "Small Python challenges covering input, strings, lists, dictionaries, loops and functions.",
    category: "Exercise & Challenge",
    difficulty: "Beginner",
    technologies: ["Python"],
    format: "Exercises",
    readingTime: "40 min practice",
    relatedPathway: "programming-fundamentals",
    sections: [
      {
        heading: "Challenges",
        bullets: [
          "Write a program that asks for a name and prints a personalised greeting.",
          "Count vowels and consonants in a sentence.",
          "Build a simple calculator using functions.",
          "Create a to-do list stored in a list, with add, view and remove options.",
          "Count word frequency in a paragraph using a dictionary.",
          "Convert a list of student scores into a simple report with average, highest and lowest.",
        ],
      },
      {
        heading: "Stretch exercise",
        paragraphs: ["Save and read records from a text or JSON file so your program remembers data between runs."],
      },
    ],
  },
  {
    slug: "frontend-developer-roadmap",
    title: "Frontend Developer Learning Roadmap",
    description: "A structured sequence from HTML and CSS to React, APIs and a deployable portfolio.",
    category: "Learning Roadmap",
    difficulty: "Beginner",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    format: "Roadmap download",
    readingTime: "Self-paced",
    downloadUrl: "/api/academy/roadmap/frontend-developer",
    relatedPathway: "frontend-development",
    sections: [
      {
        heading: "Recommended sequence",
        bullets: ["HTML & CSS foundations", "JavaScript fundamentals", "Responsive UI with Tailwind CSS", "React components and state", "APIs and forms", "Portfolio deployment"],
      },
    ],
  },
  {
    slug: "backend-developer-roadmap",
    title: "Backend Developer Learning Roadmap",
    description: "Learn APIs, authentication, databases, testing and deployment in a logical order.",
    category: "Learning Roadmap",
    difficulty: "Intermediate",
    technologies: ["Node.js", "Python", "SQL"],
    format: "Roadmap download",
    readingTime: "Self-paced",
    downloadUrl: "/api/academy/roadmap/backend-developer",
    relatedPathway: "backend-development-databases",
    sections: [
      {
        heading: "Recommended sequence",
        bullets: ["Programming fundamentals", "HTTP and REST", "Build CRUD API", "Databases and SQL", "Authentication and security", "Testing and deployment"],
      },
    ],
  },
  {
    slug: "full-stack-engineer-roadmap",
    title: "Full-Stack Engineer Learning Roadmap",
    description: "Connect frontend, backend, databases and deployment while building complete products.",
    category: "Learning Roadmap",
    difficulty: "Intermediate",
    technologies: ["Next.js", "TypeScript", "PostgreSQL"],
    format: "Roadmap download",
    readingTime: "Self-paced",
    downloadUrl: "/api/academy/roadmap/full-stack-engineer",
    relatedPathway: "full-stack-software-engineering",
    sections: [
      {
        heading: "Recommended sequence",
        bullets: ["Frontend foundations", "Backend and database", "Full-stack integration", "Authentication and payments", "Testing and CI/CD", "Deploy and document"],
      },
    ],
  },
  {
    slug: "mobile-developer-roadmap",
    title: "Mobile Developer Learning Roadmap",
    description: "A practical Flutter pathway from widgets and state to APIs and release preparation.",
    category: "Learning Roadmap",
    difficulty: "Beginner",
    technologies: ["Flutter", "Dart"],
    format: "Roadmap download",
    readingTime: "Self-paced",
    downloadUrl: "/api/academy/roadmap/mobile-developer",
    relatedPathway: "mobile-application-development",
    sections: [
      {
        heading: "Recommended sequence",
        bullets: ["Dart fundamentals", "Flutter layouts and navigation", "State management", "Local storage", "API integration", "App polish and release checklist"],
      },
    ],
  },
  {
    slug: "ai-automation-roadmap",
    title: "AI & Automation Specialist Roadmap",
    description: "Build from prompting fundamentals to practical business workflow automation.",
    category: "Learning Roadmap",
    difficulty: "Intermediate",
    technologies: ["AI", "Automation"],
    format: "Roadmap download",
    readingTime: "Self-paced",
    downloadUrl: "/api/academy/roadmap/ai-automation-specialist",
    relatedPathway: "ai-business-automation",
    sections: [
      {
        heading: "Recommended sequence",
        bullets: ["AI and prompt fundamentals", "Workflow mapping", "API and webhook integrations", "Chatbots and assistants", "Automation testing and safety", "Client case study"],
      },
    ],
  },
  {
    slug: "ui-ux-designer-roadmap",
    title: "UI/UX Designer Learning Roadmap",
    description: "From user research and wireframes to polished Figma prototypes and portfolio case studies.",
    category: "Learning Roadmap",
    difficulty: "Beginner",
    technologies: ["Figma", "UI/UX"],
    format: "Roadmap download",
    readingTime: "Self-paced",
    downloadUrl: "/api/academy/roadmap/ui-ux-designer",
    relatedPathway: "ui-ux-product-design",
    sections: [
      {
        heading: "Recommended sequence",
        bullets: ["UX research basics", "User flows and wireframes", "Visual design principles", "Figma prototyping", "Design systems and accessibility", "Portfolio case study"],
      },
    ],
  },
  {
    slug: "free-learning-platforms",
    title: "Recommended Free Learning Platforms",
    description: "Trusted free platforms and documentation for practicing programming, web development and computer science.",
    category: "Free Platform",
    difficulty: "Beginner",
    technologies: ["Web", "Programming"],
    format: "Curated list",
    readingTime: "5 min read",
    sections: [
      {
        heading: "Recommended platforms",
        bullets: [
          "freeCodeCamp (freecodecamp.org) — interactive web development and programming certifications",
          "The Odin Project (theodinproject.com) — project-based full-stack web curriculum",
          "MDN Web Docs (developer.mozilla.org) — reference for HTML, CSS and JavaScript",
          "GitHub Docs (docs.github.com) — official Git and GitHub documentation",
          "Python documentation (docs.python.org) — official Python tutorials and reference",
        ],
      },
      {
        heading: "How to use them well",
        paragraphs: ["Do not collect courses without finishing projects. Choose one platform, complete exercises with your own examples and publish your work so you can get feedback."],
      },
    ],
  },
  {
    slug: "recommended-developer-tools",
    title: "Developer Tools & Software Recommendations",
    description: "A practical starter toolkit for writing code, testing APIs, designing interfaces and collaborating.",
    category: "Developer Tool",
    difficulty: "Beginner",
    technologies: ["Tools"],
    format: "Guide",
    readingTime: "4 min read",
    sections: [
      {
        heading: "Core tools",
        bullets: [
          "VS Code — free code editor with extensions for your language",
          "Git and GitHub — version control and portfolio hosting",
          "Browser developer tools — inspect pages, console and network requests",
          "Postman — test REST APIs",
          "Figma — interface design and prototyping",
          "Docker Desktop — run containerised development tools",
        ],
      },
    ],
  },
  {
    slug: "git-cheatsheet",
    title: "Git & GitHub Command Cheat Sheet",
    description: "The everyday Git commands for creating repositories, committing, branching and pushing work.",
    category: "Cheat Sheet",
    difficulty: "Beginner",
    technologies: ["Git", "GitHub"],
    format: "Cheat sheet",
    readingTime: "3 min read",
    relatedPathway: "git-github-version-control",
    sections: [
      {
        heading: "Daily workflow",
        code: "git status\ngit add <file>\ngit commit -m \"Describe change\"\ngit pull\ngit push",
      },
      {
        heading: "Branches and history",
        code: "git branch feature-name\ngit switch feature-name\ngit switch main\ngit merge feature-name\ngit log --oneline --graph",
      },
      {
        heading: "Undo safely",
        code: "git restore <file>        # discard unstaged changes\ngit restore --staged <file> # unstage a file\ngit revert <commit>       # create an undo commit",
      },
    ],
  },
  {
    slug: "linux-cheatsheet",
    title: "Linux Command Line Cheat Sheet",
    description: "Essential Linux commands for navigating files, managing permissions, installing packages and troubleshooting servers.",
    category: "Cheat Sheet",
    difficulty: "Beginner",
    technologies: ["Linux", "DevOps"],
    format: "Cheat sheet",
    readingTime: "4 min read",
    relatedPathway: "linux-cloud-computing-devops",
    sections: [
      {
        heading: "Navigation and files",
        code: "pwd\nls -la\ncd folder\nmkdir new-folder\ntouch file.txt\ncp source destination\nmv old new\nrm file",
      },
      {
        heading: "Servers and permissions",
        code: "sudo apt update\nchmod 755 script.sh\nchown user:group file\nssh user@server-ip\nps aux\nkill <pid>\nsystemctl status nginx",
      },
      {
        heading: "Search and logs",
        code: "grep -rn \"text\" .\nfind . -name \"*.log\"\ntail -f /var/log/nginx/error.log\ndf -h\nfree -h",
      },
    ],
  },
  {
    slug: "ai-prompts-for-learning",
    title: "AI Prompts for Learning & Studying",
    description: "Useful prompts for explaining concepts, testing your understanding, planning study sessions and getting feedback.",
    category: "AI Prompt",
    difficulty: "Beginner",
    technologies: ["AI"],
    format: "Prompt library",
    readingTime: "4 min read",
    relatedPathway: "artificial-intelligence-prompt-engineering",
    sections: [
      {
        heading: "Understand a concept",
        bullets: [
          "\"Explain [concept] for a complete beginner using one everyday analogy, then give me three short examples.\"",
          "\"Ask me five questions to check whether I understand [concept]. Wait for my answers and correct my mistakes.\"",
          "\"Give me a real-world scenario where a junior developer would use [concept] wrongly, and explain the correct approach.\"",
        ],
      },
      {
        heading: "Plan and review",
        bullets: [
          "\"I have 45 minutes to study [topic]. Create a focused plan with one explanation, one exercise and a quick review.\"",
          "\"Review my answer below for correctness, clarity and missing edge cases. Do not just rewrite it — explain what to improve.\"",
        ],
      },
    ],
  },
  {
    slug: "ai-prompts-for-coding",
    title: "AI Prompts for Coding & Debugging",
    description: "Practical prompts for planning features, debugging errors and reviewing code responsibly.",
    category: "AI Prompt",
    difficulty: "Intermediate",
    technologies: ["AI", "Programming"],
    format: "Prompt library",
    readingTime: "5 min read",
    relatedPathway: "ai-assisted-software-development",
    sections: [
      {
        heading: "Plan a feature",
        bullets: [
          "\"I need to implement [feature] in [stack]. Ask me clarifying questions, propose a small implementation plan, then list acceptance criteria.\"",
          "\"Review this data model for [app]. Identify missing relationships, validation needs and security concerns.\"",
        ],
      },
      {
        heading: "Debug with context",
        bullets: [
          "\"Here is the error, relevant code and what I already tried. List the most likely causes in order and a minimal test for each.\"",
          "\"Explain this stack trace line by line and tell me what I should inspect next.\"",
        ],
      },
    ],
  },
  {
    slug: "frontend-interview-questions",
    title: "Frontend Developer Interview Questions",
    description: "Practice questions on HTML, CSS, JavaScript, React, accessibility and performance with preparation guidance.",
    category: "Interview Prep",
    difficulty: "Intermediate",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    format: "Question bank",
    readingTime: "10 min read",
    relatedPathway: "frontend-development",
    sections: [
      {
        heading: "HTML, CSS and JavaScript",
        bullets: [
          "What is semantic HTML and why does it matter?",
          "Explain the CSS box model and box-sizing.",
          "How do event bubbling and event delegation work?",
          "What is the difference between == and === in JavaScript?",
          "Explain closures with a small example.",
          "How does async/await differ from callback-based code?",
        ],
      },
      {
        heading: "React and practical tasks",
        bullets: [
          "When would you use useEffect, and what are common mistakes?",
          "How do you handle loading, error and empty states when fetching data?",
          "What steps do you take to make a page accessible with a keyboard?",
          "Build a searchable list with a debounce and explain your approach.",
        ],
      },
    ],
  },
  {
    slug: "portfolio-building-guide",
    title: "Portfolio Building Guide for Developers",
    description: "Build a portfolio that shows evidence of your ability: strong projects, clear case studies and easy contact.",
    category: "Portfolio Guide",
    difficulty: "Beginner",
    technologies: ["Career", "Web"],
    format: "Guide",
    readingTime: "6 min read",
    sections: [
      {
        heading: "Start with three good projects",
        bullets: [
          "One polished business or personal website",
          "One application with real data, authentication or business logic",
          "One project you can explain deeply in an interview",
        ],
      },
      {
        heading: "Write each case study",
        bullets: [
          "What problem the project solves and who it is for",
          "Screenshots or a short demo video",
          "Your specific contribution and the technologies used",
          "Challenges you solved and what you would improve next",
          "Live project link and repository link",
        ],
      },
    ],
  },
  {
    slug: "github-profile-guide",
    title: "GitHub Profile & Repository Guide",
    description: "Turn your GitHub into credible proof of your work with clean repositories, README files and consistent activity.",
    category: "Portfolio Guide",
    difficulty: "Beginner",
    technologies: ["GitHub", "Git"],
    format: "Guide",
    readingTime: "5 min read",
    sections: [
      {
        heading: "Repository checklist",
        bullets: [
          "Clear project name and short description",
          "README with overview, screenshots, setup steps and environment variables",
          "Working `.env.example` with no secrets committed",
          "Clean commit messages and meaningful branches",
          "GitHub topics relevant to the stack",
        ],
      },
      {
        heading: "Profile checklist",
        bullets: [
          "Profile photo, bio, location and contact info",
          "Pinned projects that match your target role",
          "Links to live demos and portfolio website",
        ],
      },
    ],
  },
  {
    slug: "freelancing-starter-guide",
    title: "Freelancing Starter Guide for Developers",
    description: "How to choose services, find initial clients, communicate professionally and deliver projects that get referrals.",
    category: "Freelancing & Career",
    difficulty: "Beginner",
    technologies: ["Career", "Freelancing"],
    format: "Guide",
    readingTime: "7 min read",
    relatedPathway: "freelancing-client-acquisition",
    sections: [
      {
        heading: "Create a clear offer",
        paragraphs: ["Clients need to understand what you do and who it is for. Instead of saying 'I do web development', describe an outcome such as 'I build fast business websites and booking systems for local service businesses.'"],
      },
      {
        heading: "Find and convert clients",
        bullets: [
          "Start with people who already know your work and ask for referrals",
          "Build a simple portfolio with relevant live examples",
          "Send personalised outreach that identifies a real problem",
          "Use a short discovery call to confirm scope before quoting",
          "Put scope, deliverables, milestones and revisions in writing",
        ],
      },
    ],
  },
  {
    slug: "pricing-software-projects",
    title: "How to Price Software Development Projects",
    description: "A practical framework for scoping work, estimating effort, setting milestones and protecting your time.",
    category: "Freelancing & Career",
    difficulty: "Intermediate",
    technologies: ["Career", "Business"],
    format: "Guide",
    readingTime: "6 min read",
    sections: [
      {
        heading: "Price the outcome, not just hours",
        paragraphs: ["Estimate hours for your own planning, but price around the value of the deliverable and the scope the client needs. Always include time for discovery, communication, testing, revisions, deployment and support."],
      },
      {
        heading: "Protect the project",
        bullets: [
          "Break payment into milestones, with an upfront deposit",
          "List what is included and what costs extra",
          "Limit revision rounds clearly",
          "Charge for major scope changes",
          "Clarify hosting, domain and third-party costs separately",
        ],
      },
    ],
  },
  {
    slug: "beginner-project-ideas",
    title: "Beginner Coding Project Ideas",
    description: "Practical starter projects that build confidence and give you work to show in a portfolio.",
    category: "Project Ideas",
    difficulty: "Beginner",
    technologies: ["HTML", "CSS", "JavaScript", "Python"],
    format: "Idea list",
    readingTime: "4 min read",
    sections: [
      {
        heading: "Web and programming projects",
        bullets: [
          "Personal portfolio website with responsive layout",
          "Business landing page for a local business",
          "Expense tracker with categories and totals",
          "Quiz app with score and answer feedback",
          "Weather app using a public API",
          "Simple blog or notes app with local storage",
          "Word counter and text utilities tool",
          "Basic calculator in JavaScript or Python",
        ],
      },
    ],
  },
  {
    slug: "intermediate-project-ideas",
    title: "Intermediate & Advanced Project Ideas",
    description: "Portfolio-worthy projects that demonstrate full-stack, database, AI and product skills.",
    category: "Project Ideas",
    difficulty: "Intermediate",
    technologies: ["Full-Stack", "Databases", "AI", "Mobile"],
    format: "Idea list",
    readingTime: "5 min read",
    sections: [
      {
        heading: "Full-stack and AI projects",
        bullets: [
          "Booking and appointment management system with admin dashboard",
          "Small e-commerce store with cart, orders and payment test mode",
          "Customer FAQ chatbot with admin-managed knowledge base",
          "Business automation workflow for leads and follow-up",
          "Inventory management system with stock alerts and reports",
          "School or training platform with courses, students and progress",
          "Flutter app connected to a secure REST API",
          "Personal finance dashboard with charts and budgets",
        ],
      },
    ],
  },
  {
    slug: "digital-literacy-checklist",
    title: "Digital Literacy Self-Assessment Checklist",
    description: "Check the everyday computer and internet skills you need before starting a technology pathway.",
    category: "Tutorial",
    difficulty: "Beginner",
    technologies: ["Computer Literacy"],
    format: "Checklist",
    readingTime: "3 min read",
    relatedPathway: "computer-fundamentals-digital-literacy",
    sections: [
      {
        heading: "Check your current skills",
        bullets: [
          "I can create, rename and organise files and folders",
          "I can copy files to a flash drive or cloud storage",
          "I can search the internet and open multiple tabs",
          "I can send and receive email with attachments",
          "I can use a word processor and a spreadsheet",
          "I can create strong passwords and identify suspicious links",
          "I can copy and paste text between applications",
          "I can take a screenshot and share it",
        ],
      },
      {
        heading: "Next step",
        paragraphs: ["If several items are unchecked, start with the Computer Fundamentals & Digital Literacy pathway before programming."],
      },
    ],
  },
];

export function getResource(slug: string) {
  return resources.find((resource) => resource.slug === slug);
}
