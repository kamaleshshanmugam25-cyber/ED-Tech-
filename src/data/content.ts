import type { AcademyStat, CourseContent } from '../types';

export const COURSES_CONTENT: CourseContent[] = [
  {
    slug: 'artificial-intelligence',
    index: '01',
    title: 'Artificial Intelligence',
    category: 'Core AI',
    duration: '12 Weeks',
    level: 'Intermediate',
    is_featured: true,
    tagline: 'Design intelligent systems that reason, retrieve, and act responsibly.',
    description:
      'Go beyond prompt tricks. Build applied AI workflows covering search, classical reasoning, LLM integration, retrieval-augmented generation, evaluation pipelines, and deployment.',
    skills: ['Python', 'LLM APIs', 'RAG Pipelines', 'Prompt Engineering', 'Vector Search', 'Evaluation'],
    outcomes: [
      'Architect end-to-end AI applications with reliable evaluation harnesses.',
      'Build grounded retrieval systems over real documents and structured sources.',
      'Deploy monitored AI endpoints ready for technical review and demos.',
    ],
    modules: [
      { week: '01–03', title: 'Foundations of Intelligent Systems', summary: 'Problem framing, search algorithms, probability intuition, and structured Python engineering.' },
      { week: '04–06', title: 'Language Models & Grounded Context', summary: 'Tokenisation, embeddings, semantic search, and retrieval-augmented generation patterns.' },
      { week: '07–09', title: 'Tool Use & Workflow Orchestration', summary: 'Function calling, multi-step pipelines, error handling, and safety guardrails.' },
      { week: '10–12', title: 'Evaluation, Deployment & Capstone', summary: 'Automated grading, latency profiling, FastAPI serving, and live project review.' },
    ],
    visualType: 'photo-ai',
    accent: 'cobalt',
    spanClass: 'lg:col-span-7',
  },
  {
    slug: 'full-stack-web-development',
    index: '02',
    title: 'Full-Stack Web Development',
    category: 'Engineering',
    duration: '16 Weeks',
    level: 'Beginner to Advanced',
    is_featured: true,
    tagline: 'Ship resilient web products from database schema to polished interface.',
    description:
      'Learn how modern product teams build across the entire stack—semantic UI, TypeScript engineering, REST APIs, relational data modeling, authentication, and deployment workflows.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Node / Python APIs', 'SQL', 'Git & CI'],
    outcomes: [
      'Build responsive, accessible web applications with modular component architecture.',
      'Design secure API endpoints with validation, authentication, and database persistence.',
      'Deploy full-stack projects with clean repository hygiene and documentation.',
    ],
    modules: [
      { week: '01–04', title: 'Interface Craft & Modern CSS', summary: 'HTML semantics, responsive grid layouts, Tailwind systems, and accessible interactions.' },
      { week: '05–08', title: 'React & TypeScript Engineering', summary: 'Component architecture, state management, routing, hooks, and API integration.' },
      { week: '09–12', title: 'Backend APIs & Relational Data', summary: 'REST design, schema normalization, authentication, validation, and role protection.' },
      { week: '13–16', title: 'Testing, Deployment & Capstone', summary: 'Integration checks, performance budgets, hosting workflows, and demo day.' },
    ],
    visualType: 'photo-hero',
    accent: 'vermilion',
    spanClass: 'lg:col-span-5',
  },
  {
    slug: 'python-programming',
    index: '03',
    title: 'Python Programming',
    category: 'Foundation',
    duration: '8 Weeks',
    level: 'Beginner to Intermediate',
    is_featured: true,
    tagline: 'Think algorithmically and write clean, maintainable Python from day one.',
    description:
      'Master core programming logic, data structures, object-oriented design, file handling, automation scripts, and clean testing practices that unlock AI, Data Science, and Backend tracks.',
    skills: ['Core Python', 'Data Structures', 'OOP', 'Automation', 'APIs', 'Pytest'],
    outcomes: [
      'Translate real problems into structured, readable, well-tested Python programs.',
      'Automate repetitive workflows with files, CSV/JSON datasets, and web APIs.',
      'Build confidence to transition smoothly into AI, ML, Data Science, or Backend work.',
    ],
    modules: [
      { week: '01–02', title: 'Programming Logic & Control Flow', summary: 'Variables, loops, functions, debugging habits, and problem decomposition.' },
      { week: '03–04', title: 'Collections & File Processing', summary: 'Lists, dicts, sets, comprehensions, CSV/JSON parsing, and exceptions.' },
      { week: '05–06', title: 'Object-Oriented Python & Modules', summary: 'Classes, composition, virtual environments, packaging, and clean imports.' },
      { week: '07–08', title: 'Scripting, APIs & Final Build', summary: 'HTTP requests, automation CLI tools, unit tests, and practical mini-project.' },
    ],
    visualType: 'plate-python',
    accent: 'cobalt',
    codeSnippet: [
      'def train_pipeline(records: list[dict]) -> dict:',
      '    cleaned = [r for r in records if r.get("valid")]',
      '    metrics = evaluate_features(cleaned)',
      '    return {"samples": len(cleaned), **metrics}',
    ],
    spanClass: 'lg:col-span-4',
  },
  {
    slug: 'machine-learning',
    index: '04',
    title: 'Machine Learning',
    category: 'Core AI',
    duration: '12 Weeks',
    level: 'Intermediate',
    is_featured: true,
    tagline: 'Move from raw tabular data to validated, interpretable predictive models.',
    description:
      'A rigorous, code-first track covering exploratory data analysis, feature engineering, supervised and unsupervised algorithms, cross-validation, metrics, and model serving.',
    skills: ['Scikit-learn', 'Pandas', 'NumPy', 'Feature Engineering', 'Model Evaluation', 'Pipelines'],
    outcomes: [
      'Prepare clean, leakage-free datasets and baseline comparisons.',
      'Select, tune, and explain classification, regression, and clustering models.',
      'Package trained pipelines behind reproducible API services.',
    ],
    modules: [
      { week: '01–03', title: 'EDA & Feature Engineering', summary: 'Missingness, encoding, scaling, distributions, and outlier handling.' },
      { week: '04–06', title: 'Supervised Learning', summary: 'Linear models, decision trees, ensembles, gradient boosting, and bias-variance tradeoffs.' },
      { week: '07–09', title: 'Unsupervised & Validation', summary: 'Clustering, dimensionality reduction, k-fold splits, ROC/PR curves, and calibration.' },
      { week: '10–12', title: 'ML Pipelines & Serving', summary: 'Scikit-learn pipelines, experiment tracking, model cards, and API packaging.' },
    ],
    visualType: 'plate-data',
    accent: 'vermilion',
    spanClass: 'lg:col-span-4',
  },
  {
    slug: 'data-science',
    index: '05',
    title: 'Data Science',
    category: 'Analytics',
    duration: '12 Weeks',
    level: 'Beginner to Intermediate',
    is_featured: true,
    tagline: 'Turn messy datasets into clear decisions and executive-grade narratives.',
    description:
      'Combine Python analytics, SQL querying, statistical reasoning, interactive visualization, and applied forecasting to solve real operational and business problems.',
    skills: ['SQL', 'Pandas', 'Statistics', 'Plotly', 'Storytelling', 'Forecasting'],
    outcomes: [
      'Clean, join, and analyze multi-table datasets accurately using SQL and Python.',
      'Design clear, honest visualizations tailored to decision-makers.',
      'Present analytical case studies grounded in verifiable evidence.',
    ],
    modules: [
      { week: '01–03', title: 'SQL & Data Wrangling', summary: 'Joins, CTEs, window functions, schema auditing, and reproducible notebooks.' },
      { week: '04–06', title: 'Statistical Thinking', summary: 'Distributions, confidence intervals, hypothesis testing, and correlation pitfalls.' },
      { week: '07–09', title: 'Visual Storytelling', summary: 'Chart selection, visual hierarchy, interactive dashboards, and insight framing.' },
      { week: '10–12', title: 'Applied Analytics Case Study', summary: 'End-to-end dataset audit, findings deck, and peer critique.' },
    ],
    visualType: 'photo-workshop',
    accent: 'ivory',
    spanClass: 'lg:col-span-4',
  },
  {
    slug: 'deep-learning',
    index: '06',
    title: 'Deep Learning',
    category: 'Advanced AI',
    duration: '10 Weeks',
    level: 'Intermediate to Advanced',
    is_featured: false,
    tagline: 'Understand neural architectures from backpropagation to transformers.',
    description:
      'Build intuition and hands-on fluency in PyTorch, convolutional architectures, sequence modeling, transfer learning, and attention mechanisms with structured lab exercises.',
    skills: ['PyTorch', 'Neural Nets', 'CNNs', 'Transformers', 'Transfer Learning', 'GPU Workflows'],
    outcomes: [
      'Implement and debug training loops cleanly in PyTorch.',
      'Fine-tune vision and text models using principled regularization.',
      'Benchmark model accuracy, overfitting behavior, and inference speed.',
    ],
    modules: [
      { week: '01–02', title: 'Tensors & Backpropagation', summary: 'Autograd, loss landscapes, optimization schedules, and initialization.' },
      { week: '03–05', title: 'Computer Vision Labs', summary: 'CNNs, augmentation, transfer learning, and error slicing.' },
      { week: '06–08', title: 'Sequences & Attention', summary: 'Embeddings, transformer blocks, and pretrained model adaptation.' },
      { week: '09–10', title: 'Experimentation & Capstone', summary: 'Ablation studies, quantization basics, and technical writeup.' },
    ],
    visualType: 'plate-python',
    accent: 'cobalt',
    codeSnippet: [
      'class ResidualBlock(nn.Module):',
      '    def forward(self, x: Tensor) -> Tensor:',
      '        out = self.norm(self.proj(self.act(x)))',
      '        return x + self.dropout(out)',
    ],
    spanClass: 'lg:col-span-4',
  },
  {
    slug: 'frontend-development',
    index: '07',
    title: 'Frontend Development',
    category: 'Engineering',
    duration: '10 Weeks',
    level: 'Beginner to Intermediate',
    is_featured: false,
    tagline: 'Craft expressive, fast, accessible interfaces engineered for real screens.',
    description:
      'Focus deeply on design engineering: modern React, TypeScript, CSS layout architecture, motion choreography, responsive ergonomics, accessibility, and browser performance.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'Accessibility', 'Performance'],
    outcomes: [
      'Translate editorial design systems into pixel-disciplined responsive layouts.',
      'Choreograph smooth, GPU-friendly transitions that respect reduced motion.',
      'Audit Core Web Vitals, keyboard navigation, and mobile touch ergonomics.',
    ],
    modules: [
      { week: '01–03', title: 'Layout, Typography & Design Systems', summary: 'Fluid grids, type scales, tokens, and responsive breakpoints.' },
      { week: '04–06', title: 'Interactive React Engineering', summary: 'Custom hooks, forms, validation, async states, and routing.' },
      { week: '07–08', title: 'Motion & Micro-Interactions', summary: 'GSAP ScrollTrigger, Framer Motion, clip-paths, and physics.' },
      { week: '09–10', title: 'Performance & Accessibility QA', summary: 'Semantics, ARIA patterns, lazy loading, and production bundling.' },
    ],
    visualType: 'plate-frontend',
    accent: 'vermilion',
    spanClass: 'lg:col-span-4',
  },
  {
    slug: 'backend-development',
    index: '08',
    title: 'Backend Development',
    category: 'Engineering',
    duration: '10 Weeks',
    level: 'Intermediate',
    is_featured: false,
    tagline: 'Engineer reliable APIs, databases, and secure server-side systems.',
    description:
      'Learn how data moves securely behind great interfaces—API design, authentication, relational modeling, background tasks, logging, error handling, and deployment fundamentals.',
    skills: ['FastAPI / Django', 'SQL', 'Auth & Security', 'REST APIs', 'Caching', 'Testing'],
    outcomes: [
      'Build documented, type-safe REST APIs with strict input validation.',
      'Design normalized relational schemas and safe migrations.',
      'Implement token authentication, role checks, and structured error handling.',
    ],
    modules: [
      { week: '01–03', title: 'API Architecture & Validation', summary: 'REST principles, request schemas, status codes, and OpenAPI docs.' },
      { week: '04–06', title: 'Databases & Persistence', summary: 'SQL modeling, indexes, transactions, and query optimization.' },
      { week: '07–08', title: 'Authentication & Security', summary: 'Password hashing, signed tokens, CORS, and protecting private data.' },
      { week: '09–10', title: 'Reliability & Deployment', summary: 'Automated tests, environment configs, logging, and container basics.' },
    ],
    visualType: 'plate-backend',
    accent: 'cobalt',
    codeSnippet: [
      'POST /api/v1/auth/session   200 OK   42ms',
      'GET  /api/v1/courses        200 OK   14ms',
      'POST /api/v1/enquiries      201 OK   28ms',
      'GET  /api/v1/admin/export   401 Guarded',
    ],
    spanClass: 'lg:col-span-4',
  },
];

