# Notes Manager - Backend

## Setup
1. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
2. `npm install`
3. `npm run dev` (requires nodemon) or `npm start`

## API
- POST /api/auth/register
- POST /api/auth/login
- POST /api/notes
- GET /api/notes
- PUT /api/notes/:id
- DELETE /api/notes/:id
- GET /api/notes/all (admin)
