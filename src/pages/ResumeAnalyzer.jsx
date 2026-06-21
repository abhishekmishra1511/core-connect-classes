import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Upload, FileText, CheckCircle, AlertCircle, TrendingUp, Target,
  Zap, Star, ArrowUp, ArrowDown, X, Brain, Award, Search
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const atsScore = 78

const scoreBreakdown = [
  { label: 'Keyword Match', score: 85, status: 'good' },
  { label: 'Format Compatibility', score: 90, status: 'good' },
  { label: 'Skills Relevance', score: 72, status: 'warning' },
  { label: 'Experience Description', score: 65, status: 'warning' },
  { label: 'Certifications', score: 80, status: 'good' },
  { label: 'Education', score: 95, status: 'good' },
]

const missingKeywords = ['BGP', 'OSPF', 'Kubernetes', 'Terraform', 'SD-WAN', 'Python', 'Ansible', 'Jenkins']
const presentKeywords = ['CCNA', 'Cisco', 'Routing', 'Switching', 'TCP/IP', 'Networking', 'Linux', 'Firewall']

const improvements = [
  { type: 'error', title: 'Missing critical keywords', desc: 'Add BGP, OSPF, and SD-WAN to match job description requirements' },
  { type: 'warning', title: 'Quantify your achievements', desc: 'Add metrics to bullet points: "Managed network for 500+ users" instead of "Managed network"' },
  { type: 'warning', title: 'Action verbs needed', desc: 'Start bullet points with strong action verbs: Configured, Implemented, Optimized' },
  { type: 'info', title: 'Add certifications section', desc: 'Create a dedicated certifications section to boost ATS score' },
  { type: 'success', title: 'Good formatting', desc: 'Your resume uses ATS-friendly formatting with clear sections' },
]

