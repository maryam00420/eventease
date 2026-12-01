import { Router } from "express";
import Booking from "../models/Booking.js";
import Event from "../models/Event.js";
import { protect } from "../middleware/auth.js";
const router = Router();
router.post("/", protect, async (req, res, next) => {
  try {
    const tickets = Number(req.body.tickets);
    if (!Number.isInteger(tickets) || tickets < 1) return res.status(400).json({ message: "Enter a valid ticket quantity." });
    const event = await Event.findById(req.body.eventId);
    if (!event) return res.status(404).json({ message: "Event not found." });
    const already = await Booking.findOne({ user: req.user._id, event: event._id, status: "confirmed" });
    if (already) return res.status(409).json({ message: "You have already booked this event." });
    const booked = await Booking.aggregate([{ $match: { event: event._id, status: "confirmed" } }, { $group: { _id: null, count: { $sum: "$tickets" } } }]);
    if ((booked[0]?.count || 0) + tickets > event.capacity) return res.status(400).json({ message: "Not enough tickets available." });
    res.status(201).json(await Booking.create({ user: req.user._id, event: event._id, tickets, total: tickets * event.price }));
  } catch (e) { next(e); }
});
router.get("/my", protect, async (req, res, next) => {
  try { res.json(await Booking.find({ user: req.user._id }).populate("event").sort({ createdAt: -1 })); }
  catch (e) { next(e); }
});
export default router;
