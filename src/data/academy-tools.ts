export interface CareerQuizQuestion {
  question: string;
  options: { label: string; scores: Record<string, number> }[];
}

export interface CareerResult {
  key: string;
  title: string;
  pathwaySlug: string;
  roadmapSlug: string;
  description: string;
}

export const careerQuizQuestions: CareerQuizQuestion[] = [
  {
    question: "Which activity sounds most interesting to you?",
    options: [
      { label: "Designing attractive app screens and user experiences", scores: { uiux: 3, frontend: 1 } },
      { label: "Writing logic and solving problems with code", scores: { backend: 2, fullstack: 2, frontend: 1 } },
      { label: "Building apps people can use on their phones", scores: { mobile: 3, frontend: 1 } },
      { label: "Using AI and automation to make work faster", scores: { ai: 3, backend: 1 } },
      { label: "Helping businesses and clients solve problems", scores: { freelance: 2, entrep: 2, uiux: 1 } },
    ],
  },
  {
    question: "How would you describe your current technical experience?",
    options: [
      { label: "Complete beginner — I am still learning computer basics", scores: { literacy: 3, frontend: 1, uiux: 1 } },
      { label: "I have tried some code tutorials", scores: { frontend: 2, mobile: 1, ai: 1 } },
      { label: "I can build small projects with guidance", scores: { frontend: 2, backend: 2, mobile: 2 } },
      { label: "I have built projects and want to go deeper", scores: { fullstack: 3, ai: 2, backend: 2 } },
    ],
  },
  {
    question: "What kind of work environment appeals to you?",
    options: [
      { label: "Creative visual work with users at the centre", scores: { uiux: 3, frontend: 1 } },
      { label: "A startup or software product team", scores: { fullstack: 3, frontend: 1, backend: 1 } },
      { label: "Freelancing and working directly with clients", scores: { freelance: 3, entrep: 1, uiux: 1 } },
      { label: "Building my own technology business", scores: { entrep: 3, freelance: 1, fullstack: 1 } },
    ],
  },
  {
    question: "Which tool or topic would you like to learn first?",
    options: [
      { label: "HTML, CSS, JavaScript and React", scores: { frontend: 3, fullstack: 1 } },
      { label: "APIs, databases and server logic", scores: { backend: 3, fullstack: 2 } },
      { label: "Flutter and mobile apps", scores: { mobile: 3 } },
      { label: "AI tools, prompts and automation", scores: { ai: 3 } },
      { label: "Figma and product design", scores: { uiux: 3 } },
    ],
  },
  {
    question: "What is your main goal right now?",
    options: [
      { label: "Get my first tech job or internship", scores: { frontend: 2, fullstack: 2, mobile: 1, backend: 1 } },
      { label: "Earn income through freelancing or clients", scores: { freelance: 3, frontend: 1, entrep: 1 } },
      { label: "Build my own product or business", scores: { entrep: 3, fullstack: 1, ai: 1 } },
      { label: "Learn valuable skills for personal growth", scores: { literacy: 1, ai: 1, frontend: 1, uiux: 1 } },
    ],
  },
];

