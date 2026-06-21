import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Network, Eye, EyeOff, Mail, Lock, CheckCircle,
  ArrowRight, Zap, Shield, TrendingUp, BookOpen
} from 'lucide-react'

const statsHighlights = [
  { value: '15,000+', label: 'Active Students', icon: '👨‍💻' },
  { value: '95%', label: 'Pass Rate', icon: '✅' },
  { value: '₹18L+', label: 'Avg Salary After', icon: '💼' },
  { value: '100+', label: 'Hiring Partners', icon: '🏢' },
]

export default function Login() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [forgotMode, setForgotMode] = useState(false)
  const [forgotSent, setForgotSent] = useState(false)

  const [form, setForm] = useState({ email: '', password: '', rememberMe: false })
  const [errors, setErrors] = useState({})

  const set = (field, val) => {
    setForm((f) => ({ ...f, [field]: val }))
    setErrors((e) => ({ ...e, [field]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Enter a valid email address'
    if (!forgotMode && form.password.length < 6) errs.password = 'Password must be at least 6 characters'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    if (forgotMode) {
      setLoading(true)
      setTimeout(() => { setLoading(false); setForgotSent(true) }, 1500)
      return
    }

    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      navigate('/dashboard')
    }, 1800)
  }

  return (
    <div className="min-h-screen flex overflow-hidden">
      {/* ─── Left Panel – Visual ─── */}
      <div className="hidden lg:flex lg:w-[45%] relative flex-col justify-between p-12 overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#060d1a] via-[#0a1628] to-[#0d1f3d]" />
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              'linear-gradient(rgba(6,182,212,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.04) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-blue-600/8 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-cyan-600/8 blur-3xl pointer-events-none" />

        <div className="relative z-10">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 mb-16 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-glow-blue group-hover:shadow-glow-cyan transition-all duration-300">
              <Network className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="font-bold text-xl gradient-text">Core Connect</div>
              <div className="text-[10px] text-slate-400 tracking-widest uppercase">Classes</div>
            </div>
          </Link>

          {/* Headline */}
          <div className="mb-12">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold text-white leading-tight mb-4"
            >
              Welcome Back to Your{' '}
              <span className="gradient-text">IT Career Hub</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-slate-400 text-lg leading-relaxed"
            >
              Continue your learning journey. Pick up right where you left off — your courses, labs, and career roadmap are waiting.
            </motion.p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4 mb-10">
            {statsHighlights.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.1 }}
                className="glass-card p-4 text-center hover:border-white/15 transition-all duration-200"
              >
                <div className="text-2xl mb-2">{s.icon}</div>
                <div className="text-xl font-bold gradient-text">{s.value}</div>
                <div className="text-slate-400 text-xs mt-0.5">{s.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Feature highlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-5 bg-gradient-to-r from-blue-900/30 to-cyan-900/20"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center flex-shrink-0">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <div className="font-semibold text-white">What's new for you today</div>
            </div>
            <ul className="space-y-2">
              {[
                'OSPF Lab session at 7:00 PM tonight',
                'New AWS quiz available in your course',
                'Career Score updated — check it out!',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
                  <span className="text-cyan-400 mt-0.5 flex-shrink-0">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* ─── Right Panel – Login Form ─── */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative overflow-y-auto bg-[#0F172A]">
        {/* Mobile bg decoration */}
        <div className="absolute inset-0 lg:hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-radial from-blue-600/10 to-transparent" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-radial from-cyan-600/10 to-transparent" />
        </div>

        <div className="w-full max-w-md relative z-10">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
              <Network className="w-5 h-5 text-white" />
            </div>
            <div className="gradient-text font-bold text-lg">Core Connect Classes</div>
          </div>

          <AnimatePresence mode="wait">
            {forgotSent ? (
              /* ── Forgot Password Sent ── */
              <motion.div
                key="sent"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center mx-auto mb-6 shadow-glow-blue">
                  <Mail className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-3">Check Your Inbox</h2>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs mx-auto">
                  We've sent a password reset link to <span className="text-cyan-400 font-medium">{form.email}</span>. Check your email and follow the instructions.
                </p>
                <button
                  onClick={() => { setForgotMode(false); setForgotSent(false) }}
                  className="btn-primary px-6 py-2.5 flex items-center gap-2 mx-auto"
                >
                  Back to Login
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="login-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {/* Header */}
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">
                    {forgotMode ? 'Reset Password' : 'Sign In'}
                  </h2>
                  {!forgotMode ? (
                    <p className="text-slate-400">
                      Don't have an account?{' '}
                      <Link to="/register" className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors underline underline-offset-2">
                        Create one free
                      </Link>
                    </p>
                  ) : (
                    <p className="text-slate-400 text-sm">
                      Enter your email to receive a password reset link.
                    </p>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Google sign in */}
                  {!forgotMode && (
                    <>
                      <button
                        type="button"
                        id="google-signin"
                        onClick={() => navigate('/dashboard')}
                        className="w-full flex items-center justify-center gap-3 py-3 glass-card hover:border-white/20 transition-all duration-200 rounded-xl font-medium text-white"
                      >
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        Continue with Google
                      </button>

                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-px bg-white/10" />
                        <span className="text-slate-500 text-sm">or sign in with email</span>
                        <div className="flex-1 h-px bg-white/10" />
                      </div>
                    </>
                  )}

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="login-email">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        id="login-email"
                        type="email"
                        autoComplete="email"
                        className={`input-field pl-10 ${errors.email ? 'border-red-500' : ''}`}
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={(e) => set('email', e.target.value)}
                      />
                    </div>
                    {errors.email && <p className="text-red-400 text-xs mt-1.5">⚠ {errors.email}</p>}
                  </div>

                  {/* Password (hidden in forgot mode) */}
                  {!forgotMode && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-sm font-medium text-slate-300" htmlFor="login-password">
                          Password
                        </label>
                        <button
                          type="button"
                          onClick={() => setForgotMode(true)}
                          className="text-cyan-400 text-xs hover:text-cyan-300 transition-colors"
                          id="forgot-password-btn"
                        >
                          Forgot password?
                        </button>
                      </div>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          id="login-password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="current-password"
                          className={`input-field pl-10 pr-10 ${errors.password ? 'border-red-500' : ''}`}
                          placeholder="Enter your password"
                          value={form.password}
                          onChange={(e) => set('password', e.target.value)}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                          id="toggle-login-password"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {errors.password && <p className="text-red-400 text-xs mt-1.5">⚠ {errors.password}</p>}
                    </div>
                  )}

                  {/* Remember me */}
                  {!forgotMode && (
                    <label className="flex items-center gap-3 cursor-pointer group" htmlFor="remember-me">
                      <div className="relative">
                        <input
                          type="checkbox"
                          id="remember-me"
                          className="sr-only"
                          checked={form.rememberMe}
                          onChange={(e) => set('rememberMe', e.target.checked)}
                        />
                        <div
                          className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${
                            form.rememberMe
                              ? 'bg-gradient-to-br from-blue-600 to-cyan-600 border-transparent'
                              : 'border-slate-500 group-hover:border-slate-400'
                          }`}
                        >
                          {form.rememberMe && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                        </div>
                      </div>
                      <span className="text-sm text-slate-400">Remember me for 30 days</span>
                    </label>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    id="login-submit"
                    disabled={loading}
                    className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 text-base"
                  >
                    {loading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        />
                        {forgotMode ? 'Sending Reset Link...' : 'Signing In...'}
                      </>
                    ) : forgotMode ? (
                      <>
                        <Mail className="w-5 h-5" />
                        Send Reset Link
                      </>
                    ) : (
                      <>
                        <Zap className="w-5 h-5" />
                        Sign In to Dashboard
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>

                  {/* Cancel forgot */}
                  {forgotMode && (
                    <button
                      type="button"
                      onClick={() => setForgotMode(false)}
                      className="btn-secondary w-full py-3"
                    >
                      ← Back to Sign In
                    </button>
                  )}
                </form>

                {/* Quick access demo */}
                {!forgotMode && (
                  <div className="mt-6 p-4 glass-card rounded-xl bg-blue-900/10 border-blue-500/20">
                    <p className="text-slate-400 text-xs text-center mb-3 font-medium uppercase tracking-wider">Quick Demo Access</p>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: 'Student', href: '/dashboard', icon: BookOpen, color: 'from-blue-600 to-cyan-600' },
                        { label: 'AI Tools', href: '/ai-career', icon: Zap, color: 'from-purple-600 to-pink-600' },
                        { label: 'Admin', href: '/admin', icon: Shield, color: 'from-red-600 to-orange-600' },
                      ].map((d) => (
                        <Link
                          key={d.label}
                          to={d.href}
                          className="flex flex-col items-center gap-1.5 p-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-all group"
                        >
                          <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${d.color} flex items-center justify-center`}>
                            <d.icon className="w-3.5 h-3.5 text-white" />
                          </div>
                          <span className="text-xs text-slate-400 group-hover:text-white transition-colors">{d.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                <p className="text-center text-slate-500 text-xs mt-8">
                  © 2024 Core Connect Classes · All rights reserved
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
