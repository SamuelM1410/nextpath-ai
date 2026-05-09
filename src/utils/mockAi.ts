// ─── Resource Types ───────────────────────────────────────────────
export type ResourceType = 'course' | 'video' | 'article' | 'community' | 'tool' | 'template';

export type LearningResource = {
  id: string;
  type: ResourceType;
  title: string;
  provider: string;
  url: string;
  duration?: string;
};

// ─── Task ────────────────────────────────────────────────────────
export type Task = {
  id: string;
  description: string;
  completed: boolean;
  resources?: LearningResource[];
};

// ─── Skill Module ────────────────────────────────────────────────
export type SkillModule = {
  id: string;
  name: string;
  category: string;
  description: string;
  tasks: Task[];
};

// ─── Project Blueprint ───────────────────────────────────────────
export type ProjectBlueprint = {
  id: string;
  title: string;
  description: string;
  steps: Task[];
  deliverable: string;
};

// ─── Deliverable ─────────────────────────────────────────────────
export type Deliverable = { id: string; label: string };

// ─── Weekly Mission ──────────────────────────────────────────────
export type WeeklyMission = {
  id: string;
  week: number;
  title: string;
  tasks: string[];   // task IDs to complete this week
};

// ─── Opportunity ─────────────────────────────────────────────────
export type Opportunity = {
  id: string;
  type: 'freelance' | 'startup' | 'community' | 'monetization' | 'launch';
  title: string;
  description: string;
  unlockAfter: string; // phase id
  url?: string;
};

// ─── Roadmap Phase ───────────────────────────────────────────────
export type RoadMapPhase = {
  id: string;
  title: string;
  duration: string;
  description: string;
  skills: SkillModule[];
  projects: ProjectBlueprint[];
  deliverables: Deliverable[];
};

// ─── Top-level result ────────────────────────────────────────────
export type AnalysisResult = {
  careerDirection: string;
  timeline: string;
  summary: string;
  whyThisPath: string;
  phases: RoadMapPhase[];
  weeklyMissions: WeeklyMission[];
  opportunities: Opportunity[];
};

// ─── AI Mentor (simple mock) ─────────────────────────────────────
const mentorResponses: Record<string, string> = {
  "validate": "To validate your startup idea, start with 5 customer interviews. Ask about their problems, not your solution. Use The Mom Test framework: never pitch — just listen. Build a smoke-test landing page and measure sign-ups before writing a line of code.",
  "portfolio": "Your portfolio should tell a story. Lead with 3 case studies that show process, not just screenshots. Include: the problem, your approach, the solution, and measurable results. Host it on a custom domain using Webflow or Framer.",
  "tools": "For your current phase, focus on: Figma (design), Webflow or Framer (no-code), Notion (planning), and Tally (forms). Don't learn too many tools at once — mastery of 3-4 core tools beats surface knowledge of 10.",
  "launch": "Ship your MVP in under 2 weeks. Use Product Hunt for your first launch — schedule for Tuesday at midnight PT. Prepare a 60-second demo video, 5 screenshots, and a compelling tagline. Collect emails before launch day.",
  "monetize": "Start with freelance services — they generate revenue fastest. Package your design skills into a fixed-price offer (e.g., '$997 Landing Page Package'). Then transition to scalable products: templates, micro-SaaS, or paid communities.",
  "default": "Based on your roadmap, I'd recommend focusing on your current phase tasks first. Complete the skill modules, build the projects, and ship deliverables. Each completed phase unlocks new opportunities. What specific area would you like guidance on?"
};

export const getAIMentorResponse = (question: string): string => {
  const q = question.toLowerCase();
  if (q.includes('validat') || q.includes('idea') || q.includes('startup')) return mentorResponses.validate;
  if (q.includes('portfolio') || q.includes('website') || q.includes('showcase')) return mentorResponses.portfolio;
  if (q.includes('tool') || q.includes('software') || q.includes('stack')) return mentorResponses.tools;
  if (q.includes('launch') || q.includes('ship') || q.includes('product hunt')) return mentorResponses.launch;
  if (q.includes('money') || q.includes('monetiz') || q.includes('earn') || q.includes('freelanc') || q.includes('income')) return mentorResponses.monetize;
  return mentorResponses.default;
};

