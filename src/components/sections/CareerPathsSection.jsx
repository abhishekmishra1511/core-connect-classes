import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, TrendingUp, Clock, Briefcase, Award, ChevronRight } from 'lucide-react'
import { careerPaths } from '../../data/mockData'

export default function CareerPathsSection() {
  const [activeCard, setActiveCard] = useState(null)

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4"
          >
            <TrendingUp className="w-4 h-4" />
            Career Roadmaps
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-heading mb-4"
          >
            Choose Your{' '}
            <span className="gradient-text">Career Path</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subheading max-w-2xl mx-auto"
          >
            Structured learning roadmaps designed by industry experts to take you from beginner to certified professional.
          </motion.p>
        </div>

        {/* Career Path Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {careerPaths.map((path, i) => (
            <motion.div
              key={path.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative cursor-pointer"
              onMouseEnter={() => setActiveCard(path.id)}
              onMouseLeave={() => setActiveCard(null)}
            >
              <div
                className="glass-card p-6 h-full transition-all duration-300 group-hover:border-white/20 overflow-hidden relative"
                style={{
                  boxShadow: activeCard === path.id ? `0 0 30px ${path.glowColor}` : undefined,
                }}
              >
                {/* Glow gradient overlay */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-br ${path.color} rounded-2xl`}
                />

                {/* Icon */}
                <div className="flex items-start justify-between mb-5">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${path.color} flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    {path.icon}
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all duration-200" />
                </div>

                {/* Title & Salary */}
                <h3 className="text-xl font-bold text-white mb-1 group-hover:gradient-text transition-all">{path.title}</h3>
                <div className="flex items-center gap-2 mb-5">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 font-semibold text-sm">{path.salary}</span>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="bg-white/5 rounded-xl p-3">
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1">
                      <Clock className="w-3.5 h-3.5" />
                      Duration
                    </div>
                    <div className="text-white text-sm font-semibold">{path.duration}</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3">
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1">
                      <Briefcase className="w-3.5 h-3.5" />
                      Jobs
                    </div>
                    <div className="text-white text-sm font-semibold">{path.jobs}</div>
                  </div>
                </div>

                {/* Certifications */}
                <div className="mb-5">
                  <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-2">
                    <Award className="w-3.5 h-3.5" />
                    Certifications
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {path.certifications.map((cert) => (
                      <span
                        key={cert}
                        className={`badge bg-gradient-to-r ${path.color} text-white`}
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <div className="text-slate-400 text-xs mb-2">Key Skills</div>
                  <div className="flex flex-wrap gap-1.5">
                    {path.skills.map((skill) => (
                      <span key={skill} className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg text-slate-300 text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA on hover */}
                <AnimatePresence>
                  {activeCard === path.id && (
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className={`mt-5 w-full py-2.5 rounded-xl bg-gradient-to-r ${path.color} text-white font-semibold text-sm flex items-center justify-center gap-2`}
                    >
                      Start This Path
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
