import { Link } from 'react-router-dom'
import { Network, Mail, Phone, MapPin, ArrowRight, Send, ExternalLink } from 'lucide-react'
import { useState } from 'react'

const footerLinks = {
  Courses: [
    { label: 'CCNA 200-301', href: '/courses' },
    { label: 'CCNP Enterprise', href: '/courses' },
    { label: 'Cybersecurity', href: '/courses' },
    { label: 'AWS Solutions Architect', href: '/courses' },
    { label: 'DevOps & Kubernetes', href: '/courses' },
    { label: 'Linux RHCSA/RHCE', href: '/courses' },
  ],
  'Career Paths': [
    { label: 'Network Engineer', href: '/courses' },
    { label: 'Cyber Analyst', href: '/courses' },
    { label: 'Cloud Engineer', href: '/courses' },
    { label: 'DevOps Engineer', href: '/courses' },
    { label: 'Linux Admin', href: '/courses' },
    { label: 'System Engineer', href: '/courses' },
  ],
  Resources: [
    { label: 'AI Career Navigator', href: '/ai-career' },
    { label: 'Resume Analyzer', href: '/resume-analyzer' },
    { label: 'Free Study Materials', href: '/courses' },
    { label: 'Practice Labs', href: '/courses' },
    { label: 'Certification Guide', href: '/courses' },
    { label: 'Blog & Tutorials', href: '/courses' },
  ],
  Company: [
    { label: 'About Us', href: '/' },
    { label: 'Our Instructors', href: '/' },
    { label: 'Corporate Training', href: '/' },
    { label: 'Placement Support', href: '/' },
    { label: 'Privacy Policy', href: '/' },
    { label: 'Terms of Service', href: '/' },
  ],
}

const companies = ['Cisco', 'Infosys', 'TCS', 'Wipro', 'Accenture', 'HCL', 'IBM', 'Capgemini']

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <footer className="relative bg-[#060d1a] border-t border-white/5 pt-16 pb-8 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-radial from-blue-950/20 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Top section */}
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
                <Network className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-bold text-lg gradient-text">Core Connect</div>
                <div className="text-[10px] text-slate-400 tracking-widest uppercase">Classes</div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              India's premier enterprise IT training platform. Building the next generation of network engineers, cloud architects, and cybersecurity professionals.
            </p>

            {/* Contact */}
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-slate-400 hover:text-cyan-400 transition-colors">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>support@coreconnectclasses.com</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+919625343392" className="hover:text-white transition-colors">+91 962 534 3392</a>
                  <a href="tel:+919315344729" className="hover:text-white transition-colors">+91 931 534 4729</a>
                </div>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>New Delhi, India</span>
              </div>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3 mt-6">
              {['𝕏', 'in', '▶', '⌥'].map((icon, i) => (
                <button
                  key={i}
                  aria-label={['Twitter', 'LinkedIn', 'YouTube', 'GitHub'][i]}
                  className="w-9 h-9 rounded-lg glass-card flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-500/50 transition-all duration-200 text-sm font-bold"
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="lg:col-span-1">
              <h3 className="text-white font-semibold text-sm mb-5">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-slate-400 hover:text-cyan-400 text-sm transition-colors duration-200 flex items-center gap-1 group"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all duration-200" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="glass-card p-6 md:p-8 mb-12 bg-gradient-to-r from-blue-900/20 to-cyan-900/20">
          <div className="flex flex-col md:flex-row items-center gap-6 justify-between">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Stay Ahead in Your IT Career</h3>
              <p className="text-slate-400 text-sm">Get weekly tips, course updates, and job market insights.</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-3 w-full md:w-auto">
              {subscribed ? (
                <div className="flex items-center gap-2 text-green-400 font-medium">
                  <span>✓</span> Subscribed! Check your inbox.
                </div>
              ) : (
                <>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="input-field w-64"
                    id="newsletter-email"
                  />
                  <button type="submit" className="btn-primary flex items-center gap-2 whitespace-nowrap">
                    <Send className="w-4 h-4" />
                    Subscribe
                  </button>
                </>
              )}
            </form>
          </div>
        </div>

        {/* Hiring Partners */}
        <div className="mb-10">
          <p className="text-center text-slate-500 text-xs uppercase tracking-widest mb-6">Our Students Work At</p>
          <div className="flex flex-wrap justify-center gap-4">
            {companies.map((company) => (
              <div
                key={company}
                className="px-5 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-400 text-sm font-medium hover:border-cyan-500/30 hover:text-white transition-all duration-200"
              >
                {company}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © 2024 Core Connect Classes. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-slate-500 text-sm">Privacy Policy</span>
            <span className="text-slate-500 text-sm">Terms of Service</span>
            <span className="text-slate-500 text-sm">Cookie Policy</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
