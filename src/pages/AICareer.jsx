import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Brain, ChevronRight, Zap, Target, TrendingUp, Award,
  Clock, DollarSign, BookOpen, CheckCircle, ArrowRight, Sparkles
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const jobRoles = ['Network Engineer', 'Cyber Security Analyst', 'Cloud Engineer', 'DevOps Engineer', 'Linux Administrator', 'System Engineer', 'Solutions Architect', 'IT Manager']
const experienceLevels = ['Fresher (0-1 yr)', '1-3 years', '3-5 years', '5-10 years', '10+ years']
const certOptions = ['None', 'CCNA', 'CompTIA A+', 'AWS Cloud Practitioner', 'Linux Essentials']

const roadmapSteps = [
  { phase: '1', title: 'Foundation', duration: '2 months', items: ['Networking Fundamentals', 'OSI Model & TCP/IP', 'Linux Basics', 'Subnetting'], color: 'from-blue-600 to-blue-700', status: 'completed' },
  { phase: '2', title: 'Core Skills', duration: '3 months', items: ['CCNA (ICND1+ICND2)', 'Routing Protocols', 'Network Security', 'Wireless Networking'], color: 'from-cyan-600 to-cyan-700', status: 'current' },
  { phase: '3', title: 'Advanced Skills', duration: '3 months', items: ['CCNP ENCOR', 'SD-WAN & SD-Access', 'Network Automation', 'Python for NetEng'], color: 'from-purple-600 to-purple-700', status: 'upcoming' },
  { phase: '4', title: 'Specialization', duration: '2 months', items: ['CCIE Written', 'Enterprise Design', 'Cloud Integration', 'DevNet Associate'], color: 'from-green-600 to-green-700', status: 'upcoming' },
]

const skillGaps = [
  { skill: 'BGP Configuration', current: 30, required: 85, priority: 'High' },
  { skill: 'Network Automation', current: 10, required: 70, priority: 'High' },
  { skill: 'SD-WAN', current: 0, required: 60, priority: 'Medium' },
  { skill: 'Cloud Networking', current: 20, required: 65, priority: 'Medium' },
  { skill: 'Network Security', current: 50, required: 75, priority: 'Low' },
]

