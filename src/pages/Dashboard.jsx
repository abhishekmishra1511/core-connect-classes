import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts'
import {
  Clock, BookOpen, Award, TrendingUp, Bell, Calendar,
  Flame, Trophy, Target, Play, ChevronRight, Zap
} from 'lucide-react'
import Sidebar from '../components/layout/Sidebar'
import {
  dashboardStats, weeklyStudyData, upcomingClasses, achievements, courses
} from '../data/mockData'
import { Link } from 'react-router-dom'

function StatCard({ stat, icon: Icon, gradient, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="stat-card group hover:border-white/20 transition-all duration-300"
    >
      {/* Glow effect */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${gradient} rounded-2xl pointer-events-none`}
        style={{ opacity: 0.05 }}
      />

      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <span className="text-green-400 text-xs font-medium bg-green-500/10 px-2.5 py-1 rounded-full">
          {stat.change}
        </span>
      </div>

      <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
      <div className="text-slate-400 text-sm">{stat.label}</div>

      {/* Progress bar */}
      <div className="mt-4 h-1 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className={`h-full bg-gradient-to-r ${gradient} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: '70%' }}
          transition={{ delay: delay + 0.3, duration: 1, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  )
}

// Learning Heatmap
function Heatmap() {
  const weeks = 12
  const days = 7
  const data = Array.from({ length: weeks * days }, () => Math.random())

  const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  return (
    <div className="glass-card p-6">
      <h3 className="text-white font-semibold mb-5 flex items-center gap-2">
        <Flame className="w-5 h-5 text-orange-400" />
        Learning Streak
        <span className="ml-auto text-orange-400 text-sm font-medium">🔥 14-day streak</span>
      </h3>
      <div className="flex gap-1 overflow-x-auto pb-2">
        <div className="flex flex-col gap-1 mr-2">
          {dayLabels.map((d) => (
            <div key={d} className="text-slate-500 text-[10px] h-4 flex items-center">{d}</div>
          ))}
        </div>
        {Array.from({ length: weeks }).map((_, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {Array.from({ length: days }).map((_, di) => {
              const val = data[wi * days + di]
              return (
                <div
                  key={di}
                  className="w-4 h-4 rounded-sm transition-all hover:scale-125 cursor-default"
                  style={{
                    background: val < 0.2
                      ? 'rgba(255,255,255,0.05)'
                      : val < 0.5
                      ? 'rgba(6,182,212,0.3)'
                      : val < 0.75
                      ? 'rgba(6,182,212,0.6)'
                      : 'rgba(6,182,212,0.9)',
                  }}
                  title={`${Math.round(val * 5)} hours`}
                />
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 border border-white/20">
        <p className="text-slate-400 text-xs mb-1">{label}</p>
        <p className="text-cyan-400 font-semibold">{payload[0]?.value}h studied</p>
        {payload[1] && <p className="text-slate-500 text-xs">Target: {payload[1].value}h</p>}
      </div>
    )
  }
  return null
}

export default function Dashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const statConfigs = [
    { key: 'learningHours', icon: Clock, gradient: 'from-cyan-600 to-blue-600', delay: 0.1 },
    { key: 'coursesCompleted', icon: BookOpen, gradient: 'from-green-600 to-emerald-600', delay: 0.2 },
    { key: 'certifications', icon: Award, gradient: 'from-yellow-500 to-orange-500', delay: 0.3 },
    { key: 'careerScore', icon: TrendingUp, gradient: 'from-purple-600 to-pink-600', delay: 0.4 },
  ]

  return (
    <div className="min-h-screen flex">
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

      {/* Main */}
      <div
        className="flex-1 min-h-screen transition-all duration-300"
        style={{ marginLeft: sidebarCollapsed ? 72 : 260 }}
      >
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-[#0F172A]/90 backdrop-blur-xl border-b border-white/10 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white">Student Dashboard</h1>
              <p className="text-slate-400 text-sm">Welcome back, Arjun! 👋</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative p-2.5 rounded-xl glass-card text-slate-400 hover:text-white transition-all">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cyan-400 rounded-full" />
              </button>
              <Link to="/ai-career" className="btn-primary text-sm py-2.5 px-4 flex items-center gap-2">
                <Zap className="w-4 h-4" />
                AI Career
              </Link>
            </div>
          </div>
        </header>

        <main className="p-6 space-y-6">
          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {statConfigs.map(({ key, ...rest }) => (
              <StatCard key={key} stat={dashboardStats[key]} {...rest} />
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Weekly Study Graph */}
            <div className="xl:col-span-2 glass-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white font-semibold flex items-center gap-2">
                  <Target className="w-5 h-5 text-cyan-400" />
                  Weekly Study Hours
                </h3>
                <span className="text-slate-400 text-sm">This week: <span className="text-white font-semibold">25 hrs</span></span>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={weeklyStudyData}>
                  <defs>
                    <linearGradient id="studyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="targetGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="day" tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="hours" stroke="#06B6D4" strokeWidth={2.5} fill="url(#studyGrad)" />
                  <Area type="monotone" dataKey="target" stroke="#2563EB" strokeWidth={1.5} strokeDasharray="5 5" fill="url(#targetGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Upcoming Classes */}
            <div className="glass-card p-6">
              <h3 className="text-white font-semibold mb-5 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-400" />
                Upcoming Classes
              </h3>
              <div className="space-y-3">
                {upcomingClasses.map((cls) => (
                  <div key={cls.id} className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all cursor-pointer group">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-medium truncate group-hover:text-cyan-400 transition-colors">{cls.title}</p>
                        <p className="text-slate-400 text-xs mt-0.5">{cls.instructor}</p>
                        <p className="text-cyan-400 text-xs mt-1 font-medium">{cls.time}</p>
                      </div>
                      <span className={`badge text-xs flex-shrink-0 ${
                        cls.type === 'Live Lab' ? 'bg-green-500/20 text-green-400' :
                        cls.type === 'Webinar' ? 'bg-purple-500/20 text-purple-400' :
                        'bg-blue-500/20 text-blue-400'
                      }`}>
                        {cls.type}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 text-sm transition-all flex items-center justify-center gap-1">
                View Full Schedule <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Heatmap */}
            <div className="xl:col-span-2">
              <Heatmap />
            </div>

            {/* Achievements */}
            <div className="glass-card p-6">
              <h3 className="text-white font-semibold mb-5 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-400" />
                Achievements
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {achievements.map((ach) => (
                  <div
                    key={ach.id}
                    className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all ${
                      ach.earned ? 'bg-white/10 hover:bg-white/15' : 'bg-white/3 opacity-40'
                    }`}
                  >
                    <span className={`text-2xl ${ach.earned ? '' : 'grayscale'}`}>{ach.icon}</span>
                    <span className={`text-[10px] text-center font-medium leading-tight ${ach.earned ? 'text-white' : 'text-slate-600'}`}>
                      {ach.title}
                    </span>
                    {ach.earned && <span className="w-1.5 h-1.5 rounded-full bg-green-400" />}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* In-Progress Courses */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <Play className="w-5 h-5 text-cyan-400" />
                Continue Learning
              </h3>
              <Link to="/courses" className="text-cyan-400 text-sm hover:underline">View All</Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {courses.slice(0, 3).map((course, i) => (
                <Link to="/learn/1" key={course.id} className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all group">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center text-xl flex-shrink-0`}>
                    {course.thumbnail}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate group-hover:text-cyan-400 transition-colors">{course.title}</p>
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                        <span>Progress</span>
                        <span className="text-white">{[35, 70, 12][i]}%</span>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${course.color} rounded-full`}
                          style={{ width: `${[35, 70, 12][i]}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
