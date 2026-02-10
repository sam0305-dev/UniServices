# UniServices - Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                          FRONTEND LAYER                              │
│                      React + Vite + React Router                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │   Landing    │  │ Login/Reg    │  │  Dashboard   │              │
│  │     Page     │  │    Pages     │  │     Page     │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │   Service    │  │   Profile    │  │    Admin     │              │
│  │    Pages     │  │     Page     │  │  Dashboard   │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
│                                                                       │
│  ┌─────────────────────────────────────────────────────┐            │
│  │           Context API (AuthContext)                  │            │
│  │         State Management + Authentication            │            │
│  └─────────────────────────────────────────────────────┘            │
│                                                                       │
│  ┌─────────────────────────────────────────────────────┐            │
│  │              Axios API Client                        │            │
│  │         HTTP Requests + Interceptors                 │            │
│  └─────────────────────────────────────────────────────┘            │
│                                                                       │
└───────────────────────────┬─────────────────────────────────────────┘
                            │
                            │ HTTP/REST API
                            │ JSON Data
                            ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          BACKEND LAYER                               │
│                      Node.js + Express.js                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌─────────────────────────────────────────────────────┐            │
│  │         Authentication Middleware                    │            │
│  │      JWT Verification + Role Authorization           │            │
│  └─────────────────────────────────────────────────────┘            │
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │     Auth     │  │   Service    │  │   Booking    │              │
│  │    Routes    │  │    Routes    │  │    Routes    │              │
│  │              │  │              │  │              │              │
│  │ • Register   │  │ • Create     │  │ • Create     │              │
│  │ • Login      │  │ • Read       │  │ • Read       │              │
│  │ • Get Me     │  │ • Update     │  │ • Update     │              │
│  │              │  │ • Delete     │  │ • Review     │              │
│  │              │  │ • Search     │  │ • Message    │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐                                 │
│  │     User     │  │    Admin     │                                 │
│  │    Routes    │  │    Routes    │                                 │
│  │              │  │              │                                 │
│  │ • Profile    │  │ • Stats      │                                 │
│  │ • Update     │  │ • Users      │                                 │
│  │              │  │ • Services   │                                 │
│  │              │  │ • Moderate   │                                 │
│  └──────────────┘  └──────────────┘                                 │
│                                                                       │
└───────────────────────────┬─────────────────────────────────────────┘
                            │
                            │ Mongoose ODM
                            │ CRUD Operations
                            ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        DATABASE LAYER                                │
│                        MongoDB Atlas                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌─────────────────────────────────────────────────────┐            │
│  │                 User Collection                      │            │
│  │  • Authentication (email, password)                  │            │
│  │  • Profile (name, bio, skills, photo)                │            │
│  │  • University & Major                                │            │
│  │  • Rating & Reviews                                  │            │
│  │  • Role (student/admin)                              │            │
│  └─────────────────────────────────────────────────────┘            │
│                                                                       │
│  ┌─────────────────────────────────────────────────────┐            │
│  │               Service Collection                     │            │
│  │  • Title, Description, Category                      │            │
│  │  • Price, Delivery Time                              │            │
│  │  • Provider Reference                                │            │
│  │  • Rating & Reviews                                  │            │
│  │  • Featured Flag                                     │            │
│  └─────────────────────────────────────────────────────┘            │
│                                                                       │
│  ┌─────────────────────────────────────────────────────┐            │
│  │               Booking Collection                     │            │
│  │  • Service & User References                         │            │
│  │  • Status (pending/in-progress/completed)            │            │
│  │  • Price & Delivery Date                             │            │
│  │  • Reviews & Ratings                                 │            │
│  │  • Messages (buyer-seller chat)                      │            │
│  └─────────────────────────────────────────────────────┘            │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘


═══════════════════════════════════════════════════════════════════════
                          DATA FLOW EXAMPLE
═══════════════════════════════════════════════════════════════════════

USER BOOKS A SERVICE:

1. Frontend (Dashboard)
   └─> User clicks "Book Service" button
   
2. Frontend (API Call)
   └─> axios.post('/api/bookings', { serviceId, requirements })
       └─> Includes JWT token in Authorization header
   
3. Backend (Middleware)
   └─> Auth middleware verifies JWT token
       └─> Extracts user ID from token
   
4. Backend (Route Handler)
   └─> Validates service exists
       └─> Creates booking document
           └─> Updates service total orders
               └─> Updates user booking arrays
   
5. Database (MongoDB)
   └─> Saves booking to Bookings collection
       └─> Updates Service collection
           └─> Updates User collection
   
6. Backend (Response)
   └─> Returns booking data with populated references
   
7. Frontend (Update UI)
   └─> Displays success message
       └─> Redirects to booking details page


═══════════════════════════════════════════════════════════════════════
                        SECURITY LAYERS
═══════════════════════════════════════════════════════════════════════

┌─────────────────────────────────────────────────────────────────────┐
│  Layer 1: Frontend Validation                                        │
│  • Form validation                                                   │
│  • Route guards (PrivateRoute, AdminRoute)                           │
│  • Token storage in localStorage                                     │
└─────────────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────────┐
│  Layer 2: API Security                                               │
│  • CORS configuration                                                │
│  • JWT token verification                                            │
│  • Request/response interceptors                                     │
└─────────────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────────┐
│  Layer 3: Backend Validation                                         │
│  • Authentication middleware                                         │
│  • Role-based authorization                                          │
│  • Input validation (express-validator)                              │
│  • Ownership verification                                            │
└─────────────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────────┐
│  Layer 4: Database Security                                          │
│  • Password hashing (bcrypt)                                         │
│  • Schema validation (Mongoose)                                      │
│  • MongoDB Atlas security                                            │
│  • IP whitelisting                                                   │
└─────────────────────────────────────────────────────────────────────┘


═══════════════════════════════════════════════════════════════════════
                      TECHNOLOGY STACK
═══════════════════════════════════════════════════════════════════════

Frontend:
  • React 18
  • Vite (Build tool)
  • React Router DOM (Routing)
  • Axios (HTTP client)
  • Context API (State management)
  • CSS3 (Styling)

Backend:
  • Node.js
  • Express.js (Web framework)
  • Mongoose (MongoDB ODM)
  • JWT (Authentication)
  • Bcrypt (Password hashing)
  • CORS (Cross-origin requests)

Database:
  • MongoDB Atlas (Cloud database)
  • Mongoose schemas
  • Indexes for optimization

Development:
  • Nodemon (Backend hot reload)
  • Vite HMR (Frontend hot reload)
  • Environment variables (.env)


═══════════════════════════════════════════════════════════════════════
                    DEPLOYMENT ARCHITECTURE
═══════════════════════════════════════════════════════════════════════

Frontend Deployment Options:
  • Vercel (Recommended)
  • Netlify
  • GitHub Pages

Backend Deployment Options:
  • Render (Recommended)
  • Heroku
  • Railway
  • DigitalOcean

Database:
  • MongoDB Atlas (Already cloud-based)

Environment Variables:
  • Frontend: VITE_API_URL
  • Backend: MONGODB_URI, JWT_SECRET, PORT


═══════════════════════════════════════════════════════════════════════
```