export const careerResults: Record<string, CareerResult> = {
  frontend: {
    key: "frontend",
    title: "Frontend Developer",
    pathwaySlug: "frontend-development",
    roadmapSlug: "frontend-developer",
    description: "You enjoy building visible interfaces and interactive experiences. Start with web foundations and grow into React and full-featured frontends.",
  },
  uiux: {
    key: "uiux",
    title: "UI/UX & Product Designer",
    pathwaySlug: "ui-ux-product-design",
    roadmapSlug: "ui-ux-designer",
    description: "You think about people, clarity and visual quality. A product design pathway lets you turn that into research, wireframes, prototypes and design systems.",
  },
  backend: {
    key: "backend",
    title: "Backend Developer",
    pathwaySlug: "backend-development-databases",
    roadmapSlug: "backend-developer",
    description: "You like logic, data and how systems work behind the scenes. Focus on APIs, databases, authentication and reliable server-side engineering.",
  },
  fullstack: {
    key: "fullstack",
    title: "Full-Stack Software Engineer",
    pathwaySlug: "full-stack-software-engineering",
    roadmapSlug: "full-stack-engineer",
    description: "You want to build complete products. Combine frontend, backend, database and deployment skills into end-to-end engineering.",
  },
  mobile: {
    key: "mobile",
    title: "Mobile App Developer",
    pathwaySlug: "mobile-application-development",
    roadmapSlug: "mobile-developer",
    description: "You want to build apps people carry with them. Learn Flutter, mobile UX, APIs and app release preparation.",
  },
  ai: {
    key: "ai",
    title: "AI & Automation Specialist",
    pathwaySlug: "ai-business-automation",
    roadmapSlug: "ai-automation-specialist",
    description: "You are curious about AI and practical automation. Learn prompting, workflow design, integrations and AI assistants.",
  },
  freelance: {
    key: "freelance",
    title: "Technology Freelancer",
    pathwaySlug: "freelancing-client-acquisition",
    roadmapSlug: "frontend-developer",
    description: "You want to work with clients. Combine a practical skill like web development with positioning, proposals and client delivery.",
  },
  entrep: {
    key: "entrep",
    title: "Technology Entrepreneur",
    pathwaySlug: "technology-entrepreneurship-digital-monetization",
    roadmapSlug: "full-stack-engineer",
    description: "You want to build products and businesses. Start with digital skills, then add product building and monetization fundamentals.",
  },
  literacy: {
    key: "literacy",
    title: "Digital Foundations Learner",
    pathwaySlug: "computer-fundamentals-digital-literacy",
    roadmapSlug: "frontend-developer",
    description: "Start with computer confidence and digital literacy, then choose a specialist pathway when you are ready.",
  },
};

export interface AssessmentQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export const literacyQuestions: AssessmentQuestion[] = [
  { question: "What is a folder used for on a computer?", options: ["Adding more memory", "Organising files", "Connecting to Wi-Fi", "Printing documents"], correctIndex: 1 },
  { question: "Which of these is a strong password?", options: ["12345678", "password", "T!sh-Gold-92#k", "your name"], correctIndex: 2 },
  { question: "What should you check before downloading a file from an email link?", options: ["Nothing, links are always safe", "The sender, link address and whether you expected it", "Only the button colour", "The time of day"], correctIndex: 1 },
  { question: "What does a web browser do?", options: ["Stores only photos", "Opens and displays websites", "Prints spreadsheets", "Formats hard drives"], correctIndex: 1 },
  { question: "Which action creates a copy of a file in a new location?", options: ["Delete", "Rename", "Copy and paste", "Close"], correctIndex: 2 },
  { question: "What is cloud storage?", options: ["Storage on internet-connected servers", "A type of printer", "A keyboard shortcut", "A programming language"], correctIndex: 0 },
  { question: "What is the best response to an unexpected email asking for your password?", options: ["Reply with the password", "Click the link quickly", "Do not click — report or delete it", "Forward it to friends"], correctIndex: 2 },
  { question: "Which file extension is commonly used for an image?", options: [".docx", ".png", ".mp3", ".exe"], correctIndex: 1 },
];

export interface ProgrammingQuiz {
  slug: string;
  title: string;
  technology: string;
  questions: { question: string; options: string[]; correctIndex: number; explanation: string }[];
}

