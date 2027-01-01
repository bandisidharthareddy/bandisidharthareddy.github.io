import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Cpu, Eye, Github, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/profile';
import { DEFAULT_PROJECT_ART } from '../lib/defaultAssets';
import { kineticAudio } from '../lib/kineticAudio';
import { EASE_OUT, SPRING_CARD } from '../lib/motion';
import { GitDiagramViewer } from './GitDiagramViewer';

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

/**
 * Unslopped Case Study Modal powered cleanly by Motion.dev (AnimatePresence + spring card flip).
 */
export function CaseStudyDrawer({
  project,
  onClose,
  onSelectProject,
}: CaseStudyDrawerProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture'>('overview');

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  useEffect(() => {
    setActiveTab('overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft' && prevProject) onSelectProject(prevProject);
      else if (e.key === 'ArrowRight' && nextProject) onSelectProject(nextProject);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, prevProject, nextProject, onClose, onSelectProject]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="dossier-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_OUT }}
          onClick={onClose}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#09090b]/85 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.96, rotateY: 8 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={SPRING_CARD}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[90vh] max-h-[820px] w-full max-w-[1160px] flex-col overflow-hidden rounded-2xl border border-[#f2efe9]/12 bg-[#121116]"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f2efe9]/8 bg-[#0c0b0f] px-4 py-3 sm:px-6">
              <div className="flex items-center gap-3 font-mono-tech text-xs">
                <span className="font-medium text-[#c8a96a]">
                  {project.rank}
                  {project.suit}
                </span>
                <span className="text-[#f2efe9]">{project.code}</span>
                <span className="hidden text-[#847f77] md:inline">{project.category}</span>
              </div>

              <div className="flex items-center rounded-lg border border-[#f2efe9]/10 bg-[#121116] p-1 font-mono-tech text-xs">
                <button
                  onClick={() => {
                    kineticAudio.playCardFlick(0.95);
                    setActiveTab('overview');
                  }}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors ${
                    activeTab === 'overview'
                      ? 'bg-[#f2efe9] font-medium text-[#09090b]'
                      : 'text-[#b9b4ab] hover:text-[#f2efe9]'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Overview</span>
                </button>
                <button
                  onClick={() => {
                    kineticAudio.playCardFlick(1.08);
                    setActiveTab('architecture');
                  }}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-colors ${
                    activeTab === 'architecture'
                      ? 'bg-[#f2efe9] font-medium text-[#09090b]'
                      : 'text-[#b9b4ab] hover:text-[#f2efe9]'
                  }`}
                >
                  <Cpu className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Architecture</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                {prevProject && (
                  <button
                    onClick={() => onSelectProject(prevProject)}
                    className="flex h-8 items-center gap-1 rounded-lg border border-[#f2efe9]/10 px-2.5 font-mono-tech text-xs text-[#b9b4ab] transition-colors hover:border-[#f2efe9]/25 hover:text-[#f2efe9]"
                    title={`Previous: ${prevProject.title}`}
                  >
                    <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span className="hidden md:inline">Prev</span>
                  </button>
                )}
                {nextProject && (
                  <button
                    onClick={() => onSelectProject(nextProject)}
                    className="flex h-8 items-center gap-1 rounded-lg border border-[#f2efe9]/10 px-2.5 font-mono-tech text-xs text-[#b9b4ab] transition-colors hover:border-[#f2efe9]/25 hover:text-[#f2efe9]"
                    title={`Next: ${nextProject.title}`}
                  >
                    <span className="hidden md:inline">Next</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="flex h-8 items-center gap-1 rounded-lg border border-[#f2efe9]/12 px-2.5 font-mono-tech text-xs text-[#f2efe9] transition-colors hover:border-[#e12b72] hover:text-[#e12b72]"
                  aria-label="Close case study"
                >
                  <span className="hidden sm:inline">Close</span>
                  <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Content Crossfade */}
            <div className="relative flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                {activeTab === 'overview' ? (
                  <motion.div
                    key="tab-overview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                    className="grid h-full grid-cols-1 overflow-y-auto lg:grid-cols-12"
                  >
                    <div className="flex flex-col justify-between border-b border-[#f2efe9]/8 bg-[#0c0b0f] p-5 sm:p-7 lg:col-span-6 lg:border-b-0 lg:border-r">
                      <div className="overflow-hidden rounded-xl border border-[#f2efe9]/10 bg-[#09090b]">
                        <img
                          src={DEFAULT_PROJECT_ART[project.id]}
                          alt={project.title}
                          className="aspect-[16/10] w-full object-cover"
                        />
                      </div>

                      <div className="mt-5 grid grid-cols-3 gap-3">
                        {project.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-xl border border-[#f2efe9]/8 bg-[#121116] p-3"
                          >
                            <div className="font-mono-tech text-[11px] text-[#847f77]">
                              {metric.label}
                            </div>
                            <div className="mt-1 text-xs font-medium text-[#f2efe9] sm:text-sm">
                              {metric.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap gap-3">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="gambit-btn-secondary inline-flex items-center gap-2 px-4 py-2.5 font-mono-tech text-xs"
                        >
                          <Github className="h-4 w-4" strokeWidth={1.5} />
                          <span>Source repo</span>
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="gambit-btn-primary inline-flex items-center gap-2 px-4 py-2.5 font-mono-tech text-xs"
                          >
                            <span>Live site</span>
                            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="p-5 sm:p-7 lg:col-span-6">
                      <div className="font-mono-tech text-xs text-[#c8a96a]">
                        {project.role} · {project.year}
                      </div>
                      <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#f2efe9] sm:text-5xl">
                        {project.title}
                      </h2>
                      <p className="mt-2 text-base text-[#b9b4ab]">{project.subtitle}</p>
                      <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-[#b9b4ab]">
                        {project.summary}
                      </p>

                      <div className="mt-6 border-t border-[#f2efe9]/8 pt-5">
                        <div className="mb-3 font-mono-tech text-xs text-[#c8a96a]">
                          Architecture and engineering
                        </div>
                        <ul className="space-y-2.5">
                          {project.architecture.map((line, i) => (
                            <li key={line} className="flex gap-3 text-sm leading-relaxed text-[#b9b4ab]">
                              <span className="mt-0.5 font-mono-tech text-xs text-[#847f77]">
                                0{i + 1}
                              </span>
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 border-t border-[#f2efe9]/8 pt-5">
                        <div className="mb-3 font-mono-tech text-xs text-[#847f77]">Stack</div>
                        <div className="flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-[#f2efe9]/10 bg-[#09090b] px-2.5 py-1 font-mono-tech text-xs text-[#f2efe9]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="tab-architecture"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: EASE_OUT }}
                    className="h-full bg-[#09090b] p-3 sm:p-5"
                  >
                    <GitDiagramViewer projectId={project.id} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
