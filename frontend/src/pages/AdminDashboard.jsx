import { useState, useEffect } from 'react';
import { adminAPI } from '../utils/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [services, setServices] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [activeTab, setActiveTab] = useState('stats');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    const fetchData = async () => {
        setLoading(true);
        setError('');
        try {
            if (activeTab === 'stats') {
                const response = await adminAPI.getStats();
                setStats(response.data.stats);
            } else if (activeTab === 'users') {
                const response = await adminAPI.getUsers();
                setUsers(response.data.users);
            } else if (activeTab === 'services') {
                const response = await adminAPI.getServices();
                setServices(response.data.services);
            } else if (activeTab === 'bookings') {
                const response = await adminAPI.getBookings();
                setBookings(response.data.bookings);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch data');
        } finally {
            setLoading(false);
        }
    };

    const handleToggleUserActive = async (userId) => {
        try {
            await adminAPI.toggleUserActive(userId);
            fetchData();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to update user');
        }
    };

    const handleDeleteService = async (serviceId) => {
        if (!window.confirm('Are you sure you want to delete this service?')) return;

        try {
            await adminAPI.deleteService(serviceId);
            fetchData();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to delete service');
        }
    };

    const handleToggleFeatured = async (serviceId) => {
        try {
            await adminAPI.toggleFeatured(serviceId);
            fetchData();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to update service');
        }
    };

    return (
        <div className="admin-dashboard">
            <div className="container py-8">
                <div className="admin-header">
                    <h1>Admin Dashboard</h1>
                    <p className="text-secondary">Manage your platform</p>
                </div>

                {/* Tabs */}
                <div className="admin-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'stats' ? 'active' : ''}`}
                        onClick={() => setActiveTab('stats')}
                    >
                        📊 Statistics
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
                        onClick={() => setActiveTab('users')}
                    >
                        👥 Users
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'services' ? 'active' : ''}`}
                        onClick={() => setActiveTab('services')}
                    >
                        🛠️ Services
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'bookings' ? 'active' : ''}`}
                        onClick={() => setActiveTab('bookings')}
                    >
                        📋 Bookings
                    </button>
                </div>

                {/* Content */}
                <div className="admin-content">
                    {loading ? (
                        <div className="loading-container">
                            <div className="spinner"></div>
                        </div>
                    ) : error ? (
                        <div className="alert alert-error">{error}</div>
                    ) : (
                        <>
                            {/* Statistics Tab */}
                            {activeTab === 'stats' && stats && (
                                <div className="stats-grid">
                                    <div className="stat-card">
                                        <div className="stat-icon">👥</div>
                                        <div className="stat-info">
                                            <h3>{stats.totalUsers}</h3>
                                            <p>Total Users</p>
                                        </div>
                                    </div>
                                    <div className="stat-card">
                                        <div className="stat-icon">🛠️</div>
                                        <div className="stat-info">
                                            <h3>{stats.totalServices}</h3>
                                            <p>Total Services</p>
                                        </div>
                                    </div>
                                    <div className="stat-card">
                                        <div className="stat-icon">✅</div>
                                        <div className="stat-info">
                                            <h3>{stats.activeServices}</h3>
                                            <p>Active Services</p>
                                        </div>
                                    </div>
                                    <div className="stat-card">
                                        <div className="stat-icon">📋</div>
                                        <div className="stat-info">
                                            <h3>{stats.totalBookings}</h3>
                                            <p>Total Bookings</p>
                                        </div>
                                    </div>
                                    <div className="stat-card">
                                        <div className="stat-icon">🎉</div>
                                        <div className="stat-info">
                                            <h3>{stats.completedBookings}</h3>
                                            <p>Completed</p>
                                        </div>
                                    </div>
                                    <div className="stat-card">
                                        <div className="stat-icon">💰</div>
                                        <div className="stat-info">
                                            <h3>${stats.totalRevenue}</h3>
                                            <p>Total Revenue</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Users Tab */}
                            {activeTab === 'users' && (
                                <div className="data-table">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Name</th>
                                                <th>Email</th>
                                                <th>Role</th>
                                                <th>University</th>
                                                <th>Rating</th>
                                                <th>Status</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {users.map((user) => (
                                                <tr key={user._id}>
                                                    <td>{user.name}</td>
                                                    <td>{user.email}</td>
                                                    <td>
                                                        <span className={`badge badge-${user.role === 'admin' ? 'primary' : 'success'}`}>
                                                            {user.role}
                                                        </span>
                                                    </td>
                                                    <td>{user.university || 'N/A'}</td>
                                                    <td>⭐ {user.rating.toFixed(1)}</td>
                                                    <td>
                                                        <span className={`badge badge-${user.isActive ? 'success' : 'error'}`}>
                                                            {user.isActive ? 'Active' : 'Inactive'}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <button
                                                            className="btn btn-sm btn-outline"
                                                            onClick={() => handleToggleUserActive(user._id)}
                                                        >
                                                            {user.isActive ? 'Deactivate' : 'Activate'}
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {/* Services Tab */}
                            {activeTab === 'services' && (
                                <div className="data-table">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Title</th>
                                                <th>Provider</th>
                                                <th>Category</th>
                                                <th>Price</th>
                                                <th>Rating</th>
                                                <th>Featured</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {services.map((service) => (
                                                <tr key={service._id}>
                                                    <td>{service.title}</td>
                                                    <td>{service.provider?.name}</td>
                                                    <td>
                                                        <span className="badge badge-primary">{service.category}</span>
                                                    </td>
                                                    <td>${service.price}</td>
                                                    <td>⭐ {service.rating.toFixed(1)}</td>
                                                    <td>
                                                        <span className={`badge badge-${service.isFeatured ? 'warning' : 'secondary'}`}>
                                                            {service.isFeatured ? 'Featured' : 'Normal'}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <div className="action-buttons">
                                                            <button
                                                                className="btn btn-sm btn-outline"
                                                                onClick={() => handleToggleFeatured(service._id)}
                                                            >
                                                                {service.isFeatured ? 'Unfeature' : 'Feature'}
                                                            </button>
                                                            <button
                                                                className="btn btn-sm btn-outline"
                                                                style={{ color: 'var(--error)' }}
                                                                onClick={() => handleDeleteService(service._id)}
                                                            >
                                                                Delete
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {/* Bookings Tab */}
                            {activeTab === 'bookings' && (
                                <div className="data-table">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Service</th>
                                                <th>Buyer</th>
                                                <th>Seller</th>
                                                <th>Price</th>
                                                <th>Status</th>
                                                <th>Date</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {bookings.map((booking) => (
                                                <tr key={booking._id}>
                                                    <td>{booking.service?.title}</td>
                                                    <td>{booking.buyer?.name}</td>
                                                    <td>{booking.seller?.name}</td>
                                                    <td>${booking.price}</td>
                                                    <td>
                                                        <span className={`badge badge-${booking.status === 'completed' ? 'success' :
                                                                booking.status === 'in-progress' ? 'warning' :
                                                                    booking.status === 'cancelled' ? 'error' : 'primary'
                                                            }`}>
                                                            {booking.status}
                                                        </span>
                                                    </td>
                                                    <td>{new Date(booking.createdAt).toLocaleDateString()}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
