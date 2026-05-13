
import { Router, Request, Response } from 'express';
import { Op } from 'sequelize';
import {
  Category, CategoryTranslation,
  Module, ModuleTranslation,
  Article, ArticleTranslation, Media,
  Vaccine, VaccineTranslation,
  BabyMilestone, MilestoneTranslation,
  NutritionRecipe, RecipeTranslation,
  Tag, TagTranslation,
} from '../models';

const router = Router();

// ─── Helper: locale from request ─────────────────────────────
const getLocale = (req: Request): string =>
  (req.query.locale as string) || req.headers['accept-language']?.split(',')[0]?.split('-')[0] || 'fr';

// ─── GET /categories ─────────────────────────────────────────
router.get('/categories', async (req: Request, res: Response) => {
  try {
    const locale = getLocale(req);
    const categories = await Category.findAll({
      include: [{ model: CategoryTranslation, as: 'translations', where: { locale }, required: false }],
      order: [['sortOrder', 'ASC']],
    });
    res.json({ success: true, data: categories });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erreur serveur', error: String(err) });
  }
});

// ─── GET /categories/:slug ────────────────────────────────────
router.get('/categories/:slug', async (req: Request, res: Response) => {
  try {
    const locale = getLocale(req);
    const category = await Category.findOne({
      where: { slug: req.params.slug },
      include: [
        { model: CategoryTranslation, as: 'translations', where: { locale }, required: false },
        {
          model: Module, as: 'modules',
          include: [{ model: ModuleTranslation, as: 'translations', where: { locale }, required: false }],
          order: [['sortOrder', 'ASC']],
        },
      ],
    });
    if (!category) return res.status(404).json({ success: false, message: 'Catégorie non trouvée' });
    res.json({ success: true, data: category });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erreur serveur', error: String(err) });
  }
});

// ─── GET /modules ─────────────────────────────────────────────
router.get('/modules', async (req: Request, res: Response) => {
  try {
    const locale = getLocale(req);
    const { categoryId } = req.query;
    const where = categoryId ? { categoryId: Number(categoryId) } : {};
    const modules = await Module.findAll({
      where,
      include: [{ model: ModuleTranslation, as: 'translations', where: { locale }, required: false }],
      order: [['sortOrder', 'ASC']],
    });
    res.json({ success: true, data: modules });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erreur serveur', error: String(err) });
  }
});

// ─── GET /modules/:slug ───────────────────────────────────────
router.get('/modules/:slug', async (req: Request, res: Response) => {
  try {
    const locale = getLocale(req);
    const module = await Module.findOne({
      where: { slug: req.params.slug },
      include: [
        { model: ModuleTranslation, as: 'translations', where: { locale }, required: false },
        {
          model: Article, as: 'articles',
          include: [{ model: ArticleTranslation, as: 'translations', where: { locale }, required: false }],
          order: [['weekNumber', 'ASC'], ['monthNumber', 'ASC'], ['publishedAt', 'DESC']],
        },
      ],
    });
    if (!module) return res.status(404).json({ success: false, message: 'Module non trouvé' });
    res.json({ success: true, data: module });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erreur serveur', error: String(err) });
  }
});

