import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import searchRouter from "./routes/search.js";
import favoritesRouter from "./routes/favorites.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// 🔎 Log every request (helps debugging)
app.use((req, res, next) => {
  console.log(`➡️ ${req.method} ${req.originalUrl}`);
  next();
});

// ✅ Handle invalid JSON body (prevents long stack traces)
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    console.log(`❌ Invalid JSON body on: ${req.method} ${req.originalUrl}`);
    return res.status(400).json({ error: "Invalid JSON body" });
  }
  next(err);
});

// Root route (Postman test expects `endpoints`)
app.get("/", (req, res) => {
  res.json({
    message: "Spotify Music Explorer API",
    endpoints: {
      search: "GET /api/search?q=beatles",
      favorites: {
        list: "GET /api/favorites",
        detail: "GET /api/favorites/:id",
        create: "POST /api/favorites",
        delete: "DELETE /api/favorites/:id",
      },
    },
  });
});

// Routes
app.use("/api/search", searchRouter);
app.use("/api/favorites", favoritesRouter);

// 404 handler (after routes)
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Start + DB connect
const PORT = process.env.PORT || 3000;

async function start() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI missing in .env");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("✅ MongoDB connected");
    console.log("Connected to host:", mongoose.connection.host);
    console.log("Database name:", mongoose.connection.name);

    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ Startup error:", err.message);
    process.exit(1);
  }
}

start();
