import mongoose from "mongoose";

const favoriteSchema = new mongoose.Schema({
  trackId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  artist: { type: String, required: true },
  album: { type: String },
  previewUrl: { type: String },
  imageUrl: { type: String },
  addedAt: { type: Date, default: Date.now },
});

const Favorite = mongoose.model("Favorite", favoriteSchema);
export default Favorite;
