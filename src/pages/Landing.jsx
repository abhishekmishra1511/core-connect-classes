import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import HeroSection from '../components/sections/HeroSection'
import CareerPathsSection from '../components/sections/CareerPathsSection'
import PopularCoursesSection from '../components/sections/PopularCoursesSection'
import WhyChooseUsSection from '../components/sections/WhyChooseUsSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Brain, FileText } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <CareerPathsSection />
        <PopularCoursesSection />
        <WhyChooseUsSection />
        <TestimonialsSection />

        {/* AI Features CTA Banner */}
        <section className="py-20 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-card p-10 md:p-16 text-center relative overflow-hidden bg-gradient-to-br from-blue-900/30 to-cyan-900/20">
              {/* Background decoration */}
              <div className="absolute inset-0 cyber-bg opacity-30 pointer-events-none" />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-600/20 border border-purple-500/30 text-purple-400 text-sm font-medium mb-6">
                  🤖 AI-Powered Tools
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                  Your Career, Guided by{' '}
                  <span className="gradient-text">Artificial Intelligence</span>
                </h2>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10">
                  Let AI analyze your skills, generate your personalized career roadmap, and optimize your resume for ATS systems — all in minutes.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link to="/ai-career" className="btn-primary flex items-center gap-2 px-8 py-4 text-base">
                    <Brain className="w-5 h-5" />
                    Try AI Career Navigator
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link to="/resume-analyzer" className="btn-secondary flex items-center gap-2 px-8 py-4 text-base">
                    <FileText className="w-5 h-5" />
                    Analyze My Resume
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
