# UrbanTrack (PERN Stack)

UrbanTrack is a smart municipal governance and transparency platform built with:
- **PostgreSQL**
- **Express + Node.js**
- **React + TailwindCSS**

## Project Structure

```text
urbantrack/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── ...vite config files
└── database/
    └── schema.sql
```

## Core Modules Implemented

- JWT authentication and role based access.
- GPS attendance logs with geofence validation.
- Task assignment/tracking and status updates.
- Citizen complaint module with geo-location fields.
- Geo-tagged image uploads and before/after proof uploads (Cloudinary).
- Fuel expense module with AI bill verification hook.
- Dashboard summary with worker live location and complaint hotspot data.
- Hospital doctor availability and school issue update data feeds.
- React dashboard with Leaflet map + Tailwind minimal UI.

## Backend Quick Start

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

## Frontend Quick Start

```bash
cd frontend
npm install
npm run dev
```

## Key API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/attendance/mark`
- `GET /api/tasks`
- `POST /api/tasks`
- `PATCH /api/tasks/:id/status`
- `GET /api/complaints`
- `POST /api/complaints`
- `POST /api/uploads/task-proof`
- `POST /api/uploads/fuel-expense`
- `GET /api/dashboard/summary`

## Database

Run `database/schema.sql` on PostgreSQL to create all schema objects.
