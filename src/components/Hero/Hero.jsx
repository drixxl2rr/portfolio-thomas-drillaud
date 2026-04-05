import { useRef } from 'react'
import { motion } from 'framer-motion'
import HeroSphere from './HeroSphere'

const firstName = 'THOMAS'.split('')
const lastName = 'DRILLAUD'.split('')

const letterVariants = {
  hidden: { opacity: 0, y: 80, rotateX: -90 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: 0.5 + i * 0.05,
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
}

const subtitleVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 1.5, duration: 1, ease: 'easeOut' },
  },
}

export default function Hero() {
  const sectionRef = useRef(null)

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden px-4 py-20"
    >
      {/* 3D Sphere background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-60">
        <div className="w-[400px] h-[400px] md:w-[600px] md:h-[600px]">
          <HeroSphere />
        </div>
      </div>

      {/* Content overlay */}
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Portrait - big and prominent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="glitch-hover relative w-28 h-28 md:w-36 md:h-36 lg:w-44 lg:h-44 mx-auto mb-8 rounded-full overflow-hidden neon-border"
        >
          <img
            src="/portrait.jpeg"
            alt="Thomas Drillaud"
            className="w-full h-full object-cover object-top"
          />
          <div className="glitch-layer-1 absolute inset-0 bg-neon/10 mix-blend-overlay opacity-0" />
          <div className="glitch-layer-2 absolute inset-0 bg-neon-purple/10 mix-blend-overlay opacity-0" />
          {/* Glow ring */}
          <div className="absolute -inset-1 rounded-full border border-neon/20 animate-pulse-neon" />
        </motion.div>

        {/* Prefix label */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mb-4"
        >
          <span className="inline-block px-4 py-1.5 glass rounded-full text-[10px] md:text-xs font-michroma tracking-[0.3em] text-neon/70 uppercase">
            Portfolio 2026
          </span>
        </motion.div>

        {/* Name - two lines to prevent overflow */}
        <h1 className="font-syne font-800 tracking-tight leading-none mb-2">
          {/* First name */}
          <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl" style={{ perspective: '600px' }}>
            {firstName.map((letter, i) => (
              <motion.span
                key={`f-${i}`}
                custom={i}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                className="inline-block text-white"
                style={{ transformOrigin: 'bottom center' }}
              >
                {letter}
              </motion.span>
            ))}
          </span>
          {/* Last name */}
          <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl mt-1" style={{ perspective: '600px' }}>
            {lastName.map((letter, i) => (
              <motion.span
                key={`l-${i}`}
                custom={i + 7}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                className="inline-block neon-glow text-neon"
                style={{ transformOrigin: 'bottom center' }}
              >
                {letter}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* Subtitle */}
        <motion.p
          variants={subtitleVariants}
          initial="hidden"
          animate="visible"
          className="font-space text-sm sm:text-base md:text-xl text-white neon-glow tracking-wide max-w-2xl mx-auto mb-3 mt-4"
        >
          Communication Digitale, Influence & Nouvelles Réalités
        </motion.p>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="mb-10 px-4 glass rounded-2xl py-5 px-8 border border-neon/20 max-w-2xl mx-auto"
        >
          <p className="font-syne text-lg sm:text-xl md:text-2xl font-bold text-white neon-glow leading-relaxed">
            En recherche d'alternance — Septembre 2026
          </p>
          <p className="font-syne text-base sm:text-lg md:text-xl text-neon font-semibold mt-1">
            Master of Science Communication Digitale, Influence & Nouvelles Réalités
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="px-10 py-3.5 rounded-full font-space text-sm tracking-wider text-void bg-neon hover:bg-neon/90 transition-all font-semibold"
            data-cursor="pointer"
          >
            Explorer
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="px-10 py-3.5 rounded-full font-space text-sm tracking-wider text-white bg-white/10 hover:bg-white/20 transition-all border border-white/20"
            data-cursor="pointer"
          >
            Me contacter
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator - subtle animated line only */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-neon/50 to-transparent"
        />
      </motion.div>
    </section>
  )
}
