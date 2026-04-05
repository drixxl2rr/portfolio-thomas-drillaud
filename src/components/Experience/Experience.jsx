import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TimelineCard from './TimelineCard'

gsap.registerPlugin(ScrollTrigger)

const experiences = [
  {
    date: 'Sept. 2025 — Aujourd\'hui',
    title: 'Chargé de Communication 360 & Marketing Opérationnel',
    company: 'Super U, Marans (Alternance) — Centre de formation : Excelia',
    badge: 'SUPER U',
    description:
      'Animation des réseaux sociaux (Facebook, Instagram, TikTok), création de contenus interactifs et vidéos humoristiques. Pilotage des animations commerciales, théâtralisation du point de vente. Programmation de l\'affichage dynamique. Suivi des KPIs et reporting digital.',
    tags: ['Social Media', 'Marketing Op.', 'Video', 'KPIs', 'Affichage Dynamique'],
  },
  {
    date: 'Sept. 2023 — Aout 2025',
    title: 'Chargé de Développement Commercial & Marketing',
    company: 'Aras Proprete, Saintes / ISFAC La Rochelle (Alternance)',
    badge: 'ARAS',
    description:
      'Gestion de la visibilité sur les réseaux sociaux. Veille et analyse des cahiers des charges pour les appels d\'offres publics. Rédaction stratégique des dossiers de candidature. Organisation d\'événements B2B. Réalisation de devis, négociation et suivi clientèle.',
    tags: ['Communication Digitale', 'Appels d\'Offres', 'Événementiel B2B', 'Relation Client'],
  },
  {
    date: '2022 — 2023',
    title: 'Employé polyvalent',
    company: 'Carrefour City, La Rochelle',
    badge: 'CARREFOUR',
    description:
      'Gestion de caisse et relation client. Gestion d\'activités commerciales et présentation de projets commerciaux. Travail en autonomie, respect des procédures et sens de l\'organisation.',
    tags: ['Relation Client', 'Commerce', 'Autonomie', 'Organisation'],
  },
  {
    date: '2020 — 2021',
    title: 'Animateur Centres de Loisirs (BAFA)',
    company: 'La Rochelle',
    badge: 'BAFA',
    description:
      'Animation d\'activités ludiques auprès d\'enfants, parents et équipes. Gestion de la dynamique de groupe, mise en place de projets créatifs et pédagogiques.',
    tags: ['Animation', 'BAFA', 'Pédagogie', 'Dynamique de groupe'],
  },
  {
    date: '2017 — 2018',
    title: 'Bénévole — Organisation CROSS pour IME',
    company: 'Fontenay-le-Comte',
    badge: 'IME',
    description:
      'Organisation d\'un Cross pour les personnes atteintes de handicap avec la classe de seconde. Gestion de la sécurité, communication et réseaux sociaux de l\'événement.',
    tags: ['Associatif', 'Événementiel', 'Sécurité', 'Communication'],
  },
]

export default function Experience() {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            end: 'bottom 40%',
            scrub: 1,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-32 px-6 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-michroma text-[10px] tracking-[0.5em] text-neon/70 uppercase block mb-4"
          >
            &gt; timeline.render()
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-syne text-4xl md:text-6xl font-bold"
          >
            Parcours
            <span className="text-neon-purple">.</span>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Central vertical line */}
          <div
            ref={lineRef}
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px gradient-line origin-top"
          />

          {/* Mobile line */}
          <div className="md:hidden absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-neon/30 via-neon-purple/20 to-transparent" />

          {/* Experience cards */}
          {experiences.map((exp, i) => (
            <TimelineCard
              key={i}
              experience={exp}
              index={i}
              isLeft={i % 2 === 0}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
