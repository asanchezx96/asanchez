import { useLang, type Lang } from "@/stores/useLang";
import { EXPERIENCE, PROJECTS, PROJECT_CATEGORIES, SKILLS, TESTIMONIALS } from "./portfolio";

/* ─ Textos de la interfaz ─ */
export const UI = {
  es: {
    pageTitle: "Alexis Sánchez Vázquez — Desarrollador Full Stack",
    location: "Ciudad del Carmen, Campeche",
    role: "Senior SWE",
    headline: ["Desarrollador ", "full-stack", " con visión de producto. Arquitecturas escalables y código limpio."],
    bio: "Desarrollo software desde pequeños proyectos hasta sistemas empresariales. Me especializo en aplicaciones web full-stack y móviles híbridas.",
    statYears: "Años Exp.",
    statCompanies: "Empresas",
    statProjects: "Proyectos",
    statTechs: "Techs",
    sectionsLabel: "Secciones",
    tabExperience: "Experiencia",
    tabProjects: "Proyectos",
    tabStack: "Stack",
    techStack: "Tecnologías",
    links: "Repositorios y enlaces",
    privateRepo: "Repositorio privado",
    visitSite: "Visitar sitio",
    searchProjects: "Buscar proyecto o tecnología…",
    openSourceOnly: "Open source",
    allFilter: "Todos",
    noProjectsMatch: "No hay proyectos que coincidan con el filtro.",
    clearFilter: "Limpiar filtro",
    filteringBy: "Filtrado por",
    noPreview: "Sin capturas publicadas aún",
    copyEmail: "Copiar correo",
    copiedEmail: "¡Copiado!",
    clickToFilter: "Clic para ver proyectos con esta tecnología",
    featured: "Principales",
    usedIn: "Proyectos donde se usa",
    workOnly: "Laboral",
    themeLight: "Cambiar a modo claro",
    themeDark: "Cambiar a modo oscuro",
    switchLang: "Switch to English",
    tabContact: "Contacto",
    available: "Disponible para freelance",
    hireMe: "Contáctame",
    contactTitle: "¿Tienes un proyecto en mente?",
    contactText: "Acepto proyectos freelance remotos: sistemas web, apps móviles, dashboards e integraciones. Cuéntame qué necesitas y te respondo en menos de 24 horas.",
    contactEmail: "Correo",
    contactWhatsapp: "WhatsApp",
    contactPhone: "Teléfono",
    whatsappMsg: "Hola Alexis, vi tu portafolio y me interesa platicar sobre un proyecto.",
    certifications: "Certificaciones",
    viewCredential: "Ver credencial",
    testimonials: "Lo que dicen de mi trabajo",
    prevImage: "Imagen anterior",
    nextImage: "Imagen siguiente",
    closeImage: "Cerrar",
    goToImage: "Ir a la imagen",
    openImage: "Ampliar imagen",
    currentJob: "Empleo actual",
    notFoundTitle: "Esta página no existe",
    notFoundText: "El enlace está incompleto o la página cambió de lugar.",
    backHome: "Volver al portafolio",
  },
  en: {
    pageTitle: "Alexis Sánchez Vázquez — Full Stack Developer",
    location: "Ciudad del Carmen, Campeche, MX",
    role: "Senior SWE",
    headline: ["", "Full-stack", " developer with a product mindset. Scalable architectures and clean code."],
    bio: "I build software ranging from small projects to enterprise systems, specializing in full-stack web and hybrid mobile applications.",
    statYears: "Years Exp.",
    statCompanies: "Companies",
    statProjects: "Projects",
    statTechs: "Techs",
    sectionsLabel: "Sections",
    tabExperience: "Experience",
    tabProjects: "Projects",
    tabStack: "Stack",
    techStack: "Tech Stack",
    links: "Sources & Links",
    privateRepo: "Private repository",
    visitSite: "Visit site",
    searchProjects: "Search project or tech…",
    openSourceOnly: "Open source",
    allFilter: "All",
    noProjectsMatch: "No projects match this filter.",
    clearFilter: "Clear filter",
    filteringBy: "Filtered by",
    noPreview: "No screenshots published yet",
    copyEmail: "Copy email",
    copiedEmail: "Copied!",
    clickToFilter: "Click to see projects using this tech",
    featured: "Featured",
    usedIn: "Projects using it",
    workOnly: "Work",
    themeLight: "Switch to light mode",
    themeDark: "Switch to dark mode",
    switchLang: "Cambiar a español",
    tabContact: "Contact",
    available: "Available for freelance",
    hireMe: "Get in touch",
    contactTitle: "Have a project in mind?",
    contactText: "I take on remote freelance work: web systems, mobile apps, dashboards and integrations. Tell me what you need and I'll get back to you within 24 hours.",
    contactEmail: "Email",
    contactWhatsapp: "WhatsApp",
    contactPhone: "Phone",
    whatsappMsg: "Hi Alexis, I saw your portfolio and would like to talk about a project.",
    certifications: "Certifications",
    viewCredential: "View credential",
    testimonials: "What people say",
    prevImage: "Previous image",
    nextImage: "Next image",
    closeImage: "Close",
    goToImage: "Go to image",
    openImage: "Enlarge image",
    currentJob: "Current job",
    notFoundTitle: "This page doesn't exist",
    notFoundText: "The link is incomplete or the page has moved.",
    backHome: "Back to the portfolio",
  },
} satisfies Record<Lang, Record<string, string | string[]>>;

