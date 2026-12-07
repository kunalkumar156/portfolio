// Everything the site says lives here. Edit this file to update the portfolio;
// the components only handle layout and motion.

export const SITE_URL = "https://kishor-kunal-portfolio.vercel.app";

export const profile = {
  name: "Kishor Kunal",
  role: "Product engineer & AI evaluation engineer",
  location: "Patna, India",
  timezone: "Asia/Kolkata",
  email: "yoyokunal156@gmail.com",
  resume: "/resume.pdf",
  summary:
    "I build production React and Next.js products, and I write the evaluation tasks that frontier AI agents get wrong, for Turing and Handshake AI.",
};

export const socials = [
  { label: "GitHub", handle: "kunalkumar156", href: "https://github.com/kunalkumar156" },
  { label: "LinkedIn", handle: "kishor-kunal", href: "https://www.linkedin.com/in/kishor-kunal-8a5656196/" },
  { label: "X", handle: "@btwitskishor", href: "https://twitter.com/btwitskishor" },
  { label: "Hashnode", handle: "devsavant", href: "https://devsavant.hashnode.dev/" },
  { label: "npm", handle: "~kunalkumar156", href: "https://www.npmjs.com/~kunalkumar156" },
] as const;

export const stats = [
  { value: 40, suffix: "+", decimals: 0, label: "AI evaluation tasks authored" },
  { value: 5, suffix: "", decimals: 1, label: "out of 5 in expert review" },
  { value: 200, suffix: "+", decimals: 0, label: "AuraUI components shipped" },
  { value: 150, suffix: "+", decimals: 0, label: "SKUs on the storefront I run" },
];

export const recentlyWith = ["Turing", "Handshake AI", "Outlier", "Java Sports", "AuraUI"];

export const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Python",
  "Docker",
  "Shopify GraphQL",
  "Tailwind CSS",
  "Framer Motion",
  "NumPy & SciPy",
  "Supabase",
  "Gemini API",
  "Claude Code",
  "MCP servers",
  "Harbor",
  "Node.js",
  "Vercel",
];

export type Project = {
  slug: string;
  title: string;
  year: string;
  role: string;
  kind: string;
  tagline: string;
  points?: string[];
  stack: string[];
  image?: string;
  url?: string;
  urlLabel?: string;
  repo?: string;
  accent: string;
};

export const featured: Project[] = [
  {
    slug: "javasports",
    title: "Java Sports",
    year: "2026",
    role: "Software Engineer",
    kind: "Headless commerce",
    tagline:
      "A headless Shopify storefront for a cricket-gear brand. Live, taking real orders, and mine to run.",
    points: [
      "Next.js App Router on Shopify's Storefront GraphQL API, with server-action carts and customer accounts.",
      "Shipped photo reviews, a returns flow and coupon fixes, plus a Meta catalogue feed and a server-side Purchase event from Shopify's orders/paid webhook.",
      "Gemini-powered product recommendations and chat; Claude Code and MCP servers in the daily dev loop.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Shopify GraphQL", "Tailwind", "Gemini"],
    image: "/work/javasports.jpg",
    url: "https://www.javasports.in",
    urlLabel: "javasports.in",
    accent: "#FDBA74",
  },
  {
    slug: "auraui",
    title: "AuraUI",
    year: "2024 — now",
    role: "Co-creator",
    kind: "Open source",
    tagline:
      "Copy. Paste. Ship. An open-source React component library with 200+ animated, SEO-friendly components.",
    points: [
      "200+ components, 10,000+ visitors and 1,000+ monthly active users.",
      "In 2026 I built the template system: auth-gated downloads, a free and pro catalogue, and production Next.js templates such as Launchpad and Restaurant & Club.",
    ],
    stack: ["Next.js", "React", "Tailwind", "Framer Motion", "Supabase", "MDX"],
    image: "/work/auraui.jpg",
    url: "https://www.auraui.com",
    urlLabel: "auraui.com",
    repo: "https://github.com/Shubham0850/auraui",
    accent: "#A78BFA",
  },
];