export default function AICareer() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({ skills: '', experience: '', targetRole: '', certs: '' })
  const [generated, setGenerated] = useState(false)
  const [generating, setGenerating] = useState(false)

  const handleGenerate = () => {
    setGenerating(true)
    setTimeout(() => {
      setGenerating(false)
      setGenerated(true)
    }, 2500)
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        {/* Hero */}
        <div className="relative py-20 overflow-hidden cyber-bg">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-950/30 via-blue-950/20 to-transparent pointer-events-none" />
          <div className="absolute top-10 right-10 w-72 h-72 bg-gradient-radial from-purple-600/15 to-transparent pointer-events-none" />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-600/20 border border-purple-500/30 text-purple-400 text-sm font-medium mb-6"
            >
              <Brain className="w-4 h-4" />
              Powered by AI
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-white mb-5"
            >
              AI-Powered{' '}
              <span className="gradient-text">Career Roadmap</span>{' '}
              Generator
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 text-lg max-w-2xl mx-auto"
            >
              Tell us about your current skills and goals, and our AI will generate a personalized IT career roadmap with skill gap analysis and salary projections.
            </motion.p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {!generated ? (
            <div className="max-w-2xl mx-auto">
              <div className="glass-card p-8">
                <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                  Tell Us About Yourself
                </h2>

                <div className="space-y-5">
                  {/* Current Skills */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="current-skills">
                      Current Skills & Knowledge
                    </label>
                    <textarea
                      id="current-skills"
                      rows={3}
                      className="input-field resize-none"
                      placeholder="e.g., Basic networking, some Linux, 1 year IT support experience..."
                      value={formData.skills}
                      onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                    />
                  </div>

                  {/* Experience */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="experience-level">
                      Experience Level
                    </label>
                    <select
                      id="experience-level"
                      className="input-field"
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    >
                      <option value="">Select experience level</option>
                      {experienceLevels.map((l) => <option key={l}>{l}</option>)}
                    </select>
                  </div>

                  {/* Target Role */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="target-role">
                      Target Job Role
                    </label>
                    <select
                      id="target-role"
                      className="input-field"
                      value={formData.targetRole}
                      onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
                    >
                      <option value="">Select your dream role</option>
                      {jobRoles.map((r) => <option key={r}>{r}</option>)}
                    </select>
                  </div>

                  {/* Current Certs */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="current-certs">
                      Current Certifications
                    </label>
                    <select
                      id="current-certs"
                      className="input-field"
                      value={formData.certs}
                      onChange={(e) => setFormData({ ...formData, certs: e.target.value })}
                    >
                      <option value="">Select existing certifications</option>
                      {certOptions.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>

                  <button
                    onClick={handleGenerate}
                    id="generate-roadmap"
                    disabled={generating}
                    className="btn-primary w-full py-4 text-base flex items-center justify-center gap-3"
                  >
                    {generating ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        />
                        Generating Your Roadmap...
                      </>
                    ) : (
                      <>
                        <Brain className="w-5 h-5" />
                        Generate AI Career Roadmap
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Career Score */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                  {[
                    { label: 'Career Readiness', value: '72%', icon: Target, color: 'from-cyan-600 to-blue-600', sub: 'Good progress' },
                    { label: 'Estimated Salary', value: '₹18L/yr', icon: TrendingUp, color: 'from-green-600 to-emerald-600', sub: 'After certification' },
                    { label: 'Time to Goal', value: '8 months', icon: Clock, color: 'from-yellow-500 to-orange-500', sub: 'At current pace' },
                    { label: 'Recommended Certs', value: '3 certs', icon: Award, color: 'from-purple-600 to-pink-600', sub: 'Priority order' },
                  ].map((s, i) => (
                    <motion.div
                      key={s.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="glass-card p-5 text-center"
                    >
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mx-auto mb-3`}>
                        <s.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-2xl font-bold text-white">{s.value}</div>
                      <div className="text-white text-sm font-medium mt-1">{s.label}</div>
                      <div className="text-slate-400 text-xs mt-0.5">{s.sub}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Roadmap */}
                <div className="glass-card p-6 md:p-8">
                  <h3 className="text-white font-bold text-xl mb-8 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-cyan-400" />
                    Your Personalized Career Roadmap
                    <span className="ml-auto text-xs text-slate-400 font-normal">Network Engineer Path</span>
                  </h3>

                  <div className="relative">
                    {/* Connecting line */}
                    <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gradient-to-b from-blue-500 via-cyan-500 to-green-500 hidden md:block" />

                    <div className="space-y-6">
                      {roadmapSteps.map((step, i) => (
                        <motion.div
                          key={step.phase}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + i * 0.15 }}
                          className={`flex gap-6 ${step.status === 'upcoming' ? 'opacity-70' : ''}`}
                        >
                          {/* Phase circle */}
                          <div className={`flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex flex-col items-center justify-center text-white relative z-10`}>
                            {step.status === 'completed' && <CheckCircle className="w-5 h-5 mb-0.5" />}
                            <span className="text-xs font-bold">Phase</span>
                            <span className="text-lg font-black leading-none">{step.phase}</span>
                          </div>

                          {/* Content */}
                          <div className={`flex-1 glass-card p-5 ${step.status === 'current' ? 'border-cyan-500/40 bg-cyan-900/10' : ''}`}>
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="text-white font-bold">{step.title}</h4>
                              <div className="flex items-center gap-3">
                                <span className="text-slate-400 text-sm flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" />{step.duration}
                                </span>
                                {step.status === 'current' && (
                                  <span className="badge bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 animate-pulse-slow">In Progress</span>
                                )}
                                {step.status === 'completed' && (
                                  <span className="badge bg-green-500/20 text-green-400 border border-green-500/30">Completed</span>
                                )}
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {step.items.map((item) => (
                                <span key={item} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-300">
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Skill Gap Analysis */}
                <div className="glass-card p-6 md:p-8">
                  <h3 className="text-white font-bold text-xl mb-6 flex items-center gap-2">
                    <Target className="w-5 h-5 text-orange-400" />
                    Skill Gap Analysis
                  </h3>
                  <div className="space-y-5">
                    {skillGaps.map((sg, i) => (
                      <motion.div
                        key={sg.skill}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-white text-sm font-medium">{sg.skill}</span>
                          <div className="flex items-center gap-3">
                            <span className={`badge text-xs ${
                              sg.priority === 'High' ? 'bg-red-500/20 text-red-400' :
                              sg.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                              'bg-green-500/20 text-green-400'
                            }`}>
                              {sg.priority} Priority
                            </span>
                            <span className="text-slate-400 text-sm">{sg.current}% → {sg.required}%</span>
                          </div>
                        </div>
                        <div className="relative h-2.5 bg-white/10 rounded-full overflow-hidden">
                          {/* Required marker */}
                          <div
                            className="absolute top-0 bottom-0 w-0.5 bg-white/30 z-10"
                            style={{ left: `${sg.required}%` }}
                          />
                          {/* Current level */}
                          <motion.div
                            className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${sg.current}%` }}
                            transition={{ delay: 0.6 + i * 0.1, duration: 0.8 }}
                          />
                          {/* Gap overlay */}
                          <motion.div
                            className="absolute top-0 h-full bg-gradient-to-r from-orange-500/30 to-red-500/20 rounded-r-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${sg.required - sg.current}%`, left: `${sg.current}%` }}
                            transition={{ delay: 0.7 + i * 0.1, duration: 0.8 }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="text-center">
                  <button
                    onClick={() => setGenerated(false)}
                    className="btn-secondary mr-4"
                  >
                    Regenerate
                  </button>
                  <button className="btn-primary px-8 py-3 flex items-center gap-2 mx-auto">
                    <BookOpen className="w-5 h-5" />
                    Start Learning Path
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}
