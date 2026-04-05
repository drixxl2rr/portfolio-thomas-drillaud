import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, Gift, X, ChevronRight, Mail, FileText, Zap, Shield, Eye, Radio, Keyboard, Send } from 'lucide-react'

// ===== SCENARIO DATA =====
const crisisSteps = [
  {
    id: 1,
    title: 'ALERTE — BUZZ NÉGATIF',
    context:
      "Une vidéo d'un client mécontent dans votre magasin devient virale sur TikTok. En 3 heures, elle cumule 500 000 vues. Les commentaires s'enflamment, des influenceurs locaux partagent la vidéo et le hashtag #BoycottVotreMarque commence à circuler. Votre directeur vous appelle : il faut réagir maintenant.",
    question: 'Quelle est votre stratégie de communication ?',
    options: [
      {
        label: 'Ne rien faire et attendre que ca passe',
        icon: Eye,
        xp: 10,
        feedback:
          "Approche risquée... Sur les réseaux sociaux, le silence est souvent interprété comme de la culpabilité. Thomas, lui, sait que chaque heure de silence amplifie la crise. Il préfère agir vite avec un message adapté au bon canal.",
        quality: 'bad',
      },
      {
        label: 'Publier un communiqué officiel sur le site',
        icon: FileText,
        xp: 10,
        feedback:
          "C'est un réflexe classique, mais le problème est sur TikTok — pas sur votre site. Personne n'ira lire un communiqué PDF. Thomas sait qu'il faut répondre là où se trouve l'audience, avec le bon format et le bon ton.",
        quality: 'mid',
      },
      {
        label: 'Vidéo de réponse empathique + prise de contact directe',
        icon: Zap,
        xp: 50,
        feedback:
          "C'est exactement la méthode Thomas ! Tourner rapidement une vidéo authentique où le directeur reconnaît le problème avec empathie, contacter le client en privé pour résoudre la situation, et publier la réponse sur TikTok directement. Répondre au viral par l'humain. Thomas maîtrise ce réflexe : choisir le bon canal, le bon ton et le bon timing.",
        quality: 'perfect',
      },
    ],
  },
  {
    id: 2,
    title: 'PHASE 2 — RÉTABLIR LA CONFIANCE',
    context:
      "La vidéo de réponse a calmé le buzz, mais votre image est fragilisée. Les avis Google chutent, les clients habituels hésitent, et deux partenaires locaux demandent des garanties. Il faut reconstruire la confiance sur le long terme, pas juste éteindre l'incendie.",
    question: 'Quelle stratégie de reconquête ?',
    options: [
      {
        label: 'Envoyer un email de promotion aux clients',
        icon: Mail,
        xp: 10,
        feedback:
          "Un code promo après une crise ? Ça donne l'impression d'acheter le silence. Les clients veulent de la sincérité, pas une remise de 10%. Thomas le sait : la confiance ne s'achète pas, elle se reconstruit avec de la transparence.",
        quality: 'bad',
      },
      {
        label: 'Campagne de communication classique',
        icon: Radio,
        xp: 10,
        feedback:
          "C'est correct, mais ça reste du sens unique. En 2026, les consommateurs veulent du dialogue, pas du discours. Thomas a le réflexe d'aller plus loin : impliquer la communauté plutôt que lui parler.",
        quality: 'mid',
      },
      {
        label: 'Stratégie de contenus transparents + implication communauté',
        icon: Shield,
        xp: 50,
        feedback:
          "La méthode Thomas ! Lancer une série de contenus montrant les coulisses du magasin (stories, lives), inviter des clients à donner leur avis en vidéo, et créer un rendez-vous hebdomadaire sur les réseaux pour échanger en direct. Transformer la crise en opportunité de proximité. C'est cette capacité à penser stratégie de contenu et relation communautaire que Thomas développe au quotidien.",
        quality: 'perfect',
      },
    ],
  },
]

// ===== TYPEWRITER HOOK =====
function useTypewriter(text, speed = 30, start = false) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!start) { setDisplayed(''); setDone(false); return }
    setDisplayed('')
    setDone(false)
    let i = 0
    const interval = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) {
        clearInterval(interval)
        setDone(true)
      }
    }, speed)
    return () => clearInterval(interval)
  }, [text, speed, start])

  return { displayed, done }
}

