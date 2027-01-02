# Campus Facility Complaint Management System

A full-stack web application built with **React.js (Vite)**, **Node.js**, **Express.js**, **MongoDB**, and **Mongoose** for submitting, tracking, searching, filtering, and resolving campus facility complaints.

## Live Deployment

- **Frontend**: https://campus-facility-complaint-management-mhry.onrender.com
- **Backend API**: https://campus-facility-complaint.onrender.com
- **API Health Check**: https://campus-facility-complaint.onrender.com/api/health
- **Dashboard API**: https://campus-facility-complaint.onrender.com/api/dashboard

## Project Structure

```text
fsd3-mt2/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ComplaintForm.jsx
│   │   │   ├── ComplaintList.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── SubmitComplaint.jsx
│   │   │   ├── Complaints.jsx
│   │   │   └── ComplaintDetails.jsx
│   │   ├── services/
│   │   │   ├── complaint.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Complaint.js
│   ├── controllers/
│   │   ├── complaint.controller.js
│   │   └── dashboard.controller.js
│   ├── routes/
│   │   ├── complaint.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
└── README.md
```

## Architecture

- **Frontend (`frontend/`)**: React 18 functional components using Hooks and React Router. Communicates with the Express REST API strictly via the browser `fetch` API inside `src/services/complaint.service.js` and `src/services/dashboard.service.js`.
- **Backend (`backend/`)**: Express REST API backed by Mongoose and MongoDB. Enforces schema validation, forces initial complaint status to `Pending`, supports query-based search and filtering, handles invalid ObjectIds (`400`) and missing records (`404`), and uses centralized error-handling middleware.

## Database Configuration

- **Target Database**: `CampusComplaintDB`
  - *(Note: MongoDB Atlas rejects database names containing spaces with `MongoServerError: Invalid database name`, so no space is used — this also matches the MT2 practical specification.)*
  - Local: `mongodb://127.0.0.1:27017/CampusComplaintDB`
  - Atlas: `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/CampusComplaintDB?retryWrites=true&w=majority`
- **Collection**: `complaints`
- **Timestamps**: Enabled (`createdAt`, `updatedAt`)

### Complaint Schema

| Field         | Type   | Validation / Allowed Values                                                       |
| ------------- | ------ | --------------------------------------------------------------------------------- |
| `studentName` | String | Required, trimmed, 2–100 chars                                                    |
| `rollNumber`  | String | Required, trimmed, 2–50 chars                                                     |
| `email`       | String | Required, trimmed, lowercase, valid email format                                  |
| `category`    | String | Required, enum: `Classroom`, `Laboratory`, `Library`, `Washroom`, `Electricity`, `Internet`, `Other` |
| `location`    | String | Required, trimmed, 2–150 chars                                                    |
| `description` | String | Required, trimmed, 5–2000 chars                                                   |
| `status`      | String | Enum: `Pending`, `In Progress`, `Resolved` (default & forced on create: `Pending`) |

## REST API Endpoints

| Method | Endpoint              | Description                                                               |
| ------ | --------------------- | ------------------------------------------------------------------------- |
| GET    | `/api/health`         | Service and MongoDB connection health check                               |
| GET    | `/api/dashboard`      | Returns `{ total, pending, inProgress, resolved }` counts                 |
| POST   | `/api/complaints`     | Submit a new complaint (status forced to `Pending`, returns `201`)        |
| GET    | `/api/complaints`     | List complaints (supports `?rollNumber=`, `?category=`, `?status=`)      |
| GET    | `/api/complaints/:id` | Get complaint details (`400` invalid ID, `404` not found)                 |
| PUT    | `/api/complaints/:id` | Update complaint details/status (validates `status` and `category` enums) |
| DELETE | `/api/complaints/:id` | Delete a complaint (`400` invalid ID, `404` not found)                    |

## Local Setup & Execution

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Update `backend/.env` with your MongoDB connection string:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/CampusComplaintDB
CLIENT_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev   # development (nodemon)
# or
npm start     # production
```

### 2. Frontend

In a separate terminal:

```bash
cd frontend
npm install
cp .env.example .env
```

Update `frontend/.env` if needed:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Start the Vite dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Deployment on Render

### Backend (Web Service)
- **Root Directory**: `backend`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Environment Variables**:
  - `MONGODB_URI`: Your MongoDB Atlas URI using database `CampusComplaintDB`
  - `CLIENT_URL`: Your deployed frontend URL (e.g. `https://your-frontend.onrender.com`)
  - *(Render automatically injects `PORT`.)*

### Frontend (Static Site)
- **Root Directory**: `frontend`
- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `dist`
- **Environment Variables**:
  - `VITE_API_BASE_URL`: Your deployed backend URL (e.g. `https://your-backend.onrender.com`)
- **Redirect/Rewrite Rule** (for React Router SPA routes):
  - Source: `/*` → Destination: `/index.html` → Action: **Rewrite**

## License

Developed for academic coursework (Full Stack Development – MT2 Practical Examination).
