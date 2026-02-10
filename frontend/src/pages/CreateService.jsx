import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { servicesAPI } from '../utils/api';
import './CreateService.css';

const CreateService = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        price: '',
        deliveryTime: ''
    });

    const categories = [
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

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await servicesAPI.create(formData);
            navigate('/my-services');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create service');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-service-page">
            <div className="container py-8">
                <div className="create-service-header">
                    <h1>Create New Service</h1>
                    <p>Share your skills with fellow students</p>
                </div>

                <div className="create-service-container">
                    <form onSubmit={handleSubmit} className="service-form">
                        {error && <div className="alert alert-error">{error}</div>}

                        <div className="form-group">
                            <label className="form-label">Service Title *</label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                className="form-input"
                                placeholder="e.g., Professional Resume Review and Feedback"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Description *</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                className="form-input"
                                rows="6"
                                placeholder="Describe what you'll provide, your experience, and what makes your service valuable..."
                                required
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Category *</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="form-input"
                                    required
                                >
                                    <option value="">Select a category</option>
                                    {categories.map((cat) => (
                                        <option key={cat} value={cat}>
                                            {cat}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Price ($) *</label>
                                <input
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="10"
                                    min="1"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Delivery Time (days) *</label>
                                <input
                                    type="number"
                                    name="deliveryTime"
                                    value={formData.deliveryTime}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="3"
                                    min="1"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-actions">
                            <button
                                type="button"
                                className="btn btn-outline"
                                onClick={() => navigate('/dashboard')}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={loading}
                            >
                                {loading ? 'Creating...' : 'Create Service'}
                            </button>
                        </div>
                    </form>

                    <div className="service-tips">
                        <h3>💡 Tips for a Great Service Listing</h3>
                        <ul>
                            <li><strong>Be Specific:</strong> Clearly describe what you'll deliver</li>
                            <li><strong>Set Fair Prices:</strong> Research similar services</li>
                            <li><strong>Be Realistic:</strong> Set achievable delivery times</li>
                            <li><strong>Highlight Skills:</strong> Mention your experience and qualifications</li>
                            <li><strong>Use Examples:</strong> Describe past work or results</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateService;
