import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Network, Eye, EyeOff, User, Mail, Phone, Lock, CheckCircle,
  ArrowRight, Zap, Shield, Award, Users, ChevronRight, Star
} from 'lucide-react'

const courses = ['CCNA / Networking', 'Cyber Security', 'AWS / Cloud', 'DevOps / Kubernetes', 'Linux Administration', 'Azure', 'CCNP Advanced', 'VMware']

const benefits = [
  { icon: Shield, text: '250+ expert-led courses', color: 'text-cyan-400' },
  { icon: Award, text: '95% certification pass rate', color: 'text-green-400' },
  { icon: Users, text: '15,000+ students community', color: 'text-blue-400' },
  { icon: Zap, text: 'AI-powered career guidance', color: 'text-purple-400' },
]

function PasswordStrength({ password }) {
  const checks = [
    { label: 'At least 8 characters', pass: password.length >= 8 },
    { label: 'Contains uppercase', pass: /[A-Z]/.test(password) },
    { label: 'Contains number', pass: /\d/.test(password) },
    { label: 'Contains special char', pass: /[^A-Za-z0-9]/.test(password) },
  ]
  const strength = checks.filter((c) => c.pass).length
  const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500']
  const labels = ['Weak', 'Fair', 'Good', 'Strong']

  if (!password) return null

  return (
    <div className="mt-2 space-y-2">
      <div className="flex gap-1">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`flex-1 h-1.5 rounded-full transition-all duration-300 ${
              i < strength ? colors[strength - 1] : 'bg-white/10'
            }`}
          />
        ))}
      </div>
      {strength > 0 && (
        <p className={`text-xs font-medium ${
          strength === 4 ? 'text-green-400' : strength === 3 ? 'text-yellow-400' : 'text-orange-400'
        }`}>
          Password strength: {labels[strength - 1]}
        </p>
      )}
      <div className="grid grid-cols-2 gap-1 mt-1">
        {checks.map((c) => (
          <div key={c.label} className={`flex items-center gap-1.5 text-[11px] ${c.pass ? 'text-green-400' : 'text-slate-500'}`}>
            <CheckCircle className={`w-3 h-3 flex-shrink-0 ${c.pass ? 'opacity-100' : 'opacity-30'}`} />
            {c.label}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Register() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    course: '',
    agreeTerms: false,
  })
  const [errors, setErrors] = useState({})

  const set = (field, val) => {
    setForm((f) => ({ ...f, [field]: val }))
    setErrors((e) => ({ ...e, [field]: '' }))
  }

  const validateStep1 = () => {
    const errs = {}
    if (!form.fullName.trim()) errs.fullName = 'Full name is required'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Enter a valid email'
    if (!form.phone.match(/^[6-9]\d{9}$/)) errs.phone = 'Enter a valid 10-digit phone number'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const validateStep2 = () => {
    const errs = {}
    if (form.password.length < 8) errs.password = 'Password must be at least 8 characters'
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match'
    if (!form.course) errs.course = 'Please select your course of interest'
    if (!form.agreeTerms) errs.agreeTerms = 'You must agree to the terms'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleNext = () => {
    if (validateStep1()) setStep(2)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validateStep2()) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      setTimeout(() => navigate('/dashboard'), 2500)
    }, 2000)
  }

  return (
    <div className="min-h-screen flex overflow-hidden">
      {/* ─── Left Panel – Branding ─── */}
      <div className="hidden lg:flex lg:w-[45%] relative flex-col justify-between p-12 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#0f1f3d] to-[#0a1628]" />
        <div
          className="absolute inset-0 cyber-bg opacity-50"
          style={{
            backgroundImage:
              'linear-gradient(rgba(6,182,212,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.04) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        {/* Glow orbs */}
        <div className="absolute top-20 left-20 w-72 h-72 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 right-10 w-64 h-64 rounded-full bg-cyan-600/10 blur-3xl pointer-events-none" />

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
          <div className="mb-10">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold text-white leading-tight mb-4"
            >
              Start Your IT Career Journey{' '}
              <span className="gradient-text">Today</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-slate-400 text-lg leading-relaxed"
            >
              Join 15,000+ professionals who've transformed their careers through industry-focused training and real virtual labs.
            </motion.p>
          </div>

          {/* Benefits */}
          <div className="space-y-4 mb-12">
            {benefits.map((b, i) => (
              <motion.div
                key={b.text}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.1 }}
                className="flex items-center gap-4 p-4 glass-card hover:border-white/15 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <b.icon className={`w-5 h-5 ${b.color}`} />
                </div>
                <span className="text-slate-200 font-medium">{b.text}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="relative z-10 glass-card p-5"
        >
          <div className="flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <p className="text-slate-300 text-sm italic leading-relaxed mb-4">
            "Core Connect's CCNA course was the turning point in my career. I went from helpdesk support to a network engineer at Cisco in under a year!"
          </p>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center text-sm font-bold">
              AS
            </div>
            <div>
              <div className="text-white text-sm font-semibold">Arjun Sharma</div>
              <div className="text-slate-400 text-xs">Network Engineer · Cisco Systems</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ─── Right Panel – Form ─── */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative overflow-y-auto bg-[#0F172A]">
        {/* Mobile background */}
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
            {success ? (
              /* ── Success State ── */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-glow-green"
                >
                  <CheckCircle className="w-12 h-12 text-white" />
                </motion.div>
                <h2 className="text-3xl font-bold text-white mb-3">Welcome Aboard! 🎉</h2>
                <p className="text-slate-400 mb-2">Account created successfully.</p>
                <p className="text-cyan-400 text-sm">Redirecting to your dashboard...</p>
                <div className="mt-6 flex justify-center gap-1">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-cyan-500"
                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1, delay: i * 0.2, repeat: Infinity }}
                    />
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {/* Header */}
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-white mb-2">Create Your Account</h2>
                  <p className="text-slate-400">
                    Already have an account?{' '}
                    <Link to="/login" className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors underline underline-offset-2">
                      Sign in
                    </Link>
                  </p>
                </div>

                {/* Step Progress */}
                <div className="flex items-center gap-3 mb-8">
                  {[1, 2].map((s) => (
                    <div key={s} className="flex items-center gap-2 flex-1">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 transition-all duration-300 ${
                          step === s
                            ? 'bg-gradient-to-br from-blue-600 to-cyan-600 text-white shadow-glow-blue'
                            : step > s
                            ? 'bg-green-500 text-white'
                            : 'bg-white/10 text-slate-500'
                        }`}
                      >
                        {step > s ? <CheckCircle className="w-4 h-4" /> : s}
                      </div>
                      <span className={`text-xs font-medium ${step >= s ? 'text-white' : 'text-slate-500'}`}>
                        {s === 1 ? 'Personal Info' : 'Security & Course'}
                      </span>
                      {s < 2 && (
                        <div className={`flex-1 h-px ${step > 1 ? 'bg-gradient-to-r from-blue-500 to-cyan-500' : 'bg-white/10'}`} />
                      )}
                    </div>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {step === 1 ? (
                    /* ── Step 1: Personal Info ── */
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-5"
                    >
                      {/* Google sign-up */}
                      <button
                        type="button"
                        id="google-signup"
                        className="w-full flex items-center justify-center gap-3 py-3 glass-card hover:border-white/20 transition-all duration-200 rounded-xl font-medium text-white group"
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
                        <span className="text-slate-500 text-sm">or register with email</span>
                        <div className="flex-1 h-px bg-white/10" />
                      </div>

                      {/* Full Name */}
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="full-name">Full Name</label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            id="full-name"
                            type="text"
                            className={`input-field pl-10 ${errors.fullName ? 'border-red-500 focus:border-red-500' : ''}`}
                            placeholder="Arjun Sharma"
                            value={form.fullName}
                            onChange={(e) => set('fullName', e.target.value)}
                          />
                        </div>
                        {errors.fullName && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">⚠ {errors.fullName}</p>}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="email">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            id="email"
                            type="email"
                            className={`input-field pl-10 ${errors.email ? 'border-red-500 focus:border-red-500' : ''}`}
                            placeholder="arjun@example.com"
                            value={form.email}
                            onChange={(e) => set('email', e.target.value)}
                          />
                        </div>
                        {errors.email && <p className="text-red-400 text-xs mt-1.5">⚠ {errors.email}</p>}
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="phone">Phone Number</label>
                        <div className="relative">
                          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5 text-slate-400">
                            <Phone className="w-4 h-4" />
                            <span className="text-sm font-medium border-r border-white/20 pr-2">+91</span>
                          </div>
                          <input
                            id="phone"
                            type="tel"
                            className={`input-field pl-[4.5rem] ${errors.phone ? 'border-red-500 focus:border-red-500' : ''}`}
                            placeholder="98765 43210"
                            value={form.phone}
                            onChange={(e) => set('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                          />
                        </div>
                        {errors.phone && <p className="text-red-400 text-xs mt-1.5">⚠ {errors.phone}</p>}
                      </div>

                      <button
                        type="button"
                        id="next-step"
                        onClick={handleNext}
                        className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 text-base"
                      >
                        Continue
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </motion.div>
                  ) : (
                    /* ── Step 2: Password & Course ── */
                    <motion.form
                      key="step2"
                      onSubmit={handleSubmit}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-5"
                    >
                      {/* Password */}
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="password">Password</label>
                        <div className="relative">
                          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            className={`input-field pl-10 pr-10 ${errors.password ? 'border-red-500' : ''}`}
                            placeholder="Create a strong password"
                            value={form.password}
                            onChange={(e) => set('password', e.target.value)}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                            id="toggle-password-visibility"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                        {errors.password && <p className="text-red-400 text-xs mt-1.5">⚠ {errors.password}</p>}
                        <PasswordStrength password={form.password} />
                      </div>

                      {/* Confirm Password */}
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="confirm-password">Confirm Password</label>
                        <div className="relative">
                          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            id="confirm-password"
                            type={showConfirm ? 'text' : 'password'}
                            className={`input-field pl-10 pr-10 ${errors.confirmPassword ? 'border-red-500' : ''}`}
                            placeholder="Repeat your password"
                            value={form.confirmPassword}
                            onChange={(e) => set('confirmPassword', e.target.value)}
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirm(!showConfirm)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                          >
                            {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                        {errors.confirmPassword && <p className="text-red-400 text-xs mt-1.5">⚠ {errors.confirmPassword}</p>}
                        {form.confirmPassword && form.password === form.confirmPassword && !errors.confirmPassword && (
                          <p className="text-green-400 text-xs mt-1.5 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" /> Passwords match
                          </p>
                        )}
                      </div>

                      {/* Course of Interest */}
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2" htmlFor="course-select">
                          Course of Interest
                        </label>
                        <select
                          id="course-select"
                          className={`input-field ${errors.course ? 'border-red-500' : ''}`}
                          value={form.course}
                          onChange={(e) => set('course', e.target.value)}
                        >
                          <option value="">Select a course...</option>
                          {courses.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                        {errors.course && <p className="text-red-400 text-xs mt-1.5">⚠ {errors.course}</p>}
                      </div>

                      {/* Terms */}
                      <div>
                        <label className="flex items-start gap-3 cursor-pointer group" htmlFor="agree-terms">
                          <div className="relative mt-0.5">
                            <input
                              type="checkbox"
                              id="agree-terms"
                              className="sr-only"
                              checked={form.agreeTerms}
                              onChange={(e) => set('agreeTerms', e.target.checked)}
                            />
                            <div
                              className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${
                                form.agreeTerms
                                  ? 'bg-gradient-to-br from-blue-600 to-cyan-600 border-transparent'
                                  : errors.agreeTerms
                                  ? 'border-red-500 bg-transparent'
                                  : 'border-slate-500 bg-transparent group-hover:border-slate-400'
                              }`}
                            >
                              {form.agreeTerms && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                            </div>
                          </div>
                          <span className="text-sm text-slate-400 leading-relaxed">
                            I agree to the{' '}
                            <span className="text-cyan-400 hover:text-cyan-300 cursor-pointer underline underline-offset-2">
                              Terms of Service
                            </span>{' '}
                            and{' '}
                            <span className="text-cyan-400 hover:text-cyan-300 cursor-pointer underline underline-offset-2">
                              Privacy Policy
                            </span>
                          </span>
                        </label>
                        {errors.agreeTerms && <p className="text-red-400 text-xs mt-1.5 ml-8">⚠ {errors.agreeTerms}</p>}
                      </div>

                      {/* Buttons */}
                      <div className="flex gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="btn-secondary flex-1 py-3"
                        >
                          ← Back
                        </button>
                        <button
                          type="submit"
                          id="submit-register"
                          disabled={loading}
                          className="btn-primary flex-[2] py-3.5 flex items-center justify-center gap-2 text-base"
                        >
                          {loading ? (
                            <>
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                              />
                              Creating Account...
                            </>
                          ) : (
                            <>
                              <Zap className="w-5 h-5" />
                              Create Account
                              <ArrowRight className="w-5 h-5" />
                            </>
                          )}
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>

                {/* Footer */}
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
