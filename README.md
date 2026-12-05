EventEase â€“ MERN Event Booking Platform
Intern: Maryam Butt
Project: EventEase
Stack: MongoDB, Express.js, React.js, Node.js
Frontend: https://eventease-7t9s.vercel.app/
Backend API: https://eventease-wl82.vercel.app/api
GitHub: https://github.com/maryam00420/eventease
1. Project Overview
EventEase is a web-based event discovery and booking application. It provides an interface for visitors to explore upcoming events, create an account, sign in, and view their bookings. The application uses a React/Vite frontend and an Express/Node.js backend connected to MongoDB.
2. Main Technologies
- MongoDB â€“ database for application data.
- Express.js â€“ backend routing and API handling.
- React.js â€“ frontend user interface.
- Node.js â€“ JavaScript runtime for the backend.
- Vite â€“ frontend development and build tool.
- Mongoose â€“ MongoDB object modelling.
- Axios â€“ frontend HTTP requests to the API.
- Vercel â€“ deployment platform.
- Git and GitHub â€“ source control and repository hosting.
3. Main Application Areas
- Explore events: homepage with event search and an upcoming-events section.
- Registration: account creation form with name, email and password fields.
- Login: sign-in form for existing users.
- My bookings: page for viewing the signed-in user's bookings.
- Admin area: event management interface; access is restricted to authorized administrators.
- Backend API: endpoints provide application data to the frontend.
4. Project Structure
The repository is organized into separate frontend and backend applications:
EventEase_Month3_MERN_Project/
â”œâ”€â”€ client/
â”‚   â”œâ”€â”€ src/
â”‚   â”‚   â”œâ”€â”€ api.js
â”‚   â”‚   â”œâ”€â”€ context/
â”‚   â”‚   â”œâ”€â”€ pages/
â”‚   â”‚   â””â”€â”€ ...
â”‚   â”œâ”€â”€ package.json
â”‚   â””â”€â”€ ...
â”œâ”€â”€ server/
â”‚   â”œâ”€â”€ api/
â”‚   â”œâ”€â”€ src/
â”‚   â”‚   â”œâ”€â”€ config/
â”‚   â”‚   â”œâ”€â”€ controllers/
â”‚   â”‚   â”œâ”€â”€ middleware/
â”‚   â”‚   â”œâ”€â”€ models/
â”‚   â”‚   â””â”€â”€ routes/
â”‚   â”œâ”€â”€ package.json
â”‚   â””â”€â”€ vercel.json
â””â”€â”€ README.md
5. Live Deployment
Part	URL
Frontend	https://eventease-7t9s.vercel.app/
Backend health	https://eventease-wl82.vercel.app/api/health
Events API	https://eventease-wl82.vercel.app/api/events
GitHub repository	https://github.com/maryam00420/eventease


The frontend is deployed as a Vite application. Its VITE_API_URL environment variable points to the deployed backend API. The backend is deployed separately and uses environment variables for its database connection, JWT configuration and frontend origin.
6. API Endpoints Verified
Method	Endpoint	Purpose / observed result
GET	/api/health	Health check returned {"status":"ok","app":"EventEase API"}.
GET	/api/events	Returned a JSON list of five event records during testing.
POST	/api/auth/register	Registration endpoint called by the frontend with name, email and password.
POST	/api/auth/login	Login endpoint called by the frontend with email and password.


The authentication endpoint paths and request fields above are taken from the frontend authentication context. The health and events responses were directly checked in the deployed backend.
7. Local Setup
Requirements
- Node.js and npm
- MongoDB connection string
- Git
Backend
Open a terminal in the server directory:
cd server
npm install
Create a .env file in server using the variable names expected by the backend:
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
PORT=5000
Start the backend using the script defined in server/package.json:
npm run dev
If the project does not define a dev script, use the start script listed in that package file.
Frontend
Open another terminal in the client directory:
cd client
npm install
Create client/.env:
VITE_API_URL=http://localhost:5000/api
Start the Vite development server:
npm run dev
Open the local URL printed by Vite in the terminal.
Never commit .env files, MongoDB credentials, JWT secrets, passwords or access tokens. Keep real secrets in Vercel Environment Variables.

8. Human Testing and Observed Results
The following checks were performed manually in a browser against the deployed application and API. This table records only the outcomes visible in the captured evidence.
Test	Action / page checked	Observed result
T01	Open deployed homepage	Homepage loaded and displayed the Explore interface and Upcoming events section.
T02	Open registration page	Account creation form displayed name, email and password fields.
T03	Open login page	Sign-in form displayed email and password fields.
T04	Open My bookings	Page loaded and displayed â€œNo bookings yet.â€
T05	Open admin page with the current account	Application displayed â€œAdmin access is required.â€
T06	Open backend health endpoint	API returned status ok and app name EventEase API.
T07	Open events API endpoint	API returned five event records in JSON.
T08	Check Vercel frontend deployment	Production deployment status displayed Ready.


Testing limitation: The screenshots confirm that the pages loaded and that the health and events endpoints responded. They do not, by themselves, prove a successful new-user registration, a successful login with a newly created account, a completed booking, or successful admin event creation. Those actions should only be marked as passed after their results are captured.
9. Screenshots
The screenshots below were captured from the actual EventEase deployment and backend during manual checking.
9.1 Homepage and event discovery

![Screenshot](docs/screenshots/01-homepage.png)

9.2 Registration page

![Screenshot](docs/screenshots/02-register-page.png)

9.3 Login page

![Screenshot](docs/screenshots/03-login-page.png)

9.4 My bookings

![Screenshot](docs/screenshots/04-my-bookings.png)

9.5 Admin access restriction

![Screenshot](docs/screenshots/05-admin-dashboard-access.png)

9.6 Backend health check

![Screenshot](docs/screenshots/06-backend-health-check.png)

9.7 Events API response

![Screenshot](docs/screenshots/07-events-api-response.png)

9.8 Vercel production deployment

![Screenshot](docs/screenshots/08-vercel-production-deployment.png)

10. Deployment Configuration Notes
- Frontend environment variable: VITE_API_URL
- Backend environment variables: MONGO_URI, JWT_SECRET, CLIENT_URL
- Frontend and backend are deployed as separate Vercel projects.
- The frontend must be redeployed after changing a Vite environment variable because Vite values are included at build time.
- The backend CORS origin must match the deployed frontend origin.
11. Challenges and Lessons Learned
- The frontend initially attempted to call localhost:5000 from the deployed website. A deployed browser cannot use the developer's local backend, so the frontend API base URL needed to point to the deployed backend.
- The frontend and backend required separate Vercel deployments and environment configuration.
- The backend serverless entry point needed to export the Express application for Vercel.
- Correct project directories and Git repository location were important when running commands and pushing changes.
- Environment variables must be configured in the correct Vercel project and environment.
12. Conclusion
EventEase demonstrates a MERN-based event discovery application with a deployed React frontend, Express API and MongoDB-backed event data. The deployed homepage, authentication screens, bookings page, admin access restriction, backend health endpoint and events API were manually inspected. Further end-to-end evidence can be added for registration, login, booking creation and authorized admin operations as those tests are completed

