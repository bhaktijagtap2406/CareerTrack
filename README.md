# CareerTrack – Job Application Tracker

CareerTrack is a MERN-stack application for tracking job applications in one place.

## Features

- User registration and login
- Password hashing with bcrypt
- JWT-based authentication
- Create, view, update and delete job applications
- Track application status: Applied, Interview, Selected and Rejected
- Store company, role, salary, application date, interview date and notes
- Search and filter applications
- Dashboard statistics
- User-specific application access

## Tech Stack

**Frontend:** React, Vite, CSS
**Backend:** Node.js, Express.js
**Database:** MongoDB Atlas, Mongoose
**Authentication:** JSON Web Tokens (JWT), bcryptjs

## Project Structure

```text
CareerTrack/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
└── frontend/
    ├── src/
    ├── package.json
    └── vite.config.js
```

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/bhaktijagtap2406/CareerTrack.git
cd CareerTrack
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory using `.env.example` as a template.

Set the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## API Routes

### Authentication

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Log in |

### Applications

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/applications` | Get user's applications |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

Application routes require a valid JWT Bearer token.

## Verification

- Frontend production build: passed.
- Backend JavaScript syntax checks: passed.
- Backend health endpoint: responded successfully.
- MongoDB Atlas connectivity: unresolved in the current development environment.
- Database-dependent workflows: not yet verified end-to-end.

## Development Notes

The project was developed with independent implementation and code-review assistance. Any AI-assisted suggestions were reviewed rather than assumed to be correct.

## Future Improvements

- Add automated backend tests.
- Complete end-to-end testing with a working database connection.
- Add deployment and live demo links.
