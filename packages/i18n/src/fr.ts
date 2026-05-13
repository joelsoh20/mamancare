export const fr = {
  common: {
    appName: 'Santé Maman & Bébé',
    loading: 'Chargement...',
    error: 'Une erreur est survenue',
    retry: 'Réessayer',
    back: 'Retour',
    search: 'Rechercher...',
    readMore: 'Lire la suite',
    minutes: 'min de lecture',
    week: 'Semaine',
    month: 'Mois',
    noResults: 'Aucun résultat trouvé',
  },
  tabs: {
    home: 'Accueil',
    modules: 'Modules',
    search: 'Recherche',
    favorites: 'Favoris',
  },
  home: {
    greeting: 'Bienvenue',
    subtitle: 'Votre guide complet de santé maternelle et infantile',
    featured: 'À la une',
    modules: 'Modules',
    quickAccess: 'Accès rapide',
  },
  modules: {
    fertilite: {
      title: 'Fertilité',
      description: 'Comprendre votre cycle et optimiser vos chances de grossesse',
    },
    grossesse: {
      title: 'Grossesse',
      description: 'Suivez votre grossesse semaine par semaine',
    },
    naissance: {
      title: 'Naissance',
      description: 'Préparez-vous à l\'accouchement et au post-partum',
    },
    nourrisson: {
      title: 'Nourrisson',
      description: 'Les premiers mois de vie de votre bébé (0–6 mois)',
    },
    nutrition: {
      title: 'Nutrition bébé',
      description: 'Diversification alimentaire et recettes (6–24 mois)',
    },
    sante: {
      title: 'Santé & Vaccins',
      description: 'Calendrier vaccinal et maladies courantes',
    },
  },
  article: {
    summary: 'Résumé',
    readingTime: 'Temps de lecture',
    relatedArticles: 'Articles connexes',
    gallery: 'Galerie',
  },
  week: {
    babySize: 'Taille du bébé',
    babyWeight: 'Poids du bébé',
    yourBody: 'Votre corps',
    babyDevelopment: 'Développement du bébé',
    advice: 'Conseils de la semaine',
    medicalCheckup: 'Consultation médicale',
  },
  vaccine: {
    title: 'Calendrier vaccinal',
    mandatory: 'Obligatoire',
    recommended: 'Recommandé',
    ageMonths: 'À {{age}} mois',
    doses: '{{n}} dose(s)',
    sideEffects: 'Effets secondaires possibles',
  },
  milestone: {
    title: 'Jalons de développement',
    motor: 'Motricité',
    language: 'Langage',
    social: 'Social',
    cognitive: 'Cognitif',
    alert: 'Consultez votre pédiatre si cette étape n\'est pas atteinte',
  },
  recipe: {
    title: 'Recette',
    ingredients: 'Ingrédients',
    steps: 'Préparation',
    prepTime: 'Temps de préparation',
    ageRange: 'Pour bébé de {{min}} à {{max}} mois',
    allergens: 'Allergènes',
  },
  search: {
    placeholder: 'Rechercher articles, recettes, vaccins...',
    recentSearches: 'Recherches récentes',
    results: '{{count}} résultat(s)',
  },
};

export type TranslationKeys = typeof fr;
