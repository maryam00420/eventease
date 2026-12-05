# EventEase — Event Booking & Management Platform

## 1. Project Overview

EventEase is a MERN Stack-based Event Booking and Management Platform developed as a Month 3 project.

The application allows users to explore upcoming events, search for events, create accounts, log in, and manage their bookings.

It also provides an admin dashboard where authorized administrators can manage events.

The project uses React and Vite for the frontend, Node.js and Express.js for the backend, and MongoDB for database management.

## 2. Main Technologies

| Technology | Purpose |
|---|---|
| MongoDB | Database for application data |
| Express.js | Backend routing and API handling |
| React.js | Frontend user interface |
| Node.js | JavaScript runtime for backend |
| Vite | Frontend development and build tool |
| Mongoose | MongoDB object modeling |
| Axios | Frontend HTTP requests to the API |
| JWT | User authentication |
| bcryptjs | Password hashing |
| Vercel | Deployment platform |
| Git and GitHub | Version control and repository hosting |

## 3. Main Application Areas

- **Explore Events:** Homepage with event search and an upcoming-events section.
- **Registration:** Account creation form with name, email, and password fields.
- **Login:** Sign-in form for existing users.
- **My Bookings:** Page for viewing the signed-in user's bookings.
- **Admin Area:** Event management interface with access restricted to authorized administrators.
- **Backend API:** Endpoints provide application data to the frontend.

## 4. Project Structure

The repository is organized into separate frontend and backend applications:

```text
EventEase_Month3_MERN_Project/
├── client/
│   ├── src/
│   │   ├── api.js
│   │   ├── context/
│   │   ├── pages/
│   │   └── ...
│   ├── package.json
│   └── ...
├── server/
│   ├── api/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   └── routes/
│   ├── package.json
│   └── vercel.json
├── docs/
│   └── screenshots/
├── postman/
├── README.md
└── .gitignore
```

## 5. Live Deployment

| Part | URL |
|---|---|
| Frontend | https://eventease-7t9s.vercel.app/ |
| Backend Health | https://eventease-wl82.vercel.app/api/health |
| Events API | https://eventease-wl82.vercel.app/api/events |
| GitHub Repository | https://github.com/maryam00420/eventease |

The frontend is deployed as a Vite application. Its `VITE_API_URL` environment variable points to the deployed backend API.

The backend is deployed separately and uses environment variables for its database connection, JWT configuration, and