export const DEFAULT_STATS: AcademyStat[] = [
<<<<<<< HEAD
  { key: 'students_trained', label: 'Students Trained', value: 1000, suffix: '+', is_placeholder: false, note: 'Learners mentored across cohorts' },
  { key: 'projects_completed', label: 'Projects Completed', value: 30, suffix: '+', is_placeholder: false, note: 'Hands-on technical builds delivered' },
  { key: 'internship_participants', label: 'Internship Participants', value: 1500, suffix: '+', is_placeholder: false, note: 'Learners across internship tracks' },
=======
  { key: 'students_trained', label: 'Students Trained', value: 0, suffix: '+', is_placeholder: true, note: 'Editable via Admin Dashboard' },
  { key: 'projects_completed', label: 'Projects Completed', value: 0, suffix: '+', is_placeholder: true, note: 'Editable via Admin Dashboard' },
  { key: 'internship_participants', label: 'Internship Participants', value: 0, suffix: '+', is_placeholder: true, note: 'Editable via Admin Dashboard' },
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
  { key: 'courses_offered', label: 'Core Programs', value: 8, suffix: '', is_placeholder: false, note: 'Active technical curriculum tracks' },
];

export const INTERNSHIP_DOMAINS = [
  'Python Development',
  'AI / ML Internship',
  'Web Development',
  'Data Science',
  'Full-Stack Development',
];

