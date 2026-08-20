import React, { useState } from 'react'
import { Mail, Github, Linkedin, Send, CheckCircle, ArrowRight } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

const Contact = () => {
  const { personalInfo } = portfolioData
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return

    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
    }, 1200)
  }

  return (
    <section id="contact" className="py-20 bg-slate-900/60 border-t border-slate-800/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-2">
            Get In <span className="gradient-text font-mono">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-indigo-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-400 max-w-lg mx-auto text-sm sm:text-base">
            Feel free to reach out for internship opportunities, collaborations, or just a quick chat!
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Contact Details Panel */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-2xl font-bold text-slate-100">Contact Information</h3>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              If you have any questions or would like to discuss potential junior developer opportunities or college hackathons, connect with me directly through these channels.
            </p>

            <div className="space-y-4 pt-4">
              {/* Email */}
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/20 border border-slate-700/30 hover:border-indigo-500/50 hover:bg-slate-800/30 transition-all duration-200"
              >
                <div className="p-3 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-indigo-300">Email Me</h4>
                  <span className="text-sm sm:text-base text-slate-200 truncate">{personalInfo.email}</span>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/20 border border-slate-700/30 hover:border-slate-500 hover:bg-slate-800/30 transition-all duration-200"
              >
                <div className="p-3 rounded-lg bg-slate-100/10 text-slate-100">
                  <Github className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">GitHub Profile</h4>
                  <span className="text-sm sm:text-base text-slate-200 truncate">github.com/priyanshmehta07x-hub</span>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/20 border border-slate-700/30 hover:border-blue-500 hover:bg-slate-800/30 transition-all duration-200"
              >
                <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400">
                  <Linkedin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-300">LinkedIn Profile</h4>
                  <span className="text-sm sm:text-base text-slate-200 truncate">linkedin.com/in/purushotam...</span>
                </div>
              </a>
            </div>
          </div>

          {/* Form Panel */}
          <div className="lg:col-span-3 bg-slate-800/20 border border-slate-700/30 rounded-2xl p-6 sm:p-8 shadow-xl">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <CheckCircle className="h-16 w-16 text-emerald-400 mx-auto animate-bounce" />
                <h3 className="text-2xl font-bold text-slate-100">Message Sent!</h3>
                <p className="text-slate-400 max-w-sm mx-auto text-sm">
                  Thank you for reaching out, Purushotam. Your message has been received! I will review your input and respond to you as soon as possible.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-750 border border-slate-700 text-sm font-semibold hover:text-white transition-colors"
                >
                  Send another message
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-800 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors resize-none"
                    placeholder="Hello, I'd like to talk about..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-transparent text-sm font-semibold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg shadow-indigo-600/10"
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
