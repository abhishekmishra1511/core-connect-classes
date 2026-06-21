import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, Star, Clock, Users, Filter, ChevronDown, X, BookOpen, ArrowUpDown } from 'lucide-react'
import { courses } from '../data/mockData'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { Link } from 'react-router-dom'

const categories = ['All', 'CCNA', 'CCNP', 'Cyber Security', 'AWS', 'Azure', 'Linux', 'DevOps', 'VMware']
const levels = ['All Levels', 'Beginner', 'Intermediate', 'Advanced']
const durations = ['Any Duration', 'Under 30 hrs', '30-60 hrs', '60-100 hrs', '100+ hrs']
const priceRanges = ['Any Price', 'Free', 'Under ₹3,000', '₹3,000 – ₹6,000', '₹6,000+']
const sortOptions = ['Most Popular', 'Highest Rated', 'Newest', 'Price: Low to High', 'Price: High to Low']

function CourseCard({ course }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      className="group glass-card overflow-hidden hover:border-white/20 transition-all duration-300 hover:shadow-card hover:-translate-y-1 flex flex-col"
    >
      {/* Thumbnail */}
      <div className={`relative h-44 bg-gradient-to-br ${course.color} flex items-center justify-center`}>
        <span className="text-7xl group-hover:scale-110 transition-transform duration-500">{course.thumbnail}</span>
        {course.badge && (
          <span className={`absolute top-3 left-3 ${course.badgeColor} text-white text-xs font-bold px-2.5 py-1 rounded-lg`}>
            {course.badge}
          </span>
        )}
        <span className="absolute top-3 right-3 bg-black/40 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-lg border border-white/10">
          {course.category}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${course.color} flex items-center justify-center text-xs font-bold`}>
            {course.instructorAvatar}
          </div>
          <span className="text-slate-400 text-sm">{course.instructor}</span>
        </div>

        <h3 className="text-white font-semibold text-base mb-3 line-clamp-2 group-hover:text-cyan-300 transition-colors flex-1">
          {course.title}
        </h3>

        {/* Learning Outcomes */}
        <ul className="space-y-1.5 mb-4">
          {course.outcomes.slice(0, 3).map((o) => (
            <li key={o} className="flex items-center gap-2 text-xs text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 flex-shrink-0" />
              {o}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
          <span className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-white">{course.rating}</span>
            ({course.reviews.toLocaleString()})
          </span>
          <span>·</span>
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{course.duration}</span>
          <span>·</span>
          <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{(course.students/1000).toFixed(1)}k</span>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <span className={`badge text-xs ${
            course.level === 'Beginner' ? 'bg-green-500/20 text-green-400' :
            course.level === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
            'bg-red-500/20 text-red-400'}`}>
            {course.level}
          </span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/10 mt-auto">
          <div>
            <span className="text-xl font-bold text-white">₹{course.price.toLocaleString()}</span>
            <span className="text-sm text-slate-500 line-through ml-2">₹{course.originalPrice.toLocaleString()}</span>
          </div>
          <Link to="/learn/1" className="btn-primary text-sm py-2 px-4 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4" />
            Enroll
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default function Courses() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [level, setLevel] = useState('All Levels')
  const [sort, setSort] = useState('Most Popular')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const filtered = courses.filter((c) => {
    if (category !== 'All' && c.category !== category) return false
    if (level !== 'All Levels' && c.level !== level) return false
    if (search && !c.title.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        {/* Page Header */}
        <div className="bg-gradient-to-r from-blue-950/50 to-cyan-950/30 border-b border-white/10 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Explore All <span className="gradient-text">IT Courses</span>
            </h1>
            <p className="text-slate-400">Choose from 42+ expert-led courses in Networking, Cloud, Security, and more.</p>

            {/* Search Bar */}
            <div className="relative mt-6 max-w-2xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                id="course-search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses, instructors, certifications..."
                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 text-base"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex gap-8">
            {/* Sidebar Filters */}
            <motion.aside
              animate={{ width: sidebarOpen ? 260 : 0, opacity: sidebarOpen ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="flex-shrink-0 overflow-hidden hidden lg:block"
            >
              <div className="space-y-6">
                {/* Category Filter */}
                <div className="glass-card p-5">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <Filter className="w-4 h-4 text-cyan-400" />
                    Category
                  </h3>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        id={`sidebar-cat-${cat.toLowerCase().replace(/\s+/g,'-')}`}
                        className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all ${
                          category === cat
                            ? 'bg-blue-600/20 text-cyan-400 border border-blue-500/30'
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Level Filter */}
                <div className="glass-card p-5">
                  <h3 className="text-white font-semibold mb-4">Skill Level</h3>
                  <div className="space-y-2">
                    {levels.map((l) => (
                      <button
                        key={l}
                        onClick={() => setLevel(l)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all ${
                          level === l
                            ? 'bg-blue-600/20 text-cyan-400 border border-blue-500/30'
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Duration */}
                <div className="glass-card p-5">
                  <h3 className="text-white font-semibold mb-4">Duration</h3>
                  <div className="space-y-2">
                    {durations.map((d) => (
                      <button key={d} className="w-full text-left px-3 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-white/5 transition-all">
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div className="glass-card p-5">
                  <h3 className="text-white font-semibold mb-4">Price Range</h3>
                  <div className="space-y-2">
                    {priceRanges.map((p) => (
                      <button key={p} className="w-full text-left px-3 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-white/5 transition-all">
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="hidden lg:flex items-center gap-2 px-3 py-2 glass-card text-slate-400 hover:text-white text-sm rounded-xl transition-all"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                    Filters
                  </button>
                  <span className="text-slate-400 text-sm">
                    <span className="text-white font-semibold">{filtered.length}</span> courses found
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-slate-400 text-sm">Sort by:</span>
                  <select
                    id="sort-select"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="input-field py-2 text-sm w-auto pr-8"
                  >
                    {sortOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              </div>

              {/* Active filters */}
              {(category !== 'All' || level !== 'All Levels') && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {category !== 'All' && (
                    <span className="badge bg-blue-600/20 text-blue-400 border border-blue-500/30">
                      {category}
                      <button onClick={() => setCategory('All')} className="ml-1 hover:text-white"><X className="w-3 h-3" /></button>
                    </span>
                  )}
                  {level !== 'All Levels' && (
                    <span className="badge bg-cyan-600/20 text-cyan-400 border border-cyan-500/30">
                      {level}
                      <button onClick={() => setLevel('All Levels')} className="ml-1 hover:text-white"><X className="w-3 h-3" /></button>
                    </span>
                  )}
                </div>
              )}

              {/* Course Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>

              {filtered.length === 0 && (
                <div className="text-center py-20">
                  <div className="text-5xl mb-4">🔍</div>
                  <h3 className="text-white text-xl font-semibold mb-2">No courses found</h3>
                  <p className="text-slate-400">Try adjusting your search or filters</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
