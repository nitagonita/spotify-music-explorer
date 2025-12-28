import express from "express";
import mongoose from "mongoose";
import Favorite from "../models/Favorite.js";

const router = express.Router();

/**
 * GET /api/favorites
 * Ambil semua favorite, urut dari terbaru ke terlama
 */
router.get("/", async (req, res) => {
  try {
    const favorites = await Favorite.find().sort({ addedAt: -1 });
    return res.json(favorites);
  } catch (err) {
    return res.status(500).json({
      error: "Database error",
      details: err.message,
    });
  }
});

/**
 * BONUS C
 * GET /api/favorites/:id
 * Ambil satu favorite berdasarkan MongoDB _id
 */
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Validasi format MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid favorite id" });
    }

    const favorite = await Favorite.findById(id);

    if (!favorite) {
      return res.status(404).json({ error: "Favorite not found" });
    }

    return res.json(favorite);
  } catch (err) {
    return res.status(500).json({
      error: "Database error",
      details: err.message,
    });
  }
});

/**
 * POST /api/favorites
 * Simpan lagu ke favorites (cegah duplikat pakai trackId)
 */
router.post("/", async (req, res) => {
  try {
    const { trackId, name, artist, album, previewUrl, imageUrl } = req.body;

    // Validasi minimal sesuai rubric
    if (!trackId || !name || !artist) {
      return res.status(400).json({
        error: "trackId, name, artist are required",
      });
    }

    // Cek apakah track sudah pernah difavoritkan
    const exists = await Favorite.findOne({ trackId });
    if (exists) {
      return res.status(400).json({ error: "Already favorited" });
    }

    // Buat dokumen baru
    const created = await Favorite.create({
      trackId,
      name,
      artist,
      album,
      previewUrl,
      imageUrl,
    });

    return res.status(201).json(created);
  } catch (err) {
    // Antisipasi error unique index (race condition)
    if (err.code === 11000) {
      return res.status(400).json({
        error: "Already favorited (duplicate trackId)",
      });
    }

    return res.status(500).json({
      error: "Database error",
      details: err.message,
    });
  }
});

/**
 * DELETE /api/favorites/:id
 * Hapus satu favorite berdasarkan MongoDB _id
 */
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Validasi ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid favorite id" });
    }

    const deleted = await Favorite.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Favorite not found" });
    }

    return res.json({ message: "Deleted successfully" });
  } catch (err) {
    return res.status(500).json({
      error: "Database error",
      details: err.message,
    });
  }
});

export default router;
