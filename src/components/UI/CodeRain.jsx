import { useMemo } from 'react'

const codeSnippets = [
  'Strategie de contenu — planification editoriale',
  'Analyse des KPIs — taux d\'engagement +45%',
  'Campagne TikTok — 500K vues en 48h',
  'Veille concurrentielle — tendances marche',
  'Brief creatif — identite visuelle',
  'Community management — reseaux sociaux',
  'Calendrier editorial — publication quotidienne',
  'Storytelling de marque — recit authentique',
  'Reporting mensuel — performances digitales',
  'Animation commerciale — point de vente',
  'Negociation partenariat — evenementiel B2B',
  'Production video — montage Premiere Pro',
  'Strategie d\'influence — nouvelles realites',
  'Gestion de crise — e-reputation',
  'Content marketing — engagement audience',
]

export default function CodeRain({ className = '' }) {
  const lines = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      text: codeSnippets[i % codeSnippets.length],
      x: Math.random() * 100,
      delay: Math.random() * 20,
      duration: 15 + Math.random() * 15,
      opacity: 0.03 + Math.random() * 0.04,
    }))
  }, [])

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {lines.map((line, i) => (
        <div
          key={i}
          className="absolute whitespace-nowrap font-space text-[10px] text-neon animate-code-rain"
          style={{
            left: `${line.x}%`,
            opacity: line.opacity,
            animationDuration: `${line.duration}s`,
            animationDelay: `${line.delay}s`,
          }}
        >
          {line.text}
        </div>
      ))}
    </div>
  )
}
