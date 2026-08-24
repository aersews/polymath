import { 
  Discipline, 
  FeaturedProject, 
  LabExperiment, 
  ResearchPaperData, 
  KnowledgeInputMetric, 
  TimelineMilestone, 
  ThinkingStep,
  CurrentlyExploringTopic
} from '../types';

export const PERSONAL_INFO = {
  name: 'Chandan Kumar',
  handle: '@aersews',
  youtubeHandle: '@aiwithaersews',
  domain: 'aersews.in',
  email: 'yourquerywithkrc0@gmail.com',
  currentRole: 'B.Tech Student in Computer Science & Engineering (Artificial Intelligence)',
  semester: '4th Semester',
  startedCoding: '2023 (Started coding seriously)',
  quote: '“When nothing is expected and everything is appreciated, all becomes magical.”',
  socialLinks: {
    youtube: 'https://youtube.com/@aiwithaersews',
    github: 'https://github.com/aersews',
    twitter: 'https://twitter.com/aersews',
    linkedin: 'https://linkedin.com/in/aersews',
    instagram: 'https://instagram.com/aersews',
  },
  metaDescription: 'Polymath, AI Engineer, Full-Stack Developer, Designer, Researcher & Creator exploring the intersection of technology, design, and intelligence.'
};

export const DISCIPLINES: Discipline[] = [
  {
    id: 'ai-eng',
    name: 'AI Engineering',
    category: 'ai',
    status: 'Building with',
    tagline: "Wiring up models and making them actually do things",
    description: "I build with LLMs, set up agent workflows, and squeeze small vision models onto devices that barely have any room.",
    philosophicalNote: "AI doesn't replace thinking. It just gives you more room to spend on the interesting parts.",
    toolsAndConcepts: ['LLMs & Prompt Engineering', 'Agentic Workflows', 'CNN Architectures', 'Edge Optimization', 'Python', 'PyTorch Basics'],
    connections: ['software', 'research', 'automation'],
    colorAccent: '#f59e0b',
    featuredExperiment: 'Concrete Crack Detection Paper & Video Subtitle Generator'
  },
  {
    id: 'software',
    name: 'Full-Stack Development',
    category: 'engineering',
    status: 'Building with',
    tagline: "Building the whole thing, frontend to database",
    description: "I build web and mobile apps end to end — the interface, the APIs, the database, all of it.",
    philosophicalNote: "Messy code is just a favor you're refusing to do for your future self. I keep things clean so they don't fall apart later.",
    toolsAndConcepts: ['React', 'Next.js', 'Node.js', 'Express', 'TypeScript', 'MongoDB', 'REST APIs', 'React Native', 'Expo'],
    connections: ['ai-eng', 'ui-ux', 'mobile', 'web'],
    colorAccent: '#3b82f6',
    featuredExperiment: 'Langwizz Platform'
  },
  {
    id: 'ui-ux',
    name: 'UI/UX & Product Design',
    category: 'design',
    status: 'Building with',
    tagline: "Making interfaces that don't get in the way",
    description: "I design interfaces and the small interactions that make them feel calm instead of frustrating.",
    philosophicalNote: "Good design isn't about looking clever. It's about someone finishing the task without having to think about the tool.",
    toolsAndConcepts: ['Figma', 'Design Systems', 'Information Architecture', 'Interaction Choreography', 'Tailwind CSS', 'Responsive Layouts'],
    connections: ['software', 'web', 'creative'],
    colorAccent: '#ec4899',
    featuredExperiment: 'FocusHub UI & HeySup Design'
  },
  {
    id: 'research',
    name: 'Scientific Research',
    category: 'core',
    status: 'Used in projects',
    tagline: "Figuring out what actually works, with limited hardware",
    description: "I compare models and measure what holds up when you don't have a giant GPU farm.",
    philosophicalNote: "Research taught me that the thing working in a paper still has to survive real, annoying hardware limits.",
    toolsAndConcepts: ['Comparative Analysis', 'CNN Benchmarking', 'Metric Evaluation (Precision, Recall, F1)', 'Edge Constraints', 'Academic Writing'],
    connections: ['ai-eng', 'software'],
    colorAccent: '#10b981',
    featuredExperiment: 'Best Paper Award on Lightweight CNNs for Crack Detection'
  },
  {
    id: 'content',
    name: 'Content & YouTube',
    category: 'creative',
    status: 'Building with',
    tagline: "Explaining new AI stuff so regular people get it",
    description: "On YouTube I break down new AI tools and models and show the messy experiments behind them.",
    philosophicalNote: "If I can't explain it simply, I probably don't understand it yet. Teaching forces me to find out.",
    toolsAndConcepts: ['Technical Storytelling', 'Visual Scripting', 'Video Production', 'Concept Distillation', 'YouTube Analytics'],
    connections: ['video', 'ai-eng', 'writing'],
    colorAccent: '#ef4444',
    featuredExperiment: '@aiwithaersews channel experiments'
  },
  {
    id: 'automation',
    name: 'Automation & Tooling',
    category: 'engineering',
    status: 'Experimenting with',
    tagline: 'Killing busywork with scripts',
    description: 'I write scripts and little tools that do the boring repetitive jobs so I don\'t have to.',
    philosophicalNote: 'Every hour a script saves is an hour I can spend on something that actually needs a human.',
    toolsAndConcepts: ['Python Scripting', 'API Orchestration', 'WordPress Automation', 'Batch File Processing', 'Webhooks'],
    connections: ['software', 'ai-eng', 'business'],
    colorAccent: '#8b5cf6',
    featuredExperiment: 'Automated Post Publisher & Batch Media Resizer'
  },
  {
    id: 'mobile',
    name: 'Mobile App Development',
    category: 'engineering',
    status: 'Building with',
    tagline: "Apps that feel right on a phone",
    description: "I build cross-platform apps with React Native that feel native on whatever phone you've got.",
    philosophicalNote: "Most people live on their phone. A laggy tap or a confusing screen is felt by thousands, so it matters.",
    toolsAndConcepts: ['React Native', 'Expo', 'Mobile Navigation', 'Offline State', 'Native Components'],
    connections: ['software', 'ui-ux'],
    colorAccent: '#06b6d4',
    featuredExperiment: 'Langwizz Mobile Client'
  },
  {
    id: 'creative',
    name: 'Visual & Media Arts',
    category: 'creative',
    status: 'Used in projects',
    tagline: "Ten years of just messing with images and video",
    description: "I started with photo editing and video way before code — over 200 edits back in 2017, and video since 2019. That's where my eye for layout comes from.",
    philosophicalNote: "Knowing how light and pacing work makes you a better engineer, not just a prettier one.",
    toolsAndConcepts: ['Photoshop', 'Color Grading', 'Premiere Pro / DaVinci', 'Motion Graphics', 'Visual Composition'],
    connections: ['content', 'ui-ux', 'video'],
    colorAccent: '#f97316',
    featuredExperiment: 'Brand identities & visual media archives'
  },
  {
    id: 'writing',
    name: 'Writing & Synthesis',
    category: 'meta',
    status: 'Exploring',
    tagline: "Turning messy ideas into clear writing",
    description: "I write things down — decisions, research, half-formed ideas — because writing is how I figure out what I actually think.",
    philosophicalNote: "If the writing is muddy, the thinking probably is too.",
    toolsAndConcepts: ['Technical Documentation', 'Mental Model Synthesis', 'Manifestos', 'Scriptwriting'],
    connections: ['content', 'research'],
    colorAccent: '#a855f7',
    featuredExperiment: 'Manifestos & Research Manuscripts'
  },
  {
    id: 'business',
    name: 'Entrepreneurship & E-commerce',
    category: 'meta',
    status: 'Used in projects',
    tagline: "Actually selling things to real people",
    description: "I've built and run a few online stores, which is the fastest way to learn that 'someone might want this' is not the same as 'someone will pay.'",
    philosophicalNote: "A product doesn't really exist until a stranger pays for it or complains about it.",
    toolsAndConcepts: ['Product Validation', 'Storefront Architecture', 'Customer Feedback Loops', 'Digital Commerce'],
    connections: ['automation', 'software', 'marketing'],
    colorAccent: '#14b8a6',
    featuredExperiment: 'Etsy Store (balugacreations) & Niche Storefronts'
  }
];

