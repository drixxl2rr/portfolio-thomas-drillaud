// Base de connaissances de Thomas Drillaud
// Le chatbot cherche des mots-clés dans la question et retourne la meilleure réponse

const knowledge = {
  identity: {
    keywords: ['qui', 'thomas', 'drillaud', 'presente', 'toi', 'profil', 'portrait'],
    answer:
      "Je suis Thomas Drillaud, étudiant en communication digitale et marketing opérationnel. Actuellement en alternance chez Super U à Marans, et étudiant à Excelia La Rochelle (mon centre de formation), je suis à la recherche d'une alternance pour septembre 2026 en Master of Science Communication Digitale, Influence & Nouvelles Réalités.",
  },
  formation: {
    keywords: ['formation', 'etude', 'diplome', 'ecole', 'master', 'bts', 'excelia', 'isfac', 'universite'],
    answer:
      "Mon parcours de formation :\n- 2025-2026 : En recherche d'un Master of Science Communication Digitale, Influence & Nouvelles Réalités\n- 2023-2025 : Alternance Aras Propreté, centre de formation ISFAC La Rochelle (développement commercial & marketing)\n- Actuellement en alternance chez Super U, centre de formation Excelia La Rochelle (communication 360 et marketing opérationnel).",
  },
  experience: {
    keywords: ['experience', 'travail', 'alternance', 'emploi', 'poste', 'mission', 'stage', 'parcours', 'professionnel'],
    answer:
      "Mes expériences professionnelles :\n\n1. Super U, Marans / Excelia (2025-aujourd'hui) : Chargé de Communication 360 & Marketing Opérationnel — animation réseaux sociaux, création de contenus TikTok/Instagram, pilotage des animations commerciales, affichage dynamique, suivi KPIs.\n\n2. Aras Propreté / ISFAC (2023-2025) : Chargé de Développement Commercial & Marketing — communication digitale, appels d'offres publics, événementiel B2B, relation client.\n\n3. Carrefour City, La Rochelle (2022-2023) : Employé polyvalent — gestion de caisse, relation client, travail en autonomie.\n\n4. Animateur BAFA, La Rochelle (2020-2021) : Animation d'activités ludiques, dynamique de groupe.\n\n5. Bénévole CROSS pour IME, Fontenay-le-Comte (2017-2018) : Organisation d'un Cross pour personnes en situation de handicap.",
  },
  superu: {
    keywords: ['super u', 'marans', 'actuel', 'aujourd'],
    answer:
      "Chez Super U à Marans (depuis septembre 2025), Thomas est Chargé de Communication 360 & Marketing Opérationnel, en parallèle de sa formation à Excelia (son centre de formation). Ses missions : animation des réseaux sociaux (Facebook, Instagram, TikTok), création de contenus interactifs et vidéos humoristiques, pilotage des animations commerciales, théâtralisation du point de vente, programmation de l'affichage dynamique, et suivi des KPIs.",
  },
  aras: {
    keywords: ['aras', 'proprete', 'isfac', 'commercial'],
    answer:
      "Chez Aras Propreté à Saintes (2023-2025), en alternance avec ISFAC La Rochelle, j'étais Chargé de Développement Commercial & Marketing. Mes missions : gestion de la visibilité sur les réseaux sociaux, veille et analyse des cahiers des charges pour les appels d'offres publics, rédaction stratégique des dossiers, organisation d'événements B2B, et suivi clientèle.",
  },
  competences: {
    keywords: ['competence', 'skill', 'savoir', 'capacite', 'qualite', 'fort', 'atout'],
    answer:
      "Mes compétences clés :\n\n Hard Skills : Social Media & Content Strategy, Marketing Opérationnel, Production Vidéo & Montage, Communication 360, Événementiel B2B, Analyse KPIs & Reporting.\n\n Soft Skills : Créativité, Curiosité, Esprit d'initiative, Adaptabilité, Expression écrite & orale, Sens de l'organisation, Travail en autonomie.",
  },
  social_media: {
    keywords: ['social', 'media', 'reseaux', 'sociaux', 'instagram', 'facebook', 'tiktok', 'contenu', 'community'],
    answer:
      "Je maîtrise la gestion des réseaux sociaux : Facebook, Instagram, TikTok, LinkedIn et Meta Business Suite. Je crée des contenus interactifs (interviews, vidéos humoristiques, Reels) pour engager et rajeunir les audiences. Je suis aussi à l'aise avec le suivi des KPIs et le reporting des performances digitales.",
  },
  video: {
    keywords: ['video', 'montage', 'clip', 'audiovisuel', 'capcut', 'premiere', 'realisation', 'film'],
    answer:
      "En production vidéo, je maîtrise CapCut et Premiere Pro. Je crée des contenus vidéo pour les réseaux sociaux (TikTok, Reels, Stories) ainsi que des mini-clips et visualiseurs. Je m'occupe de la scénarisation et du montage complet. C'est aussi une de mes passions personnelles.",
  },
  outils: {
    keywords: ['outil', 'logiciel', 'maitrise', 'canva', 'office', 'wordpress', 'adobe', 'prestashop', 'excel', 'powerpoint', 'informatique'],
    answer:
      "Outils que je maîtrise : Canva, CapCut, Office 365, Excel, PowerPoint, WordPress, Premiere Pro, Instagram, Facebook, LinkedIn, Meta Business Suite.\n\nEn cours d'apprentissage : Prestashop, Photoshop. Les autres outils de la Suite Adobe (Illustrator, After Effects, InDesign) sont également en cours d'apprentissage.",
  },
  langue: {
    keywords: ['langue', 'anglais', 'espagnol', 'english', 'spanish', 'parle'],
    answer:
      "Mes langues :\n- Français : langue maternelle (5/5)\n- Anglais : niveau intermédiaire (3/5)\n- Espagnol : niveau débutant (2/5)",
  },
  alternance: {
    keywords: ['alternance', 'recherche', 'disponible', 'septembre', '2026', 'recrute', 'embauche', 'poste'],
    answer:
      "Je suis activement à la recherche d'une alternance pour septembre 2026 en Master of Science Communication Digitale, Influence & Nouvelles Réalités. Je suis motivé, opérationnel et prêt à m'investir dans une entreprise qui me permettra de développer mes compétences en stratégie d'influence et communication innovante. N'hésitez pas à me contacter !",
  },
  contact: {
    keywords: ['contact', 'joindre', 'email', 'mail', 'telephone', 'appeler', 'numero', 'linkedin'],
    answer:
      "Vous pouvez contacter Thomas par :\n- Email : thomasdrillaud66@gmail.com\n- Téléphone : 06 73 55 85 11\n- LinkedIn : linkedin.com/in/thomas-drillaud-2a6043187\n\nIl est basé entre Paris et La Rochelle, et disponible pour échanger à tout moment !",
  },
  voyage: {
    keywords: ['voyage', 'pays', 'colombie', 'guatemala', 'honduras', 'salvador', 'espagne', 'italie', 'latin'],
    answer:
      "J'ai eu la chance de voyager en Amérique latine et en Europe : Colombie, Guatemala, Honduras, Salvador, Espagne et Italie. Ces expériences m'ont apporté une grande ouverture d'esprit et une capacité d'adaptation que j'applique au quotidien dans mon travail.",
  },
  passion: {
    keywords: ['passion', 'hobby', 'loisir', 'interet', 'temps libre', 'aime'],
    answer:
      "Mes passions :\n- Voyages : Colombie, Guatemala, Honduras, Salvador, Espagne, Italie\n- Sports : Football, Course à pied, Musculation\n- Audiovisuel : Création de mini-clips et visualiseurs pour les réseaux\n- Photo & Vidéo : Pratique professionnelle et projets personnels\n- Musique : Écoute de tout — rap, reggaeton, soul, jazz...",
  },
  sport: {
    keywords: ['sport', 'football', 'foot', 'course', 'running', 'musculation', 'gym'],
    answer:
      "Je suis sportif et je pratique régulièrement le football, la course à pied et la musculation. Le sport m'apporte discipline, esprit d'équipe et persévérance — des qualités que j'applique aussi dans mon travail.",
  },
  marketing: {
    keywords: ['marketing', 'operationnel', 'commercial', 'vente', 'animation', 'plv'],
    answer:
      "En marketing opérationnel, j'ai piloté des animations commerciales, géré la théâtralisation de points de vente (décors, PLV), programmé l'affichage dynamique, et organisé des événements B2B. J'ai également de l'expérience en appels d'offres publics et en relation client.",
  },
  evenementiel: {
    keywords: ['evenement', 'event', 'b2b', 'organis'],
    answer:
      "J'ai organisé des événements B2B chez Aras Propreté pour les partenaires et clients, et j'ai également été bénévole dans l'organisation d'un Cross pour personnes en situation de handicap à Fontenay-le-Comte. L'événementiel est un domaine où j'aime allier logistique et créativité.",
  },
  bafa: {
    keywords: ['bafa', 'animateur', 'enfant', 'animation', 'centre', 'loisir'],
    answer:
      "J'ai obtenu mon BAFA et travaillé comme animateur en centres de loisirs à La Rochelle (2020-2021). J'animais des activités ludiques auprès d'enfants, en collaboration avec les parents et l'équipe, en gérant la dynamique de groupe.",
  },
  motivation: {
    keywords: ['motiv', 'pourquoi', 'objectif', 'ambition', 'projet', 'avenir', 'futur', 'envie'],
    answer:
      "Mon objectif est de devenir un expert en stratégie d'influence et communication digitale à l'ère des nouvelles technologies. Je souhaite maîtriser les leviers de l'IA générative, des réalités immersives et du marketing innovant pour créer des campagnes impactantes. Je suis motivé par l'idée de repousser les frontières de la communication traditionnelle.",
  },
  localisation: {
    keywords: ['ou', 'localisation', 'ville', 'paris', 'rochelle', 'habite', 'base', 'mobile'],
    answer:
      "Thomas est basé entre Paris et La Rochelle. Son parcours s'est construit à La Rochelle (Excelia, ISFAC, Super U Marans) et il est mobile sur toute la France pour une alternance.",
  },
  personnalite: {
    keywords: ['personnalite', 'travail', 'comment', 'collegue', 'equipe', 'attitude', 'caractere', 'genre', 'personne', 'humain'],
    answer:
      "Thomas est quelqu'un de profondément passionné par son métier. Ce qui le caractérise au quotidien, c'est sa curiosité : il adore apprendre de nouvelles choses, ce qui le rend plus dynamique et plus compétent chaque jour. Il est aussi à l'aise en équipe, où il aime collaborer et échanger, qu'en autonomie, où il sait prendre des initiatives et avancer seul sur ses projets. C'est une personne investie, positive et toujours prête à relever de nouveaux défis.",
  },
}

export function findAnswer(question) {
  const q = question.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

  let bestMatch = null
  let bestScore = 0

  for (const [key, entry] of Object.entries(knowledge)) {
    let score = 0
    for (const keyword of entry.keywords) {
      const normalizedKeyword = keyword.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      if (q.includes(normalizedKeyword)) {
        score += normalizedKeyword.length // Longer keyword matches score higher
      }
    }
    if (score > bestScore) {
      bestScore = score
      bestMatch = entry
    }
  }

  if (bestMatch && bestScore >= 3) {
    return bestMatch.answer
  }

  return "Je n'ai pas de réponse précise à cette question. Vous pouvez me poser des questions sur le parcours de Thomas, ses compétences, ses expériences, ses outils, ses passions ou comment le contacter. N'hésitez pas à reformuler !"
}

export const suggestions = [
  'Qui est Thomas ?',
  'Quelles sont ses compétences ?',
  'Quelles expériences a-t-il ?',
  'Quels outils maîtrise-t-il ?',
  'Est-il disponible pour une alternance ?',
  'Comment le contacter ?',
]
