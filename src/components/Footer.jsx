import React from 'react'
import { Github, Linkedin, Mail } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const Footer = () => {
  const { personalInfo } = portfolioData
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand/Name logo */}
          <div className="text-center md:text-left">
            <a href="#home" className="text-lg font-bold tracking-wider font-mono text-indigo-400">
              &lt;{personalInfo.name.split(' ')[0]} /&gt;
            </a>
            <p className="text-xs text-slate-500 mt-2">
              Frontend &amp; Full Stack Web Developer.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-slate-200 transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-slate-200 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-slate-500 hover:text-slate-200 transition-colors"
              aria-label="Email Me"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>

          {/* Copyright notice */}
          <div className="text-center md:text-right">
            <p className="text-xs text-slate-500">
              &copy; {currentYear} {personalInfo.name}. All rights reserved.
            </p>
            <p className="text-[10px] text-slate-650 text-slate-600 mt-1">
              Built with React &amp; Tailwind CSS.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
