import {
  DataTypes, Model, InferAttributes, InferCreationAttributes,
  CreationOptional, ForeignKey, NonAttribute, Association
} from 'sequelize';
import { sequelize } from '../database/connection';

// ─── Category ────────────────────────────────────────────────
export class Category extends Model<
  InferAttributes<Category>, InferCreationAttributes<Category>
> {
  declare id: CreationOptional<number>;
  declare slug: string;
  declare iconUrl: string;
  declare sortOrder: CreationOptional<number>;
  declare translations?: NonAttribute<CategoryTranslation[]>;
  declare modules?: NonAttribute<Module[]>;
  static associations: { translations: Association; modules: Association };
}
Category.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  slug: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  iconUrl: { type: DataTypes.STRING(500), allowNull: false },
  sortOrder: { type: DataTypes.INTEGER, defaultValue: 0 },
}, { sequelize, modelName: 'Category', tableName: 'categories' });

// ─── CategoryTranslation ─────────────────────────────────────
export class CategoryTranslation extends Model<
  InferAttributes<CategoryTranslation>, InferCreationAttributes<CategoryTranslation>
> {
  declare id: CreationOptional<number>;
  declare categoryId: ForeignKey<Category['id']>;
  declare locale: string;
  declare title: string;
  declare description: string;
}
CategoryTranslation.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  categoryId: { type: DataTypes.INTEGER, allowNull: false },
  locale: { type: DataTypes.ENUM('fr', 'en'), allowNull: false },
  title: { type: DataTypes.STRING(200), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
}, { sequelize, modelName: 'CategoryTranslation', tableName: 'category_translations' });

// ─── Module ──────────────────────────────────────────────────
export class Module extends Model<
  InferAttributes<Module>, InferCreationAttributes<Module>
> {
  declare id: CreationOptional<number>;
  declare categoryId: ForeignKey<Category['id']>;
  declare slug: string;
  declare coverImageUrl: string;
  declare sortOrder: CreationOptional<number>;
  declare translations?: NonAttribute<ModuleTranslation[]>;
  declare articles?: NonAttribute<Article[]>;
}
Module.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  categoryId: { type: DataTypes.INTEGER, allowNull: false },
  slug: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  coverImageUrl: { type: DataTypes.STRING(500), allowNull: false },
  sortOrder: { type: DataTypes.INTEGER, defaultValue: 0 },
}, { sequelize, modelName: 'Module', tableName: 'modules' });

// ─── ModuleTranslation ───────────────────────────────────────
export class ModuleTranslation extends Model<
  InferAttributes<ModuleTranslation>, InferCreationAttributes<ModuleTranslation>
> {
  declare id: CreationOptional<number>;
  declare moduleId: ForeignKey<Module['id']>;
  declare locale: string;
  declare title: string;
  declare description: string;
}
ModuleTranslation.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  moduleId: { type: DataTypes.INTEGER, allowNull: false },
  locale: { type: DataTypes.ENUM('fr', 'en'), allowNull: false },
  title: { type: DataTypes.STRING(200), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
}, { sequelize, modelName: 'ModuleTranslation', tableName: 'module_translations' });

// ─── Article ─────────────────────────────────────────────────
export class Article extends Model<
  InferAttributes<Article>, InferCreationAttributes<Article>
> {
  declare id: CreationOptional<number>;
  declare moduleId: ForeignKey<Module['id']>;
  declare type: string;
  declare weekNumber: CreationOptional<number | null>;
  declare monthNumber: CreationOptional<number | null>;
  declare coverImageUrl: CreationOptional<string | null>;
  declare readingTimeMin: CreationOptional<number | null>;
  declare publishedAt: CreationOptional<Date>;
  declare translations?: NonAttribute<ArticleTranslation[]>;
  declare medias?: NonAttribute<Media[]>;
  declare tags?: NonAttribute<Tag[]>;
}
Article.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  moduleId: { type: DataTypes.INTEGER, allowNull: false },
  type: {
    type: DataTypes.ENUM('article','week','month','recipe','vaccine','milestone','emergency'),
    allowNull: false, defaultValue: 'article',
  },
  weekNumber: { type: DataTypes.INTEGER, allowNull: true },
  monthNumber: { type: DataTypes.INTEGER, allowNull: true },
  coverImageUrl: { type: DataTypes.STRING(500), allowNull: true },
  readingTimeMin: { type: DataTypes.INTEGER, allowNull: true },
  publishedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
}, { sequelize, modelName: 'Article', tableName: 'articles' });

