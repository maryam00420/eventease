
import mongoose from "mongoose";
import dotenv from "dotenv";
import Event from "./models/Event.js";

dotenv.config();

const events = [
  {
    title: "Tech Innovation Summit 2026",
    description: "Explore modern technology, artificial intelligence, web development and future innovations.",
    category: "Technology",
    venue: "Convention Center",
    city: "Islamabad",
    date: new Date("2026-12-20"),
    price: 1500,
    capacity: 100,
    image: ""
  },
  {
    title: "Music Night 2026",
    description: "Enjoy a memorable evening with live music and entertainment.",
    category: "Music",
    venue: "Alhamra Arts Council",
    city: "Lahore",
    date: new Date("2026-12-25"),
    price: 1000,
    capacity: 150,
    image: ""
  },
  {
    title: "Creative Business Workshop",
    description: "Learn business planning, marketing strategies and entrepreneurship skills.",
    category: "Business",
    venue: "Community Hall",
    city: "Jhelum",
    date: new Date("2027-01-10"),
    price: 500,
    capacity: 50,
    image: ""
  },
  {
    title: "Web Development Bootcamp",
    description: "Learn HTML, CSS, JavaScript and React through practical activities.",
    category: "Education",
    venue: "Online",
    city: "Online",
    date: new Date("2027-01-15"),
    price: 800,
    capacity: 80,
    image: ""
  },
  {
    title: "Food and Cultural Festival",
    description: "Enjoy delicious food, cultural activities and traditional entertainment.",
    category: "Festival",
    venue: "Jinnah Park",
    city: "Rawalpindi",
    date: new Date("2027-01-20"),
    price: 300,
    capacity: 200,
    image: ""
  }
];

try {
  await mongoose.connect(process.env.MONGO_URI);

  await Event.deleteMany({});
  await Event.insertMany(events);

  console.log("5 sample events added successfully!");
} catch (error) {
  console.error("Error adding events:", error);
} finally {
  await mongoose.disconnect();
}
