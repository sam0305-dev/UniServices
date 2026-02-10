# UniServices - Complete Setup Guide

## 🎯 Project Overview

I've created the foundational structure for UniServices, a modern MERN stack student-to-student micro-service marketplace. Here's what has been set up:

### ✅ Backend (Complete)
- **Models**: User, Service, Booking with full validation
- **Routes**: Auth, Services, Bookings, Users, Admin
- **Middleware**: JWT authentication, admin authorization
- **Features**: 
  - User registration/login with bcrypt password hashing
  - Service CRUD with advanced filtering
  - Booking system with status tracking
  - Review and rating system
  - Messaging between buyers and sellers
  - Admin dashboard with statistics

### ✅ Frontend (In Progress)
- **Vite + React** setup
- **Modern CSS** design system with blue/green theme
- **API utilities** with axios and interceptors

## 📋 Next Steps to Complete

### 1. Install Frontend Dependencies

```bash
cd frontend
npm install react-router-dom axios
```

### 2. Update Frontend Environment Variables

Create `frontend/.env`:
```
VITE_API_URL=http://localhost:5000/api
```

### 3. Create Frontend Context (AuthContext)

Create `frontend/src/context/AuthContext.jsx`:

```jsx
import { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../utils/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      fetchUser();
    } else {
      setLoading(false);
    }
  }, [token]);

  const fetchUser = async () => {
    try {
      const response = await authAPI.getMe();
      setUser(response.data.user);
    } catch (error) {
      console.error('Error fetching user:', error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    const response = await authAPI.login(credentials);
    const { token, user } = response.data;
    localStorage.setItem('token', token);
    setToken(token);
    setUser(user);
    return response.data;
  };

  const register = async (userData) => {
    const response = await authAPI.register(userData);
    const { token, user } = response.data;
    localStorage.setItem('token', token);
    setToken(token);
    setUser(user);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
```

### 4. Create Main App Component

Update `frontend/src/App.jsx`:

```jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ServiceDetail from './pages/ServiceDetail';
import Profile from './pages/Profile';
import MyServices from './pages/MyServices';
import MyBookings from './pages/MyBookings';
import CreateService from './pages/CreateService';
import AdminDashboard from './pages/AdminDashboard';
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            <Route path="/dashboard" element={
              <PrivateRoute><Dashboard /></PrivateRoute>
            } />
            
            <Route path="/services/:id" element={
              <PrivateRoute><ServiceDetail /></PrivateRoute>
            } />
            
            <Route path="/profile" element={
              <PrivateRoute><Profile /></PrivateRoute>
            } />
            
            <Route path="/my-services" element={
              <PrivateRoute><MyServices /></PrivateRoute>
            } />
            
            <Route path="/my-bookings" element={
              <PrivateRoute><MyBookings /></PrivateRoute>
            } />
            
            <Route path="/create-service" element={
              <PrivateRoute><CreateService /></PrivateRoute>
            } />
            
            <Route path="/admin" element={
              <AdminRoute><AdminDashboard /></AdminRoute>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
```

### 5. Create Route Guards

Create `frontend/src/components/PrivateRoute.jsx`:

```jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center" style={{ minHeight: '80vh' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
```

Create `frontend/src/components/AdminRoute.jsx`:

```jsx
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminRoute = ({ children }) => {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center" style={{ minHeight: '80vh' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return isAdmin ? children : <Navigate to="/dashboard" />;
};

export default AdminRoute;
```

## 🎨 Key Pages to Create

### Priority 1 (Essential)
1. **Landing.jsx** - Hero section, features, CTA
2. **Login.jsx** - Login form
3. **Register.jsx** - Registration form
4. **Dashboard.jsx** - Browse services, search, filters
5. **Navbar.jsx** - Navigation component

### Priority 2 (Core Features)
6. **ServiceDetail.jsx** - Service details, booking
7. **Profile.jsx** - User profile management
8. **CreateService.jsx** - Create/edit service form
9. **MyServices.jsx** - User's service listings
10. **MyBookings.jsx** - User's bookings

### Priority 3 (Admin)
11. **AdminDashboard.jsx** - Admin panel

## 🗄️ MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user
4. Whitelist your IP (or use 0.0.0.0/0 for development)
5. Get your connection string
6. Update `backend/.env` with your MongoDB URI

## 🚀 Running the Application

### Terminal 1 - Backend
```bash
cd backend
npm install
# Create .env file with your MongoDB URI
npm run dev
```

### Terminal 2 - Frontend
```bash
cd frontend
npm install
npm run dev
```

## 📦 Service Categories

The platform supports these categories:
- Resume Help
- Coding Help
- Tutoring
- Design
- Presentation
- Assignment Formatting
- Writing
- Translation
- Other

## 🎨 Design Guidelines

The CSS design system includes:
- **Colors**: Blue (#2563eb) and Green (#10b981) primary theme
- **Typography**: Inter font family
- **Components**: Cards, buttons, forms, badges
- **Animations**: Fade-in, slide-in, hover effects
- **Responsive**: Mobile-first design

## 🔐 Default Admin Account

After setting up, you can create an admin account by:
1. Register a normal user
2. Manually update the user's role in MongoDB to 'admin'

Or modify the register route temporarily to accept a role parameter.

## 📝 Example Service Data

```json
{
  "title": "Professional Resume Review & Optimization",
  "description": "I'll review your resume and provide detailed feedback on formatting, content, and ATS optimization. Get your resume noticed by recruiters!",
  "category": "Resume Help",
  "price": 15,
  "deliveryTime": 2,
  "tags": ["resume", "career", "job-search"]
}
```

## 🎯 Testing the Application

1. Register a new user
2. Create a service listing
3. Browse services as another user
4. Book a service
5. Update booking status
6. Leave a review
7. Test admin features

## 🔧 Troubleshooting

### CORS Issues
Make sure the backend has CORS enabled (already configured in server.js)

### MongoDB Connection
- Check your connection string
- Ensure IP is whitelisted
- Verify database user credentials

### Port Conflicts
- Backend runs on port 5000
- Frontend runs on port 5173 (Vite default)

## 🌟 Future Enhancements

- Real-time chat with Socket.io
- File upload for service deliverables
- Payment integration (Stripe/PayPal)
- Email notifications
- Advanced search with Elasticsearch
- Mobile app with React Native

## 📞 Need Help?

The backend is fully functional. Focus on creating the frontend pages using the provided design system and API utilities. All API endpoints are documented in the README.md file.

---

**Status**: Backend ✅ Complete | Frontend 🔄 In Progress

Next immediate step: Create the frontend pages starting with Landing, Login, and Register pages.