export const FEATURED_LANGWIZZ: FeaturedProject = {
  id: 'langwizz',
  title: 'Langwizz',
  subtitle: 'A unified social ecosystem for interactive language mastery',
  timeframe: '1.5+ Years of Dedicated Iterative Development',
  statusTag: 'Flagship Engineering Chapter',
  concept: 'Bridging the chasm between dry textbook language exercises and the vibrant unpredictability of real human conversations.',
  theProblem: 'Traditional language platforms isolate the learner in repetitive multiple-choice loops. When users encounter native speakers in the real world, they freeze because they never developed real-time conversational confidence or spontaneous recall.',
  theExperiment: 'Can a single cohesive application synthesize structured pedagogic mechanics (grammar modules, curated vocabulary, gamified quiz ladders) with real-time human connection (group chatrooms, randomized instant matchmaking, and 1-on-1 language exchanges)?',
  keyFeatures: [
    {
      title: 'Real-Time Global Community',
      description: 'Connected real learners worldwide with instant presence detection, localized language rooms, and cultural exchange boards.',
      iconName: 'Users'
    },
    {
      title: 'Randomized Conversational Matchmaking',
      description: 'A low-friction match engine pairing learners of complementary skill levels for impromptu live dialogue practice.',
      iconName: 'Shuffle'
    },
    {
      title: 'Modular Chat Architecture',
      description: 'Engineered layered communication channels: synchronized group discussions, persistent 1-on-1 direct messaging, and structured topic rooms.',
      iconName: 'MessageSquare'
    },
    {
      title: 'Gamified Grammar & Vocabulary Engine',
      description: 'Adaptive quiz ladders and interactive mini-games that reinforce linguistic patterns before students enter live chat.',
      iconName: 'Sparkles'
    }
  ],
  techStack: ['React', 'React Native', 'Node.js', 'Express', 'MongoDB', 'Socket/Real-time Protocols', 'Tailwind CSS', 'Expo'],
  architectureOverview: 'Architected with a decoupled frontend serving both web and mobile clients, backed by a scalable Node.js microservice architecture with real-time bidirectional message brokers and structured document persistence.',
  whatChandanLearned: [
    'Building for 1.5+ years taught me how to manage long-horizon technical debt and refactor early architectural assumptions without breaking existing features.',
    'Real-time communication requires resilient client-side state reconciliation when network connections drop or switch.',
    'UI design in social apps must actively reduce social anxiety — matchmaking interfaces must feel welcoming, safe, and intuitive.',
    'A product is never truly finished; real users will always discover edge cases that no whiteboard diagram anticipated.'
  ],
  liveStatusNote: 'Built with over 18 months of intensive hands-on architecture, testing, and continuous iterations.'
};

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: 'wp-auto-publisher',
    title: 'Automated Content Syndication Engine',
    category: 'Automation',
    year: '2023',
    description: 'Custom WordPress automation plugin designed to programmatically fetch, format, validate, and publish scheduled technical posts with zero manual dashboard intervention.',
    tags: ['WordPress', 'PHP', 'APIs', 'Automation', 'Cron'],
    outcome: 'Eliminated hours of repetitive manual data entry across multi-site networks.',
    highlight: true
  },
  {
    id: 'video-subtitle-generator',
    title: 'AI Video Subtitle & Timestamp Engine',
    category: 'AI & Tools',
    year: '2024',
    description: 'Speech-to-text pipeline integrating speech recognition models to transcribe raw video files, generate synced SRT/VTT captions, and optimize subtitle readability.',
    tags: ['Python', 'Speech AI', 'Video Processing', 'Automation'],
    outcome: 'Accelerated content production turnaround for creator workflows.',
    highlight: true
  },
  {
    id: 'midjourney-prompt-optimizer',
    title: 'Midjourney Algorithmic Prompt Studio',
    category: 'AI & Tools',
    year: '2023',
    description: 'Interactive prompt structuring tool that dynamically blends artistic styles, camera optics, lighting parameters, and aspect ratio flags into optimized generative prompts.',
    tags: ['Generative AI', 'JavaScript', 'UI Engineering', 'Prompt Design'],
    outcome: 'Enabled reproducible, high-fidelity prompt generation for designers and creators.',
    highlight: true
  },
  {
    id: 'heysup-frontend',
    title: 'HeySup Conversational Interface',
    category: 'Web & UI',
    year: '2024',
    description: 'Exploratory high-fidelity frontend prototype exploring fluid chat typography, message stream choreography, and optimistic UI updates.',
    tags: ['React', 'Tailwind CSS', 'Figma', 'Interaction Design'],
    outcome: 'Deep dive into micro-interactions and smooth message bubble animations.',
    highlight: false
  },
  {
    id: 'focushub-ui',
    title: 'FocusHub Productivity Workspace',
    category: 'Web & UI',
    year: '2024',
    description: 'Minimalist desktop dashboard prototype centering distraction-free timer mechanisms, ambient audio triggers, and spatial task staging.',
    tags: ['UI/UX', 'Figma', 'React', 'Productivity'],
    outcome: 'Refined understanding of cognitive load reduction in personal workspace tools.',
    highlight: false
  },
  {
    id: 'batch-media-resizer',
    title: 'High-Throughput Batch Media Processor',
    category: 'Utility',
    year: '2023',
    description: 'Desktop batch utility for lossless batch image optimization, metadata sanitization, and programmatic algorithmic renaming across thousands of image assets.',
    tags: ['Python', 'Image Processing', 'CLI Utility', 'Batching'],
    outcome: 'Handled thousands of creative assets across e-commerce product catalogs.',
    highlight: false
  },
  {
    id: 'youtube-stream-extractor',
    title: 'Stream Extraction & Media Analysis Tool',
    category: 'Video & Media',
    year: '2023',
    description: 'Lightweight media analyzer allowing extraction of audio layers, resolution metrics, and metadata payloads for analytical video research.',
    tags: ['Python', 'Video Tech', 'Media Parsing'],
    outcome: 'Explored low-level media container structures and stream chunking.',
    highlight: false
  },
  {
    id: 'niche-ecommerce-deployments',
    title: 'Direct-to-Consumer Storefront Experiments',
    category: 'Web & UI',
    year: '2023',
    description: 'Series of focused storefronts (leytrends.com, quickmeals.shop, buyingprompts.com, and balugacreations Etsy) exploring conversion architecture, merchandising, and checkout ergonomics.',
    tags: ['E-commerce', 'Full-Stack', 'UI Design', 'Payment Flow'],
    outcome: 'Practical real-world experience in digital product fulfillment and customer UX.',
    highlight: false
  }
];

