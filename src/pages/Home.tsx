import { useState, useEffect, useMemo, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { Mail, MapPin, Github, Linkedin, ExternalLink, GitBranch, ChevronRight, ChevronLeft, Cpu, Code2, Briefcase, X, Sun, Moon, Languages, MessageCircle, Phone, Award, Quote, Send, Search, Lock, Copy, Check, FolderCode } from "lucide-react";
import { CERTIFICATIONS, CONTACT, FEATURED_SKILLS, SKILL_USAGE, TECH_COUNT, YEARS_EXPERIENCE, type ProjectItem } from "@/data/portfolio";
import { usePortfolio } from "@/data/i18n";
import { useTheme } from "@/stores/useTheme";
import { useLang } from "@/stores/useLang";
import img from "../assets/yo.webp";

const _projImages = import.meta.glob(
  "../assets/projects/**/*.{png,jpg,jpeg,webp,gif,svg}",
  { eager: true }
) as Record<string, { default: string }>;

function getProjectImages(folder: string): string[] {
  if (!folder) return [];
  return Object.entries(_projImages)
    .filter(([path]) => path.includes(`/projects/${folder}/`))
    .map(([, mod]) => mod.default);
}

function ProjectDetailPane({ project, onSelectTech }: { project: ProjectItem; onSelectTech: (tech: string) => void }) {
  const { t } = usePortfolio();
  const [imgIdx, setImgIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const images = getProjectImages(project.folder ?? "");
  const hasPublicRepo = project.repos.some((r) => r.url.includes("github.com"));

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
      <div className="w-full lg:w-2/3 p-5 md:p-8 lg:px-12 lg:py-8 flex justify-center bg-base lg:overflow-y-auto no-scrollbar">
        <div className="w-full max-w-2xl flex flex-col justify-start">

          {/* Header */}
          <div className="shrink-0">
            <div className="flex items-start justify-between gap-4">
              <h2 className="text-2xl md:text-3xl text-ink font-semibold tracking-tight">{project.name}</h2>
              {hasPublicRepo && (
                <span className="shrink-0 inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-brand bg-brand/10 border border-brand/30 rounded-md px-2 py-1 mt-1">
                  <Github size={12} aria-hidden /> Open source
                </span>
              )}
            </div>
            <div className="text-brand text-[10px] font-mono uppercase tracking-widest mb-4 mt-1 pb-3 border-b border-line">
              {project.type}
              {project.company && <span className="text-ink-3"> // {project.company}</span>}
            </div>
          </div>

          {/* Image Viewer or clean placeholder when no screenshots yet */}
          {images.length > 0 ? (
            <div className="shrink min-h-0 flex flex-col gap-2 mt-1 mb-5">
              <div
                role="button"
                tabIndex={0}
                aria-label={t.openImage}
                className="w-full shrink min-h-0 max-h-[260px] md:max-h-[300px] xl:max-h-[360px] bg-panel border border-line rounded-md relative flex items-center justify-center p-2 group overflow-hidden cursor-pointer"
                onClick={() => setIsFullscreen(true)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setIsFullscreen(true); } }}
              >
                 <img src={images[imgIdx]} alt={`${project.name} — ${imgIdx + 1}/${images.length}`} decoding="async" className="max-w-full max-h-full object-contain group-hover:opacity-80 transition-opacity" />

                 {images.length > 1 && (
                   <>
                     <button
                       aria-label={t.prevImage}
                       onClick={(e) => { e.stopPropagation(); setImgIdx((i) => (i - 1 + images.length) % images.length); }}
                       className="absolute left-3 top-1/2 -translate-y-1/2 bg-surface/90 p-1.5 border border-line rounded text-ink lg:opacity-0 group-hover:opacity-100 transition-opacity hover:border-brand"
                     >
                       <ChevronLeft size={16} />
                     </button>
                     <button
                       aria-label={t.nextImage}
                       onClick={(e) => { e.stopPropagation(); setImgIdx((i) => (i + 1) % images.length); }}
                       className="absolute right-3 top-1/2 -translate-y-1/2 bg-surface/90 p-1.5 border border-line rounded text-ink lg:opacity-0 group-hover:opacity-100 transition-opacity hover:border-brand"
                     >
                       <ChevronRight size={16} />
                     </button>
                   </>
                 )}
              </div>
              {images.length > 1 && (
                <div className="flex items-center justify-between px-1 shrink-0">
                  <div className="text-[10px] font-mono text-ink-3 uppercase tracking-widest">
                    IMG {imgIdx + 1} // {images.length}
                  </div>
                  <div className="flex gap-1.5">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        aria-label={`${t.goToImage} ${i + 1}`}
                        aria-current={imgIdx === i}
                        onClick={() => setImgIdx(i)}
                        className={`w-1.5 h-1.5 border transition-colors ${imgIdx === i ? 'bg-brand border-brand' : 'bg-transparent border-line-2 hover:border-ink-3'}`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="w-full h-36 bg-surface border border-dashed border-line-2 rounded-md flex flex-col items-center justify-center gap-2 mb-5 px-6 text-center">
              <FolderCode size={26} className="text-brand/70" aria-hidden />
              <span className="text-xs font-medium text-ink-2">{t.noPreview}</span>
              <div className="flex items-center gap-3 mt-1">
                {project.repos[0] && (
                  <a href={project.repos[0].url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[11px] font-mono text-brand hover:underline">
                    <GitBranch size={12} aria-hidden /> {project.repos[0].label}
                  </a>
                )}
                {project.url && (
                  <a href={project.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[11px] font-mono text-ink-2 hover:text-ink hover:underline">
                    <ExternalLink size={12} aria-hidden /> {t.visitSite}
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Description + full tech stack + links */}
          <div className="shrink-0">
            <p className="text-ink-2 text-sm mb-6 leading-relaxed">
              {project.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-line">
              <div>
                <h3 className="text-[10px] font-mono uppercase text-ink-3 tracking-widest mb-3">{t.techStack}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map(tech => (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => onSelectTech(tech)}
                      title={t.clickToFilter}
                      className="text-[11px] font-mono text-ink-2 bg-surface border border-line rounded px-2 py-1 hover:border-brand hover:text-ink transition-colors"
                    >
                      {tech}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[10px] font-mono uppercase text-ink-3 tracking-widest mb-3">{t.links}</h3>
                <div className="flex flex-col gap-2.5">
                  {project.repos.map(r => (
                    <a key={r.label} href={r.url} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 text-xs text-ink-2 hover:text-brand transition-colors w-fit group truncate max-w-full">
                      <GitBranch size={14} className="text-ink-3 group-hover:text-brand shrink-0" /> <span className="truncate">{r.label}</span>
                    </a>
                  ))}
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 text-xs text-ink-2 hover:text-ink transition-colors w-fit group truncate max-w-full">
                      <ExternalLink size={14} className="text-ink-3 group-hover:text-brand shrink-0" /> <span className="truncate">{t.visitSite}</span>
                    </a>
                  )}
                  {project.repos.length === 0 && !project.url && (
                    <span className="inline-flex items-center gap-2 text-xs text-ink-3">
                      <Lock size={13} aria-hidden /> {t.privateRepo}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* FULLSCREEN LIGHTBOX */}
      {isFullscreen && images.length > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={project.name}
          className="fixed inset-0 z-50 bg-overlay/90 flex items-center justify-center p-4 md:p-12 animate-in fade-in duration-200 backdrop-blur-sm"
          onClick={() => setIsFullscreen(false)}
        >
          <button
            autoFocus
            aria-label={t.closeImage}
            className="absolute top-3 right-3 md:top-6 md:right-6 text-white/60 hover:text-white transition-colors p-2"
            onClick={() => setIsFullscreen(false)}
          >
            <X size={24} />
          </button>

          <img
            src={images[imgIdx]}
            alt={`${project.name} — ${imgIdx + 1}/${images.length}`}
            className="max-w-full max-h-full object-contain border border-white/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

          {images.length > 1 && (
            <>
              <button
                aria-label={t.prevImage}
                onClick={(e) => { e.stopPropagation(); setImgIdx((i) => (i - 1 + images.length) % images.length); }}
                className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 bg-black/60 p-2 md:p-3 border border-white/15 text-white/70 hover:text-white hover:border-brand transition-colors"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                aria-label={t.nextImage}
                onClick={(e) => { e.stopPropagation(); setImgIdx((i) => (i + 1) % images.length); }}
                className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 bg-black/60 p-2 md:p-3 border border-white/15 text-white/70 hover:text-white hover:border-brand transition-colors"
              >
                <ChevronRight size={24} />
              </button>

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-white/70 uppercase tracking-widest bg-black/60 px-4 py-2 border border-white/15">
                {imgIdx + 1} / {images.length}
              </div>
            </>
          )}
        </div>
      )}
    </>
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

const topLink = "flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-ink-2 hover:text-ink transition-colors group";
const topIcon = "text-ink-3 group-hover:text-brand transition-colors";
const toggleBtn = "flex items-center gap-1.5 h-7 px-2.5 border border-line rounded-md text-[10px] font-mono uppercase tracking-widest text-ink-2 hover:text-ink hover:border-brand transition-colors";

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
    { id: "experience", label: t.tabExperience, icon: <Briefcase size={14} /> },
    { id: "projects", label: t.tabProjects, icon: <Code2 size={14} />, count: projects.length },
    { id: "skills", label: t.tabStack, icon: <Cpu size={14} /> },
    { id: "contact", label: t.tabContact, icon: <Send size={14} /> },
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

      {/* Topbar (Contact Links + toggles) */}
      <header className="h-11 border-b border-line bg-surface flex items-center justify-between gap-3 px-4 md:px-6 shrink-0">
        <div className="flex items-center gap-4 md:gap-6">
          <a href={`mailto:${CONTACT.email}`} className={topLink} aria-label={t.contactEmail}>
            <Mail size={14} className={topIcon} /> <span className="hidden lg:inline">{CONTACT.email.split("@")[0]}</span>
          </a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className={topLink} aria-label={t.contactWhatsapp}>
            <MessageCircle size={14} className={topIcon} /> <span className="hidden lg:inline">{CONTACT.phone}</span>
          </a>
          <a href={CONTACT.github} target="_blank" rel="noreferrer" className={topLink} aria-label="GitHub">
            <Github size={14} className={topIcon} /> <span className="hidden lg:inline">asanchezx96</span>
          </a>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className={topLink} aria-label="LinkedIn">
            <Linkedin size={14} className={topIcon} /> <span className="hidden lg:inline">asanchezx96</span>
          </a>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <div className="items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-ink-3 hidden md:flex">
            <MapPin size={12} /> {t.location}
          </div>
          <button onClick={toggleLang} className={toggleBtn} title={t.switchLang} aria-label={t.switchLang}>
            <Languages size={12} />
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
            {dark ? <Sun size={13} /> : <Moon size={13} />}
          </button>
        </div>
      </header>

      <div className="flex flex-col md:flex-row flex-1 md:overflow-hidden">
        {/* Sidebar (Fixed Width; perfil compacto arriba en móvil) */}
        <aside className="w-full md:w-64 xl:w-72 border-b md:border-b-0 md:border-r border-line bg-surface flex flex-col shrink-0 md:overflow-hidden">
          {/* Profile */}
          <div className="md:border-b border-line flex flex-col shrink-0">
            <div className="hidden md:block w-full aspect-[4/3] overflow-hidden border-b border-line">
              <img src={img} alt="Alexis R. Sánchez" className="w-full h-full object-cover object-[center_30%]" />
            </div>
            <div className="px-5 pt-5 md:p-6 flex items-center gap-4">
              <img src={img} alt="Alexis R. Sánchez" className="md:hidden w-16 h-16 rounded-full object-cover object-[center_30%] border border-line shrink-0" />
              <div>
                <h1 className="text-ink font-semibold text-base tracking-wide uppercase">Alexis Sánchez</h1>
                <h2 className="text-brand text-[10px] font-mono uppercase tracking-widest mt-1">{t.role}</h2>
              </div>
            </div>
          </div>

          {/* Overview Info */}
          <div className="p-5 md:p-6 flex flex-col flex-1 min-h-0 gap-5 md:gap-0">
            <div className="flex flex-col gap-3">
              <h3 className="text-ink text-sm md:text-xs font-medium leading-relaxed">
                {t.headline[0]}<span className="text-brand">{t.headline[1]}</span>{t.headline[2]}
              </h3>
              <p className="text-ink-2 text-xs md:text-[11px] leading-relaxed md:line-clamp-4">
                {t.bio}
              </p>
              {CONTACT.available && (
                <div className="flex items-center justify-between gap-3 mt-1">
                  <span className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-ink-2">
                    <span className="relative flex w-2 h-2">
                      <span className="absolute inset-0 rounded-full bg-emerald-500 opacity-60 animate-ping" />
                      <span className="relative w-2 h-2 rounded-full bg-emerald-500" />
                    </span>
                    {t.available}
                  </span>
                  <button
                    onClick={() => setActiveTab("contact")}
                    className="shrink-0 text-[10px] font-mono uppercase tracking-widest text-brand border border-brand/40 hover:bg-brand/10 rounded-md px-2.5 py-1 transition-colors"
                  >
                    {t.hireMe}
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-y-4 gap-x-3 pt-4 md:pt-5 md:mt-auto border-t border-line shrink-0">
              <div>
                <div className="text-ink font-mono text-lg">{YEARS_EXPERIENCE}+</div>
                <div className="text-[10px] text-ink-3 uppercase tracking-widest mt-0.5">{t.statYears}</div>
              </div>
              <div>
                <div className="text-ink font-mono text-lg">{projects.length}</div>
                <div className="text-[10px] text-ink-3 uppercase tracking-widest mt-0.5">{t.statProjects}</div>
              </div>
              <div>
                <div className="text-ink font-mono text-lg">{new Set(experience.map(e => e.company)).size}</div>
                <div className="text-[10px] text-ink-3 uppercase tracking-widest mt-0.5">{t.statCompanies}</div>
              </div>
              <div>
                <div className="text-ink font-mono text-lg">{TECH_COUNT}</div>
                <div className="text-[10px] text-ink-3 uppercase tracking-widest mt-0.5">{t.statTechs}</div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col md:overflow-hidden bg-base">

          {/* Horizontal Tabs */}
          <div
            role="tablist"
            aria-label={t.sectionsLabel}
            onKeyDown={onTabKeyDown}
            className="sticky top-0 z-30 md:static h-12 border-b border-line bg-surface/95 backdrop-blur md:bg-surface flex items-center shrink-0 px-1 md:px-4 overflow-x-auto no-scrollbar"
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
                  className={`flex flex-1 md:flex-none justify-center items-center gap-1.5 sm:gap-2 h-full px-1.5 sm:px-3 md:px-6 text-[11px] md:text-xs font-semibold uppercase tracking-[0.04em] sm:tracking-[0.1em] md:tracking-[0.15em] whitespace-nowrap transition-colors relative ${
                    isActive
                      ? 'text-ink'
                      : 'text-ink-3 hover:text-ink-2'
                  }`}
                >
                  <span aria-hidden className={`hidden sm:inline ${isActive ? 'text-brand' : 'text-ink-3'}`}>{tab.icon}</span>
                  {tab.label}
                  {tab.count !== undefined && (
                    <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${isActive ? 'bg-brand/15 text-brand' : 'bg-panel text-ink-3'}`}>
                      {tab.count}
                    </span>
                  )}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 w-full h-[2px] bg-brand" />
                  )}
                </button>
              );
            })}
          </div>

          {/* EXPERIENCE */}
          {activeTab === "experience" && (
            <div role="tabpanel" id="panel-experience" aria-labelledby="tab-experience" className="md:h-full py-5 md:py-5 px-5 md:px-8 lg:px-10 md:overflow-y-auto no-scrollbar">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-8 w-full">
                {experience.map((e) => (
                  <div key={e.id} className="relative flex flex-col border-l border-line pl-5">
                    {e.current && (
                      <div className="absolute -left-[2px] top-0 w-[3px] h-4 bg-brand" title={t.currentJob}></div>
                    )}
                    <span className="text-brand text-[10px] font-mono tracking-widest uppercase mb-1.5">{e.date}</span>
                    <h3 className="text-ink text-base font-semibold leading-snug">{e.company}</h3>
                    <h4 className="text-ink-3 text-sm mt-0.5 mb-3">{e.role}</h4>

                    <div className="flex flex-col gap-1.5 mb-4 flex-1">
                      {e.activities.map((a, i) => (
                         <div key={i} className="text-ink-2 text-xs leading-snug flex gap-2">
                           <ChevronRight size={14} className="text-brand/50 shrink-0 mt-[2px]" />
                           <span>{a}</span>
                         </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {e.tech.slice(0, 5).map(tech => (
                        <button
                          key={tech}
                          type="button"
                          onClick={() => jumpToTech(tech)}
                          className="text-[10px] font-mono tracking-wider uppercase text-ink-2 bg-panel border border-line rounded px-2 py-0.5 hover:border-brand hover:text-ink transition-colors"
                        >
                          {tech}
                        </button>
                      ))}
                      {e.tech.length > 5 && (
                        <span className="text-[10px] font-mono tracking-wider uppercase text-ink-3 bg-surface border border-line rounded px-2 py-0.5">+{e.tech.length - 5}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Certificaciones (solo si hay alguna en portfolio.ts) */}
              {CERTIFICATIONS.length > 0 && (
              <div className="mt-10 mb-2">
                <h3 className="flex items-center gap-2 text-brand text-[10px] 2xl:text-xs font-mono uppercase tracking-[0.2em] mb-3 pb-1.5 border-b border-line">
                  <Award size={13} aria-hidden /> {t.certifications}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                  {CERTIFICATIONS.map(c => (
                    <div key={c.id} className="flex flex-col gap-1 bg-surface border border-line rounded-md px-4 py-3 hover:border-brand transition-colors">
                      <span className="text-ink text-sm font-semibold leading-snug">{c.name}</span>
                      <span className="text-ink-3 text-[10px] font-mono uppercase tracking-widest">{c.issuer} · {c.date}</span>
                      {c.url && (
                        <a href={c.url} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-[11px] text-ink-2 hover:text-brand transition-colors mt-1 w-fit">
                          <ExternalLink size={12} aria-hidden /> {t.viewCredential}
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              )}
            </div>
          )}

          {/* PROJECTS (Master-Detail with Search, Open-Source & Tech Filters) */}
          {activeTab === "projects" && (
            <div role="tabpanel" id="panel-projects" aria-labelledby="tab-projects" className="flex flex-col lg:flex-row md:h-full w-full md:overflow-y-auto lg:overflow-hidden no-scrollbar">
              {/* Project List */}
              <div className="w-full lg:w-1/3 border-b lg:border-b-0 lg:border-r border-line bg-surface flex flex-col shrink-0 lg:overflow-y-auto no-scrollbar">
                {/* Category selector */}
                <div className="lg:sticky top-0 z-20 shrink-0 bg-surface border-b border-line">
                  <div className="grid grid-cols-3 border-b border-line">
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
                          className={`relative py-3 text-[11px] font-mono uppercase tracking-widest transition-colors ${
                            isActive ? 'text-ink' : 'text-ink-3 hover:text-ink-2'
                          }`}
                        >
                          {cat.label}
                          <span className={`ml-1.5 ${isActive ? 'text-brand' : 'text-ink-3'}`}>
                            {projects.filter(p => p.category === cat.id).length}
                          </span>
                          {isActive && <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand"></div>}
                        </button>
                      );
                    })}
                  </div>

                  {/* Search + Open-Source toggle */}
                  <div className="flex items-center gap-2 px-3 py-2 bg-surface">
                    <div className="flex items-center gap-2 flex-1 min-w-0 bg-panel border border-line rounded-md px-2.5 h-8 focus-within:border-brand transition-colors">
                      <Search size={13} className="text-ink-3 shrink-0" aria-hidden />
                      <input
                        type="text"
                        value={projectQuery}
                        onChange={(e) => setProjectQuery(e.target.value)}
                        placeholder={t.searchProjects}
                        aria-label={t.searchProjects}
                        className="w-full bg-transparent text-xs text-ink placeholder:text-ink-3 focus:outline-none"
                      />
                      {projectQuery && (
                        <button type="button" onClick={() => setProjectQuery("")} aria-label={t.clearFilter} className="text-ink-3 hover:text-ink">
                          <X size={12} />
                        </button>
                      )}
                    </div>
                    <button
                      type="button"
                      aria-pressed={openSourceOnly}
                      onClick={() => setOpenSourceOnly((v) => !v)}
                      title={t.openSourceOnly}
                      className={`shrink-0 h-8 px-2.5 rounded-md border text-[10px] font-mono uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors ${
                        openSourceOnly
                          ? 'bg-brand/15 border-brand text-brand'
                          : 'bg-panel border-line text-ink-2 hover:text-ink hover:border-line-2'
                      }`}
                    >
                      <Github size={12} aria-hidden />
                      <span className="hidden xl:inline">{t.openSourceOnly}</span>
                    </button>
                  </div>

                  {techFilter && (
                    <div className="flex items-center justify-between gap-2 px-3 pb-2 text-[10px] font-mono">
                      <span className="text-ink-3 truncate">
                        {t.filteringBy}: <b className="text-brand">{techFilter}</b> ({visibleProjects.length})
                      </span>
                      <button type="button" onClick={() => setTechFilter(null)} className="text-ink-2 hover:text-brand underline">
                        {t.clearFilter}
                      </button>
                    </div>
                  )}
                </div>

                {/* Mobile horizontal strip */}
                <div className="lg:hidden flex gap-2 overflow-x-auto no-scrollbar px-4 py-3">
                  {visibleProjects.map(p => (
                    <button
                      key={p.id}
                      aria-pressed={activeProject.id === p.id}
                      onClick={() => setActiveProject(p)}
                      className={`shrink-0 px-3 py-2 rounded-md border text-xs font-semibold whitespace-nowrap transition-colors ${
                        activeProject.id === p.id
                          ? 'border-brand bg-brand/10 text-ink'
                          : 'border-line text-ink-2'
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                  {visibleProjects.length === 0 && (
                    <span className="text-xs text-ink-3 py-2">{t.noProjectsMatch}</span>
                  )}
                </div>

                {/* Desktop project list grouped by company */}
                <div className="hidden lg:block">
                {visibleProjects.length === 0 ? (
                  <div className="px-6 py-10 text-center flex flex-col items-center gap-2">
                    <span className="text-xs text-ink-3">{t.noProjectsMatch}</span>
                    <button
                      type="button"
                      onClick={() => { setProjectQuery(""); setTechFilter(null); setOpenSourceOnly(false); }}
                      className="text-xs font-mono text-brand hover:underline"
                    >
                      {t.clearFilter}
                    </button>
                  </div>
                ) : (
                  groupByCompany(visibleProjects).map(([company, items]) => (
                    <div key={company ?? "none"} className="shrink-0">
                      {company && (
                        <div className="flex items-center justify-between px-5 py-2 bg-panel border-b border-line text-[10px] font-mono uppercase tracking-widest text-brand">
                          <span className="truncate">{company}</span>
                          <span className="text-ink-3">{items.length}</span>
                        </div>
                      )}
                      {items.map(p => {
                        const isPublic = p.repos.some((r) => r.url.includes("github.com"));
                        return (
                          <button
                            key={p.id}
                            aria-pressed={activeProject.id === p.id}
                            onClick={() => setActiveProject(p)}
                            className={`w-full text-left px-5 py-3.5 shrink-0 flex flex-col justify-center relative group border-b border-line transition-colors ${
                              activeProject.id === p.id
                                ? 'bg-brand/10'
                                : 'hover:bg-panel'
                            }`}
                          >
                            {activeProject.id === p.id && (
                              <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand"></div>
                            )}
                            <span className="flex items-center justify-between gap-2 w-full">
                              <span className={`text-sm font-semibold truncate ${activeProject.id === p.id ? 'text-ink' : 'text-ink-2 group-hover:text-ink'}`}>{p.name}</span>
                              {isPublic && <Github size={12} className="text-brand/80 shrink-0" aria-label="GitHub" />}
                            </span>
                            <span className="text-ink-3 font-mono text-[10px] uppercase tracking-widest truncate w-full mt-0.5">{p.type}</span>
                          </button>
                        );
                      })}
                    </div>
                  ))
                )}
                </div>
              </div>
              {/* Project Detail */}
              <ProjectDetailPane key={activeProject.id} project={activeProject} onSelectTech={jumpToTech} />
            </div>
          )}

          {/* STACK / SKILLS */}
          {activeTab === "skills" && (
            <div role="tabpanel" id="panel-skills" aria-labelledby="tab-skills" className="md:h-full py-5 md:py-4 2xl:py-5 px-5 md:px-8 lg:px-10 md:overflow-y-auto no-scrollbar bg-base">
              {/* Destacados */}
              <div className="mb-5 2xl:mb-6">
                <div className="flex items-baseline justify-between mb-2 pb-1.5 border-b border-line">
                  <h3 className="text-brand text-[10px] 2xl:text-xs font-mono uppercase tracking-[0.2em]">{t.featured}</h3>
                  <span className="text-ink-3 text-[10px] 2xl:text-xs font-mono uppercase tracking-widest">{t.usedIn}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {FEATURED_SKILLS.map(name => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => jumpToTech(name)}
                      title={t.clickToFilter}
                      className="flex-1 flex items-baseline justify-between gap-2 2xl:gap-3 bg-surface border border-line rounded-md px-2.5 py-1.5 2xl:px-3 2xl:py-2 hover:border-brand transition-colors"
                    >
                      <span className="text-ink text-[13px] 2xl:text-base font-semibold whitespace-nowrap">{name}</span>
                      <span className="text-brand font-mono text-[11px] 2xl:text-sm shrink-0">{SKILL_USAGE[name] ?? t.workOnly}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Resto por categoría, ordenado por uso. Columnas tipo mosaico: cada categoría ocupa solo su alto */}
              <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5 gap-x-6 w-full">
                {skills.map(s => (
                  <div key={s.label} className="break-inside-avoid mb-3 2xl:mb-4 flex flex-col overflow-hidden">
                    <h3 className="text-brand text-[10px] 2xl:text-xs font-mono uppercase tracking-[0.2em] mb-1.5 pb-1 2xl:mb-2 2xl:pb-1.5 border-b border-line">{skillText(s.label)}</h3>
                    <div className="flex flex-wrap gap-1">
                      {s.items
                        .filter(i => !FEATURED_SKILLS.includes(i))
                        .sort((a, b) => (SKILL_USAGE[b] ?? 0) - (SKILL_USAGE[a] ?? 0))
                        .map(i => {
                          const canFilter = projects.some(p => p.tech.some(x => x.toLowerCase() === i.toLowerCase()));
                          return canFilter ? (
                            <button
                              key={i}
                              type="button"
                              onClick={() => jumpToTech(i)}
                              title={t.clickToFilter}
                              className="flex items-baseline gap-1.5 text-ink-2 text-xs 2xl:text-[15px] leading-tight bg-surface border border-line rounded px-1.5 py-0.5 2xl:px-2 2xl:py-[3px] hover:text-ink hover:border-brand transition-colors"
                            >
                              {skillText(i)}
                              {SKILL_USAGE[i] !== undefined && (
                                <span className="text-ink-3 font-mono text-[10px] 2xl:text-xs">{SKILL_USAGE[i]}</span>
                              )}
                            </button>
                          ) : (
                            <div key={i} className="flex items-baseline gap-1.5 text-ink-2 text-xs 2xl:text-[15px] leading-tight bg-surface border border-line rounded px-1.5 py-0.5 2xl:px-2 2xl:py-[3px] hover:text-ink hover:border-line-2 transition-colors cursor-default">
                              {skillText(i)}
                              {SKILL_USAGE[i] !== undefined && (
                                <span className="text-ink-3 font-mono text-[10px] 2xl:text-xs">{SKILL_USAGE[i]}</span>
                              )}
                            </div>
                          );
                        })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CONTACT + TESTIMONIALS (la sección de testimonios solo aparece si hay alguno en portfolio.ts) */}
          {activeTab === "contact" && (
            <div role="tabpanel" id="panel-contact" aria-labelledby="tab-contact" className="md:h-full py-6 md:py-8 px-5 md:px-8 lg:px-10 md:overflow-y-auto no-scrollbar bg-base">
              <div className="max-w-4xl">
                {CONTACT.available && (
                  <span className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400 border border-emerald-500/40 bg-emerald-500/10 rounded-md px-2.5 py-1 mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> {t.available}
                  </span>
                )}
                <h2 className="text-2xl md:text-3xl text-ink font-semibold tracking-tight">{t.contactTitle}</h2>
                <p className="text-ink-2 text-sm leading-relaxed mt-3 max-w-2xl">{t.contactText}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-6">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 bg-surface border border-line rounded-md px-4 py-3.5 hover:border-brand transition-colors min-w-0"
                  >
                    <span className="text-ink-3 group-hover:text-brand transition-colors shrink-0" aria-hidden><MessageCircle size={18} /></span>
                    <span className="flex flex-col min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-ink-3">{t.contactWhatsapp}</span>
                      <span className="text-ink text-sm font-medium truncate">{CONTACT.phone}</span>
                    </span>
                  </a>
                  <div className="group flex items-center gap-2 bg-surface border border-line rounded-md px-4 py-3.5 hover:border-brand transition-colors min-w-0">
                    <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 flex-1 min-w-0">
                      <span className="text-ink-3 group-hover:text-brand transition-colors shrink-0" aria-hidden><Mail size={18} /></span>
                      <span className="flex flex-col min-w-0">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-ink-3">{t.contactEmail}</span>
                        <span className="text-ink text-sm font-medium truncate">{CONTACT.email}</span>
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      title={copiedEmail ? t.copiedEmail : t.copyEmail}
                      aria-label={copiedEmail ? t.copiedEmail : t.copyEmail}
                      className="shrink-0 p-1.5 rounded border border-line text-ink-3 hover:text-brand hover:border-brand transition-colors"
                    >
                      {copiedEmail ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                    </button>
                  </div>
                  <a
                    href={`tel:+52${CONTACT.phone.replace(/\s/g, "")}`}
                    className="group flex items-center gap-3 bg-surface border border-line rounded-md px-4 py-3.5 hover:border-brand transition-colors min-w-0"
                  >
                    <span className="text-ink-3 group-hover:text-brand transition-colors shrink-0" aria-hidden><Phone size={18} /></span>
                    <span className="flex flex-col min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-ink-3">{t.contactPhone}</span>
                      <span className="text-ink text-sm font-medium truncate">{CONTACT.phone}</span>
                    </span>
                  </a>
                  <a
                    href={CONTACT.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 bg-surface border border-line rounded-md px-4 py-3.5 hover:border-brand transition-colors min-w-0"
                  >
                    <span className="text-ink-3 group-hover:text-brand transition-colors shrink-0" aria-hidden><Linkedin size={18} /></span>
                    <span className="flex flex-col min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-ink-3">LinkedIn</span>
                      <span className="text-ink text-sm font-medium truncate">{shortUrl(CONTACT.linkedin)}</span>
                    </span>
                  </a>
                  <a
                    href={CONTACT.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 bg-surface border border-line rounded-md px-4 py-3.5 hover:border-brand transition-colors min-w-0"
                  >
                    <span className="text-ink-3 group-hover:text-brand transition-colors shrink-0" aria-hidden><Github size={18} /></span>
                    <span className="flex flex-col min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-ink-3">GitHub</span>
                      <span className="text-ink text-sm font-medium truncate">{shortUrl(CONTACT.github)}</span>
                    </span>
                  </a>
                </div>

                {testimonials.length > 0 && (
                  <>
                    <h3 className="flex items-center gap-2 text-brand text-[10px] 2xl:text-xs font-mono uppercase tracking-[0.2em] mt-10 mb-3 pb-1.5 border-b border-line">
                      <Quote size={13} aria-hidden /> {t.testimonials}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {testimonials.map(x => (
                        <figure key={x.id} className="flex flex-col bg-surface border border-line rounded-md p-4">
                          <blockquote className="text-ink-2 text-xs leading-relaxed flex-1">“{x.quote}”</blockquote>
                          <figcaption className="mt-4 pt-3 border-t border-line">
                            <div className="text-ink text-sm font-semibold">{x.author}</div>
                            <div className="text-ink-3 text-[10px] font-mono uppercase tracking-widest mt-0.5">{x.role} · {x.company}</div>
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