function ScoreMeter({ score }) {
  const circumference = 2 * Math.PI * 54
  const offset = circumference - (score / 100) * circumference
  const color = score >= 80 ? '#10B981' : score >= 60 ? '#F59E0B' : '#EF4444'

  return (
    <div className="relative w-36 h-36 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
        <motion.circle
          cx="60" cy="60" r="54"
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
          style={{ filter: `drop-shadow(0 0 8px ${color})` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className="text-3xl font-black"
          style={{ color }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
        >
          {score}
        </motion.span>
        <span className="text-slate-400 text-xs font-medium">ATS Score</span>
      </div>
    </div>
  )
}

export default function ResumeAnalyzer() {
  const [uploaded, setUploaded] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)
  const [analyzed, setAnalyzed] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [fileName, setFileName] = useState('')

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setDragActive(false)
    const file = e.dataTransfer?.files[0] || e.target.files?.[0]
    if (file) {
      setFileName(file.name)
      setUploaded(true)
      setAnalyzing(true)
      setTimeout(() => {
        setAnalyzing(false)
        setAnalyzed(true)
      }, 3000)
    }
  }, [])

  const handleReset = () => {
    setUploaded(false)
    setAnalyzing(false)
    setAnalyzed(false)
    setFileName('')
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        {/* Hero */}
        <div className="relative py-16 cyber-bg overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-950/20 via-blue-950/10 to-transparent pointer-events-none" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-600/20 border border-green-500/30 text-green-400 text-sm font-medium mb-5"
            >
              <Brain className="w-4 h-4" />
              AI Resume Scanner
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-white mb-4"
            >
              ATS Resume{' '}
              <span className="gradient-text">Analyzer</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 text-lg max-w-xl mx-auto"
            >
              Upload your resume and get an instant ATS compatibility score, keyword analysis, and actionable improvement suggestions.
            </motion.p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {!analyzed ? (
            <div className="max-w-2xl mx-auto">
              <AnimatePresence mode="wait">
                {!uploaded ? (
                  <motion.div
                    key="upload"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    {/* Drop Zone */}
                    <div
                      className={`glass-card p-12 text-center border-2 border-dashed transition-all duration-300 cursor-pointer ${
                        dragActive ? 'border-cyan-500 bg-cyan-500/10' : 'border-white/20 hover:border-cyan-500/50 hover:bg-white/5'
                      }`}
                      onDragEnter={() => setDragActive(true)}
                      onDragLeave={() => setDragActive(false)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={handleDrop}
                      onClick={() => document.getElementById('resume-file-input').click()}
                    >
                      <input
                        type="file"
                        id="resume-file-input"
                        className="hidden"
                        accept=".pdf,.doc,.docx"
                        onChange={handleDrop}
                      />
                      <motion.div
                        animate={dragActive ? { scale: 1.1 } : { scale: 1 }}
                        className="mb-6"
                      >
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center mx-auto mb-4 shadow-glow-blue">
                          <Upload className="w-10 h-10 text-white" />
                        </div>
                      </motion.div>
                      <h3 className="text-white font-bold text-xl mb-2">
                        {dragActive ? 'Drop your resume here!' : 'Drag & Drop Your Resume'}
                      </h3>
                      <p className="text-slate-400 mb-6">or click to browse files</p>
                      <div className="flex justify-center gap-3">
                        {['PDF', 'DOC', 'DOCX'].map((fmt) => (
                          <span key={fmt} className="badge bg-white/10 text-slate-300 border border-white/20">{fmt}</span>
                        ))}
                      </div>
                    </div>

                    {/* Or use sample */}
                    <div className="text-center mt-6">
                      <button
                        onClick={() => {
                          setFileName('sample_resume.pdf')
                          setUploaded(true)
                          setAnalyzing(true)
                          setTimeout(() => { setAnalyzing(false); setAnalyzed(true) }, 3000)
                        }}
                        id="use-sample-resume"
                        className="text-cyan-400 text-sm hover:underline"
                      >
                        Use sample resume to see how it works →
                      </button>
                    </div>
                  </motion.div>
                ) : analyzing ? (
                  <motion.div
                    key="analyzing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="glass-card p-12 text-center"
                  >
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center mx-auto mb-6">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                      >
                        <Search className="w-10 h-10 text-white" />
                      </motion.div>
                    </div>
                    <h3 className="text-white font-bold text-xl mb-2">Analyzing Your Resume</h3>
                    <p className="text-slate-400 mb-6 text-sm">{fileName}</p>

                    {[
                      'Scanning document structure...',
                      'Extracting keywords & skills...',
                      'Checking ATS compatibility...',
                      'Generating recommendations...',
                    ].map((step, i) => (
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.6 }}
                        className="flex items-center gap-3 text-sm text-left max-w-xs mx-auto mb-2"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: i * 0.6 + 0.3 }}
                        >
                          <CheckCircle className="w-4 h-4 text-green-400" />
                        </motion.div>
                        <span className="text-slate-300">{step}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-white">Resume Analysis Results</h2>
                  <p className="text-slate-400 text-sm mt-1 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    {fileName}
                  </p>
                </div>
                <button onClick={handleReset} className="btn-secondary flex items-center gap-2">
                  <Upload className="w-4 h-4" />
                  Upload New Resume
                </button>
              </div>

              {/* Score Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Main Score */}
                <div className="glass-card p-8 text-center bg-gradient-to-br from-blue-900/20 to-cyan-900/10">
                  <ScoreMeter score={atsScore} />
                  <h3 className="text-white font-bold text-lg mt-4">ATS Compatibility</h3>
                  <p className={`text-sm mt-1 font-medium ${atsScore >= 80 ? 'text-green-400' : atsScore >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                    {atsScore >= 80 ? '✓ Strong Match' : atsScore >= 60 ? '⚠ Needs Improvement' : '✗ Poor Match'}
                  </p>
                </div>

                {/* Score Breakdown */}
                <div className="md:col-span-2 glass-card p-6">
                  <h3 className="text-white font-semibold mb-5">Score Breakdown</h3>
                  <div className="space-y-4">
                    {scoreBreakdown.map((item) => (
                      <div key={item.label}>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-slate-300 text-sm">{item.label}</span>
                          <span className={`text-sm font-semibold ${
                            item.status === 'good' ? 'text-green-400' : 'text-yellow-400'
                          }`}>{item.score}%</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full ${
                              item.status === 'good'
                                ? 'bg-gradient-to-r from-green-500 to-emerald-400'
                                : 'bg-gradient-to-r from-yellow-500 to-orange-400'
                            }`}
                            initial={{ width: 0 }}
                            animate={{ width: `${item.score}%` }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Keywords Analysis */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Present Keywords */}
                <div className="glass-card p-6">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    Present Keywords
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {presentKeywords.map((kw) => (
                      <span key={kw} className="badge bg-green-500/15 text-green-400 border border-green-500/20 px-3 py-1.5">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Missing Keywords */}
                <div className="glass-card p-6">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-red-400" />
                    Missing Keywords
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {missingKeywords.map((kw) => (
                      <span key={kw} className="badge bg-red-500/15 text-red-400 border border-red-500/20 px-3 py-1.5">
                        <X className="w-3 h-3 mr-1" />
                        {kw}
                      </span>
                    ))}
                  </div>
                  <p className="text-slate-400 text-xs mt-4">Add these keywords to your resume to improve ATS matching</p>
                </div>
              </div>

              {/* Improvement Suggestions */}
              <div className="glass-card p-6">
                <h3 className="text-white font-semibold mb-5 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-400" />
                  Improvement Suggestions
                </h3>
                <div className="space-y-3">
                  {improvements.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className={`flex items-start gap-4 p-4 rounded-xl ${
                        item.type === 'error' ? 'bg-red-500/10 border border-red-500/20' :
                        item.type === 'warning' ? 'bg-yellow-500/10 border border-yellow-500/20' :
                        item.type === 'success' ? 'bg-green-500/10 border border-green-500/20' :
                        'bg-blue-500/10 border border-blue-500/20'
                      }`}
                    >
                      <div className={`flex-shrink-0 mt-0.5 ${
                        item.type === 'error' ? 'text-red-400' :
                        item.type === 'warning' ? 'text-yellow-400' :
                        item.type === 'success' ? 'text-green-400' : 'text-blue-400'
                      }`}>
                        {item.type === 'error' ? <AlertCircle className="w-5 h-5" /> :
                         item.type === 'warning' ? <AlertCircle className="w-5 h-5" /> :
                         item.type === 'success' ? <CheckCircle className="w-5 h-5" /> :
                         <Zap className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="text-white font-medium text-sm">{item.title}</p>
                        <p className="text-slate-400 text-sm mt-0.5">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}