export const RESEARCH_PAPER: ResearchPaperData = {
  title: 'Comparative Analysis of Lightweight CNN Architectures for Real-Time Concrete Crack Detection in Low-Resource Environments',
  subtitle: 'National Conference Presentation & Best Paper Award Winner',
  award: '🏆 Best Paper Award — National Conference',
  category: 'Edge Computer Vision & Structural Health Monitoring',
  abstract: 'Structural health monitoring demands automated, real-time defect identification. However, deploying multi-million-parameter deep convolutional networks on edge drones or embedded microcontrollers faces strict latency, thermal, and memory bottlenecks. This research conducted an empirical comparative evaluation of state-of-the-art lightweight CNN topologies to establish optimal Pareto frontiers between detection accuracy (Precision, Recall, F1-Score) and inference throughput on constrained computational substrates.',
  coreMotivation: 'Building consumer apps taught me the "how" of software. Conducting formal empirical research forced me into the "why" — measuring the fundamental trade-offs between floating-point operations, memory bandwidth, and perceptual accuracy under harsh physical constraints.',
  architecturesAnalyzed: [
    {
      name: 'MobileNet Topologies',
      role: 'Depthwise Separable Convolutions',
      efficiencyFocus: 'Drastic parameter reduction while maintaining spatial receptive field.'
    },
    {
      name: 'ShuffleNet Variants',
      role: 'Channel Shuffle & Grouped Operations',
      efficiencyFocus: 'Optimizing memory access cost (MAC) and computation bottlenecks on low-power chips.'
    },
    {
      name: 'SqueezeNet / Custom Baselines',
      role: 'Fire Module Architecture',
      efficiencyFocus: 'Extremely compact model footprints suitable for microcontroller flash budgets.'
    }
  ],
  keyInsights: [
    'Accuracy on benchmark datasets does not translate directly to real-world embedded performance; memory access latency often dominates FLOP calculations.',
    'Quantization and lightweight architectural choice allow edge inspection devices to detect micro-cracks in concrete structures with minimal frame drops.',
    'Systematic experimental rigor requires controlled testing across lighting variations, surface textures, and camera angles.'
  ],
  significance: 'Demonstrated that Chandan’s curiosity naturally extends from product engineering into rigorous academic inquiry and algorithmic evaluation.'
};

