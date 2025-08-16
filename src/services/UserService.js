const jwt = require('jsonwebtoken');
const User = require('../models/User');

class UserService {
  static signToken(user) {
    const payload = { sub: user._id, email: user.email, name: user.name };
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
  }

  static async register({ name, email, password }) {
    if (!name || !email || !password) {
      const err = new Error('name, email, password are required');
      err.status = 400;
      throw err;
    }
    const existing = await User.findOne({ email });
    if (existing) {
      const err = new Error('Email already in use');
      err.status = 400;
      throw err;
    }
    const user = new User({ name, email, password });
    await user.save();
    const token = this.signToken(user);
    return { user, token };
  }

  static async login({ email, password }) {
    if (!email || !password) {
      const err = new Error('email and password are required');
      err.status = 400;
      throw err;
    }
    const user = await User.findOne({ email });
    if (!user) {
      const err = new Error('Invalid credentials');
      err.status = 401;
      throw err;
    }
    const ok = await user.comparePassword(password);
    if (!ok) {
      const err = new Error('Invalid credentials');
      err.status = 401;
      throw err;
    }
    const token = this.signToken(user);
    return { user, token };
  }

  static async getProfile(userId) {
    const user = await User.findById(userId);
    if (!user) {
      const err = new Error('User not found');
      err.status = 404;
      throw err;
    }
    return user;
  }

  static async updateProfile(userId, data) {
    const allowed = ['name', 'bio', 'avatarUrl', 'password'];
    const updates = {};
    for (const key of allowed) if (data[key] !== undefined) updates[key] = data[key];
    const user = await User.findById(userId);
    if (!user) {
      const err = new Error('User not found');
      err.status = 404;
      throw err;
    }
    Object.assign(user, updates);
    await user.save(); // will hash password if changed
    return user;
  }
}

module.exports = UserService;
