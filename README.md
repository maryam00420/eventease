# EventEase — Event Booking & Management Platform

A full-stack MERN application created as an alternative Month 3 project. Users can register/login, browse and search events, view details, and book events. Admin users can create, update, and delete events.

## Technology
- Frontend: React + Vite + React Router
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Authentication: JWT + bcryptjs
- API client: Axios
- Styling: Custom CSS

## Project structure
- `client/` React frontend
- `server/` Express API and MongoDB models
- `docs/` planning, architecture, testing and weekly reports
- `postman/` API collection

## Run locally
Requirements: Node.js 18+ and MongoDB (local or Atlas).

1. Open a terminal in `server/`:
   - `npm install`
   - Copy `.env.example` to `.env`
   - Set `MONGO_URI` and a long random `JWT_SECRET`
   - `npm run dev`
2. Open another terminal in `client/`:
   - `npm install`
   - Copy `.env.example` to `.env`
   - `npm run dev`
3. Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Demo admin
Register a user normally, then set that user's `role` to `admin` in the MongoDB `users` collection to access event management. Do not expose admin registration publicly.

## API
Base URL: `http://localhost:5000/api`
- `POST /auth/register`
- `POST /auth/login`
- `GET /events`
- `GET /events/:id`
- `POST /events` (admin)
- `PUT /events/:id` (admin)
- `DELETE /events/:id` (admin)
- `POST /bookings` (authenticated)
- `GET /bookings/my` (authenticated)

## Notes
This is a learning project starter, not a production-hardened ticketing system. Configure secrets privately and validate deployment settings before going live.
