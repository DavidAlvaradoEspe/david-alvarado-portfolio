import { CVSection } from './cv.model';

export const CV_DATA_ES: CVSection[] = [
  {
    id: 'about',
    title: 'DAVID ALVARADO',
    label: 'CONÓCEME',
    type: 'about',
    position: [0, 2, 0],
    content: {
      avatar: 'assets/images/DavidAboutMe.jpg',
      role: 'Ingeniero de Software IA & Desarrollador Full-Stack',
      location: 'Quito, Ecuador',
      bio: [
        'Soy Ingeniero en Sistemas apasionado por transformar desafíos complejos en software práctico, intuitivo y sistemas inteligentes. Mi experiencia en desarrollo full-stack, arquitectura de software y liderazgo técnico me ha enseñado a equilibrar la calidad de ingeniería, la experiencia de usuario y los objetivos de negocio.',
        'Me enfoco especialmente en la intersección entre la ingeniería de software y la inteligencia artificial: diseñando workflows multi-LLM, sistemas RAG empresariales y soluciones agénticas que potencian las capacidades humanas y resuelven problemas reales mediante un diseño de sistemas sólido.',
        'Más allá de la tecnología, mi trayectoria en interpretación y entrenamiento vocal —junto con mi canal de covers en YouTube— ha fortalecido mi comunicación y reafirmado mi convicción de que los grandes resultados nacen de la colaboración, la curiosidad y el aprendizaje continuo.'
      ],
      socials: {
        youtube: 'https://www.youtube.com/@D4veCovers',
        linkedin: 'https://www.linkedin.com/in/david-alvarado-dev/',
        github: 'https://github.com/DavidAlvaradoEspe',
        email: 'frealvaradoc@gmail.com'
      },
      softSkills: ['Diseño de Sistemas', 'Liderazgo Técnico', 'Comunicación Clara', 'Aprendizaje Continuo']
    }
  },
  {
    id: 'experience',
    title: 'EXPERIENCIA PROFESIONAL',
    label: 'EXPERIENCIA',
    type: 'experience',
    position: [-4, 0, 2],
    content: [
      {
        company: 'BairesDev',
        role: 'Ingeniero de Software IA',
        period: 'Feb 2026 - Presente',
        desc: 'Desarrollo de plataformas empresariales de IA en la Oficina del CTO para automatización de procesos y descubrimiento de conocimiento organizacional.',
        highlights: [
          'Contribuyo a plataformas empresariales de IA dentro de la Oficina del CTO, impulsando la automatización de procesos de negocio y el descubrimiento de conocimiento organizacional.',
          'Desarrollo workflows multi-LLM con estructuras de prompts componibles, gestión dinámica de contexto y selección configurable de modelos.',
          'Diseño soluciones en capa de aplicación para sistemas RAG empresariales, habilitando interacciones multimodales y recuperación inteligente de conocimiento.',
          'Integro servicios potenciados por LLMs mediante APIs REST y Server-Sent Events (SSE), habilitando streaming en tiempo real y flujos asíncronos de IA.',
          'Modernizo la arquitectura de aplicaciones mediante migraciones de frameworks y refactorizaciones estratégicas, mejorando modularidad, escalabilidad y mantenibilidad.'
        ]
      },
      {
        company: 'GoData',
        role: 'Desarrollador Full Stack',
        period: 'Oct 2024 - Ene 2026',
        desc: 'Entrega de plataformas bancarias full-stack, migraciones a Arquitectura Hexagonal y agentes internos de IA.',
        highlights: [
          'Lideré entregas multidisciplinarias, coordinando equipos de desarrollo y stakeholders bancarios en levantamiento de requisitos, revisiones de arquitectura y negociaciones con clientes.',
          'Desarrollé soluciones bancarias full-stack con Angular, Spring Boot y SQL Server, integrando Microsoft Entra ID, SAML, JWT y RBAC.',
          'Migré una aplicación Java Spring Boot de arquitectura MVC a Arquitectura Hexagonal, aplicando principios SOLID e inversión de dependencias.',
          'Desarrollé servicios backend asíncronos y APIs REST con Python, FastAPI, Pydantic y SQLAlchemy.',
          'Implementé agentes internos de IA con LangGraph, integrando tool calling y APIs empresariales para automatizar flujos de trabajo.'
        ]
      },
      {
        company: 'StickerStoke S.A.S',
        role: 'Desarrollador Full Stack',
        period: 'Jun 2020 - Ago 2024',
        desc: 'Arquitectura de una plataforma de personalización de vehículos 2D/3D en tiempo real y un ecosistema e-commerce escalable.',
        highlights: [
          'Diseñé una plataforma de personalización 2D/3D en tiempo real, contribuyendo a la arquitectura del sistema y a un algoritmo en proceso de patente.',
          'Desarrollé funcionalidades e-commerce full-stack e integraciones de pago, aportando al diseño de APIs y bases de datos con Angular, NestJS, PostgreSQL y MongoDB.',
          'Creé scripts de automatización en Python y herramientas internas para optimizar el procesamiento de assets 3D y la configuración de productos, reduciendo costos operativos y esfuerzo manual.',
          'Mejoré la confiabilidad del sistema mediante optimistic locking, idempotencia, caché, procesamiento asíncrono y trabajos en segundo plano.',
          'Optimicé el rendimiento de renderizado, consumo de memoria, Core Web Vitals y tiempos de respuesta de API.'
        ]
      }
    ]
  },
  {
    id: 'projects',
    title: 'MIS PROYECTOS DESTACADOS',
    label: 'PROYECTOS',
    type: 'projects',
    position: [0, -3, 3],
    content: [
      {
        name: 'Dispatch (Noti API)',
        category: 'Producto Propio',
        description: 'Plataforma full-stack de notificaciones para enviar y monitorear Email, SMS y Push. Impulsada por un backend en producción con FastAPI y Python bajo Clean Architecture, SQLAlchemy async, PostgreSQL (AWS RDS), Alembic, autenticación Argon2id/JWT, cuotas con advisory locks, Amazon SES, Docker y CI/CD en AWS CodePipeline sin SSH.',
        image: 'assets/images/projects/dispatch.jpg',
        stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'AWS (EC2/RDS/SES)', 'Docker', 'CodePipeline', 'Angular'],
        link: 'https://mysitepage.me/',
        repo: 'https://github.com/DavidAlvaradoEspe/noti-api'
      },
      {
        name: 'My Useless Degree',
        category: 'Producto Propio',
        description: "Creé una plataforma satírica de diplomas y certificaciones verificables ('Academia de logros cuestionables') con catálogo académico, modo regalo, validación de diplomas en línea, postulaciones de la comunidad y expedientes de usuario.",
        image: 'assets/images/projects/myuselessdegree.jpg',
        stack: ['Angular', 'TypeScript', 'Cloudflare Pages', 'Cloudflare Workers'],
        link: 'https://myuselessdegree.com/'
      },
      {
        name: 'Remates Sin Amarres',
        category: 'Producto Propio',
        description: 'Marketplace inmobiliario y de subastas en Ecuador para comprar, alquilar y publicar casas y terrenos. Incluye flujo guiado de publicación, verificación de identidad, moderación, anuncios directos y subastas con reglas claras.',
        image: 'assets/images/projects/sinamarres.jpg',
        stack: ['Angular', 'Taiga UI', 'TypeScript', 'Cloudflare Pages'],
        link: 'https://sinamarres.com/'
      },
      {
        name: 'SiteBio',
        category: 'Producto Propio',
        description: 'Creé y lancé mi propio producto SaaS (antes ChatPage): un creador de páginas profesionales enfocadas en convertir tráfico de WhatsApp, Instagram y TikTok en conversaciones, leads y ventas para negocios, creadores y marcas personales en LATAM.',
        image: 'assets/images/projects/sitebio.jpg',
        stack: ['Angular', 'Tailwind CSS', 'RxJS', 'Hono', 'Cloudflare Workers', 'Turnstile'],
        link: 'https://sitebio.me/'
      },
      {
        name: 'SoundContent360',
        category: 'Desarrollo de Producto Principal',
        description: 'Portfolio end-to-end para el ingeniero de sonido David Juarez. Incluye una experiencia de audio binaural basado en objetos (Binaural UI propio, control por objeto, EQ, js-ambisonics con HRTFs personalizados), SEO completo y formulario de contacto protegido con Turnstile y envío vía Cloudflare Worker + Resend.',
        image: 'assets/images/projects/soundContentHero.jpg',
        stack: ['React', 'TypeScript', 'Vite', 'Web Audio', 'Cloudflare Worker', 'Turnstile', 'Resend'],
        link: 'https://soundcontent360.com/'
      },
      {
        name: 'FASE ZERO Music',
        category: 'Sitio para Cliente',
        description: 'Sitio web para estudio de producción musical y audio profesional que presenta servicios de grabación, mezcla, masterización y beats personalizados con reproductor de resultados, optimización SEO y formulario de proyectos protegido con Cloudflare Turnstile.',
        image: 'assets/images/projects/fasezero.jpg',
        stack: ['React', 'TypeScript', 'Vite', 'Cloudflare Pages', 'Turnstile'],
        link: 'https://fasezeromusic.com/'
      },
      {
        name: 'ROTTU Systems',
        category: 'Sitio Corporativo',
        description: 'Desarrollé un sitio orientado a conversión para una software house que presenta servicios de software a medida, aplicaciones móviles, desarrollo web, UX/UI y nube para empresas que buscan optimizar procesos y acelerar su crecimiento digital.',
        image: 'assets/images/projects/rottu.jpg',
        stack: ['React', 'Vite', 'React Router', 'Tailwind CSS'],
        link: 'https://www.rottusystems.com/'
      },
      {
        name: '3DCAL',
        category: 'Desarrollo de Producto Principal',
        description: 'Desarrollé las funcionalidades principales del producto, incluyendo un ecosistema completo de e-commerce, sitio de administración y un configurador y editor de vehículos 3D en tiempo real.',
        image: 'assets/images/projects/3dcalHero.jpg',
        stack: ['Angular', 'Babylon.js', 'NestJS', 'Docker', 'AWS', 'D3.js', 'Electron.js', 'Astro'],
        link: 'https://3dcal.com/'
      },
      {
        name: 'AMPDC',
        category: 'Trabajo Voluntario',
        description: 'Fui voluntario de la ONU para mantenimiento del sitio, actualización de secciones/paletas de colores e integración de pagos. Implementación de analytics (Clarity, GA, FB Pixel) y publicación de artículos.',
        image: 'assets/images/projects/AMPDCHero.jpg',
        stack: ['WordPress', 'Analytics', 'Plugins'],
        link: 'https://psicologiaydesarrollocomunitario.com/'
      },
      {
        name: 'PBYA',
        category: 'Soluciones Web',
        description: 'Resolví problemas críticos de migración de hosting, diagnostiqué y reparé errores de código con refactoring profundo, y desarrollé un nuevo módulo personalizado para el sector industrial.',
        image: 'assets/images/projects/PBYAHero.jpg',
        stack: ['Headless WP', 'Gatsby', 'React'],
        link: 'https://pbya.com/'
      }
    ]
  },
  {
    id: 'skills',
    title: 'HABILIDADES TECNOLÓGICAS',
    label: 'HABILIDADES',
    type: 'skills',
    position: [4, 0, 2],
    content: {
      core: [
        { name: 'Python & FastAPI', level: 96 },
        { name: 'Node.js, NestJS & Spring Boot', level: 95 },
        { name: 'AWS, Cloudflare & Azure', level: 95 },
        { name: 'IA / LangChain & LangGraph', level: 92 },
        { name: 'Angular & TypeScript', level: 96 },
        { name: 'Babylon.js & Web 3D', level: 92 },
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
        'APIs REST', 'Server-Sent Events (SSE)', 'Microsoft Entra ID / SAML', 'JWT & RBAC', 'GitHub', 'Postman', 'Jira', 'Figma'
      ],
      devops: [
        'AWS', 'Cloudflare Workers / Pages', 'Azure', 'Docker', 'GitHub Actions', 'Git Flow'
      ]
    }
  }
];
