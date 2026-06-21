import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, Clock, Users, ArrowRight, BookOpen } from 'lucide-react'
import { courses } from '../../data/mockData'
import { Link } from 'react-router-dom'

const categories = ['All', 'CCNA', 'CCNP', 'Cyber Security', 'AWS', 'Azure', 'Linux', 'DevOps', 'VMware']

function CourseCard({ course, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07 }}
      className="group glass-card overflow-hidden hover:border-white/20 transition-all duration-300 hover:shadow-card hover:-translate-y-1"
    >
      {/* Thumbnail */}
      <div className={`relative h-40 bg-gradient-to-br ${course.color} flex items-center justify-center overflow-hidden`}>
        <span className="text-6xl filter drop-shadow-lg group-hover:scale-110 transition-transform duration-500">{course.thumbnail}</span>

        {/* Badge */}
        {course.badge && (
          <span className={`absolute top-3 left-3 ${course.badgeColor} text-white text-xs font-bold px-2.5 py-1 rounded-lg`}>
            {course.badge}
          </span>
        )}

        {/* Category chip */}
        <span className="absolute top-3 right-3 bg-black/40 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-lg border border-white/20">
          {course.category}
        </span>

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Link to="/learn/1" className="bg-white text-slate-900 font-semibold text-sm px-5 py-2 rounded-lg flex items-center gap-2 transform scale-90 group-hover:scale-100 transition-transform duration-300">
            Preview Course
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Instructor */}
        <div className="flex items-center gap-2 mb-3">
          <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${course.color} flex items-center justify-center text-xs font-bold`}>
            {course.instructorAvatar}
          </div>
          <span className="text-slate-400 text-sm">{course.instructor}</span>
        </div>

        {/* Title */}
        <h3 className="text-white font-semibold text-base mb-3 line-clamp-2 group-hover:text-cyan-300 transition-colors">
          {course.title}
        </h3>

        {/* Stats row */}
        <div className="flex items-center gap-3 text-xs text-slate-400 mb-4">
          <span className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-white">{course.rating}</span>
            <span>({course.reviews.toLocaleString()})</span>
          </span>
          <span className="w-px h-3 bg-slate-700" />
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {course.duration}
          </span>
          <span className="w-px h-3 bg-slate-700" />
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            {(course.students / 1000).toFixed(1)}k
          </span>
        </div>

        {/* Level */}
        <div className="flex items-center gap-2 mb-4">
          <span className={`badge text-xs ${
            course.level === 'Beginner' ? 'bg-green-500/20 text-green-400 border border-green-500/20' :
            course.level === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/20' :
            'bg-red-500/20 text-red-400 border border-red-500/20'
          }`}>
            {course.level}
          </span>
          {course.certifications.map((cert) => (
            <span key={cert} className="badge bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs">{cert}</span>
          ))}
        </div>

        {/* Price */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-white">₹{course.price.toLocaleString()}</span>
              <span className="text-sm text-slate-500 line-through">₹{course.originalPrice.toLocaleString()}</span>
            </div>
            <div className="text-green-400 text-xs font-medium">
              {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}% OFF
            </div>
          </div>
          <Link to="/learn/1" className="p-2.5 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600 text-white hover:shadow-glow-blue transition-all duration-300 hover:scale-105">
            <BookOpen className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default function PopularCoursesSection() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? courses
    : courses.filter((c) => c.category === activeCategory)

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 cyber-bg opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-600/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-4"
          >
            <BookOpen className="w-4 h-4" />
            Popular Courses
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-heading mb-4"
          >
            Learn From the{' '}
            <span className="gradient-text">Best Courses</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="section-subheading max-w-2xl mx-auto"
          >
            Curated by industry veterans with real-world lab environments, live mentoring, and guaranteed certification prep.
          </motion.p>
        </div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              id={`filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-glow-blue'
                  : 'glass-card text-slate-400 hover:text-white hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((course, i) => (
            <CourseCard key={course.id} course={course} index={i} />
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to="/courses" className="btn-primary inline-flex items-center gap-2 px-8 py-4">
            View All Courses
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
