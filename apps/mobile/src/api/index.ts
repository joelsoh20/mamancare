import axios from 'axios';
import { API_BASE_URL } from '../constants';
import type {
  Category, Module, Article, Vaccine,
  BabyMilestone, NutritionRecipe, SearchResult,
  PaginatedResponse, ApiResponse
} from '../../types/types';

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Injecte la locale dans chaque requête
client.interceptors.request.use(config => {
  const locale = 'fr'; // TODO: lire depuis le store Zustand
  config.params = { ...config.params, locale };
  return config;
});

// ─── Categories ──────────────────────────────────────────────
export const getCategories = () =>
  client.get<ApiResponse<Category[]>>('/categories').then(r => r.data.data);

export const getCategoryBySlug = (slug: string) =>
  client.get<ApiResponse<Category>>(`/categories/${slug}`).then(r => r.data.data);

// ─── Modules ─────────────────────────────────────────────────
export const getModules = (categoryId?: number) =>
  client.get<ApiResponse<Module[]>>('/modules', { params: { categoryId } }).then(r => r.data.data);

export const getModuleBySlug = (slug: string) =>
  client.get<ApiResponse<Module>>(`/modules/${slug}`).then(r => r.data.data);

// ─── Articles ────────────────────────────────────────────────
export const getArticles = (params?: { moduleId?: number; type?: string; page?: number; limit?: number }) =>
  client.get<PaginatedResponse<Article>>('/articles', { params }).then(r => r.data);

export const getArticleById = (id: number) =>
  client.get<ApiResponse<Article>>(`/articles/${id}`).then(r => r.data.data);

// ─── Semaines de grossesse ───────────────────────────────────
export const getWeek = (weekNumber: number) =>
  client.get<ApiResponse<Article>>(`/weeks/${weekNumber}`).then(r => r.data.data);

// ─── Vaccins ─────────────────────────────────────────────────
export const getVaccines = () =>
  client.get<ApiResponse<Vaccine[]>>('/vaccines').then(r => r.data.data);

// ─── Jalons ──────────────────────────────────────────────────
export const getMilestones = (month?: number) =>
  client.get<ApiResponse<BabyMilestone[]>>('/milestones', { params: { month } }).then(r => r.data.data);

// ─── Recettes ────────────────────────────────────────────────
export const getRecipes = (ageMonths?: number) =>
  client.get<ApiResponse<NutritionRecipe[]>>('/recipes', { params: { ageMonths } }).then(r => r.data.data);

// ─── Recherche ───────────────────────────────────────────────
export const search = (q: string) =>
  client.get<ApiResponse<SearchResult>>('/search', { params: { q } }).then(r => r.data.data);

export default client;
