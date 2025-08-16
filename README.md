# Recipe Sharing Platform API

A clean, OOP-flavoured REST API using **Node.js + Express + MongoDB (Mongoose)** with **JWT auth**.

## Quick Start

```bash
# 1) Clone & install
npm install

# 2) Configure env
cp .env.example .env
# Fill MONGO_URI + JWT_SECRET in .env

# 3) Run locally
npm run dev

# 4) Seed sample data (optional)
npm run seed
```

- Base URL (local): `http://localhost:8080/`
- Health: `GET /`

## OOP Design
- `UserService` class: registration, login, profile read/update, token generation.
- `RecipeService` class: encapsulated CRUD for recipes (+ pagination & search).
- Routes use class methods; DB access is encapsulated within services.

## Endpoints

### Auth
- `POST /api/auth/register` — `{ name, email, password }` → `{ user, token }`
- `POST /api/auth/login` — `{ email, password }` → `{ user, token }`
- `GET /api/auth/me` — `Authorization: Bearer <token>` → `{ user }`
- `PATCH /api/auth/me` — body may include `{ name, bio, avatarUrl, password }` → `{ user }`

### Recipes
- `GET /api/recipes` — list public recipes with `?page=1&limit=10&q=search`
- `GET /api/recipes/:id` — get by id
- `GET /api/recipes/mine` — list authenticated user's recipes
- `POST /api/recipes` — create (auth). Body: 
  ```json
  {
    "title": "Veg Pulao",
    "description": "Aromatic rice",
    "ingredients": ["Rice", "Veggies", "Spices"],
    "instructions": ["Rinse rice", "Saute", "Cook"],
    "images": ["https://..."]
  }
  ```
- `PATCH /api/recipes/:id` — update (auth, owner only)
- `DELETE /api/recipes/:id` — delete (auth, owner only)

## cURL Smoke Tests

```bash
# Register
curl -s -X POST http://localhost:8080/api/auth/register  -H "Content-Type: application/json"  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Login
TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/login  -H "Content-Type: application/json"  -d '{"email":"test@example.com","password":"password123"}' | jq -r .token)

# Create recipe
curl -s -X POST http://localhost:8080/api/recipes  -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN"  -d '{"title":"Upma","ingredients":["Rava","Onion"],"instructions":["Roast","Cook"]}'

# List
curl -s http://localhost:8080/api/recipes

# Me
curl -s -H "Authorization: Bearer $TOKEN" http://localhost:8080/api/auth/me
```

## Deploy (Render + MongoDB Atlas)

1. **Push to GitHub**  
   ```bash
   git init
   git add .
   git commit -m "feat: recipe api"
   git branch -M main
   git remote add origin https://github.com/<your-username>/recipe-api.git
   git push -u origin main
   ```

2. **Create MongoDB Atlas**  
   - Create a free cluster → Database Access: create user, Network Access: allow your IP + 0.0.0.0/0 (temporary).  
   - Get connection string; put in Render as `MONGO_URI`.

3. **Render Web Service**  
   - New → Web Service → Connect your repo.  
   - Environment: `NODE_VERSION=18`, `MONGO_URI=<atlas>`, `JWT_SECRET=<random>`.  
   - Build command: *(leave empty, Render installs automatically)*  
   - Start command: `npm start`.

4. **Test live** with the same cURL commands, replacing base URL with your Render URL.

## Notes
- Images are accepted as URLs (array of strings) for simplicity.
- Passwords are hashed with bcrypt.
- JWT expires in 7 days.
- Node >= 18 recommended.

---

MIT License
