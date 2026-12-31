# Testing Report

**Environment Tested:**
- **OS:** Windows
- **Node.js:** `v24.16.0`
- **npm:** `11.13.0`
- **Date:** 2026-12-30

---

## 1. Automated Tests Executed (No Live MongoDB Required)

### Backend Syntax & Route Checks

| Check | Result | Details |
| --- | --- | --- |
| `node --check` on all 6 backend JS files | PASS | Zero syntax errors |
| Registered Express routes check | PASS | `/stats` registered before `/:id`; all 6 routes verified |
| `backend/.env` path loading from root folder | PASS | Fixed `dotenv.config({ path: path.join(__dirname, ".env") })` |
| Missing/stopped MongoDB timeout check | PASS | Fails fast in ~5s (`serverSelectionTimeoutMS: 5000`) |

### Mongoose Schema Validation & Express HTTP Error Tests (**15/15 Passed**)

| Test Case | Result | Observed Output |
| --- | --- | --- |
| Schema: valid document | PASS | No validation errors |
| Schema: missing required fields | PASS | Rejected `appliedDate`, `companyName`, `jobLocation`, `jobRole`, `jobType` |
| Schema: invalid `jobType` and `status` enums | PASS | Both rejected |
| Schema: non-HTTP website (`javascript:alert(1)`) | PASS | Rejected with valid URL message |
| HTTP: `GET /api/health` | PASS | `200 OK` |
| HTTP: `GET /api/does-not-exist` | PASS | `404 Route not found` |
| HTTP: `POST /api/jobs` malformed JSON | PASS | `400 Invalid JSON in request body` |
| HTTP: `POST /api/jobs` empty `{}` | PASS | `400` with 5 validation errors |
| HTTP: `POST /api/jobs` array body `[]` | PASS | `400` with 5 validation errors |
| HTTP: `POST /api/jobs` `ftp://` website URL | PASS | `400 Company website must start with http:// or https://` |
| HTTP: `POST /api/jobs` 101-char `companyName` | PASS | `400 Company name cannot exceed 100 characters` |
| HTTP: `GET /api/jobs?status=NotAStatus` | PASS | `400 Invalid status filter` |
| HTTP: `GET /api/jobs/invalid-id-123` | PASS | `400 Invalid job application ID` |
| HTTP: `PUT /api/jobs/invalid-id-123` | PASS | `400 Invalid job application ID` |
| HTTP: `DELETE /api/jobs/invalid-id-123` | PASS | `400 Invalid job application ID` |

### Frontend Build Verification

| Check | Result | Details |
| --- | --- | --- |
| `npm --prefix frontend install` | PASS | 69 packages installed, 0 vulnerabilities |
| `npm --prefix frontend run build` | PASS | Production bundle built in `819ms` after `JobForm.jsx` validation updates |

---

## 2. Live MongoDB End-to-End API Tests (**15/15 Passed — 2026-12-31**)

MongoDB Community Server `9.0.9` was installed via `winget` and verified running on `127.0.0.1:27017` (`StartType: Automatic`). Backend connected with `MongoDB connected: 127.0.0.1`, frontend served `200 OK` on `http://localhost:5173/`, and CORS returned `Access-Control-Allow-Origin: http://localhost:5173`.

| Test Case | Result | Observed Output |
| --- | --- | --- |
| `GET /api/health` | PASS | `200 OK` |
| `GET /api/jobs/stats` (baseline) | PASS | `{"total":0,"applied":0,"interview":0,"selected":0,"rejected":0}` |
| `POST /api/jobs` (`C++ Labs`, `Applied`) | PASS | `201 Created` |
| `POST /api/jobs` (`Acme Software`, `Interview`) | PASS | `201 Created` |
| `GET /api/jobs` (persisted) | PASS | `count=2` |
| `GET /api/jobs?search=C++` (regex-escaped search) | PASS | `matches=1` (`C++ Labs` only) |
| `GET /api/jobs?status=Interview` | PASS | `matches=1` (`Acme Software` only) |
| `GET /api/jobs/stats` (after create) | PASS | `{"total":2,"applied":1,"interview":1,"selected":0,"rejected":0}` |
| `PUT /api/jobs/:id` (`Interview` → `Selected`) | PASS | `200 OK` |
| `GET /api/jobs/:id` (updated persisted) | PASS | `status=Selected` |
| `GET /api/jobs/stats` (after update) | PASS | `{"total":2,"applied":1,"interview":0,"selected":1,"rejected":0}` |
| `DELETE /api/jobs/:id` (`C++ Labs`) | PASS | `200 OK` |
| `DELETE /api/jobs/:id` (`Acme Software`) | PASS | `200 OK` |
| `GET /api/jobs/:id` (after delete) | PASS | `404 Job application not found` |
| `GET /api/jobs/stats` (restored clean) | PASS | `{"total":0,"applied":0,"interview":0,"selected":0,"rejected":0}` |

---

## 3. Manual Browser UI Checklist

Open `http://localhost:5173` and verify these interactions in the browser:

| Feature | Steps to Test | Expected Result | Status |
| --- | --- | --- | --- |
| Database connectivity | Run `cd backend && npm run dev` | Prints `MongoDB connected: 127.0.0.1` and `Server running on http://localhost:5000` | PASS |
| Add a job application | Open `/applications`, click **+ Add Application**, submit valid details | Success message appears, record appears in table and in MongoDB | PASS |
| View saved applications | Refresh the browser on `/applications` | Saved records persist and reload from MongoDB | PASS |
| Dashboard counts | Open `/` | Total, Applied, Interview, Selected, and Rejected counts match database records | PASS |
| Edit an application | Click **Edit**, modify company/role and change status, click **Update Application** | Success message appears, table and Dashboard counts update | PASS |
| Delete cancellation | Click **Delete**, then click **Cancel** | Application remains saved | Pending |
| Delete confirmation | Click **Delete**, then click **Confirm Delete** | Success message appears, record removed from table and MongoDB | PASS |
| Search by company name | Type part of a company name (and test special characters like `C++`) | Only matching applications are shown | PASS |
| Filter by status | Select `Applied`, `Interview`, `Selected`, or `Rejected` | Only applications with that status are shown | Pending |
| Clear search & filter | Click **Clear** | Shows all applications again | Pending |
| Invalid form submission | Submit empty form or invalid website URL in UI | Inline red error alert shown; request not saved | Pending |
| Backend unavailable error | Stop backend server and refresh `/applications` or `/` | Error alert shown gracefully in UI | Pending |

### Browser Workflow Verification - 2026-12-31

- Navigated to `http://localhost:5173/applications`.
- Created a temporary `Code0 QA` application with `QA Engineer`, `Remote`, `https://example.com`, and `Interview` status.
- Confirmed the success message and persisted table row.
- Edited the application from `Interview` to `Selected`.
- Confirmed the edit success message and searched by `Code0`; only the matching row was returned.
- Deleted the temporary row through the confirmation dialog.
- Confirmed the delete success message and that the temporary row was removed.

---

## 4. Known Notes

- **Backend `npm audit`:** `npm install` in `backend/` reported 2 critical advisories in the transitive `mongodb` driver installed by `mongoose@8.9.5`. `npm audit fix --force` recommends upgrading to `mongoose@9.14.1` (a major version upgrade). Left on `mongoose@8.9.5` pending manual compatibility testing if an upgrade is desired.