export const projects: Project[] = [
  {
    slug: "tweak",
    title: "Tweak",
    year: "2025",
    role: "Solo",
    kind: "macOS app",
    tagline: "A menu-bar app that rewrites whatever text you copied, anywhere on macOS, with one shortcut.",
    stack: ["Electron", "TypeScript", "Gemini API"],
    image: "/work/tweak.jpg",
    url: "https://tweak-frontend.vercel.app",
    urlLabel: "Website",
    repo: "https://github.com/kunalkumar156/tweaktext",
    accent: "#4ADE80",
  },
  {
    slug: "studybubble",
    title: "StudyBubble",
    year: "2025",
    role: "Solo",
    kind: "iPad web app",
    tagline: "Write on your iPad, shade the bit you're stuck on, and get a tutor's help on exactly that.",
    stack: ["Next.js", "TypeScript", "Canvas", "Drive API"],
    url: "https://studybubble.vercel.app",
    urlLabel: "Try it",
    accent: "#C4B5FD",
  },
  {
    slug: "aura-icons",
    title: "Aura Icons",
    year: "2025",
    role: "AuraUI",
    kind: "npm package",
    tagline: "150+ tree-shakeable React SVG icons, published on npm as @auralabs/aura-icons.",
    stack: ["React", "SVG", "npm"],
    image: "/work/icons.jpg",
    url: "https://icons.auraui.com",
    urlLabel: "icons.auraui.com",
    repo: "https://github.com/Shubham0850/aura-icons",
    accent: "#F5F5F5",
  },
];

export const evals = {
  steps: [
    {
      title: "Frame a real problem",
      body: "Realistic engineering or software work with simulated data, where the hard part is the analysis, not a trick hidden in the wording.",
    },
    {
      title: "Prove it can be solved",
      body: "A reference solution, an independent second solver and an automated verifier, packaged in Docker in Harbor format.",
    },
    {
      title: "Make it impossible to game",
      body: "Calibrate tolerances across random seeds and attack every shortcut I can think of, so only genuine reasoning earns a pass.",
    },
    {
      title: "Get it through every gate",
      body: "Automated review, oracle and anti-cheat checks, a pass@k gate frontier models must fail, then expert human review.",
    },
  ],
  numbers: [
    { value: "40+", label: "tasks authored across two benchmark programmes" },
    { value: "5.0", label: "out of 5 from domain-expert reviewers" },
    { value: "0/5", label: "frontier pass rate on five of my tasks" },
    { value: "7", label: "tasks through the full pipeline in one week" },
  ],
  domains: [
    "Civil engineering",
    "Electrical engineering",
    "Mechanical & aerospace",
    "Software systems",
    "Security & forensics",
    "Cryptography",
    "Data engineering",
    "ML training",
    "ML evaluation",
    "Multimodal reasoning",
  ],
};

export type Role = {
  company: string;
  title: string;
  period: string;
  place: string;
  points: string[];
  tags: string[];
};

