import React from 'react'
import { ArrowRight, Github, Linkedin, Mail, FileText } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const Hero = () => {
  const { personalInfo } = portfolioData

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
    >
      {/* Background Decorative Blur Gradients */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 sm:w-96 sm:h-96 bg-indigo-600/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/10 w-72 h-72 sm:w-96 sm:h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse-slow delay-2000"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 animate-fade-in">
        {/* Intro Tag */}
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-6 uppercase tracking-wider">
          Welcome to my portfolio
        </span>

        {/* Name */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4">
          Hi, I'm <span className="gradient-text">{personalInfo.name}</span>
        </h1>

        {/* Roles Carousel/List */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-slate-400 mb-6">
          Student &amp; Full Stack Developer
        </h2>

        {/* Short Bio */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 mb-8 leading-relaxed">
          {personalInfo.aboutText}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <a
            href="#projects"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 hover:scale-105 transition-all duration-200 shadow-lg shadow-indigo-600/20 group"
          >
            View Projects
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-slate-700 hover:border-indigo-500 text-base font-medium rounded-lg text-slate-200 hover:text-white bg-slate-800/40 hover:bg-slate-800 hover:scale-105 transition-all duration-200"
          >
            Contact Me
          </a>
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-slate-700 hover:border-pink-500 text-base font-medium rounded-lg text-slate-200 hover:text-white bg-slate-800/40 hover:bg-slate-800 hover:scale-105 transition-all duration-200"
          >
            <FileText className="mr-2 h-4 w-4 text-pink-400" />
            Download Resume
          </a>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-6">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-500 text-slate-400 hover:text-white transition-all duration-200 hover:scale-110"
            aria-label="GitHub Profile"
          >
            <Github className="h-6 w-6" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-500 text-slate-400 hover:text-white transition-all duration-200 hover:scale-110"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="p-3 rounded-full bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-500 text-slate-400 hover:text-white transition-all duration-200 hover:scale-110"
            aria-label="Email Me"
          >
            <Mail className="h-6 w-6" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