// ===== XP BAR =====
function XPBar({ xp }) {
  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex justify-between mb-1.5">
        <span className="font-michroma text-[9px] tracking-widest text-red-400/70 uppercase">
          Niveau d'Expertise Stratégique
        </span>
        <span className="font-mono text-xs text-red-400">
          {xp}/100 XP
        </span>
      </div>
      <div className="h-2.5 bg-white/5 rounded-full overflow-hidden border border-red-500/20">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: xp >= 100
              ? 'linear-gradient(90deg, #00f0ff, #a855f7)'
              : 'linear-gradient(90deg, #ef4444, #f97316)',
          }}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(xp, 100)}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  )
}

// ===== FEEDBACK DISPLAY =====
function FeedbackPanel({ feedback, quality, onNext, isLast }) {
  const { displayed, done } = useTypewriter(feedback, 20, true)

  const qualityColors = {
    bad: 'border-white/10 bg-white/[0.02]',
    mid: 'border-white/10 bg-white/[0.02]',
    perfect: 'border-green-400/30 bg-green-400/5',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl border p-5 mt-4 ${qualityColors[quality]}`}
    >
      {quality === 'perfect' && (
        <span className="font-michroma text-[9px] tracking-widest text-green-400">
          BONNE APPROCHE
        </span>
      )}
      <p className="font-space text-sm text-white/80 leading-relaxed mt-2 min-h-[80px]">
        {displayed}
        {!done && <span className="inline-block w-2 h-4 bg-red-400/60 ml-0.5 animate-pulse" />}
      </p>
      {done && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={onNext}
          className="mt-4 flex items-center gap-2 px-5 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all font-space text-sm"
          data-cursor="pointer"
        >
          {isLast ? 'Phase 3 — À vous de jouer !' : 'Étape suivante'}
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      )}
    </motion.div>
  )
}

// ===== PHASE 3 - TYPING CHALLENGE =====
const positiveKeywords = [
  'transparence', 'transparent', 'honnet', 'sincer', 'authenti',
  'video', 'direct', 'live', 'story', 'stories',
  'excuse', 'desole', 'pardon', 'reconn',
  'communaute', 'audience', 'client', 'ecoute',
  'social', 'tiktok', 'instagram', 'reseaux',
  'empathi', 'humain', 'proxim', 'confiance',
  'equipe', 'collabor', 'ensemble',
  'rapide', 'react', 'vite', 'immediat',
  'solution', 'resolv', 'repondre', 'action',
  'contenu', 'message', 'communiqu',
]

function TypingChallenge({ onComplete, currentXp }) {
  const [userText, setUserText] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [feedbackDone, setFeedbackDone] = useState(false)
  const inputRef = useRef(null)
  const { displayed: feedbackText, done: typeDone } = useTypewriter(feedback, 20, submitted)

  useEffect(() => {
    if (typeDone && submitted) setFeedbackDone(true)
  }, [typeDone, submitted])

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus()
  }, [])

  const handleSubmit = () => {
    if (userText.trim().length < 10) return

    const normalized = userText.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    let matches = 0
    const found = []

    for (const kw of positiveKeywords) {
      if (normalized.includes(kw)) {
        matches++
        found.push(kw)
      }
    }

    let earnedXp = 0
    let fb = ''

    if (matches >= 5) {
      earnedXp = Math.min(100 - currentXp, 50)
      fb = "Excellent reflexe de communicant ! Vous avez identifie les bons leviers : transparence, proximite, reactivite sur les reseaux. C'est exactement cette vision strategique que Thomas applique au quotidien — savoir reagir vite, avec le bon ton, sur le bon canal. Un vrai reflexe de professionnel de la communication."
    } else if (matches >= 3) {
      earnedXp = Math.min(100 - currentXp, 30)
      fb = "Bonne approche ! Vous avez touche quelques points cles. Thomas aurait aussi pense a utiliser la video pour humaniser la reponse, a impliquer la communaute et a agir rapidement sur les bons canaux. C'est cette capacite a penser strategie globale qui fait sa force en communication."
    } else {
      earnedXp = Math.min(100 - currentXp, 20)
      fb = "Merci pour votre reponse ! En communication de crise, les cles sont : la transparence, la reactivite, le choix du bon canal (la ou se trouve l'audience), et l'empathie. Thomas a developpe ces reflexes au fil de ses experiences en communication 360 et social media."
    }

    setScore(earnedXp)
    setSubmitted(true)
    setFeedback(fb)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <span className="px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 font-michroma text-[9px] tracking-widest text-red-400">
          ÉTAPE 3/3 — VOTRE TOUR
        </span>
        <Keyboard className="w-4 h-4 text-red-400/50" />
      </div>

      <h3 className="font-syne text-xl md:text-2xl font-bold text-red-400 mb-4">
        PHASE 3 — À VOUS DE JOUER
      </h3>

      <div className="glass rounded-xl p-5 mb-6 border border-red-500/10">
        <p className="font-space text-sm text-white/70 leading-relaxed">
          Situation : Un de vos produits phare est en rupture de stock depuis une semaine.
          Les clients se plaignent en masse sur Instagram et Google. Un influenceur local
          avec 50 000 abonnés vient de publier un post negatif.
          <br /><br />
          <span className="text-red-400 font-semibold">Redigez en quelques lignes votre plan d'action communication.</span>
          {' '}Quels canaux ? Quel ton ? Quelles actions concrétes ?
        </p>
      </div>

      {!submitted ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <textarea
            ref={inputRef}
            value={userText}
            onChange={(e) => setUserText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tapez votre stratégie de communication ici..."
            rows={5}
            className="w-full bg-white/[0.03] border border-glass-border rounded-xl px-5 py-4 text-sm font-space text-white placeholder:text-white/20 focus:outline-none focus:border-red-500/30 transition-colors resize-none"
            style={{ cursor: 'text' }}
          />
          <div className="flex items-center justify-between mt-3">
            <span className="font-mono text-[10px] text-white/20">
              {userText.length > 0 ? `${userText.length} caractères` : 'Appuyez sur Entrée pour valider'}
            </span>
            <button
              onClick={handleSubmit}
              disabled={userText.trim().length < 10}
              className="flex items-center gap-2 px-5 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all font-space text-sm disabled:opacity-30"
              data-cursor="pointer"
            >
              Valider
              <Send className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* User's answer recap */}
          <div className="glass rounded-xl p-4 mb-4 border border-white/5">
            <span className="font-michroma text-[9px] text-white/30 tracking-widest">VOTRE RÉPONSE</span>
            <p className="font-space text-xs text-white/50 mt-2 leading-relaxed">{userText}</p>
          </div>

          {/* Score */}
          <div className="rounded-xl border border-green-400/30 bg-green-400/5 p-5">
            {score >= 30 && (
              <span className="font-michroma text-[9px] tracking-widest text-green-400">
                BONNE APPROCHE
              </span>
            )}
            <p className="font-space text-sm text-white/80 leading-relaxed mt-2 min-h-[80px]">
              {feedbackText}
              {!feedbackDone && <span className="inline-block w-2 h-4 bg-green-400/60 ml-0.5 animate-pulse" />}
            </p>
            <div className="flex items-center gap-2 mt-3">
              <span className="font-mono text-xs text-green-400">+{score} XP</span>
            </div>
            {feedbackDone && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => onComplete(score)}
                className="mt-4 flex items-center gap-2 px-5 py-2 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 hover:bg-green-500/20 transition-all font-space text-sm"
                data-cursor="pointer"
              >
                Voir le résultat final
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

// ===== GIFT BOX =====
function GiftReward({ onClose }) {
  const [opened, setOpened] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center py-8"
    >
      {!opened ? (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 10, stiffness: 100 }}
          className="text-center"
        >
          <p className="font-michroma text-[10px] tracking-widest text-green-400 mb-6 uppercase">
            100/100 XP — Mission accomplie
          </p>
          <button
            onClick={() => setOpened(true)}
            className="gift-bounce inline-block"
            data-cursor="pointer"
          >
            <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-neon/20 to-neon-purple/20 border-2 border-neon/40 flex items-center justify-center relative">
              <Gift className="w-14 h-14 text-neon" />
              <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 flex items-center justify-center">
                <span className="text-white text-[10px] font-bold">!</span>
              </div>
            </div>
          </button>
          <p className="font-space text-xs text-white/40 mt-4">
            Cliquez pour ouvrir votre récompense
          </p>
        </motion.div>
      ) : (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 12 }}
          className="text-center max-w-lg mx-auto"
        >
          {/* Confetti effect - simple CSS */}
          <div className="relative mb-6">
            <div className="text-5xl mb-2">🎉</div>
          </div>

          <h3 className="font-syne text-2xl md:text-3xl font-bold text-white mb-4">
            Félicitations !
          </h3>

          <p className="font-space text-sm text-white/70 leading-relaxed mb-2">
            Vous avez debloqu&eacute; le profil de <span className="text-neon font-semibold">Thomas Drillaud</span>.
          </p>

          <div className="glass rounded-xl p-5 my-6 text-left border border-neon/20">
            <p className="font-space text-sm text-white/80 leading-relaxed mb-3">
              <span className="text-neon">Récompense gagnée :</span> Le droit de recruter un futur expert
              en Influence & Nouvelles Réalités.
            </p>
            <p className="font-space text-sm text-white/80 leading-relaxed mb-3">
              <span className="text-neon-purple">Bonus :</span> Thomas est actuellement disponible pour
              une alternance a partir de septembre 2026 !
            </p>
            <p className="font-space text-xs text-white/40 italic">
              Code promo debloqu&eacute; : -100% sur son enthousiasme (offre permanente).
            </p>
          </div>

          <p className="font-space text-xs text-white/40 mb-6 italic">
            Thomas a la vision et l'instinct stratégique — son Master va transformer
            cette passion en expertise technique de pointe.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                onClose()
                setTimeout(() => {
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                }, 300)
              }}
              className="px-6 py-3 rounded-xl bg-neon/10 border border-neon/30 text-neon font-space text-sm hover:bg-neon/20 transition-all"
              data-cursor="pointer"
            >
              Me contacter
            </a>
            <a
              href="https://www.linkedin.com/in/thomas-drillaud-2a6043187/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-neon-purple/10 border border-neon-purple/30 text-neon-purple font-space text-sm hover:bg-neon-purple/20 transition-all"
              data-cursor="pointer"
            >
              Voir son LinkedIn
            </a>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

// ===== MAIN COMPONENT =====
export default function CrisisMode() {
  const [isActive, setIsActive] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [xp, setXp] = useState(0)
  const [phase, setPhase] = useState('intro') // intro, question, feedback, typing, reward
  const [selectedOption, setSelectedOption] = useState(null)
  const [shaking, setShaking] = useState(false)
  const [flashing, setFlashing] = useState(false)
  const containerRef = useRef(null)

  const step = crisisSteps[currentStep]

  // Context typewriter
  const { displayed: contextText, done: contextDone } = useTypewriter(
    phase === 'question' && step ? step.context : '',
    18,
    phase === 'question'
  )

  const startCrisis = useCallback(() => {
    setIsActive(true)
    setShaking(true)
    setFlashing(true)
    setXp(0)
    setCurrentStep(0)
    setPhase('intro')
    setSelectedOption(null)

    setTimeout(() => setShaking(false), 800)
    setTimeout(() => setFlashing(false), 1500)
    setTimeout(() => setPhase('question'), 2000)
  }, [])

  const handleChoice = (option) => {
    setSelectedOption(option)
    setXp((prev) => Math.min(prev + option.xp, 100))
    setPhase('feedback')
  }

  const handleNext = () => {
    if (currentStep < crisisSteps.length - 1) {
      setCurrentStep((prev) => prev + 1)
      setPhase('question')
      setSelectedOption(null)
    } else {
      setPhase('typing')
    }
  }

  const handleTypingComplete = (earnedXp) => {
    setXp((prev) => Math.min(prev + earnedXp, 100))
    setPhase('reward')
  }

  const closeCrisis = () => {
    setIsActive(false)
    setPhase('intro')
    setCurrentStep(0)
    setXp(0)
    setSelectedOption(null)
  }

  return (
    <>
      {/* Trigger button in navbar area */}
      <motion.button
        onClick={startCrisis}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 3, duration: 0.8 }}
        className="fixed top-5 right-20 md:right-24 z-50 px-4 py-2 glass rounded-full text-[10px] md:text-xs font-michroma tracking-wider text-red-400/80 hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/30 border border-transparent transition-all flex items-center gap-2"
        data-cursor="pointer"
      >
        <span>🚨</span>
        <span className="hidden sm:inline">Lancer la simulation</span>
        <span className="sm:hidden">Simulation</span>
      </motion.button>

      {/* Crisis overlay */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            ref={containerRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed inset-0 z-[150] overflow-y-auto ${shaking ? 'crisis-shake' : ''} ${flashing ? 'crisis-flash' : ''}`}
            style={{
              background: 'linear-gradient(180deg, #0a0808 0%, #100a0a 50%, #0a0a0f 100%)',
            }}
          >
            {/* Scanlines effect */}
            <div
              className="fixed inset-0 pointer-events-none z-[151] opacity-[0.03]"
              style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,0,0,0.1) 2px, rgba(255,0,0,0.1) 4px)',
              }}
            />

            {/* Red border glow */}
            <div className="fixed inset-0 pointer-events-none z-[151] border-2 border-red-500/20 rounded-none" />

            {/* Top bar */}
            <div className="sticky top-0 z-[152] bg-black/80 backdrop-blur-xl border-b border-red-500/20 px-6 py-4">
              <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-500 animate-pulse" />
                  <span className="font-michroma text-[10px] tracking-widest text-red-400 uppercase">
                    Mode Crise — Simulation
                  </span>
                </div>
                <button
                  onClick={closeCrisis}
                  className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all"
                  data-cursor="pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="max-w-2xl mx-auto mt-3">
                <XPBar xp={xp} />
              </div>
            </div>

            {/* Content */}
            <div className="relative z-[152] max-w-2xl mx-auto px-6 py-8">

              {/* Intro flash */}
              {phase === 'intro' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20"
                >
                  <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-6 animate-pulse" />
                  <h2 className="font-syne text-3xl md:text-4xl font-bold text-red-400 mb-4">
                    ALERTE CRISE
                  </h2>
                  <p className="font-space text-sm text-white/40">
                    Initialisation du protocole de crise...
                  </p>
                </motion.div>
              )}

              {/* Question phase */}
              {phase === 'question' && step && (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  {/* Step indicator */}
                  <div className="flex items-center gap-3 mb-6">
                    <span className="px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 font-michroma text-[9px] tracking-widest text-red-400">
                      ÉTAPE {step.id}/2
                    </span>
                  </div>

                  {/* Crisis title */}
                  <h3 className="font-syne text-xl md:text-2xl font-bold text-red-400 mb-4">
                    {step.title}
                  </h3>

                  {/* Context - typewriter */}
                  <div className="glass rounded-xl p-5 mb-6 border border-red-500/10">
                    <p className="font-space text-sm text-white/70 leading-relaxed">
                      {contextText}
                      {!contextDone && <span className="inline-block w-2 h-4 bg-red-400/60 ml-0.5 animate-pulse" />}
                    </p>
                  </div>

                  {/* Question */}
                  {contextDone && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <p className="font-syne text-base font-semibold text-white/80 mb-4">
                        {step.question}
                      </p>

                      {/* Options */}
                      <div className="space-y-3">
                        {step.options.map((option, i) => {
                          const Icon = option.icon
                          return (
                            <motion.button
                              key={i}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.1 * i }}
                              onClick={() => handleChoice(option)}
                              className="w-full text-left glass rounded-xl p-4 border border-white/5 hover:border-red-500/30 hover:bg-red-500/5 transition-all group flex items-center gap-4"
                              data-cursor="pointer"
                            >
                              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-red-500/10 transition-colors flex-shrink-0">
                                <Icon className="w-5 h-5 text-white/40 group-hover:text-red-400 transition-colors" />
                              </div>
                              <div>
                                <span className="font-space text-sm text-white/70 group-hover:text-white transition-colors">
                                  {option.label}
                                </span>
                                <span className="block font-mono text-[10px] text-white/20 mt-0.5">
                                  +{option.xp} XP
                                </span>
                              </div>
                              <ChevronRight className="w-4 h-4 text-white/10 group-hover:text-red-400/50 ml-auto transition-colors" />
                            </motion.button>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* Feedback phase */}
              {phase === 'feedback' && selectedOption && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 font-michroma text-[9px] tracking-widest text-red-400">
                      ÉTAPE {step.id}/2 — ANALYSE
                    </span>
                  </div>

                  <h3 className="font-syne text-lg font-bold text-white/60 mb-2">
                    Votre choix : {selectedOption.label}
                  </h3>

                  <FeedbackPanel
                    feedback={selectedOption.feedback}
                    quality={selectedOption.quality}
                    onNext={handleNext}
                    isLast={currentStep >= crisisSteps.length - 1}
                  />
                </motion.div>
              )}

              {/* Typing challenge phase */}
              {phase === 'typing' && (
                <TypingChallenge onComplete={handleTypingComplete} currentXp={xp} />
              )}

              {/* Reward phase */}
              {phase === 'reward' && (
                <GiftReward onClose={closeCrisis} />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