// ─── ArticleTranslation ──────────────────────────────────────
export class ArticleTranslation extends Model<
  InferAttributes<ArticleTranslation>, InferCreationAttributes<ArticleTranslation>
> {
  declare id: CreationOptional<number>;
  declare articleId: ForeignKey<Article['id']>;
  declare locale: string;
  declare title: string;
  declare summary: string;
  declare body: string;
}
ArticleTranslation.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  articleId: { type: DataTypes.INTEGER, allowNull: false },
  locale: { type: DataTypes.ENUM('fr', 'en'), allowNull: false },
  title: { type: DataTypes.STRING(300), allowNull: false },
  summary: { type: DataTypes.TEXT, allowNull: false },
  body: { type: DataTypes.TEXT('long'), allowNull: false },
}, { sequelize, modelName: 'ArticleTranslation', tableName: 'article_translations' });

// ─── Media ───────────────────────────────────────────────────
export class Media extends Model<
  InferAttributes<Media>, InferCreationAttributes<Media>
> {
  declare id: CreationOptional<number>;
  declare articleId: ForeignKey<Article['id']>;
  declare cloudinaryId: string;
  declare url: string;
  declare secureUrl: string;
  declare type: string;
  declare altText: CreationOptional<string | null>;
  declare caption: CreationOptional<string | null>;
  declare width: CreationOptional<number | null>;
  declare height: CreationOptional<number | null>;
  declare sortOrder: CreationOptional<number>;
}
Media.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  articleId: { type: DataTypes.INTEGER, allowNull: false },
  cloudinaryId: { type: DataTypes.STRING(300), allowNull: false },
  url: { type: DataTypes.STRING(500), allowNull: false },
  secureUrl: { type: DataTypes.STRING(500), allowNull: false },
  type: { type: DataTypes.ENUM('image','video','infographic'), defaultValue: 'image' },
  altText: { type: DataTypes.STRING(300), allowNull: true },
  caption: { type: DataTypes.TEXT, allowNull: true },
  width: { type: DataTypes.INTEGER, allowNull: true },
  height: { type: DataTypes.INTEGER, allowNull: true },
  sortOrder: { type: DataTypes.INTEGER, defaultValue: 0 },
}, { sequelize, modelName: 'Media', tableName: 'medias' });

// ─── Tag ─────────────────────────────────────────────────────
export class Tag extends Model<
  InferAttributes<Tag>, InferCreationAttributes<Tag>
> {
  declare id: CreationOptional<number>;
  declare slug: string;
}
Tag.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  slug: { type: DataTypes.STRING(100), allowNull: false, unique: true },
}, { sequelize, modelName: 'Tag', tableName: 'tags' });

export class TagTranslation extends Model<
  InferAttributes<TagTranslation>, InferCreationAttributes<TagTranslation>
> {
  declare id: CreationOptional<number>;
  declare tagId: ForeignKey<Tag['id']>;
  declare locale: string;
  declare label: string;
}
TagTranslation.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  tagId: { type: DataTypes.INTEGER, allowNull: false },
  locale: { type: DataTypes.ENUM('fr', 'en'), allowNull: false },
  label: { type: DataTypes.STRING(100), allowNull: false },
}, { sequelize, modelName: 'TagTranslation', tableName: 'tag_translations' });

// Table pivot Article <-> Tag
export class ArticleTag extends Model<
  InferAttributes<ArticleTag>, InferCreationAttributes<ArticleTag>
