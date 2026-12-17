import type {
  NavLink,
  Badge,
  TimelineItem,
  Technology,
  Project,
  Experience,
  Education,
  Locale,
} from "@/types";

export const siteConfig = {
  name: "Ramiro Enzo Bogado León",
  title: "AI Engineer | MCP · RAG · SDD | Building APIs, AI Agents & Intelligent Systems",
  shortTitle: "AI Engineer — MCP, RAG & SDD",
  description:
    "AI Engineer building LLM applications end to end: hybrid-search RAG, function calling and human-in-the-loop actions, served with FastAPI and backed by REST APIs. Backend experience in Java/Spring Boot and Node.js/Express. Systems student at UNLa (GPA 8.20/10) with a Programmer Analyst degree and 6 years in emergency operations.",
  shortDescription:
    "AI Engineer building LLM applications end to end — hybrid-search RAG, function calling and human-in-the-loop actions, served with FastAPI and backed by REST APIs.",
  url: "https://ramirobogado-portfolio.vercel.app",
  email: "ramiro99bogado@gmail.com",
  github: "https://github.com/RamiroBogado",
  linkedin: "https://www.linkedin.com/in/ramirobogado/",
  whatsapp: "https://wa.me/5491139003592",
  cvUrl: "/cv.pdf",
};

