import type { GitHubManualStats, Translations } from "@/lib/types";

export const githubManualStats: GitHubManualStats = {
  repos: 24,
  stars: 18,
  contributions: "450+",
};

export const translations: Record<"en" | "es", Translations> = {
  en: {
    skipLink: "Skip to main content",
    nav: [
      { id: "about", label: "About" },
      { id: "experience", label: "Experience" },
      { id: "projects", label: "Projects" },
      { id: "github", label: "GitHub" },
      { id: "tech", label: "Tech" },
      { id: "contact", label: "Contact" },
    ],
    hero: {
      overline: "Backend / Full Stack Developer",
      headline: "Building reliable systems with clean architecture.",
      subheadline:
        "I design and ship REST APIs, scalable backends, and full-stack products with a focus on maintainability, performance, and developer experience.",
      ctaProjects: "View projects",
      ctaGithub: "GitHub",
      ctaContact: "Contact",
      availability: "Open to remote opportunities",
    },
    about: {
      title: "About",
      subtitle: "Engineering with intent",
      bio: "I'm a backend-focused developer who cares about code quality as much as delivery speed. I work with Node.js ecosystems, relational databases, and cloud-native tooling to build software that teams can trust and evolve.",
      facts: [
        { label: "Experience", value: "5+ years" },
        { label: "Focus", value: "Backend & APIs" },
        { label: "Location", value: "Remote · UTC-3" },
        { label: "Languages", value: "English · Spanish" },
      ],
    },
    experience: {
      title: "Experience",
      subtitle: "Recent roles and impact",
      items: [
        {
          role: "Backend Developer",
          company: "Bidcom SRL",
          period: "2022 — Present",
          description: "Led API modernization and improved platform reliability.",
          highlights: [
            "Co-led the migration of the internal Order Management System (OMS) from a legacy .NET monolith to a Node.js-based microservices architecture.",
            "Contributed to tripling the platform's order processing capacity, directly enabling a 30% increase in sales volume through backend performance optimization.",
            "Co-designed a high-volume ingestion engine (handling over 15,000 daily transactions) using Clean Architecture and the Strategy pattern to orchestrate complex business logic across multiple sales channels, including Mercado Libre, the company website, and other marketplaces.",
            "Integrated Aurora WMS through REST APIs to automate real-time inventory synchronization, significantly improving traceability across multi-warehouse transfers and logistics workflows.",
            "Implemented automated state machine–based workflows for order cancellations and inventory reconciliation, ensuring data consistency across the OMS, WMS, and sales channels.",
          ],
          stack: ["Node.js", "NestJS", "MySQL", "Bigquery", "Docker", ".NET", "C#"],
        },
        {
          role: "Full Stack Developer",
          company: "Freelance",
          period: "2026, April",
          description: "Built customer-facing features and internal admin tools.",
          highlights: [
            "Architected and developed a custom web application designed to streamline and accelerate the attorney matching and hiring process for clients.",
            "Implemented Clean Architecture to ensure high scalability, maintainability, and a clear separation of concerns across application layers.",
            "Established automated testing suites (unit/integration) to maintain high code coverage and guarantee application stability prior to release.",                  
            "Managed end-to-end deployment workflows, including server provisioning, environment configuration, and DNS management for a successful production launch.", 
            "Leveraged Agile methodologies to continuously deliver features, gather user feedback, and iterate quickly based on client requirements."
          ],
          stack: ["PostreSQL", "React", "Jest", "Clean Architecture", "Nestjs"],
        },
      ],
    },
    projects: {
      title: "Projects",
      subtitle: "Selected work",
      viewRepo: "Repository",
      viewLive: "Live demo",
      items: [
        {
          title: "Order Management API",
          description:
            "Multi-tenant REST API with role-based access, audit logs, and Redis-backed rate limiting.",
          stack: ["NestJS", "PostgreSQL", "Redis", "Docker"],
          repoUrl: "https://github.com/goyofromm",
          liveUrl: "https://example.com",
        },
        {
          title: "DevOps Dashboard",
          description:
            "Internal dashboard for deployment status, health checks, and service metrics aggregation.",
          stack: ["Node.js", "Express", "MySQL", "React"],
          repoUrl: "https://github.com/goyofromm/devops-dashboard",
        },
        {
          title: "Notification Service",
          description:
            "Event-driven notification microservice with retry policies and template management.",
          stack: ["NestJS", "PostgreSQL", "Jest"],
          repoUrl: "https://github.com/goyofromm/notification-service",
        },
      ],
    },
    github: {
      title: "GitHub",
      subtitle: "Open source activity",
      repos: "Repositories",
      followers: "Followers",
      following: "Following",
      publicRepos: "Public repos",
      topLanguages: "Top languages",
      viewProfile: "View GitHub profile",
      manualStats: "Curated stats",
      reloadLive: "Reload live data",
      apiError: "Unable to load live GitHub data. Showing curated stats.",
      loading: "Loading GitHub data…",
    },
    tech: {
      title: "Tech stack",
      subtitle: "Tools I use daily",
      groups: [
        {
          category: "Backend",
          items: ["Node.js", "NestJS", "Express", ".NET", "C#", "TypeScript" ],
        },
        {
          category: "Frontend",
          items: ["React.js", "JavaScript", "Tildwind", "HTML/CSS"],
        },
        {
          category: "Database",
          items: ["PostgreSQL", "MySQL"],
        },
        {
          category: "Cloud",
          items: ["Docker", "Git", "RabbitMQ"],
        },
        {
          category: "Testing",
          items: ["Jest"],
        },
        {
          category: "Architecture",
          items: ["Clean Architecture", "SOLID", "REST APIs"],
        },
        {
          category: "AI",
          items: ["Langchain", "Cursor Agent", "GPT", "Gemini"],
        },
      ],
    },
    contact: {
      title: "Contact",
      subtitle: "Let's connect",
      linkedin: "LinkedIn",
      whatsapp: "WhatsApp",
      email: "Email",
      github: "GitHub",
      priorityNote: "Prefer LinkedIn or WhatsApp for a faster response.",
    },
    footer: {
      builtWith: "Built with Next.js · TypeScript · Tailwind CSS",
      backToTop: "Back to top",
    },
    theme: {
      light: "Light",
      dark: "Dark",
      toggle: "Toggle color theme",
    },
    lang: {
      switch: "Switch language",
    },
  },
  es: {
    skipLink: "Saltar al contenido principal",
    nav: [
      { id: "about", label: "Sobre mí" },
      { id: "experience", label: "Experiencia" },
      { id: "projects", label: "Proyectos" },
      { id: "github", label: "GitHub" },
      { id: "tech", label: "Tecnologías" },
      { id: "contact", label: "Contacto" },
    ],
    hero: {
      overline: "Backend / Full Stack Developer",
      headline: "Construyo sistemas confiables con arquitectura limpia.",
      subheadline:
        "Diseño y desarrollo APIs REST, backends escalables y productos full stack con foco en mantenibilidad, performance y experiencia de desarrollo.",
      ctaProjects: "Ver proyectos",
      ctaGithub: "GitHub",
      ctaContact: "Contacto",
      availability: "Abierto a oportunidades remotas",
    },
    about: {
      title: "Sobre mí",
      subtitle: "Ingeniería con propósito",
      bio: "Soy un desarrollador orientado al backend que valora la calidad del código tanto como la velocidad de entrega. Trabajo con ecosistemas Node.js, bases relacionales y herramientas cloud-native para construir software en el que los equipos puedan confiar.",
      facts: [
        { label: "Experiencia", value: "5+ años" },
        { label: "Enfoque", value: "Backend y APIs" },
        { label: "Ubicación", value: "Remoto · UTC-3" },
        { label: "Idiomas", value: "Inglés · Español" },
      ],
    },
    experience: {
      title: "Experiencia",
      subtitle: "Roles recientes e impacto",
      items: [
        {
          role: "Senior Backend Developer",
          company: "Bidcom SRL",
          period: "2022 — Presente",
          description: "Lideré la modernización de APIs y mejoré la confiabilidad de la plataforma.",
          highlights: [
            "Reduje la latencia de APIs un 35% con optimización de queries y caching.",
            "Introduje patrones de Clean Architecture en tres microservicios.",
            "Mentoricé desarrolladores junior en testing y code review.",
          ],
          stack: ["Node.js", "NestJS", "PostgreSQL", "Redis", "Docker"],
        },
        {
          role: "Full Stack Developer",
          company: "Tech Studio",
          period: "2020 — 2022",
          description: "Desarrollé features para clientes y herramientas internas.",
          highlights: [
            "Entregué APIs REST consumidas por clientes web y mobile.",
            "Implementé pipelines CI y cobertura de tests automatizada.",
          ],
          stack: ["Express", "MySQL", "React", "Jest"],
        },
      ],
    },
    projects: {
      title: "Proyectos",
      subtitle: "Trabajo seleccionado",
      viewRepo: "Repositorio",
      viewLive: "Demo en vivo",
      items: [
        {
          title: "Order Management API",
          description:
            "API REST multi-tenant con control de acceso por roles, audit logs y rate limiting con Redis.",
          stack: ["NestJS", "PostgreSQL", "Redis", "Docker"],
          repoUrl: "https://github.com/goyofromm/order-api",
          liveUrl: "https://example.com",
        },
        {
          title: "DevOps Dashboard",
          description:
            "Dashboard interno para estado de deploys, health checks y métricas de servicios.",
          stack: ["Node.js", "Express", "MySQL", "React"],
          repoUrl: "https://github.com/goyofromm/devops-dashboard",
        },
        {
          title: "Notification Service",
          description:
            "Microservicio de notificaciones event-driven con políticas de retry y templates.",
          stack: ["NestJS", "PostgreSQL", "Jest"],
          repoUrl: "https://github.com/goyofromm/notification-service",
        },
      ],
    },
    github: {
      title: "GitHub",
      subtitle: "Actividad open source",
      repos: "Repositorios",
      followers: "Seguidores",
      following: "Siguiendo",
      publicRepos: "Repos públicos",
      topLanguages: "Lenguajes principales",
      viewProfile: "Ver perfil de GitHub",
      manualStats: "Estadísticas curadas",
      reloadLive: "Recargar datos en vivo",
      apiError: "No se pudieron cargar datos en vivo. Mostrando estadísticas curadas.",
      loading: "Cargando datos de GitHub…",
    },
    tech: {
      title: "Stack tecnológico",
      subtitle: "Herramientas que uso a diario",
      groups: [
        {
          category: "Backend",
          items: ["Node.js", "NestJS", "Express", ".NET", "C#" ],
        },
        {
          category: "Database",
          items: ["PostgreSQL", "MySQL"],
        },
        {
          category: "Cloud",
          items: ["Docker", "Git", "RabbitMQ"],
        },
        {
          category: "Testing",
          items: ["Jest"],
        },
        {
          category: "Architecture",
          items: ["Clean Architecture", "SOLID", "REST APIs"],
        },
        {
          category: "IA",
          items: ["Langchain", "Cursor Agent", "GPT", "Gemini"],
        },
      ],
    },
    contact: {
      title: "Contacto",
      subtitle: "Conectemos",
      linkedin: "LinkedIn",
      whatsapp: "WhatsApp",
      email: "Email",
      github: "GitHub",
      priorityNote: "Prefiero LinkedIn o WhatsApp para una respuesta más rápida.",
    },
    footer: {
      builtWith: "Hecho con Next.js · TypeScript · Tailwind CSS",
      backToTop: "Volver arriba",
    },
    theme: {
      light: "Claro",
      dark: "Oscuro",
      toggle: "Cambiar tema de color",
    },
    lang: {
      switch: "Cambiar idioma",
    },
  },
};
