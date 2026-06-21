import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Send, Check } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: 'CCNA',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormSubmitted(true)
    setFormData({ name: '', email: '', phone: '', course: 'CCNA', message: '' })
    setTimeout(() => setFormSubmitted(false), 5000)
  }

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar />
      <div className="pt-28 flex-grow">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-950/50 to-cyan-950/30 border-b border-white/10 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
              <Mail className="w-3.5 h-3.5" />
              Get In Touch
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Contact <span className="gradient-text">Our Team</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl">
              Have questions about courses, labs, rack rentals, or career placements? Reach out and we'll respond within 24 hours.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact details */}
            <div className="lg:col-span-2 space-y-8">
              <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-300">Call/WhatsApp</h3>
                    <div className="mt-1.5 space-y-1">
                      <a href="tel:+919625343392" className="block text-white hover:text-cyan-400 transition-colors text-base font-semibold">
                        +91 962 534 3392
                      </a>
                      <a href="tel:+919315344729" className="block text-white hover:text-cyan-400 transition-colors text-base font-semibold">
                        +91 931 534 4729
                      </a>
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-300">Business Hours</h3>
                    <p className="mt-1 text-white font-medium">Mon to Sat: 10 AM - 10 PM</p>
                    <p className="text-xs text-slate-500 mt-0.5">Sunday: Closed</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-300">Email Address</h3>
                    <a href="mailto:support@coreconnectclasses.com" className="mt-1 block text-white hover:text-cyan-400 transition-colors">
                      support@coreconnectclasses.com
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-300">Training Center</h3>
                    <p className="mt-1 text-slate-300 text-sm leading-relaxed">
                      Core Connect Classes Campus,<br />
                      New Delhi, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="lg:col-span-3">
              <div className="glass-card p-6 md:p-8 border border-white/10 shadow-card">
                <h2 className="text-2xl font-bold text-white mb-6">Send an Inquiry</h2>

                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 bg-green-500/10 border border-green-500/30 rounded-2xl text-center"
                  >
                    <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                      <Check className="w-6 h-6 text-green-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                    <p className="text-sm text-slate-400 max-w-sm mx-auto">
                      Thank you for contacting us. One of our educational advisors will call or email you shortly.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-1.5">Full Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your Name"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-1.5">Email Address</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="your.email@domain.com"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-1.5">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. +91 96253 43392"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-1.5">Interested Course</label>
                        <select
                          value={formData.course}
                          onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                          className="w-full px-4 py-3 bg-slate-900 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-cyan-500"
                        >
                          <option value="CCNA">CCNA / CCNP Routing & Switching</option>
                          <option value="Security">Cybersecurity & Ethical Hacking</option>
                          <option value="Cloud">AWS / Azure Solutions Architect</option>
                          <option value="Linux">Linux Administration & RedHat</option>
                          <option value="DevOps">DevOps & Cloud Native Architecture</option>
                          <option value="Rack">Rack Rental Labs Slot</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1.5">Message</label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your training requirements or career objectives..."
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full btn-primary py-3.5 flex items-center justify-center gap-2 text-sm font-semibold mt-4"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
