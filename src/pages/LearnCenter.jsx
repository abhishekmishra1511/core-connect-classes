import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Play, Pause, Volume2, Maximize, ChevronDown, ChevronRight,
  CheckCircle, Circle, Download, FileText, MessageSquare, Award,
  BookOpen, Clipboard, Lock, CheckCheck
} from 'lucide-react'
import Sidebar from '../components/layout/Sidebar'
import { courseModules } from '../data/mockData'
import { Link } from 'react-router-dom'

const tabs = [
  { id: 'notes', label: 'Notes', icon: FileText },
  { id: 'assignments', label: 'Assignments', icon: Clipboard },
  { id: 'quiz', label: 'Quiz', icon: BookOpen },
  { id: 'discussion', label: 'Discussion', icon: MessageSquare },
]

const quizQuestions = [
  {
    id: 1,
    question: 'Which layer of the OSI model is responsible for end-to-end communication?',
    options: ['Network Layer', 'Transport Layer', 'Session Layer', 'Data Link Layer'],
    correct: 1,
  },
  {
    id: 2,
    question: 'What is the default subnet mask for a Class C network?',
    options: ['255.0.0.0', '255.255.0.0', '255.255.255.0', '255.255.255.128'],
    correct: 2,
  },
  {
    id: 3,
    question: 'Which protocol operates at the Application layer of the OSI model?',
    options: ['IP', 'TCP', 'HTTP', 'ARP'],
    correct: 2,
  },
]

