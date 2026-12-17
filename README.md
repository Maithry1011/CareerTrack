# CareerTrack

CareerTrack is a beginner-friendly MERN application for keeping track of job applications. It provides a dashboard to record applications, check their progress, and quickly find entries by company, role, or status.

## Problem Statement

During a job search, application details and follow-ups can become difficult to manage across emails, notes, and spreadsheets. CareerTrack brings those records together in one dashboard so users can see and update their application progress in one place.

## Objectives

- Provide a simple interface for organizing job applications.
- Support creating, viewing, editing, and deleting application records.
- Make applications easier to find with search and status filtering.
- Show a quick overview of application totals and outcomes.
- Demonstrate how a React client can communicate with an Express API backed by MongoDB.

## Features

- **Add:** Create an application with company, role, location, job type, application date, and status.
- **View:** See saved applications in a dashboard table, newest first.
- **Edit:** Update an existing application through the same form used to add one.
- **Delete:** Remove an application after confirming the action.
- **Search:** Search application records by company name or job role.
- **Filter:** Show all applications or filter by status.
- **Dashboard statistics:** See total applications, interviews, selected applications, and rejected applications.

Search and filtering are performed in the frontend using the application records already loaded from the API.

## Technologies

- **React** – Builds the interactive user interface.
- **Vite** – Runs the frontend development server and creates production builds.
- **Node.js** – Runs the JavaScript backend.
- **Express** – Defines the backend HTTP server and REST API routes.
- **MongoDB** – Stores application records.
- **Mongoose** – Defines the application schema and interacts with MongoDB.

## Project Structure

```text
careertrack/
├── backend/
│   ├── models/
│   │   └── Application.js        # Mongoose schema and model
│   ├── routes/
│   │   └── applicationRoutes.js  # Application CRUD API endpoints
│   ├── server.js                 # Express setup and MongoDB connection
│   └── package.json              # Backend scripts and dependencies
├── frontend/
│   ├── src/
│   │   ├── assets/               # Frontend image and icon assets
│   │   ├── App.jsx               # Dashboard, form, and application actions
│   │   ├── App.css               # App-specific styles
│   │   ├── index.css             # Global styles
│   │   └── main.jsx              # React application entry point
│   ├── index.html                # Vite HTML entry point
│   └── package.json              # Frontend scripts and dependencies
├── .gitignore
└── README.md
```

## Architecture and Data Flow

The project is split into a React frontend and a Node.js/Express backend. The frontend sends HTTP requests to the backend API; the backend uses the Mongoose model to read and write records in MongoDB.

```text
React UI (frontend/src/App.jsx)
        │  HTTP requests to /api/applications
        ▼
Express routes (backend/routes/applicationRoutes.js)
        │  Mongoose queries
        ▼
MongoDB collection (Application documents)
        │  JSON response
        └──────────────────────────────► React state and dashboard
```

`backend/server.js` enables CORS and JSON request parsing, mounts the application routes at `/api/applications`, and connects to MongoDB using `MONGO_URI`. The `Application` model defines the fields and allowed statuses. Each saved record also receives a MongoDB `_id` and Mongoose `createdAt` and `updatedAt` timestamps.

The API provides these operations:

| Action | Method and path | Description |
|---|---|---|
| View | `GET /api/applications` | Returns all applications, newest first. |
| Add | `POST /api/applications` | Saves a new application and returns it. |
| Edit | `PUT /api/applications/:id` | Updates the record with the given ID. |
| Delete | `DELETE /api/applications/:id` | Deletes the record with the given ID. |

When the dashboard loads, React fetches the application list and stores it in state. Adding or editing sends the form as JSON to the corresponding API route; deleting sends the selected record ID. After a successful change, the frontend fetches the list again so the table and statistics reflect the database. Search and status filtering then select which of those loaded records appear in the table.

## Windows Installation and Setup

### Prerequisites

- Install **Node.js and npm** for Windows.
- Have access to a **MongoDB** database, either a local MongoDB server or a MongoDB Atlas cluster.
- Open the project folder in PowerShell or Windows Terminal.

### 1. Configure the backend environment

Create a file named `.env` inside the `backend` folder. For example, from the project root in PowerShell:

```powershell
notepad .\backend\.env
```

Add these placeholder values to the file:

```dotenv
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database>?retryWrites=true&w=majority
```

Replace the placeholders with your own MongoDB connection details. For a local MongoDB server, the URI may instead use a local address, for example `mongodb://127.0.0.1:27017/<database>`. The backend reads `MONGO_URI` and `PORT` from this file; `PORT` defaults to `5000` if it is omitted.

Do not commit `.env` or share its contents. The root `.gitignore` already excludes `.env` files.

### 2. Install backend dependencies

In PowerShell:

```powershell
cd .\backend
npm.cmd install
```

### 3. Install frontend dependencies

Open another PowerShell terminal at the project root:

```powershell
cd .\frontend
npm.cmd install

```

## Run the Backend and Frontend

Run each part in its own terminal, with the working directory shown.

**Terminal 1 — backend:**

```powershell
cd .\backend
npm.cmd run dev
```

The development command starts `nodemon server.js`. The backend connects to MongoDB before it starts listening, using port `5000` unless `PORT` is configured differently.

**Terminal 2 — frontend:**

```powershell
cd .\frontend
npm.cmd run dev
```

Open the local address printed by Vite in the terminal. The frontend currently sends API requests to `http://localhost:5000/api/applications`, so the backend should be running on port `5000`.

To create a production build of the frontend, run `npm.cmd run build` from the `frontend` folder.

## Screenshots

Add screenshots to the project and replace the placeholders below with their actual file paths.

### Dashboard

![CareerTrack dashboard screenshot placeholder](docs/screenshots/dashboard.png)

### Add or Edit Application Form

![CareerTrack application form screenshot placeholder](docs/screenshots/application-form.png)

## CodeZero Experience

During work on CareerTrack, CodeZero was used for these project activities:

- **Project architecture analysis:** Reviewed how the React frontend, Express/Node.js backend, MongoDB, Mongoose model, and API routes fit together, including the job-application data flow.
- **Form validation review:** Examined the Add/Edit form for missing input validation and suggested improvements.
- **Form validation implementation:** Added frontend checks to reject blank or whitespace-only company and role values, require a valid non-future application date, and trim company, role, and location before submission.
- **Backend API review:** Reviewed the GET, POST, PUT, and DELETE routes and the application model for status codes, ID handling, database errors, input validation, and error responses.

## Conclusion

CareerTrack is a small full-stack project that demonstrates core MERN concepts through a practical job-application tracker. Its dashboard and CRUD API provide a foundation that can be extended with features such as reminders, authentication, or more detailed reporting.
