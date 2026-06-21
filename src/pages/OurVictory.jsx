import { motion } from 'framer-motion'
import { Trophy, Users, Award, Briefcase, Star, MessageSquare } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const stats = [
  { label: 'Cisco Certifications Cleared', value: '1,500+', icon: Award, color: 'from-blue-500 to-cyan-500' },
  { label: 'Successful Placements', value: '850+', icon: Briefcase, color: 'from-purple-500 to-indigo-500' },
  { label: 'Student Pass Rate', value: '98.4%', icon: Trophy, color: 'from-amber-500 to-orange-500' },
  { label: 'Active Learners', value: '15,000+', icon: Users, color: 'from-emerald-500 to-teal-500' }
]

const placements = [
  { name: 'Amit Sharma', role: 'Network Security Engineer', company: 'Cisco', course: 'CCNP Security', image: '👨‍💻', quote: 'The real-world labs at Core Connect Classes made all the difference. I was able to clear the CCNP Security exam and crack the interview at Cisco within 3 months.' },
  { name: 'Priya Patel', role: 'Cloud DevOps Associate', company: 'Amazon Web Services', course: 'AWS Certified Solutions Architect & DevOps', image: '👩‍💻', quote: 'Core Connect Classes provided exactly the right path for my transition from software testing to Cloud DevOps. Highly recommended instructors!' },
  { name: 'Vikram Singh', role: 'Network Consultant', company: 'HCL Technologies', course: 'CCNA & CCNP Enterprise', image: '👨‍💻', quote: 'Excellent batch timings, direct connection to live devices for labs, and dedicated mock interviews. Cleared CCNA on my first try!' }
]

const recentPassers = [
  { name: 'Rohan Gupta', exam: 'CCNA 200-301', status: 'Passed', score: '920/1000', date: 'Yesterday' },
  { name: 'Sneha Reddy', exam: 'CCNP Enterprise ENCOR', status: 'Passed', score: '890/1000', date: '2 days ago' },
  { name: 'Kabir Verma', exam: 'AWS Solutions Architect', status: 'Passed', score: '915/1000', date: '3 days ago' },
  { name: 'Nisha Mehta', exam: 'Palo Alto PCNSA', status: 'Passed', score: '100% Passed', date: '5 days ago' }
]

export default function OurVictory() {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar />
      <div className="pt-28 flex-grow">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-950/50 to-cyan-950/30 border-b border-white/10 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
              <Trophy className="w-3.5 h-3.5" />
              Celebrating Student Success
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Our <span className="gradient-text">Victory Stories</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl">
              From fresh graduates to network design experts. Witness the success and global placements of our alumnae.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 border border-white/10 flex flex-col items-center text-center hover:border-cyan-500/30 hover:shadow-glow-cyan transition-all"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 text-white`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="text-3xl font-extrabold text-white mb-1">{stat.value}</div>
                <div className="text-xs text-slate-400 font-medium tracking-wide">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Featured Placements */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white">Placed Alumni Reviews</h2>
              <p className="text-slate-400 mt-2 max-w-lg mx-auto">Hear directly from students who changed their career path with our structured courses.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {placements.map((student, i) => (
                <div key={i} className="glass-card p-6 border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1 text-amber-400 mb-4">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-slate-300 text-sm italic leading-relaxed mb-6">
                      "{student.quote}"
                    </p>
                  </div>
                  <div className="flex items-center gap-4 border-t border-white/5 pt-4">
                    <div className="text-2xl w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                      {student.image}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white leading-tight">{student.name}</h4>
                      <p className="text-xs text-slate-400 mb-0.5">{student.role} at <span className="text-cyan-400 font-semibold">{student.company}</span></p>
                      <span className="text-[10px] text-slate-500">Course: {student.course}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Exam passers list */}
          <div className="mt-20 grid lg:grid-cols-2 gap-8 items-start">
            <div className="glass-card p-6 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-cyan-400" />
                Recent Certifications Cleared
              </h3>
              <div className="space-y-4">
                {recentPassers.map((passer, i) => (
                  <div key={i} className="flex justify-between items-center p-3 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 transition-colors">
                    <div>
                      <h4 className="text-sm font-bold text-white">{passer.name}</h4>
                      <p className="text-xs text-slate-400">{passer.exam} ({passer.score})</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-semibold text-green-400 px-2 py-0.5 rounded-lg bg-green-500/10 border border-green-500/30">
                        {passer.status}
                      </span>
                      <p className="text-[10px] text-slate-500 mt-1">{passer.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-8 border border-white/10 bg-gradient-to-br from-blue-950/20 to-transparent flex flex-col justify-center items-center text-center min-h-[300px]">
              <MessageSquare className="w-12 h-12 text-cyan-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Be Our Next Success Story</h3>
              <p className="text-slate-400 text-sm max-w-sm mb-6">
                Connect with our advisors to choose the best curriculum based on your career interests and start learning.
              </p>
              <a href="/contact" className="btn-primary px-6 py-3 text-sm">
                Get Free Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
