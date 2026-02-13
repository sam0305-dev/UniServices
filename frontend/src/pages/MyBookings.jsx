import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingsAPI } from '../utils/api';
import './MyBookings.css';

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filter, setFilter] = useState('all');
    const navigate = useNavigate();

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const response = await bookingsAPI.getMyBookings();
            setBookings(response.data.bookings);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch bookings');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (bookingId, status) => {
        try {
            await bookingsAPI.updateStatus(bookingId, status);
            fetchBookings();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to update status');
        }
    };

    const handleAddReview = async (bookingId) => {
        const rating = prompt('Enter rating (1-5):');
        const comment = prompt('Enter your review:');

        if (!rating || !comment) return;

        try {
            await bookingsAPI.addReview(bookingId, {
                rating: parseInt(rating),
                comment
            });
            alert('Review added successfully!');
            fetchBookings();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to add review');
        }
    };

    const filteredBookings = bookings.filter(booking => {
        if (filter === 'all') return true;
        return booking.status === filter;
    });

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'primary';
            case 'in-progress': return 'warning';
            case 'completed': return 'success';
            case 'cancelled': return 'error';
            default: return 'secondary';
        }
    };

    return (
        <div className="my-bookings-page">
            <div className="container py-8">
                <div className="page-header">
                    <div>
                        <h1>My Bookings</h1>
                        <p>Track your service requests and orders</p>
                    </div>
                </div>

                {/* Filters */}
                <div className="booking-filters">
                    <button
                        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        All ({bookings.length})
                    </button>
                    <button
                        className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
                        onClick={() => setFilter('pending')}
                    >
                        Pending ({bookings.filter(b => b.status === 'pending').length})
                    </button>
                    <button
                        className={`filter-btn ${filter === 'in-progress' ? 'active' : ''}`}
                        onClick={() => setFilter('in-progress')}
                    >
                        In Progress ({bookings.filter(b => b.status === 'in-progress').length})
                    </button>
                    <button
                        className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                        onClick={() => setFilter('completed')}
                    >
                        Completed ({bookings.filter(b => b.status === 'completed').length})
                    </button>
                </div>

                {loading ? (
                    <div className="loading-container">
                        <div className="spinner"></div>
                    </div>
                ) : error ? (
                    <div className="alert alert-error">{error}</div>
                ) : filteredBookings.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">📦</div>
                        <h2>No Bookings Found</h2>
                        <p>Start browsing services to make your first booking</p>
                        <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
                            Browse Services
                        </button>
                    </div>
                ) : (
                    <div className="bookings-list">
                        {filteredBookings.map((booking) => (
                            <div key={booking._id} className="booking-card">
                                <div className="booking-header">
                                    <div>
                                        <h3>{booking.service?.title || booking.job?.title || 'Untitled Booking'}</h3>
                                        <p className="booking-meta">
                                            {booking.service ? (
                                                <span className="badge badge-secondary mr-2">Service</span>
                                            ) : (
                                                <span className="badge badge-primary mr-2">Job</span>
                                            )}
                                            {booking.buyer?._id === booking.seller?._id ? (
                                                <>Provider: {booking.seller?.name}</>
                                            ) : (
                                                <>With: {booking.seller?.name || booking.buyer?.name}</>
                                            )}
                                        </p>
                                    </div>
                                    <span className={`badge badge-${getStatusColor(booking.status)}`}>
                                        {booking.status}
                                    </span>
                                </div>

                                <div className="booking-details">
                                    <div className="detail-row">
                                        <span className="detail-label">Price:</span>
                                        <span className="detail-value">${booking.price}</span>
                                    </div>
                                    <div className="detail-row">
                                        <span className="detail-label">Booked on:</span>
                                        <span className="detail-value">
                                            {new Date(booking.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    {booking.requirements && (
                                        <div className="detail-row">
                                            <span className="detail-label">Requirements:</span>
                                            <span className="detail-value">{booking.requirements}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Messages */}
                                {booking.messages && booking.messages.length > 0 && (
                                    <div className="booking-messages">
                                        <h4>Messages ({booking.messages.length})</h4>
                                        <div className="messages-list">
                                            {booking.messages.slice(-3).map((msg, index) => (
                                                <div key={index} className="message-item">
                                                    <strong>{msg.sender?.name}:</strong> {msg.message}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Review */}
                                {booking.review && (
                                    <div className="booking-review">
                                        <h4>Your Review</h4>
                                        <div className="review-content">
                                            <span className="review-rating">⭐ {booking.review.rating}/5</span>
                                            <p>{booking.review.comment}</p>
                                        </div>
                                    </div>
                                )}

                                {/* Actions */}
                                <div className="booking-actions">
                                    <button
                                        className="btn btn-sm btn-outline"
                                        onClick={() => {
                                            if (booking.service) {
                                                navigate(`/services/${booking.service._id}`);
                                            } else if (booking.job) {
                                                navigate(`/jobs/${booking.job._id}`);
                                            }
                                        }}
                                    >
                                        View {booking.service ? 'Service' : 'Job'}
                                    </button>

                                    {booking.status === 'pending' && (
                                        <>
                                            <button
                                                className="btn btn-sm btn-primary"
                                                onClick={() => handleUpdateStatus(booking._id, 'in-progress')}
                                            >
                                                Start Work
                                            </button>
                                            <button
                                                className="btn btn-sm btn-outline"
                                                style={{ color: 'var(--error)' }}
                                                onClick={() => handleUpdateStatus(booking._id, 'cancelled')}
                                            >
                                                Cancel
                                            </button>
                                        </>
                                    )}

                                    {booking.status === 'in-progress' && (
                                        <button
                                            className="btn btn-sm btn-success"
                                            onClick={() => handleUpdateStatus(booking._id, 'completed')}
                                        >
                                            Mark Complete
                                        </button>
                                    )}

                                    {booking.status === 'completed' && !booking.review && (
                                        <button
                                            className="btn btn-sm btn-primary"
                                            onClick={() => handleAddReview(booking._id)}
                                        >
                                            Add Review
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyBookings;
