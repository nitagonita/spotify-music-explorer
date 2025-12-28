import express from "express";
import { getSpotifyToken } from "../config/spotify.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const q = req.query.q;
    if (!q)
      return res.status(400).json({ error: "Missing query parameter: q" });

    const token = await getSpotifyToken();

    const url = new URL("https://api.spotify.com/v1/search");
    url.searchParams.set("q", q);
    url.searchParams.set("type", "track");
    url.searchParams.set("limit", "10");

    const resp = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (resp.status === 429) {
      return res
        .status(429)
        .json({ error: "Rate limited by Spotify. Try again later." });
    }
    if (!resp.ok) {
      const text = await resp.text();
      return res
        .status(500)
        .json({ error: "Spotify API error", details: text });
    }

    const data = await resp.json();
    const items = data?.tracks?.items || [];

    const simplified = items.map((t) => ({
      id: t.id,
      name: t.name,
      artist: t.artists?.[0]?.name || "",
      album: t.album?.name || "",
      preview_url: t.preview_url,
      image: t.album?.images?.[0]?.url || "",
    }));

    res.json(simplified);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

export default router;
