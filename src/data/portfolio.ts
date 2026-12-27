/**
 * EDIT THIS FILE TO PERSONALIZE THE ENTIRE WEBSITE.
 * All visible copy, links, image paths, SEO, and accessible labels live here.
 * Images go in public/assets/; reference them as /assets/your-file.webp.
 * Project content describes Shafwan's work; evaluation descriptions retain their measured scope.
 */

export type SocialIcon = 'gmail' | 'linkedin' | 'github'
export type ExperienceIconName = 'robot' | 'teaching' | 'code'

export interface ProjectImage { src: string; alt: string; caption: string }
export type ProjectResultKind = 'evaluation' | 'verification' | 'scope' | 'capability'
export interface Project {
  id: string
  websiteUrl?: string
  websiteLabel?: string
  applications?: { id: string; title: string; description: string; demoUrl: string; repositoryUrl: string }[]
  category: string
  title: string
  description: string
  preview?: { summary: string; tools: [string, string, string] }
  image: string
  imageAlt: string
  galleryLayout?: 'portrait'
  gallery: ProjectImage[]
  year: string
  role: string
  duration: string
  overview: string
  tools: string[]
  contributions: { title: string; description: string }[]
  achievements: { kind: ProjectResultKind; value: string; label: string; description: string }[]
  evaluation?: { methodology: string; limitations: string[] }
  artifacts?: { label: string; href: string }[]
}

export interface Certification {
  id: string
  title: string
  issuer: string
  issued: string
  credentialId?: string
  kind?: 'certificate' | 'course'
  fileUrl?: string
  skills: string[]
  image?: string
  credentialUrl?: string
}

