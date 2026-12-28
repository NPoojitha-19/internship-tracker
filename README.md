# Internship Tracker
Students applying to many internships lose track of deadlines and stages. This app keeps them in one place.

## Features
Add and delete applications, update status, filter by status, deadlines and notes, validation and error messages.

## Tech and architecture
React (Vite) -> Express REST API -> Mongoose -> MongoDB
`client/` holds the UI, `server/src/` the API and model, `server/tests/` the API tests.

| Method | Route | Purpose |
|---|---|---|
| GET | /api/applications?status= | List |
| POST | /api/applications | Create |
| PUT | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Setup
Needs Node 18+ and MongoDB (local or Atlas).

    cd server && npm install && cp .env.example .env && npm run dev
    cd client && npm install && npm run dev   # second terminal

Open http://localhost:5173. Run tests with `cd server && npm test`.

## Screenshots

### Internship Tracker Dashboard

![Internship Tracker Dashboard](screenshots/internship-tracker.png)

## Known limitations
No login (all users share one list), no pagination, no editing of company/role/deadline/notes in the UI, no frontend tests.

## AI development experience
TODO: 3–5 real Code0 tasks. For each: what I asked, how it helped, what I checked myself, outcome.