export const navLinks: Record<Locale, NavLink[]> = {
  en: [
    { label: "About", href: "#about" },
    { label: "Tech Stack", href: "#tech-stack" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],
  es: [
    { label: "Sobre mí", href: "#about" },
    { label: "Tecnologías", href: "#tech-stack" },
    { label: "Proyectos", href: "#projects" },
    { label: "Experiencia", href: "#experience" },
    { label: "Educación", href: "#education" },
    { label: "Contacto", href: "#contact" },
  ],
};

export const heroBadges: Badge[] = [
  { label: "AI Engineer" },
  { label: "MCP" },
  { label: "RAG" },
  { label: "SDD" },
  { label: "FastAPI" },
  { label: "Java" },
];

export const aboutTimeline: Record<Locale, TimelineItem[]> = {
  en: [
    {
      title: "Bachelor's Degree in Systems",
      subtitle: "Universidad Nacional de Lanús",
      description:
        "4th year (70% completed) with a GPA of 8.20/10. Intermediate degree earned: Programmer Analyst.",
    },
    {
      title: "Diploma in Software Development and AI Agent Architecture",
      subtitle: "Universidad Nacional de Lanús · Jun 2026 – Sep 2026",
      description:
        "MCP, RAG, AI-Ops, Context Engineering, vector databases, and spec-driven development (SDD).",
    },
    {
      title: "6 years in emergency operations",
      subtitle: "COM & SAME, Almirante Brown",
      description:
        "Operator at the Municipal Operations Center (2023–Present) and Radio Operator at the Emergency Medical Service (2020–2022): real-time monitoring of 5 video surveillance systems, prioritization of up to 45 incidents per shift, and dispatch of ~500 emergencies per month.",
    },
  ],
  es: [
    {
      title: "Licenciatura en Sistemas",
      subtitle: "Universidad Nacional de Lanús",
      description:
        "4.º año (70 % completado) con promedio de 8.20/10. Título intermedio obtenido: Analista Programador.",
    },
    {
      title: "Diplomado en Desarrollo de Software y Arquitectura de Agentes de IA",
      subtitle: "Universidad Nacional de Lanús · jun. 2026 – sep. 2026",
      description:
        "MCP, RAG, AI-Ops, ingeniería de contexto, bases de datos vectoriales y desarrollo guiado por especificaciones (SDD).",
    },
    {
      title: "6 años en operaciones de emergencia",
      subtitle: "COM y SAME, Almirante Brown",
      description:
        "Operador del Centro de Operaciones Municipal (2023–Actualidad) y Operador de Radio del Servicio de Atención Médica de Emergencias (2020–2022): monitoreo en tiempo real de 5 sistemas de videovigilancia, priorización de hasta 45 incidentes por turno y despacho de ~500 emergencias por mes.",
    },
  ],
};

export const technologies: Technology[] = [
  { name: "Java", category: "Backend", level: "Advanced", iconName: "Coffee" },
  { name: "Spring Boot", category: "Backend", level: "Advanced", iconName: "Leaf" },
  { name: "Spring Data JPA", category: "Backend", level: "Intermediate", iconName: "Database" },
  { name: "Hibernate", category: "Backend", level: "Intermediate", iconName: "Database" },
  { name: "Spring Security", category: "Backend", level: "Intermediate", iconName: "Shield" },
  { name: "JWT", category: "Backend", level: "Intermediate", iconName: "Key" },
  { name: "Node.js", category: "Backend", level: "Intermediate", iconName: "Server" },
  { name: "Express.js", category: "Backend", level: "Intermediate", iconName: "Zap" },
  { name: "REST APIs", category: "Backend", level: "Advanced", iconName: "Globe" },
  { name: "Maven", category: "Backend", level: "Advanced", iconName: "Package" },
  { name: "FastAPI", category: "Backend", level: "Intermediate", iconName: "Zap" },
  { name: "MySQL", category: "Database", level: "Advanced", iconName: "Database" },
  { name: "SQL", category: "Database", level: "Advanced", iconName: "FileSpreadsheet" },
  { name: "MongoDB", category: "Database", level: "Intermediate", iconName: "Database" },
  {
    name: "Data Modeling",
    category: "Database",
    level: "Intermediate",
    iconName: "FileSpreadsheet",
  },
  { name: "ChromaDB", category: "Database", level: "Intermediate", iconName: "Database" },
  { name: "Pinecone", category: "Database", level: "Intermediate", iconName: "Database" },
  { name: "React", category: "Frontend", level: "Advanced", iconName: "Atom" },
  { name: "Next.js", category: "Frontend", level: "Advanced", iconName: "FileJson" },
  { name: "TypeScript", category: "Frontend", level: "Intermediate", iconName: "FileCode" },
  { name: "JavaScript", category: "Frontend", level: "Advanced", iconName: "Braces" },
  { name: "HTML5", category: "Frontend", level: "Intermediate", iconName: "Code" },
  { name: "CSS3", category: "Frontend", level: "Intermediate", iconName: "Palette" },
  { name: "Bootstrap", category: "Frontend", level: "Intermediate", iconName: "Columns2" },
  { name: "Tailwind CSS", category: "Frontend", level: "Intermediate", iconName: "Palette" },
  { name: "MCP", category: "AI", level: "Advanced", iconName: "Plug" },
  { name: "LangGraph", category: "AI", level: "Intermediate", iconName: "GitBranch" },
  { name: "LangChain", category: "AI", level: "Intermediate", iconName: "Puzzle" },
  { name: "RAG", category: "AI", level: "Intermediate", iconName: "BookOpen" },
  { name: "LLMs", category: "AI", level: "Advanced", iconName: "Sparkles" },
  { name: "Context Engineering", category: "AI", level: "Advanced", iconName: "Puzzle" },
  { name: "AI-Ops", category: "AI", level: "Intermediate", iconName: "Cpu" },
  { name: "Ollama", category: "AI", level: "Intermediate", iconName: "Cpu" },
  { name: "Docker", category: "DevOps", level: "Intermediate", iconName: "Box" },
  { name: "CI/CD", category: "DevOps", level: "Intermediate", iconName: "RefreshCw" },
  { name: "Linux", category: "DevOps", level: "Advanced", iconName: "Terminal" },
  { name: "Bash", category: "DevOps", level: "Intermediate", iconName: "Terminal" },
  { name: "Git", category: "Tools", level: "Advanced", iconName: "GitBranch" },
  { name: "GitHub", category: "Tools", level: "Advanced", iconName: "GitFork" },
  { name: "Postman", category: "Tools", level: "Advanced", iconName: "Send" },
  { name: "SDD", category: "Tools", level: "Intermediate", iconName: "ListChecks" },
  { name: "TDD", category: "Tools", level: "Intermediate", iconName: "FlaskConical" },
  { name: "Scrum / Kanban", category: "Tools", level: "Intermediate", iconName: "Kanban" },
];

export const featuredProjects: Record<Locale, Project[]> = {
  en: [
    {
      id: "finanzasapp-sdd",
      title: "FinanzasAppSDD",
      description:
        "RAG assistant over per-user financial data, combining BM25 and vector search (RRF) with cross-encoder reranking. Integrates 5 typed function-calling tools for balances, transactions, budgets, goals and alerts, plus human-in-the-loop actions with single-use, 5-minute confirmation tokens, idempotent execution and audit trail. Isolated data and chat memory per user, with local embeddings and LLM inference through Ollama; 12 product features, 159 backend and 61 AI-service tests, and 5 services orchestrated with Docker Compose. Built with spec-driven development (OpenSpec, 18 archived changes) and 3 MCP servers.",
      image: "/projects/finanzasapp.svg",
      technologies: [
        "React",
        "Node.js",
        "Express",
        "Python",
        "FastAPI",
        "LangChain",
        "Ollama",
        "ChromaDB",
        "Docker",
      ],
      githubUrl: "https://github.com/RamiroBogado/FinanzasAppSDD",
      repo: "RamiroBogado/FinanzasAppSDD",
      liveUrl: "https://finanzas-app-sdd.vercel.app/",
      featured: true,
    },
    {
      id: "chat-analytics",
      title: "ChatAnalyticsPlatform",
      description:
        "Client-server web app that parses exported WhatsApp chats and shows interactive participant statistics.",
      image: "/projects/chat-analytics.svg",
      technologies: ["Spring Boot", "React", "Next.js"],
      githubUrl: "https://github.com/RamiroBogado/ChatAnalyticsPlatform",
      repo: "RamiroBogado/ChatAnalyticsPlatform",
      liveUrl: "#",
      featured: true,
    },
    {
      id: "app-futbol",
      title: "AppFutbol",
      description:
        "Android app developed as part of a team that consumes REST APIs and stores data locally, using background threads for network work.",
      image: "/projects/app-futbol.svg",
      technologies: ["Android", "Kotlin", "REST APIs", "Local Database", "Threads"],
      githubUrl: "https://github.com/RamiroBogado/AppFutbol",
      repo: "RamiroBogado/AppFutbol",
      liveUrl: "#",
      featured: true,
    },
  ],
  es: [
    {
      id: "finanzasapp-sdd",
      title: "FinanzasAppSDD",
      description:
        "Asistente RAG sobre datos financieros por usuario que combina búsqueda BM25 y vectorial (RRF) con reranking mediante cross-encoder. Integra 5 herramientas tipadas de function calling para saldos, transacciones, presupuestos, metas y alertas, además de acciones human-in-the-loop con tokens de confirmación de un solo uso y 5 minutos, ejecución idempotente y registro de auditoría. Datos y memoria de chat aislados por usuario, con embeddings e inferencia LLM locales a través de Ollama; 12 funcionalidades de producto, 159 pruebas de backend y 61 del servicio de IA, y 5 servicios orquestados con Docker Compose. Desarrollado con especificaciones (OpenSpec, 18 cambios archivados) y 3 servidores MCP.",
      image: "/projects/finanzasapp.svg",
      technologies: [
        "React",
        "Node.js",
        "Express",
        "Python",
        "FastAPI",
        "LangChain",
        "Ollama",
        "ChromaDB",
        "Docker",
      ],
      githubUrl: "https://github.com/RamiroBogado/FinanzasAppSDD",
      repo: "RamiroBogado/FinanzasAppSDD",
      liveUrl: "https://finanzas-app-sdd.vercel.app/",
      featured: true,
    },
    {
      id: "chat-analytics",
      title: "ChatAnalyticsPlatform",
      description:
        "Aplicación web cliente-servidor que procesa conversaciones exportadas de WhatsApp y muestra estadísticas interactivas de los participantes.",
      image: "/projects/chat-analytics.svg",
      technologies: ["Spring Boot", "React", "Next.js"],
      githubUrl: "https://github.com/RamiroBogado/ChatAnalyticsPlatform",
      repo: "RamiroBogado/ChatAnalyticsPlatform",
      liveUrl: "#",
      featured: true,
    },
    {
      id: "app-futbol",
      title: "AppFutbol",
      description:
        "Aplicación Android desarrollada en equipo que consume APIs REST y almacena datos localmente, utilizando hilos secundarios para el trabajo de red.",
      image: "/projects/app-futbol.svg",
      technologies: ["Android", "Kotlin", "REST APIs", "Local Database", "Threads"],
      githubUrl: "https://github.com/RamiroBogado/AppFutbol",
      repo: "RamiroBogado/AppFutbol",
      liveUrl: "#",
      featured: true,
    },
  ],
};

export const experiences: Record<Locale, Experience[]> = {
  en: [
    {
      role: "Operator",
      company: "Municipal Operations Center (COM), Almirante Brown",
      period: "Jan 2023 - Present",
      description: [
        "Cut incident response time by 60% by monitoring 5 video surveillance systems in real time and prioritizing by urgency (up to 45 incidents per shift)",
        "Designed a digital event log that tracks 100% of operational events for audits and post-incident review",
        "Coordinated security forces, emergency services and interdisciplinary teams via radio and digital platforms",
        "Tools: CCTV platforms, radio systems, digital logging",
      ],
    },
    {
      role: "Radio Operator",
      company: "Emergency Medical Service (SAME), Almirante Brown",
      period: "Aug 2020 - Dec 2022",
      description: [
        "Dispatched medical resources for ~500 emergencies per month with a 5-minute response target",
        "Triaged 15 emergency requests per shift, allocating resources by criticality",
        "Coordinated up to 10 simultaneous field operations between the dispatch center and medical teams",
        "Tools: dispatch and radio communication systems",
      ],
    },
  ],
  es: [
    {
      role: "Operador",
      company: "Centro de Operaciones Municipal (COM), Almirante Brown",
      period: "ene. 2023 - Actualidad",
      description: [
        "Reducción del tiempo de respuesta ante incidentes en un 60 % mediante el monitoreo en tiempo real de 5 sistemas de videovigilancia y la priorización por urgencia (hasta 45 incidentes por turno)",
        "Diseño de un registro digital de eventos que rastrea el 100 % de los eventos operativos para auditorías y revisión posterior a incidentes",
        "Coordinación de fuerzas de seguridad, servicios de emergencia y equipos interdisciplinarios mediante radio y plataformas digitales",
        "Herramientas: plataformas CCTV, sistemas de radio, registro digital",
      ],
    },
    {
      role: "Operador de Radio",
      company: "Servicio de Atención Médica de Emergencias (SAME), Almirante Brown",
      period: "ago. 2020 - dic. 2022",
      description: [
        "Despacho de recursos médicos para ~500 emergencias por mes con un objetivo de respuesta de 5 minutos",
        "Clasificación de 15 solicitudes de emergencia por turno, asignando recursos según su criticidad",
        "Coordinación de hasta 10 operaciones de campo simultáneas entre el centro de despacho y los equipos médicos",
        "Herramientas: sistemas de despacho y comunicación por radio",
      ],
    },
  ],
};

export const educationList: Record<Locale, Education[]> = {
  en: [
    {
      degree: "Bachelor's Degree in Systems (Programmer Analyst)",
      institution: "Universidad Nacional de Lanús (UNLa)",
      period: "2022 - Present",
      status: "4th Year · GPA 8.20/10 · 70%",
    },
    {
      degree: "Diploma in Software Development and AI Agent Architecture",
      institution: "Universidad Nacional de Lanús",
      period: "Jun 2026 - Sep 2026",
      status: "Completed",
    },
    {
      degree: "Electronics Technician",
      institution: "E.E.S.T. No. 5 '2 de Abril', Temperley",
      period: "2012 - 2019",
      status: "Completed",
    },
  ],
  es: [
    {
      degree: "Licenciatura en Sistemas (Analista Programador)",
      institution: "Universidad Nacional de Lanús (UNLa)",
      period: "2022 - Actualidad",
      status: "4.º año · Promedio 8.20/10 · 70 %",
    },
    {
      degree: "Diplomado en Desarrollo de Software y Arquitectura de Agentes de IA",
      institution: "Universidad Nacional de Lanús",
      period: "jun. 2026 - sep. 2026",
      status: "Completado",
    },
    {
      degree: "Técnico en Electrónica",
      institution: "E.E.S.T. N.º 5 «2 de Abril», Temperley",
      period: "2012 - 2019",
      status: "Completado",
    },
  ],
};