/* ─ Traducciones del contenido (el español vive en portfolio.ts) ─ */
const MONTHS_EN: Record<string, string> = {
  Ene: "Jan", Abr: "Apr", Ago: "Aug", Dic: "Dec", Actualidad: "Present",
};
const translateDate = (d: string) => d.replace(/[A-Za-zÁ-ú]+/g, (w) => MONTHS_EN[w] ?? w);

const EXPERIENCE_EN: Record<number, { role: string; mode: string; activities: string[] }> = {
  7: {
    role: "Web Developer",
    mode: "Freelance · Remote",
    activities: [
      "Designed and built the corporate website",
      "Bilingual version (ES / EN) with light and dark modes",
      "Deployment and production release",
    ],
  },
  1: {
    role: "Senior Developer",
    mode: "Remote · Part time",
    activities: [
      "Senior-level software development",
      "Technical consulting on enterprise projects",
      "System architecture and code review",
    ],
  },
  2: {
    role: "Software Engineer",
    mode: "On-site",
    activities: [
      "Custom software development for industrial processes",
      "Database analysis and administration",
      "Software architecture design",
    ],
  },
  3: {
    role: "Lead Developer & Project Manager",
    mode: "Remote",
    activities: [
      "Built applications for drilling companies using ReactJS and .NET",
      "Led the development team",
      "Graphic design and technical support",
    ],
  },
  4: {
    role: "Software Developer",
    mode: "On-site",
    activities: [
      "Software for crane fleet and maintenance management",
      "Graphic design and branding",
      "Front-end development",
    ],
  },
  5: {
    role: "IT Assistant",
    mode: "On-site",
    activities: [
      "Systems development",
      "Technical support and network installation",
      "Graphic design and digital marketing",
    ],
  },
  6: {
    role: "Mobile Developer",
    mode: "On-site · Part time",
    activities: [
      "Mobile app development with Ionic 4",
      "Field data capture for pipeline maintenance",
    ],
  },
};

