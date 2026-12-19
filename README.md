# DevTrack

**Smart Bug Reporting & Tracking Platform**

DevTrack is a MERN-stack application for reporting bugs and tracking their status. The React frontend displays bug counts and lets users submit, view, update, and delete reports. The Express backend stores bug records in MongoDB.

## Project Overview

Each bug report has a title, description, priority, category, and status. The dashboard shows total, open, and resolved bug counts. Available statuses are Open, In Progress, and Resolved.

## Problem Statement

Bug reports are easier to manage when they are collected in a consistent format and retained in a database. DevTrack provides a simple workflow for recording essential bug details and tracking their status from one dashboard.

## Features

- Dashboard counts for total, open, and resolved bugs
- Create bug reports with title, description, priority, and category
- View all reported bugs
- Update a bug's status
- Delete bug reports
- Store bug reports in MongoDB

## Technologies

- **MongoDB** and **Mongoose** - data storage and object modeling
- **Express.js** and **Node.js** - backend REST API
- **React** - frontend interface
- **Vite** - frontend development server and build tool
- **dotenv** - backend environment configuration
- **CORS** - frontend-to-backend requests

## Project Structure

```text
mern-project/
|-- backend/
|   |-- models/
|   |   `-- Bug.js
|   |-- .env.example
|   |-- .gitignore
|   |-- index.js
|   |-- package.json
|   `-- package-lock.json
|-- frontend/
|   |-- public/
|   |-- src/
|   |   |-- components/
|   |   |   `-- BugForm.jsx
|   |   |-- App.jsx
|   |   |-- App.css
|   |   |-- index.css
|   |   `-- main.jsx
|   |-- .gitignore
|   |-- package.json
|   `-- package-lock.json
|-- .gitignore
|-- README.md
`-- SECURITY_REVIEW.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) and npm
- A MongoDB database (local or hosted)
- A terminal or command prompt

## Installation

Open a terminal in the project root (`mern-project`) and install dependencies in each application folder:

```powershell
cd backend
npm install
cd ..\frontend
npm install
cd ..
```

## MongoDB Environment Setup

The backend reads `MONGO_URI`, `PORT`, and `FRONTEND_URL` from `backend/.env`. A placeholder configuration is provided in `backend/.env.example`.

From the project root, create your local environment file:

```powershell
Copy-Item backend\.env.example backend\.env
```

Edit `backend/.env` locally and set `MONGO_URI` to your own MongoDB connection string. The example file uses a local MongoDB URI placeholder; replace it if your database is hosted. Do not commit `backend/.env` or share its contents. Keep credentials out of source code and documentation.

- `MONGO_URI` is required. The server will not start if it is missing or MongoDB cannot be reached.
- `PORT` is optional and defaults to `5000`.
- `FRONTEND_URL` is optional and defaults to `http://localhost:5173` for development CORS.

## Run the Backend

Open a terminal in the project root and run:

```powershell
cd backend
node index.js
```

The API is available at `http://localhost:5000` by default. Keep this terminal open.

## Run the Frontend

Open a second terminal in the project root and run:

```powershell
cd frontend
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`). Keep the backend running in its terminal as well.

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Purpose | Request body |
|---|---|---|---|
| GET | `/` | Check that the backend is running | None |
| GET | `/api/bugs` | Retrieve all bugs | None |
| POST | `/api/bugs` | Create a bug | `title`, `description`, `priority`, `category` |
| PUT | `/api/bugs/:id` | Update a bug's status | `status` |
| DELETE | `/api/bugs/:id` | Delete a bug | None |

Allowed values:

- **Priority:** `Low`, `Medium`, `High`, `Critical`
- **Category:** `UI`, `Backend`, `Database`, `Security`
- **Status:** `Open`, `In Progress`, `Resolved`

Example create request:

```json
{
  "title": "Login button not responding",
  "description": "The login button does not submit the form.",
  "priority": "High",
  "category": "UI"
}
```

Example status update request:

```json
{
  "status": "Resolved"
}
```
## 📸 Project Screenshots

### 1. Dashboard
![Dashboard](screenshots/dashboard.png)

### 2. Report a Bug
![Report Bug](screenshots/reportbugpage.png)

### 3. Recent Bug Records
![Recent Bugs](screenshots/recentbugs.png)

### 4. Bug Status Management
![Bug Status](screenshots/bugstatus.png)

### 5. MongoDB Database
![MongoDB Records](screenshots/mongodb.png)

## Future Enhancements

Possible future improvements include search and filtering, pagination, authentication and authorization, user assignment, comments and activity history, attachments, notifications, automated tests, and deployment configuration. These are not described as existing features.
