# 🏠 Devbhoomi HouseHunt — Rental Home Finder

A full-stack **MERN** rental-property platform where renters discover homes, owners list and manage properties, and admins govern the marketplace. Features role-based authentication, an owner-approval workflow, a complete booking lifecycle, and a 3D landing page built with Three.js.

> **Tech stack:** MongoDB · Express · React (Vite) · Node.js · JWT · Three.js

---

## ✨ Features

### 🔑 Authentication & Roles
- JWT-based auth with three roles: **Renter**, **Owner**, **Admin**
- Role-based navigation and protected routes on the client
- Owners require **admin approval** before they can list properties

### 🏡 Renter
- Browse all listings with filters (location, price range, property type, bedrooms)
- View detailed property pages
- Send booking requests and track their status (pending / approved / rejected)

### 🧑‍💼 Owner
- Add, edit, and delete property listings
- Review incoming booking requests and approve or reject them

### 🛠️ Admin
- Approve or reject pending owner accounts
- View platform stats and browse all users

---

## 🗂️ Project Structure

```
HouseHunt/
├── backend/            # Express + MongoDB REST API
│   ├── config/         # Database connection
│   ├── controllers/    # Route handlers (auth, property, booking, admin)
│   ├── middleware/     # JWT auth + role guards
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API route definitions
│   └── index.js        # App entry point
└── frontend/           # React (Vite) single-page app
    └── src/
        ├── api/        # Axios instance with auth interceptor
        ├── context/    # Auth context (JWT in localStorage)
        ├── components/ # Navbar, ProtectedRoute, PropertyCard
        └── pages/      # Landing, Browse, Detail, Login, Register, dashboards
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) 18+
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (free tier works)

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env      # then edit .env with your MongoDB URI + JWT secret
npm run dev               # starts on http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env      # VITE_API_URL defaults to the local backend
npm run dev               # starts on http://localhost:5173
```

Open the frontend URL in your browser.

---

## 🔌 API Overview

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/auth/register/renter` | Public | Register a renter |
| POST | `/auth/register/owner` | Public | Register an owner (pending approval) |
| POST | `/auth/login` | Public | Log in (any role) |
| GET | `/properties` | Public | List properties (supports filters) |
| GET | `/properties/:id` | Public | Get a single property |
| POST | `/properties` | Owner | Add a property |
| PUT / DELETE | `/properties/:id` | Owner | Update / delete own property |
| POST | `/bookings` | Renter | Request a booking |
| GET | `/bookings/renter/my-bookings` | Renter | List own bookings |
| GET | `/bookings/owner/requests` | Owner | List booking requests |
| PUT | `/bookings/approve/:id` · `/bookings/reject/:id` | Owner | Respond to a request |
| GET | `/admin/pendingOwners` | Admin | List owners awaiting approval |
| PUT | `/admin/approveOwner/:id` · `/admin/rejectOwner/:id` | Admin | Approve / reject an owner |
| GET | `/admin/allUsers` | Admin | List all users |

---

## 🔒 Environment Variables

**backend/.env**
```
PORT=5000
MONGO_URI=<your MongoDB connection string>
JWT_SECRET=<a long random secret>
```

**frontend/.env**
```
VITE_API_URL=http://localhost:5000/api
```

> `.env` files are git-ignored — never commit real credentials. See `.env.example` in each folder.

---

## 📄 License

This project is for educational and portfolio purposes.
