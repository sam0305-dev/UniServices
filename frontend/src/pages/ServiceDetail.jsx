import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { servicesAPI, bookingsAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import './ServiceDetail.css';

const ServiceDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [service, setService] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [bookingRequirements, setBookingRequirements] = useState('');
    const [bookingLoading, setBookingLoading] = useState(false);

    useEffect(() => {
        fetchService();
    }, [id]);

    const fetchService = async () => {
        try {
            const response = await servicesAPI.getById(id);
            setService(response.data.service);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch service');
        } finally {
            setLoading(false);
        }
    };

    const handleBookService = async (e) => {
        e.preventDefault();
        setBookingLoading(true);

        try {
            await bookingsAPI.create({
                serviceId: id,
                requirements: bookingRequirements
            });
            alert('Service booked successfully!');
            navigate('/my-bookings');
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to book service');
        } finally {
            setBookingLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
        );
    }

    if (error || !service) {
        return (
            <div className="container py-8">
                <div className="alert alert-error">{error || 'Service not found'}</div>
            </div>
        );
    }

    const isOwnService = user?._id === service.provider?._id;
    const providerAvatar = service.provider?.profilePhoto ||
        `https://ui-avatars.com/api/?name=${encodeURIComponent(service.provider?.name || 'User')}&background=2563eb&color=fff&size=200`;

    return (
        <div className="service-detail-page">
            <div className="container py-8">
                <button className="btn btn-outline mb-4" onClick={() => navigate(-1)}>
                    ← Back
                </button>

                <div className="service-detail-container">
                    {/* Main Content */}
                    <div className="service-main">
                        <div className="service-header">
                            <div className="service-badges">
                                <span className="badge badge-primary">{service.category}</span>
                                {service.isFeatured && (
                                    <span className="badge badge-warning">⭐ Featured</span>
                                )}
                            </div>
                            <h1>{service.title}</h1>
                            <div className="service-rating">
                                ⭐ {service.rating.toFixed(1)} ({service.totalReviews} reviews) • {service.totalOrders} orders
                            </div>
                        </div>

                        <div className="service-description">
                            <h2>About This Service</h2>
                            <p>{service.description}</p>
                        </div>

                        <div className="service-details-grid">
                            <div className="detail-item">
                                <span className="detail-label">💰 Price</span>
                                <span className="detail-value">${service.price}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">🚀 Delivery Time</span>
                                <span className="detail-value">{service.deliveryTime} days</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">📦 Total Orders</span>
                                <span className="detail-value">{service.totalOrders}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">⭐ Rating</span>
                                <span className="detail-value">{service.rating.toFixed(1)}/5.0</span>
                            </div>
                        </div>

                        {/* Reviews Section */}
                        {service.reviews && service.reviews.length > 0 && (
                            <div className="reviews-section">
                                <h2>Reviews ({service.totalReviews})</h2>
                                <div className="reviews-list">
                                    {service.reviews.map((review, index) => (
                                        <div key={index} className="review-item">
                                            <div className="review-header">
                                                <strong>{review.user?.name || 'Anonymous'}</strong>
                                                <span className="review-rating">⭐ {review.rating}</span>
                                            </div>
                                            <p>{review.comment}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <aside className="service-sidebar">
                        {/* Provider Card */}
                        <div className="provider-card">
                            <h3>About the Provider</h3>
                            <div className="provider-info">
                                <img src={providerAvatar} alt={service.provider?.name} className="provider-avatar-large" />
                                <div>
                                    <h4>{service.provider?.name}</h4>
                                    <p className="provider-university">{service.provider?.university}</p>
                                    <div className="provider-stats">
                                        <span>⭐ {service.provider?.rating?.toFixed(1) || '5.0'}</span>
                                        <span>• {service.provider?.totalServices || 0} services</span>
                                    </div>
                                </div>
                            </div>
                            {service.provider?.bio && (
                                <p className="provider-bio">{service.provider.bio}</p>
                            )}
                            {service.provider?.skills && service.provider.skills.length > 0 && (
                                <div className="provider-skills">
                                    <strong>Skills:</strong>
                                    <div className="skills-list">
                                        {service.provider.skills.map((skill, index) => (
                                            <span key={index} className="skill-tag">{skill}</span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Booking Card */}
                        {!isOwnService && (
                            <div className="booking-card">
                                <div className="booking-price">
                                    <span className="price-label">Price</span>
                                    <span className="price-value">${service.price}</span>
                                </div>
                                <form onSubmit={handleBookService}>
                                    <div className="form-group">
                                        <label className="form-label">Requirements</label>
                                        <textarea
                                            value={bookingRequirements}
                                            onChange={(e) => setBookingRequirements(e.target.value)}
                                            className="form-input"
                                            rows="4"
                                            placeholder="Describe what you need..."
                                            required
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="btn btn-primary w-full"
                                        disabled={bookingLoading}
                                    >
                                        {bookingLoading ? 'Booking...' : 'Book Now'}
                                    </button>
                                </form>
                                <div className="booking-info">
                                    <p>🚀 {service.deliveryTime} days delivery</p>
                                    <p>💬 Includes messaging with provider</p>
                                </div>
                            </div>
                        )}

                        {isOwnService && (
                            <div className="own-service-card">
                                <p>This is your service</p>
                                <button
                                    className="btn btn-outline w-full"
                                    onClick={() => navigate(`/services/${id}/edit`)}
                                >
                                    Edit Service
                                </button>
                            </div>
                        )}
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default ServiceDetail;
