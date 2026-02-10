import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ServiceDetail from './pages/ServiceDetail';
import CreateService from './pages/CreateService';
import MyServices from './pages/MyServices';
import MyBookings from './pages/MyBookings';
import Profile from './pages/Profile';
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

            {/* Dashboard Route */}
            <Route path="/dashboard" element={
              <PrivateRoute><Dashboard /></PrivateRoute>
            } />

            {/* Service Routes */}
            <Route path="/services/:id" element={
              <PrivateRoute><ServiceDetail /></PrivateRoute>
            } />
            <Route path="/create-service" element={
              <PrivateRoute><CreateService /></PrivateRoute>
            } />
            <Route path="/my-services" element={
              <PrivateRoute><MyServices /></PrivateRoute>
            } />
            <Route path="/my-bookings" element={
              <PrivateRoute><MyBookings /></PrivateRoute>
            } />

            {/* Profile Route */}
            <Route path="/profile" element={
              <PrivateRoute><Profile /></PrivateRoute>
            } />

            {/* Admin Route */}
            <Route path="/admin" element={
              <AdminRoute><AdminDashboard /></AdminRoute>
            } />

            {/* Protected routes will be added here as you create them */}
            {/* Example:
            <Route path="/dashboard" element={
              <PrivateRoute><Dashboard /></PrivateRoute>
            } />
            */}
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