export const programmingQuizzes: ProgrammingQuiz[] = [
  {
    slug: "html-css",
    title: "HTML & CSS Fundamentals Quiz",
    technology: "HTML/CSS",
    questions: [
      { question: "Which HTML element is best for the main navigation links?", options: ["<div>", "<nav>", "<span>", "<header>"], correctIndex: 1, explanation: "The <nav> element semantically identifies navigation links." },
      { question: "Which CSS property changes the text colour?", options: ["background", "font-size", "color", "border"], correctIndex: 2, explanation: "color controls the foreground text colour." },
      { question: "Which value makes a flex container arrange items in a row?", options: ["flex-direction: row", "display: none", "position: fixed", "overflow: hidden"], correctIndex: 0, explanation: "flex-direction: row is the default and lays items horizontally." },
      { question: "What does the alt attribute on an image provide?", options: ["A tooltip colour", "Alternative text for accessibility", "Image animation", "A border style"], correctIndex: 1, explanation: "alt describes the image for screen readers and when images fail to load." },
    ],
  },
  {
    slug: "javascript",
    title: "JavaScript Fundamentals Quiz",
    technology: "JavaScript",
    questions: [
      { question: "Which keyword declares a value that should not be reassigned?", options: ["var", "let", "const", "function"], correctIndex: 2, explanation: "const creates a block-scoped binding that cannot be reassigned." },
      { question: "What does an array map() method return?", options: ["A new array with transformed items", "Only the first item", "A string", "undefined always"], correctIndex: 0, explanation: "map creates a new array by applying a function to each item." },
      { question: "Which operator compares both value and type?", options: ["=", "==", "===", "!="], correctIndex: 2, explanation: "=== checks strict equality without type coercion." },
      { question: "What is a function used for?", options: ["Reusing a block of logic", "Styling a page", "Storing an image", "Slowing down the browser"], correctIndex: 0, explanation: "Functions package reusable logic that can be called with inputs." },
    ],
  },
  {
    slug: "python-ai",
    title: "Python & AI Basics Quiz",
    technology: "Python / AI",
    questions: [
      { question: "Which Python data type stores key-value pairs?", options: ["list", "tuple", "dictionary", "string"], correctIndex: 2, explanation: "A dictionary stores key-value pairs." },
      { question: "Why should you verify AI-generated answers?", options: ["AI can produce confident but incorrect information", "AI cannot read text", "It makes answers shorter", "It is always required by law"], correctIndex: 0, explanation: "Generative AI can hallucinate; verify facts and code before relying on them." },
      { question: "What is a prompt?", options: ["A type of database", "The instruction or input given to an AI model", "A programming language", "A server"], correctIndex: 1, explanation: "A prompt is the input that guides the AI response." },
      { question: "Which Python keyword defines a function?", options: ["func", "define", "def", "function"], correctIndex: 2, explanation: "def defines a function in Python." },
    ],
  },
  {
    slug: "git-github",
    title: "Git & GitHub Quiz",
    technology: "Git",
    questions: [
      { question: "Which command saves a snapshot of staged changes?", options: ["git push", "git commit", "git clone", "git status"], correctIndex: 1, explanation: "git commit records staged changes in history." },
      { question: "What is a branch used for?", options: ["Deleting repositories", "Working on a feature separately", "Hosting a website", "Writing SQL"], correctIndex: 1, explanation: "Branches isolate work until it is ready to merge." },
      { question: "What is a pull request?", options: ["A request to review and merge changes", "A command to delete Git", "A database backup", "A type of API key"], correctIndex: 0, explanation: "A pull request proposes changes for review and merge on GitHub." },
      { question: "Which command downloads a remote repository to your computer?", options: ["git commit", "git clone", "git add", "git log"], correctIndex: 1, explanation: "git clone copies a remote repository locally." },
    ],
  },
];

export interface CodingChallenge {
  slug: string;
  title: string;
  level: string;
  language: string;
  description: string;
  requirements: string[];
  hint: string;
  solution: string;
}

