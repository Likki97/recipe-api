const router = require('express').Router();
const RecipeService = require('../services/RecipeService');
const auth = require('../middleware/auth');


router.get('/mine', auth, async (req, res, next) => {
  try {
    const data = await RecipeService.listMyRecipes(req.user.id, req.query);
    res.json(data);
  } catch (e) { next(e); }
});


router.get('/', async (req, res, next) => {
  try {
    const data = await RecipeService.listRecipes(req.query);
    res.json(data);
  } catch (e) { next(e); }
});


router.post('/', auth, async (req, res, next) => {
  try {
    const recipe = await RecipeService.createRecipe(req.user.id, req.body);
    res.status(201).json({ recipe });
  } catch (e) { next(e); }
});


router.get('/:id', async (req, res, next) => {
  try {
    const recipe = await RecipeService.getRecipeById(req.params.id);
    res.json({ recipe });
  } catch (e) { next(e); }
});


router.patch('/:id', auth, async (req, res, next) => {
  try {
    const recipe = await RecipeService.updateRecipe(req.user.id, req.params.id, req.body);
    res.json({ recipe });
  } catch (e) { next(e); }
});


router.delete('/:id', auth, async (req, res, next) => {
  try {
    const result = await RecipeService.deleteRecipe(req.user.id, req.params.id);
    res.json(result);
  } catch (e) { next(e); }
});

module.exports = router;
