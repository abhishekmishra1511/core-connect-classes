import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Network, LayoutDashboard, BookOpen, Trophy, Brain,
  FileText, BarChart3, Settings, LogOut, ChevronLeft,
  ChevronRight, Bell, User, Shield, Cloud, Terminal, Zap
} from 'lucide-react'

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard', color: 'text-cyan-400' },
  { icon: BookOpen, label: 'My Courses', href: '/learn/1', color: 'text-blue-400' },
  { icon: Trophy, label: 'Achievements', href: '/dashboard', color: 'text-yellow-400' },
  { icon: Brain, label: 'AI Navigator', href: '/ai-career', color: 'text-purple-400' },
  { icon: FileText, label: 'Resume Analyzer', href: '/resume-analyzer', color: 'text-green-400' },
  { icon: BarChart3, label: 'Admin Panel', href: '/admin', color: 'text-red-400' },
]

export default function Sidebar({ collapsed, onToggle }) {
  const location = useLocation()

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed left-0 top-0 h-full z-40 flex flex-col bg-[#0a1628]/95 backdrop-blur-xl border-r border-white/10 overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center gap-3 p-4 h-16 lg:h-20 border-b border-white/10">
        <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
          <Network className="w-4 h-4 text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="font-bold text-sm gradient-text whitespace-nowrap">Core Connect</div>
              <div className="text-[9px] text-slate-500 tracking-widest uppercase">Classes</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Toggle Button */}
      <button
        onClick={onToggle}
        id="sidebar-toggle"
        aria-label="Toggle sidebar"
        className="absolute -right-3 top-24 w-6 h-6 bg-[#0a1628] border border-white/20 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-500/50 transition-all z-50"
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>

      {/* User Profile */}
      <div className={`p-4 border-b border-white/10 ${collapsed ? 'flex justify-center' : ''}`}>
        {collapsed ? (
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-sm font-bold">
            AR
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center font-bold flex-shrink-0">
              AR
            </div>
            <div className="overflow-hidden">
              <div className="text-sm font-semibold text-white truncate">Arjun Reddy</div>
              <div className="text-xs text-slate-400 truncate">CCNA Student</div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {sidebarItems.map((item) => {
          const isActive = location.pathname === item.href
          return (
            <Link
              key={item.label}
              to={item.href}
              className={`sidebar-item ${isActive ? 'active' : ''} ${collapsed ? 'justify-center px-2' : ''}`}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? item.color : ''}`} />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-sm font-medium whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-white/10 space-y-1">
        <button className={`sidebar-item w-full ${collapsed ? 'justify-center px-2' : ''}`} title={collapsed ? 'Settings' : undefined}>
          <Settings className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span className="text-sm font-medium">Settings</span>}
        </button>
        <Link to="/" className={`sidebar-item w-full text-red-400 hover:text-red-300 hover:bg-red-500/10 ${collapsed ? 'justify-center px-2' : ''}`} title={collapsed ? 'Logout' : undefined}>
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span className="text-sm font-medium">Logout</span>}
        </Link>
      </div>
    </motion.aside>
  )
}
