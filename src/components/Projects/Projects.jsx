import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const videoProjects = [
  { video: '/video-superu-1.mp4', label: 'Vidéo promotionnelle', vertical: false },
  { video: '/video-superu-2.mp4', label: 'Vidéo promotionnelle', vertical: true },
  { video: '/video-superu-3.mp4', label: 'Vidéo humoristique', vertical: true },
]

const otherProjects = [
  {
    title: 'Appels d\'Offres Publics',
    category: 'Stratégie',
    description: 'Veille, analyse des cahiers des charges et rédaction stratégique des dossiers de candidature pour des marchés publics.',
    tags: ['Rédaction', 'Veille', 'B2B'],
    color: 'purple',
  },
  {
    title: 'Événementiel B2B',
    category: 'Événementiel',
    description: 'Organisation d\'événements commerciaux pour les partenaires et clients. Gestion logistique et communication.',
    tags: ['Organisation', 'Logistique', 'B2B'],
    color: 'pink',
  },
  {
    title: 'Reporting & Analytics',
    category: 'Data',
    description: 'Suivi des KPIs, reporting des performances digitales et commerciales. Analyse des résultats.',
    tags: ['KPIs', 'Excel', 'Analytics'],
    color: 'pink',
  },
]

const colorMap = {
  purple: { tag: 'text-neon-purple/60 border-neon-purple/15', category: 'text-neon-purple' },
  pink: { tag: 'text-neon-pink/60 border-neon-pink/15', category: 'text-neon-pink' },
}

function VideoLightbox({ src, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-void/90 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="relative w-[90vw] max-w-3xl max-h-[80vh] rounded-2xl overflow-hidden neon-border"
        onClick={(e) => e.stopPropagation()}
      >
        <video
          src={src}
          controls
          autoPlay
          playsInline
          className="w-full h-full object-contain bg-black rounded-2xl"
        />
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-10 h-10 glass-strong rounded-full flex items-center justify-center text-white hover:text-neon transition-colors z-10"
          data-cursor="pointer"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [lightboxVideo, setLightboxVideo] = useState(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const sliderRef = useRef(null)

  const scrollToSlide = (index) => {
    const clamped = Math.max(0, Math.min(index, videoProjects.length - 1))
    setActiveSlide(clamped)
    if (sliderRef.current) {
      const slideWidth = sliderRef.current.children[0]?.offsetWidth || 0
      const gap = 16
      sliderRef.current.scrollTo({
        left: clamped * (slideWidth + gap),
        behavior: 'smooth',
      })
    }
  }

  const handleScroll = () => {
    if (!sliderRef.current) return
    const slideWidth = sliderRef.current.children[0]?.offsetWidth || 0
    const gap = 16
    const index = Math.round(sliderRef.current.scrollLeft / (slideWidth + gap))
    setActiveSlide(index)
  }

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-michroma text-[10px] tracking-[0.5em] text-neon/70 uppercase block mb-4"
          >
            Réalisations
          </motion.span>
          <div className="flex items-end justify-between">
            <div>
              <motion.h2
                initial={{ opacity: 0, x: -80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-syne text-4xl md:text-6xl font-bold"
              >
                Projets
                <span className="text-neon">.</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="font-space text-white/50 mt-4 max-w-xl"
              >
                Réalisation de vidéos promotionnelles et humoristiques — Super U.
              </motion.p>
            </div>

            {/* Navigation arrows - desktop */}
            <div className="hidden md:flex gap-2">
              <button
                onClick={() => scrollToSlide(activeSlide - 1)}
                disabled={activeSlide === 0}
                className="w-11 h-11 glass rounded-full flex items-center justify-center text-white/40 hover:text-neon hover:border-neon/20 transition-all disabled:opacity-20 disabled:hover:text-white/40"
                data-cursor="pointer"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => scrollToSlide(activeSlide + 1)}
                disabled={activeSlide === videoProjects.length - 1}
                className="w-11 h-11 glass rounded-full flex items-center justify-center text-white/40 hover:text-neon hover:border-neon/20 transition-all disabled:opacity-20 disabled:hover:text-white/40"
                data-cursor="pointer"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Video carousel - horizontal scroll */}
      <div className="relative mb-12">
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-6 md:px-[calc((100vw-1280px)/2+24px)] pb-4 no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {videoProjects.map((project, i) => (
            <motion.div
              key={project.label + i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`snap-center flex-shrink-0 ${
                project.vertical
                  ? 'w-[55vw] md:w-[30vw] lg:w-[22vw]'
                  : 'w-[85vw] md:w-[60vw] lg:w-[50vw]'
              }`}
            >
              <div
                className="glass rounded-2xl overflow-hidden group border border-transparent hover:border-neon/20 transition-all duration-500 cursor-pointer"
                onClick={() => setLightboxVideo(project.video)}
                data-cursor="pointer"
              >
                {/* Video */}
                <div className={`relative ${project.vertical ? 'aspect-[9/16]' : 'aspect-video'}`}>
                  <video
                    src={project.video}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className={`w-full h-full ${project.vertical ? 'object-contain bg-black' : 'object-cover'}`}
                    onMouseEnter={(e) => e.target.play()}
                    onMouseLeave={(e) => { e.target.pause(); e.target.currentTime = 0 }}
                  />
                  {/* Play overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-void/20 group-hover:bg-transparent transition-colors duration-500">
                    <div className="w-16 h-16 rounded-full glass-strong flex items-center justify-center group-hover:scale-110 group-hover:bg-neon/10 transition-all duration-300">
                      <svg className="w-7 h-7 text-neon ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                  {/* Gradient bottom */}
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-void/80 to-transparent" />
                </div>

                {/* Minimal info bar */}
                <div className="px-5 py-3">
                  <span className="font-michroma text-[9px] tracking-[0.2em] uppercase text-white/30">
                    {project.label}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Slide dots */}
        <div className="flex justify-center gap-2 mt-6">
          {videoProjects.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToSlide(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === activeSlide
                  ? 'w-8 bg-neon'
                  : 'w-3 bg-white/15 hover:bg-white/30'
              }`}
              data-cursor="pointer"
            />
          ))}
        </div>
      </div>

      {/* Other projects - compact grid */}
      <div className="max-w-7xl mx-auto px-6">
        <p className="font-michroma text-[10px] tracking-[0.3em] text-neon-purple/50 uppercase mb-6">
          Autres missions
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {otherProjects.map((project, i) => {
            const colors = colorMap[project.color]
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 group border border-transparent hover:border-neon-purple/15 transition-all"
                data-cursor="pointer"
              >
                <span className={`font-michroma text-[9px] tracking-[0.2em] uppercase ${colors.category}`}>
                  {project.category}
                </span>
                <h3 className="font-syne text-base font-bold mt-2 mb-2 group-hover:text-neon-purple transition-colors">
                  {project.title}
                </h3>
                <p className="font-space text-xs text-white/40 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {project.tags.map((tag) => (
                    <span key={tag} className={`px-2 py-0.5 text-[9px] font-mono border rounded-full ${colors.tag}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Video lightbox */}
      <AnimatePresence>
        {lightboxVideo && (
          <VideoLightbox
            src={lightboxVideo}
            onClose={() => setLightboxVideo(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
