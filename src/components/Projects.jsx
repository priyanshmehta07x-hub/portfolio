import React from 'react'
import { ExternalLink, Github, Image as ImageIcon, Sliders, Zap } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const Projects = () => {
  const { projects } = portfolioData

  return (
    <section id="projects" className="py-20 bg-slate-900/60 border-t border-slate-800/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-2">
            My <span className="gradient-text font-mono">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-indigo-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-400 max-w-lg mx-auto text-sm sm:text-base">
            A selection of tools and applications I have developed.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-slate-800/20 border border-slate-700/30 rounded-2xl overflow-hidden hover:border-indigo-500/50 hover:bg-slate-800/30 hover:scale-[1.02] transition-all duration-300 shadow-xl flex flex-col h-full"
            >
              {/* Custom SVG Project Cover Mockup instead of external image */}
              <div className="relative h-48 bg-gradient-to-br from-slate-900 to-indigo-950 flex items-center justify-center border-b border-slate-800 p-6 overflow-hidden">
                {/* Decorative Canvas Grid lines */}
                <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 opacity-10">
                  {[...Array(24)].map((_, i) => (
                    <div key={i} className="border-[0.5px] border-slate-400"></div>
                  ))}
                </div>

                {/* SVG Visual Representation of an Image Compressor */}
                <div className="relative z-10 flex items-center justify-center gap-6 w-full max-w-xs">
                  {/* Original Image Mock */}
                  <div className="flex flex-col items-center gap-1.5 p-2 bg-slate-800/80 border border-slate-700 rounded-lg shadow-md shrink-0">
                    <ImageIcon className="h-10 w-10 text-indigo-400" />
                    <span className="text-[10px] font-mono text-slate-400">4.2 MB</span>
                  </div>

                  {/* Compression Action Arrow */}
                  <div className="flex flex-col items-center justify-center gap-1">
                    <Zap className="h-6 w-6 text-yellow-400 animate-bounce" />
                    <span className="text-[9px] font-mono text-indigo-400 uppercase tracking-widest font-semibold">Canvas</span>
                  </div>

                  {/* Compressed Image Mock */}
                  <div className="flex flex-col items-center gap-1.5 p-2 bg-slate-800/80 border border-emerald-500/35 rounded-lg shadow-md shrink-0">
                    <ImageIcon className="h-10 w-10 text-emerald-400" />
                    <span className="text-[10px] font-mono text-emerald-400 font-bold">150 KB</span>
                  </div>
                </div>

                {/* Overlay details */}
                <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-slate-900/85 px-2 py-1 rounded text-[10px] font-mono text-indigo-300 border border-indigo-500/25">
                  <Sliders className="h-3 w-3" /> Resize &amp; Compress
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-slate-100 group-hover:text-indigo-400 transition-colors duration-200 mb-2">
                  {project.name}
                </h3>
                
                <p className="text-slate-350 text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-slate-900/60 text-slate-300 border border-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Card Action Buttons */}
                <div className="flex items-center gap-4 mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium border border-slate-700 hover:border-slate-500 rounded-lg bg-slate-900/40 hover:bg-slate-800 text-slate-300 hover:text-white transition-all duration-200"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-all duration-200 shadow-md shadow-indigo-600/10"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
