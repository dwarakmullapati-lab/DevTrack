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

During the development of DevTrack, I used Code0 as an AI development assistant to help build, improve, debug, and test different parts of the MERN stack application.

I reviewed the generated changes, ran the application, and independently verified important functionality.

## 1. Backend API Development and Debugging

**How Code0 helped:**
- Helped develop and debug Express.js backend APIs.
- Assisted with MongoDB connection and Mongoose integration.
- Helped implement CRUD operations (Create, Read, Update, Delete) for bug records.

**Independent Verification:**
- Started the backend server locally.
- Checked the API endpoints.
- Tested adding, viewing, updating, and deleting bug records.
- Verified that bug records were stored in MongoDB.

**Final Outcome:**
Successfully implemented backend APIs connected to MongoDB for managing bug reports.

## 2. Input Validation and Error Handling

**How Code0 helped:**
- Improved validation for bug titles and descriptions.
- Added validation for priority, category, and status fields.
- Improved error handling for invalid IDs and missing records.
- Helped return appropriate HTTP status codes.

**Independent Verification:**
- Reviewed the validation logic.
- Checked backend syntax.
- Tested normal bug-report submission and CRUD operations.

**Final Outcome:**
The backend became more reliable and handles invalid input and common API errors more effectively.

## 3. Security Improvements

**How Code0 helped:**
- Improved CORS configuration.
- Added environment-variable protection through `.gitignore`.
- Helped create a safe `.env.example` file.
- Improved database startup and error handling.

**Independent Verification:**
- Checked that environment files were excluded from Git.
- Verified that the backend started successfully.
- Checked CORS behavior for an unapproved origin.

**Final Outcome:**
Improved basic application security, configuration management, and backend error handling.

## 4. Frontend Dashboard Redesign

**How Code0 helped:**
- Redesigned the dashboard with a modern dark theme.
- Added four dashboard statistics cards.
- Improved the bug-reporting form.
- Added a searchable and filterable bug table.
- Added colored priority and status badges.
- Improved the overall layout and user experience.

**Independent Verification:**
- Ran the frontend application.
- Viewed the redesigned dashboard in the browser.
- Checked the bug-reporting interface and displayed bug records.
- Captured screenshots of the completed frontend.
- Confirmed that the production frontend build completed successfully.

**Final Outcome:**
Created a modern and user-friendly dashboard while retaining the existing backend API integration.

## Conclusion

Code0 helped speed up development, identify issues, improve code quality, and redesign the frontend.

I independently reviewed the changes, ran the application, tested important functionality, and documented the completed work.

The final outcome was DevTrack, a MERN stack Smart Bug Reporting and Tracking Platform using MongoDB, Express.js, React.js, and Node.js.
## Known Limitations

- MongoDB Atlas connectivity is currently experiencing an issue.
- Authentication and authorization are not implemented.
- Automated backend test cases are not yet included.
- The application is currently configured for local development.
- Production deployment requires additional security configuration.

## Testing Summary

- Successfully completed the frontend production build.
- Checked backend JavaScript syntax using Node.js.
- Implemented and reviewed CRUD API endpoints.
- Tested frontend dashboard rendering and bug-reporting interface.
- MongoDB Atlas connectivity remains unresolved, so current database operations could not be fully verified.

## Future Enhancements

- User authentication and authorization.
- Pagination for large bug lists.
- Assign bugs to developers.
- Comments and activity history.
- File attachments.
- Email notifications.
- Automated backend and frontend tests.
- Production deployment.
