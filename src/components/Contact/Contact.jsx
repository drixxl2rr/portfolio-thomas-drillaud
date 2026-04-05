import { motion } from 'framer-motion'
import GlassCard from '../UI/GlassCard'

export default function Contact() {
  return (
    <section
      id="contact"
      ref={undefined}
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-neon/[0.02] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-michroma text-[10px] tracking-[0.5em] text-neon/70 uppercase block mb-4"
          >
            &gt; connection.init()
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-syne text-4xl md:text-6xl font-bold mb-6"
          >
            Contact
            <span className="text-neon">.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="font-space text-white/60 max-w-lg mx-auto"
          >
            Vous avez un projet, une opportunité d'alternance ou simplement envie
            d'échanger ? N'hésitez pas à me contacter.
          </motion.p>
        </div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Email card */}
          <GlassCard className="text-center py-8" neon delay={0.1}>
            <div className="w-14 h-14 mx-auto mb-4 glass rounded-xl flex items-center justify-center text-neon">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <motion.a
              href="mailto:thomasdrillaud66@gmail.com"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-space text-[11px] sm:text-sm md:text-base font-semibold text-white/70 hover:text-neon transition-colors block break-all px-2"
              data-cursor="pointer"
            >
              thomasdrillaud66@gmail.com
            </motion.a>
            <p className="font-space text-[11px] text-white/30 mt-2">
              Cliquez pour m'envoyer un email
            </p>
          </GlassCard>

          {/* Phone card */}
          <GlassCard className="text-center py-8" neon delay={0.2}>
            <div className="w-14 h-14 mx-auto mb-4 glass rounded-xl flex items-center justify-center text-neon-purple">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <span className="font-syne text-xl md:text-2xl font-bold text-white/80 block">
              06 73 55 85 11
            </span>
            <p className="font-space text-[11px] text-neon-purple/50 mt-3 italic">
              Intéressé ? N'hésitez pas à m'appeler
            </p>
          </GlassCard>

          {/* LinkedIn card */}
          <GlassCard className="text-center py-8" neon delay={0.3}>
            <a
              href="https://www.linkedin.com/in/thomas-drillaud-2a6043187/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="pointer"
              className="block group"
            >
              <div className="w-14 h-14 mx-auto mb-4 glass rounded-xl flex items-center justify-center text-white/40 group-hover:text-neon transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </div>
              <span className="font-space text-sm font-semibold text-white/70 group-hover:text-neon transition-colors block">
                Profil LinkedIn
              </span>
              <p className="font-space text-[11px] text-white/30 mt-2">
                Voir mon parcours complet
              </p>
            </a>
          </GlassCard>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          {/* Final CTA */}
          <div className="mb-12">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-syne text-2xl md:text-3xl font-bold text-white/80 mb-2"
            >
              Prêt à travailler ensemble ?
            </motion.p>
            <p className="font-space text-sm text-white/40 mb-6">
              Je suis a un message de votre prochain projet.
            </p>
            <a
              href="mailto:thomasdrillaud66@gmail.com"
              className="inline-block glass px-10 py-4 rounded-full font-michroma text-xs tracking-[0.2em] text-neon hover:bg-neon/10 transition-all border border-neon/20 hover:border-neon/40 uppercase"
              data-cursor="pointer"
            >
              Lancez la conversation
            </a>
          </div>

          <div className="h-px w-full max-w-xs mx-auto bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 max-w-2xl mx-auto">
            <span className="font-michroma text-sm tracking-[0.3em] text-neon/40">TD.</span>
            <p className="font-space text-[10px] text-white/20">
              &copy; {new Date().getFullYear()} Thomas Drillaud — Tous droits réservés
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/in/thomas-drillaud-2a6043187/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/20 hover:text-neon transition-colors text-xs font-space"
                data-cursor="pointer"
              >
                LinkedIn
              </a>
              <a
                href="mailto:thomasdrillaud66@gmail.com"
                className="text-white/20 hover:text-neon transition-colors text-xs font-space"
                data-cursor="pointer"
              >
                Email
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