export const codingChallenges: CodingChallenge[] = [
  {
    slug: "profile-card",
    title: "Responsive Profile Card",
    level: "Beginner",
    language: "HTML/CSS",
    description: "Build a centered profile card with a photo, name, short bio, skill tags and a contact button that works on mobile.",
    requirements: ["Use semantic HTML", "Use Flexbox or Grid", "Include accessible alt text", "Style hover and focus states"],
    hint: "Start with a single card container, stack content with flex-direction: column and use max-width so it stays readable on mobile.",
    solution: "<article style=\"max-width:320px;margin:auto;padding:24px;border-radius:16px;background:#111;color:#fafafa\">\n  <img src=\"profile.jpg\" alt=\"Portrait\" style=\"width:96px;height:96px;border-radius:50%;object-fit:cover\">\n  <h2>Daniel Mutinda</h2>\n  <p>Frontend learner building practical projects.</p>\n  <a href=\"#contact\">Contact me</a>\n</article>",
  },
  {
    slug: "temperature-converter",
    title: "Temperature Converter Function",
    level: "Beginner",
    language: "JavaScript",
    description: "Write a function that converts Celsius to Fahrenheit and handles invalid input gracefully.",
    requirements: ["Accept a number", "Return Fahrenheit rounded to one decimal", "Throw an error for non-numeric input"],
    hint: "Formula: Fahrenheit = (Celsius × 9/5) + 32. Check typeof value !== 'number' or Number.isNaN(value) first.",
    solution: "function celsiusToFahrenheit(celsius) {\n  if (typeof celsius !== 'number' || Number.isNaN(celsius)) {\n    throw new Error('Temperature must be a number');\n  }\n  return Math.round(((celsius * 9) / 5 + 32) * 10) / 10;\n}",
  },
  {
    slug: "word-frequency",
    title: "Word Frequency Counter",
    level: "Intermediate",
    language: "Python",
    description: "Count how many times each word appears in a paragraph while ignoring punctuation and letter case.",
    requirements: ["Ignore punctuation and case", "Return a dictionary of counts", "Handle empty input"],
    hint: "Lowercase the text, remove punctuation using simple character filtering, split on spaces, then update a dictionary.",
    solution: "import re\nfrom collections import Counter\n\ndef word_frequency(text):\n    words = re.findall(r\"[a-zA-Z']+\", text.lower())\n    return dict(Counter(words))",
  },
  {
    slug: "api-user-endpoint",
    title: "User API Endpoint",
    level: "Intermediate",
    language: "FastAPI / Node.js",
    description: "Design a REST endpoint that lists users, validates an optional search query and returns proper status codes.",
    requirements: ["Support GET /users?search=", "Return JSON array", "Validate query length", "Handle invalid requests with 400"],
    hint: "Separate routing, validation and response shape. Test with Postman for empty, invalid and successful searches.",
    solution: "FastAPI example:\n\nfrom fastapi import FastAPI, Query\napp = FastAPI()\nUSERS = [{\"id\": 1, \"name\": \"Amina\"}, {\"id\": 2, \"name\": \"Brian\"}]\n\n@app.get(\"/users\")\ndef list_users(search: str = Query(default=\"\", max_length=50)):\n    term = search.strip().lower()\n    if not term:\n        return USERS\n    return [u for u in USERS if term in u[\"name\"].lower()]",
  },
];

export interface StackOption {
  id: string;
  name: string;
  useCase: string;
  bestFor: string[];
  layers: { label: string; tools: string }[];
}

export const stackOptions: StackOption[] = [
  {
    id: "next-fullstack",
    name: "Next.js Full-Stack",
    useCase: "Marketing sites, dashboards, SaaS products and full-stack web applications.",
    bestFor: ["Web apps", "SaaS", "Dashboards", "Business systems"],
    layers: [
      { label: "Frontend", tools: "Next.js, React, TypeScript, Tailwind CSS" },
      { label: "Backend", tools: "Next.js route handlers / server actions" },
      { label: "Database", tools: "PostgreSQL or Supabase" },
      { label: "Deployment", tools: "Vercel" },
    ],
  },
  {
    id: "fastapi-vue",
    name: "Python API + Vue/React",
    useCase: "Data-heavy products, AI services, marketplaces and custom business platforms.",
    bestFor: ["APIs", "AI services", "Marketplaces", "Internal tools"],
    layers: [
      { label: "Frontend", tools: "Vue.js or React, Tailwind CSS" },
      { label: "Backend", tools: "FastAPI, Python" },
      { label: "Database", tools: "PostgreSQL / Supabase" },
      { label: "Deployment", tools: "Docker, VPS / cloud host" },
    ],
  },
  {
    id: "go-microservices",
    name: "Go Microservices & Real-Time",
    useCase: "Telecom, VoIP, high-throughput APIs and real-time service platforms.",
    bestFor: ["Telecom", "VOIP", "Real-time", "High-throughput APIs"],
    layers: [
      { label: "Client", tools: "Next.js or Flutter" },
      { label: "Services", tools: "Go, FastAPI" },
      { label: "Messaging/Realtime", tools: "WebRTC, WebSockets, queues" },
      { label: "Infrastructure", tools: "Docker, DigitalOcean, monitoring" },
    ],
  },
  {
    id: "flutter-mobile",
    name: "Flutter + Backend API",
    useCase: "Cross-platform Android and iOS apps with cloud data and authentication.",
    bestFor: ["Mobile apps", "Field tools", "Customer apps"],
    layers: [
      { label: "App", tools: "Flutter, Dart" },
      { label: "Backend", tools: "REST API (FastAPI / Node.js)" },
      { label: "Data & Auth", tools: "Firebase or Supabase" },
      { label: "Distribution", tools: "Play Store, internal APK distribution" },
    ],
  },
  {
    id: "ai-automation",
    name: "AI & Automation Stack",
    useCase: "Assistants, internal automation, content workflows and customer follow-up.",
    bestFor: ["AI assistants", "Automation", "Operations", "Lead follow-up"],
    layers: [
      { label: "Interface", tools: "Web app, WhatsApp, chat widget" },
      { label: "Orchestration", tools: "n8n / Make, Python workflows" },
      { label: "AI & APIs", tools: "OpenAI, Claude, webhooks, email" },
      { label: "Storage", tools: "Notion / Airtable / Supabase" },
    ],
  },
  {
    id: "wordpress-business",
    name: "WordPress Business Stack",
    useCase: "Brochure websites, blogs, small stores and content-managed business sites.",
    bestFor: ["Business websites", "Blogs", "Small e-commerce"],
    layers: [
      { label: "CMS", tools: "WordPress" },
      { label: "Page building", tools: "Gutenberg or Elementor" },
      { label: "E-commerce", tools: "WooCommerce" },
      { label: "Hosting", tools: "Truehost / cPanel / managed hosting" },
    ],
  },
];