> {
  declare articleId: ForeignKey<Article['id']>;
  declare tagId: ForeignKey<Tag['id']>;
}
ArticleTag.init({
  articleId: { type: DataTypes.INTEGER, allowNull: false },
  tagId: { type: DataTypes.INTEGER, allowNull: false },
}, { sequelize, modelName: 'ArticleTag', tableName: 'article_tags', timestamps: false });

// ─── Vaccine ─────────────────────────────────────────────────
export class Vaccine extends Model<
  InferAttributes<Vaccine>, InferCreationAttributes<Vaccine>
> {
  declare id: CreationOptional<number>;
  declare nameSlug: string;
  declare ageMonths: number;
  declare doses: number;
  declare mandatory: boolean;
  declare imageUrl: CreationOptional<string | null>;
}
Vaccine.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  nameSlug: { type: DataTypes.STRING(100), allowNull: false },
  ageMonths: { type: DataTypes.INTEGER, allowNull: false },
  doses: { type: DataTypes.INTEGER, defaultValue: 1 },
  mandatory: { type: DataTypes.BOOLEAN, defaultValue: false },
  imageUrl: { type: DataTypes.STRING(500), allowNull: true },
}, { sequelize, modelName: 'Vaccine', tableName: 'vaccines' });

export class VaccineTranslation extends Model<
  InferAttributes<VaccineTranslation>, InferCreationAttributes<VaccineTranslation>
> {
  declare id: CreationOptional<number>;
  declare vaccineId: ForeignKey<Vaccine['id']>;
  declare locale: string;
  declare name: string;
  declare description: string;
  declare sideEffects: string;
  declare recommendations: string;
}
VaccineTranslation.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  vaccineId: { type: DataTypes.INTEGER, allowNull: false },
  locale: { type: DataTypes.ENUM('fr', 'en'), allowNull: false },
  name: { type: DataTypes.STRING(200), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  sideEffects: { type: DataTypes.TEXT, allowNull: false },
  recommendations: { type: DataTypes.TEXT, allowNull: false },
}, { sequelize, modelName: 'VaccineTranslation', tableName: 'vaccine_translations' });

// ─── BabyMilestone ───────────────────────────────────────────
export class BabyMilestone extends Model<
  InferAttributes<BabyMilestone>, InferCreationAttributes<BabyMilestone>
> {
  declare id: CreationOptional<number>;
  declare month: number;
  declare category: string;
  declare imageUrl: CreationOptional<string | null>;
  declare alertIfAbsent: boolean;
}
BabyMilestone.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  month: { type: DataTypes.INTEGER, allowNull: false },
  category: { type: DataTypes.ENUM('moteur','langage','social','cognitif'), allowNull: false },
  imageUrl: { type: DataTypes.STRING(500), allowNull: true },
  alertIfAbsent: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { sequelize, modelName: 'BabyMilestone', tableName: 'baby_milestones' });

export class MilestoneTranslation extends Model<
  InferAttributes<MilestoneTranslation>, InferCreationAttributes<MilestoneTranslation>
> {
  declare id: CreationOptional<number>;
  declare milestoneId: ForeignKey<BabyMilestone['id']>;
  declare locale: string;
  declare title: string;
  declare description: string;
  declare tips: string;
}
MilestoneTranslation.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  milestoneId: { type: DataTypes.INTEGER, allowNull: false },
  locale: { type: DataTypes.ENUM('fr', 'en'), allowNull: false },
  title: { type: DataTypes.STRING(200), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  tips: { type: DataTypes.TEXT, allowNull: false },
}, { sequelize, modelName: 'MilestoneTranslation', tableName: 'milestone_translations' });

// ─── NutritionRecipe ─────────────────────────────────────────
export class NutritionRecipe extends Model<
  InferAttributes<NutritionRecipe>, InferCreationAttributes<NutritionRecipe>
