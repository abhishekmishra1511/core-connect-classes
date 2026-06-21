import { motion } from 'framer-motion'
import { Monitor, Beaker, Award, Briefcase, Wifi, Shield, Clock, Users } from 'lucide-react'

const features = [
  {
    icon: Monitor,
    title: 'Live Instructor Training',
    desc: 'Real-time sessions with certified industry professionals. Ask questions, get instant feedback, and learn faster.',
    color: 'from-blue-600 to-cyan-600',
    glow: 'rgba(37,99,235,0.3)',
    stat: '500+ Live Sessions/Year',
    emoji: '🎯',
  },
  {
    icon: Beaker,
    title: 'Real Virtual Labs',
    desc: 'Practice on actual Cisco routers, AWS consoles, Linux servers, and Kubernetes clusters — not simulators.',
    color: 'from-cyan-600 to-teal-600',
    glow: 'rgba(6,182,212,0.3)',
    stat: '200+ Lab Environments',
    emoji: '🔬',
  },
  {
    icon: Award,
    title: 'Industry Certifications',
    desc: 'Structured preparation for CCNA, CCNP, AWS, Azure, CEH, RHCSA, CKA, and 50+ other certifications.',
    color: 'from-yellow-500 to-orange-500',
    glow: 'rgba(234,179,8,0.3)',
    stat: '95% Pass Rate',
    emoji: '🏆',
  },
  {
    icon: Briefcase,
    title: 'Placement Assistance',
    desc: '100+ hiring partners, resume reviews, mock interviews, and dedicated placement support until you land your dream job.',
    color: 'from-green-600 to-emerald-600',
    glow: 'rgba(16,185,129,0.3)',
    stat: '100+ Hiring Partners',
    emoji: '💼',
  },
]

const additionalFeatures = [
  { icon: Wifi, label: 'Lifetime Access', desc: 'Watch anytime, anywhere' },
  { icon: Shield, label: 'Money-back Guarantee', desc: '30-day full refund' },
  { icon: Clock, label: 'Self-paced Learning', desc: 'Study at your own speed' },
  { icon: Users, label: 'Community Forum', desc: '50,000+ active members' },
]

export default function WhyChooseUsSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 via-transparent to-cyan-950/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-600/10 border border-green-500/20 text-green-400 text-sm font-medium mb-4"
          >
            ✨ Why Core Connect
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-heading mb-4"
          >
            Everything You Need to{' '}
            <span className="gradient-text">Succeed in IT</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subheading max-w-2xl mx-auto"
          >
            We combine world-class curriculum, hands-on labs, and career services into one powerful platform.
          </motion.p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group glass-card p-6 text-center hover:border-white/20 transition-all duration-300 relative overflow-hidden"
              style={{ '--glow-color': feature.glow }}
              whileHover={{ y: -5 }}
            >
              {/* Glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle at 50% 0%, ${feature.glow}, transparent 70%)` }}
              />

              {/* Icon */}
              <div className="relative inline-flex mb-5">
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <span className="absolute -top-2 -right-2 text-lg">{feature.emoji}</span>
              </div>

              <h3 className="text-white font-bold text-lg mb-3 group-hover:gradient-text transition-all">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">{feature.desc}</p>

              <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r ${feature.color} text-white text-xs font-semibold`}>
                {feature.stat}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional features strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 bg-gradient-to-r from-blue-900/20 to-cyan-900/20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {additionalFeatures.map((f) => (
              <div key={f.label} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <f.icon className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{f.label}</div>
                  <div className="text-slate-400 text-xs">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