// ─── Path Regeneration Presets ───────────────────────────────────
export const pathPresets = [
  { id: 'ai',        label: 'AI & Automation',    icon: '🤖', focus: 'Building AI-powered tools and automation services' },
  { id: 'startup',   label: 'Startup Building',   icon: '🚀', focus: 'Validating ideas and launching scalable products' },
  { id: 'freelance', label: 'Freelancing',         icon: '💼', focus: 'Packaging skills into client-facing services' },
  { id: 'design',    label: 'Product Design',      icon: '🎨', focus: 'Mastering UI/UX and design systems' },
  { id: 'technical', label: 'Technical Dev',       icon: '⚡', focus: 'Full-stack engineering and code-first building' },
];

// ─── Main Data Generator ─────────────────────────────────────────
export const analyzeInput = async (_input: string): Promise<AnalysisResult> => {
  await new Promise(r => setTimeout(r, 3000));

  return {
    careerDirection: "Tech Entrepreneur / Product Builder",
    timeline: "12 Months",
    summary: "Based on your unique mix of strategic thinking, desire to build, and hands-on learning style, your optimal path involves mastering product design & no-code tools, launching real micro-products, and monetizing through freelance services and startup ventures.",
    whyThisPath: "Your quiz answers reveal a builder mindset — you prefer learning by doing over theory. You're drawn to technology and entrepreneurship, which makes the Product Builder path ideal. This roadmap prioritizes shipping real projects early while building the design and marketing skills needed to succeed independently.",
    phases: [
      /* ──── PHASE 1 ──── */
      {
        id: "phase1", title: "Foundations", duration: "0–3 months",
        description: "Master the core tools and frameworks required to design, build, and ship independent digital products.",
        skills: [
          {
            id: "sm_design", name: "Product Design", category: "Design",
            description: "Create intuitive, high-converting user interfaces from scratch.",
            tasks: [
              { id: "p1t1", description: "Study 5 top-performing startup landing pages and document UX patterns", completed: false,
                resources: [
                  { id: "r1", type: "course", title: "Product Design Foundations", provider: "Skilio", url: "https://skilio.com/paths/product-design", duration: "6h" },
                  { id: "r2", type: "video", title: "The Best Landing Pages — Full Breakdown", provider: "YouTube · Flux Academy", url: "https://youtube.com", duration: "22 min" },
                ] },
              { id: "p1t2", description: "Complete the Skilio Product Design Foundations course", completed: false,
                resources: [{ id: "r3", type: "course", title: "Product Design Foundations", provider: "Skilio", url: "https://skilio.com/paths/product-design", duration: "6h" }] },
              { id: "p1t3", description: "Learn Figma basics: auto-layout, components, constraints", completed: false,
                resources: [
                  { id: "r4", type: "tool", title: "Figma", provider: "Figma", url: "https://figma.com" },
                  { id: "r5", type: "video", title: "Figma in 60 Minutes — Full Course", provider: "YouTube · DesignCourse", url: "https://youtube.com", duration: "58 min" },
                ] },
              { id: "p1t4", description: "Design a full mobile app screen with proper spacing and hierarchy", completed: false,
                resources: [{ id: "r6", type: "article", title: "Refactoring UI — Design Tips", provider: "Refactoring UI", url: "https://www.refactoringui.com/" }] },
              { id: "p1t5", description: "Create an interactive Figma prototype with 3+ linked screens", completed: false,
                resources: [{ id: "r7", type: "video", title: "How to Prototype in Figma (Advanced)", provider: "YouTube · Femke", url: "https://youtube.com", duration: "18 min" }] },
              { id: "p1t6", description: "Study color theory and build a custom design token system", completed: false,
                resources: [{ id: "r8", type: "article", title: "Color in UI Design — Practical Framework", provider: "Erik Kennedy", url: "https://learnui.design" }] },
            ]
          },
          {
            id: "sm_nocode", name: "No-Code Development", category: "Engineering",
            description: "Build fully functional web applications without writing code.",
            tasks: [
              { id: "p1t7", description: "Complete the Skilio Digital Professions learning path", completed: false,
                resources: [{ id: "r9", type: "course", title: "Digital Professions Learning Path", provider: "Skilio", url: "https://skilio.com/paths/digital-professions", duration: "8h" }] },
              { id: "p1t8", description: "Finish Webflow University 101 course", completed: false,
                resources: [
                  { id: "r10", type: "course", title: "Webflow 101", provider: "Webflow University", url: "https://university.webflow.com", duration: "4h" },
                  { id: "r11", type: "tool", title: "Webflow", provider: "Webflow", url: "https://webflow.com" },
                ] },
              { id: "p1t9", description: "Build a personal portfolio with 3 case study sections", completed: false },
              { id: "p1t10", description: "Connect a CMS collection to dynamically render blog posts", completed: false,
                resources: [{ id: "r12", type: "video", title: "Webflow CMS — Complete Walkthrough", provider: "YouTube · Finsweet", url: "https://youtube.com", duration: "32 min" }] },
              { id: "p1t11", description: "Set up a custom domain and publish your portfolio live", completed: false },
              { id: "p1t12", description: "Learn Framer fundamentals and recreate a SaaS hero section", completed: false,
                resources: [
                  { id: "r13", type: "tool", title: "Framer", provider: "Framer", url: "https://framer.com" },
                  { id: "r14", type: "video", title: "Build a SaaS Landing Page in Framer", provider: "YouTube · Jesse Showalter", url: "https://youtube.com", duration: "45 min" },
                ] },
            ]
          }
        ],
        projects: [
          {
            id: "proj_portfolio", title: "Build Your Personal Portfolio",
            description: "Design and develop a live portfolio website showcasing your skills and first case studies.",
            deliverable: "Live portfolio website",
            steps: [
              { id: "pp1s1", description: "Define your personal brand positioning", completed: false },
              { id: "pp1s2", description: "Wireframe 4 core pages (Home, About, Work, Contact)", completed: false },
              { id: "pp1s3", description: "Design high-fidelity mockups in Figma", completed: false },
              { id: "pp1s4", description: "Build the site in Webflow or Framer", completed: false },
              { id: "pp1s5", description: "Publish to a custom domain", completed: false },
            ]
          },
          {
            id: "proj_landing", title: "Design a Startup Landing Page",
            description: "Create a complete, high-converting landing page concept for a real or fictional startup.",
            deliverable: "Landing page prototype (Figma + live)",
            steps: [
              { id: "pp2s1", description: "Research 3 competitor landing pages", completed: false },
              { id: "pp2s2", description: "Write compelling conversion-focused copy", completed: false },
              { id: "pp2s3", description: "Design the page in Figma (mobile + desktop)", completed: false },
              { id: "pp2s4", description: "Build and publish using Webflow", completed: false },
            ]
          }
        ],
        deliverables: [
          { id: "d1", label: "Live portfolio website" },
          { id: "d2", label: "Startup landing page prototype" },
          { id: "d3", label: "Figma component library" },
          { id: "d4", label: "First interactive prototype" },
        ]
      },

      /* ──── PHASE 2 ──── */
      {
        id: "phase2", title: "Exploration", duration: "3–6 months",
        description: "Start building real products, validating ideas, and establishing your presence in high-value communities.",
        skills: [
          {
            id: "sm_growth", name: "Growth Marketing", category: "Marketing",
            description: "Learn to acquire users, validate demand, and grow an audience from zero.",
            tasks: [
              { id: "p2t1", description: "Complete the Skilio Marketing Learning Path", completed: false,
                resources: [{ id: "r20", type: "course", title: "Marketing Learning Path", provider: "Skilio", url: "https://skilio.com/paths/marketing", duration: "7h" }] },
              { id: "p2t2", description: "Study 5 viral Product Hunt launches and document strategies", completed: false,
                resources: [{ id: "r21", type: "community", title: "Product Hunt", provider: "Product Hunt", url: "https://producthunt.com" }] },
              { id: "p2t3", description: "Set up a landing page with an email waitlist (Tally + ConvertKit)", completed: false,
                resources: [
                  { id: "r22", type: "tool", title: "Tally Forms", provider: "Tally", url: "https://tally.so" },
                  { id: "r23", type: "tool", title: "ConvertKit", provider: "ConvertKit", url: "https://convertkit.com" },
                ] },
              { id: "p2t4", description: "Write and publish 3 value-driven posts on Twitter/X or LinkedIn", completed: false,
                resources: [{ id: "r24", type: "video", title: "How to Build in Public", provider: "YouTube · Dan Koe", url: "https://youtube.com", duration: "28 min" }] },
              { id: "p2t5", description: "Reach 50 email subscribers or followers on one platform", completed: false },
            ]
          },
          {
            id: "sm_validation", name: "Startup Validation", category: "Strategy",
            description: "Identify real problems, validate demand, and test ideas before building.",
            tasks: [
              { id: "p2t6", description: "Read The Mom Test summary and practice 3 customer interviews", completed: false,
                resources: [{ id: "r25", type: "article", title: "The Mom Test — Key Insights", provider: "Rob Fitzpatrick", url: "http://momtestbook.com/" }] },
              { id: "p2t7", description: "Identify 3 real problems worth solving by talking to potential users", completed: false },
              { id: "p2t8", description: "Create a one-page Notion brief for your strongest idea", completed: false,
                resources: [{ id: "r26", type: "template", title: "Lean Product Brief Template", provider: "Notion", url: "https://notion.so/templates" }] },
              { id: "p2t9", description: "Build a smoke-test landing page to gauge demand", completed: false },
              { id: "p2t10", description: "Collect at least 10 sign-ups or expressions of interest", completed: false },
            ]
          }
        ],
        projects: [
          {
            id: "proj_micro", title: "Launch Your First Micro Product",
            description: "Ship a small, useful digital product and get real users.",
            deliverable: "Launched micro product with real users",
            steps: [
              { id: "pm1s1", description: "Identify a real problem in a niche you understand", completed: false },
              { id: "pm1s2", description: "Define your ideal target user in one sentence", completed: false },
              { id: "pm1s3", description: "Create a simple landing page explaining the product", completed: false },
              { id: "pm1s4", description: "Build a working MVP in under 2 weeks", completed: false },
              { id: "pm1s5", description: "Launch publicly on Product Hunt or Twitter/X", completed: false },
              { id: "pm1s6", description: "Collect and document feedback from 5+ real users", completed: false },
            ]
          },
          {
            id: "proj_resource", title: "Publish a Free Open-Source Resource",
            description: "Release a high-quality UI kit, template, or guide to build credibility.",
            deliverable: "Published resource with 50+ downloads",
            steps: [
              { id: "pm2s1", description: "Choose a niche format (UI kit, Notion template, guide)", completed: false },
              { id: "pm2s2", description: "Create the resource with professional quality", completed: false },
              { id: "pm2s3", description: "Publish on Gumroad, Figma Community, or Notion Gallery", completed: false },
              { id: "pm2s4", description: "Promote with 3 strategic posts across social platforms", completed: false },
            ]
          }
        ],
        deliverables: [
          { id: "d5", label: "Launched micro product (live)" },
          { id: "d6", label: "Published open-source resource" },
          { id: "d7", label: "50+ email subscribers or followers" },
          { id: "d8", label: "3 validated customer conversations" },
          { id: "d9", label: "Active community presence" },
        ]
      },

      /* ──── PHASE 3 ──── */
      {
        id: "phase3", title: "Execution", duration: "6–12 months",
        description: "Transition from learning to earning. Monetize your skills, land first clients, and iterate toward a startup concept.",
        skills: [
          {
            id: "sm_freelance", name: "Freelance & Client Work", category: "Business",
            description: "Package your skills into a professional service and acquire paying clients.",
            tasks: [
              { id: "p3t1", description: "Complete the Skilio E-commerce Learning Path", completed: false,
                resources: [{ id: "r30", type: "course", title: "E-commerce Learning Path", provider: "Skilio", url: "https://skilio.com/paths/ecommerce", duration: "5h" }] },
              { id: "p3t2", description: "Define your service offering (e.g., 'Landing pages for SaaS startups')", completed: false },
              { id: "p3t3", description: "Create a professional service page with pricing and process", completed: false,
                resources: [{ id: "r31", type: "video", title: "How to Price Freelance Design Work", provider: "YouTube · The Futur", url: "https://youtube.com", duration: "35 min" }] },
              { id: "p3t4", description: "Compile 3 portfolio case studies with before/after results", completed: false },
              { id: "p3t5", description: "Send 10 cold outreach messages to potential clients", completed: false,
                resources: [
                  { id: "r32", type: "article", title: "Cold Outreach That Works", provider: "Indie Hackers", url: "https://indiehackers.com" },
                  { id: "r33", type: "community", title: "Indie Hackers", provider: "Indie Hackers", url: "https://indiehackers.com" },
                ] },
              { id: "p3t6", description: "Close and deliver your first paid project", completed: false },
            ]
          },
          {
            id: "sm_ai", name: "AI Tools & Automation", category: "Technology",
            description: "Use AI to accelerate productivity and create monetizable automation services.",
            tasks: [
              { id: "p3t7", description: "Complete the Skilio Artificial Intelligence Learning Path", completed: false,
                resources: [{ id: "r34", type: "course", title: "AI Learning Path", provider: "Skilio", url: "https://skilio.com/paths/artificial-intelligence", duration: "6h" }] },
              { id: "p3t8", description: "Learn to build automations with Make.com or Zapier", completed: false,
                resources: [
                  { id: "r35", type: "tool", title: "Make.com", provider: "Make", url: "https://make.com" },
                  { id: "r36", type: "tool", title: "Zapier", provider: "Zapier", url: "https://zapier.com" },
                  { id: "r37", type: "video", title: "Automate Anything with Make.com", provider: "YouTube · Thomas Frank", url: "https://youtube.com", duration: "40 min" },
                ] },
              { id: "p3t9", description: "Build one AI workflow that saves 2+ hours per week", completed: false },
              { id: "p3t10", description: "Integrate an AI chatbot into a client project", completed: false,
                resources: [{ id: "r38", type: "tool", title: "ChatGPT API", provider: "OpenAI", url: "https://platform.openai.com" }] },
              { id: "p3t11", description: "Document your automation as a repeatable service", completed: false },
              { id: "p3t12", description: "Pitch AI automation consulting to 3 small businesses", completed: false },
            ]
          }
        ],
        projects: [
          {
            id: "proj_saas", title: "Validate a Startup Concept",
            description: "Iterate your best idea into a real startup concept with paying early users.",
            deliverable: "Validated startup concept with revenue",
            steps: [
              { id: "ps1s1", description: "Refine your strongest idea based on Phase 2 feedback", completed: false },
              { id: "ps1s2", description: "Build a proper MVP with full user flow", completed: false },
              { id: "ps1s3", description: "Launch on Product Hunt and 2 other channels", completed: false },
              { id: "ps1s4", description: "Acquire 20+ active users", completed: false },
              { id: "ps1s5", description: "Implement monetization (freemium, subscription, or one-time)", completed: false },
              { id: "ps1s6", description: "Earn your first revenue", completed: false },
            ]
          },
          {
            id: "proj_service", title: "Launch a Productized Service",
            description: "Package your skill into a fixed-scope, fixed-price offering that scales.",
            deliverable: "Productized service generating income",
            steps: [
              { id: "ps2s1", description: "Define one repeatable service with a clear deliverable", completed: false },
              { id: "ps2s2", description: "Build a polished service page with FAQ and social proof", completed: false },
              { id: "ps2s3", description: "Create streamlined onboarding (Notion, Tally, Cal.com)", completed: false },
              { id: "ps2s4", description: "Acquire 3 paying clients through outreach or referrals", completed: false },
            ]
          }
        ],
        deliverables: [
          { id: "d10", label: "First paid client project delivered" },
          { id: "d11", label: "AI automation service documented" },
          { id: "d12", label: "Validated startup concept" },
          { id: "d13", label: "Productized service launched" },
          { id: "d14", label: "First dollar earned online" },
        ]
      }
    ],

    /* ──── WEEKLY MISSIONS ──── */
    weeklyMissions: [
      { id: "w1",  week: 1,  title: "Analyze top startup landing pages", tasks: ["p1t1"] },
      { id: "w2",  week: 2,  title: "Start the Skilio Product Design course", tasks: ["p1t2", "p1t3"] },
      { id: "w3",  week: 3,  title: "Design your first mobile app screen", tasks: ["p1t4", "p1t5"] },
      { id: "w4",  week: 4,  title: "Master color theory & design tokens", tasks: ["p1t6", "p1t7"] },
      { id: "w5",  week: 5,  title: "Learn Webflow & build your portfolio", tasks: ["p1t8", "p1t9"] },
      { id: "w6",  week: 6,  title: "Connect CMS & go live", tasks: ["p1t10", "p1t11"] },
      { id: "w7",  week: 7,  title: "Explore Framer & finish Phase 1 projects", tasks: ["p1t12", "pp1s1", "pp1s2"] },
      { id: "w8",  week: 8,  title: "Complete and publish portfolio + landing page", tasks: ["pp1s3", "pp1s4", "pp1s5", "pp2s1", "pp2s2"] },
      { id: "w9",  week: 9,  title: "Start Growth Marketing & community research", tasks: ["p2t1", "p2t2"] },
      { id: "w10", week: 10, title: "Build your waitlist & start content creation", tasks: ["p2t3", "p2t4"] },
      { id: "w11", week: 11, title: "Customer discovery & idea validation", tasks: ["p2t5", "p2t6", "p2t7"] },
      { id: "w12", week: 12, title: "Brief your idea & test demand", tasks: ["p2t8", "p2t9", "p2t10"] },
    ],

    /* ──── OPPORTUNITIES ──── */
    opportunities: [
      { id: "opp1", type: "freelance", title: "Freelance Landing Page Design", description: "Offer high-converting landing page design for SaaS startups. Earn $500–$2,500 per project.", unlockAfter: "phase1" },
      { id: "opp2", type: "freelance", title: "No-Code Website Development", description: "Build websites for small businesses using Webflow or Framer. Earn $1,000–$5,000 per site.", unlockAfter: "phase1" },
      { id: "opp3", type: "community", title: "Join Y Combinator Startup School", description: "Free online program teaching startup fundamentals from industry legends.", unlockAfter: "phase1", url: "https://startupschool.org" },
      { id: "opp4", type: "launch", title: "Launch a Figma UI Kit on Gumroad", description: "Create and sell a premium UI component kit. Top kits earn $500–$5,000/month passively.", unlockAfter: "phase2" },
      { id: "opp5", type: "startup", title: "Build a Niche Directory Tool", description: "Curated directories (e.g., 'Best AI Tools for Marketers') attract traffic & sponsorships.", unlockAfter: "phase2" },
      { id: "opp6", type: "monetization", title: "AI Automation Consulting", description: "Build AI-powered workflows for businesses. Earn $1,000–$3,000/month per client.", unlockAfter: "phase3" },
      { id: "opp7", type: "startup", title: "Launch a Micro-SaaS Product", description: "Turn your validated idea into a subscription product. Top indie products earn $5K–$50K MRR.", unlockAfter: "phase3" },
      { id: "opp8", type: "monetization", title: "Create a Paid Community or Course", description: "Monetize your expertise through a paid cohort, community, or self-paced course.", unlockAfter: "phase3" },
    ]
  };
};
