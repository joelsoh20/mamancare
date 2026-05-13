import { sequelize } from './connection';
import {
  Category, CategoryTranslation,
  Module, ModuleTranslation,
  Article, ArticleTranslation,
  Media, Tag, TagTranslation, ArticleTag,
  Vaccine, VaccineTranslation,
  BabyMilestone, MilestoneTranslation,
  NutritionRecipe, RecipeTranslation,
  setupAssociations
} from '../models';

const migrate = async () => {
  try {
    await sequelize.authenticate();
    setupAssociations();

    // Crée toutes les tables dans l'ordre des dépendances
    await Category.sync({ alter: true });
    await CategoryTranslation.sync({ alter: true });
    await Module.sync({ alter: true });
    await ModuleTranslation.sync({ alter: true });
    await Article.sync({ alter: true });
    await ArticleTranslation.sync({ alter: true });
    await Media.sync({ alter: true });
    await Tag.sync({ alter: true });
    await TagTranslation.sync({ alter: true });
    await ArticleTag.sync({ alter: true });
    await Vaccine.sync({ alter: true });
    await VaccineTranslation.sync({ alter: true });
    await BabyMilestone.sync({ alter: true });
    await MilestoneTranslation.sync({ alter: true });
    await NutritionRecipe.sync({ alter: true });
    await RecipeTranslation.sync({ alter: true });

    console.log('✅  Toutes les tables créées avec succès');
    process.exit(0);
  } catch (err) {
    console.error('❌  Migration échouée:', err);
    process.exit(1);
  }
};

migrate();
