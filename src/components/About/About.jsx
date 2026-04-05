import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import GlassCard from '../UI/GlassCard'
import AnimatedCounter from '../UI/AnimatedCounter'
import ImageDistortion from '../UI/ImageDistortion'
import CodeRain from '../UI/CodeRain'

gsap.registerPlugin(ScrollTrigger)

const hardSkills = [
  { name: 'Social Media & Content Strategy', level: 92 },
  { name: 'Marketing Opérationnel', level: 88 },
  { name: 'Production Video & Montage', level: 85 },
  { name: 'Communication 360', level: 90 },
  { name: 'Événementiel B2B', level: 82 },
  { name: 'Analyse KPIs & Reporting', level: 80 },
]

const softSkills = [
  'Créativité',
  'Curiosité',
  'Esprit d\'initiative',
  'Adaptabilité',
  'Expression écrite & orale',
  'Sens de l\'organisation',
  'Travail en autonomie',
]

const languages = [
  { name: 'Français', stars: 5 },
  { name: 'Anglais', stars: 3 },
  { name: 'Espagnol', stars: 2 },
]

const tools = [
  { name: 'Canva', level: 'maitrise' },
  { name: 'CapCut', level: 'maitrise' },
  { name: 'Office 365', level: 'maitrise' },
  { name: 'Excel', level: 'maitrise' },
  { name: 'PowerPoint', level: 'maitrise' },
  { name: 'WordPress', level: 'maitrise' },
  { name: 'Premiere Pro', level: 'maitrise' },
  { name: 'Instagram', level: 'maitrise' },
  { name: 'Facebook', level: 'maitrise' },
  { name: 'LinkedIn', level: 'maitrise' },
  { name: 'Meta Business Suite', level: 'maitrise' },
  { name: 'Prestashop', level: 'en cours' },
  { name: 'Photoshop', level: 'en cours' },
]

const hobbies = [
  {
    icon: '🌎',
    label: 'Voyages',
    details: 'Colombie, Guatemala, Honduras, Salvador, Espagne, Italie',
  },
  {
    icon: '⚽',
    label: 'Sports',
    details: 'Football, Course à pied, Musculation',
  },
  {
    icon: '🎬',
    label: 'Audiovisuel',
    details: 'Création de mini-clips et visualiseurs pour les réseaux',
  },
  {
    icon: '📸',
    label: 'Photo & Video',
    details: 'Pratique professionnelle et projets personnels',
  },
  {
    icon: '🎵',
    label: 'Musique',
    details: 'Écoute de tout : rap, reggaeton, soul, jazz...',
  },
]