export default function LearnCenter() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true)
  const [activeTab, setActiveTab] = useState('notes')
  const [expandedModule, setExpandedModule] = useState(1)
  const [currentLesson, setCurrentLesson] = useState({ moduleId: 1, lessonId: 2 })
  const [isPlaying, setIsPlaying] = useState(false)
  const [quizAnswers, setQuizAnswers] = useState({})
  const [quizSubmitted, setQuizSubmitted] = useState(false)

  const totalLessons = courseModules.reduce((acc, m) => acc + m.lessons.length, 0)
  const completedLessons = courseModules.reduce((acc, m) => acc + m.lessons.filter((l) => l.completed).length, 0)
  const progress = Math.round((completedLessons / totalLessons) * 100)

  return (
    <div className="min-h-screen flex">
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

      <div className="flex-1 flex flex-col min-h-screen transition-all duration-300" style={{ marginLeft: sidebarCollapsed ? 72 : 260 }}>
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-[#0F172A]/95 backdrop-blur-xl border-b border-white/10 px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link to="/dashboard" className="text-slate-400 hover:text-white transition-colors text-sm">← Dashboard</Link>
              <span className="text-slate-600">/</span>
              <span className="text-white font-medium text-sm">CCNA 200-301 Complete Course</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-slate-400 text-sm">{progress}% complete</span>
                <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${progress}%` }} />
                </div>
              </div>
              <button className="badge bg-green-500/20 text-green-400 border border-green-500/30 px-3 py-1.5">
                <Award className="w-3.5 h-3.5" />
                Get Certificate
              </button>
            </div>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          {/* Course Nav Sidebar */}
          <aside className="hidden xl:flex flex-col w-80 border-r border-white/10 bg-[#0a1628]/50 overflow-y-auto flex-shrink-0">
            <div className="p-4 border-b border-white/10">
              <h2 className="text-white font-semibold text-sm">Course Content</h2>
              <p className="text-slate-400 text-xs mt-1">{completedLessons}/{totalLessons} lessons · {progress}%</p>
            </div>

            <div className="flex-1 overflow-y-auto">
              {courseModules.map((module) => (
                <div key={module.id}>
                  <button
                    onClick={() => setExpandedModule(expandedModule === module.id ? null : module.id)}
                    className="w-full flex items-center justify-between px-4 py-3.5 text-left hover:bg-white/5 transition-all border-b border-white/5"
                  >
                    <span className="text-white text-sm font-medium">{module.title}</span>
                    {expandedModule === module.id
                      ? <ChevronDown className="w-4 h-4 text-slate-400" />
                      : <ChevronRight className="w-4 h-4 text-slate-400" />
                    }
                  </button>

                  <AnimatePresence>
                    {expandedModule === module.id && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="overflow-hidden bg-white/2"
                      >
                        {module.lessons.map((lesson) => {
                          const isActive = currentLesson.moduleId === module.id && currentLesson.lessonId === lesson.id
                          return (
                            <button
                              key={lesson.id}
                              onClick={() => setCurrentLesson({ moduleId: module.id, lessonId: lesson.id })}
                              className={`w-full flex items-center gap-3 px-5 py-3 text-left transition-all ${
                                isActive ? 'bg-blue-600/20 border-r-2 border-cyan-500' : 'hover:bg-white/5'
                              }`}
                            >
                              {lesson.completed
                                ? <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                                : <Circle className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-600'}`} />
                              }
                              <div className="flex-1 min-w-0">
                                <p className={`text-xs truncate ${isActive ? 'text-white font-medium' : lesson.completed ? 'text-slate-400' : 'text-slate-300'}`}>
                                  {lesson.title}
                                </p>
                                <p className="text-slate-500 text-[10px] mt-0.5">{lesson.duration}</p>
                              </div>
                            </button>
                          )
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 flex flex-col overflow-y-auto">
            {/* Video Player */}
            <div className="relative bg-black aspect-video max-h-[60vh] flex-shrink-0 group">
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-900/40 to-slate-900/80">
                {/* Mock video content */}
                <div className="text-center">
                  <div className="text-8xl mb-6 opacity-80">🌐</div>
                  <h3 className="text-white text-xl font-semibold mb-2">OSI Model Deep Dive</h3>
                  <p className="text-slate-400">Module 1 · Lesson 2 of 4</p>
                </div>
              </div>

              {/* Controls overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                {/* Progress bar */}
                <div className="w-full h-1 bg-white/20 rounded-full mb-3 cursor-pointer hover:h-1.5 transition-all">
                  <div className="w-1/3 h-full bg-cyan-500 rounded-full relative">
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg" />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => setIsPlaying(!isPlaying)} className="text-white hover:text-cyan-400 transition-colors" id="video-play-pause">
                    {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-current" />}
                  </button>
                  <span className="text-slate-300 text-sm">9:30 / 28:45</span>
                  <div className="flex-1" />
                  <Volume2 className="w-5 h-5 text-slate-300 cursor-pointer hover:text-white" />
                  <Maximize className="w-5 h-5 text-slate-300 cursor-pointer hover:text-white" />
                </div>
              </div>
            </div>

            {/* Content Tabs */}
            <div className="flex-1 p-6">
              <div className="max-w-4xl">
                {/* Lesson Title */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-1">OSI Model Deep Dive</h2>
                    <p className="text-slate-400">Understand all 7 layers with real-world examples and packet analysis</p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <button className="flex items-center gap-2 px-3 py-2 glass-card text-slate-400 hover:text-white text-sm rounded-xl transition-all">
                      <Download className="w-4 h-4" />
                      Resources
                    </button>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-1 mb-6 border-b border-white/10">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      id={`learn-tab-${tab.id}`}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all -mb-px ${
                        activeTab === tab.id
                          ? 'border-cyan-500 text-cyan-400'
                          : 'border-transparent text-slate-400 hover:text-white'
                      }`}
                    >
                      <tab.icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <AnimatePresence mode="wait">
                  {activeTab === 'notes' && (
                    <motion.div
                      key="notes"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      <textarea
                        className="input-field min-h-[200px] resize-none font-mono text-sm"
                        placeholder="Take notes here... Your notes are auto-saved."
                        defaultValue={`OSI Model – 7 Layers:\n1. Physical – Bits, cables, hubs\n2. Data Link – MAC, switches, frames\n3. Network – IP, routers, packets\n4. Transport – TCP/UDP, ports, segments\n5. Session – Start/stop/manage sessions\n6. Presentation – Encryption, compression\n7. Application – HTTP, DNS, FTP`}
                      />
                      <p className="text-slate-500 text-xs mt-2">✓ Notes auto-saved</p>
                    </motion.div>
                  )}

                  {activeTab === 'quiz' && (
                    <motion.div
                      key="quiz"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="space-y-6"
                    >
                      {quizQuestions.map((q, qi) => (
                        <div key={q.id} className="glass-card p-5">
                          <p className="text-white font-medium mb-4">{qi + 1}. {q.question}</p>
                          <div className="space-y-2">
                            {q.options.map((opt, oi) => {
                              const selected = quizAnswers[q.id] === oi
                              const isCorrect = oi === q.correct
                              const showResult = quizSubmitted

                              return (
                                <button
                                  key={oi}
                                  onClick={() => !quizSubmitted && setQuizAnswers({ ...quizAnswers, [q.id]: oi })}
                                  className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all ${
                                    showResult
                                      ? isCorrect
                                        ? 'bg-green-500/20 border border-green-500/30 text-green-400'
                                        : selected
                                        ? 'bg-red-500/20 border border-red-500/30 text-red-400'
                                        : 'bg-white/5 text-slate-400'
                                      : selected
                                      ? 'bg-blue-600/20 border border-blue-500/30 text-cyan-400'
                                      : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                                  }`}
                                >
                                  <span className="font-medium mr-2">{String.fromCharCode(65 + oi)}.</span>
                                  {opt}
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      ))}

                      {!quizSubmitted ? (
                        <button
                          onClick={() => setQuizSubmitted(true)}
                          className="btn-primary w-full py-3 flex items-center justify-center gap-2"
                          id="submit-quiz"
                        >
                          <CheckCheck className="w-5 h-5" />
                          Submit Quiz
                        </button>
                      ) : (
                        <div className="glass-card p-5 text-center bg-green-500/5 border-green-500/20">
                          <div className="text-4xl mb-2">🎉</div>
                          <h3 className="text-white font-bold text-lg">Quiz Submitted!</h3>
                          <p className="text-slate-400 text-sm mt-1">You scored 2/3 questions correctly</p>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {activeTab === 'assignments' && (
                    <motion.div key="assignments" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <div className="space-y-4">
                        {[
                          { title: 'Lab 1: Configure OSPF between 3 routers', due: 'Due: Jun 25, 2024', status: 'Pending' },
                          { title: 'Lab 2: Wireshark packet capture analysis', due: 'Due: Jun 28, 2024', status: 'Submitted' },
                        ].map((a) => (
                          <div key={a.title} className="glass-card p-5 flex items-center justify-between">
                            <div>
                              <p className="text-white font-medium">{a.title}</p>
                              <p className="text-slate-400 text-sm mt-1">{a.due}</p>
                            </div>
                            <span className={`badge ${a.status === 'Submitted' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                              {a.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'discussion' && (
                    <motion.div key="discussion" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <div className="space-y-4">
                        {[
                          { user: 'Ravi K.', time: '2 hrs ago', msg: 'Great explanation of the OSI model! I always confused the Session and Presentation layers.', likes: 12 },
                          { user: 'Priya M.', time: '5 hrs ago', msg: 'Can you explain how ARP fits into the OSI model? I thought it was Layer 3 but someone said Layer 2.', likes: 8 },
                          { user: 'Instructor', time: '4 hrs ago', msg: 'ARP operates between Layer 2 and Layer 3 — it translates Layer 3 IP addresses to Layer 2 MAC addresses!', likes: 25, isInstructor: true },
                        ].map((c, i) => (
                          <div key={i} className={`glass-card p-4 ${c.isInstructor ? 'border-cyan-500/30 bg-cyan-900/10' : ''}`}>
                            <div className="flex items-center gap-2 mb-2">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${c.isInstructor ? 'bg-gradient-to-br from-blue-600 to-cyan-600' : 'bg-gradient-to-br from-purple-600 to-pink-600'}`}>
                                {c.user[0]}
                              </div>
                              <span className={`text-sm font-medium ${c.isInstructor ? 'text-cyan-400' : 'text-white'}`}>
                                {c.user}
                                {c.isInstructor && <span className="ml-2 badge bg-cyan-500/20 text-cyan-400 text-[10px]">Instructor</span>}
                              </span>
                              <span className="text-slate-500 text-xs ml-auto">{c.time}</span>
                            </div>
                            <p className="text-slate-300 text-sm">{c.msg}</p>
                            <button className="mt-2 text-slate-500 text-xs hover:text-slate-300 transition-colors">
                              👍 {c.likes} likes
                            </button>
                          </div>
                        ))}
                        <textarea
                          className="input-field resize-none"
                          rows={3}
                          placeholder="Ask a question or leave a comment..."
                          id="discussion-input"
                        />
                        <button className="btn-primary">Post Comment</button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
