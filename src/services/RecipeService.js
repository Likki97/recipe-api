const Recipe = require('../models/Recipe');

class RecipeService {
  static async createRecipe(authorId, { title, description = '', ingredients = [], instructions = [], images = [] }) {
    if (!title) {
      const err = new Error('title is required');
      err.status = 400;
      throw err;
    }
    const recipe = await Recipe.create({ title, description, ingredients, instructions, images, author: authorId });
    return recipe;
  }

  static async getRecipeById(id) {
    const recipe = await Recipe.findById(id).populate('author', 'name email');
    if (!recipe) {
      const err = new Error('Recipe not found');
      err.status = 404;
      throw err;
    }
    return recipe;
  }

  static async listRecipes({ page = 1, limit = 10, q = '' }) {
    page = Number(page);
    limit = Number(limit);
    const filter = q ? { title: { $regex: q, $options: 'i' } } : {};
    const [items, total] = await Promise.all([
      Recipe.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).populate('author', 'name email'),
      Recipe.countDocuments(filter),
    ]);
    return { items, page, limit, total, pages: Math.ceil(total / limit) };
  }

  static async listMyRecipes(authorId, { page = 1, limit = 10 }) {
    page = Number(page);
    limit = Number(limit);
    const filter = { author: authorId };
    const [items, total] = await Promise.all([
      Recipe.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Recipe.countDocuments(filter),
    ]);
    return { items, page, limit, total, pages: Math.ceil(total / limit) };
  }

  static async updateRecipe(authorId, id, data) {
    const recipe = await Recipe.findById(id);
    if (!recipe) {
      const err = new Error('Recipe not found');
      err.status = 404;
      throw err;
    }
    if (recipe.author.toString() !== authorId) {
      const err = new Error('Forbidden');
      err.status = 403;
      throw err;
    }
    const allowed = ['title', 'description', 'ingredients', 'instructions', 'images'];
    for (const key of allowed) if (data[key] !== undefined) recipe[key] = data[key];
    await recipe.save();
    return recipe;
  }

  static async deleteRecipe(authorId, id) {
    const recipe = await Recipe.findById(id);
    if (!recipe) {
      const err = new Error('Recipe not found');
      err.status = 404;
      throw err;
    }
    if (recipe.author.toString() !== authorId) {
      const err = new Error('Forbidden');
      err.status = 403;
      throw err;
    }
    await recipe.deleteOne();
    return { success: true };
  }
}

module.exports = RecipeService;