const PROJECTS_EN: Record<number, { type: string; description: string }> = {
  1: {
    type: "Game / Full Stack",
    description:
      "MMORPG in development with a persistent world, real-time combat, a player-driven economy and an expansive narrative. Distributed architecture with a dedicated game server and a web/desktop client.",
  },
  2: {
    type: "Game / Multiplayer",
    description:
      "Turn-based multiplayer tactics game set in Necrosis Evolutiva: squads of A.S.T.R.A. operatives (soldier, riot officer, firefighter and medic) combine their abilities to survive hordes and hostile dimensions. The server is authoritative: it validates every move and shot, and clients only render the game state in real time.",
  },
  3: {
    type: "SaaS / Backups",
    description:
      "Agent for Windows, macOS and Linux that watches the folders you choose and keeps dated copies of whatever changes, so you can open or recover them from another computer. It detects Git repositories, shows activity in real time and lets you restore a project exactly as you left it — documents, designs, photos or code.",
  },
  4: {
    type: "Dev Tool / GCP",
    description:
      "Desktop/web tool that centralizes Google Cloud Platform (GCP) credential management without touching the terminal. Sign in with GCP accounts, pick projects, manage service accounts, generate tokens and run operations from an intuitive UI — removing the day-to-day friction of the gcloud CLI.",
  },
  6: {
    type: "SaaS / Dev Tool",
    description:
      "Secure environment-variable manager with a zero-knowledge architecture: variables are encrypted on the client before reaching the server, so no one else can read them. Supports a full organization hierarchy — companies, teams with their own roles, projects and team-to-project assignments. Each member only sees the variables their role allows. Built for teams juggling multiple environments (dev, staging, prod) without exposing sensitive credentials.",
  },
  8: {
    type: "Productivity / SaaS",
    description: "Task and workflow management platform for development and business teams.",
  },
  9: {
    type: "Dev Tool / NPM Package",
    description: "NPM package for managing database migrations simply and programmatically.",
  },
  11: {
    type: "SaaS / Events",
    description:
      "Platform to create and manage social events (weddings, quinceañeras, birthdays, galas): digital invitations with countdown, map, schedule and RSVP; bulk, personalized WhatsApp delivery; and printable QR cards in standard print sizes. Includes a design editor with live preview, a free-form block builder and guest, pass and table management.",
  },
  12: {
    type: "Corporate Website",
    description:
      "Corporate site for MOVA Oil & Gas Services, a technical integrator for the energy and industrial sectors. Presents its service lines (consulting and project management, design and fabrication), working model and contact, with an industrial design, light/dark mode, bilingual version (ES / EN) and on-demand page loading.",
  },
  13: {
    type: "Identity / SSO",
    description:
      "Single entry point for HCO's systems: centralized sign-on (SSO) with RS256 JWT tokens, global session with cascading sign-out, per-system roles and a permission matrix by module and action. Manages users, their scope by company, contract and project, and the registry of satellite apps (Databoard, GRISK), which validate access with a dedicated client package. In development, not yet in production.",
  },
  7: {
    type: "Dashboard / Business Intelligence",
    description:
      "Enterprise dashboard for HCO Consultoría y Servicios: real-time KPI visualization, report management, operational data analysis and a centralized admin panel.",
  },
  5: {
    type: "ERP / Human Resources",
    description:
      "End-to-end HR management system: payroll, attendance tracking, digital employee records, performance reviews and real-time management reports.",
  },
  14: {
    type: "Mobile App / Messaging",
    description:
      "Internal messaging and collaboration app for CICSA staff: corporate sign-in, one-to-one and group chats, channels and messages linked to business processes. Works offline with a local database, push notifications and encryption of messages at rest.",
  },
  15: {
    type: "Web System / Operations",
    description:
      "Activity matrix by employee, department, standard (OGP, ISO 9001, ISO 45001) and frequency, with status tracking (in progress, completed, overdue) and a monthly completed-activities board filterable by year, base and employee.",
  },
  16: {
    type: "Web System + PWA",
    description:
      "Planning and supervision of tractor-trailer trips: routes with checkpoints, estimated vs. actual arrival and departure times, travel times and rest stops. Includes administration, CMC, logistics, sales, reporting, maintenance and quality modules, plus a PWA where drivers confirm trips and review their history.",
  },
  18: {
    type: "PWA / Maintenance",
    description:
      "PWA for preventive crane maintenance: hour-meter logging per vehicle, each unit's status relative to its next service and a traffic-light view of confirmed maintenance.",
  },
  20: {
    type: "Web System + PWA",
    description:
      "Administration and scoring of psychosocial risk questionnaires: a PWA for workers to answer in the field and a web panel with overall results by category, domain and organizational environment, risk charts, evidence and recommendations.",
  },
  21: {
    type: "Web System / Industrial Risk",
    description:
      "Risk management for drilling rigs: equipment registry, hazard identification, barrier and recommendation management, change control and a dashboard of barrier condition and status filterable by zone, management unit, work center, well and facility.",
  },
  22: {
    type: "Web System / Occupational Health",
    description:
      "Management and automation of the Health Risk Atlas: projects, users, roles, catalogs, specialists and templates; psychosocial risk results by project; a portal for external users to answer questionnaires and an offline version that records field questionnaires and syncs them once connectivity returns.",
  },
  23: {
    type: "Desktop / Dev Tool",
    description:
      "Windows system tray app (Tauri 2 + Rust + TypeScript) that tracks token usage and plan limits across Claude Code, Codex and Gemini (Antigravity) without storing passwords or sessions. Features a customizable floating widget, global quick launcher (Ctrl+Alt+P), limit alerts, categories, favorites and a VS Code extension that opens each project with its assigned account.",
  },
  24: {
    type: "Mobile App / Utilities",
    description:
      "All-in-one Android and iOS utility app built with Flutter featuring 100% on-device processing (no accounts, servers or ads): image editor, video compressor, native PDF viewer & editor (merge, reorder, rotate, images to PDF), QR/barcode scanner & generator, document scanner and on-device OCR.",
  },
  25: {
    type: "Game / Full Stack",
    description:
      "Full cross-platform game ecosystem (NOVATERRA): mobile client built in Godot 4, web portal in React and Vite, Express/TypeScript backend backed by MySQL, Sequelize and Redis, and a public Android APK releases repository.",
  },
  26: {
    type: "Desktop / Game Tool",
    description:
      "Desktop map editor (Tauri 2 + Rust + React 19) built for What Worlds Remain. Manages JSON maps, portals, sprites and catalogs, validates data integrity and exports Godot 4-ready specifications.",
  },
  27: {
    type: "Desktop / Dev Tool",
    description:
      "Lightweight desktop control panel (XAMPP-style) for managing local dev services, ports and PowerShell consoles: port scanner and killer, live WebSocket log viewer, grouped split-pane Windows Terminal monitoring and Windows context-menu integration.",
  },
  28: {
    type: "Template / Desktop",
    description:
      "Reusable boilerplate for building native desktop apps (Edge WebView2 on Windows, WebKit on macOS/Linux) with a React + Vite + Tailwind UI and a token-authenticated local FastAPI backend, WebSockets, system tray and PyInstaller / Inno Setup packaging.",
  },
  29: {
    type: "Editor / Open Source",
    description:
      "Custom fork of Visual Studio Code (Code - OSS) tailored as the foundation for the Arcan development environment.",
  },
  30: {
    type: "SaaS / Personal Finance",
    description:
      "Personal finance web app unifying accounts, income sources, payment schedules, cash-flow projections, real expense tracking, period closings and an interactive savings, financing and scenario simulator.",
  },
  31: {
    type: "LMS Platform / Multi-tenant",
    description:
      "Multi-tenant learning and training platform with CASL-powered RBAC, global and workspace roles, instructor and enterprise request workflows, enrollments, Cloudinary storage, video streaming and OpenAPI/Swagger documentation.",
  },
  32: {
    type: "Corporate Website",
    description:
      "Corporate website for ARCANDEVS showcasing IT consulting, custom software engineering, AI solutions, web, mobile and desktop systems, and cloud infrastructure services.",
  },
  33: {
    type: "Web System / Forms",
    description:
      "Web platform for building and editing dynamic JSON-based forms with reusable catalogs, customizable reports, interactive tables (AG Grid), charts (Recharts / ECharts) and Excel exports.",
  },
  34: {
    type: "Local Agent / Integration",
    description:
      "Desktop agent and Python WebSocket server suite bridging web applications with local services and databases (including Microsip integration) in real time.",
  },
};

