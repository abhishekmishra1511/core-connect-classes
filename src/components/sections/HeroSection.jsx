import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Calendar, Star, Play, ChevronRight } from 'lucide-react'

// Animated particle component
function Particle({ x, y, size, delay, color }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        background: color,
        filter: 'blur(1px)',
      }}
      animate={{
        y: [0, -30, 0],
        x: [0, 10, -10, 0],
        opacity: [0.3, 0.8, 0.3],
        scale: [1, 1.3, 1],
      }}
      transition={{
        duration: 4 + Math.random() * 4,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  )
}

// Network node visualization
function NetworkNode({ x, y, size = 8, pulse = false }) {
  return (
    <motion.div
      className="absolute"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      {pulse && (
        <motion.div
          className="absolute -inset-3 rounded-full bg-cyan-500/20"
          animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
      <div
        className="rounded-full bg-cyan-400 shadow-glow-cyan"
        style={{ width: size, height: size }}
      />
    </motion.div>
  )
}

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 4 + 2,
  delay: Math.random() * 3,
  color: i % 3 === 0 ? 'rgba(6,182,212,0.6)' : i % 3 === 1 ? 'rgba(37,99,235,0.6)' : 'rgba(16,185,129,0.4)',
}))

const networkNodes = [
  { x: 15, y: 20, pulse: true },
  { x: 30, y: 45 },
  { x: 55, y: 15, pulse: true },
  { x: 70, y: 35 },
  { x: 85, y: 60, pulse: true },
  { x: 40, y: 70 },
  { x: 20, y: 75 },
  { x: 65, y: 80 },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden cyber-bg pt-20">
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/30 via-transparent to-cyan-950/20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-blue-600/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-radial from-cyan-600/10 via-transparent to-transparent pointer-events-none" />

      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <Particle key={p.id} {...p} />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-8"
            >
              <Zap className="w-4 h-4" />
              <span>India's #1 IT Training Platform</span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6"
            >
              Build Your IT Career With{' '}
              <span className="gradient-text">Industry-Focused</span>{' '}
              Training
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-slate-400 text-lg leading-relaxed mb-10 max-w-xl"
            >
              Master Networking, Cybersecurity, Cloud Computing, and Infrastructure through live classes, virtual labs, certifications, and AI-powered career guidance.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <Link to="/courses" id="hero-explore-courses" className="btn-primary flex items-center gap-2 text-base px-7 py-3.5">
                Explore Courses
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/ai-career" id="hero-career-consultation" className="btn-secondary flex items-center gap-2 text-base px-7 py-3.5">
                <Calendar className="w-5 h-5" />
                Book Free Career Consultation
              </Link>
            </motion.div>

            {/* Social Proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex items-center gap-4"
            >
              <div className="flex -space-x-2">
                {['AR', 'PS', 'RG', 'MP', 'KR'].map((init, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-[#0F172A] flex items-center justify-center text-xs font-bold"
                    style={{
                      background: `linear-gradient(135deg, hsl(${i * 60 + 200}, 70%, 50%), hsl(${i * 60 + 230}, 70%, 40%))`,
                    }}
                  >
                    {init}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-white font-semibold text-sm ml-1">4.9/5</span>
                </div>
                <p className="text-slate-400 text-xs">Rated by 15,000+ students</p>
              </div>
            </motion.div>
          </div>

          {/* Right – Network Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            {/* Main glow orb */}
            <div className="relative w-[500px] h-[500px]">
              {/* Outer ring */}
              <motion.div
                className="absolute inset-0 rounded-full border border-cyan-500/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute inset-8 rounded-full border border-blue-500/15"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              />

              {/* Center glowing core */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-600/30 to-cyan-600/30 blur-3xl scale-150" />
                  <div className="relative w-48 h-48 rounded-full bg-gradient-to-br from-blue-900/80 to-cyan-900/80 border border-cyan-500/30 glass-card flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl mb-3">🌐</div>
                      <div className="text-cyan-400 font-bold text-sm">Core Network</div>
                      <div className="text-slate-400 text-xs">Hub</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Orbiting feature nodes */}
              {[
                { icon: '🛡️', label: 'Security', deg: 0 },
                { icon: '☁️', label: 'Cloud', deg: 60 },
                { icon: '⚙️', label: 'DevOps', deg: 120 },
                { icon: '🐧', label: 'Linux', deg: 180 },
                { icon: '📊', label: 'Analytics', deg: 240 },
                { icon: '🤖', label: 'AI/ML', deg: 300 },
              ].map((node, i) => {
                const rad = (node.deg * Math.PI) / 180
                const radius = 180
                const x = Math.cos(rad) * radius
                const y = Math.sin(rad) * radius
                return (
                  <motion.div
                    key={node.label}
                    className="absolute glass-card p-3 rounded-xl flex flex-col items-center gap-1 hover:border-cyan-500/40 transition-all cursor-default"
                    style={{
                      left: `calc(50% + ${x}px - 36px)`,
                      top: `calc(50% + ${y}px - 36px)`,
                    }}
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
                  >
                    <span className="text-xl">{node.icon}</span>
                    <span className="text-[9px] text-slate-400 font-medium">{node.label}</span>
                  </motion.div>
                )
              })}

              {/* Connection lines (SVG) */}
              <svg className="absolute inset-0 w-full h-full" style={{ overflow: 'visible' }}>
                {[0, 60, 120, 180, 240, 300].map((deg, i) => {
                  const rad = (deg * Math.PI) / 180
                  const r = 180
                  const cx = 250
                  const cy = 250
                  const x2 = cx + Math.cos(rad) * r
                  const y2 = cy + Math.sin(rad) * r
                  return (
                    <motion.line
                      key={i}
                      x1={cx} y1={cy}
                      x2={x2} y2={y2}
                      stroke="rgba(6,182,212,0.2)"
                      strokeWidth="1"
                      animate={{ opacity: [0.2, 0.6, 0.2] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    />
                  )
                })}
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: '15,000+', label: 'Students Trained', icon: '👨‍💻' },
            { value: '250+', label: 'Batches Completed', icon: '🎓' },
            { value: '95%', label: 'Success Rate', icon: '✅' },
            { value: '100+', label: 'Corporate Partners', icon: '🏢' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="glass-card p-5 text-center hover:border-cyan-500/30 transition-all duration-300 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
