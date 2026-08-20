import React from 'react'
import { GraduationCap, MapPin, Mail, BookOpen, Code, Compass } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const About = () => {
  const { personalInfo } = portfolioData

  return (
    <section id="about" className="py-20 bg-slate-900/60 border-t border-slate-800/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-2">
            About <span className="gradient-text font-mono">Me</span>
          </h2>
          <div className="w-16 h-1 bg-indigo-500 mx-auto rounded-full"></div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Quick Info / Profile Card */}
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 shadow-xl flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-3xl font-bold text-white mb-4 shadow-lg shadow-indigo-500/20">
              PM
            </div>
            <h3 className="text-xl font-bold text-slate-100">{personalInfo.name}</h3>
            <p className="text-sm text-indigo-400 font-medium mb-6">Student &amp; Web Developer</p>

            <div className="w-full space-y-4 text-left border-t border-slate-700/50 pt-6">
              <div className="flex items-center gap-3 text-slate-300 text-sm">
                <GraduationCap className="h-5 w-5 text-indigo-400 shrink-0" />
                <span>Student at SVIET</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300 text-sm">
                <MapPin className="h-5 w-5 text-indigo-400 shrink-0" />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300 text-sm">
                <Mail className="h-5 w-5 text-indigo-400 shrink-0" />
                <a href={`mailto:${personalInfo.email}`} className="hover:text-indigo-400 transition-colors truncate">
                  {personalInfo.email}
                </a>
              </div>
            </div>
          </div>

          {/* Detailed Info Cards */}
          <div className="md:col-span-2 space-y-6">
            {/* Bio Card */}
            <div className="bg-slate-800/20 border border-slate-700/30 rounded-2xl p-6 sm:p-8 shadow-md">
              <h3 className="text-xl font-bold mb-4 text-indigo-300 flex items-center gap-2">
                <Compass className="h-5 w-5" /> Who I Am
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                I am Purushotam Kumar Mahto, an undergraduate student at SVIET (Swami Vivekanand Institute of Engineering &amp; Technology). I am a motivated developer building tools and web applications using modern technologies.
              </p>
            </div>

            {/* Interest Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-855 bg-slate-800/30 border border-slate-700/40 rounded-xl p-5">
                <h4 className="font-semibold text-slate-200 mb-2 flex items-center gap-2">
                  <Code className="h-4 w-4 text-indigo-400" /> Technical Interests
                </h4>
                <p className="text-sm text-slate-400">
                  Specializing in frontend interfaces, responsive design layouts, client-side scripting, and full-stack integration.
                </p>
              </div>

              <div className="bg-slate-855 bg-slate-800/30 border border-slate-700/40 rounded-xl p-5">
                <h4 className="font-semibold text-slate-200 mb-2 flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-pink-400" /> Current Learnings
                </h4>
                <p className="text-sm text-slate-400">
                  Deepening skills in React hooks, state management, component isolation, and utility web interfaces.
                </p>
              </div>
            </div>

            {/* Project Style Card */}
            <div className="bg-indigo-950/20 border border-indigo-500/20 rounded-2xl p-6 shadow-md">
              <h4 className="font-bold text-indigo-300 mb-2">Projects &amp; Career Goals</h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                I build functional frontend tools (such as client-side image compressors) that solve immediate developer and designer challenges. My goal is to work as a Software Engineer, applying computer science fundamentals to real-world products.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
