import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, ShieldCheck, AlertCircle, Search, Download, Printer } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const mockCertificates = {
  'CCC-96253': {
    id: 'CCC-96253',
    studentName: 'Rahul Kumar',
    course: 'Cisco CCNA (Routing & Switching)',
    issueDate: 'May 15, 2026',
    grade: 'A+ (Outstanding)',
    instructor: 'Er. Abhishek',
    status: 'Valid'
  },
  'CCC-93153': {
    id: 'CCC-93153',
    studentName: 'Sneha Sharma',
    course: 'Advanced Cybersecurity & SOC Operations',
    issueDate: 'April 22, 2026',
    grade: 'A (Excellent)',
    instructor: 'Security Specialist',
    status: 'Valid'
  }
}

export default function ECertificate() {
  const [certId, setCertId] = useState('')
  const [result, setResult] = useState(null)
  const [searched, setSearched] = useState(false)

  const handleVerify = (e) => {
    e.preventDefault()
    const cleanId = certId.trim().toUpperCase()
    if (mockCertificates[cleanId]) {
      setResult(mockCertificates[cleanId])
    } else {
      setResult(null)
    }
    setSearched(true)
  }

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar />
      <div className="pt-28 flex-grow">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-950/50 to-cyan-950/30 border-b border-white/10 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              Secure Digital Credentials
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              E-Certificate <span className="gradient-text">Verification</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl">
              Verify the authenticity of digital certificates issued by Core Connect Classes. Enter the unique credential ID below.
            </p>
          </div>
        </div>

        {/* Form & Verification Section */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
          <div className="glass-card p-6 md:p-8 border border-white/10 shadow-card">
            <form onSubmit={handleVerify} className="space-y-4">
              <label className="block text-sm font-semibold text-slate-300">
                Certificate Credential ID
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-grow">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. CCC-96253 or CCC-93153"
                    value={certId}
                    onChange={(e) => setCertId(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-primary py-3 px-8 text-sm font-semibold flex items-center justify-center gap-2"
                >
                  Verify Certificate
                </button>
              </div>
              <p className="text-[10px] text-slate-500">
                * Note: Test codes are <span className="text-cyan-400">CCC-96253</span> and <span className="text-cyan-400">CCC-93153</span>.
              </p>
            </form>

            <AnimatePresence mode="wait">
              {searched && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="mt-8 border-t border-white/10 pt-8"
                >
                  {result ? (
                    <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-emerald-500/20 relative overflow-hidden">
                      <div className="absolute top-4 right-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {result.status}
                      </div>

                      <div className="flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                          <Award className="w-8 h-8" />
                        </div>
                        <div className="flex-grow space-y-4">
                          <div>
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Student Name</h4>
                            <p className="text-xl font-extrabold text-white">{result.studentName}</p>
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Course Completed</h4>
                            <p className="text-md font-bold text-cyan-400">{result.course}</p>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Issue Date</h4>
                              <p className="text-sm font-semibold text-slate-300">{result.issueDate}</p>
                            </div>
                            <div>
                              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Grade</h4>
                              <p className="text-sm font-semibold text-slate-300">{result.grade}</p>
                            </div>
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Lead Instructor</h4>
                            <p className="text-sm font-semibold text-slate-300">{result.instructor}</p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 pt-6 border-t border-white/5 flex justify-end gap-3">
                        <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-slate-300 hover:text-white transition-all">
                          <Printer className="w-3.5 h-3.5" />
                          Print
                        </button>
                        <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs font-medium text-cyan-400 hover:bg-cyan-500/20 hover:text-white transition-all">
                          <Download className="w-3.5 h-3.5" />
                          Download PDF
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-6 bg-red-500/5 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400 text-sm">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      <div>
                        <span className="font-bold">Credential not found.</span> Double check the ID code or contact the administrator to resolve the credential mismatch.
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
