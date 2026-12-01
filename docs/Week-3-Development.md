# Week 3 — Full-Stack Development

## Frontend
- Created a React application using Vite.
- Built navigation, event listing, event details, authentication, booking history, and admin screens.
- Used React state and effects for form handling and API data.
- Used React Router for client-side navigation.
- Used Axios for API requests and bearer token attachment.

## Backend
- Created an Express server and REST routes.
- Added Mongoose models for users, events, and bookings.
- Added registration and login using bcryptjs and JWT.
- Added event CRUD endpoints with admin authorization.
- Added booking endpoint with quantity and capacity checks.

## Integration
The frontend calls the Express API using the URL in `VITE_API_URL`. The backend reads `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` from its `.env` file.
