import { Router } from "express";
import Event from "../models/Event.js";
import { protect, adminOnly } from "../middleware/auth.js";
const router = Router();
router.get("/", async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.search) filter.$or = [
      { title: { $regex: req.query.search, $options: "i" } },
      { city: { $regex: req.query.search, $options: "i" } },
      { category: { $regex: req.query.search, $options: "i" } }
    ];
    if (req.query.category && req.query.category !== "All") filter.category = req.query.category;
    res.json(await Event.find(filter).sort({ date: 1 }));
  } catch (e) { next(e); }
});
router.get("/:id", async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found." });
    res.json(event);
  } catch (e) { next(e); }
});
router.post("/", protect, adminOnly, async (req, res, next) => {
  try { res.status(201).json(await Event.create(req.body)); } catch (e) { next(e); }
});
router.put("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!event) return res.status(404).json({ message: "Event not found." });
    res.json(event);
  } catch (e) { next(e); }
});
router.delete("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found." });
    res.json({ message: "Event deleted." });
  } catch (e) { next(e); }
});
export default router;
