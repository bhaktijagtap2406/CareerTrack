# CareerTrack – Job Application Tracker

CareerTrack is a full-stack MERN application that helps users organize job applications, monitor their progress, and manage interview and follow-up dates through a centralized dashboard.

## Live Demo

- **Frontend:** https://careertrack-8bzr.onrender.com
- **Backend API:** https://careertrack-api-nik3.onrender.com
- **GitHub Repository:** https://github.com/bhaktijagtap2406/CareerTrack

## Features

### Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication and protected API routes.
- User-specific application access and data isolation.

### Application Management
- Create, view, update, and delete job applications.
- Track application statuses: Applied, Interview, Selected, and Rejected.
- Store company, role, salary, application date, interview date, follow-up date, and notes.
- Search applications by company or role.
- Filter applications by status.

### Dashboard and Analytics
- Overview of job applications.
- Application statistics and interview conversion estimate.
- Application progress monitoring.
- Smart Next Actions for interview preparation and follow-up guidance.
- Follow-up questions for applications requiring updates.

### Interview Follow-up Workflow
- Users are prompted to check whether they received an interview call after applying.
- If the answer is yes, they can enter the interview date.
- After the scheduled interview, users can record whether they received a result.
- Users can mark the outcome as Selected or Rejected.
- If there is no update, another follow-up is scheduled automatically.
- Follow-up stages and dates are stored in MongoDB and persist across sessions.

### Navigation and Interface
- Home page accessible from the sidebar without logging out.
- Navigation between Home, Dashboard, and Applications.
- Dashboard and Applications switching through the main interface.
- Responsive application interface.

## Screenshots

Screenshots of the application interface are available in the [`docs/screenshots/`](docs/screenshots/) directory.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Tokens, bcryptjs |
| API | REST API |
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
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── LandingPage.jsx
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│   └── screenshots/
│
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or an accessible MongoDB connection string
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/bhaktijagtap2406/CareerTrack.git
cd CareerTrack
```

### 2. Configure and Start the Backend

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

```text
http://localhost:5000
```

### 3. Configure and Start the Frontend

Open a second terminal in the project directory:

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

```text
http://localhost:5173
```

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
- Dashboard statistics tested.
- Follow-up and interview date handling tested.
- Separate user accounts tested to verify application data isolation.
- Production frontend and backend integration tested.
- Home, Dashboard, and Applications navigation updated and frontend production build verified.

**Testing limitation:** These are manual functional checks. Automated backend and end-to-end test suites have not yet been implemented.

## Code0 Development Activities

Code0 was used as a development and code-review assistant during the project. Its suggestions were reviewed, integrated where appropriate, and independently checked. Code0 was not treated as a replacement for implementation or testing.

The following activities describe its actual contributions.

### 1. Backend Configuration Review

- **Task:** Review the backend server setup, database configuration, and package dependencies.
- **Prompt/task summary:** Review the existing backend configuration and identify setup or connectivity issues.
- **Code0 contribution:** Assisted with reviewing the backend structure and configuration.
- **Independent verification:** Checked the server configuration, ran the backend, and verified the MongoDB connection.
- **Outcome:** Backend configuration was reviewed and database connectivity was verified.

### 2. User Model Implementation

- **Task:** Create the Mongoose user model with authentication-related functionality.
- **Prompt/task summary:** Implement a user model with password hashing and password comparison functionality.
- **Code0 contribution:** Generated a user model implementation. Its direct file-writing attempt was unsuccessful, so the code was integrated manually.
- **Independent verification:** Checked password hashing, password comparison, and password exclusion from serialized user data. Tested registration and login.
- **Outcome:** User authentication model was integrated and tested.

### 3. Backend API and Authentication Review

- **Task:** Review the application controller, application model, application routes, and authentication middleware for potential issues.
- **Prompt/task summary:** Review authentication and application API implementation for possible errors and improvements.
- **Code0 contribution:** Identified areas to inspect, including token parsing, authentication configuration, and validation.
- **Independent verification:** Reviewed suggestions against the implementation, checked model validations and duplicate-email handling, made a token-parsing robustness improvement, and ran JavaScript syntax checks.
- **Outcome:** Backend implementation was reviewed and syntax-checked.

## Deployment

CareerTrack is deployed using Render.

- **Frontend:** Render Static Site.
- **Backend:** Render Web Service.
- **Database:** MongoDB Atlas.
- **Environment variables:** Configured through Render's environment settings.

The deployed frontend communicates with the backend through the `VITE_API_URL` environment variable:

```env
VITE_API_URL=https://careertrack-api-nik3.onrender.com/api
```

Backend environment variables are configured separately through Render.

## Current Limitations

- Automated backend and end-to-end tests are not yet implemented.
- The interview conversion estimate reflects current application statuses, not historical status transitions.
- Smart Next Actions provide in-app guidance and do not send external notifications.
- Follow-up prompts are displayed within the application; they do not send email or push notifications.

## Future Improvements

- Calendar view for interviews and follow-ups.
- CSV export of application records.
- Advanced analytics and visual reports.
- Notification center for upcoming reminders.
- Kanban-style application pipeline.
- Automated backend and end-to-end testing.

## Author

Developed as a full-stack MERN project.

GitHub: [bhaktijagtap2406](https://github.com/bhaktijagtap2406)