export const INTERNSHIP_STAGES = [
  {
    number: '01',
    title: 'Learn Fundamentals',
    subtitle: 'Structured Onboarding',
    description:
      'Start with crisp conceptual sessions, environment setup, Git workflow discipline, and coding standards aligned to your chosen track.',
    deliverables: ['Environment & Repo Setup', 'Core Language Exercises', 'Architecture Primer'],
    visual: 'photo-workshop' as const,
  },
  {
    number: '02',
    title: 'Work on Practical Assignments',
    subtitle: 'Hands-On Problem Solving',
    description:
      'Move past passive videos into scoped weekly engineering briefs that build debugging stamina, API fluency, and data reasoning.',
    deliverables: ['Weekly Code Briefs', 'Debugging Walkthroughs', 'Peer PR Reviews'],
    visual: 'plate-code' as const,
  },
  {
    number: '03',
    title: 'Build Real Projects',
    subtitle: 'Applied Capstone Sprint',
    description:
      'Design, implement, and document an end-to-end project in your domain—complete with real inputs, validation, testing, and deployment.',
    deliverables: ['System Design Spec', 'Working Prototype', 'Deployment & README'],
    visual: 'photo-hero' as const,
  },
  {
    number: '04',
    title: 'Receive Mentorship',
    subtitle: 'Direct Technical Feedback',
    description:
      'Get candid code reviews, architectural suggestions, and career-readiness guidance focused on clarity, correctness, and maintainable habits.',
    deliverables: ['Code Review Sessions', 'Refactoring Guidance', 'Presentation Prep'],
    visual: 'photo-ai' as const,
  },
  {
    number: '05',
    title: 'Complete Your Internship',
    subtitle: 'Portfolio & Verification',
    description:
      'Present your completed work, submit structured reflection feedback, and graduate with a documented portfolio artifact and verified internship record.',
    deliverables: ['Final Demo Review', 'Project Documentation', 'Completion Certificate'],
    visual: 'plate-summary' as const,
  },
];

