import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { servicesAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import './MyServices.css';

const MyServices = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { user } = useAuth();

    useEffect(() => {
        fetchMyServices();
    }, []);

    const fetchMyServices = async () => {
        setLoading(true);
        try {
            const response = await servicesAPI.getAll({ provider: user._id });
            setServices(response.data.services);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch services');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (serviceId) => {
        if (!window.confirm('Are you sure you want to delete this service?')) return;

        try {
            await servicesAPI.delete(serviceId);
            setServices(services.filter(s => s._id !== serviceId));
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to delete service');
        }
    };

    return (
        <div className="my-services-page">
            <div className="container py-8">
                <div className="page-header">
                    <div>
                        <h1>My Services</h1>
                        <p>Manage your service listings</p>
                    </div>
                    <button
                        className="btn btn-primary"
                        onClick={() => navigate('/create-service')}
                    >
                        + Create Service
                    </button>
                </div>

                {loading ? (
                    <div className="loading-container">
                        <div className="spinner"></div>
                    </div>
                ) : error ? (
                    <div className="alert alert-error">{error}</div>
                ) : services.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">📦</div>
                        <h2>No Services Yet</h2>
                        <p>Start offering your skills to fellow students</p>
                        <button
                            className="btn btn-primary"
                            onClick={() => navigate('/create-service')}
                        >
                            Create Your First Service
                        </button>
                    </div>
                ) : (
                    <div className="services-list">
                        {services.map((service) => (
                            <div key={service._id} className="service-item">
                                <div className="service-info">
                                    <div className="service-header-row">
                                        <h3>{service.title}</h3>
                                        <div className="service-badges">
                                            <span className="badge badge-primary">{service.category}</span>
                                            {service.isFeatured && (
                                                <span className="badge badge-warning">⭐ Featured</span>
                                            )}
                                        </div>
                                    </div>
                                    <p className="service-desc">{service.description}</p>
                                    <div className="service-stats">
                                        <div className="stat">
                                            <span className="stat-label">Price:</span>
                                            <span className="stat-value">${service.price}</span>
                                        </div>
                                        <div className="stat">
                                            <span className="stat-label">Delivery:</span>
                                            <span className="stat-value">{service.deliveryTime} days</span>
                                        </div>
                                        <div className="stat">
                                            <span className="stat-label">Rating:</span>
                                            <span className="stat-value">⭐ {service.rating.toFixed(1)}</span>
                                        </div>
                                        <div className="stat">
                                            <span className="stat-label">Orders:</span>
                                            <span className="stat-value">{service.totalOrders}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="service-actions">
                                    <button
                                        className="btn btn-sm btn-outline"
                                        onClick={() => navigate(`/services/${service._id}`)}
                                    >
                                        View
                                    </button>
                                    <button
                                        className="btn btn-sm btn-outline"
                                        onClick={() => navigate(`/services/${service._id}/edit`)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-sm btn-outline"
                                        style={{ color: 'var(--error)' }}
                                        onClick={() => handleDelete(service._id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyServices;
