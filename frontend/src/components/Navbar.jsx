import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    <Link to="/" className="navbar-brand">
                        <span className="gradient-text">Uni</span>Services
                    </Link>

                    <div className="navbar-menu">
                        {isAuthenticated ? (
                            <>
                                <Link to="/dashboard" className="nav-link">
                                    Dashboard
                                </Link>
                                <Link to="/jobs" className="nav-link">
                                    Find Work
                                </Link>
                                <Link to="/my-services" className="nav-link">
                                    My Services
                                </Link>
                                <Link to="/my-bookings" className="nav-link">
                                    My Bookings
                                </Link>
                                {user?.role === 'admin' && (
                                    <Link to="/admin" className="nav-link" style={{ color: 'var(--primary-green)', fontWeight: '600' }}>
                                        👑 Admin
                                    </Link>
                                )}
                                <div className="flex gap-2">
                                    <Link to="/create-service" className="btn btn-secondary btn-sm">
                                        + Offer Service
                                    </Link>
                                    <Link to="/post-job" className="btn btn-primary btn-sm">
                                        + Post Job
                                    </Link>
                                </div>
                                <div className="nav-user">
                                    <Link to="/profile" className="user-avatar">
                                        <img
                                            src={user?.profilePhoto || 'https://ui-avatars.com/api/?name=' + user?.name}
                                            alt={user?.name}
                                        />
                                    </Link>
                                    <button onClick={handleLogout} className="btn btn-ghost btn-sm">
                                        Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <a href="/#hero" className="nav-link">Home</a>
                                <a href="/#about" className="nav-link">About Us</a>
                                <a href="/#services" className="nav-link">Services</a>
                                <div className="ml-4 flex gap-2">
                                    <Link to="/login" className="btn btn-ghost btn-sm">
                                        Login
                                    </Link>
                                    <Link to="/register" className="btn btn-primary btn-sm">
                                        Sign Up
                                    </Link>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