export type ProjectCategory = 'All' | 'Artificial Intelligence' | 'Machine Learning' | 'Web Applications' | 'Python Applications' | 'Data Science';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  architecture: string;
  tags: string[];
  visual: 'photo-ai' | 'photo-hero' | 'photo-workshop' | 'plate-ml' | 'plate-py' | 'plate-web';
  isSampleBlueprint: boolean;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'rag-knowledge-desk',
    index: '01',
    title: 'Document Intelligence & RAG Desk',
    category: 'Artificial Intelligence',
    summary: 'Reference blueprint: ground Q&A responses strictly inside uploaded technical PDFs and manuals with verifiable source citations.',
    architecture: 'FastAPI ingestion pipeline, chunk indexing, vector retrieval, citation highlighting UI, and evaluation harness.',
    tags: ['Python', 'FastAPI', 'RAG', 'React'],
    visual: 'photo-ai',
    isSampleBlueprint: true,
  },
  {
    id: 'cohort-workspace-platform',
    index: '02',
    title: 'Collaborative Learning Workspace',
    category: 'Web Applications',
    summary: 'Reference blueprint: full-stack platform for assignment briefs, code review status tracking, and cohort feedback workflows.',
    architecture: 'React + TypeScript frontend, role-protected REST API, SQLite/PostgreSQL schema, and CSV reporting export.',
    tags: ['React', 'TypeScript', 'Tailwind', 'SQL'],
    visual: 'photo-hero',
    isSampleBlueprint: true,
  },
  {
    id: 'predictive-maintenance-lab',
    index: '03',
    title: 'Anomaly Detection & Evaluation Lab',
    category: 'Machine Learning',
    summary: 'Reference blueprint: end-to-end Scikit-learn workflow with automated missingness audit, ROC comparison, and isolation-forest scoring.',
    architecture: 'Data validation layer, cross-validated training pipeline, confusion-matrix inspector, and model export.',
    tags: ['Scikit-learn', 'Pandas', 'Pipelines', 'Plotly'],
    visual: 'plate-ml',
    isSampleBlueprint: true,
  },
  {
    id: 'ops-analytics-storyteller',
    index: '04',
    title: 'Multi-Table Analytics Explorer',
    category: 'Data Science',
    summary: 'Reference blueprint: convert raw multi-sheet CSV/Excel exports into statistical summaries, correlations, and clean visual narratives.',
    architecture: 'SQL CTE aggregations, Pandas profiling engine, interactive charts, and downloadable Markdown insights report.',
    tags: ['SQL', 'Python', 'Statistics', 'EDA'],
    visual: 'photo-workshop',
    isSampleBlueprint: true,
  },
  {
    id: 'cli-workflow-automator',
    index: '05',
    title: 'Automated Data Ingestion CLI',
    category: 'Python Applications',
    summary: 'Reference blueprint: modular command-line tool that validates schemas, cleans malformed files, and logs deterministic audit outputs.',
    architecture: 'OOP Python package, Pydantic schema validation, structured logging, and pytest coverage.',
    tags: ['Python', 'Pytest', 'CLI', 'Automation'],
    visual: 'plate-py',
    isSampleBlueprint: true,
  },
  {
    id: 'design-system-starter',
    index: '06',
    title: 'Editorial Design System & Motion Kit',
    category: 'Web Applications',
    summary: 'Reference blueprint: accessible React component library with responsive typography scales, keyboard navigation, and reduced-motion presets.',
    architecture: 'Design tokens, GSAP ScrollTrigger wrappers, ARIA-compliant primitives, and Vite production bundle.',
    tags: ['TypeScript', 'GSAP', 'Tailwind', 'A11y'],
    visual: 'plate-web',
    isSampleBlueprint: true,
  },
];

