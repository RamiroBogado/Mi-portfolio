import type { ExperienceLevel, Locale, TechCategory } from "@/types";

export const LANGUAGE_STORAGE_KEY = "portfolio-lang";

export interface Dictionary {
  nav: {
    openMenu: string;
    closeMenu: string;
    menuLabel: string;
  };
  theme: {
    toggleLabel: string;
    switchToLight: string;
    switchToDark: string;
  };
  language: {
    action: string;
  };
  hero: {
    eyebrow: string;
    description: string;
    viewProjects: string;
    downloadCv: string;
    scroll: string;
  };
  about: {
    title: string;
    subtitle: string;
    paragraph1: string;
    paragraph2: string;
  };
  techStack: {
    title: string;
    subtitle: string;
    categories: Record<TechCategory, string>;
    levels: Record<ExperienceLevel, string>;
  };
  projects: {
    title: string;
    subtitle: string;
    sourceCode: string;
    liveDemo: string;
    previewLabel: string;
  };
  experience: {
    title: string;
    subtitle: string;
  };
  education: {
    title: string;
    subtitle: string;
  };
  contact: {
    title: string;
    subtitle: string;
    description: string;
  };
  footer: {
    tagline: string;
    rights: string;
    emailLabel: string;
    backToTopLabel: string;
  };
  backToTop: {
    label: string;
  };
}

const en: Dictionary = {
  nav: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuLabel: "Navigation menu",
  },
  theme: {
    toggleLabel: "Toggle theme",
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",
  },
  language: {
    action: "Switch language to Spanish",
  },
  hero: {
    eyebrow: "AI Engineer | MCP · RAG · SDD | Building APIs, AI Agents & Intelligent Systems",
    description:
      "AI Engineer building LLM applications end to end: hybrid-search RAG, function calling and human-in-the-loop actions, served with FastAPI and backed by REST APIs.",
    viewProjects: "View Projects",
    downloadCv: "Download CV",
    scroll: "Scroll",
  },
  about: {
    title: "About Me",
    subtitle: "Background",
    paragraph1:
      "AI Engineer building LLM applications end to end: hybrid-search RAG, function calling and human-in-the-loop actions, served with FastAPI and backed by REST APIs.",
    paragraph2:
      "Backend experience in Java/Spring Boot and Node.js/Express. Systems student at UNLa (GPA 8.20/10) with a Programmer Analyst degree and 6 years in emergency operations.",
  },
  techStack: {
    title: "Tech Stack",
    subtitle: "Technologies",
    categories: {
      Backend: "Backend",
      Frontend: "Frontend",
      Database: "Database",
      AI: "AI",
      DevOps: "DevOps",
      Tools: "Tools",
    },
    levels: {
      Advanced: "Advanced",
      Intermediate: "Intermediate",
      Learning: "Learning",
    },
  },
  projects: {
    title: "Featured Projects",
    subtitle: "Work",
    sourceCode: "Source Code",
    liveDemo: "Live Demo",
    previewLabel: "project preview",
  },
  experience: {
    title: "Experience",
    subtitle: "Career",
  },
  education: {
    title: "Education",
    subtitle: "Studies",
  },
  contact: {
    title: "Get in Touch",
    subtitle: "Contact",
    description:
      "I am always open to new opportunities, collaborations, and interesting projects. Whether you have a question or just want to say hello, feel free to reach out.",
  },
  footer: {
    tagline: "AI Engineer. MCP, RAG & SDD.",
    rights: "All rights reserved.",
    emailLabel: "Email",
    backToTopLabel: "Back to top",
  },
  backToTop: {
    label: "Back to top",
  },
};

const es: Dictionary = {
  nav: {
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    menuLabel: "Menú de navegación",
  },
  theme: {
    toggleLabel: "Cambiar tema",
    switchToLight: "Cambiar a modo claro",
    switchToDark: "Cambiar a modo oscuro",
  },
  language: {
    action: "Cambiar el idioma a inglés",
  },
  hero: {
    eyebrow: "Ingeniero de IA | MCP · RAG · SDD | APIs, Agentes de IA y Sistemas Inteligentes",
    description:
      "Ingeniero de IA que construye aplicaciones LLM de punta a punta: RAG con búsqueda híbrida, function calling y acciones human-in-the-loop, servidas con FastAPI y respaldadas por APIs REST.",
    viewProjects: "Ver proyectos",
    downloadCv: "Descargar CV",
    scroll: "Desplázate",
  },
  about: {
    title: "Sobre mí",
    subtitle: "Trayectoria",
    paragraph1:
      "Ingeniero de IA que construye aplicaciones LLM de punta a punta: RAG con búsqueda híbrida, function calling y acciones human-in-the-loop, servidas con FastAPI y respaldadas por APIs REST.",
    paragraph2:
      "Experiencia backend en Java/Spring Boot y Node.js/Express. Estudiante de Sistemas en UNLa (promedio 8.20/10), con título de Analista Programador y 6 años en operaciones de emergencia.",
  },
  techStack: {
    title: "Stack Tecnológico",
    subtitle: "Tecnologías",
    categories: {
      Backend: "Backend",
      Frontend: "Frontend",
      Database: "Bases de datos",
      AI: "IA",
      DevOps: "DevOps",
      Tools: "Herramientas",
    },
    levels: {
      Advanced: "Avanzado",
      Intermediate: "Intermedio",
      Learning: "En aprendizaje",
    },
  },
  projects: {
    title: "Proyectos Destacados",
    subtitle: "Trabajo",
    sourceCode: "Código fuente",
    liveDemo: "Demo en vivo",
    previewLabel: "vista previa del proyecto",
  },
  experience: {
    title: "Experiencia",
    subtitle: "Trayectoria profesional",
  },
  education: {
    title: "Educación",
    subtitle: "Estudios",
  },
  contact: {
    title: "Hablemos",
    subtitle: "Contacto",
    description:
      "Siempre estoy abierto a nuevas oportunidades, colaboraciones y proyectos interesantes. Si tienes alguna pregunta o simplemente quieres saludar, no dudes en escribirme.",
  },
  footer: {
    tagline: "Ingeniero de IA. MCP, RAG y SDD.",
    rights: "Todos los derechos reservados.",
    emailLabel: "Correo electrónico",
    backToTopLabel: "Volver arriba",
  },
  backToTop: {
    label: "Volver arriba",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, es };
