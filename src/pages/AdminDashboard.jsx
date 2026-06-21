import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import {
  TrendingUp, Users, BookOpen, DollarSign, Bell, Settings,
  ArrowUpRight, ArrowDownRight, Eye, ShoppingCart, Star, Award
} from 'lucide-react'
import Sidebar from '../components/layout/Sidebar'
import { revenueData, adminStats, courses } from '../data/mockData'

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 border border-white/20 text-sm">
        <p className="text-slate-400 mb-1">{label}</p>
        {payload.map((p) => (
          <p key={p.name} style={{ color: p.color }} className="font-semibold">
            {p.name}: {typeof p.value === 'number' && p.value > 10000
              ? `₹${(p.value / 100000).toFixed(1)}L`
              : p.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

const topCourses = courses.slice(0, 5).map((c, i) => ({
  ...c,
  revenue: ['₹2.4L', '₹1.9L', '₹1.7L', '₹1.2L', '₹0.9L'][i],
  growth: ['+18%', '+12%', '+25%', '+8%', '-3%'][i],
  positive: [true, true, true, true, false][i],
}))

const trafficSources = [
  { name: 'Organic Search', value: 42, color: '#06B6D4' },
  { name: 'Direct', value: 28, color: '#2563EB' },
  { name: 'Social Media', value: 18, color: '#10B981' },
  { name: 'Referral', value: 12, color: '#F59E0B' },
]

const instructors = [
  { name: 'Rajesh Kumar', courses: 4, students: 15420, rating: 4.9, revenue: '₹12.4L', avatar: 'RK', color: 'from-blue-600 to-cyan-600' },
  { name: 'Priya Sharma', courses: 3, students: 9830, rating: 4.8, revenue: '₹9.1L', avatar: 'PS', color: 'from-red-600 to-pink-600' },
  { name: 'Amit Patel', courses: 5, students: 21340, rating: 4.9, revenue: '₹18.2L', avatar: 'AP', color: 'from-yellow-500 to-orange-600' },
  { name: 'Vikram Singh', courses: 2, students: 7654, rating: 4.7, revenue: '₹7.8L', avatar: 'VS', color: 'from-purple-600 to-violet-700' },
]

function StatCard({ stat, icon: Icon, gradient, index }) {
  const isPositive = stat.change.startsWith('+')
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="stat-card hover:border-white/20 transition-all duration-300 group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${
          isPositive ? 'text-green-400 bg-green-500/10' : 'text-red-400 bg-red-500/10'
        }`}>
          {isPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
          {stat.change}
        </div>
      </div>
      <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
      <div className="text-slate-400 text-sm">{stat.label}</div>
    </motion.div>
  )
}

export default function AdminDashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const statConfigs = [
    { key: 'totalRevenue', icon: DollarSign, gradient: 'from-green-600 to-emerald-600' },
    { key: 'totalStudents', icon: Users, gradient: 'from-blue-600 to-cyan-600' },
    { key: 'activeCourses', icon: BookOpen, gradient: 'from-purple-600 to-violet-600' },
    { key: 'conversionRate', icon: TrendingUp, gradient: 'from-yellow-500 to-orange-500' },
  ]

  return (
    <div className="min-h-screen flex">
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

      <div
        className="flex-1 min-h-screen transition-all duration-300"
        style={{ marginLeft: sidebarCollapsed ? 72 : 260 }}
      >
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-[#0F172A]/90 backdrop-blur-xl border-b border-white/10 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white">Admin Dashboard</h1>
              <p className="text-slate-400 text-sm">Business Intelligence & Analytics</p>
            </div>
            <div className="flex items-center gap-3">
              <select className="input-field py-2 text-sm w-auto" id="date-range-select">
                <option>Last 12 months</option>
                <option>Last 30 days</option>
                <option>Last 7 days</option>
              </select>
              <button className="relative p-2.5 rounded-xl glass-card text-slate-400 hover:text-white">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <button className="p-2.5 rounded-xl glass-card text-slate-400 hover:text-white" id="admin-settings">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        <main className="p-6 space-y-6">
          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {statConfigs.map(({ key, ...rest }, i) => (
              <StatCard key={key} stat={adminStats[key]} {...rest} index={i} />
            ))}
          </div>

          {/* Revenue Chart + Traffic Sources */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Revenue Chart */}
            <div className="xl:col-span-2 glass-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white font-semibold flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                  Revenue & Student Growth
                </h3>
                <div className="flex gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-green-400 inline-block rounded" />Revenue</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-blue-400 inline-block rounded" />Students</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="studentsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="revenue" orientation="left" tick={{ fill: '#94A3B8', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v/100000}L`} />
                  <YAxis yAxisId="students" orientation="right" tick={{ fill: '#94A3B8', fontSize: 10 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area yAxisId="revenue" type="monotone" dataKey="revenue" name="Revenue" stroke="#10B981" strokeWidth={2.5} fill="url(#revenueGrad)" />
                  <Area yAxisId="students" type="monotone" dataKey="students" name="Students" stroke="#2563EB" strokeWidth={2} fill="url(#studentsGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Traffic Sources */}
            <div className="glass-card p-6">
              <h3 className="text-white font-semibold mb-5 flex items-center gap-2">
                <Eye className="w-5 h-5 text-blue-400" />
                Traffic Sources
              </h3>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={trafficSources}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {trafficSources.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `${v}%`} contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2.5 mt-2">
                {trafficSources.map((s) => (
                  <div key={s.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-sm" style={{ background: s.color }} />
                      <span className="text-slate-300 text-sm">{s.name}</span>
                    </div>
                    <span className="text-white font-semibold text-sm">{s.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top Courses + Instructor Performance */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Top Selling Courses */}
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-white font-semibold flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-cyan-400" />
                  Top Selling Courses
                </h3>
              </div>
              <div className="space-y-3">
                {topCourses.map((c, i) => (
                  <div key={c.id} className="flex items-center gap-4 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all">
                    <span className="text-slate-500 text-sm font-bold w-5 flex-shrink-0">{i + 1}</span>
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-lg flex-shrink-0`}>
                      {c.thumbnail}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{c.title}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-slate-400 text-xs">{c.rating}</span>
                        <span className="text-slate-600">·</span>
                        <span className="text-slate-400 text-xs">{(c.students/1000).toFixed(1)}k students</span>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-white font-semibold text-sm">{c.revenue}</div>
                      <div className={`text-xs font-medium flex items-center gap-0.5 justify-end ${c.positive ? 'text-green-400' : 'text-red-400'}`}>
                        {c.positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {c.growth}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Instructor Performance */}
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-white font-semibold flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-400" />
                  Instructor Performance
                </h3>
              </div>
              <div className="space-y-3">
                {instructors.map((inst) => (
                  <div key={inst.name} className="flex items-center gap-4 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${inst.color} flex items-center justify-center font-bold text-sm flex-shrink-0`}>
                      {inst.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium">{inst.name}</p>
                      <p className="text-slate-400 text-xs mt-0.5">{inst.courses} courses · {(inst.students/1000).toFixed(1)}k students</p>
                      <div className="flex items-center gap-1 mt-1">
                        <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div
                            className={`h-full bg-gradient-to-r ${inst.color} rounded-full`}
                            style={{ width: `${(inst.rating / 5) * 100}%` }}
                          />
                        </div>
                        <span className="text-yellow-400 text-xs font-medium">★ {inst.rating}</span>
                      </div>
                    </div>
                    <div className="text-white font-bold text-sm flex-shrink-0">{inst.revenue}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Conversion Funnel */}
          <div className="glass-card p-6">
            <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-400" />
              Conversion Funnel
            </h3>
            <div className="space-y-3">
              {[
                { stage: 'Website Visitors', count: 124500, pct: 100, color: 'from-slate-600 to-slate-700' },
                { stage: 'Course Page Views', count: 48200, pct: 38.7, color: 'from-blue-700 to-blue-800' },
                { stage: 'Free Trial Started', count: 12800, pct: 10.3, color: 'from-cyan-700 to-cyan-800' },
                { stage: 'Enrolled (Paid)', count: 5630, pct: 4.5, color: 'from-purple-700 to-purple-800' },
                { stage: 'Course Completed', count: 2890, pct: 2.3, color: 'from-green-700 to-green-800' },
              ].map((stage) => (
                <div key={stage.stage} className="flex items-center gap-4">
                  <span className="text-slate-400 text-sm w-44 flex-shrink-0">{stage.stage}</span>
                  <div className="flex-1 h-8 bg-white/5 rounded-lg overflow-hidden relative">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${stage.color} rounded-lg flex items-center px-3`}
                      initial={{ width: 0 }}
                      animate={{ width: `${stage.pct}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                  </div>
                  <div className="text-right flex-shrink-0 w-24">
                    <span className="text-white font-semibold text-sm">{stage.count.toLocaleString()}</span>
                    <span className="text-slate-500 text-xs ml-1">({stage.pct}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