export interface ProjectIdea {
  title: string;
  level: string;
  category: string;
  description: string;
  skills: string[];
  tools: string[];
  stretchGoal: string;
}

export const projectIdeaPool: ProjectIdea[] = [
  { title: "Local Business Booking App", level: "Intermediate", category: "Full-Stack", description: "A booking system for a salon, clinic or tutor with services, available slots and admin approval.", skills: ["Forms & validation", "Database relationships", "Admin dashboard"], tools: ["Next.js", "PostgreSQL / Supabase"], stretchGoal: "Add automated WhatsApp or email reminders." },
  { title: "AI Study Assistant", level: "Beginner", category: "AI", description: "A chatbot that helps learners quiz themselves on notes they paste in.", skills: ["Prompt engineering", "Chat UI", "API integration"], tools: ["React", "OpenAI / Claude API"], stretchGoal: "Save quiz history and show progress." },
  { title: "Personal Expense Tracker", level: "Beginner", category: "Mobile", description: "A mobile app to record expenses, group them by category and show monthly totals.", skills: ["Mobile layouts", "State management", "Local storage"], tools: ["Flutter", "SQLite / Supabase"], stretchGoal: "Add charts and monthly budget alerts." },
  { title: "Freelance Client Tracker", level: "Beginner", category: "Web", description: "A simple CRM for freelancers to track leads, proposals, project status and follow-up dates.", skills: ["CRUD", "Data modelling", "UI flow"], tools: ["Next.js", "Supabase"], stretchGoal: "Add email templates and invoice status." },
  { title: "Small E-commerce Store", level: "Intermediate", category: "Full-Stack", description: "A product store with catalogue, search, cart, checkout test mode and order management.", skills: ["Cart state", "Payments integration", "Admin screens"], tools: ["Next.js", "PostgreSQL", "Stripe / Paystack"], stretchGoal: "Add discounts and delivery zones." },
  { title: "Farmer Produce Marketplace", level: "Advanced", category: "Full-Stack", description: "A marketplace connecting producers with buyers with listings, messaging and admin moderation.", skills: ["Multi-user roles", "Search", "Security", "Messaging"], tools: ["React", "FastAPI", "PostgreSQL"], stretchGoal: "Add delivery tracking and SMS alerts." },
  { title: "AI Customer Support Assistant", level: "Intermediate", category: "AI & Automation", description: "A support assistant trained on a small FAQ knowledge base with a fallback to human contact.", skills: ["Prompt design", "Knowledge base", "Automation"], tools: ["n8n / Make", "OpenAI API", "Notion"], stretchGoal: "Add conversation logging and weekly summaries." },
  { title: "Portfolio Website Redesign", level: "Beginner", category: "UI/UX", description: "Redesign a real business website with improved structure, mobile layout and clear calls to action.", skills: ["Research", "Wireframing", "Visual design"], tools: ["Figma", "Next.js or WordPress"], stretchGoal: "Run a small usability review with three people." },
  { title: "Inventory & Invoicing System", level: "Intermediate", category: "Backend", description: "An API and dashboard for products, stock levels, customers, invoices and simple reports.", skills: ["REST APIs", "Reporting", "Auth", "Validation"], tools: ["FastAPI", "PostgreSQL", "React"], stretchGoal: "Add low-stock alerts and CSV export." },
  { title: "Student Revision Quiz Platform", level: "Intermediate", category: "Full-Stack", description: "A quiz app with question banks, timed practice, scores, explanations and leaderboard.", skills: ["Quiz logic", "Data modelling", "Progress tracking"], tools: ["Next.js", "Supabase"], stretchGoal: "Add teacher dashboard and question import." },
  { title: "Small Business Automation Workflow", level: "Beginner", category: "AI & Automation", description: "Automate lead capture from a form into a sheet, notification email and follow-up reminder.", skills: ["Workflow mapping", "Webhooks", "Testing"], tools: ["Google Apps Script / n8n", "Gmail", "Sheets"], stretchGoal: "Add an AI-written summary for each lead." },
  { title: "Portfolio CMS Website", level: "Beginner", category: "Web", description: "A portfolio site where projects and blog posts are managed from a simple content dashboard.", skills: ["Content modelling", "CMS", "SEO basics"], tools: ["Next.js", "Supabase / WordPress"], stretchGoal: "Add search and newsletter signup." },
];

