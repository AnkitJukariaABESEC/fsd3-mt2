# Frontend link--> https://fsd3-mt2-frontend-60tn.onrender.com/
# Backend link--> https://fsd3-mt2-2z5z.onrender.com/

# Campus Facility Complaint Management System

A full-stack web application built with **React.js (Vite)**, **Node.js**, **Express.js**, and **MongoDB (Mongoose)** that enables students to submit campus facility complaints and allows administrators/staff to track, filter, update, and resolve them.

## Tech Stack

- **Frontend:** React 19 (Vite), React Router, Tailwind CSS v4, Fetch API
- **Backend:** Node.js, Express 5, Mongoose, CORS, dotenv
- **Database:** MongoDB (`CampusComplaintDB`, collection: `complaints`)

## Folder Structure

```text
fsd3-mt2/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── complaint.controller.js
│   │   └── dashboard.controller.js
│   ├── models/Complaint.js
│   ├── routes/
│   │   ├── complaint.routes.js
│   │   └── dashboard.routes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ComplaintForm.jsx
│   │   │   ├── ComplaintList.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── pages/
│   │   │   ├── ComplaintDetails.jsx
│   │   │   ├── Complaints.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── SubmitComplaint.jsx
│   │   ├── services/
│   │   │   ├── complaint.service.js
│   │   │   └── dashboard.service.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## REST API Endpoints

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| `POST` | `/api/complaints` | Submit a new complaint (default status: `Pending`) |
| `GET` | `/api/complaints` | Get all complaints (supports `?rollNumber=`, `?category=`, `?status=`) |
| `GET` | `/api/complaints/:id` | Get single complaint details |
| `PUT` | `/api/complaints/:id` | Update complaint details or status |
| `DELETE` | `/api/complaints/:id` | Delete a complaint |
| `GET` | `/api/dashboard` | Get total, pending, in-progress, and resolved counts |

## Setup & Execution Instructions

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Update MONGODB_URI in .env if using MongoDB Atlas or a custom port
npm run dev
```

The backend runs on `http://localhost:5000` by default.

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The frontend runs on `http://localhost:5173` by default.

> **Note:** Update `STUDENT_INFO` in `frontend/src/components/Footer.jsx` with your actual Name and Roll Number before submitting.
