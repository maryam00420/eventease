# Week 2 — Architecture & Database Design

## Architecture
React (Vite) → Axios HTTP requests → Express REST API → Mongoose models → MongoDB.

## Collections

### User
- name: String
- email: String (unique)
- password: String (bcrypt hash)
- role: user | admin

### Event
- title, description, category
- venue, city, date
- price, capacity, image

### Booking
- user: reference to User
- event: reference to Event
- tickets, total, status
- createdAt / updatedAt

## API endpoint plan
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | /api/auth/register | Public | Create account |
| POST | /api/auth/login | Public | Authenticate |
| GET | /api/auth/me | User | Current profile |
| GET | /api/events | Public | List/search events |
| GET | /api/events/:id | Public | Event details |
| POST | /api/events | Admin | Create event |
| PUT | /api/events/:id | Admin | Update event |
| DELETE | /api/events/:id | Admin | Delete event |
| POST | /api/bookings | User | Book tickets |
| GET | /api/bookings/my | User | List own bookings |

## Security
Passwords are hashed using bcryptjs. JWT tokens expire after seven days. Protected routes validate the bearer token, and admin routes check the user's role. Never commit `.env` files or share production secrets.
