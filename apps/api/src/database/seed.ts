import { sequelize } from './connection';
import {
  Category, CategoryTranslation,
  Module, ModuleTranslation,
  Article, ArticleTranslation,
  Vaccine, VaccineTranslation,
  BabyMilestone, MilestoneTranslation,
  NutritionRecipe, RecipeTranslation,
  Tag, TagTranslation,
  setupAssociations
} from '../models';

const seed = async () => {
  await sequelize.authenticate();
  setupAssociations();

  console.log('🌱  Démarrage du seeding...');

  // ─── Catégories ──────────────────────────────────────────
  const categories = await Category.bulkCreate([
    { slug: 'fertilite',  iconUrl: 'https://res.cloudinary.com/smi/image/upload/v1/icons/fertilite.png',  sortOrder: 1 },
    { slug: 'grossesse',  iconUrl: 'https://res.cloudinary.com/smi/image/upload/v1/icons/grossesse.png',  sortOrder: 2 },
    { slug: 'naissance',  iconUrl: 'https://res.cloudinary.com/smi/image/upload/v1/icons/naissance.png',  sortOrder: 3 },
    { slug: 'nourrisson', iconUrl: 'https://res.cloudinary.com/smi/image/upload/v1/icons/nourrisson.png', sortOrder: 4 },
    { slug: 'nutrition',  iconUrl: 'https://res.cloudinary.com/smi/image/upload/v1/icons/nutrition.png',  sortOrder: 5 },
    { slug: 'sante',      iconUrl: 'https://res.cloudinary.com/smi/image/upload/v1/icons/sante.png',      sortOrder: 6 },
  ]);

  const catMap: Record<string, number> = {};
  categories.forEach(c => { catMap[c.slug] = c.id; });

  await CategoryTranslation.bulkCreate([
    { categoryId: catMap['fertilite'],  locale: 'fr', title: 'Fertilité',        description: 'Comprendre votre cycle et optimiser vos chances de grossesse' },
    { categoryId: catMap['fertilite'],  locale: 'en', title: 'Fertility',        description: 'Understand your cycle and optimize your chances of pregnancy' },
    { categoryId: catMap['grossesse'],  locale: 'fr', title: 'Grossesse',        description: 'Suivez votre grossesse semaine par semaine' },
    { categoryId: catMap['grossesse'],  locale: 'en', title: 'Pregnancy',        description: 'Follow your pregnancy week by week' },
    { categoryId: catMap['naissance'],  locale: 'fr', title: 'Naissance',        description: 'Préparez-vous à l\'accouchement et au post-partum' },
    { categoryId: catMap['naissance'],  locale: 'en', title: 'Birth',            description: 'Prepare for childbirth and the postpartum period' },
    { categoryId: catMap['nourrisson'], locale: 'fr', title: 'Nourrisson',       description: 'Les premiers mois de votre bébé (0–6 mois)' },
    { categoryId: catMap['nourrisson'], locale: 'en', title: 'Newborn',          description: 'Your baby\'s first months of life (0–6 months)' },
    { categoryId: catMap['nutrition'],  locale: 'fr', title: 'Nutrition bébé',   description: 'Diversification alimentaire et recettes (6–24 mois)' },
    { categoryId: catMap['nutrition'],  locale: 'en', title: 'Baby Nutrition',   description: 'Food diversification and recipes (6–24 months)' },
    { categoryId: catMap['sante'],      locale: 'fr', title: 'Santé & Vaccins',  description: 'Calendrier vaccinal et maladies courantes' },
    { categoryId: catMap['sante'],      locale: 'en', title: 'Health & Vaccines',description: 'Vaccine schedule and common illnesses' },
  ]);
  console.log('✅  Catégories seedées');

  // ─── Modules ─────────────────────────────────────────────
  const modules = await Module.bulkCreate([
    { categoryId: catMap['fertilite'],  slug: 'cycle-menstruel',       coverImageUrl: 'https://res.cloudinary.com/smi/image/upload/v1/modules/cycle.jpg',    sortOrder: 1 },
    { categoryId: catMap['fertilite'],  slug: 'methodes-conception',   coverImageUrl: 'https://res.cloudinary.com/smi/image/upload/v1/modules/conception.jpg', sortOrder: 2 },
    { categoryId: catMap['grossesse'],  slug: 'premier-trimestre',     coverImageUrl: 'https://res.cloudinary.com/smi/image/upload/v1/modules/t1.jpg',         sortOrder: 1 },
    { categoryId: catMap['grossesse'],  slug: 'deuxieme-trimestre',    coverImageUrl: 'https://res.cloudinary.com/smi/image/upload/v1/modules/t2.jpg',         sortOrder: 2 },
    { categoryId: catMap['grossesse'],  slug: 'troisieme-trimestre',   coverImageUrl: 'https://res.cloudinary.com/smi/image/upload/v1/modules/t3.jpg',         sortOrder: 3 },
    { categoryId: catMap['naissance'],  slug: 'accouchement',          coverImageUrl: 'https://res.cloudinary.com/smi/image/upload/v1/modules/accouchement.jpg',sortOrder: 1 },
    { categoryId: catMap['naissance'],  slug: 'post-partum',           coverImageUrl: 'https://res.cloudinary.com/smi/image/upload/v1/modules/postpartum.jpg', sortOrder: 2 },
    { categoryId: catMap['nourrisson'], slug: 'allaitement',           coverImageUrl: 'https://res.cloudinary.com/smi/image/upload/v1/modules/allaitement.jpg',sortOrder: 1 },
    { categoryId: catMap['nourrisson'], slug: 'developpement-0-6',     coverImageUrl: 'https://res.cloudinary.com/smi/image/upload/v1/modules/dev06.jpg',      sortOrder: 2 },
    { categoryId: catMap['nutrition'],  slug: 'introduction-aliments', coverImageUrl: 'https://res.cloudinary.com/smi/image/upload/v1/modules/intro.jpg',      sortOrder: 1 },
    { categoryId: catMap['nutrition'],  slug: 'recettes-bebe',         coverImageUrl: 'https://res.cloudinary.com/smi/image/upload/v1/modules/recettes.jpg',   sortOrder: 2 },
    { categoryId: catMap['sante'],      slug: 'calendrier-vaccinal',   coverImageUrl: 'https://res.cloudinary.com/smi/image/upload/v1/modules/vaccins.jpg',    sortOrder: 1 },
    { categoryId: catMap['sante'],      slug: 'maladies-courantes',    coverImageUrl: 'https://res.cloudinary.com/smi/image/upload/v1/modules/maladies.jpg',   sortOrder: 2 },
  ]);

  const modMap: Record<string, number> = {};
  modules.forEach(m => { modMap[m.slug] = m.id; });

  const modTranslations = [
    { slug: 'cycle-menstruel',       fr: ['Le cycle menstruel', 'Comprendre les phases de votre cycle pour mieux connaître votre corps'],
                                     en: ['The menstrual cycle', 'Understanding the phases of your cycle to better know your body'] },
    { slug: 'methodes-conception',   fr: ['Méthodes pour concevoir', 'Méthodes naturelles, PMA et conseils pour optimiser la conception'],
                                     en: ['Methods to conceive', 'Natural methods, ART and tips to optimize conception'] },
    { slug: 'premier-trimestre',     fr: ['1er trimestre (S1–S12)', 'Les premières semaines : symptômes, développement fœtal et suivi médical'],
                                     en: ['1st trimester (W1–W12)', 'The first weeks: symptoms, fetal development and medical monitoring'] },
    { slug: 'deuxieme-trimestre',    fr: ['2e trimestre (S13–S26)', 'La grossesse s\'épanouit : votre corps change, bébé grandit'],
                                     en: ['2nd trimester (W13–W26)', 'Pregnancy blossoms: your body changes, baby grows'] },
    { slug: 'troisieme-trimestre',   fr: ['3e trimestre (S27–S42)', 'Les dernières semaines avant la naissance'],
                                     en: ['3rd trimester (W27–W42)', 'The last weeks before birth'] },
    { slug: 'accouchement',          fr: ['L\'accouchement', 'Signes de travail, types d\'accouchement et ce à quoi s\'attendre'],
                                     en: ['Childbirth', 'Signs of labor, types of delivery and what to expect'] },
    { slug: 'post-partum',           fr: ['Le post-partum', 'Récupération, baby blues, dépression post-natale et vie avec bébé'],
                                     en: ['Postpartum', 'Recovery, baby blues, postpartum depression and life with baby'] },
    { slug: 'allaitement',           fr: ['L\'allaitement', 'Tout ce qu\'il faut savoir pour bien allaiter votre bébé'],
                                     en: ['Breastfeeding', 'Everything you need to know to breastfeed your baby'] },
    { slug: 'developpement-0-6',     fr: ['Développement 0–6 mois', 'Les jalons de développement mois par mois pour les 6 premiers mois'],
                                     en: ['Development 0–6 months', 'Monthly development milestones for the first 6 months'] },
    { slug: 'introduction-aliments', fr: ['Introduction alimentaire', 'Comment introduire les aliments solides à partir de 6 mois'],
                                     en: ['Food introduction', 'How to introduce solid foods from 6 months'] },
    { slug: 'recettes-bebe',         fr: ['Recettes pour bébé', 'Des recettes simples et nutritives adaptées à chaque âge'],
                                     en: ['Baby recipes', 'Simple and nutritious recipes adapted for each age'] },
    { slug: 'calendrier-vaccinal',   fr: ['Calendrier vaccinal', 'Le calendrier officiel des vaccinations de 0 à 24 mois'],
                                     en: ['Vaccine schedule', 'The official vaccination schedule from 0 to 24 months'] },
    { slug: 'maladies-courantes',    fr: ['Maladies courantes', 'Reconnaître et gérer les maladies fréquentes chez le nourrisson'],
                                     en: ['Common illnesses', 'Recognizing and managing frequent illnesses in infants'] },
  ];

  const modTransBulk: any[] = [];
  for (const mt of modTranslations) {
    modTransBulk.push({ moduleId: modMap[mt.slug], locale: 'fr', title: mt.fr[0], description: mt.fr[1] });
    modTransBulk.push({ moduleId: modMap[mt.slug], locale: 'en', title: mt.en[0], description: mt.en[1] });
  }
  await ModuleTranslation.bulkCreate(modTransBulk);
  console.log('✅  Modules seedés');

  // ─── Articles semaine (S1 à S12 comme exemple) ──────────
  const weekArticles: any[] = [];
  const weekTranslations: any[] = [];

  const weekData = [
    { w: 1,  fr: ['Semaine 1 de grossesse', 'La fécondation a eu lieu. L\'ovule fécondé, appelé zygote, entame son voyage vers l\'utérus.',
                   '<h2>Le début de l\'aventure</h2><p>La semaine 1 correspond à la fécondation de l\'ovule par un spermatozoïde. Le zygote ainsi formé contient déjà tout le patrimoine génétique de votre futur bébé. Il se divise rapidement tout en se déplaçant dans la trompe de Fallope vers l\'utérus.</p><h2>Votre corps</h2><p>Vous ne ressentez encore aucun symptôme. La date de début de grossesse est conventionnellement fixée au premier jour de vos dernières règles.</p>'],
             en: ['Week 1 of pregnancy', 'Fertilization has occurred. The fertilized egg, called a zygote, begins its journey to the uterus.',
                  '<h2>The beginning of the adventure</h2><p>Week 1 corresponds to the fertilization of the egg by a sperm. The zygote formed already contains all the genetic heritage of your future baby. It divides rapidly while moving through the fallopian tube toward the uterus.</p><h2>Your body</h2><p>You do not feel any symptoms yet. The start date of pregnancy is conventionally set at the first day of your last period.</p>'] },
    { w: 4,  fr: ['Semaine 4 de grossesse', 'L\'embryon s\'implante dans la paroi utérine. Les premiers symptômes peuvent apparaître.',
                   '<h2>Développement de l\'embryon</h2><p>À la semaine 4, le blastocyste s\'est implanté dans l\'endomètre. Les cellules se différencient pour former les premières structures embryonnaires. Le cœur commence à se former.</p><h2>Symptômes possibles</h2><p>Vous pouvez ressentir des nausées légères, une fatigue inhabituelle, une sensibilité des seins et des envies fréquentes d\'uriner. Un test de grossesse sera positif.</p>'],
             en: ['Week 4 of pregnancy', 'The embryo implants in the uterine wall. The first symptoms may appear.',
                  '<h2>Embryo development</h2><p>At week 4, the blastocyst has implanted in the endometrium. Cells differentiate to form the first embryonic structures. The heart begins to form.</p><h2>Possible symptoms</h2><p>You may feel mild nausea, unusual fatigue, breast tenderness and frequent urination. A pregnancy test will be positive.</p>'] },
    { w: 8,  fr: ['Semaine 8 de grossesse', 'Le fœtus mesure environ 1,6 cm. Ses traits du visage commencent à se dessiner.',
                   '<h2>Développement du bébé</h2><p>À 8 semaines, tous les organes principaux sont en formation. Les bras et les jambes sont visibles, les doigts commencent à se former. Le cœur bat à environ 150-170 battements par minute.</p><h2>Votre corps</h2><p>Les nausées matinales sont souvent à leur pic. L\'utérus grossit mais n\'est pas encore visible. La 1ère consultation prénatale doit être programmée.</p>'],
             en: ['Week 8 of pregnancy', 'The fetus measures about 1.6 cm. Its facial features begin to take shape.',
                  '<h2>Baby development</h2><p>At 8 weeks, all major organs are forming. Arms and legs are visible, fingers are beginning to form. The heart beats at about 150-170 beats per minute.</p><h2>Your body</h2><p>Morning sickness is often at its peak. The uterus is growing but not yet visible. The 1st prenatal visit should be scheduled.</p>'] },
    { w: 12, fr: ['Semaine 12 de grossesse', 'Fin du 1er trimestre ! Le risque de fausse couche diminue significativement.',
                   '<h2>Bébé à 12 semaines</h2><p>Le fœtus mesure environ 5,4 cm et pèse 14 g. Les organes génitaux sont en formation. Il peut faire des mouvements mais vous ne les sentez pas encore. Ses ongles commencent à pousser.</p><h2>L\'échographie du 1er trimestre</h2><p>C\'est le moment de la première échographie obligatoire. Elle permet de vérifier le développement, dater la grossesse, dépister certaines anomalies chromosomiques (clarté nucale).</p>'],
             en: ['Week 12 of pregnancy', 'End of the 1st trimester! The risk of miscarriage decreases significantly.',
                  '<h2>Baby at 12 weeks</h2><p>The fetus measures about 5.4 cm and weighs 14 g. The genitals are forming. It can make movements but you cannot feel them yet. Its nails are beginning to grow.</p><h2>1st trimester ultrasound</h2><p>This is the time of the first mandatory ultrasound. It checks development, dates the pregnancy, screens for certain chromosomal abnormalities (nuchal translucency).</p>'] },
  ];

  for (const wd of weekData) {
    const modSlug = wd.w <= 12 ? 'premier-trimestre' : wd.w <= 26 ? 'deuxieme-trimestre' : 'troisieme-trimestre';
    weekArticles.push({
      moduleId: modMap[modSlug], type: 'week', weekNumber: wd.w,
      coverImageUrl: `https://res.cloudinary.com/smi/image/upload/v1/weeks/semaine_${wd.w}.jpg`,
      readingTimeMin: 5,
    });
  }
  const createdWeekArticles = await Article.bulkCreate(weekArticles);
  for (let i = 0; i < createdWeekArticles.length; i++) {
    const aId = createdWeekArticles[i].id;
    const wd = weekData[i];
    weekTranslations.push({ articleId: aId, locale: 'fr', title: wd.fr[0], summary: wd.fr[1], body: wd.fr[2] });
    weekTranslations.push({ articleId: aId, locale: 'en', title: wd.en[0], summary: wd.en[1], body: wd.en[2] });
  }
  await ArticleTranslation.bulkCreate(weekTranslations);
  console.log('✅  Articles semaines seedés');

  // ─── Vaccins ─────────────────────────────────────────────
  const vaccineData = [
    { nameSlug: 'bcg',           ageMonths: 0,   doses: 1, mandatory: true,  fr: ['BCG (Tuberculose)', 'Vaccin contre la tuberculose, administré à la naissance dans les pays à forte prévalence.', 'Réaction locale légère (rougeur, petite plaie) au site d\'injection.', 'Recommandé pour tous les nouveau-nés dans les zones à risque.'] },
    { nameSlug: 'hepatite-b',    ageMonths: 0,   doses: 3, mandatory: true,  fr: ['Hépatite B', 'Protection contre l\'hépatite B, une infection virale du foie.', 'Légère douleur au site d\'injection, fièvre légère possible.', '3 doses : naissance, 2 mois et 6 mois.'] },
    { nameSlug: 'pentavalent',   ageMonths: 2,   doses: 3, mandatory: true,  fr: ['Pentavalent (DTP-HepB-Hib)', 'Vaccin combiné contre 5 maladies : diphtérie, tétanos, coqueluche, hépatite B, Hib.', 'Fièvre légère, irritabilité, rougeur locale.', 'Administration à 6, 10 et 14 semaines.'] },
    { nameSlug: 'pneumocoque',   ageMonths: 2,   doses: 3, mandatory: true,  fr: ['Pneumocoque (PCV)', 'Protection contre les infections à pneumocoques (pneumonies, méningites).', 'Fièvre, irritabilité, réaction locale légère.', '3 doses recommandées dans la petite enfance.'] },
    { nameSlug: 'rotavirus',     ageMonths: 2,   doses: 2, mandatory: false, fr: ['Rotavirus', 'Prévient les diarrhées sévères causées par le rotavirus.', 'Selles molles temporaires, légère irritabilité.', 'Vaccin oral administré en 2 doses à 6 et 10 semaines.'] },
    { nameSlug: 'rougeole',      ageMonths: 9,   doses: 2, mandatory: true,  fr: ['Rougeole-Oreillons-Rubéole (ROR)', 'Vaccin combiné protégeant contre 3 maladies virales graves.', 'Légère éruption cutanée, fièvre légère 5-12 jours après.', '1ère dose à 9 mois, 2e dose à 15-18 mois.'] },
    { nameSlug: 'meningite-a',   ageMonths: 12,  doses: 1, mandatory: false, fr: ['Méningite A (MenA)', 'Protection contre la méningite à méningocoque A.', 'Légère douleur au site d\'injection.', 'Fortement recommandé dans les zones de la ceinture de méningite africaine.'] },
    { nameSlug: 'fievre-jaune',  ageMonths: 9,   doses: 1, mandatory: true,  fr: ['Fièvre jaune', 'Vaccin contre la fièvre jaune, une arbovirose transmise par les moustiques.', 'Fièvre légère, maux de tête transitoires.', 'Obligatoire dans les zones endémiques. 1 seule dose protège à vie.'] },
  ];

  const vaccines = await Vaccine.bulkCreate(vaccineData.map(v => ({
    nameSlug: v.nameSlug, ageMonths: v.ageMonths, doses: v.doses, mandatory: v.mandatory,
    imageUrl: `https://res.cloudinary.com/smi/image/upload/v1/vaccines/${v.nameSlug}.jpg`,
  })));

  const vacTrans: any[] = [];
  vaccines.forEach((vac, i) => {
    const d = vaccineData[i];
    vacTrans.push({ vaccineId: vac.id, locale: 'fr', name: d.fr[0], description: d.fr[1], sideEffects: d.fr[2], recommendations: d.fr[3] });
    vacTrans.push({ vaccineId: vac.id, locale: 'en', name: d.fr[0], description: d.fr[1], sideEffects: d.fr[2], recommendations: d.fr[3] });
  });
  await VaccineTranslation.bulkCreate(vacTrans);
  console.log('✅  Vaccins seedés');

  // ─── Jalons de développement ──────────────────────────────
  const milestoneData = [
    { month: 1, category: 'moteur',   alertIfAbsent: true,  fr: ['Soulève la tête', 'En position ventrale, bébé commence à soulever brièvement la tête.', 'Faites de courtes séances de tummy time (sur le ventre) chaque jour.'] },
    { month: 1, category: 'social',   alertIfAbsent: true,  fr: ['Premier sourire', 'Bébé peut faire son premier sourire social en réponse à votre visage.', 'Parlez-lui en maintenant un contact visuel.'] },
    { month: 2, category: 'langage',  alertIfAbsent: true,  fr: ['Premiers gazouillis', 'Bébé émet des sons doux comme "aah" et "ooh".', 'Répondez à ses vocalisations pour encourager le dialogue.'] },
    { month: 3, category: 'moteur',   alertIfAbsent: true,  fr: ['Tient sa tête', 'Bébé tient bien sa tête droite quand il est porté.', 'Portez-le en position verticale pour renforcer les muscles du cou.'] },
    { month: 4, category: 'cognitif', alertIfAbsent: false, fr: ['Suit des objets des yeux', 'Bébé suit un objet en mouvement sur 180°.', 'Utilisez des jouets colorés pour stimuler sa vision.'] },
    { month: 6, category: 'moteur',   alertIfAbsent: true,  fr: ['S\'assoit avec appui', 'Bébé peut s\'asseoir avec soutien et maintient sa tête stable.', 'Asseyez-le contre des coussins pour renforcer ses muscles du dos.'] },
    { month: 6, category: 'langage',  alertIfAbsent: true,  fr: ['Réagit à son prénom', 'Bébé se retourne quand on l\'appelle par son prénom.', 'Appelez-le souvent par son prénom dans différentes situations.'] },
    { month: 9, category: 'moteur',   alertIfAbsent: true,  fr: ['Se tient debout avec appui', 'Bébé peut se lever en s\'aidant des meubles.', 'Sécurisez l\'espace autour de lui car il va bientôt commencer à marcher.'] },
    { month: 12, category: 'langage', alertIfAbsent: true,  fr: ['Dit "mama" ou "papa"', 'Bébé prononce au moins un mot avec sens.', 'Lisez-lui des livres et nommez les objets du quotidien.'] },
    { month: 12, category: 'social',  alertIfAbsent: false, fr: ['Joue à coucou', 'Bébé comprend et apprécie les jeux de cache-cache simples.', 'Les jeux d\'imitation stimulent son développement social.'] },
  ];

  const milestones = await BabyMilestone.bulkCreate(milestoneData.map(m => ({
    month: m.month, category: m.category as any, alertIfAbsent: m.alertIfAbsent,
    imageUrl: `https://res.cloudinary.com/smi/image/upload/v1/milestones/month_${m.month}_${m.category}.jpg`,
  })));

  const milTrans: any[] = [];
  milestones.forEach((mil, i) => {
    const d = milestoneData[i];
    milTrans.push({ milestoneId: mil.id, locale: 'fr', title: d.fr[0], description: d.fr[1], tips: d.fr[2] });
    milTrans.push({ milestoneId: mil.id, locale: 'en', title: d.fr[0], description: d.fr[1], tips: d.fr[2] });
  });
  await MilestoneTranslation.bulkCreate(milTrans);
  console.log('✅  Jalons de développement seedés');

  // ─── Recettes nutrition ───────────────────────────────────
  const recipeArticle1 = await Article.create({
    moduleId: modMap['recettes-bebe'], type: 'recipe',
    coverImageUrl: 'https://res.cloudinary.com/smi/image/upload/v1/recipes/puree_carottes.jpg',
    readingTimeMin: 10,
  });
  await ArticleTranslation.bulkCreate([
    { articleId: recipeArticle1.id, locale: 'fr', title: 'Purée de carottes', summary: 'Une purée douce et sucrée pour débuter la diversification.', body: '<p>Recette simple et nutritive pour votre bébé dès 6 mois.</p>' },
    { articleId: recipeArticle1.id, locale: 'en', title: 'Carrot purée', summary: 'A soft and sweet purée to start food diversification.', body: '<p>Simple and nutritious recipe for your baby from 6 months.</p>' },
  ]);

  const recipe1 = await NutritionRecipe.create({
    articleId: recipeArticle1.id, ageMinMonths: 6, ageMaxMonths: 12,
    photoUrl: 'https://res.cloudinary.com/smi/image/upload/v1/recipes/puree_carottes.jpg',
    ingredients: [
      { name: 'Carottes', quantity: '200', unit: 'g' },
      { name: 'Eau', quantity: '100', unit: 'ml' },
      { name: 'Huile d\'olive', quantity: '1', unit: 'c. à café' },
    ],
    steps: [
      { order: 1, description: 'Éplucher et couper les carottes en petits morceaux.', imageUrl: 'https://res.cloudinary.com/smi/image/upload/v1/recipes/steps/carrots_cut.jpg' },
      { order: 2, description: 'Cuire à la vapeur 15 minutes jusqu\'à ce qu\'elles soient tendres.' },
      { order: 3, description: 'Mixer finement avec un peu d\'eau de cuisson jusqu\'à obtenir une consistance lisse.' },
      { order: 4, description: 'Ajouter un filet d\'huile d\'olive et servir tiède.' },
    ],
  });

  await RecipeTranslation.bulkCreate([
    { recipeId: recipe1.id, locale: 'fr', title: 'Purée de carottes', description: 'Riche en bêta-carotène, cette purée est idéale pour débuter la diversification dès 6 mois.', preparationTime: '20 min', allergens: [] },
    { recipeId: recipe1.id, locale: 'en', title: 'Carrot purée', description: 'Rich in beta-carotene, this purée is ideal to start food diversification from 6 months.', preparationTime: '20 min', allergens: [] },
  ]);
  console.log('✅  Recettes seedées');

  // ─── Tags ─────────────────────────────────────────────────
  const tags = await Tag.bulkCreate([
    { slug: 'nutrition' }, { slug: 'grossesse' }, { slug: 'vaccins' },
    { slug: 'developpement' }, { slug: 'allaitement' }, { slug: 'urgence' },
  ]);
  const tagTransBulk: any[] = [];
  const tagLabels: Record<string, [string, string]> = {
    'nutrition': ['Nutrition', 'Nutrition'],
    'grossesse': ['Grossesse', 'Pregnancy'],
    'vaccins': ['Vaccins', 'Vaccines'],
    'developpement': ['Développement', 'Development'],
    'allaitement': ['Allaitement', 'Breastfeeding'],
    'urgence': ['Urgence', 'Emergency'],
  };
  tags.forEach(tag => {
    const [fr, en] = tagLabels[tag.slug] || [tag.slug, tag.slug];
    tagTransBulk.push({ tagId: tag.id, locale: 'fr', label: fr });
    tagTransBulk.push({ tagId: tag.id, locale: 'en', label: en });
  });
  await TagTranslation.bulkCreate(tagTransBulk);
  console.log('✅  Tags seedés');

  console.log('\n🎉  Seeding terminé avec succès !');
  console.log(`   - ${categories.length} catégories`);
  console.log(`   - ${modules.length} modules`);
  console.log(`   - ${createdWeekArticles.length} articles (semaines)`);
  console.log(`   - ${vaccines.length} vaccins`);
  console.log(`   - ${milestones.length} jalons de développement`);
  console.log('   - 1 recette nutrition');
  console.log(`   - ${tags.length} tags`);
  process.exit(0);
};

seed().catch(err => { console.error('❌  Seeding échoué:', err); process.exit(1); });
