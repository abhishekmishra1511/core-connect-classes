import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote, TrendingUp } from 'lucide-react'
import { testimonials } from '../../data/mockData'

export default function TestimonialsSection() {
  const scrollRef = useRef(null)

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -420, behavior: 'smooth' })
    }
  }

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 420, behavior: 'smooth' })
    }
  }

  return (
    <section className="py-24 relative overflow-hidden">
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      <div className="absolute inset-0 cyber-bg opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-radial from-blue-600/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-600/10 border border-yellow-500/20 text-yellow-400 text-sm font-medium mb-4">
              <Star className="w-4 h-4 fill-yellow-400" />
              Success Stories
            </div>
            <h2 className="section-heading mb-4 text-left">
              Students Who{' '}
              <span className="gradient-text">Changed Their Careers</span>
            </h2>
            <p className="section-subheading text-left max-w-2xl">
              Real people, real results. Our students go on to work at the world's top tech companies.
            </p>
          </div>

          {/* Arrows */}
          <div className="flex gap-3 mt-6 md:mt-0">
            <button
              onClick={scrollLeft}
              className="w-11 h-11 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-500/40 transition-all active:scale-95"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollRight}
              className="w-11 h-11 rounded-xl glass-card flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-500/40 transition-all active:scale-95"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Testimonials Horizontal Row */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex flex-row overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-hide px-2"
          >
            {testimonials.map((t, index) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 md:p-8 w-[320px] md:w-[420px] flex-shrink-0 snap-start flex flex-col justify-between relative overflow-hidden border border-white/10 hover:border-cyan-500/20 transition-all duration-300"
              >
                {/* Background glow */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-radial from-blue-600/5 to-transparent rounded-full pointer-events-none" />

                <div>
                  {/* Quote icon & Rating */}
                  <div className="flex justify-between items-start mb-6">
                    <Quote className="w-10 h-10 text-cyan-500/10" />
                    <div className="flex items-center gap-0.5">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>

                  {/* Quote */}
                  <p className="text-white/95 text-sm md:text-base font-light leading-relaxed mb-6 italic">
                    "{t.quote}"
                  </p>
                </div>

                <div>
                  {/* Salary Growth Stats Block */}
                  <div className="grid grid-cols-3 gap-2 bg-slate-900/50 border border-white/5 rounded-xl p-3 mb-6 text-center">
                    <div>
                      <div className="text-[10px] text-slate-500 mb-0.5 uppercase tracking-wider font-semibold">Before</div>
                      <div className="text-xs text-slate-400 font-medium line-through">{t.prevSalary}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-500 mb-0.5 uppercase tracking-wider font-semibold">Now</div>
                      <div className="text-xs text-green-400 font-bold flex items-center justify-center gap-0.5">
                        <TrendingUp className="w-3 h-3" />
                        {t.currentSalary}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-500 mb-0.5 uppercase tracking-wider font-semibold">Growth</div>
                      <div className="text-xs text-yellow-400 font-bold">{t.growth}</div>
                    </div>
                  </div>

                  {/* Profile info & Badge */}
                  <div className="flex items-center justify-between border-t border-white/5 pt-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                        {t.avatar}
                      </div>
                      <div>
                        <div className="text-white font-bold text-sm">{t.name}</div>
                        <div className="text-slate-400 text-xs">{t.role} at <span className="text-cyan-400 font-medium">{t.company}</span></div>
                      </div>
                    </div>
                    <span className="text-[10px] bg-blue-600/20 text-cyan-400 border border-blue-500/20 px-2.5 py-1 rounded-lg font-medium">
                      {t.cert}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Company logos strip */}
        <div className="mt-12 text-center border-t border-white/5 pt-12">
          <p className="text-slate-500 text-xs uppercase tracking-widest mb-6">Our graduates work at</p>
          <div className="flex flex-wrap justify-center items-center gap-4">
            {['Cisco', 'Infosys', 'TCS', 'Wipro', 'Accenture', 'HCL'].map((company) => (
              <motion.div
                key={company}
                whileHover={{ scale: 1.05 }}
                className="glass-card px-5 py-2.5 rounded-xl hover:border-cyan-500/30 transition-all duration-200"
              >
                <span className="text-slate-300 font-semibold text-xs">{company}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
