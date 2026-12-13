# Notes & Tasks Manager

A simple full-stack productivity app built with the MERN stack for managing notes, tasks, priorities, and daily planning.

## Features

- User registration and authentication with JWT
- Secure password hashing with bcryptjs
- Protected notes and tasks APIs per authenticated user
- Notes with title, content, pinning, archiving, editing, deletion, and search
- Tasks with title, description, priority, due date, completion toggle, editing, deletion, search, and filtering
- Dashboard with summary cards and quick overview
- Responsive sidebar navigation and clean mobile-friendly layout
- Accessible forms, validation, empty states, and confirmation dialogs

## Technology Stack

- Frontend: React.js, React Router, Axios, Vite
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Authentication: JWT + bcryptjs
- Styling: Custom CSS

## Prerequisites

- Node.js v18 or newer
- npm
- MongoDB running locally or a MongoDB Atlas connection string

## Project Structure

- client/: React frontend
- server/: Express backend and Mongoose models
- .env.example: environment variable template
- .env: local environment configuration
- README.md: project documentation

## Environment Setup

Create a local .env file in the project root based on the example:

```bash
cp .env.example .env
```

Then update the variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/notes_task_manager
JWT_SECRET=your_secure_jwt_secret
```

## MongoDB Setup

If MongoDB is installed locally, start the service and keep it running.

Example:

```bash
mongod
```

You can also use a MongoDB Atlas connection string in MONGO_URI.

## Installation

Install dependencies in the root, backend, and frontend folders:

```bash
npm install
npm install --prefix server
npm install --prefix client
```

## Run the App

From the project root:

```bash
npm run dev
```

This runs the backend and frontend concurrently.

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## API Endpoints

### Authentication

- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me

### Notes

- GET /api/notes
- POST /api/notes
- GET /api/notes/:id
- PUT /api/notes/:id
- DELETE /api/notes/:id
- PATCH /api/notes/:id/pin
- PATCH /api/notes/:id/archive

### Tasks

- GET /api/tasks
- POST /api/tasks
- GET /api/tasks/:id
- PUT /api/tasks/:id
- DELETE /api/tasks/:id
- PATCH /api/tasks/:id/complete

## User Flow

1. Register an account
2. Log in
3. View the dashboard
4. Create and edit notes
5. Pin or archive notes
6. Create tasks with priority and due dates
7. Mark tasks complete or pending
8. Search, filter, and organize work
9. Log out when finished

## Troubleshooting

### Port already in use

If port 5000 or 5173 is already occupied, stop the existing process and restart the app.

### MongoDB connection issues

- Make sure MongoDB is running
- Verify the MONGO_URI value in .env
- Confirm the database is reachable from your machine

### JWT errors

- Ensure JWT_SECRET is set in .env
- Re-login after changing the secret

## Notes

This app is designed as a lightweight personal productivity tool with clean UX, secure JWT auth, and straightforward CRUD behavior. It avoids unnecessary complexity while prioritizing usability and responsiveness.
