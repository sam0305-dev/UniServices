import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { servicesAPI } from '../utils/api';
import './Dashboard.css';

const Dashboard = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filters, setFilters] = useState({
        search: '',
        category: '',
        minPrice: '',
        maxPrice: '',
        sort: '-createdAt'
    });

    const navigate = useNavigate();

    const categories = [
        'All',
        'Resume Help',
        'Coding Help',
        'Tutoring',
        'Design',
        'Presentation',
        'Assignment Formatting',
        'Writing',
        'Translation',
        'Other'
    ];

    useEffect(() => {
        fetchServices();
    }, [filters]);

    const fetchServices = async () => {
        setLoading(true);
        setError('');
        try {
            const params = {};
            if (filters.search) params.search = filters.search;
            if (filters.category && filters.category !== 'All') params.category = filters.category;
            if (filters.minPrice) params.minPrice = filters.minPrice;
            if (filters.maxPrice) params.maxPrice = filters.maxPrice;
            if (filters.sort) params.sort = filters.sort;

            const response = await servicesAPI.getAll(params);
            setServices(response.data.services);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch services');
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleServiceClick = (serviceId) => {
        navigate(`/services/${serviceId}`);
    };

    return (
        <div className="dashboard">
            <div className="dashboard-hero">
                <div className="container">
                    <h1>Discover Services</h1>
                    <p>Find the perfect service from talented students</p>

                    {/* Search Bar */}
                    <div className="search-bar">
                        <input
                            type="text"
                            placeholder="Search services..."
                            value={filters.search}
                            onChange={(e) => handleFilterChange('search', e.target.value)}
                            className="search-input"
                        />
                        <button className="btn btn-primary">
                            🔍 Search
                        </button>
                    </div>
                </div>
            </div>

            <div className="container py-8">
                <div className="dashboard-content">
                    {/* Sidebar Filters */}
                    <aside className="filters-sidebar">
                        <div className="filter-section">
                            <h3>Categories</h3>
                            <div className="category-list">
                                {categories.map((category) => (
                                    <button
                                        key={category}
                                        className={`category-btn ${filters.category === category || (category === 'All' && !filters.category) ? 'active' : ''}`}
                                        onClick={() => handleFilterChange('category', category === 'All' ? '' : category)}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="filter-section">
                            <h3>Price Range</h3>
                            <div className="price-inputs">
                                <input
                                    type="number"
                                    placeholder="Min"
                                    value={filters.minPrice}
                                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                                    className="form-input"
                                />
                                <span>to</span>
                                <input
                                    type="number"
                                    placeholder="Max"
                                    value={filters.maxPrice}
                                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                                    className="form-input"
                                />
                            </div>
                        </div>

                        <div className="filter-section">
                            <h3>Sort By</h3>
                            <select
                                value={filters.sort}
                                onChange={(e) => handleFilterChange('sort', e.target.value)}
                                className="form-input"
                            >
                                <option value="-createdAt">Newest First</option>
                                <option value="createdAt">Oldest First</option>
                                <option value="price">Price: Low to High</option>
                                <option value="-price">Price: High to Low</option>
                                <option value="-rating">Highest Rated</option>
                                <option value="-totalOrders">Most Popular</option>
                            </select>
                        </div>
                    </aside>

                    {/* Services Grid */}
                    <main className="services-main">
                        {loading ? (
                            <div className="loading-container">
                                <div className="spinner"></div>
                                <p>Loading services...</p>
                            </div>
                        ) : error ? (
                            <div className="alert alert-error">{error}</div>
                        ) : services.length === 0 ? (
                            <div className="no-services">
                                <h2>No services found</h2>
                                <p>Try adjusting your filters or search terms</p>
                            </div>
                        ) : (
                            <>
                                <div className="results-header">
                                    <h2>{services.length} Services Found</h2>
                                </div>
                                <div className="services-grid">
                                    {services.map((service) => (
                                        <div
                                            key={service._id}
                                            className="service-card"
                                            onClick={() => handleServiceClick(service._id)}
                                        >
                                            <div className="service-header">
                                                <span className="badge badge-primary">{service.category}</span>
                                                {service.isFeatured && (
                                                    <span className="badge badge-warning">⭐ Featured</span>
                                                )}
                                            </div>

                                            <h3 className="service-title">{service.title}</h3>
                                            <p className="service-description">{service.description}</p>

                                            <div className="service-provider">
                                                <div className="provider-avatar">
                                                    {service.provider?.name?.charAt(0) || 'U'}
                                                </div>
                                                <div className="provider-info">
                                                    <p className="provider-name">{service.provider?.name}</p>
                                                    <div className="provider-rating">
                                                        ⭐ {service.rating.toFixed(1)} ({service.totalReviews} reviews)
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="service-footer">
                                                <div className="service-price">
                                                    <span className="price-label">Starting at</span>
                                                    <span className="price-value">${service.price}</span>
                                                </div>
                                                <div className="service-delivery">
                                                    🚀 {service.deliveryTime} days delivery
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