> {
  declare id: CreationOptional<number>;
  declare articleId: ForeignKey<Article['id']>;
  declare ageMinMonths: number;
  declare ageMaxMonths: number;
  declare photoUrl: CreationOptional<string | null>;
  declare ingredients: object;
  declare steps: object;
}
NutritionRecipe.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  articleId: { type: DataTypes.INTEGER, allowNull: false },
  ageMinMonths: { type: DataTypes.INTEGER, allowNull: false },
  ageMaxMonths: { type: DataTypes.INTEGER, allowNull: false },
  photoUrl: { type: DataTypes.STRING(500), allowNull: true },
  ingredients: { type: DataTypes.JSONB, allowNull: false, defaultValue: [] },
  steps: { type: DataTypes.JSONB, allowNull: false, defaultValue: [] },
}, { sequelize, modelName: 'NutritionRecipe', tableName: 'nutrition_recipes' });

export class RecipeTranslation extends Model<
  InferAttributes<RecipeTranslation>, InferCreationAttributes<RecipeTranslation>
> {
  declare id: CreationOptional<number>;
  declare recipeId: ForeignKey<NutritionRecipe['id']>;
  declare locale: string;
  declare title: string;
  declare description: string;
  declare preparationTime: string;
  declare allergens: string[];
}
RecipeTranslation.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  recipeId: { type: DataTypes.INTEGER, allowNull: false },
  locale: { type: DataTypes.ENUM('fr', 'en'), allowNull: false },
  title: { type: DataTypes.STRING(200), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  preparationTime: { type: DataTypes.STRING(50), allowNull: false },
  allergens: { type: DataTypes.ARRAY(DataTypes.STRING), defaultValue: [] },
}, { sequelize, modelName: 'RecipeTranslation', tableName: 'recipe_translations' });

// ─── Associations ────────────────────────────────────────────
export const setupAssociations = () => {
  Category.hasMany(CategoryTranslation, { foreignKey: 'categoryId', as: 'translations' });
  Category.hasMany(Module, { foreignKey: 'categoryId', as: 'modules' });
  CategoryTranslation.belongsTo(Category, { foreignKey: 'categoryId' });

  Module.hasMany(ModuleTranslation, { foreignKey: 'moduleId', as: 'translations' });
  Module.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });
  Module.hasMany(Article, { foreignKey: 'moduleId', as: 'articles' });
  ModuleTranslation.belongsTo(Module, { foreignKey: 'moduleId' });

  Article.hasMany(ArticleTranslation, { foreignKey: 'articleId', as: 'translations' });
  Article.belongsTo(Module, { foreignKey: 'moduleId', as: 'module' });
  Article.hasMany(Media, { foreignKey: 'articleId', as: 'medias' });
  Article.belongsToMany(Tag, { through: ArticleTag, foreignKey: 'articleId', as: 'tags' });
  ArticleTranslation.belongsTo(Article, { foreignKey: 'articleId' });

  Media.belongsTo(Article, { foreignKey: 'articleId' });

  Tag.hasMany(TagTranslation, { foreignKey: 'tagId', as: 'translations' });
  Tag.belongsToMany(Article, { through: ArticleTag, foreignKey: 'tagId', as: 'articles' });

  Vaccine.hasMany(VaccineTranslation, { foreignKey: 'vaccineId', as: 'translations' });
  VaccineTranslation.belongsTo(Vaccine, { foreignKey: 'vaccineId' });

  BabyMilestone.hasMany(MilestoneTranslation, { foreignKey: 'milestoneId', as: 'translations' });
  MilestoneTranslation.belongsTo(BabyMilestone, { foreignKey: 'milestoneId' });

  NutritionRecipe.hasMany(RecipeTranslation, { foreignKey: 'recipeId', as: 'translations' });
  NutritionRecipe.belongsTo(Article, { foreignKey: 'articleId' });
  RecipeTranslation.belongsTo(NutritionRecipe, { foreignKey: 'recipeId' });
};
