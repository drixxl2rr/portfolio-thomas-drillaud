import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const manifesto = [
  {
    number: '01',
    title: 'Communiquer',
    text: 'Concevoir des stratégies de communication 360 impactantes. Du social media à la production vidéo, maîtriser chaque point de contact pour construire des récits de marque puissants.',
  },
  {
    number: '02',
    title: 'Innover',
    text: 'Explorer les frontières entre marketing et nouvelles technologies. Intégrer l\'IA générative, la XR et les médias immersifs dans des campagnes d\'avant-garde.',
  },
  {
    number: '03',
    title: 'Influencer',
    text: 'Comprendre et maîtriser les leviers d\'influence à l\'ère du numérique. Créer des contenus authentiques qui engagent, fidélisent et transforment les audiences.',
  },
]

export default function Objectives() {
  const sectionRef = useRef(null)
  const wordsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      wordsRef.current.forEach((word) => {
        if (!word) return
        gsap.from(word, {
          scrollTrigger: {
            trigger: word,
            start: 'top 85%',
            end: 'top 60%',
            scrub: 1,
          },
          opacity: 0.1,
          y: 20,
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="objectives"
      ref={sectionRef}
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section header */}
        <div className="mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-michroma text-[10px] tracking-[0.5em] text-neon/70 uppercase block mb-4"
          >
            &gt; mission.manifest()
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-syne text-4xl md:text-6xl font-bold"
          >
            Ma Mission
            <span className="text-neon">.</span>
          </motion.h2>
        </div>

        {/* Mission statement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <p className="font-syne text-2xl md:text-4xl lg:text-5xl font-bold leading-tight text-white/80">
            {'Je recherche une alternance pour septembre 2026 en '.split(' ').map((word, i) => (
              <span
                key={i}
                ref={(el) => (wordsRef.current[i] = el)}
                className="inline-block mr-[0.3em]"
              >
                {word}
              </span>
            ))}
            <span
              ref={(el) => (wordsRef.current[50] = el)}
              className="inline-block neon-glow text-neon"
            >
              Master of Science Communication Digitale,
            </span>{' '}
            <span
              ref={(el) => (wordsRef.current[51] = el)}
              className="inline-block neon-glow-purple text-neon-purple"
            >
              Influence & Nouvelles Réalités
            </span>
          </p>
        </motion.div>

        {/* Manifesto cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {manifesto.map((item, i) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              className="glass rounded-2xl p-8 relative group hover:neon-border transition-shadow duration-500"
              data-cursor="pointer"
            >
              {/* Number */}
              <span className="font-michroma text-6xl font-bold text-white/[0.03] absolute top-4 right-6">
                {item.number}
              </span>

              <div className="relative z-10">
                <span className="font-michroma text-xs tracking-[0.3em] text-neon/50 uppercase">
                  {item.number}
                </span>
                <h3 className="font-syne text-2xl font-bold mt-2 mb-4 group-hover:text-neon transition-colors">
                  {item.title}
                </h3>
                <p className="font-space text-sm text-white/60 leading-relaxed group-hover:text-white/80 transition-colors">
                  {item.text}
                </p>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-neon/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="font-space text-white/50 text-sm mb-6">
            Prêt à collaborer ? Explorons ensemble les nouvelles frontières de l'influence.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="inline-block glass px-10 py-4 rounded-full font-michroma text-xs tracking-[0.2em] text-neon hover:bg-neon/10 transition-all border border-neon/20 hover:border-neon/40 uppercase"
            data-cursor="pointer"
          >
            Entrons en contact
          </a>
        </motion.div>
      </div>
    </section>
  )
}
