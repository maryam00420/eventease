# Week 1 — Project Planning & Design

## Project
EventEase is a web-based event discovery and booking platform. It helps people find events by title, category, or city and reserve tickets online.

## Problem statement
Event information is often spread across different pages and social posts. Users need one organized place to discover events and manage their bookings.

## Objectives
- Build a responsive event discovery website.
- Provide secure registration and login.
- Allow users to search and view event details.
- Allow authenticated users to reserve tickets.
- Provide admin-only event management.
- Connect React to a REST API backed by MongoDB.

## User roles
- Visitor: browse and search events, view details.
- Registered user: book events and view personal bookings.
- Admin: create and delete events (API also supports updates).

## Functional requirements
1. Register and login with email/password.
2. Search events by title, city, or category.
3. View a single event and its details.
4. Book one or more tickets while capacity permits.
5. View the current user's bookings.
6. Admin can create, update, and delete events.

## Non-functional requirements
- Responsive layout and clear navigation.
- Passwords hashed with bcrypt.
- Protected endpoints use JWT.
- Server-side validation and useful error messages.
- Secrets stored in environment variables.

## Main user flow
Browse events → Search/filter → Open event → Login/register if needed → Select ticket quantity → Confirm booking → View My bookings.

## Data entities
User, Event, Booking. Relationships: one user can have many bookings; one event can have many bookings.
