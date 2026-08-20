import React from 'react'
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const Education = () => {
  const { education } = portfolioData

  return (
    <section id="education" className="py-20 bg-slate-900/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-2">
            My <span className="gradient-text font-mono">Education</span>
          </h2>
          <div className="w-16 h-1 bg-indigo-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-400 text-sm sm:text-base">
            My academic foundation and qualifications.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-slate-700 ml-4 md:ml-6 space-y-12">
          {education.map((item, index) => (
            <div key={index} className="relative pl-8 md:pl-10">
              {/* Timeline dot */}
              <div className="absolute -left-[17px] top-1 bg-slate-900 border-2 border-indigo-500 rounded-full p-1.5 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <GraduationCap className="h-5 w-5 text-indigo-400" />
              </div>

              {/* Card Container */}
              <div className="bg-slate-800/20 border border-slate-700/30 rounded-2xl p-6 sm:p-8 hover:border-indigo-500/30 transition-all duration-350 shadow-xl">
                {/* Duration Tag */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-slate-900/60 text-indigo-300 border border-slate-800 mb-4">
                  <Calendar className="h-3 w-3" />
                  {item.duration}
                </div>

                {/* Degree & College */}
                <h3 className="text-xl sm:text-2xl font-bold text-slate-100 mb-2 leading-tight">
                  {item.degree}
                </h3>
                <h4 className="text-lg font-semibold text-slate-400 mb-4">
                  {item.college}
                </h4>

                {/* Description */}
                <p className="text-slate-350 text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>

                {/* Key Coursework Icons */}
                <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-400 border-t border-slate-800 pt-4">
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4 text-indigo-400" /> Data Structures &amp; Algorithms
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Award className="h-4 w-4 text-indigo-400" /> Web Engineering
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
