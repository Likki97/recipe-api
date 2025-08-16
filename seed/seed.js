require('dotenv').config();
const connectDB = require('../src/config/db');
const User = require('../src/models/User');
const Recipe = require('../src/models/Recipe');
const UserService = require('../src/services/UserService');

async function run() {
  await connectDB();
  await Promise.all([User.deleteMany({}), Recipe.deleteMany({})]);

  const { user: alice } = await UserService.register({
    name: 'Alice Baker',
    email: 'alice@example.com',
    password: 'password123'
  });
  const { user: bob } = await UserService.register({
    name: 'Bob Chef',
    email: 'bob@example.com',
    password: 'password123'
  });

  await Recipe.create([
    {
      title: 'Masala Dosa',
      description: 'Crispy dosa stuffed with spiced potato filling.',
      ingredients: ['Rice batter', 'Urad dal', 'Potatoes', 'Onions', 'Spices'],
      instructions: ['Soak and grind batter', 'Ferment', 'Cook filling', 'Spread dosa', 'Serve with chutney'],
      images: [],
      author: alice._id
    },
    {
      title: 'Paneer Butter Masala',
      description: 'Creamy tomato-based curry with paneer.',
      ingredients: ['Paneer', 'Tomatoes', 'Cream', 'Butter', 'Spices'],
      instructions: ['Make gravy', 'Add paneer', 'Simmer', 'Garnish with cream'],
      images: [],
      author: bob._id
    }
  ]);

  console.log('Seeded users:');
  console.log({ alice: alice.toJSON(), bob: bob.toJSON() });

  process.exit(0);
}

run().catch((e) => { console.error(e); process.exit(1); });