export const KNOWLEDGE_INPUTS: KnowledgeInputMetric[] = [
  {
    category: 'Audiobooks',
    count: '100+',
    label: 'Deep Listening Hours',
    description: 'Immersive deep dives into technology history, biographies of great inventors, philosophy, cognitive psychology, and economics.',
    iconName: 'Headphones',
    sampleTopics: ['Biographies of Polymaths', 'Cognitive Psychology', 'Systems Thinking', 'Philosophy of Mind']
  },
  {
    category: 'Physical Books',
    count: '40+',
    label: 'Hardcover & Paperbacks',
    description: 'Foundational texts read with deliberate margin notes, highlighting, and structural breakdowns.',
    iconName: 'BookOpen',
    sampleTopics: ['Computer Science Fundamentals', 'Product Strategy', 'Design Principles', 'Human Behavior']
  },
  {
    category: 'Book Summaries & Digests',
    count: '100+',
    label: 'Synthesized Mental Models',
    description: 'High-density synthesis of cross-disciplinary concepts to map unfamiliar domains quickly.',
    iconName: 'Layers',
    sampleTopics: ['Business Models', 'Decision Frameworks', 'Creativity Mechanics', 'Productivity Paradigms']
  },
  {
    category: 'Technical YouTube Breakdowns',
    count: '2,000+',
    label: 'Curated Educational Streams',
    description: 'Engineering post-mortems, conference lectures, AI paper breakdowns, design critiques, and hardware teardowns.',
    iconName: 'PlaySquare',
    sampleTopics: ['Frontier AI Architectures', 'Low-Level System Design', 'Frontend Craft', 'Cinematography']
  },
  {
    category: 'Technical Articles & Papers',
    count: '500+',
    label: 'Deep Research Reads',
    description: 'Reading whitepapers, engineering engineering blogs (Netflix, Cloudflare, Meta), and algorithmic retrospectives.',
    iconName: 'FileText',
    sampleTopics: ['Distributed Systems', 'Transformer Mechanics', 'CSS/Rendering Internals', 'Database Engines']
  },
  {
    category: 'Official Docs & RFCs',
    count: '200+',
    label: 'Primary Sources',
    description: 'Skipping superficial tutorials to read the actual specification, API documentation, and runtime standards directly.',
    iconName: 'Cpu',
    sampleTopics: ['MDN Standards', 'React / Node Internals', 'PyTorch Documentation', 'Tailwind / Vite Specs']
  },
  {
    category: 'Curated Cinema & Storytelling',
    count: '300+',
    label: 'Visual & Narrative Studies',
    description: 'Analyzing pacing, visual framing, color grading, and psychological resonance across cinema and episodic series.',
    iconName: 'Film',
    sampleTopics: ['Cinematic Lighting', 'Narrative Arc Construction', 'Visual Atmosphere', 'Directing Vision']
  }
];