function StarRating({ filled, total = 5 }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: total }).map((_, i) => (
        <svg
          key={i}
          className={`w-3.5 h-3.5 ${i < filled ? 'text-neon' : 'text-white/10'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function HobbyCard({ hobby }) {
  return (
    <div className="glass rounded-xl p-5 text-center" data-cursor="pointer">
      <span className="text-3xl block mb-3">{hobby.icon}</span>
      <span className="font-syne text-sm font-semibold text-white/70 block mb-2">{hobby.label}</span>
      <p className="font-space text-xs text-neon/60 leading-relaxed">
        {hobby.details}
      </p>
    </div>
  )
}

export default function About() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1,
        },
        x: -100,
        opacity: 0,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 px-6 overflow-hidden"
    >
      <CodeRain />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="mb-16">
          <h2
            ref={titleRef}
            className="font-syne text-4xl md:text-6xl font-bold"
          >
            À propos
            <span className="text-neon">.</span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-auto">

          {/* Portrait */}
          <GlassCard className="md:col-span-1 lg:col-span-1 md:row-span-2" delay={0.1}>
            <ImageDistortion
              src="/portrait.jpeg"
              alt="Thomas Drillaud"
              className="w-full aspect-[3/4] rounded-lg mb-4"
            />
            <div className="space-y-1">
              <h3 className="font-syne text-lg font-semibold">Thomas Drillaud</h3>
              <p className="font-space text-xs text-white/40">Paris / La Rochelle, France</p>
              <p className="font-space text-[10px] text-neon/40">Communication digitale & Marketing</p>
            </div>
          </GlassCard>

          {/* Bio text */}
          <GlassCard className="md:col-span-2 lg:col-span-2" delay={0.2}>
            <p className="font-syne text-xs font-semibold text-neon/60 mb-3 uppercase tracking-wider">Biographie</p>
            <p className="font-space text-white/70 leading-relaxed text-sm md:text-base">
              Chargé de communication 360 et marketing opérationnel, j'allie
              créativité et stratégie pour construire des récits de marque impactants.
              Du social media à la production vidéo en passant par l'événementiel,
              je maîtrise l'ensemble de la chaîne de communication digitale.
            </p>
            <p className="font-space text-white/50 leading-relaxed text-sm md:text-base mt-4">
              Actuellement en alternance chez Super U et étudiant à Excelia La Rochelle,
              je me spécialise en communication digitale, influence et nouvelles
              réalités. Mon ambition : créer des stratégies innovantes à la croisée
              du marketing, de l'IA et des médias immersifs.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="px-3 py-1 glass rounded-full text-[10px] font-michroma tracking-wider text-neon/60">
                COMMUNICATION 360
              </span>
              <span className="px-3 py-1 glass rounded-full text-[10px] font-michroma tracking-wider text-neon-purple/60">
                MARKETING
              </span>
              <span className="px-3 py-1 glass rounded-full text-[10px] font-michroma tracking-wider text-neon-pink/60">
                PRODUCTION VIDEO
              </span>
            </div>
          </GlassCard>

          {/* Stats counters */}
          <GlassCard className="lg:col-span-1" delay={0.3} neon>
            <p className="font-syne text-xs font-semibold text-neon/60 mb-4 uppercase tracking-wider">Chiffres clés</p>
            <div className="space-y-6">
              <AnimatedCounter target={3} suffix="+" label="Années d'expérience" />
              <AnimatedCounter target={2} label="Alternances réalisées" />
              <AnimatedCounter target={6} suffix="+" label="Domaines de compétence" />
            </div>
          </GlassCard>

          {/* Hard Skills */}
          <GlassCard className="md:col-span-2 lg:col-span-2" delay={0.4}>
            <p className="font-syne text-xs font-semibold text-neon/60 mb-4 uppercase tracking-wider">Compétences</p>
            <div className="space-y-3">
              {hardSkills.map((skill, i) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1">
                    <span className="font-space text-xs text-white/60">{skill.name}</span>
                    <span className="font-mono text-xs text-neon/50">{skill.level}%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-neon to-neon-purple"
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Soft Skills */}
          <GlassCard className="md:col-span-1 lg:col-span-2" delay={0.45}>
            <p className="font-syne text-xs font-semibold text-neon-purple/60 mb-4 uppercase tracking-wider">Savoir-être</p>
            <div className="flex flex-wrap gap-2">
              {softSkills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * i }}
                  className="px-3 py-1.5 glass rounded-lg text-xs font-space text-neon-purple/60 hover:text-neon-purple hover:border-neon-purple/20 transition-colors border border-transparent"
                  data-cursor="pointer"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </GlassCard>

          {/* Languages */}
          <GlassCard className="md:col-span-1 lg:col-span-1" delay={0.5}>
            <p className="font-syne text-xs font-semibold text-neon/60 mb-4 uppercase tracking-wider">Langues</p>
            <div className="space-y-4">
              {languages.map((lang) => (
                <div key={lang.name} className="flex items-center justify-between">
                  <span className="font-space text-sm text-white/60">{lang.name}</span>
                  <StarRating filled={lang.stars} />
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Tools */}
          <GlassCard className="md:col-span-2 lg:col-span-3" delay={0.55}>
            <p className="font-syne text-xs font-semibold text-neon/60 mb-4 uppercase tracking-wider">Outils maîtrisés</p>
            <div className="flex flex-wrap gap-2">
              {tools.map((tool, i) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * i }}
                  className={`px-3 py-1.5 glass rounded-lg text-xs font-space flex items-center gap-2 ${
                    tool.level === 'maitrise'
                      ? 'text-neon/70 border border-neon/10'
                      : 'text-white/30 border border-white/5'
                  }`}
                  data-cursor="pointer"
                >
                  {tool.name}
                  <span
                    className={`text-[9px] font-michroma tracking-wider ${
                      tool.level === 'maitrise' ? 'text-neon/40' : 'text-neon-purple/40'
                    }`}
                  >
                    {tool.level === 'maitrise' ? '✓' : '~'}
                  </span>
                </motion.div>
              ))}
            </div>
            <div className="flex items-center gap-4 mt-4 text-[10px] font-space text-white/20">
              <span className="flex items-center gap-1">
                <span className="text-neon/40">✓</span> Maîtrise
              </span>
              <span className="flex items-center gap-1">
                <span className="text-neon-purple/40">~</span> En cours d'apprentissage
              </span>
            </div>
            <p className="font-space text-[10px] text-white/25 mt-3 italic">
              Les autres outils de la Suite Adobe (Illustrator, After Effects, InDesign...) sont en cours d'apprentissage.
            </p>
          </GlassCard>

          {/* Hobbies with hover */}
          <GlassCard className="md:col-span-3 lg:col-span-4" delay={0.6}>
            <p className="font-syne text-xs font-semibold text-neon/60 mb-4 uppercase tracking-wider">Mes passions</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {hobbies.map((hobby) => (
                <HobbyCard key={hobby.label} hobby={hobby} />
              ))}
            </div>
          </GlassCard>

        </div>
      </div>
    </section>
  )
}
