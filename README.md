# CareerTrack – Job Application Tracker

CareerTrack is a full-stack MERN application that helps users organize job applications, monitor their progress, and manage interview and follow-up dates through a centralized dashboard.

## Live Demo

- **Frontend:** https://careertrack-8bzr.onrender.com
- **Backend API:** https://careertrack-api-nik3.onrender.com
- **GitHub Repository:** https://github.com/bhaktijagtap2406/CareerTrack

## Features

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication and protected API routes.
- Create, view, update, and delete job applications.
- Track application statuses: Applied, Interview, Selected, and Rejected.
- Store company, role, salary, application date, interview date, follow-up date, and notes.
- Search applications by company or role.
- Filter applications by status.
- Dashboard statistics and interview conversion estimate.
- Smart Next Actions for interview preparation and follow-up reminders.
- User-specific application access and data isolation.
- Responsive dashboard interface.

## Screenshots

Screenshots of the application interface are available in the [`docs/screenshots/`](docs/screenshots/) directory.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Tokens, bcryptjs |
| Deployment | Render |
| Version Control | Git, GitHub |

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
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
└── docs/
    └── screenshots/
```

## Setup Instructions

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or an accessible MongoDB connection string
- Git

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

Configure the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Start the backend:

```bash
npm run dev
```

The backend API runs at:

`http://localhost:5000`

### 3. Configure and start the frontend

Open a second terminal and navigate to the project directory:

```bash
cd CareerTrack/frontend
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Routes

### Authentication

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in an existing user |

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
- Production frontend and backend integration tested.

**Testing limitation:** These are manual functional checks. Automated backend and end-to-end test suites have not yet been implemented.

## Code0 Development Activities

Code0 was used as a development and code-review assistant. Its suggestions were reviewed and independently checked before being accepted.

### 1. Backend Configuration Review

- **Task:** Review the backend server setup, database configuration, and package dependencies.
- **Code0 contribution:** Assisted with reviewing the backend structure and configuration.
- **Independent verification:** Checked the server configuration, ran the backend, and verified the MongoDB connection.

### 2. User Model Implementation

- **Task:** Create the Mongoose user model with authentication-related functionality.
- **Code0 contribution:** Generated a user model implementation. Its direct file-writing attempt was unsuccessful, so the code was integrated manually.
- **Independent verification:** Checked password hashing, password comparison, and password exclusion from serialized user data. Tested registration and login.

### 3. Backend API and Authentication Review

- **Task:** Review the application controller, application model, application routes, and authentication middleware for potential issues.
- **Code0 contribution:** Identified areas to inspect, including token parsing, authentication configuration, and validation.
- **Independent verification:** Reviewed suggestions against the implementation, checked model validations and duplicate-email handling, made a token-parsing robustness improvement, and ran JavaScript syntax checks.

## Deployment

CareerTrack is deployed using Render.

- **Frontend:** Render Static Site.
- **Backend:** Render Web Service.
- **Database:** MongoDB Atlas.
- **Environment variables:** Configured through Render's environment settings.

The frontend communicates with the deployed backend through the `VITE_API_URL` environment variable.

## Current Limitations

- Automated backend and end-to-end tests are not yet implemented.
- The interview conversion estimate reflects current application statuses, not historical status transitions.
- Smart Next Actions provide in-app guidance and do not send external notifications.

## Future Improvements

- Calendar view for interviews and follow-ups.
- CSV export of application records.
- Advanced analytics and visual reports.
- Notification center for upcoming reminders.
- Kanban-style application pipeline.
- Automated backend and end-to-end testing.

## Author

Developed as a full-stack MERN project.
