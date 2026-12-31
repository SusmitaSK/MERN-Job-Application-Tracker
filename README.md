# Job Application Tracker

A beginner-friendly full-stack **MERN** web application that helps job seekers store, track, update, search, and filter all of their job applications in one place.

## Problem Statement

When applying to multiple companies, keeping track of job roles, applied dates, links, and interview statuses across spreadsheets, notes, or emails becomes messy and error-prone. This application solves that problem by providing a single dashboard and management interface backed by a MongoDB database.

## Features

- **Dashboard:** Displays counts for **Total**, **Applied**, **Interview**, **Selected**, and **Rejected** applications, along with the 5 most recent applications.
- **Add Job Application:** Clean form containing company name, job role, job location, applied date, job type, application status, job description, and company website.
- **View Applications:** Displays saved applications in a responsive table with company name, website link (if provided), job role, location, type, applied date, and color-coded status badge.
- **Update Applications:** Edit any saved application's details or update its status.
- **Delete Applications:** Delete unwanted applications with a confirmation modal before removal.
- **Search and Filter:** Search applications by company name (case-insensitive) and filter by application status.
- **Validation & Feedback:** Client-side and server-side validation with clear success and error messages.

## Technologies Used

- **MongoDB** (via **Mongoose**) — Database
- **Express.js** — Backend REST API framework
- **React.js** (with **React Router** and **Vite**) — Frontend user interface
- **Node.js** — Server-side JavaScript runtime
- **Plain CSS** — Responsive styling (no Tailwind CSS or Bootstrap)
- **Native `fetch()` API** — Frontend-to-backend HTTP requests
- **Code0 VS Code Extension** (`frigga.code0`) — AI-assisted development activities (documented in [CODE0_USAGE.md](CODE0_USAGE.md))

## Folder Structure

```text
MERN-PROJECT/
├── backend/
│   ├── config/
│   │   └── db.js                      # MongoDB connection with Mongoose
│   ├── controllers/
│   │   └── jobController.js           # CRUD, search, filter, and stats logic
│   ├── middleware/
│   │   └── errorHandler.js            # 404 and centralized error handling
│   ├── models/
│   │   └── JobApplication.js          # Mongoose schema and model
│   ├── routes/
│   │   └── jobRoutes.js               # Express API routes (/api/jobs)
│   ├── .env.example                   # Environment variable template
│   ├── .gitignore
│   ├── package.json
│   └── server.js                      # Express server entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConfirmDialog.jsx      # Delete confirmation modal
│   │   │   ├── JobForm.jsx            # Reusable Add/Edit form
│   │   │   ├── JobTable.jsx           # Applications table
│   │   │   └── Navbar.jsx             # Top navigation bar
│   │   ├── pages/
│   │   │   ├── Applications.jsx       # Manage, search, filter, CRUD page
│   │   │   └── Dashboard.jsx          # Stats overview page
│   │   ├── services/
│   │   │   └── jobService.js          # fetch() helpers for backend API
│   │   ├── App.css                    # Plain CSS styles & responsive layout
│   │   ├── App.jsx                    # Page routes
│   │   └── main.jsx                   # React root
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── API_DOCUMENTATION.md
├── CODE0_USAGE.md
├── README.md
└── TESTING.md
```

## Prerequisites

- **Node.js** (v18 or later; developed on v24.16.0)
- **npm**
- **MongoDB Atlas** account (cloud) **or** a local **MongoDB Community Server** installation

## Installation Steps

1. Clone or open the project folder:
   ```bash
   cd MERN-PROJECT
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

## Database Setup

Configure `backend/.env` (copy from `backend/.env.example` if needed):

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=<your-mongodb-connection-string>
```

### Option A: MongoDB Atlas (Cloud)
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and allow your IP address under **Network Access**.
3. Copy your Node.js driver connection string and set `MONGO_URI` in `backend/.env`:
   ```env
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/job-application-tracker
   ```

### Option B: Local MongoDB
1. Install and start MongoDB Community Server locally on port `27017`.
2. Use the local connection string in `backend/.env`:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/job-application-tracker
   ```

Mongoose automatically creates the `jobapplications` collection when the first job application is saved.

## Running the Application

Start both servers in separate terminals:

### 1. Start the Backend Server
```bash
cd backend
npm run dev
```
Expected output:
```text
MongoDB connected: <host>
Server running on http://localhost:5000
```

### 2. Start the Frontend Server
```bash
cd frontend
npm run dev
```
Open **`http://localhost:5173`** in your browser.

*(Frontend uses `frontend/.env` with `VITE_API_BASE_URL=http://localhost:5000/api`.)*

## Additional Documentation

- [API Documentation](API_DOCUMENTATION.md) — All REST endpoints, parameters, payloads, and status codes.
- [Testing Report](TESTING.md) — Automated test results and manual MongoDB verification checklist.
- [Code0 Usage Log](CODE0_USAGE.md) — Template for documenting actual Code0 VS Code extension activities.
