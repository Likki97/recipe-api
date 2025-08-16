const router = require('express').Router();
const UserService = require('../services/UserService');
const auth = require('../middleware/auth');

router.post('/register', async (req, res, next) => {
  try {
    const { user, token } = await UserService.register(req.body);
    res.status(201).json({ user, token });
  } catch (e) { next(e); }
});

router.post('/login', async (req, res, next) => {
  try {
    const { user, token } = await UserService.login(req.body);
    res.json({ user, token });
  } catch (e) { next(e); }
});

router.get('/me', auth, async (req, res, next) => {
  try {
    const user = await UserService.getProfile(req.user.id);
    res.json({ user });
  } catch (e) { next(e); }
});

router.patch('/me', auth, async (req, res, next) => {
  try {
    const user = await UserService.updateProfile(req.user.id, req.body);
    res.json({ user });
  } catch (e) { next(e); }
});

module.exports = router;