// ─── GET /articles ────────────────────────────────────────────
router.get('/articles', async (req: Request, res: Response) => {
  try {
    const locale = getLocale(req);
    const { moduleId, type, page = '1', limit = '20' } = req.query;
    const where: any = {};
    if (moduleId) where.moduleId = Number(moduleId);
    if (type) where.type = type;

    const offset = (Number(page) - 1) * Number(limit);
    const { count, rows } = await Article.findAndCountAll({
      where,
      include: [{ model: ArticleTranslation, as: 'translations', where: { locale }, required: false }],
      order: [['weekNumber', 'ASC'], ['monthNumber', 'ASC'], ['publishedAt', 'DESC']],
      limit: Number(limit), offset,
    });
    res.json({
      success: true, data: rows,
      pagination: { page: Number(page), limit: Number(limit), total: count, totalPages: Math.ceil(count / Number(limit)) },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erreur serveur', error: String(err) });
  }
});

// ─── GET /articles/:id ────────────────────────────────────────
router.get('/articles/:id', async (req: Request, res: Response) => {
  try {
    const locale = getLocale(req);
    const article = await Article.findByPk(Number(req.params.id), {
      include: [
        { model: ArticleTranslation, as: 'translations', where: { locale }, required: false },
        { model: Media, as: 'medias', order: [['sortOrder', 'ASC']] },
        { model: Tag, as: 'tags', include: [{ model: TagTranslation, as: 'translations', where: { locale }, required: false }] },
      ],
    });
    if (!article) return res.status(404).json({ success: false, message: 'Article non trouvé' });
    res.json({ success: true, data: article });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erreur serveur', error: String(err) });
  }
});

// ─── GET /weeks/:number ───────────────────────────────────────
router.get('/weeks/:number', async (req: Request, res: Response) => {
  try {
    const locale = getLocale(req);
    const weekNumber = Number(req.params.number);
    if (weekNumber < 1 || weekNumber > 42) {
      return res.status(400).json({ success: false, message: 'Numéro de semaine invalide (1-42)' });
    }
    const article = await Article.findOne({
      where: { type: 'week', weekNumber },
      include: [
        { model: ArticleTranslation, as: 'translations', where: { locale }, required: false },
        { model: Media, as: 'medias', order: [['sortOrder', 'ASC']] },
      ],
    });
    if (!article) return res.status(404).json({ success: false, message: `Semaine ${weekNumber} non trouvée` });
    res.json({ success: true, data: article });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erreur serveur', error: String(err) });
  }
});

// ─── GET /vaccines ────────────────────────────────────────────
router.get('/vaccines', async (req: Request, res: Response) => {
  try {
    const locale = getLocale(req);
    const vaccines = await Vaccine.findAll({
      include: [{ model: VaccineTranslation, as: 'translations', where: { locale }, required: false }],
      order: [['ageMonths', 'ASC']],
    });
    res.json({ success: true, data: vaccines });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erreur serveur', error: String(err) });
  }
});

// ─── GET /milestones ──────────────────────────────────────────
router.get('/milestones', async (req: Request, res: Response) => {
  try {
    const locale = getLocale(req);
    const { month } = req.query;
    const where = month ? { month: Number(month) } : {};
    const milestones = await BabyMilestone.findAll({
      where,
      include: [{ model: MilestoneTranslation, as: 'translations', where: { locale }, required: false }],
      order: [['month', 'ASC'], ['category', 'ASC']],
    });
    res.json({ success: true, data: milestones });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erreur serveur', error: String(err) });
  }
});

// ─── GET /recipes ─────────────────────────────────────────────
router.get('/recipes', async (req: Request, res: Response) => {
  try {
    const locale = getLocale(req);
    const { ageMonths } = req.query;
    const where: any = {};
    if (ageMonths) {
      where.ageMinMonths = { [Op.lte]: Number(ageMonths) };
      where.ageMaxMonths = { [Op.gte]: Number(ageMonths) };
    }
    const recipes = await NutritionRecipe.findAll({
      where,
      include: [{ model: RecipeTranslation, as: 'translations', where: { locale }, required: false }],
      order: [['ageMinMonths', 'ASC']],
    });
    res.json({ success: true, data: recipes });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erreur serveur', error: String(err) });
  }
});

// ─── GET /search ──────────────────────────────────────────────
router.get('/search', async (req: Request, res: Response) => {
  try {
    const locale = getLocale(req);
    const q = (req.query.q as string)?.trim();
    if (!q || q.length < 2) return res.json({ success: true, data: { articles: [], recipes: [], vaccines: [] } });

    const [articles, recipes, vaccines] = await Promise.all([
      Article.findAll({
        include: [{
          model: ArticleTranslation, as: 'translations',
          where: { locale, [Op.or]: [{ title: { [Op.iLike]: `%${q}%` } }, { summary: { [Op.iLike]: `%${q}%` } }] },
          required: true,
        }],
        limit: 10,
      }),
      NutritionRecipe.findAll({
        include: [{
          model: RecipeTranslation, as: 'translations',
          where: { locale, title: { [Op.iLike]: `%${q}%` } },
          required: true,
        }],
        limit: 5,
      }),
      Vaccine.findAll({
        include: [{
          model: VaccineTranslation, as: 'translations',
          where: { locale, name: { [Op.iLike]: `%${q}%` } },
          required: true,
        }],
        limit: 5,
      }),
    ]);
    res.json({ success: true, data: { articles, recipes, vaccines } });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Erreur serveur', error: String(err) });
  }
});

export default router;