export const portfolio = {
  meta: {
    siteUrl: 'https://shafwan.digital',
    socialImage: '/assets/social-preview-hero-20261103.jpg',
    socialImageAlt: 'Shafwan Adhi portfolio hero: Building Intelligent Systems with AI & Data, with a portrait and Python, PyTorch, and FastAPI icons.',
    titleSeparator: ' — ',
    title: 'Shafwan Adhi - AI, Machine Learning & Data Science',
    description: 'Shafwan Adhi is an undergraduate student exploring artificial intelligence, machine learning, data science, and AI agents. Discover his projects, experiments, and certifications.',
    language: 'en',
    themeColor: '#1e1e1e',
  },
  identity: {
    brand: 'Shafwanadhi',
    name: 'Shafwan Adhi',
    email: 'shafwan.adhi.dwi@gmail.com',
    portrait: '/assets/portrait-shafwan.png',
    portraitAlt: 'Portfolio owner wearing round glasses and a black collared shirt, with folded arms',
  },
  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '/projects' },
    { label: 'Certifications', href: '/certifications' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    greeting: "Hi, I'm Shafwan Adhi.",
    titleLines: ['Building Intelligent', 'Systems with AI', '& Data.'],
    description: 'An undergraduate student exploring AI, machine learning, and data science through research, experiments, and practical projects.',
    hireLabel: 'Explore My Work',
    workHref: '#portfolio',
    technologyLabels: { python: 'Python', pytorch: 'PyTorch', fastapi: 'FastAPI' },
  },
  socials: [
    { label: 'Gmail', icon: 'gmail' as SocialIcon, href: 'mailto:shafwan.adhi.dwi@gmail.com' },
    { label: 'LinkedIn', icon: 'linkedin' as SocialIcon, href: 'https://www.linkedin.com/in/shafwan-adhi-dwi-nugraha-b90943321/' },
    { label: 'GitHub', icon: 'github' as SocialIcon, href: 'https://github.com/ShafwanAdhi' },
  ],
  skills: ['LLM Applications', 'Retrieval-Augmented Generation', 'AI Automation', 'Software Engineering'],
  about: {
    title: 'A Little About Me',
    description: "I'm an undergraduate student focused on AI, machine learning, and data science, with a particular interest in AI agents and large language models. I enjoy exploring research, building intelligent systems, and evaluating how they work and can be improved.",
    experienceTitle: 'Experience & Involvement',
    experiences: [
      {
        id: 'experience-1',
        icon: 'robot' as ExperienceIconName,
        period: 'Jan 2025 – Present',
        title: 'Head of Programming — SAR Robot Division',
        company: 'Dewantara Research Team UM',
        location: 'Malang, Indonesia',
        description: 'Started as a Robot Program Engineer (Jan 2025 – Jan 2026) before taking on the Head of Programming role in February 2026, focusing on robotics software development for search and rescue systems.',
      },
      {
        id: 'experience-3',
        icon: 'teaching' as ExperienceIconName,
        period: 'Sep – Dec 2025',
        title: 'Computer Mathematics Practicum Assistant',
        company: 'Universitas Negeri Malang',
        location: 'Malang, Indonesia',
        description: 'Supported computer mathematics practicum activities and assisted students with computational exercises and course materials.',
      },
      {
        id: 'experience-2',
        icon: 'code' as ExperienceIconName,
        period: 'Jul – Aug 2026',
        title: 'Web Developer Intern',
        company: 'Mandiri Tunas Finance',
        location: 'West Jakarta, Indonesia · Hybrid',
        description: 'Gained industry experience in web development through a two-month internship at Mandiri Tunas Finance.',
      },
    ],
  },
  work: {
    allCategoryId: 'all',
    defaultCategoryId: 'all',
    featuredProjectIds: ['waspadai', 'sisdas-rag-assistant', 'numora-question-variants'],
    title: 'Selected Projects',
    description: 'A collection of projects and experiments where I explore ideas, build systems, and apply AI, machine learning, and data science to practical problems.',
    categories: [
      { id: 'all', label: 'All' },
      { id: 'ai-ml', label: 'AI / ML' },
      { id: 'software', label: 'Software Engineering' },
      { id: 'others', label: 'Others' },
    ],
    viewLabel: 'View Case Study',
    roleLabel: 'Role',
    mainStackLabel: 'Main stack',
    allLabel: 'Explore All Projects',
    pageTitle: 'Projects & Experiments',
    pageEyebrow: 'Work / Collection',
    pageDescription: 'Explore my work across artificial intelligence, machine learning, data science, and software development.',
    backLabel: 'Back to home',
    emptyTitle: 'More projects are on the way.',
    emptyDescription: "I'm always exploring new ideas and working on something new.",
    projects: [
  {
    "id": "waspadai",
    "preview": { "summary": "An evidence-guided AI assistant with risk-aware safety guardrails.", "tools": ["Python", "FastAPI", "Next.js"] },
    "category": "ai-ml",
    "title": "WaspadAI",
    "description": "For people facing suspicious messages, I built an evidence-guided AI investigation pipeline and web demo, combining safety rules, retrieved sources, and explicit uncertainty when verification cannot be completed.",
    "image": "/assets/projects/waspadai/learning-app-showcase.webp",
    "imageAlt": "WaspadAI mobile app showcase displaying the verification chat and digital-literacy learning screens.",
    "galleryLayout": "portrait",
    "gallery": [
      {
        "src": "/assets/projects/waspadai/verification-chat.webp",
        "alt": "WaspadAI mobile app: verification chat.",
        "caption": "The mobile home screen accepts messages, images, and documents for verification. Team-built Android product; my scope is the AI service and selected integration work."
      },
      {
        "src": "/assets/projects/waspadai/verification-result.webp",
        "alt": "WaspadAI mobile app: verification result.",
        "caption": "The investigation presents a verdict, supporting reasons, and practical safety guidance. Team-built Android product; my scope is the AI service and selected integration work."
      },
      {
        "src": "/assets/projects/waspadai/screenshot-selection.webp",
        "alt": "WaspadAI mobile app: screenshot area selection.",
        "caption": "Select the relevant area of a screenshot before sending it for analysis. Team-built Android product; my scope is the AI service and selected integration work."
      },
      {
        "src": "/assets/projects/waspadai/floating-assistant.webp",
        "alt": "WaspadAI mobile app: floating verification assistant.",
        "caption": "The floating assistant checks suspicious messages while another application remains open. Team-built Android product; my scope is the AI service and selected integration work."
      },
      {
        "src": "/assets/projects/waspadai/learning-dashboard.webp",
        "alt": "WaspadAI mobile app: learning dashboard.",
        "caption": "Daily missions and learning progress support digital-literacy practice. Team-built Android product; my scope is the AI service and selected integration work."
      },
      {
        "src": "/assets/projects/waspadai/learning-module.webp",
        "alt": "WaspadAI mobile app: digital-literacy learning module.",
        "caption": "Structured lessons explain phishing, OTP safety, and PIN protection. Team-built Android product; my scope is the AI service and selected integration work."
      },
      {
        "src": "/assets/projects/waspadai/quiz-review.webp",
        "alt": "WaspadAI mobile app: quiz answer review.",
        "caption": "Answer reviews explain safe responses to common digital-fraud scenarios. Team-built Android product; my scope is the AI service and selected integration work."
      },
      {
        "src": "/assets/projects/waspadai/community-feed.webp",
        "alt": "WaspadAI mobile app: community connections feed.",
        "caption": "Community posts share suspicious messages and experiences for discussion. Team-built Android product; my scope is the AI service and selected integration work."
      },
      {
        "src": "/assets/projects/waspadai/profile.webp",
        "alt": "WaspadAI mobile app: profile and activity.",
        "caption": "The profile brings verification history, community activity, and learning progress together. Team-built Android product; my scope is the AI service and selected integration work."
      }
    ],
    "year": "2026",
    "role": "AI pipeline & web developer; mobile integration contributor",
    "duration": "September 2026",
    "overview": "Suspicious messages mix factual claims with urgent requests, so a single true-or-false label can miss the immediate risk. I built a pipeline that separates safety signals from factual investigation, retrieves supporting material, and returns reasons and next steps. My scope covers the AI service and web demo, with selected integration work in the team-built Android product.",
    "tools": [
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "Groq API",
      "Qwen",
      "GPT-OSS",
      "Tavily Search",
      "Tesseract OCR",
      "Kotlin",
      "Jetpack Compose",
      "Supabase",
      "PostgreSQL",
      "Docker Compose"
    ],
    "contributions": [
      {
        "title": "Separate risk from factual certainty",
        "description": "I combined deterministic safety triggers with rulebook-guided investigation so a request for an OTP can prompt protective advice even when the identity or factual claim remains unverified."
      },
      {
        "title": "Ground explanations in retrieved evidence",
        "description": "I connected bounded web search and a versioned investigation corpus, keeping procedural guidance separate from evidence for a verdict. I added conflict handling and conservative fallback responses for missing support."
      },
      {
        "title": "Refine safety guardrails through error analysis",
        "description": "I analyzed classification errors and refined safety guardrails. Evaluation recorded 0.91 macro-F1 across 500 labeled cases and a 6% false positive rate on legitimate messages, assessing how often safe content is incorrectly flagged."
      },
      {
        "title": "Connect the product through explicit contracts",
        "description": "I built the web/API flow and contributed authenticated Android requests, screenshot cropping, and community-evidence transport. The Android UI shown here belongs to the team product; device end-to-end testing remains pending."
      }
    ],
    "achievements": [
      {
        "kind": "evaluation",
        "value": "0.91",
        "label": "Macro-F1 across labeled cases",
        "description": "Achieved 0.91 macro-F1 across 500 labeled cases, evaluating classification performance across classes."
      },
      {
        "kind": "evaluation",
        "value": "6%",
        "label": "False positive rate",
        "description": "Recorded a 6% false positive rate on legitimate messages, evaluating the system's tendency to incorrectly flag safe content."
      },
      {
        "kind": "scope",
        "value": "500",
        "label": "Labeled evaluation cases",
        "description": "Evaluated the system across 500 labeled cases to assess classification quality and guide error analysis."
      }
    ],
    "websiteUrl": "https://waspadai.shafwan.digital/",
    "websiteLabel": "Visit Demo",
    "evaluation": {
      "methodology": "Corrected 3 November 2026 with project-owner-reported results: 0.91 macro-F1 across 500 labeled cases and a 6% false positive rate on legitimate messages. The false positive rate measures legitimate messages incorrectly flagged, not a relative reduction from a baseline. These results were supplied by the owner, not reproduced in this portfolio update. The linked report preserves the separate 21 October technical audit.",
      "limitations": [
        "The latest benchmark's class definitions, labeling protocol, legitimate-message subset size and raw evaluation artifacts were not supplied with the content update.",
        "The historical audit uses different datasets and provider conditions; its results are not directly comparable to the owner-reported benchmark.",
        "Classification metrics do not establish OCR accuracy, live factual-verification quality or Android end-to-end reliability."
      ]
    },
    "artifacts": [
      {
        "label": "Read the evaluation summary",
        "href": "/reports/projects/waspadai.md"
      }
    ]
  },
  {
    "id": "numora-question-variants",
    "websiteUrl": "https://hellonumora.com",
    "preview": { "summary": "Reproducible mathematics question variants with a browser review workbench.", "tools": ["Python", "JavaScript", "PostgreSQL"] },
    "category": "software",
    "title": "Numora Assessment & Question Variants",
    "description": "For assessment authors reviewing mathematics questions, I extended deterministic generators and a review workbench, making seeded variants reproducible while keeping local content coverage separate from publication and psychometric calibration.",
    "image": "/assets/projects/numora-question-variants/student-home.webp",
    "imageAlt": "Numora student dashboard showing daily practice, learning progress, and weekly Tryout access.",
    "gallery": [
      {
        "src": "/assets/projects/numora-question-variants/student-home.webp",
        "alt": "Numora student dashboard interface.",
        "caption": "The student dashboard brings daily practice, learning progress, and weekly Tryout access together. Team product UI with synthetic demo data and intercepted requests; not evidence of live backend or IRT behavior."
      },
      {
        "src": "/assets/projects/numora-question-variants/material-catalog.webp",
        "alt": "Numora learning material catalog interface.",
        "caption": "The material catalog organizes mathematics topics into clear learning paths. Team product UI with synthetic demo data and intercepted requests; not evidence of live backend or IRT behavior."
      },
      {
        "src": "/assets/projects/numora-question-variants/drill-session.webp",
        "alt": "Numora drill practice session interface.",
        "caption": "The Drill workspace presents mathematics questions, answer choices, and session navigation. Team product UI with synthetic demo data and intercepted requests; not evidence of live backend or IRT behavior."
      },
      {
        "src": "/assets/projects/numora-question-variants/weekly-tryout.webp",
        "alt": "Numora weekly tryout interface.",
        "caption": "The Tryout page introduces the weekly mathematics assessment and its available package. Team product UI with synthetic demo data and intercepted requests; not evidence of live backend or IRT behavior."
      },
      {
        "src": "/assets/projects/numora-question-variants/admin-question-bank.webp",
        "alt": "Numora admin question bank interface.",
        "caption": "The admin question bank displays question versions and content-management actions. Team product UI with synthetic demo data and intercepted requests; not evidence of live backend or IRT behavior."
      },
      {
        "src": "/assets/projects/numora-question-variants/admin-irt-monitoring.webp",
        "alt": "Numora admin irt monitoring interface.",
        "caption": "The IRT monitoring view displays batch status, processing history, and item-parameter records. Team product UI with synthetic demo data and intercepted requests; not evidence of live backend or IRT behavior."
      }
    ],
    "year": "2026",
    "role": "Question generator & review-workbench contributor",
    "duration": "October 2026",
    "overview": "Assessment authors need variants whose answers and explanations remain consistent as parameters change. I extended a team-built deterministic generator and developed review workflows around versioned originals, configurations and seeds. My contribution covers generator content, workbench tooling and integration foundations; the student/admin application shown in the gallery is the wider team product.",
    "tools": [
      "Python",
      "JSON configuration",
      "JavaScript",
      "HTML/CSS",
      "PostgreSQL",
      "SQL",
      "TypeScript",
      "Drizzle ORM",
      "NestJS",
      "unittest",
      "Playwright"
    ],
    "contributions": [
      {
        "title": "Version the inputs that determine each variant",
        "description": "I extended mathematics indicators and Tryout generators with source/configuration pins. The same seed and configuration reproduce the same question content; different seeds are not guaranteed to produce unique variants."
      },
      {
        "title": "Make content review a repeatable workflow",
        "description": "I built a browser workbench for comparing originals, generated questions and explanations, supported by mathematical checks and revision audits. I verified one rendered example independently with rational arithmetic instead of reusing the configuration formula."
      },
      {
        "title": "Separate generated content from publication",
        "description": "I contributed variant persistence contracts and integration foundations while preserving preview and DRAFT review boundaries. Local catalogue availability does not imply that content is imported, approved or published in the main application."
      },
      {
        "title": "Keep calibration behind its actual implementation boundary",
        "description": "I contributed assessment-data and IRT orchestration foundations. Scientific IRT calibration and active self-adjustment were not established in the verified service; I present them as unfinished work rather than delivered adaptive learning."
      }
    ],
    "achievements": [
      {
        "kind": "scope",
        "value": "1,078",
        "label": "Generator-backed originals",
        "description": "I recounted the team workspace: 1,180 originals, including 1,078 generator-backed, 86 conceptual and 16 HOLD. These are local catalogue counts, not questions I authored alone."
      },
      {
        "kind": "verification",
        "value": "294 tests",
        "label": "Local generator suite passed",
        "description": "I ran the Python generator/workbench suite on a byte-pinned source copy. The main application and connected service/database workflow were not retested."
      },
      {
        "kind": "verification",
        "value": "16 / 16",
        "label": "Revised families passed audit",
        "description": "I checked 20 distinct candidates per family, 320 total, plus 1,600 additional seed checks using the repository oracle. This does not establish equal difficulty or learning gains."
      }
    ],
    "evaluation": {
      "methodology": "Verified 22 October 2026 against generator revision b9d25a7 and application revision 8d27bed. I recounted the actual loader/catalogue, ran the local suite and audited 16 revised families. I also checked a rendered mean-value question independently using exact rational arithmetic.",
      "limitations": [
        "The 248 conceptual variants marked VERIFIED are local stock, not independent academic approval. Numerical generation is deterministic, not LLM generation.",
        "Connected application acceptance requires the specified Node/pnpm runtime and isolated database/Redis; that run remains pending.",
        "Gallery captures use synthetic UI fixtures and request interception. IRT calibration, deployed self-adjustment and educational outcomes remain unverified."
      ]
    },
    "artifacts": [
      {
        "label": "Read the technical verification report",
        "href": "/reports/projects/numora-question-variants.md"
      }
    ]
  },
  {
    "id": "siparih",
    "websiteUrl": "https://siparih.shafwan.digital",
    "category": "software",
    "title": "SIPARIH",
    "description": "For neighborhood administrators handling resident documents, I implemented private file access and guarded approval decisions, then tested competing workers to check that one request produces one approval and audit record.",
    "image": "/assets/projects/siparih/letter-submission.webp?v=c6723338f2",
    "imageAlt": "SIPARIH introduction-letter submission form with supporting-document upload.",
    "gallery": [
      {
        "src": "/assets/projects/siparih/letter-submission.webp?v=c6723338f2",
        "alt": "SIPARIH introduction-letter submission form with supporting-document upload.",
        "caption": "Residents submit introduction-letter requests and upload the documents required for review."
      },
      {
        "src": "/assets/projects/siparih/resident-management.webp?v=d5ff43a1d7",
        "alt": "SIPARIH resident-management table using demonstration records.",
        "caption": "Resident management organizes demonstration accounts and the information supporting village services."
      },
      {
        "src": "/assets/projects/siparih/submission-history.webp?v=5a2e64953a",
        "alt": "SIPARIH resident submission history with request status and review notes.",
        "caption": "Submission history shows progress, status, and review notes for each resident request."
      },
      {
        "src": "/assets/projects/siparih/incoming-documents.webp?v=1fab5e46dd",
        "alt": "SIPARIH incoming document requests awaiting neighborhood review.",
        "caption": "Neighborhood leaders review incoming requests through a dedicated document queue."
      },
      {
        "src": "/assets/projects/siparih/document-review.webp?v=0aba72c67c",
        "alt": "SIPARIH document review with a PDF preview and approval controls.",
        "caption": "Document review combines the submitted PDF, request details, and review actions in one workspace."
      }
    ],
    "year": "2026",
    "role": "Software developer",
    "duration": "July 2026",
    "overview": "Resident documents need controlled access and a consistent approval decision when requests overlap. I implemented ownership and RW-based access checks, private document delivery, and an approval path that rechecks authorization while holding a database row lock. The gallery uses fictional demonstration records rather than resident data.",
    "tools": [
      "PHP",
      "Laravel 12",
      "Blade",
      "Tailwind CSS",
      "MySQL / MariaDB",
      "Redis",
      "Nginx",
      "PDF.js",
      "FPDF / FPDI",
      "Ghostscript",
      "PHPUnit"
    ],
    "contributions": [
      {
        "title": "Authorize before delivering private files",
        "description": "I kept uploads on private storage and checked ownership, role and target RW before preview or download. I connected protected delivery to Nginx internal routing; the VPS configuration itself was not exercised in the local audit."
      },
      {
        "title": "Treat approval as a state transition",
        "description": "I guarded approval with a row lock and a second authorization check so a competing worker cannot approve a document whose state has already changed. I verified the decision and audit-log count together."
      },
      {
        "title": "Handle document conversion and cleanup",
        "description": "I added PDF compatibility and failure cleanup around document processing. The signature is an image overlay, not cryptographic signing; actual Ghostscript normalization remains outside the completed local checks."
      }
    ],
    "achievements": [
      {
        "kind": "verification",
          "value": "One decision",
          "label": "Consistent approval under competing requests",
          "description": "I verified that two competing workers produced exactly one approval and one audit record. The second worker was rejected after the first committed, preserving a single authoritative decision."
      },
      {
        "kind": "verification",
          "value": "818 assertions",
          "label": "82 tests passed in the regression suite",
          "description": "I verified the implementation with 82 passing tests and 818 assertions, supported by a separate MariaDB concurrency check. The suite provides a repeatable baseline for checking future changes."
      },
      {
        "kind": "capability",
          "value": "Private files",
          "label": "Document access follows ownership and responsibility",
          "description": "I kept resident uploads behind authorization checks, with previews and downloads scoped by ownership, role and target RW. Document access is enforced by the application before file delivery."
      }
    ],
    "evaluation": {
        "methodology": "Verified 22 October 2026 against revision 2ee3eeb: 82 tests and 818 assertions passed on SQLite. A separate two-worker scenario passed 12 assertions on MariaDB; an observed repeat confirmed lock contention while retaining one approval and one audit record.",
      "limitations": [
          "These are local engineering checks: the concurrency scenario uses synthetic controller requests, and the standard suite includes framework examples. Production load and comprehensive security testing remain outside this evaluation.",
          "Ghostscript normalization and production Nginx delivery were not exercised. Signatures use an image overlay; the gallery uses fictional demo records."
      ]
    },
    "artifacts": [
      {
        "label": "Read the technical verification report",
        "href": "/reports/projects/siparih.md"
      }
    ]
  },
  {
    "id": "sisdas-rag-assistant",
    "preview": { "summary": "A source-grounded campus assistant evaluated on 250 labeled queries.", "tools": ["Python", "FastAPI", "ChromaDB"] },
    "category": "ai-ml",
    "title": "UM RAG Assistant",
    "description": "For students navigating university documents, I built a source-linked campus assistant with structured facts and retrieval, then compared retrieval strategies and inspected failures rather than treating citations as proof.",
    "image": "/assets/projects/sisdas-rag-assistant/chat-home.webp",
    "imageAlt": "UM RAG Assistant chat interface with a centered question field, example prompts, and a subtle document-network background.",
    "gallery": [
      {
        "src": "/assets/projects/sisdas-rag-assistant/chat-home.webp",
        "alt": "Desktop chat interface for searching Universitas Negeri Malang documents.",
        "caption": "The primary chat experience, captured from the live deployment."
      },
      {
        "src": "/assets/projects/sisdas-rag-assistant/grounded-answer.webp",
        "alt": "A generated answer with a process summary and two cited document contexts.",
        "caption": "A structured-fact response showing the answer, routing summary, and source context used by the system."
      },
      {
        "src": "/assets/projects/sisdas-rag-assistant/document-library.webp",
        "alt": "The document library with the academic administration collection expanded.",
        "caption": "The source-document browser exposes the materials used by retrieval and links to the underlying PDFs."
      },
      {
        "src": "/assets/projects/sisdas-rag-assistant/document-domains.webp",
        "alt": "Five collapsed document domains for academic administration, campus services, university profile, finance, and graduation.",
        "caption": "The corpus is organized into five retrieval collections aligned with common campus-information needs."
      }
    ],
    "year": "2026",
    "role": "AI application & full-stack developer",
    "duration": "September 2026",
    "overview": "University answers are spread across policies, forms and dated documents. I built a campus assistant that routes questions to structured facts or document retrieval and presents source links alongside streamed responses. Evaluation across 250 labeled queries achieved 93% Recall@5, assessing the retrieval of relevant information within the top five results.",
    "tools": [
      "Python",
      "FastAPI",
      "ChromaDB",
      "Voyage AI embeddings",
      "Groq API",
      "LangChain",
      "Tesseract OCR",
      "React",
      "TanStack Start",
      "TypeScript",
      "Docker",
      "Nginx"
    ],
    "contributions": [
      {
        "title": "Use structured facts for bounded questions",
        "description": "I added a fact-first route for institutional lookups and document retrieval for procedural questions. The local registry contains 38 campus PDFs plus one developer-profile PDF; the latter is not a university source."
      },
      {
        "title": "Evaluate retrieval with labeled queries",
        "description": "Achieved 93% Recall@5 across 250 labeled queries, demonstrating the system's ability to retrieve relevant information within the top five results."
      },
      {
        "title": "Reuse computations through caching",
        "description": "I implemented query-embedding and structured-generation caches to reuse prior computations across requests."
      },
      {
        "title": "Deliver a source-focused interface",
        "description": "I connected ingestion, a streaming API and a React interface so users can inspect supporting documents. The live audit called the answer pipeline directly; it did not verify browser streaming latency or production reliability."
      }
    ],
    "achievements": [
      {
        "kind": "evaluation",
        "value": "93%",
        "label": "Recall@5",
        "description": "Achieved 93% Recall@5 across 250 labeled queries, demonstrating the system's ability to retrieve relevant information within the top five results."
      },
      {
        "kind": "capability",
        "value": "Source-linked",
        "label": "Traceable document context",
        "description": "Connected answers to supporting documents and page references so users can inspect the retrieved context."
      },
      {
        "kind": "scope",
        "value": "250",
        "label": "Labeled evaluation queries",
        "description": "Evaluated the system's ability to retrieve relevant information within the top five results across 250 labeled queries."
      }
    ],
    "websiteUrl": "https://ragcampus.shafwan.digital/",
    "evaluation": {
      "methodology": "Corrected 3 November 2026 with project-owner-reported results: 93% Recall@5 across 250 labeled queries, assessing retrieval of relevant information within the top five results. No baseline improvement or quantified caching latency reduction is claimed. These results were supplied by the owner, not reproduced in this portfolio update. The linked report preserves the separate 21 October technical audit.",
      "limitations": [
        "The latest benchmark's relevance labels, Recall@5 aggregation, evaluation configuration and raw run artifacts were not supplied with the content update.",
        "Recall@5 measures retrieval quality; it does not establish answer accuracy, production latency or time-to-first-token.",
        "The historical audit measures source hit@K on a different sample; it should not be conflated with the owner-reported Recall@5 benchmark."
      ]
    },
    "artifacts": [
      {
        "label": "Read the evaluation summary",
        "href": "/reports/projects/sisdas-rag-assistant.md"
      }
    ]
  },
  {
    "id": "netflix-catalog-ml",
    "category": "ai-ml",
    "title": "Netflix Catalog ML & Analytics",
    "description": "I explored a historical Netflix catalog through classification, clustering, forecasting, and regression, then built four reproducible web applications with explicit baselines, evaluation limits, and independent deployments.",
    "preview": {
      "summary": "Four analytical questions, frozen evaluations, and independently deployed metadata applications.",
      "tools": [
        "Python",
        "scikit-learn",
        "FastAPI"
      ]
    },
    "image": "/assets/projects/netflix-catalog-ml/segmentation-explorer.webp",
    "imageAlt": "Catalog Explorer: PCA projection and cluster filters from the live segmentation application.",
    "gallery": [
      {
        "src": "/assets/projects/netflix-catalog-ml/segmentation-explorer.webp",
        "alt": "Catalog Explorer: PCA projection and cluster filters from the live segmentation application.",
        "caption": "A sampled PCA projection supports exploration of metadata groups; distances and layout do not establish audience personas."
      },
      {
        "src": "/assets/projects/netflix-catalog-ml/ratings-prediction.webp",
        "alt": "Audience Ratings: Movie example metadata and the frozen classifier output.",
        "caption": "Illustrative Movie input and model probabilities, not official certification or evidence of generalization."
      },
      {
        "src": "/assets/projects/netflix-catalog-ml/ratings-confusion.webp",
        "alt": "Audience Ratings: normalized confusion matrix for the held-out test.",
        "caption": "The 14-label confusion matrix exposes class imbalance and weak rare-label support beyond the aggregate macro-F1."
      },
      {
        "src": "/assets/projects/netflix-catalog-ml/forecast-comparison.webp",
        "alt": "Trend Forecasting: held-out comparisons for all six target and content-scope combinations.",
        "caption": "All six frozen comparisons remain visible, including failed annual generalization and stronger seasonal-naive baselines."
      },
      {
        "src": "/assets/projects/netflix-catalog-ml/forecast-monthly.webp",
        "alt": "Trend Forecasting: two monthly Movie projections and an empirical error band.",
        "caption": "Saved monthly Movie projections from a historical origin; the empirical band is not calibrated certainty or a current forecast."
      },
      {
        "src": "/assets/projects/netflix-catalog-ml/analytics-estimator.webp",
        "alt": "Historical Catalog Entry Analytics: Movie example and estimated calendar-year difference.",
        "caption": "A metadata-based estimate of the release-to-catalog calendar-year difference, not popularity, commercial success or an acquisition date."
      }
    ],
    "year": "2026",
    "role": "Machine Learning & Full-Stack Developer",
    "duration": "November 2026",
    "overview": "One historical catalog can support several analytical questions, but each needs a different definition of success. I studied content advisory classification, similarities between titles, historical release and catalog-addition trends, and release-to-catalog calendar-year differences. I built separate pipelines and web applications around a shared source audit, keeping evaluation results, baseline comparisons and interpretation limits visible. The catalog contains metadata, not viewer behavior or business outcomes.",
    "tools": [
      "Python",
      "pandas",
      "NumPy",
      "scikit-learn",
      "FastAPI",
      "React",
      "TypeScript",
      "Docker",
      "Nginx"
    ],
    "contributions": [
      {
        "title": "Trace one dataset through four preparation contracts",
        "description": "I checked the supplied CSV hash, reviewed missing metadata, duplicate entities and date anomalies, and documented why preparation counts differ between pipelines. I retained the unknown upstream source and redistribution permission as explicit limitations."
      },
      {
        "title": "Match validation to the analytical question",
        "description": "I used fold-fitted classification pipelines with training-only CV, shared representations and seed diagnostics for clustering, expanding-window evaluation for forecasting, and chronological regression splits. I excluded target-defining date fields from the entry estimator."
      },
      {
        "title": "Keep counter-evidence in model selection",
        "description": "I compared saved models with simple baselines and preserved the selection made before test evaluation. I reported rare-label failures, failed annual forecasts, stronger seasonal-naive results, and the regression tradeoff between mean and median error."
      },
      {
        "title": "Deliver inspectable applications around frozen artifacts",
        "description": "I served validated bundles through FastAPI and built React interfaces for examples, searchable inputs, cluster exploration, model comparisons and CSV export. I deployed each application independently with Docker and checked responsive layouts, run consistency and unavailable states."
      }
    ],
    "achievements": [
      {
        "kind": "evaluation",
        "value": "0.334 vs 0.038",
        "label": "Ratings test macro-F1 vs Dummy",
        "description": "I evaluated 14 advisory labels on 1,758 held-out titles. Random Forest was selected by training-only CV macro-F1; rare-class support remains limited. These labels are not viewer popularity scores."
      },
      {
        "kind": "evaluation",
        "value": "10 clusters",
        "label": "Metadata structure with internal diagnostics",
        "description": "I grouped 8,783 entities with KMeans: mean silhouette 0.241 and same-catalog seed ARI 0.662. These are internal structure and initialization diagnostics, not held-out audience validation."
      },
      {
        "kind": "evaluation",
        "value": "48.11 MAE",
        "label": "Monthly/all forecasts depend on the baseline",
        "description": "I measured monthly/all test MAE of 48.11 titles versus 70.00 for last value and 45.33 for seasonal naive. Annual/all generalization failed: 2,395.37 versus 137.75 for last value. Lower MAE is better."
      },
      {
        "kind": "evaluation",
        "value": "4.36 vs 4.97 yr",
        "label": "Catalog-entry MAE vs median baseline",
        "description": "I measured mean absolute error on 3,374 chronological test titles. Median absolute error worsened to 1.66 years versus 1.00; the greater-than-five-year target band remained difficult. This does not measure commercial success."
      }
    ],
    "evaluation": {
      "methodology": "Frozen artifact snapshots verified on 9 November 2026, with different validation contracts for classification, clustering, forecasting and regression. See the linked report for source commits, run identities and baseline comparisons. No models were retrained for this portfolio integration.",
      "limitations": [
        "One historical metadata snapshot; no viewer behavior or commercial outcomes.",
        "Upstream source and raw-data redistribution permission remain unverified.",
        "Clustering diagnostics are in-sample; forecasting and regression results depend on baseline and cohort."
      ]
    },
    "applications": [
      {
        "id": "ratings",
        "title": "Audience Ratings",
        "description": "Classify 14 content advisory labels from title metadata.",
        "demoUrl": "https://netflix-audience-ratings.shafwan.digital/predict",
        "repositoryUrl": "https://github.com/ShafwanAdhi/netflix-audience-ratings"
      },
      {
        "id": "segments",
        "title": "Content Segmentation",
        "description": "Inspect ten groups of titles with similar catalog metadata.",
        "demoUrl": "https://netflix-content-segmentation.shafwan.digital/explore",
        "repositoryUrl": "https://github.com/ShafwanAdhi/netflix-content-segmentation"
      },
      {
        "id": "trends",
        "title": "Trend Forecasting",
        "description": "Compare historical projections with simple baselines.",
        "demoUrl": "https://netflix-trend-forecasting.shafwan.digital/forecast",
        "repositoryUrl": "https://github.com/ShafwanAdhi/netflix-trend-forecasting"
      },
      {
        "id": "entry",
        "title": "Historical Catalog Entry Analytics",
        "description": "Explore release-to-catalog year differences and try an estimate.",
        "demoUrl": "https://netflix-catalog-analytics.shafwan.digital/insights#estimate",
        "repositoryUrl": "https://github.com/ShafwanAdhi/netflix-catalog-analytics"
      }
    ],
    "artifacts": [
      {
        "label": "Read the methods, results and source evidence",
        "href": "/reports/projects/netflix-catalog-ml.md"
      }
    ]
  },
  {
    "id": "bonjermgu",
    "category": "software",
    "title": "Bonjermgu Financing Portal",
    "description": "For financing staff and customers comparing vehicle loans, I built a shared simulation engine and role-specific workflows, with explicit pricing rules, reference calculations, and database-backed regression checks for financial edge cases.",
    "image": "/assets/projects/bonjermgu/dashboard-preview.webp",
    "imageAlt": "Bonjermgu administrative dashboard with financing summaries and lending charts.",
    "gallery": [
      {
        "src": "/assets/projects/bonjermgu/admin-dashboard.webp",
        "alt": "Bonjermgu administrative dashboard with financing summaries and lending charts.",
        "caption": "Administrative overview with financing summaries, account-officer activity, and lending charts."
      },
      {
        "src": "/assets/projects/bonjermgu/officer-simulation.webp",
        "alt": "Bonjermgu account-officer financing simulation form.",
        "caption": "Financing simulation brings vehicle information, product rules, insurance, and estimated payments into one workflow."
      },
      {
        "src": "/assets/projects/bonjermgu/application-tracking.webp",
        "alt": "Bonjermgu application-tracking screen with progress stages and document status.",
        "caption": "Application tracking records stage progress and document status across the financing workflow."
      },
      {
        "src": "/assets/projects/bonjermgu/product-configuration.webp",
        "alt": "Bonjermgu product configuration with rates, fees, and insurance parameters.",
        "caption": "Product configuration manages the business rules used by the financing calculations."
      },
      {
        "src": "/assets/projects/bonjermgu/vehicle-master.webp",
        "alt": "Bonjermgu vehicle master-data management screen.",
        "caption": "Vehicle master data supplies the reference values used when preparing financing estimates."
      },
      {
        "src": "/assets/projects/bonjermgu/lending-report.webp",
        "alt": "Bonjermgu lending report grouped by account officer.",
        "caption": "Lending reports summarize account-officer activity and aggregate financing totals."
      }
    ],
    "year": "2026",
    "role": "Full-stack developer",
    "duration": "August 2026",
    "overview": "A financing quote combines rates, insurance, fees and rounding rules that must agree across interfaces. I separated those calculations into a shared PHP domain and connected them to customer and staff workflows. My verification focuses on calculation rules and selected database-backed features; it does not imply lender approval or measured business impact.",
    "tools": [
      "PHP",
      "Laravel 11",
      "Livewire 3",
      "Blade",
      "Alpine.js",
      "Tailwind CSS",
      "PostgreSQL",
      "Pest",
      "Vite"
    ],
    "contributions": [
      {
        "title": "Keep calculation rules outside the interface",
        "description": "I built a shared simulation engine so cash and used-car financing paths can reuse explicit pricing and rounding rules instead of duplicating arithmetic in views."
      },
      {
        "title": "Distinguish cash flows that look similar",
        "description": "I kept commission refunds separate from disbursement and applied published flat rates before effective-rate fallback. I inspected missing-rate behavior rather than assuming every unavailable input fails safely."
      },
      {
        "title": "Check figures against a reference",
        "description": "I tested calculation scenarios and compared a selected used-car example with independent high-precision decimal arithmetic. The reference checks each rounding stage, not just a final total."
      },
      {
        "title": "Connect pricing and vehicle data to workflows",
        "description": "I built role-specific interfaces and configurable data paths, then checked selected pricing, vehicle-master and scenario features on a disposable PostgreSQL database. The vehicle CSV was counted independently of historical extraction notes."
      }
    ],
    "achievements": [
      {
        "kind": "verification",
        "value": "76 tests",
        "label": "714 assertions across two suites",
        "description": "I ran 50 calculation tests with 386 assertions and 26 selected feature tests with 328 assertions. Both passed on isolated fixtures; this is one combined verification summary."
      },
      {
        "kind": "verification",
        "value": "Rp8,953,000",
        "label": "Reference instalment matched",
        "description": "I reproduced the selected S2 scenario with independent Decimal arithmetic, including Rp90,870,000 disbursement and a separate Rp438,000 refund. This is a reference scenario, not a quote guarantee."
      },
      {
        "kind": "scope",
        "value": "26,791",
        "label": "Vehicle source rows",
        "description": "I recounted the CSV as 26,791 rows representing 4,678 models and 26,791 model-year entries. This describes source inventory, not customers or imported production records."
      }
    ],
    "websiteUrl": "https://bonjermgu.com/",
    "evaluation": {
      "methodology": "Verified 22 October 2026 against revision 0ae8dbd. I ran calculation units and three selected feature files on a pinned source copy with a fresh PostgreSQL 16.11 test cluster. A separate Decimal check used precision 40 for the S2 reference calculation.",
      "limitations": [
        "Selected tests do not cover every workflow, lender rule or production deployment. The calculation engine uses PHP floating point with explicit rounding.",
        "Some missing lookups default to zero; do not infer universal fail-closed pricing. The original workbook was not recounted.",
        "No conversion, adoption, processing-time or financing-approval benefit has been measured."
      ]
    },
    "artifacts": [
      {
        "label": "Read the technical verification report",
        "href": "/reports/projects/bonjermgu.md"
      }
    ]
  },
  {
    "id": "sidika",
    "category": "software",
    "title": "SiDiKa Camera Retail Management",
    "description": "For a camera retailer managing stock and sales, I contributed backend account, catalog and QC workflows, correcting reporting filters while preserving the distinction between my changes and the wider team application.",
    "image": "/assets/projects/sidika/dashboard.webp",
    "imageAlt": "SiDiKa dashboard with revenue summaries, transaction charts, and best-selling products.",
    "gallery": [
      {
        "src": "/assets/projects/sidika/dashboard.webp",
        "alt": "SiDiKa dashboard with revenue summaries, transaction charts, and best-selling products.",
        "caption": "Dashboard overview with sales summaries, transaction breakdowns, and product performance."
      },
      {
        "src": "/assets/projects/sidika/products.webp",
        "alt": "SiDiKa product management table with categories, stock, pricing, and row actions.",
        "caption": "Product management with searchable inventory, stock information, and administrative actions."
      },
      {
        "src": "/assets/projects/sidika/add-product.webp",
        "alt": "SiDiKa product creation form with product details, stock, pricing, and image uploads.",
        "caption": "Product creation brings catalog details, pricing, stock, and media into one form."
      },
      {
        "src": "/assets/projects/sidika/sales-catalog.webp",
        "alt": "SiDiKa sales catalog with a product-details dialog open.",
        "caption": "The sales catalog exposes product information before adding items to a transaction."
      },
      {
        "src": "/assets/projects/sidika/sales-transaction.webp",
        "alt": "SiDiKa sales transaction screen with selected products and an order summary.",
        "caption": "Sales entry combines item selection, quantities, pricing, and the transaction total."
      },
      {
        "src": "/assets/projects/sidika/sale-details.webp",
        "alt": "SiDiKa sale details showing purchased items and a financial summary.",
        "caption": "A completed transaction view brings item details and totals together for review."
      },
      {
        "src": "/assets/projects/sidika/purchase.webp",
        "alt": "SiDiKa purchase-entry dialog with supplier and product information.",
        "caption": "Purchase entry records supplier details, product quantities, and purchase costs."
      },
      {
        "src": "/assets/projects/sidika/catalog-settings.webp",
        "alt": "SiDiKa catalog settings with identity, banners, contact details, and partner logos.",
        "caption": "Catalog configuration manages the public identity, banners, and partner content."
      }
    ],
    "year": "2025",
    "role": "Backend developer; team contributor",
    "duration": "November - December 2025",
    "overview": "Retail staff need editable storefront content, navigable quality-control records and reports that reflect their selected filters. I contributed targeted backend changes to the team-built SiDiKa application. My scope is supported by personal commits across account management, catalog persistence, QC navigation and dashboard fixes, rather than ownership of the entire product or its prediction features.",
    "tools": [
      "PHP",
      "Laravel 10",
      "MySQL",
      "Eloquent ORM",
      "Blade",
      "Bootstrap 5",
      "Vite",
      "Cloudflare R2",
      "Laravel Excel",
      "Dompdf"
    ],
    "contributions": [
      {
        "title": "Connect staff accounts to employee records",
        "description": "I linked user accounts to employee identities and implemented management operations with supporting migrations and seed data. I later added pending activation and expiry-based tokens; delivery and revocation still require integration verification."
      },
      {
        "title": "Use one persisted catalog for admin and public pages",
        "description": "I connected catalog settings, banners and partner records to public-page consumers so edited content comes from stored data rather than duplicated page values."
      },
      {
        "title": "Preserve context through archived QC records",
        "description": "I added category filtering, search and sorting while retaining the selected parameters across pagination. I also implemented profile password changes that check the current password and reject reuse."
      },
      {
        "title": "Correct reporting behavior without overstating current scope",
        "description": "I changed an earlier branch comparison from revenue to profit, hid the comparison for a selected branch, and removed the default current-month filter. The team later replaced branch ranking with revenue growth; the historical correction is not the current algorithm."
      }
    ],
    "achievements": [
      {
        "kind": "capability",
        "value": "Connected catalog",
        "label": "From admin settings to the public storefront",
        "description": "I connected saved catalog settings, banners and partner information to the public storefront, bringing content management and customer-facing pages into the same data flow."
      },
      {
        "kind": "capability",
        "value": "Continuous workflow",
        "label": "Keep context while reviewing QC records",
        "description": "I preserved search terms, category filters and sorting across QC pagination, so staff can move between result pages without rebuilding their selection."
      }
    ],
    "websiteUrl": "https://www.dinoyokamera.com/",
    "artifacts": [
      {
        "label": "Read the technical verification report",
        "href": "/reports/projects/sidika.md"
      }
    ]
  }
] satisfies Project[],
  },
  projectDetail: {
    websiteLabel: 'Visit Website',
    sectionNumbers: ['01', '02', '03'],
    backLabel: 'Back to projects',
    eyebrow: 'Selected work / Case study',
    overviewTitle: 'Problem & Approach',
    contributionsTitle: 'Key Decisions & Contributions',
    achievementsTitle: 'Results & Evaluation',
    resourcesTitle: 'Technical Resources',
    applicationsTitle: 'Explore the Applications',
    applicationDemoLabel: 'Open demo',
    applicationSourceLabel: 'Source code',
    applicationDemoAccessibleLabel: 'Open {title} demo',
    applicationSourceAccessibleLabel: 'View {title} source code',
    resultKinds: { evaluation: 'Quality Evaluation', verification: 'Engineering Verification', scope: 'Project Scope', capability: 'Delivered Capability' },
    stackTitle: 'Tech Stack',
    roleLabel: 'Role',
    yearLabel: 'Year',
    durationLabel: 'Timeline',
    galleryLabel: 'Project gallery',
    galleryInstructions: 'Use left and right arrow keys, or swipe, to change the image',
    previousImage: 'Previous image',
    nextImage: 'Next image',
    slideLabel: 'Show image',
    relatedTitle: 'Explore more work',
    nextLabel: 'Next case study',
    moreCategoriesLabel: 'From the full collection',
    nextAction: 'View Project',
  },
  certifications: {
    title: 'Certifications',
    description: 'Continuous learning, backed by hands-on practice.',
    allLabel: 'View All Courses',
    backLabel: 'Back to home',
    pageEyebrow: 'Learning / Credentials',
    pageDescription: 'A collection of courses and credentials across data, AI, engineering, and design.',
    demoNote: 'Professional certificates and completed courses from IBM, the University of Washington, and Kaggle.',
    certificatesTitle: 'Professional Certificates',
    coursesTitle: 'Courses',
    openDocumentLabel: 'Open Document',
    previewImageLabel: 'Preview image: {title}',
    closePreviewLabel: 'Close image preview',
    documentLabel: 'Certificate of completion',
    awardedLabel: 'Awarded to',
    credentialLabel: 'Credential ID',
    verifyLabel: 'View Credential',
    items: [
      {
            "id": "ndy0wnns20zl",
            "kind": "certificate",
            "title": "IBM RAG and Agentic AI",
            "issuer": "IBM",
            "issued": "Dec 25, 2026",
            "credentialId": "NDY0WNNS20ZL",
            "skills": [],
            "image": "/assets/credentials/ndy0wnns20zl.webp",
            "fileUrl": "/assets/credentials/ndy0wnns20zl.pdf",
            "credentialUrl": "https://coursera.org/share/ffa517ef0f2a88dcbb1b9f841da4c934"
      },
      {
            "id": "i9l9ohtfdrx7",
            "kind": "certificate",
            "title": "Machine Learning",
            "issuer": "University of Washington",
            "issued": "Aug 30, 2026",
            "credentialId": "I9L9OHTFDRX7",
            "skills": [],
            "image": "/assets/credentials/i9l9ohtfdrx7.webp",
            "fileUrl": "/assets/credentials/i9l9ohtfdrx7.pdf",
            "credentialUrl": "https://coursera.org/verify/specialization/I9L9OHTFDRX7"
      },
      {
            "id": "xljp90zey629",
            "kind": "certificate",
            "title": "IBM Data Science",
            "issuer": "IBM",
            "issued": "Apr 24, 2026",
            "credentialId": "XLJP90ZEY629",
            "skills": [],
            "image": "/assets/credentials/xljp90zey629.webp",
            "fileUrl": "/assets/credentials/xljp90zey629.pdf",
            "credentialUrl": "https://coursera.org/verify/professional-cert/XLJP90ZEY629"
      },
      {
            "id": "khv7wh7xnjxy",
            "kind": "course",
            "title": "Build AI Agents using MCP",
            "issuer": "IBM",
            "issued": "Dec 25, 2026",
            "credentialId": "KHV7WH7XNJXY",
            "skills": [],
            "image": "/assets/credentials/khv7wh7xnjxy.webp",
            "fileUrl": "/assets/credentials/khv7wh7xnjxy.pdf",
            "credentialUrl": "https://coursera.org/verify/KHV7WH7XNJXY"
      },
      {
            "id": "ifpuxhgs0zkx",
            "kind": "course",
            "title": "RAG and Agentic AI Capstone Project",
            "issuer": "IBM",
            "issued": "Dec 25, 2026",
            "credentialId": "IFPUXHGS0ZKX",
            "skills": [],
            "image": "/assets/credentials/ifpuxhgs0zkx.webp",
            "fileUrl": "/assets/credentials/ifpuxhgs0zkx.pdf",
            "credentialUrl": "https://coursera.org/verify/IFPUXHGS0ZKX"
      },
      {
            "id": "3j3ya54fbifz",
            "kind": "course",
            "title": "Develop Generative AI Applications: Get Started",
            "issuer": "IBM",
            "issued": "Dec 22, 2026",
            "credentialId": "3J3YA54FBIFZ",
            "skills": [],
            "image": "/assets/credentials/3j3ya54fbifz.webp",
            "fileUrl": "/assets/credentials/3j3ya54fbifz.pdf",
            "credentialUrl": "https://coursera.org/verify/3J3YA54FBIFZ"
      },
      {
            "id": "v9vm0mc24q2y",
            "kind": "course",
            "title": "Build RAG Applications: Get Started",
            "issuer": "IBM",
            "issued": "Dec 22, 2026",
            "credentialId": "V9VM0MC24Q2Y",
            "skills": [],
            "image": "/assets/credentials/v9vm0mc24q2y.webp",
            "fileUrl": "/assets/credentials/v9vm0mc24q2y.pdf",
            "credentialUrl": "https://coursera.org/verify/V9VM0MC24Q2Y"
      },
      {
            "id": "o2alitizs7ff",
            "kind": "course",
            "title": "Vector Databases for RAG: An Introduction",
            "issuer": "IBM",
            "issued": "Dec 22, 2026",
            "credentialId": "O2ALITIZS7FF",
            "skills": [],
            "image": "/assets/credentials/o2alitizs7ff.webp",
            "fileUrl": "/assets/credentials/o2alitizs7ff.pdf",
            "credentialUrl": "https://coursera.org/verify/O2ALITIZS7FF"
      },
      {
            "id": "s7d6u6n1c5tf",
            "kind": "course",
            "title": "Advanced RAG with Vector Databases and Retrievers",
            "issuer": "IBM",
            "issued": "Dec 22, 2026",
            "credentialId": "S7D6U6N1C5TF",
            "skills": [],
            "image": "/assets/credentials/s7d6u6n1c5tf.webp",
            "fileUrl": "/assets/credentials/s7d6u6n1c5tf.pdf",
            "credentialUrl": "https://coursera.org/verify/S7D6U6N1C5TF"
      },
      {
            "id": "n79pxb1fceqn",
            "kind": "course",
            "title": "Build Multimodal Generative AI Applications",
            "issuer": "IBM",
            "issued": "Dec 22, 2026",
            "credentialId": "N79PXB1FCEQN",
            "skills": [],
            "image": "/assets/credentials/n79pxb1fceqn.webp",
            "fileUrl": "/assets/credentials/n79pxb1fceqn.pdf",
            "credentialUrl": "https://coursera.org/verify/N79PXB1FCEQN"
      },
      {
            "id": "qjpet5vftl7t",
            "kind": "course",
            "title": "Fundamentals of Building AI Agents",
            "issuer": "IBM",
            "issued": "Dec 22, 2026",
            "credentialId": "QJPET5VFTL7T",
            "skills": [],
            "image": "/assets/credentials/qjpet5vftl7t.webp",
            "fileUrl": "/assets/credentials/qjpet5vftl7t.pdf",
            "credentialUrl": "https://coursera.org/verify/QJPET5VFTL7T"
      },
      {
            "id": "kxbubez8eh58",
            "kind": "course",
            "title": "Agentic AI with LangChain and LangGraph",
            "issuer": "IBM",
            "issued": "Dec 22, 2026",
            "credentialId": "KXBUBEZ8EH58",
            "skills": [],
            "image": "/assets/credentials/kxbubez8eh58.webp",
            "fileUrl": "/assets/credentials/kxbubez8eh58.pdf",
            "credentialUrl": "https://coursera.org/verify/KXBUBEZ8EH58"
      },
      {
            "id": "g170puk3i7no",
            "kind": "course",
            "title": "Agentic AI with LangGraph, CrewAI, AutoGen and BeeAI",
            "issuer": "IBM",
            "issued": "Dec 22, 2026",
            "credentialId": "G170PUK3I7NO",
            "skills": [],
            "image": "/assets/credentials/g170puk3i7no.webp",
            "fileUrl": "/assets/credentials/g170puk3i7no.pdf",
            "credentialUrl": "https://coursera.org/verify/G170PUK3I7NO"
      },
      {
            "id": "fd7wfqqc6o50",
            "kind": "course",
            "title": "Machine Learning: Classification",
            "issuer": "University of Washington",
            "issued": "Aug 30, 2026",
            "credentialId": "FD7WFQQC6O50",
            "skills": [],
            "image": "/assets/credentials/fd7wfqqc6o50.webp",
            "fileUrl": "/assets/credentials/fd7wfqqc6o50.pdf",
            "credentialUrl": "https://coursera.org/verify/FD7WFQQC6O50"
      },
      {
            "id": "pnux505ab1jb",
            "kind": "course",
            "title": "Machine Learning: Clustering & Retrieval",
            "issuer": "University of Washington",
            "issued": "Aug 30, 2026",
            "credentialId": "PNUX505AB1JB",
            "skills": [],
            "image": "/assets/credentials/pnux505ab1jb.webp",
            "fileUrl": "/assets/credentials/pnux505ab1jb.pdf",
            "credentialUrl": "https://coursera.org/verify/PNUX505AB1JB"
      },
      {
            "id": "l1kq4hb8pwy4",
            "kind": "course",
            "title": "Machine Learning: Regression",
            "issuer": "University of Washington",
            "issued": "Aug 28, 2026",
            "credentialId": "L1KQ4HB8PWY4",
            "skills": [],
            "image": "/assets/credentials/l1kq4hb8pwy4.webp",
            "fileUrl": "/assets/credentials/l1kq4hb8pwy4.pdf",
            "credentialUrl": "https://coursera.org/verify/L1KQ4HB8PWY4"
      },
      {
            "id": "h3myxdnuxqn4",
            "kind": "course",
            "title": "Machine Learning Foundations: A Case Study Approach",
            "issuer": "University of Washington",
            "issued": "Aug 27, 2026",
            "credentialId": "H3MYXDNUXQN4",
            "skills": [],
            "image": "/assets/credentials/h3myxdnuxqn4.webp",
            "fileUrl": "/assets/credentials/h3myxdnuxqn4.pdf",
            "credentialUrl": "https://coursera.org/verify/H3MYXDNUXQN4"
      },
      {
            "id": "fb6vqven016m",
            "kind": "course",
            "title": "Data Scientist Career Guide and Interview Preparation",
            "issuer": "IBM",
            "issued": "Apr 24, 2026",
            "credentialId": "FB6VQVEN016M",
            "skills": [],
            "image": "/assets/credentials/fb6vqven016m.webp",
            "fileUrl": "/assets/credentials/fb6vqven016m.pdf",
            "credentialUrl": "https://coursera.org/verify/FB6VQVEN016M"
      },
      {
            "id": "5lkr3bmk0jji",
            "kind": "course",
            "title": "Applied Data Science Capstone",
            "issuer": "IBM",
            "issued": "Apr 23, 2026",
            "credentialId": "5LKR3BMK0JJI",
            "skills": [],
            "image": "/assets/credentials/5lkr3bmk0jji.webp",
            "fileUrl": "/assets/credentials/5lkr3bmk0jji.pdf",
            "credentialUrl": "https://coursera.org/verify/5LKR3BMK0JJI"
      },
      {
            "id": "9ibvn38gb9jt",
            "kind": "course",
            "title": "Generative AI: Elevate Your Data Science Career",
            "issuer": "IBM",
            "issued": "Apr 23, 2026",
            "credentialId": "9IBVN38GB9JT",
            "skills": [],
            "image": "/assets/credentials/9ibvn38gb9jt.webp",
            "fileUrl": "/assets/credentials/9ibvn38gb9jt.pdf",
            "credentialUrl": "https://coursera.org/verify/9IBVN38GB9JT"
      },
      {
            "id": "923lbt63f4xx",
            "kind": "course",
            "title": "Machine Learning with Python",
            "issuer": "IBM",
            "issued": "Apr 22, 2026",
            "credentialId": "923LBT63F4XX",
            "skills": [],
            "image": "/assets/credentials/923lbt63f4xx.webp",
            "fileUrl": "/assets/credentials/923lbt63f4xx.pdf",
            "credentialUrl": "https://coursera.org/verify/923LBT63F4XX"
      },
      {
            "id": "8ou91rkbjpb2",
            "kind": "course",
            "title": "Data Visualization with Python",
            "issuer": "IBM",
            "issued": "Apr 18, 2026",
            "credentialId": "8OU91RKBJPB2",
            "skills": [],
            "image": "/assets/credentials/8ou91rkbjpb2.webp",
            "fileUrl": "/assets/credentials/8ou91rkbjpb2.pdf",
            "credentialUrl": "https://coursera.org/verify/8OU91RKBJPB2"
      },
      {
            "id": "qwmzpzre82m8",
            "kind": "course",
            "title": "Data Analysis with Python",
            "issuer": "IBM",
            "issued": "Apr 16, 2026",
            "credentialId": "QWMZPZRE82M8",
            "skills": [],
            "image": "/assets/credentials/qwmzpzre82m8.webp",
            "fileUrl": "/assets/credentials/qwmzpzre82m8.pdf",
            "credentialUrl": "https://coursera.org/verify/QWMZPZRE82M8"
      },
      {
            "id": "vjwvugu3y8fw",
            "kind": "course",
            "title": "Databases and SQL for Data Science with Python",
            "issuer": "IBM",
            "issued": "Apr 12, 2026",
            "credentialId": "VJWVUGU3Y8FW",
            "skills": [],
            "image": "/assets/credentials/vjwvugu3y8fw.webp",
            "fileUrl": "/assets/credentials/vjwvugu3y8fw.pdf",
            "credentialUrl": "https://coursera.org/verify/VJWVUGU3Y8FW"
      },
      {
            "id": "mqidx92kkz1v",
            "kind": "course",
            "title": "Python Project for Data Science",
            "issuer": "IBM",
            "issued": "Apr 8, 2026",
            "credentialId": "MQIDX92KKZ1V",
            "skills": [],
            "image": "/assets/credentials/mqidx92kkz1v.webp",
            "fileUrl": "/assets/credentials/mqidx92kkz1v.pdf",
            "credentialUrl": "https://coursera.org/verify/MQIDX92KKZ1V"
      },
      {
            "id": "f6rbljzenlso",
            "kind": "course",
            "title": "Python for Data Science, AI & Development",
            "issuer": "IBM",
            "issued": "Apr 7, 2026",
            "credentialId": "F6RBLJZENLSO",
            "skills": [],
            "image": "/assets/credentials/f6rbljzenlso.webp",
            "fileUrl": "/assets/credentials/f6rbljzenlso.pdf",
            "credentialUrl": "https://coursera.org/verify/F6RBLJZENLSO"
      },
      {
            "id": "j06fieux4z82",
            "kind": "course",
            "title": "Data Science Methodology",
            "issuer": "IBM",
            "issued": "Apr 6, 2026",
            "credentialId": "J06FIEUX4Z82",
            "skills": [],
            "image": "/assets/credentials/j06fieux4z82.webp",
            "fileUrl": "/assets/credentials/j06fieux4z82.pdf",
            "credentialUrl": "https://coursera.org/verify/J06FIEUX4Z82"
      },
      {
            "id": "nx0f7jhb15v5",
            "kind": "course",
            "title": "Tools for Data Science",
            "issuer": "IBM",
            "issued": "Apr 1, 2026",
            "credentialId": "NX0F7JHB15V5",
            "skills": [],
            "image": "/assets/credentials/nx0f7jhb15v5.webp",
            "fileUrl": "/assets/credentials/nx0f7jhb15v5.pdf",
            "credentialUrl": "https://coursera.org/verify/NX0F7JHB15V5"
      },
      {
            "id": "61vke4ix3dd9",
            "kind": "course",
            "title": "What is Data Science?",
            "issuer": "IBM",
            "issued": "Feb 1, 2026",
            "credentialId": "61VKE4IX3DD9",
            "skills": [],
            "image": "/assets/credentials/61vke4ix3dd9.webp",
            "fileUrl": "/assets/credentials/61vke4ix3dd9.pdf",
            "credentialUrl": "https://coursera.org/verify/61VKE4IX3DD9"
      },
      {
            "id": "kaggle-intro-machine-learning",
            "kind": "course",
            "title": "Intro to Machine Learning",
            "issuer": "Kaggle",
            "issued": "Jan 1, 2026",
            "skills": [],
            "image": "/assets/credentials/kaggle-intro-machine-learning.webp",
            "fileUrl": "/assets/credentials/kaggle-intro-machine-learning.png"
      }
] as Certification[],
  },
  notFound: {
    code: '404',
    title: 'Page not found',
    description: 'This page may have moved. Explore the portfolio to find your next stop.',
    backLabel: 'Back to home',
  },
  cta: {
    title: "Let's Build Something\nMeaningful Together.",
    hireLabel: 'Get in Touch',
  },
  contact: {
    title: "Let's Connect",
    description: "I'm always open to discussing interesting ideas, collaborating on projects, and connecting with people who share an interest in AI and technology. Feel free to reach out.",
    emailLabel: 'shafwan.adhi.dwi@gmail.com',
  },
  ui: {
    skipLink: 'Skip to content',
    skillsMotionHint: 'Hover or focus to pause animation.',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    navigation: 'Main navigation',
    socialNavigation: 'Social links',
    projectCategories: 'Project categories',
    projectList: 'Selected project results',

  },
}
