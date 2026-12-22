import { useState, useEffect, useMemo, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { Mail, MapPin, Github, Linkedin, GitBranch, ChevronRight, ChevronLeft, Cpu, Code2, Briefcase, X, Sun, Moon, Languages, MessageCircle, Phone, Award, Quote, Send, Search, Lock, Copy, Check, FolderCode, ArrowUpRight, Monitor, Smartphone, Globe } from "lucide-react";
import { CERTIFICATIONS, CONTACT, FEATURED_SKILLS, SKILL_USAGE, TECH_COUNT, YEARS_EXPERIENCE, type ProjectItem } from "@/data/portfolio";
import { usePortfolio } from "@/data/i18n";
import { useTheme } from "@/stores/useTheme";
import { useLang } from "@/stores/useLang";
import img from "../assets/yo.webp";

const _projImages = import.meta.glob(
  "../assets/projects/**/*.{png,jpg,jpeg,webp,gif,svg}",
  { eager: true }
) as Record<string, { default: string }>;

type Platform = "escritorio" | "movil" | "web";
type ProjectImage = { src: string; platform?: Platform };

const PLATFORM_ICON = { escritorio: Monitor, movil: Smartphone, web: Globe };

// La plataforma sale del final del nombre: "2-movil.webp", "3-web.webp"…
function getProjectImages(folder: string): ProjectImage[] {
  if (!folder) return [];
  return Object.entries(_projImages)
    .filter(([path]) => path.includes(`/projects/${folder}/`))
    .map(([path, mod]) => ({
      src: mod.default,
      platform: path.match(/-(escritorio|movil|web)\.\w+$/)?.[1] as Platform | undefined,
    }));
}

function PlatformTag({ platform }: { platform?: Platform }) {
  const { t } = usePortfolio();
  if (!platform) return null;
  const Icon = PLATFORM_ICON[platform];
  return (
    <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-black/80 px-2.5 py-1 text-xs font-semibold text-white">
      <Icon size={13} aria-hidden /> {t.platform[platform]}
    </span>
  );
}

const viewerArrow = "absolute top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-surface/90 border border-line text-ink flex items-center justify-center lg:opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition hover:border-brand hover:text-brand";
const lightboxArrow = "absolute top-1/2 -translate-y-1/2 h-11 w-11 md:h-12 md:w-12 rounded-full bg-black/60 border border-white/15 text-white/80 flex items-center justify-center hover:text-white hover:border-white/50 transition-colors";

function ProjectDetailPane({ project, onSelectTech }: { project: ProjectItem; onSelectTech: (tech: string) => void }) {
  const { t } = usePortfolio();
  const [imgIdx, setImgIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const images = getProjectImages(project.folder ?? "");
  const image = images[imgIdx];
  const imageAlt = [project.name, image?.platform && t.platform[image.platform], `${imgIdx + 1}/${images.length}`]
    .filter(Boolean)
    .join(" — ");
  const hasPublicRepo = project.repos.some((r) => r.url.includes("github.com"));
  // Un repositorio que apunta al mismo sitio que "Visitar sitio" no se repite.
  const repoLinks = project.repos.filter((r) => r.url !== project.url);

  useEffect(() => {
    if (!isFullscreen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
      if (e.key === 'ArrowRight' && images.length > 1) setImgIdx(i => (i + 1) % images.length);
      if (e.key === 'ArrowLeft' && images.length > 1) setImgIdx(i => (i - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen, images.length]);

  return (
    <>
      <div className="flex-1 min-w-0 p-5 md:p-8 lg:px-10 flex justify-center lg:overflow-y-auto">
        <div className="w-full max-w-3xl flex flex-col">

          {/* Encabezado: nombre, tipo y enlaces */}
          <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4 shrink-0">
            <div className="min-w-0">
              <h2 className="text-2xl md:text-[2rem] md:leading-tight text-ink font-bold tracking-tight">{project.name}</h2>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 mt-2">
                <span className="eyebrow text-brand">{project.type}</span>
                {project.company && <span className="eyebrow">· {project.company}</span>}
                {hasPublicRepo && (
                  <span className="badge badge-brand">
                    <Github size={11} aria-hidden /> Open source
                  </span>
                )}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {project.url && (
                <a href={project.url} target="_blank" rel="noreferrer" className="btn btn-sm btn-primary">
                  {t.visitSite} <ArrowUpRight size={15} aria-hidden />
                </a>
              )}
              {repoLinks.map(r => (
                <a key={r.label} href={r.url} target="_blank" rel="noreferrer" className="btn btn-sm btn-ghost max-w-[16rem]">
                  <GitBranch size={14} className="shrink-0" aria-hidden /> <span className="truncate">{r.label}</span>
                </a>
              ))}
              {!project.url && repoLinks.length === 0 && (
                <span className="inline-flex items-center gap-2 h-9 text-xs text-ink-3">
                  <Lock size={13} aria-hidden /> {t.privateRepo}
                </span>
              )}
            </div>
          </div>

          {/* Capturas, o un aviso discreto si aún no hay */}
          {images.length > 0 ? (
            <div className="flex flex-col gap-2.5 mt-6 shrink-0">
              <div
                role="button"
                tabIndex={0}
                aria-label={t.openImage}
                className="group relative w-full aspect-[16/9] max-h-[46vh] rounded-xl border border-line bg-panel/60 overflow-hidden flex items-center justify-center p-2 cursor-zoom-in"
                onClick={() => setIsFullscreen(true)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setIsFullscreen(true); } }}
              >
                 <img src={image.src} alt={imageAlt} decoding="async" className="h-full w-full object-contain rounded-lg" />
                 <PlatformTag platform={image.platform} />

                 {images.length > 1 && (
                   <>
                     <button
                       aria-label={t.prevImage}
                       onClick={(e) => { e.stopPropagation(); setImgIdx((i) => (i - 1 + images.length) % images.length); }}
                       className={`${viewerArrow} left-3`}
                     >
                       <ChevronLeft size={17} />
                     </button>
                     <button
                       aria-label={t.nextImage}
                       onClick={(e) => { e.stopPropagation(); setImgIdx((i) => (i + 1) % images.length); }}
                       className={`${viewerArrow} right-3`}
                     >
                       <ChevronRight size={17} />
                     </button>
                   </>
                 )}
              </div>
              {images.length > 1 && (
                <div className="flex items-center justify-between px-1">
                  <div className="eyebrow">{imgIdx + 1} / {images.length}</div>
                  <div className="flex items-center">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        aria-label={`${t.goToImage} ${i + 1}`}
                        aria-current={imgIdx === i}
                        onClick={() => setImgIdx(i)}
                        className="group/dot px-[3px] py-2"
                      >
                        <span className={`block h-1.5 rounded-full transition-all ${imgIdx === i ? 'w-5 bg-brand' : 'w-1.5 bg-line-2 group-hover/dot:bg-ink-3'}`} />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-6 w-full h-28 rounded-xl border border-dashed border-line-2 bg-surface/60 flex flex-col items-center justify-center gap-2 px-6 text-center shrink-0">
              <FolderCode size={22} className="text-brand/70" aria-hidden />
              <span className="text-xs font-medium text-ink-3">{t.noPreview}</span>
            </div>
          )}

          {/* Descripción y tecnologías */}
          <p className="text-ink-2 text-[15px] leading-relaxed mt-6">
            {project.description}
          </p>

          <div className="mt-6 pt-5 border-t border-line">
            <h3 className="eyebrow mb-3">{t.techStack}</h3>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map(tech => (
                <button
                  key={tech}
                  type="button"
                  onClick={() => onSelectTech(tech)}
                  title={t.clickToFilter}
                  className="chip"
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Imagen a pantalla completa */}
      {isFullscreen && images.length > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={project.name}
          className="fixed inset-0 z-50 bg-overlay/90 flex items-center justify-center p-4 md:p-12 animate-in fade-in duration-200"
          onClick={() => setIsFullscreen(false)}
        >
          <button
            autoFocus
            aria-label={t.closeImage}
            className="absolute top-3 right-3 md:top-6 md:right-6 h-10 w-10 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            onClick={() => setIsFullscreen(false)}
          >
            <X size={22} />
          </button>

          <div className="relative flex max-h-full max-w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={image.src}
              alt={imageAlt}
              className="max-w-full max-h-[calc(100dvh-2rem)] md:max-h-[calc(100dvh-6rem)] object-contain rounded-lg border border-white/10"
            />
            <PlatformTag platform={image.platform} />
          </div>

          {images.length > 1 && (
            <>
              <button
                aria-label={t.prevImage}
                onClick={(e) => { e.stopPropagation(); setImgIdx((i) => (i - 1 + images.length) % images.length); }}
                className={`${lightboxArrow} left-2 md:left-6`}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                aria-label={t.nextImage}
                onClick={(e) => { e.stopPropagation(); setImgIdx((i) => (i + 1) % images.length); }}
                className={`${lightboxArrow} right-2 md:right-6`}
              >
                <ChevronRight size={22} />
              </button>

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-black/60 border border-white/15 px-4 py-1.5 text-[11px] font-mono tracking-widest text-white/80">
                {imgIdx + 1} / {images.length}
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}

/** Tarjeta de contacto: toda la tarjeta es el enlace; `action` sustituye a la flecha (p. ej. copiar el correo). */
function ContactCard({ href, icon, label, value, external, primary, action }: {
  href: string;
  icon: ReactNode;
  label: string;
  value: string;
  external?: boolean;
  primary?: boolean;
  action?: ReactNode;
}) {
  return (
    <div className={`card card-link group relative flex items-center gap-3.5 px-4 py-4 min-w-0 ${primary ? 'border-brand/50' : ''}`}>
      <span className={primary ? 'icon-tile bg-brand-solid text-white' : 'icon-tile'} aria-hidden>{icon}</span>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        className="flex flex-col min-w-0 flex-1 after:absolute after:inset-0 after:rounded-xl"
      >
        <span className="eyebrow">{label}</span>
        <span className="text-ink text-sm font-semibold truncate">{value}</span>
      </a>
      {action ?? <ArrowUpRight size={16} className="text-ink-3 group-hover:text-brand transition-colors shrink-0" aria-hidden />}
    </div>
  );
}

/** Agrupa proyectos por empresa conservando el orden en que aparecen. */
function groupByCompany(projects: ProjectItem[]): [string | undefined, ProjectItem[]][] {
  const groups = new Map<string | undefined, ProjectItem[]>();
  for (const p of projects) groups.set(p.company, [...(groups.get(p.company) ?? []), p]);
  return [...groups.entries()];
}

/** "https://www.linkedin.com/in/usuario/" → "linkedin.com/in/usuario" */
const shortUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const topLink = "group flex items-center gap-2 text-xs text-ink-2 hover:text-ink transition-colors";
const topIcon = "text-ink-3 group-hover:text-brand transition-colors";
const toggleBtn = "flex items-center gap-1.5 h-8 px-2.5 rounded-lg border border-line bg-surface text-[11px] font-mono font-medium uppercase tracking-wider text-ink-2 hover:text-ink hover:border-brand transition-colors";
const segment = (active: boolean) => `transition-colors ${active ? 'bg-brand/10 text-ink' : 'text-ink-3 hover:text-ink hover:bg-panel'}`;

const TAB_IDS = ["experience", "projects", "skills", "contact"] as const;
type TabId = (typeof TAB_IDS)[number];

export default function Home() {
  const { t, lang, experience, projects, categories, skills, skillText, testimonials } = usePortfolio();
  const { dark, toggle: toggleTheme } = useTheme();
  const toggleLang = useLang((s) => s.toggle);

  const [projectQuery, setProjectQuery] = useState("");
  const [techFilter, setTechFilter] = useState<string | null>(null);
  const [openSourceOnly, setOpenSourceOnly] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Pestaña y proyecto viven en la URL (#/?tab=projects&p=guardian) para poder compartir el enlace.
  const [params, setParams] = useSearchParams();
  const tabParam = params.get("tab") as TabId | null;
  const projectParam = params.get("p");
  const activeTab: TabId = tabParam && TAB_IDS.includes(tabParam) ? tabParam : projectParam ? "projects" : "experience";
  const selectedProject = projects.find(p => p.folder === projectParam) ?? projects[0];
  const activeCategory = selectedProject.category;

  const setActiveTab = (tab: TabId) =>
    setParams(prev => { prev.set("tab", tab); if (tab !== "projects") prev.delete("p"); return prev; }, { replace: true });
  const setActiveProject = (p: ProjectItem) =>
    setParams(prev => { prev.set("tab", "projects"); if (p.folder) prev.set("p", p.folder); return prev; }, { replace: true });

  const jumpToTech = (tech: string) => {
    setTechFilter(tech);
    setProjectQuery("");
    setOpenSourceOnly(false);
    const first = projects.find(p => p.tech.some(x => x.toLowerCase() === tech.toLowerCase()));
    if (first) setActiveProject(first);
    else setActiveTab("projects");
  };

  const hasSearchFilter = projectQuery.trim().length > 0 || techFilter !== null || openSourceOnly;

  const visibleProjects = useMemo(() => {
    const q = projectQuery.trim().toLowerCase();
    return projects.filter((p) => {
      if (!hasSearchFilter && p.category !== activeCategory) return false;
      if (openSourceOnly && !p.repos.some((r) => r.url.includes("github.com"))) return false;
      if (techFilter && !p.tech.some((x) => x.toLowerCase() === techFilter.toLowerCase())) return false;
      if (q) {
        const hay = `${p.name} ${p.type} ${p.company ?? ""} ${p.tech.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [projects, activeCategory, projectQuery, techFilter, openSourceOnly, hasSearchFilter]);

  const activeProject = visibleProjects.includes(selectedProject) ? selectedProject : (visibleProjects[0] ?? selectedProject);

  const copyEmail = () => {
    void navigator.clipboard?.writeText(CONTACT.email).then(() => {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    });
  };

  const tabs: { id: TabId; label: string; icon: JSX.Element; count?: number }[] = [
    { id: "experience", label: t.tabExperience, icon: <Briefcase size={15} /> },
    { id: "projects", label: t.tabProjects, icon: <Code2 size={15} />, count: projects.length },
    { id: "skills", label: t.tabStack, icon: <Cpu size={15} /> },
    { id: "contact", label: t.tabContact, icon: <Send size={15} /> },
  ];

  const stats = [
    { value: `${YEARS_EXPERIENCE}+`, label: t.statYears },
    { value: projects.length, label: t.statProjects },
    { value: new Set(experience.map(e => e.company)).size, label: t.statCompanies },
    { value: TECH_COUNT, label: t.statTechs },
  ];

  // Flechas izquierda/derecha para moverse entre pestañas (patrón WAI-ARIA tabs).
  const onTabKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const dir = e.key === "ArrowRight" ? 1 : -1;
    const next = tabs[(tabs.findIndex(x => x.id === activeTab) + dir + tabs.length) % tabs.length].id;
    setActiveTab(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  const whatsappUrl = `${CONTACT.whatsapp}?text=${encodeURIComponent(t.whatsappMsg)}`;

  return (
    <div className="min-h-[100dvh] md:h-screen w-full bg-base text-ink-2 font-sans flex flex-col md:overflow-hidden">

      {/* Barra superior: enlaces de contacto, idioma y tema */}
      <header className="h-12 border-b border-line bg-surface flex items-center justify-between gap-3 px-4 md:px-6 shrink-0">
        <div className="flex items-center gap-4 md:gap-6">
          <a href={`mailto:${CONTACT.email}`} className={topLink} aria-label={t.contactEmail}>
            <Mail size={15} className={topIcon} /> <span className="hidden lg:inline">{CONTACT.email}</span>
          </a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className={topLink} aria-label={t.contactWhatsapp}>
            <MessageCircle size={15} className={topIcon} /> <span className="hidden lg:inline">{CONTACT.phone}</span>
          </a>
          <a href={CONTACT.github} target="_blank" rel="noreferrer" className={topLink} aria-label="GitHub">
            <Github size={15} className={topIcon} /> <span className="hidden lg:inline">GitHub</span>
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className={topLink} aria-label="LinkedIn">
            <Linkedin size={15} className={topIcon} /> <span className="hidden lg:inline">LinkedIn</span>
          </a>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <div className="items-center gap-1.5 text-xs text-ink-3 hidden xl:flex mr-1">
            <MapPin size={13} /> {t.location}
          </div>
          <button onClick={toggleLang} className={toggleBtn} title={t.switchLang} aria-label={t.switchLang}>
            <Languages size={13} />
            <span className={lang === "es" ? "text-brand" : ""}>ES</span>
            <span className="text-ink-3">/</span>
            <span className={lang === "en" ? "text-brand" : ""}>EN</span>
          </button>
          <button
            onClick={toggleTheme}
            className={toggleBtn}
            title={dark ? t.themeLight : t.themeDark}
            aria-label={dark ? t.themeLight : t.themeDark}
          >
            {dark ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
      </header>

      <div className="flex flex-col md:flex-row flex-1 md:overflow-hidden">
        {/* Panel lateral (ancho fijo; perfil compacto arriba en móvil) */}
        <aside className="w-full md:w-64 xl:w-72 border-b md:border-b-0 md:border-r border-line bg-surface flex flex-col shrink-0 md:overflow-y-auto no-scrollbar">
          {/* Foto (solo escritorio): ocupa el alto que deja libre el resto del panel y se funde con él solo en el borde inferior */}
          <div className="hidden md:block relative w-full flex-1 min-h-[10rem] max-h-[36rem] overflow-hidden">
            <img src={img} alt="Alexis R. Sánchez" className="w-full h-full object-cover object-[center_40%]" />
            <div className="absolute inset-x-0 bottom-0 h-1/6 bg-gradient-to-t from-surface to-transparent" aria-hidden />
          </div>

          <div className="p-5 md:px-6 md:pt-2 md:pb-6 short:md:pb-4 flex flex-col shrink-0 gap-5 short:gap-4">
            <div className="flex items-center gap-4">
              <img src={img} alt="Alexis R. Sánchez" className="md:hidden w-20 h-20 rounded-xl object-cover object-[center_40%] border border-line shrink-0" />
              <div>
                <h1 className="text-ink text-xl font-bold tracking-tight leading-tight">Alexis Sánchez</h1>
                <p className="eyebrow text-brand mt-1">{t.role}</p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <p className="text-ink text-[15px] md:text-sm font-semibold leading-snug">
                {t.headline[0]}<span className="text-brand">{t.headline[1]}</span>{t.headline[2]}
              </p>
              <p className="text-ink-2 text-[13px] leading-relaxed">
                {t.bio}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {CONTACT.available && (
                <span className="badge badge-ok self-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden />
                  {t.available}
                </span>
              )}
              <button onClick={() => setActiveTab("contact")} className="btn btn-primary w-full">
                <Send size={15} aria-hidden /> {t.hireMe}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {stats.map(s => (
                <div key={s.label} className="flex items-baseline gap-2 md:block rounded-lg border border-line bg-panel/50 px-3 py-2 md:py-2.5 short:py-2">
                  <div className="text-ink text-lg md:text-xl font-bold leading-none tracking-tight">{s.value}</div>
                  <div className="eyebrow text-[10px] tracking-[0.08em] md:mt-1.5 truncate">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Contenido */}
        <main className="flex-1 min-w-0 flex flex-col md:overflow-hidden bg-base">

          {/* Pestañas */}
          <div
            role="tablist"
            aria-label={t.sectionsLabel}
            onKeyDown={onTabKeyDown}
            className="sticky top-0 z-30 md:static h-14 border-b border-line bg-surface flex items-center gap-1 shrink-0 px-2 md:px-6 overflow-x-auto no-scrollbar"
          >
            {tabs.map(tab => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-1 md:flex-none justify-center items-center gap-1.5 sm:gap-2 h-9 px-2 sm:px-3 md:px-4 rounded-lg text-[13px] font-semibold whitespace-nowrap ${segment(isActive)}`}
                >
                  <span aria-hidden className={`hidden sm:inline ${isActive ? 'text-brand' : ''}`}>{tab.icon}</span>
                  {tab.label}
                  {tab.count !== undefined && (
                    <span className={`hidden min-[360px]:inline text-[10px] font-mono font-semibold px-1.5 rounded-md ${isActive ? 'bg-brand/15 text-brand' : 'bg-panel text-ink-3'}`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* EXPERIENCIA */}
          {activeTab === "experience" && (
            <div role="tabpanel" id="panel-experience" aria-labelledby="tab-experience" className="md:h-full p-5 md:p-8 md:overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 min-[1400px]:grid-cols-4 gap-4 w-full">
                {experience.map((e) => (
                  <article key={e.id} className={`card relative flex flex-col p-5 ${e.current ? 'border-brand/50 ring-1 ring-brand/15' : ''}`}>
                    {e.current && (
                      <span className="absolute -top-2.5 right-4 rounded-full bg-surface">
                        <span className="badge badge-signal">{t.current}</span>
                      </span>
                    )}
                    <span className="eyebrow mb-3">{e.date}</span>
                    <h2 className="text-ink text-[17px] font-semibold leading-snug">{e.company}</h2>
                    <p className="text-brand text-sm font-medium mt-1">{e.role}</p>
                    <p className="text-ink-3 text-xs mt-0.5">{e.mode}</p>

                    <ul className="flex flex-col gap-2 mt-4 mb-5 flex-1">
                      {e.activities.map((a, i) => (
                         <li key={i} className="flex gap-2.5 text-ink-2 text-[13px] leading-snug">
                           <span className="mt-[7px] h-1 w-1 rounded-full bg-brand/70 shrink-0" aria-hidden />
                           <span>{a}</span>
                         </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {e.tech.slice(0, 5).map(tech => (
                        <button
                          key={tech}
                          type="button"
                          onClick={() => jumpToTech(tech)}
                          title={t.clickToFilter}
                          className="chip"
                        >
                          {tech}
                        </button>
                      ))}
                      {e.tech.length > 5 && (
                        <span className="chip bg-transparent text-ink-3">+{e.tech.length - 5}</span>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              {/* Certificaciones (solo si hay alguna en portfolio.ts) */}
              {CERTIFICATIONS.length > 0 && (
              <section className="mt-10 mb-2">
                <h2 className="eyebrow text-brand flex items-center gap-2 mb-3">
                  <Award size={13} aria-hidden /> {t.certifications}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                  {CERTIFICATIONS.map(c => (
                    <div key={c.id} className="card flex flex-col gap-1 px-4 py-3.5">
                      <span className="text-ink text-sm font-semibold leading-snug">{c.name}</span>
                      <span className="eyebrow">{c.issuer} · {c.date}</span>
                      {c.url && (
                        <a href={c.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-brand hover:underline mt-1 w-fit">
                          {t.viewCredential} <ArrowUpRight size={12} aria-hidden />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </section>
              )}
            </div>
          )}

          {/* PROYECTOS (lista y detalle, con búsqueda y filtros) */}
          {activeTab === "projects" && (
            <div role="tabpanel" id="panel-projects" aria-labelledby="tab-projects" className="flex flex-col lg:flex-row md:h-full w-full md:overflow-y-auto lg:overflow-hidden">
              {/* Lista */}
              <div className="w-full lg:w-80 xl:w-96 border-b lg:border-b-0 lg:border-r border-line bg-surface/80 flex flex-col shrink-0 lg:overflow-y-auto no-scrollbar">
                <div className="lg:sticky top-0 z-20 shrink-0 bg-surface border-b border-line">
                  {/* Categorías */}
                  <div className="grid grid-cols-3 gap-1 p-2">
                    {categories.map(cat => {
                      const isActive = !hasSearchFilter && activeCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          aria-pressed={isActive}
                          onClick={() => {
                            setProjectQuery("");
                            setTechFilter(null);
                            setOpenSourceOnly(false);
                            setActiveProject(projects.find(p => p.category === cat.id) ?? activeProject);
                          }}
                          className={`flex items-center justify-center gap-1.5 h-9 px-1 rounded-lg text-xs lg:text-[11px] xl:text-xs font-semibold min-w-0 ${segment(isActive)}`}
                        >
                          <span className="truncate">{cat.label}</span>
                          <span className={`font-mono text-[10px] ${isActive ? 'text-brand' : ''}`}>
                            {projects.filter(p => p.category === cat.id).length}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Buscador y filtro de código abierto */}
                  <div className="flex items-center gap-2 px-2 pb-2">
                    <div className="flex items-center gap-2 flex-1 min-w-0 bg-panel border border-line rounded-lg px-3 h-9 focus-within:border-brand transition-colors">
                      <Search size={14} className="text-ink-3 shrink-0" aria-hidden />
                      <input
                        type="text"
                        value={projectQuery}
                        onChange={(e) => setProjectQuery(e.target.value)}
                        placeholder={t.searchProjects}
                        aria-label={t.searchProjects}
                        className="w-full bg-transparent text-[13px] text-ink placeholder:text-ink-3 focus:outline-none"
                      />
                      {projectQuery && (
                        <button type="button" onClick={() => setProjectQuery("")} aria-label={t.clearFilter} className="text-ink-3 hover:text-ink">
                          <X size={13} />
                        </button>
                      )}
                    </div>
                    <button
                      type="button"
                      aria-pressed={openSourceOnly}
                      onClick={() => setOpenSourceOnly((v) => !v)}
                      title={t.openSourceOnly}
                      className={`shrink-0 h-9 px-3 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1.5 transition-colors ${
                        openSourceOnly
                          ? 'bg-brand/10 border-brand/60 text-brand'
                          : 'bg-panel border-line text-ink-2 hover:text-ink hover:border-line-2'
                      }`}
                    >
                      <Github size={13} aria-hidden />
                      <span className="hidden xl:inline">{t.openSourceOnly}</span>
                    </button>
                  </div>

                  {techFilter && (
                    <div className="flex items-center justify-between gap-2 px-3 pb-2.5 text-[11px]">
                      <span className="text-ink-3 truncate">
                        {t.filteringBy}: <b className="text-brand font-semibold">{techFilter}</b> ({visibleProjects.length})
                      </span>
                      <button type="button" onClick={() => setTechFilter(null)} className="shrink-0 text-ink-2 hover:text-brand underline underline-offset-2">
                        {t.clearFilter}
                      </button>
                    </div>
                  )}
                </div>

                {/* Móvil: tira horizontal */}
                <div className="lg:hidden flex gap-2 overflow-x-auto no-scrollbar px-4 py-3">
                  {visibleProjects.map(p => (
                    <button
                      key={p.id}
                      aria-pressed={activeProject.id === p.id}
                      onClick={() => setActiveProject(p)}
                      className={`shrink-0 px-3 h-9 rounded-lg border text-[13px] font-semibold whitespace-nowrap transition-colors ${
                        activeProject.id === p.id
                          ? 'border-brand/60 bg-brand/10 text-ink'
                          : 'border-line bg-surface text-ink-2'
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                  {visibleProjects.length === 0 && (
                    <span className="text-xs text-ink-3 py-2">{t.noProjectsMatch}</span>
                  )}
                </div>

                {/* Escritorio: lista agrupada por empresa */}
                <div className="hidden lg:block">
                {visibleProjects.length === 0 ? (
                  <div className="px-6 py-10 text-center flex flex-col items-center gap-2">
                    <span className="text-xs text-ink-3">{t.noProjectsMatch}</span>
                    <button
                      type="button"
                      onClick={() => { setProjectQuery(""); setTechFilter(null); setOpenSourceOnly(false); }}
                      className="text-xs font-semibold text-brand hover:underline"
                    >
                      {t.clearFilter}
                    </button>
                  </div>
                ) : (
                  groupByCompany(visibleProjects).map(([company, items]) => (
                    <div key={company ?? "none"} className="shrink-0">
                      {company && (
                        <div className="flex items-center justify-between px-5 py-2 bg-panel/60 border-b border-line">
                          <span className="eyebrow text-brand truncate">{company}</span>
                          <span className="eyebrow">{items.length}</span>
                        </div>
                      )}
                      {items.map(p => {
                        const isPublic = p.repos.some((r) => r.url.includes("github.com"));
                        const isActive = activeProject.id === p.id;
                        return (
                          <button
                            key={p.id}
                            aria-pressed={isActive}
                            onClick={() => setActiveProject(p)}
                            className={`w-full text-left px-5 py-3 shrink-0 flex flex-col justify-center relative group border-b border-line/70 transition-colors ${
                              isActive ? 'bg-brand/10' : 'hover:bg-panel/70'
                            }`}
                          >
                            {isActive && (
                              <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-brand" aria-hidden />
                            )}
                            <span className="flex items-center justify-between gap-2 w-full">
                              <span className={`text-sm font-semibold truncate ${isActive ? 'text-ink' : 'text-ink-2 group-hover:text-ink'}`}>{p.name}</span>
                              {isPublic && <Github size={13} className="text-brand/80 shrink-0" aria-label="GitHub" />}
                            </span>
                            <span className="text-ink-3 text-xs truncate w-full mt-0.5">{p.type}</span>
                          </button>
                        );
                      })}
                    </div>
                  ))
                )}
                </div>
              </div>
              {/* Detalle */}
              <ProjectDetailPane key={activeProject.id} project={activeProject} onSelectTech={jumpToTech} />
            </div>
          )}

          {/* STACK */}
          {activeTab === "skills" && (
            <div role="tabpanel" id="panel-skills" aria-labelledby="tab-skills" className="md:h-full p-5 md:p-8 md:overflow-y-auto">
              {/* Principales */}
              <section className="mb-6">
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <h2 className="eyebrow text-brand">{t.featured}</h2>
                  <span className="eyebrow text-right">{t.usedIn}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                  {FEATURED_SKILLS.map(name => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => jumpToTech(name)}
                      title={t.clickToFilter}
                      className="card card-link flex items-center justify-between gap-3 px-3.5 py-3 text-left"
                    >
                      <span className="text-ink text-sm 2xl:text-base font-semibold truncate">{name}</span>
                      <span className="text-brand font-mono text-xs 2xl:text-sm font-semibold shrink-0">{SKILL_USAGE[name] ?? t.workOnly}</span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Resto por categoría, ordenado por uso. Columnas tipo mosaico: cada categoría ocupa solo su alto */}
              <div className="columns-1 sm:columns-2 lg:columns-3 2xl:columns-4 gap-x-4 w-full">
                {skills.map(s => (
                  <section key={s.label} className="card break-inside-avoid mb-4 p-4">
                    <h3 className="eyebrow text-brand mb-3">{skillText(s.label)}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {s.items
                        .filter(i => !FEATURED_SKILLS.includes(i))
                        .sort((a, b) => (SKILL_USAGE[b] ?? 0) - (SKILL_USAGE[a] ?? 0))
                        .map(i => {
                          const canFilter = projects.some(p => p.tech.some(x => x.toLowerCase() === i.toLowerCase()));
                          const body = (
                            <>
                              {skillText(i)}
                              {SKILL_USAGE[i] !== undefined && (
                                <span className="text-ink-3 font-mono text-[10px] 2xl:text-[11px]">{SKILL_USAGE[i]}</span>
                              )}
                            </>
                          );
                          return canFilter ? (
                            <button key={i} type="button" onClick={() => jumpToTech(i)} title={t.clickToFilter} className="chip font-sans text-xs 2xl:text-[13px]">
                              {body}
                            </button>
                          ) : (
                            <span key={i} className="chip font-sans text-xs 2xl:text-[13px] cursor-default">
                              {body}
                            </span>
                          );
                        })}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          )}

          {/* CONTACTO + TESTIMONIOS (la sección de testimonios solo aparece si hay alguno en portfolio.ts) */}
          {activeTab === "contact" && (
            <div role="tabpanel" id="panel-contact" aria-labelledby="tab-contact" className="md:h-full p-5 py-8 md:p-8 lg:p-12 md:overflow-y-auto">
              <div className="max-w-3xl">
                {CONTACT.available && (
                  <span className="badge badge-ok mb-5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> {t.available}
                  </span>
                )}
                <h2 className="text-3xl md:text-4xl text-ink font-bold tracking-tight">{t.contactTitle}</h2>
                <p className="text-ink-2 text-[15px] leading-relaxed mt-3 max-w-2xl">{t.contactText}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
                  <ContactCard primary external href={whatsappUrl} icon={<MessageCircle size={18} />} label={t.contactWhatsapp} value={CONTACT.phone} />
                  <ContactCard
                    href={`mailto:${CONTACT.email}`}
                    icon={<Mail size={18} />}
                    label={t.contactEmail}
                    value={CONTACT.email}
                    action={
                      <button
                        type="button"
                        onClick={copyEmail}
                        title={copiedEmail ? t.copiedEmail : t.copyEmail}
                        aria-label={copiedEmail ? t.copiedEmail : t.copyEmail}
                        className="relative z-10 shrink-0 h-8 w-8 rounded-lg border border-line flex items-center justify-center text-ink-3 hover:text-brand hover:border-brand transition-colors"
                      >
                        {copiedEmail ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                      </button>
                    }
                  />
                  <ContactCard href={`tel:+52${CONTACT.phone.replace(/\s/g, "")}`} icon={<Phone size={18} />} label={t.contactPhone} value={CONTACT.phone} />
                  <ContactCard external href={CONTACT.linkedin} icon={<Linkedin size={18} />} label="LinkedIn" value={shortUrl(CONTACT.linkedin)} />
                  <ContactCard external href={CONTACT.github} icon={<Github size={18} />} label="GitHub" value={shortUrl(CONTACT.github)} />
                </div>

                {testimonials.length > 0 && (
                  <>
                    <h3 className="eyebrow text-brand flex items-center gap-2 mt-12 mb-3">
                      <Quote size={13} aria-hidden /> {t.testimonials}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {testimonials.map(x => (
                        <figure key={x.id} className="card flex flex-col p-5">
                          <blockquote className="text-ink-2 text-[13px] leading-relaxed flex-1">“{x.quote}”</blockquote>
                          <figcaption className="mt-4 pt-3 border-t border-line">
                            <div className="text-ink text-sm font-semibold">{x.author}</div>
                            <div className="eyebrow mt-0.5">{x.role} · {x.company}</div>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
