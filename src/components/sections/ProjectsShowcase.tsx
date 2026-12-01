import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Check, Globe, Terminal, X, ShieldCheck, ArrowRight } from 'lucide-react'
import { CraftCard } from '../ui/CraftCard'
import { PROJECTS, WEB_PORTALS } from '../../data/portfolioData'
import type { ProjectItem } from '../../data/portfolioData'

export const ProjectsShowcase: React.FC = () => {
  const [filter, setFilter] = useState<string>('all')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const categories = [
    { id: 'all', label: 'Tutti i sistemi' },
    { id: 'desktop', label: 'Software desktop' },
    { id: 'automation', label: 'Automazioni flussi' },
    { id: 'web', label: 'Piattaforme web' },
    { id: 'infra', label: 'Infrastruttura & storage' },
  ]

  const filteredProjects = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === filter)

  return (
    <section id="progetti" className="py-20 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#161d2a] border border-white/[0.08] text-xs font-mono text-[#a3a9b8] mb-3">
              <Terminal className="w-3.5 h-3.5 text-[#3b82f6]" />
              <span>SISTEMI IN PRODUZIONE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#eef0f5] tracking-tight">
              Soluzioni software &amp; automazioni operative
            </h2>
            <p className="text-[#a3a9b8] mt-2 text-base max-w-2xl">
              Applicativi utilizzati quotidianamente da istituzioni scolastiche, aziende e professionisti. 
              Clicca su una soluzione per esaminare l'architettura tecnica.
            </p>
          </div>

          {/* Filter Tabs (Quiet, No glowing pills) */}
          <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-[#161d2a] border border-white/[0.08]">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  filter === cat.id
                    ? 'bg-[#2563eb] text-white shadow-sm'
                    : 'text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-white/[0.04]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid: Clean CraftCards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: ProjectItem) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedProject(project)}
                className="cursor-pointer"
              >
                <CraftCard className="h-full flex flex-col justify-between group">
                  <div>
                    {/* Header: Version & Status */}
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[11px] font-mono text-[#eef0f5] bg-[#161d2a] border border-white/[0.08]">
                          {project.version || 'Produzione'}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono text-[#4cc38a] bg-[#4cc38a]/10 border border-[#4cc38a]/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                          {project.status}
                        </span>
                      </div>

                      <div className="text-xs font-mono text-[#3b82f6] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        <span>Scheda</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    {/* Title & Summary */}
                    <h3 className="text-lg font-medium text-[#eef0f5] mb-2 tracking-tight group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[#a3a9b8] text-sm leading-relaxed mb-4">
                      {project.summary}
                    </p>

                    {/* Highlights */}
                    <div className="space-y-1.5 mb-5">
                      {project.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-[#a3a9b8]">
                          <Check className="w-3.5 h-3.5 text-[#3b82f6] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="pt-3.5 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#0b0d14] text-[#7a8296] border border-white/[0.04]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CraftCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Modal: Scheda Tecnica Dettagliata (Quiet Editorial Style) */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-[#07080d]/80 backdrop-blur-sm"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="relative w-full max-w-2xl bg-[#11141c] border border-white/[0.12] rounded-xl shadow-xl p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto"
              >
                {/* Modal Header */}
                <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4 mb-5">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-0.5 rounded text-xs font-mono text-[#eef0f5] bg-[#161d2a] border border-white/[0.08]">
                        {selectedProject.version || 'Produzione'}
                      </span>
                      <span className="px-2 py-0.5 rounded text-xs font-mono text-[#4cc38a] bg-[#4cc38a]/10 border border-[#4cc38a]/20">
                        {selectedProject.status}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-medium text-[#eef0f5] tracking-tight">
                      {selectedProject.title}
                    </h3>
                  </div>

                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-1.5 text-[#7a8296] hover:text-[#eef0f5] rounded-lg hover:bg-white/[0.04]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="space-y-5 text-sm">
                  <div>
                    <div className="text-xs font-mono text-[#7a8296] uppercase tracking-wider mb-1.5 font-medium">
                      Architettura &amp; Scopo
                    </div>
                    <p className="text-[#a3a9b8] leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  <div>
                    <div className="text-xs font-mono text-[#7a8296] uppercase tracking-wider mb-2 font-medium">
                      Funzionalità sul campo
                    </div>
                    <div className="space-y-2">
                      {selectedProject.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs text-[#eef0f5] bg-[#161d2a] p-2.5 rounded-lg border border-white/[0.04]">
                          <Check className="w-4 h-4 text-[#4cc38a] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-mono text-[#7a8296] uppercase tracking-wider mb-2 font-medium">
                      Stack tecnologico
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded text-xs font-mono bg-[#161d2a] text-[#a3a9b8] border border-white/[0.06] flex items-center gap-1.5"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-[#3b82f6]" />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="mt-7 pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <a
                    href={selectedProject.detailsUrl || 'https://www.calospit.com/soluzioni-realizzate/'}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[#7a8296] hover:text-[#a3a9b8]"
                  >
                    <span>Scheda su calospit.com</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href="#contatti"
                    onClick={() => setSelectedProject(null)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-[#2563eb] hover:bg-[#1d4ed8] text-white transition-colors"
                  >
                    <span>Richiedi una soluzione simile</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Managed Portals List: Clean, Quiet Table */}
        <div className="mt-14 p-6 rounded-xl bg-[#11141c] border border-white/[0.06]">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-5 pb-4 border-b border-white/[0.06]">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#7a8296] mb-1">
                <Globe className="w-3.5 h-3.5 text-[#3b82f6]" />
                <span>INFRASTRUTTURA WEB &amp; PORTALI</span>
              </div>
              <h4 className="text-base font-medium text-[#eef0f5]">
                Siti web e portali gestiti
              </h4>
            </div>
            <a
              href="https://www.calospit.com/soluzioni-realizzate/"
              target="_blank"
              rel="noreferrer"
              className="mt-2 md:mt-0 inline-flex items-center gap-1.5 text-xs font-mono text-[#3b82f6] hover:text-[#60a5fa]"
            >
              <span>18 schede complete su calospit.com</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {WEB_PORTALS.map((portal) => (
              <a
                key={portal.name}
                href={portal.url}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-[#161d2a] border border-white/[0.04] hover:border-white/[0.12] transition-colors group"
              >
                <div className="font-medium text-xs text-[#eef0f5] truncate">
                  {portal.name}
                </div>
                <div className="text-[10px] font-mono text-[#7a8296] truncate mt-0.5">
                  {portal.tag}
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
