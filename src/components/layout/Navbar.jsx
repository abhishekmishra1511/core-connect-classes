import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Network, Shield, Cloud, Terminal, Server, BookOpen,
  Menu, X, ChevronDown, Bell, Zap, User, LogIn, Clock, Phone
} from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '/' },
  {
    label: 'Courses',
    href: '/courses',
    dropdown: [
      { label: 'CCNA / CCNP', href: '/courses', icon: Network },
      { label: 'Cybersecurity', href: '/courses', icon: Shield },
      { label: 'Cloud (AWS/Azure)', href: '/courses', icon: Cloud },
      { label: 'Linux Admin', href: '/courses', icon: Terminal },
      { label: 'DevOps', href: '/courses', icon: Server },
    ],
  },
  { label: 'Rack Rental', href: '/rack-rental' },
  { label: 'Blog', href: '/blog' },
  { label: 'Our Victory', href: '/victory' },
  { label: 'E Certificate', href: '/e-certificate' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
    setActiveDropdown(null)
  }, [location])

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0F172A]/95 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.4)]'
          : 'bg-[#0F172A]/50 backdrop-blur-md border-b border-white/5'
      }`}
    >
      {/* Top Contact Bar */}
      <div className="bg-slate-950/80 border-b border-white/5 text-[13px] sm:text-sm text-slate-300 py-2.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2 font-medium">
            <Clock className="w-4 h-4 text-cyan-400" />
            <span>Business Hours: Mon to Sat: 10 Am - 10 Pm</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="tel:+919625343392" className="flex items-center gap-1.5 hover:text-white transition-colors font-medium">
              <Phone className="w-4 h-4 text-cyan-400" />
              <span>+91 962 534 3392</span>
            </a>
            <a href="tel:+919315344729" className="flex items-center gap-1.5 hover:text-white transition-colors font-medium">
              <Phone className="w-4 h-4 text-cyan-400" />
              <span>+91 931 534 4729</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-glow-blue group-hover:shadow-glow-cyan transition-all duration-300">
                <Network className="w-4 h-4 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full animate-pulse" />
            </div>
            <div>
              <div className="font-bold text-base leading-tight">
                <span className="gradient-text">Core Connect</span>
              </div>
              <div className="text-[9px] text-slate-400 font-medium tracking-widest uppercase">Classes</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.dropdown && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={link.href}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide uppercase transition-all duration-200 ${
                    location.pathname === link.href
                      ? 'text-cyan-400 bg-cyan-500/10'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                  {link.dropdown && (
                    <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${activeDropdown === link.label ? 'rotate-180' : ''}`} />
                  )}
                </Link>

                {/* Dropdown */}
                <AnimatePresence>
                  {link.dropdown && activeDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-2 w-56 glass-card shadow-card overflow-hidden"
                    >
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.label}
                          to={item.href}
                          className="flex items-center gap-3 px-4 py-3 text-xs text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-150"
                        >
                          <item.icon className="w-4 h-4 text-cyan-400" />
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/admin" className="flex items-center gap-1 px-2.5 py-1.5 text-slate-400 hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors">
              Admin
            </Link>
            <Link to="/contact" className="btn-secondary text-xs font-bold uppercase tracking-wider py-2.5 px-4 flex items-center gap-1.5">
              Get in Touch
            </Link>
            <Link to="/login" className="btn-primary text-xs font-bold uppercase tracking-wider py-2.5 px-4 flex items-center gap-1.5">
              <LogIn className="w-3.5 h-3.5" />
              App Login
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all"
            onClick={() => setIsOpen(!isOpen)}
            id="mobile-menu-toggle"
            aria-label="Toggle mobile menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#0F172A]/98 backdrop-blur-xl border-t border-white/10"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="block px-4 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 text-sm font-semibold tracking-wide uppercase transition-all"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <Link to="/contact" className="btn-secondary text-center py-3 text-sm font-bold uppercase tracking-wide">
                  Get in Touch
                </Link>
                <Link to="/login" className="btn-primary text-center flex items-center justify-center gap-2 py-3 text-sm font-bold uppercase tracking-wide">
                  <LogIn className="w-4 h-4" />
                  App Login
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