/** Traducción de cada testimonio de portfolio.ts, por id. */
const TESTIMONIALS_EN: Record<number, { quote: string; role: string }> = {};

const CATEGORIES_EN: Record<string, string> = {
  personal: "Personal",
  freelance: "Freelance",
  empresarial: "Enterprise",
};

/** Etiquetas de categoría y habilidades en español → inglés. Lo que no aparece aquí se muestra igual. */
const SKILL_TEXT_EN: Record<string, string> = {
  "Lenguajes": "Languages",
  "Móvil & Escritorio": "Mobile & Desktop",
  "Librerías Frontend": "Frontend Libraries",
  "Bases de datos & ORMs": "Databases & ORMs",
  "Servicios & Integraciones": "Services & Integrations",
  "Testing & Calidad": "Testing & Quality",
  "Despliegue & APIs": "Deployment & APIs",
  "Diseño": "Design",
  "Habilidades": "Soft Skills",
  "Liderazgo de Equipos": "Team Leadership",
  "Gestión de Proyectos": "Project Management",
  "Análisis de Requerimientos": "Requirements Analysis",
  "Metodologías Ágiles": "Agile Methodologies",
  "Documentación Técnica": "Technical Documentation",
};

/** Datos del portafolio en el idioma activo. Los `id` y nombres de skills no cambian. */
export function usePortfolio() {
  const lang = useLang((s) => s.lang);
  const en = lang === "en";

  return {
    lang,
    t: UI[lang],
    skillText: (s: string) => (en ? SKILL_TEXT_EN[s] ?? s : s),
    experience: en
      ? EXPERIENCE.map((e) => ({ ...e, date: translateDate(e.date), ...EXPERIENCE_EN[e.id] }))
      : EXPERIENCE,
    projects: en ? PROJECTS.map((p) => ({ ...p, ...PROJECTS_EN[p.id] })) : PROJECTS,
    categories: en
      ? PROJECT_CATEGORIES.map((c) => ({ ...c, label: CATEGORIES_EN[c.id] ?? c.label }))
      : PROJECT_CATEGORIES,
    skills: SKILLS,
    testimonials: en ? TESTIMONIALS.map((x) => ({ ...x, ...TESTIMONIALS_EN[x.id] })) : TESTIMONIALS,
  };
}
