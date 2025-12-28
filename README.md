# Spotify Music Explorer API

Backend-only REST API that searches Spotify tracks and saves favorite tracks to MongoDB Atlas.

## Features (Required)

- Search Spotify tracks
- Save favorites to MongoDB Atlas
- List favorites
- Delete favorites

## Bonus

- Get a single favorite by MongoDB `_id` (`GET /api/favorites/:id`)

---

## Tech Stack

- Node.js (Express)
- MongoDB Atlas + Mongoose
- Spotify Web API (Client Credentials OAuth)

---

## Setup

### 1) Install dependencies

```bash
npm install
2) Create .env
Create a .env file in the project root:

env
Copy code
PORT=3000
MONGODB_URI=your_mongodb_atlas_connection_string
SPOTIFY_CLIENT_ID=your_spotify_client_id
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
Note: Do NOT commit .env to GitHub.

3) Run the server
Development:

bash
Copy code
npm run dev
Production:

bash
Copy code
npm start
Server should run at:

http://localhost:3000

API Endpoints
Root (API info)
GET /

Returns API info + list of endpoints

Search Spotify
GET /api/search?q=beatles

Returns an array of simplified track objects

Example:

bash
Copy code
curl "http://localhost:3000/api/search?q=beatles"
Favorites
Get all favorites
GET /api/favorites

Example:

bash
Copy code
curl "http://localhost:3000/api/favorites"
Get favorite by id (Bonus)
GET /api/favorites/:id

Returns a single favorite document

400 if id is invalid

404 if not found

Example:

bash
Copy code
curl "http://localhost:3000/api/favorites/000000000000000000000000"
Save a favorite
POST /api/favorites

Required fields: trackId, name, artist

Prevents duplicates by trackId

Example:

bash
Copy code
curl -X POST "http://localhost:3000/api/favorites" \
  -H "Content-Type: application/json" \
  -d '{
    "trackId": "1ABegtCPBMMJaMpfDyATjE",
    "name": "Birthday - Remastered 2009",
    "artist": "The Beatles",
    "album": "The Beatles (Remastered)",
    "previewUrl": "",
    "imageUrl": ""
  }'
Delete a favorite
DELETE /api/favorites/:id

Example:

bash
Copy code
curl -X DELETE "http://localhost:3000/api/favorites/000000000000000000000000"
Project Structure
pgsql
Copy code
spotify-music-explorer/
├── server.js
├── package.json
├── .env (not committed)
├── .env.example
├── .gitignore
├── routes/
│   ├── search.js
│   └── favorites.js
├── models/
│   └── Favorite.js
└── config/
    └── spotify.js
```