export const LEARNING_STAGES = [
  {
    key: 'learn',
    number: '01',
    word: 'LEARN',
    headline: 'Build a strong technical foundation.',
    body: 'Focus on first principles—how memory, HTTP, data, models, and interfaces actually behave—rather than memorizing fragile syntax tricks.',
    points: ['Concept-first live breakdowns', 'Structured reference notes', 'Zero-fluff curriculum maps'],
  },
  {
    key: 'practice',
    number: '02',
    word: 'PRACTICE',
    headline: 'Apply knowledge through hands-on exercises.',
    body: 'Every concept is immediately followed by focused coding drills, debugging challenges, and real edge-case testing until fluency sticks.',
    points: ['Guided lab assignments', 'Real error debugging', 'Iterative code feedback'],
  },
  {
    key: 'build',
    number: '03',
    word: 'BUILD',
    headline: 'Develop meaningful practical projects.',
    body: 'Combine frontend, backend, data, or AI modules into documented systems designed to be inspected, run, and defended in technical interviews.',
    points: ['End-to-end architecture', 'Git workflow discipline', 'Deployed demo artifacts'],
  },
  {
    key: 'grow',
    number: '04',
    word: 'GROW',
    headline: 'Prepare for real-world opportunities.',
    body: 'Sharpen your engineering communication, project storytelling, and problem-solving clarity so you step into teams ready to contribute.',
    points: ['Portfolio curation', 'Mock review conversations', 'Continuous mentorship'],
  },
];