export const TIMELINE_DATA: TimelineMilestone[] = [
  {
    year: '2017',
    phaseTitle: 'The Visual Awakening',
    headline: '200+ Photo Editing Works & Visual Composition',
    description: 'Began exploring digital creativity through intensive image manipulation, layer compositing, color grading, and digital illustration. This trained an instinctive eye for spatial balance, lighting, and pixel-level precision.',
    areas: ['Photo Editing', 'Composition', 'Color Theory'],
    items: ['200+ individual photo editing works', 'Mastery of raster manipulation tools', 'Foundations of visual contrast and typography']
  },
  {
    year: '2019',
    phaseTitle: 'Motion & Storytelling',
    headline: 'Video Editing & YouTube Journey with "Er ChanTech"',
    description: 'Transitioned from static images into temporal storytelling. Launched the "Er ChanTech" YouTube channel to explain technology concepts, learning video pacing, audio engineering, and audience engagement.',
    areas: ['Video Editing', 'Content Creation', 'Er ChanTech', 'Motion'],
    items: ['Launched Er ChanTech channel', 'Explored non-linear video editing', 'Learned visual audio synchronization and scripting']
  },
  {
    year: '2020',
    phaseTitle: 'The Code Gateway & Identity',
    headline: 'Python, KRC Pictures, KRC Vines & Brand Identity',
    description: 'Wrote first lines of Python code, opening the door to algorithmic thinking. Concurrently founded creative media handles (KRC Pictures, KRC Vines) and designed digital brand identities.',
    areas: ['Python', 'KRC Pictures', 'Brand Design', 'Scripting'],
    items: ['First Python automation scripts', 'Logo design & branding projects', 'Creative visual identity systems']
  },
  {
    year: '2021',
    phaseTitle: 'The First Web Deployment',
    headline: 'krcpictures.com & Digital Infrastructure',
    description: 'Launched first public web destination (krcpictures.com). Gained hands-on exposure to DNS, domain routing, web hosting environments, and web presentation.',
    areas: ['Web Hosting', 'Domains', 'krcpictures.com', 'Web Basics'],
    items: ['Deployment of krcpictures.com', 'DNS management and hosting configuration', 'Understanding web assets optimization']
  },
  {
    year: '2022',
    phaseTitle: 'Backend Scripting & Digital Assets',
    headline: 'PHP Development & lightroompreset.site',
    description: 'Explored server-side scripting in PHP and built lightroompreset.site to distribute creative assets. Learned how dynamic servers handle incoming requests and deliver digital assets.',
    areas: ['PHP', 'Server-Side Scripting', 'lightroompreset.site', 'Asset Distribution'],
    items: ['Engineered dynamic PHP scripts', 'Built and launched lightroompreset.site', 'Digital asset packaging and delivery flows']
  },
  {
    year: '2023',
    phaseTitle: 'The Great Acceleration',
    headline: 'Serious Coding, E-commerce, Automation & AI Tools',
    description: 'Marked the pivot to serious, daily software engineering. Built end-to-end commerce systems, automation scripts, and custom AI tooling across multiple live platforms.',
    areas: ['Serious Coding', 'E-commerce', 'Automation', 'AI Tools', 'balugacreations'],
    items: [
      'Started coding seriously on daily basis',
      'Launched leytrends.com, quickmeals.shop, buyingprompts.com',
      'Built automated WordPress publishing plugins',
      'Etsy store as balugacreations',
      'Created Midjourney prompt generator & image processing tools'
    ]
  },
  {
    year: '2024',
    phaseTitle: 'Modern Full-Stack Mastery & Langwizz',
    headline: 'React, Node, Next.js, React Native & 1.5+ Years on Langwizz',
    description: 'Mastered modern full-stack development. Invested over 1.5 years into architecting and refining Langwizz. Delivered research paper earning Best Paper Award. Built HeySup, FocusHub UI, and video caption engines.',
    areas: ['React / Next.js', 'React Native', 'Langwizz', 'Research Paper', 'HeySup UI'],
    items: [
      '1.5+ years of intense development on Langwizz',
      'Best Paper Award for Concrete Crack Detection Research',
      'Full-stack mastery: React, Node.js, Express, MongoDB, Tailwind, Expo',
      'FocusHub UI & HeySup conversational interfaces',
      'AI Video subtitle generator tool'
    ]
  },
  {
    year: 'Present',
    phaseTitle: 'The Polymath Frontier',
    headline: 'B.Tech CSE-AI (4th Sem), @aiwithaersews & Exploring Beyond',
    description: 'Pursuing B.Tech CSE-AI while continuously building, sharing breakthroughs on YouTube (@aiwithaersews), researching autonomous agents, and refusing to fit into any narrow single box.',
    areas: ['B.Tech CSE-AI', '@aiwithaersews', 'AI Agents', 'Open Horizons'],
    items: [
      'Currently in 4th semester B.Tech CSE-AI',
      'Running @aiwithaersews exploring latest AI models and tools',
      'Investigating agentic workflows and multimodal architectures',
      'Living the manifesto: I explore everything.'
    ],
    isActiveNow: true
  }
];

