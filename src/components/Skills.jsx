import React from 'react'
import { 
  SiJavascript, 
  SiPython, 
  SiCplusplus, 
  SiHtml5, 
  SiCss, 
  SiReact, 
  SiTailwindcss, 
  SiGit, 
  SiGithub, 
  SiFigma 
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'
import { TbBrandVscode } from 'react-icons/tb'
import { portfolioData } from '../data/portfolio'

const Skills = () => {
  const { skills } = portfolioData

  // Match text names to specific icons
  const getIcon = (name) => {
    switch (name.toLowerCase()) {
      case 'javascript':
        return <SiJavascript className="text-yellow-400 h-8 w-8" />
      case 'python':
        return <SiPython className="text-blue-400 h-8 w-8" />
      case 'java':
        return <FaJava className="text-red-500 h-8 w-8" />
      case 'c++':
        return <SiCplusplus className="text-blue-600 h-8 w-8" />
      case 'html':
        return <SiHtml5 className="text-orange-500 h-8 w-8" />
      case 'css':
        return <SiCss className="text-blue-500 h-8 w-8" />
      case 'react':
        return <SiReact className="text-cyan-400 h-8 w-8 animate-pulse-slow" />
      case 'tailwind css':
        return <SiTailwindcss className="text-sky-400 h-8 w-8" />
      case 'git':
        return <SiGit className="text-orange-600 h-8 w-8" />
      case 'github':
        return <SiGithub className="text-slate-100 h-8 w-8" />
      case 'vs code':
        return <TbBrandVscode className="text-blue-500 h-8 w-8" />
      case 'figma':
        return <SiFigma className="text-pink-500 h-8 w-8" />
      default:
        return null
    }
  }

  return (
    <section id="skills" className="py-20 bg-slate-900/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-2">
            My <span className="gradient-text font-mono">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-indigo-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-400 max-w-lg mx-auto text-sm sm:text-base">
            These are the technologies and tools I actively use in my development workflow.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((category) => (
            <div 
              key={category.category}
              className="bg-slate-800/20 border border-slate-700/30 rounded-2xl p-6 hover:border-indigo-500/50 hover:bg-slate-800/30 transition-all duration-300 shadow-lg"
            >
              <h3 className="text-xl font-bold text-slate-100 mb-6 border-b border-slate-700/50 pb-3 font-mono tracking-wide">
                {category.category}
              </h3>
              
              <div className="space-y-4">
                {category.items.map((skill) => (
                  <div 
                    key={skill.name}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 hover:bg-slate-800/40 transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="group-hover:scale-110 transition-transform duration-200">
                        {getIcon(skill.name)}
                      </div>
                      <span className="font-medium text-slate-200 group-hover:text-indigo-400 transition-colors duration-200">
                        {skill.name}
                      </span>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-indigo-300">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