export const FAQ_ITEMS = [
  {
    category: 'Courses',
<<<<<<< HEAD
    question: 'Do I need prior coding experience to join Ed-Tech Academy?',
=======
    question: 'Do I need prior coding experience to join VDRAT Academy?',
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
    answer:
      'Foundation programs like Python Programming, Frontend Development, Data Science, and Full-Stack Web Development are structured to take beginners through core logic step by step. Advanced tracks such as Deep Learning and Artificial Intelligence recommend basic Python familiarity.',
  },
  {
    category: 'Internships',
    question: 'How are the internship programs structured?',
    answer:
      'Every internship follows a five-stage progression: learning fundamentals, completing practical assignments, building a real project in your chosen domain, receiving mentor code reviews, and presenting your finished work for verification.',
  },
  {
    category: 'Eligibility',
    question: 'Who is eligible to apply for courses and internships?',
    answer:
      'Students pursuing engineering, computer science, science, or related degrees, recent graduates, and career-switchers eager to learn through hands-on projects are welcome to apply.',
  },
  {
    category: 'Duration',
    question: 'How long do the programs and internships run?',
    answer:
      'Core course durations range from 8 to 16 weeks depending on the track and are always kept up to date on each course detail page. Internship cohort schedules are shared during enrolment.',
  },
  {
    category: 'Projects',
    question: 'Will I build real projects instead of just watching lectures?',
    answer:
<<<<<<< HEAD
      'Yes. Practical execution is central to Ed-Tech Academy. Every track culminates in working code, structured documentation, and a project you can run locally or deploy to demonstrate your engineering process.',
=======
      'Yes. Practical execution is central to VDRAT Academy. Every track culminates in working code, structured documentation, and a project you can run locally or deploy to demonstrate your engineering process.',
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
  },
  {
    category: 'Certificates',
    question: 'Do participants receive certificates upon completion?',
    answer:
<<<<<<< HEAD
      'Participants who complete required assignments, project reviews, and final evaluations receive a verified course or internship completion certificate from Ed-Tech Academy.',
=======
      'Participants who complete required assignments, project reviews, and final evaluations receive a verified course or internship completion certificate from VDRAT Academy.',
>>>>>>> 7aa4e8d87dcf225623e7927cefad9eb02c12fc69
  },
  {
    category: 'Enrolment',
    question: 'How do I enrol or ask about upcoming cohort dates?',
    answer:
      'Submit the contact enquiry form on this website or click Apply for Internship in your preferred domain. Our admissions team will share syllabus details, upcoming cohort schedules, and fee information.',
  },
  {
    category: 'Support',
    question: 'What kind of mentor support is provided during training?',
    answer:
      'Learners receive structured feedback on assignments, debugging guidance, code review notes on capstone builds, and dedicated checkpoints to help unblock tough technical concepts.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    title: 'Practice Over Passive Watching',
    description: 'Sessions prioritize building, debugging, and explaining code—never reading static slide decks for hours.',
  },
  {
    index: '02',
    title: 'Engineering Hygiene First',
    description: 'Learn Git workflows, clean modularity, input validation, documentation, and honest evaluation from week one.',
  },
  {
    index: '03',
    title: 'Small-Batch Mentorship',
    description: 'Direct feedback loops help learners understand not just what broke, but how senior engineers reason through fixes.',
  },
  {
    index: '04',
    title: 'Honest, Transparent Outcomes',
    description: 'We publish real curriculum maps, real project expectations, and verified feedback—never inflated promises or fake metrics.',
  },
];