export const THINKING_STEPS: ThinkingStep[] = [
  {
    step: 1,
    name: 'Observe',
    subhead: 'Immersion without judgment',
    description: 'Before writing a single line of code or drawing a wireframe, study how users actually struggle in their natural environment. Notice the unspoken friction points.',
    quoteOrExample: '“Most people jump straight into building what was requested. I pause to watch how the system actually behaves.”'
  },
  {
    step: 2,
    name: 'Understand',
    subhead: 'Deconstruct underlying mechanics',
    description: 'Map out the full ecosystem: incentives, constraints, user psychology, hardware limitations, and data pathways.',
    quoteOrExample: '“A problem cannot be solved at the same layer of abstraction where it was created.”'
  },
  {
    step: 3,
    name: 'Question',
    subhead: 'Interrogate foundational assumptions',
    description: 'Challenge the premise. Is the requested feature solving a genuine obstacle or merely treating a superficial symptom?',
    quoteOrExample: '“Why does this problem exist in the first place? What happens if we eliminate the entire step?”'
  },
  {
    step: 4,
    name: 'Find the Core Problem',
    subhead: 'Isolate the irreducible root cause',
    description: 'Strip away peripheral noise until the single underlying constraint or cognitive friction is exposed with absolute clarity.',
    quoteOrExample: '“With Langwizz, the real problem wasn’t teaching grammar; it was overcoming the crippling fear of real-time speech.”'
  },
  {
    step: 5,
    name: 'Explore Possibilities',
    subhead: 'Cross-pollinate unexpected disciplines',
    description: 'Draw insights from unrelated domains — borrowing principles from gaming for education, or cinematography for UI pacing.',
    quoteOrExample: '“Polymathic thinking shines here: a video editor’s sense of rhythm makes micro-interactions feel alive.”'
  },
  {
    step: 6,
    name: 'Build & Iterate',
    subhead: 'Executable execution with ethical restraint',
    description: 'Ship functional prototypes, test against real humans, measure the feedback loop, and refine relentlessly — while adhering strictly to humane ethics.',
    quoteOrExample: '“I do not build technologies that manipulate or exploit human vulnerability. Creation must elevate human potential.”'
  }
];

