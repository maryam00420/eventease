
import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  venue: { type: String, required: true },
  city: { type: String, required: true },
  date: { type: Date, required: true },
  price: { type: Number, required: true, min: 0 },
  capacity: { type: Number, required: true, min: 1 },
  image: { type: String, default: "" }
}, { timestamps: true });

export default mongoose.model("Event", eventSchema);