export const readinessChecklist = [
  "I can use a computer confidently (files, browser, email, typing).",
  "I have a working laptop or reliable computer access.",
  "I can commit to regular study time each week.",
  "I have completed at least one small practice project or exercise.",
  "I can use Git to save my work and push to GitHub.",
  "I can build a basic web page with HTML and CSS.",
  "I can write basic JavaScript or Python logic.",
  "I have a GitHub profile or portfolio page.",
  "I can write a clear README for a project.",
  "I can describe a project I built and the problem it solves.",
  "I am comfortable asking questions and receiving feedback.",
  "I have a current CV or profile summary ready to improve.",
];

export const roadmapRecommendationOptions = {
  experience: ["Complete beginner", "Some coding practice", "Built a few projects", "Experienced developer"],
  interest: ["Websites & interfaces", "Servers, APIs & data", "Complete products", "Mobile apps", "AI & automation", "Design & UX", "Freelancing & business"],
};

export function recommendRoadmap(experience: string, interest: string) {
  const beginner = experience === "Complete beginner";
  if (interest === "Design & UX") return { roadmapSlug: "ui-ux-designer", pathwaySlug: "ui-ux-product-design", title: "UI/UX Designer Roadmap" };
  if (interest === "Mobile apps") return { roadmapSlug: "mobile-developer", pathwaySlug: "mobile-application-development", title: "Mobile Developer Roadmap" };
  if (interest === "AI & automation") return { roadmapSlug: "ai-automation-specialist", pathwaySlug: "ai-business-automation", title: "AI Automation Specialist Roadmap" };
  if (interest === "Servers, APIs & data") return { roadmapSlug: "backend-developer", pathwaySlug: "backend-development-databases", title: "Backend Developer Roadmap" };
  if (interest === "Complete products" || (!beginner && interest === "Websites & interfaces" && experience !== "Some coding practice")) {
    return { roadmapSlug: "full-stack-engineer", pathwaySlug: "full-stack-software-engineering", title: "Full-Stack Engineer Roadmap" };
  }
  if (interest === "Freelancing & business") return { roadmapSlug: "frontend-developer", pathwaySlug: "freelancing-client-acquisition", title: "Frontend Developer Roadmap + Freelancing Pathway" };
  return { roadmapSlug: "frontend-developer", pathwaySlug: "frontend-development", title: "Frontend Developer Roadmap" };
}
