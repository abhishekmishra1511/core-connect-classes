import { useState } from 'react'
import { motion } from 'framer-motion'
import { Server, Shield, Cpu, Zap, Clock, Check, Terminal, Play } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const racks = [
  {
    id: 'ccie-ei',
    name: 'CCIE Enterprise Infrastructure Rack',
    desc: 'Equipped with ISR 4331/4431 routers, Catalyst 9300 switches, and SD-WAN software image controllers.',
    price: '₹120/hr',
    badge: 'Popular',
    specs: [
      '4x Cisco ISR 4331 Routers (IOS-XE)',
      '4x Cisco Catalyst 9300 Switches',
      'Cisco SD-WAN controllers (vManage, vSmart, vBond)',
      'Dedicated Linux Jump Host with Wireshark',
      'Console access via secure OpenGear console server'
    ]
  },
  {
    id: 'ccnp-sec',
    name: 'CCNP Security & Firewall Rack',
    desc: 'Targeted for network security professionals. Test ASA, FTD, Palo Alto, and ISE integrations.',
    price: '₹150/hr',
    badge: 'Advanced',
    specs: [
      '2x Cisco Firepower 1010 / FTD v7.x',
      '1x Palo Alto Networks VM-Series Firewall',
      'Cisco Identity Services Engine (ISE) v3.x',
      'Cisco ASA 5516-X with FirePOWER Services',
      'Active Directory / LDAP test server'
    ]
  },
  {
    id: 'devops-k8s',
    name: 'DevOps & Kubernetes Cluster',
    desc: 'Bare-metal multi-node Kubernetes clusters with Ceph storage and GitLab CI/CD runner agents.',
    price: '₹80/hr',
    badge: 'Cloud Native',
    specs: [
      '1x Master node, 3x Worker nodes (Ubuntu 22.04 LTS)',
      '16 Cores CPU, 64GB RAM per node',
      'Ceph Shared Storage Integration',
      'Metallb Load Balancer & Nginx Ingress Controller',
      'Pre-configured Jenkins & GitLab runner nodes'
    ]
  }
]

export default function RackRental() {
  const [selectedRack, setSelectedRack] = useState(racks[0].id)
  const [hours, setHours] = useState(4)
  const [bookingSuccess, setBookingSuccess] = useState(false)

  const activeRack = racks.find(r => r.id === selectedRack)
  const totalCost = parseInt(activeRack.price.replace(/[^\d]/g, '')) * hours

  const handleBook = (e) => {
    e.preventDefault()
    setBookingSuccess(true)
    setTimeout(() => setBookingSuccess(false), 5000)
  }

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar />
      <div className="pt-28 flex-grow">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-950/50 to-cyan-950/30 border-b border-white/10 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
              <Server className="w-3.5 h-3.5" />
              Practice on Real Hardware
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Enterprise <span className="gradient-text">Rack Rentals</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl">
              Gain hands-on command-line experience with premium Cisco, Palo Alto, and Linux servers. Zero simulator limitations.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Racks List */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-2xl font-bold text-white mb-6">Select a Lab Topology</h2>
              <div className="grid md:grid-cols-1 gap-6">
                {racks.map((rack) => (
                  <div
                    key={rack.id}
                    className={`glass-card p-6 border transition-all duration-300 relative overflow-hidden cursor-pointer ${
                      selectedRack === rack.id
                        ? 'border-cyan-500 shadow-glow-cyan bg-cyan-950/10'
                        : 'border-white/10 hover:border-white/20'
                    }`}
                    onClick={() => setSelectedRack(rack.id)}
                  >
                    {rack.badge && (
                      <span className="absolute top-4 right-4 bg-cyan-500/20 text-cyan-400 text-xs font-bold px-2.5 py-1 rounded-lg border border-cyan-500/30">
                        {rack.badge}
                      </span>
                    )}
                    <h3 className="text-xl font-bold text-white mb-2">{rack.name}</h3>
                    <p className="text-slate-400 text-sm mb-4">{rack.desc}</p>
                    <div className="border-t border-white/5 pt-4">
                      <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Specifications</h4>
                      <ul className="grid md:grid-cols-2 gap-2">
                        {rack.specs.map((spec, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                            <Check className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Booking Form Card */}
            <div>
              <div className="glass-card p-6 sticky top-28 border border-white/10 shadow-card">
                <h3 className="text-xl font-bold text-white mb-4">Book Your Session</h3>
                
                {bookingSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 bg-green-500/10 border border-green-500/30 rounded-2xl text-center"
                  >
                    <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                      <Check className="w-6 h-6 text-green-400" />
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">Slot Reserved!</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Your rack credentials and connection guide (VPN details) have been sent to your email. Happy practicing!
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleBook} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1.5">Selected Rack</label>
                      <input
                        type="text"
                        disabled
                        value={activeRack.name}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-slate-300 font-medium"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">Date</label>
                        <input
                          type="date"
                          required
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1.5">Start Time</label>
                        <input
                          type="time"
                          required
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1.5">Duration (Hours)</label>
                      <select
                        value={hours}
                        onChange={(e) => setHours(Number(e.target.value))}
                        className="w-full px-4 py-3 bg-slate-900 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-cyan-500"
                      >
                        {[2, 4, 8, 12, 24].map((h) => (
                          <option key={h} value={h}>{h} Hours</option>
                        ))}
                      </select>
                    </div>

                    <div className="border-t border-white/15 pt-4 mt-6">
                      <div className="flex justify-between items-center text-sm mb-2">
                        <span className="text-slate-400">Rate:</span>
                        <span className="font-semibold text-white">{activeRack.price} / hr</span>
                      </div>
                      <div className="flex justify-between items-center text-sm mb-4">
                        <span className="text-slate-400">Duration:</span>
                        <span className="font-semibold text-white">{hours} hrs</span>
                      </div>
                      <div className="flex justify-between items-center text-base border-t border-dashed border-white/10 pt-3">
                        <span className="font-bold text-white">Estimated Total:</span>
                        <span className="font-bold text-cyan-400 text-lg">₹{totalCost.toLocaleString()}</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full btn-primary py-3.5 flex items-center justify-center gap-2 mt-4 text-sm font-semibold"
                    >
                      <Play className="w-4 h-4 fill-white" />
                      Reserve Lab Slot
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
