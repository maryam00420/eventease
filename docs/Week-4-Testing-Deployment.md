# Week 4 — Testing, Deployment & Submission

## Manual test checklist
- [ ] API health endpoint returns status ok.
- [ ] A new user can register.
- [ ] A registered user can log in.
- [ ] Incorrect credentials are rejected.
- [ ] Event list and search load.
- [ ] Event details display.
- [ ] Unauthenticated booking is redirected to login.
- [ ] Authenticated user can book tickets.
- [ ] User can view own bookings.
- [ ] Non-admin cannot create or delete events.
- [ ] Admin can create and delete events.
- [ ] Layout works on desktop and mobile.

## Local deployment steps
1. Install Node.js 18+ and start MongoDB.
2. Configure `server/.env` using `.env.example`.
3. Run `npm install` and `npm run dev` inside `server/`.
4. Configure `client/.env` using `.env.example`.
5. Run `npm install` and `npm run dev` inside `client/`.
6. Build frontend using `npm run build` inside `client/`.

## Cloud deployment plan
- Frontend: Vercel or Netlify.
- Backend: Render or another Node-compatible host.
- Database: MongoDB Atlas.
- Set environment variables in the hosting dashboards; never upload `.env`.

## Submission items
- Source code for frontend and backend.
- Planning, architecture, development, and testing documents.
- API collection.
- Screenshots of homepage, event listing, details, register, login, booking, and admin panel.
