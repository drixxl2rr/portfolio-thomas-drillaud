import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function TimelineCard({ experience, index, isLeft }) {
  const cardRef = useRef(null)
  const isInView = useInView(cardRef, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: isLeft ? -60 : 60, y: 30 }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`relative flex ${isLeft ? 'md:justify-end' : 'md:justify-start'} md:w-1/2 ${
        isLeft ? 'md:pr-12' : 'md:pl-12 md:ml-auto'
      } mb-16`}
    >
      {/* Timeline dot */}
      <div
        className={`hidden md:block absolute top-6 ${
          isLeft ? 'right-0 translate-x-1/2' : 'left-0 -translate-x-1/2'
        } w-4 h-4 rounded-full border-2 border-neon bg-void z-10`}
      >
        <div className="absolute inset-1 rounded-full bg-neon animate-pulse" />
      </div>

      {/* Card */}
      <motion.div
        whileHover={{ y: -6, scale: 1.02 }}
        transition={{ duration: 0.3 }}
        className="glass rounded-2xl p-6 md:p-7 max-w-lg w-full relative overflow-hidden group border border-transparent hover:border-neon/10 transition-all duration-500"
        data-cursor="pointer"
      >
        {/* Hover gradient */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-neon/5 via-transparent to-neon-purple/5 pointer-events-none" />

        {/* Side accent line */}
        <div className={`absolute ${isLeft ? 'right-0' : 'left-0'} top-0 bottom-0 w-[2px] bg-gradient-to-b from-neon/30 via-neon-purple/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />

        <div className="relative z-10">
          {/* Header row: date + company badge */}
          <div className="flex items-center justify-between mb-3">
            <span className="inline-block px-3 py-1 glass rounded-full text-[10px] font-michroma tracking-widest text-neon/80">
              {experience.date}
            </span>
            <div className="h-8 px-3 rounded-lg glass flex items-center justify-center bg-white/5">
              <span className="font-michroma text-[9px] tracking-wider text-neon-purple/70 font-bold">
                {experience.badge}
              </span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-syne text-lg md:text-xl font-bold mb-1 group-hover:text-neon transition-colors">
            {experience.title}
          </h3>

          {/* Company */}
          <p className="font-space text-sm text-neon-purple/70 mb-3">
            {experience.company}
          </p>

          {/* Description */}
          <p className="font-space text-sm text-white/60 group-hover:text-white/80 transition-colors leading-relaxed">
            {experience.description}
          </p>

          {/* Tags - always visible */}
          <div className="flex flex-wrap gap-2 mt-4">
            {experience.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 text-[10px] font-mono text-neon/60 border border-neon/15 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