export const CURRENTLY_EXPLORING: CurrentlyExploringTopic[] = [
  {
    domain: 'Autonomous AI Agents',
    focus: 'Multi-agent orchestration, reflective loops, tool-calling frameworks, and self-correcting execution pipelines.',
    curiosityQuestion: 'How can small, specialized agent teams collaborate asynchronously to solve non-linear engineering tasks without compounding hallucination?',
    stage: 'Active Prototype'
  },
  {
    domain: 'Edge Multimodal Intelligence',
    focus: 'On-device vision-language models running under extreme thermal and battery constraints.',
    curiosityQuestion: 'Where is the optimal quantization threshold for multimodal reasoning on micro-embedded hardware?',
    stage: 'Deep Ingestion'
  },
  {
    domain: 'Spatial & Conversational UX',
    focus: 'Designing user interfaces that dissolve the boundary between natural language queries and deterministic visual controls.',
    curiosityQuestion: 'Can an interface dynamically morph its layout in real-time based on the user’s cognitive intent?',
    stage: 'Architecting'
  },
  {
    domain: 'Algorithmic Content Synthesis',
    focus: 'Creating educational media frameworks that turn dense research manuscripts into visually intuitive interactive explainers.',
    curiosityQuestion: 'How do we communicate the deepest mathematical abstractions through engaging audiovisual narrative?',
    stage: 'Active Prototype'
  }
];
