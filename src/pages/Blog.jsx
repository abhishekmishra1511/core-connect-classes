import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, Calendar, User, Search, Tag, ArrowRight, X } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const posts = [
  {
    id: 1,
    title: 'Mastering BGP Routing: From Fundamentals to Advanced Multi-Homing',
    excerpt: 'Learn the ins and outs of the Border Gateway Protocol (BGP), autonomous systems, path attributes, and how to configure reliable multi-homing in enterprise networks.',
    content: `Border Gateway Protocol (BGP) is the routing protocol of the internet. Unlike interior gateway protocols (IGPs) like OSPF or EIGRP, BGP is designed to handle routing between Autonomous Systems (AS). In this article, we deep dive into:
    
    1. BGP Path Attributes: Understanding AS-Path, Next-Hop, Local Preference, and MED.
    2. eBGP vs iBGP configuration patterns.
    3. Multi-homing strategies: How to configure redundant ISP connections to ensure high availability and prevent traffic loops.
    4. BGP Route Filtering: Utilizing prefix lists, route maps, and community strings to enforce traffic policies.`,
    author: 'Er. Abhishek',
    date: 'June 18, 2026',
    category: 'Networking',
    readTime: '8 min read',
    tags: ['BGP', 'CCNP', 'Cisco']
  },
  {
    id: 2,
    title: 'Securing Enterprise Active Directory: A Defense-in-Depth Guide',
    excerpt: 'Active Directory is the primary target for modern cybersecurity attacks. Discover critical configurations, group policies, and monitoring techniques to harden your AD domain.',
    content: `Active Directory (AD) manages authentication and authorization across enterprise IT landscapes, making it a high-value target for hackers. A compromise here often results in domain admin control. This guide walks you through:
    
    1. Implementing the Tiered Administration Model to isolate administrative credentials.
    2. Strengthening Group Policy Objects (GPOs) to disable LLMNR/NBT-NS and restrict local admin access.
    3. Monitoring for common attacks like Kerberoasting, AS-REP Roasting, and Golden Ticket creation.
    4. Deploying Active Directory Certificate Services (AD CS) securely.`,
    author: 'Security Team',
    date: 'June 12, 2026',
    category: 'Cybersecurity',
    readTime: '12 min read',
    tags: ['Active Directory', 'Security', 'Pentesting']
  },
  {
    id: 3,
    title: 'Architecting Highly Available AWS EKS Clusters for Enterprise Workloads',
    excerpt: 'Step-by-step architectural breakdown of provisioning Elastic Kubernetes Service (EKS) across multiple Availability Zones with auto-scaling and AWS IAM integration.',
    content: `Running production Kubernetes workloads on AWS requires a robust, fault-tolerant infrastructure design. This guide covers how to set up AWS EKS:
    
    1. Multi-AZ VPC subnet designs for public, private, and database layers.
    2. Setting up EKS Managed Node Groups with Cluster Auto-scaler and Karpenter for efficient resource scheduling.
    3. Integrating AWS IAM with Kubernetes Service Accounts (IRSA) for fine-grained security control.
    4. Continuous Deployment pipelines using ArgoCD and GitOps.`,
    author: 'Cloud Architect',
    date: 'June 05, 2026',
    category: 'DevOps & Cloud',
    readTime: '10 min read',
    tags: ['AWS', 'Kubernetes', 'DevOps']
  }
]

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [viewingPost, setViewingPost] = useState(null)

  const categories = ['All', 'Networking', 'Cybersecurity', 'DevOps & Cloud']

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Navbar />
      <div className="pt-28 flex-grow">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-950/50 to-cyan-950/30 border-b border-white/10 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              Technical Knowledge Sharing
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Core Connect <span className="gradient-text">Tech Blog</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl">
              Stay ahead in networking, cybersecurity, cloud computing, and system administration with deep dives and tutorials from our experts.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Controls */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 pb-6 border-b border-white/5">
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    selectedCategory === cat
                      ? 'bg-blue-600/20 text-cyan-400 border border-blue-500/30'
                      : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {/* Posts Grid */}
          {filteredPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <motion.div
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-card border border-white/10 p-6 flex flex-col justify-between hover:border-white/20 transition-all duration-300 group hover:-translate-y-1"
                >
                  <div>
                    <div className="flex justify-between items-center text-xs text-slate-400 mb-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        {post.date}
                      </span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-slate-400 line-clamp-3 mb-6">
                      {post.excerpt}
                    </p>
                  </div>

                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {post.tags.map(tag => (
                        <span key={tag} className="text-[10px] bg-white/5 text-slate-300 border border-white/15 px-2 py-0.5 rounded-md flex items-center gap-1">
                          <Tag className="w-2.5 h-2.5 text-cyan-400" />
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Author & Read More */}
                    <div className="flex justify-between items-center pt-4 border-t border-white/5">
                      <span className="text-xs text-slate-300 flex items-center gap-1.5 font-medium">
                        <User className="w-3.5 h-3.5 text-cyan-400" />
                        {post.author}
                      </span>
                      <button 
                        onClick={() => setViewingPost(post)}
                        className="text-xs text-cyan-400 font-semibold flex items-center gap-1 hover:text-white transition-colors"
                      >
                        Read More
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white/5 rounded-2xl border border-white/10">
              <BookOpen className="w-12 h-12 text-slate-500 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-white mb-1">No articles found</h3>
              <p className="text-sm text-slate-400">Try modifying your category selection or search keywords.</p>
            </div>
          )}
        </div>
      </div>

      {/* Post Modal Detail */}
      <AnimatePresence>
        {viewingPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewingPost(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              className="relative w-full max-w-3xl glass-card border border-white/15 bg-[#0F172A] p-8 max-h-[85vh] overflow-y-auto shadow-2xl"
            >
              <button 
                onClick={() => setViewingPost(null)}
                className="absolute top-6 right-6 p-1.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="inline-block bg-blue-600/20 text-cyan-400 border border-blue-500/30 text-xs px-2.5 py-1 rounded-lg font-semibold mb-3">
                  {viewingPost.category}
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                  {viewingPost.title}
                </h2>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-4 pb-6 border-b border-white/10">
                  <span className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-cyan-400" />
                    {viewingPost.author}
                  </span>
                  <span>·</span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    {viewingPost.date}
                  </span>
                  <span>·</span>
                  <span>{viewingPost.readTime}</span>
                </div>
              </div>

              {/* Body */}
              <div className="text-slate-300 text-sm md:text-base leading-relaxed space-y-4 whitespace-pre-line">
                {viewingPost.content}
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-2">
                {viewingPost.tags.map(tag => (
                  <span key={tag} className="text-xs bg-white/5 border border-white/10 text-slate-300 px-3 py-1 rounded-xl">
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <Footer />
    </div>
  )
}