export const experience: Role[] = [
  {
    company: "Turing",
    title: "Benchmark Task Author, Terminal-Bench Science",
    period: "Oct — Nov 2026",
    place: "Remote · Contract",
    points: [
      "Authored 16 end-to-end evaluation tasks for AI agents in civil, electrical and mechanical/aerospace engineering: problem, simulated sensor data, reference solution, independent second solver and automated verifier.",
      "Tasks approved at 5.0/5.0 by domain-expert reviewers; 7 cleared the full pipeline in a single week.",
      "Calibrated grading tolerances across random seeds and tested every known shortcut, so a pass takes real engineering analysis rather than a curve fit.",
    ],
    tags: ["Python", "NumPy", "SciPy", "Docker", "Harbor"],
  },
  {
    company: "Handshake AI",
    title: "AI Evaluation Engineer · Technical Task Author",
    period: "Jul — Oct 2026",
    place: "Remote · Contract",
    points: [
      "Authored Terminal-Bench 2 and 3 tasks in software systems, data engineering, security and forensics, cryptography, ML evaluation and ML training.",
      "7 tasks cleared the full automated pipeline; 5 were failed by the benchmark model in 5 of 5 trials, and 1 was approved into the reference corpus.",
      "Wrote graduate-level multimodal engineering problems that frontier models got wrong through image-reasoning errors, not arithmetic slips.",
    ],
    tags: ["Python", "Bash", "Docker", "Rubrics", "pass@k"],
  },
  {
    company: "Java Sports",
    title: "Software Engineer · E-commerce & AI",
    period: "2026 — Present",
    place: "Patna, India",
    points: [
      "Built and run the brand's headless Shopify storefront: 150+ SKUs, AI recommendations and chat on the Gemini API.",
      "Brought AI-assisted development (Claude Code, MCP servers) into the workflow, speeding up feature delivery by about 30%.",
    ],
    tags: ["Next.js", "TypeScript", "GraphQL", "Shopify"],
  },
  {
    company: "Outlier AI",
    title: "AI Training & Model Evaluation",
    period: "2025",
    place: "Remote · Contract",
    points: [
      "Evaluated 300+ AI-generated code responses for correctness, reasoning quality and errors hidden inside confident-sounding output.",
      "Rated and ranked competing model responses against written rubrics, scoring the reasoning as well as the result.",
    ],
    tags: ["RLHF", "Code review", "Rubrics"],
  },
  {
    company: "AuraUI",
    title: "Co-creator & Frontend Developer",
    period: "2024 — Present",
    place: "Open source",
    points: [
      "Co-built an open-source React component library: 200+ UI modules, 10,000+ visitors, 1,000+ monthly active users.",
    ],
    tags: ["React", "Next.js", "Tailwind", "Framer Motion"],
  },
];

export const credentials = [
  { title: "Rubrics Academy", issuer: "Handshake AI", date: "Nov 2026", note: "Rubric design for AI model evaluation" },
  { title: "Introduction to Agents", issuer: "Mercor", date: "Oct 2026", note: "Credential MRC-2026-NYY4RT7T" },
  { title: "BSc, Physics", issuer: "Patliputra University", date: "2019 — 2022", note: "Patna, India" },
];

export const toolbox = [
  {
    group: "Product",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Shopify GraphQL", "Supabase", "Node.js"],
  },
  {
    group: "Evaluation",
    items: ["Python", "NumPy", "SciPy", "Docker", "Harbor", "Bash", "Rubric design", "pass@k calibration"],
  },
  {
    group: "AI tooling",
    items: ["Claude Code", "MCP servers", "Gemini API", "Cursor", "Prompt engineering"],
  },
];

export const posts = [
  {
    title: "What it costs us to live on Mars",
    date: "Apr 2025",
    href: "https://devsavant.hashnode.dev/the-price-of-reaching-mars",
  },
  {
    title: "AuraUI: crafting seamless frontend experiences",
    date: "Jul 2024",
    href: "https://devsavant.hashnode.dev/auraui-component-library-crafting-seamless-frontend-experiences",
    image: "/auraui.avif",
  },
  {
    title: "Backend development basics: an overview",
    date: "Apr 2024",
    href: "https://devsavant.hashnode.dev/backend-development-basics-an-overview",
    image: "/backend.avif",
  },
  {
    title: "A simplified guide to Big O notation",
    date: "Sep 2023",
    href: "https://devsavant.hashnode.dev/simplified-guide-to-big-o-notation-making-algorithms-easier-to-understand",
    image: "/blog3.avif",
  },
  {
    title: "Data structures and algorithms, simplified",
    date: "Sep 2023",
    href: "https://devsavant.hashnode.dev/data-structures-and-algorithms-simplified-your-quick-guide-to-key-concepts",
    image: "/dsa.avif",
  },
  {
    title: "Web development evolution: the historical milestones",
    date: "Feb 2023",
    href: "https://devsavant.hashnode.dev/web-development-evolution-tracing-the-historical-milestones",
    image: "/blog2.avif",
  },
];
