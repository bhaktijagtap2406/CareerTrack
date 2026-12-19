# CareerTrack – Job Application Tracker

CareerTrack is a MERN-stack application that helps users organize job applications, monitor their progress, and manage interview and follow-up dates.

## Features

- User registration and login
- Password hashing using bcrypt
- JWT-based authentication and protected API routes
- Create, view, update, and delete job applications
- Track application statuses: Applied, Interview, Selected, and Rejected
- Store company, role, salary, application date, interview date, follow-up date, and notes
- Search applications and filter by status
- Dashboard statistics and interview conversion estimate
- Smart Next Actions for interview preparation and follow-up reminders
- User-specific application access and data isolation

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Tokens, bcryptjs |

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

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or an accessible MongoDB connection string

### 1. Clone the repository

```bash
git clone https://github.com/bhaktijagtap2406/CareerTrack.git
cd CareerTrack
```

### 2. Configure and start the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory using `.env.example` as a reference.

Configure these variables:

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

### 3. Start the frontend

Open a second terminal:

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
| GET | `/api/applications` | Retrieve the logged-in user's applications |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

Application routes require a valid JWT Bearer token.

## Verification and Testing

The following checks were performed manually during development:

- Frontend production build completed successfully.
- Backend JavaScript syntax checks passed.
- MongoDB Atlas connection established successfully.
- User registration and login tested.
- Invalid registration inputs and duplicate email registration tested.
- Application creation, editing, status updates, and deletion tested.
- Search and status filters tested.
- Follow-up and interview date handling tested.
- Separate user accounts tested to verify application data isolation.

**Testing limitation:** These are manual functional checks. Automated backend and end-to-end test suites have not yet been implemented.

## Code0 Development Activities

Code0 was used as a development and code-review assistant. Its suggestions were reviewed and independently checked before being accepted.

### 1. Backend configuration review

- **Task:** Review the backend server setup, database configuration, and package dependencies.
- **Code0 contribution:** Assisted with reviewing the backend structure and configuration.
- **Independent verification:** Checked the server configuration, ran the backend, and verified the MongoDB connection.

### 2. User model implementation

- **Task:** Create the Mongoose user model with authentication-related functionality.
- **Code0 contribution:** Generated a user model implementation. Its direct file-writing attempt was unsuccessful, so the code was integrated manually.
- **Independent verification:** Checked password hashing, password comparison, and password exclusion from serialized user data. Tested registration and login.

### 3. Backend API and authentication review

- **Task:** Review the application controller, application model, application routes, and authentication middleware for potential issues.
- **Code0 contribution:** Identified areas to inspect, including token parsing, authentication configuration, and validation.
- **Independent verification:** Reviewed the suggestions against the actual implementation, checked the model validations and duplicate-email handling, made a token-parsing robustness improvement, and ran JavaScript syntax checks.

## Current Limitations and Future Improvements

- Automated backend and end-to-end tests are not yet implemented.
- The interview conversion figure reflects current application statuses, not historical status transitions.
- Smart Next Actions are in-app guidance; they do not send external notifications.
- Deployment and a live demo are not currently provided.
