// ============================================================
// @smi/types — Interfaces partagées entre mobile et API
// ============================================================

export type Locale = 'fr' | 'en';

export type ModuleSlug =
  | 'fertilite'
  | 'grossesse'
  | 'naissance'
  | 'nourrisson'
  | 'nutrition'
  | 'sante';

export type ArticleType =
  | 'article'
  | 'week'      // fiche semaine de grossesse
  | 'month'     // fiche mois bébé
  | 'recipe'    // recette nutrition
  | 'vaccine'   // fiche vaccin
  | 'milestone' // jalon développement
  | 'emergency'; // urgence pédiatrique

// ─── Catégorie ───────────────────────────────────────────────
export interface Category {
  id: number;
  slug: ModuleSlug;
  iconUrl: string;
  sortOrder: number;
  translation: CategoryTranslation;
}

export interface CategoryTranslation {
  locale: Locale;
  title: string;
  description: string;
}

// ─── Module ──────────────────────────────────────────────────
export interface Module {
  id: number;
  categoryId: number;
  slug: string;
  coverImageUrl: string;
  sortOrder: number;
  translation: ModuleTranslation;
  articles?: Article[];
}

export interface ModuleTranslation {
  locale: Locale;
  title: string;
  description: string;
}

// ─── Article ─────────────────────────────────────────────────
export interface Article {
  id: number;
  moduleId: number;
  type: ArticleType;
  weekNumber?: number;   // pour type 'week'
  monthNumber?: number;  // pour type 'month'
  coverImageUrl?: string;
  publishedAt: string;
  readingTimeMin?: number;
  translation: ArticleTranslation;
  medias?: Media[];
  tags?: Tag[];
}

export interface ArticleTranslation {
  locale: Locale;
  title: string;
  summary: string;
  body: string; // HTML ou Markdown
}

// ─── Media ───────────────────────────────────────────────────
export interface Media {
  id: number;
  articleId: number;
  cloudinaryId: string;
  url: string;
  secureUrl: string;
  type: 'image' | 'video' | 'infographic';
  altText?: string;
  caption?: string;
  width?: number;
  height?: number;
  sortOrder: number;
}

// ─── Tag ─────────────────────────────────────────────────────
export interface Tag {
  id: number;
  slug: string;
  translation: { locale: Locale; label: string };
}

// ─── Vaccin ──────────────────────────────────────────────────
export interface Vaccine {
  id: number;
  nameSlug: string;
  ageMonths: number;
  doses: number;
  mandatory: boolean;
  imageUrl?: string;
  translation: VaccineTranslation;
}

export interface VaccineTranslation {
  locale: Locale;
  name: string;
  description: string;
  sideEffects: string;
  recommendations: string;
}

// ─── Jalon de développement ──────────────────────────────────
export interface BabyMilestone {
  id: number;
  month: number;
  category: 'moteur' | 'langage' | 'social' | 'cognitif';
  imageUrl?: string;
  alertIfAbsent: boolean;
  translation: MilestoneTranslation;
}

export interface MilestoneTranslation {
  locale: Locale;
  title: string;
  description: string;
  tips: string;
}

// ─── Recette nutrition ───────────────────────────────────────
export interface NutritionRecipe {
  id: number;
  articleId: number;
  ageMinMonths: number;
  ageMaxMonths: number;
  photoUrl?: string;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  translation: RecipeTranslation;
}

export interface RecipeIngredient {
  name: string;
  quantity: string;
  unit?: string;
}

export interface RecipeStep {
  order: number;
  description: string;
  imageUrl?: string;
}

export interface RecipeTranslation {
  locale: Locale;
  title: string;
  description: string;
  preparationTime: string;
  allergens: string[];
}

// ─── Réponses API ────────────────────────────────────────────
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface SearchResult {
  articles: Article[];
  recipes: NutritionRecipe[];
  vaccines: Vaccine[];
}
