import { CVSection } from './cv.model';

export type { CVSection } from './cv.model';

export const CV_DATA: CVSection[] = [
  {
    id: 'about',
    title: 'DAVID ALVARADO',
    label: 'KNOW ME',
    type: 'about',
    position: [0, 2, 0],
    content: {
      avatar: 'assets/images/DavidAboutMe.jpg',
      role: 'AI Software Engineer & Full-Stack Developer',
      location: 'Quito, Ecuador',
      bio: [
        "I'm a Systems Engineer who enjoys turning complex challenges into practical, user-friendly software and intelligent systems. My experience in full-stack development, software architecture, and technical leadership has taught me to balance engineering quality, user experience, and business goals.",
        "I'm particularly interested in the intersection of software engineering and artificial intelligence—building multi-LLM workflows, enterprise RAG systems, and agentic solutions that extend human capabilities and solve real-world problems through thoughtful system design.",
        "Beyond technology, my background in vocal performance and coaching—alongside my YouTube cover channel—has strengthened my communication skills and reinforced my belief that great results come from collaboration, curiosity, and continuous learning."
      ],
      socials: {
        youtube: 'https://www.youtube.com/@D4veCovers',
        linkedin: 'https://www.linkedin.com/in/david-alvarado-dev/',
        github: 'https://github.com/DavidAlvaradoEspe',
        email: 'frealvaradoc@gmail.com'
      },
      softSkills: ['System Design', 'Technical Leadership', 'Clear Communication', 'Continuous Learning']
    }
  },
  {
    id: 'experience',
    title: 'CAREER LOG',
    label: 'CAREER',
    type: 'experience',
    position: [-4, 0, 2],
    content: [
      {
        company: 'BairesDev',
        role: 'AI Software Engineer',
        period: 'Feb 2026 - Present',
        desc: 'Building enterprise AI platforms within the CTO Office for business process automation and organizational knowledge discovery.',
        highlights: [
          'Contribute to enterprise AI platforms within the CTO Office, supporting business process automation and organizational knowledge discovery.',
          'Develop multi-LLM workflows supporting composable prompt structures, dynamic context management, and configurable model selection.',
          'Engineer application-layer solutions for enterprise RAG systems, enabling multimodal interactions and intelligent knowledge retrieval.',
          'Integrate LLM-powered services through REST APIs and Server-Sent Events (SSE), enabling real-time streaming and asynchronous AI workflows.',
          'Modernize application architecture through framework migrations and strategic refactoring, improving modularity, scalability, and maintainability.'
        ]
      },
      {
        company: 'GoData',
        role: 'Full Stack Developer',
        period: 'Oct 2024 - Jan 2026',
        desc: 'Delivered full-stack banking platforms, Hexagonal Architecture migrations, and internal AI agents.',
        highlights: [
          'Led cross-functional delivery, coordinating development teams and banking stakeholders through requirements elicitation, architectural reviews, and client negotiations.',
          'Developed full-stack banking solutions using Angular, Spring Boot, and SQL Server, integrating Microsoft Entra ID, SAML, JWT, and RBAC.',
          'Migrated a Java Spring Boot application from MVC to Hexagonal Architecture, applying SOLID principles and dependency inversion.',
          'Developed asynchronous backend services and REST APIs using Python, FastAPI, Pydantic, and SQLAlchemy.',
          'Implemented internal AI agents using LangGraph, integrating tool calling and enterprise APIs to automate business workflows.'
        ]
      },
      {
        company: 'StickerStoke S.A.S',
        role: 'Full Stack Developer',
        period: 'Jun 2020 - Aug 2024',
        desc: 'Architected a real-time 2D/3D vehicle customization platform and scalable e-commerce ecosystem.',
        highlights: [
          'Designed a real-time 2D/3D customization platform, contributing to system architecture and a patent-pending algorithm.',
          'Developed full-stack e-commerce features and payment integrations, contributing to API and database design with Angular, NestJS, PostgreSQL, and MongoDB.',
          'Developed Python automation scripts and internal tools, streamlining 3D asset processing and product configuration while reducing operational costs and manual effort.',
          'Improved system reliability through optimistic locking, idempotency, caching, asynchronous processing, and background jobs.',
          'Optimized rendering performance, memory consumption, Core Web Vitals, and API response times.'
        ]
      }
    ]
  },
  {
    id: 'projects',
    title: 'MY FEATURED PROJECTS',
    label: 'PROJECTS',
    type: 'projects',
    position: [0, -3, 3],
    content: [
      {
        name: 'Dispatch (Noti API)',
        category: 'Own Product',
        description: 'Full-stack notification workspace for sending and tracking Email, SMS, and Push notifications. Powered by a production FastAPI + Python backend with Clean Architecture, async SQLAlchemy, PostgreSQL (AWS RDS), Alembic, Argon2id/JWT auth, advisory-lock quotas, Amazon SES, Docker, and zero-SSH AWS CodePipeline CI/CD.',
        image: 'assets/images/projects/dispatch.jpg',
        stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'AWS (EC2/RDS/SES)', 'Docker', 'CodePipeline', 'Angular'],
        link: 'https://mysitepage.me/',
        repo: 'https://github.com/DavidAlvaradoEspe/noti-api'
      },
      {
        name: 'My Useless Degree',
        category: 'Own Product',
        description: "Built a satirical verifiable diploma and certification platform ('Academy of Questionable Achievements') featuring an academic catalog, gift mode, online diploma verification, community certification proposals, and user records.",
        image: 'assets/images/projects/myuselessdegree.jpg',
        stack: ['Angular', 'TypeScript', 'Cloudflare Pages', 'Cloudflare Workers'],
        link: 'https://myuselessdegree.com/'
      },
      {
        name: 'Remates Sin Amarres',
        category: 'Own Product',
        description: 'Real estate and property auction marketplace in Ecuador for buying, renting, and listing homes and land. Features guided property publishing, identity verification, moderation workflows, direct listings, and transparent auction rules.',
        image: 'assets/images/projects/sinamarres.jpg',
        stack: ['Angular', 'Taiga UI', 'TypeScript', 'Cloudflare Pages'],
        link: 'https://sinamarres.com/'
      },
      {
        name: 'SiteBio',
        category: 'Own Product',
        description: 'Created and launched my own SaaS product (formerly ChatPage): a fast, conversion-focused bio page builder for WhatsApp, Instagram, and TikTok that helps businesses, creators, and personal brands in LATAM turn visits into conversations, leads, and sales.',
        image: 'assets/images/projects/sitebio.jpg',
        stack: ['Angular', 'Tailwind CSS', 'RxJS', 'Hono', 'Cloudflare Workers', 'Turnstile'],
        link: 'https://sitebio.me/'
      },
      {
        name: 'SoundContent360',
        category: 'Primary Product Development',
        description: 'End-to-end portfolio for sound engineer David Juarez. Features an object-based binaural audio experience (custom Binaural UI, per-object controls, EQ, js-ambisonics with custom HRTFs), plus full SEO setup and a Turnstile-protected contact form powered by a Cloudflare Worker + Resend.',
        image: 'assets/images/projects/soundContentHero.jpg',
        stack: ['React', 'TypeScript', 'Vite', 'Web Audio', 'Cloudflare Worker', 'Turnstile', 'Resend'],
        link: 'https://soundcontent360.com/'
      },
      {
        name: 'FASE ZERO Music',
        category: 'Client Website',
        description: 'Music production and professional audio studio website showcasing recording, mixing, mastering, and custom beat services with an interactive results showcase, SEO optimization, and a Cloudflare Turnstile-protected project inquiry flow.',
        image: 'assets/images/projects/fasezero.jpg',
        stack: ['React', 'TypeScript', 'Vite', 'Cloudflare Pages', 'Turnstile'],
        link: 'https://fasezeromusic.com/'
      },
      {
        name: 'ROTTU Systems',
        category: 'Corporate Website',
        description: 'Built a conversion-focused site for a software studio that showcases custom software, mobile app, web development, UX/UI, and cloud services for companies looking to optimize processes and accelerate digital growth.',
        image: 'assets/images/projects/rottu.jpg',
        stack: ['React', 'Vite', 'React Router', 'Tailwind CSS'],
        link: 'https://www.rottusystems.com/'
      },
      {
        name: '3DCAL',
        category: 'Core Product Development',
        description: 'Developed the main product functionalities, including a complete e-commerce ecosystem, administration site, and a real-time 3D vehicle configurator and editor.',
        image: 'assets/images/projects/3dcalHero.jpg',
        stack: ['Angular', 'Babylon.js', 'NestJS', 'Docker', 'AWS', 'D3.js', 'Electron.js', 'Astro'],
        link: 'https://3dcal.com/'
      },
      {
        name: 'AMPDC',
        category: 'Volunteer Work',
        description: 'Volunteered for UN to maintain the site, updated sections/color palettes, and integrated payments. Implemented analytics (Clarity, GA, FB Pixel) and published articles.',
        image: 'assets/images/projects/AMPDCHero.jpg',
        stack: ['WordPress', 'Analytics', 'Plugins'],
        link: 'https://psicologiaydesarrollocomunitario.com/'
      },
      {
        name: 'PBYA',
        category: 'Web Solutions',
        description: 'Solved critical hosting migration issues, diagnosed and repaired code errors with deep refactoring, and developed a new custom module for the industrial sector.',
        image: 'assets/images/projects/PBYAHero.jpg',
        stack: ['Headless WP', 'Gatsby', 'React'],
        link: 'https://pbya.com/'
      }
    ]
  },
  {
    id: 'skills',
    title: 'TECH SKILLS',
    label: 'SKILLS',
    type: 'skills',
    position: [4, 0, 2],
    content: {
      core: [
        { name: 'Python & FastAPI', level: 96 },
        { name: 'Node.js, NestJS & Spring Boot', level: 95 },
        { name: 'AWS, Cloudflare & Azure', level: 95 },
        { name: 'AI / LangChain & LangGraph', level: 92 },
        { name: 'Angular & TypeScript', level: 96 },
        { name: 'Babylon.js & 3D Web', level: 92 },
        { name: 'React', level: 82 }
      ],
      languages: [
        'Python', 'TypeScript', 'SQL', 'Java', 'C#', 'JavaScript', 'PHP', 'HTML/CSS'
      ],
      frameworks: [
        'FastAPI', 'NestJS', 'Spring Boot', 'Hono', 'LangChain', 'LangGraph', 'RAG & Multi-LLM', 'Angular', 'React', 'Babylon.js', 'Three.js', 'Taiga UI', 'Tailwind CSS', 'Astro'
      ],
      data: [
        'PostgreSQL', 'SQL Server', 'MongoDB', 'SQLAlchemy', 'Pydantic', 'MySQL', 'SQLite'
      ],
      tooling: [
        'REST APIs', 'Server-Sent Events (SSE)', 'Microsoft Entra ID / SAML', 'JWT & RBAC', 'GitHub', 'Postman', 'Jira', 'Figma'
      ],
      devops: [
        'AWS', 'Cloudflare Workers / Pages', 'Azure', 'Docker', 'GitHub Actions', 'Git Flow'
      ]
    }
  }
];
