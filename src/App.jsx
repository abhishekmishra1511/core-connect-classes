import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Landing from './pages/Landing'
import Courses from './pages/Courses'
import Dashboard from './pages/Dashboard'
import LearnCenter from './pages/LearnCenter'
import AICareer from './pages/AICareer'
import ResumeAnalyzer from './pages/ResumeAnalyzer'
import AdminDashboard from './pages/AdminDashboard'
import RackRental from './pages/RackRental'
import Blog from './pages/Blog'
import OurVictory from './pages/OurVictory'
import ECertificate from './pages/ECertificate'
import Contact from './pages/Contact'
import Login from './pages/Login'


const pageVariants = {
  initial: { opacity: 0, y: 12 },
  enter: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
}

function PageWrapper({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <div className="dark min-h-screen bg-[#0F172A] text-white">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrapper><Landing /></PageWrapper>} />
          <Route path="/courses" element={<PageWrapper><Courses /></PageWrapper>} />
          <Route path="/dashboard" element={<PageWrapper><Dashboard /></PageWrapper>} />
          <Route path="/learn/:courseId" element={<PageWrapper><LearnCenter /></PageWrapper>} />
          <Route path="/ai-career" element={<PageWrapper><AICareer /></PageWrapper>} />
          <Route path="/resume-analyzer" element={<PageWrapper><ResumeAnalyzer /></PageWrapper>} />
          <Route path="/admin" element={<PageWrapper><AdminDashboard /></PageWrapper>} />
          <Route path="/rack-rental" element={<PageWrapper><RackRental /></PageWrapper>} />
          <Route path="/blog" element={<PageWrapper><Blog /></PageWrapper>} />
          <Route path="/victory" element={<PageWrapper><OurVictory /></PageWrapper>} />
          <Route path="/e-certificate" element={<PageWrapper><ECertificate /></PageWrapper>} />
          <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
          <Route path="/login" element={<PageWrapper><Login /></PageWrapper>} />
          {/* 404 fallback */}
          <Route path="*" element={
            <PageWrapper>
              <div className="min-h-screen flex items-center justify-center cyber-bg">
                <div className="text-center">
                  <div className="text-8xl font-black gradient-text mb-4">404</div>
                  <h2 className="text-2xl font-bold text-white mb-2">Page Not Found</h2>
                  <p className="text-slate-400 mb-8">The page you're looking for doesn't exist.</p>
                  <a href="/" className="btn-primary">Go Home</a>
                </div>
              </div>
            </PageWrapper>
          } />
        </Routes>
      </AnimatePresence>
    </div>
  )
}
